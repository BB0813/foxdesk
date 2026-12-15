from __future__ import annotations

import sys
import threading
import time
from pathlib import Path

import pytest

from backend import geoip_db, self_check
from backend.self_check import SelfCheckManager


def _make_manager(tmp_path: Path, *, frozen: bool = False) -> SelfCheckManager:
    return SelfCheckManager(is_frozen=frozen, root=tmp_path, data_dir=tmp_path / "data")


def _healthy(monkeypatch, tmp_path: Path) -> dict:
    """Patch all probes to a healthy environment; returns mutable flags."""
    data_dir = tmp_path / "data"
    data_dir.mkdir(parents=True, exist_ok=True)
    mmdb = geoip_db.mmdb_path(data_dir)
    flags = {
        "pkg": True,
        "geoip": True,
        "data": True,
        "browser": True,
        "mmdb": True,
    }
    monkeypatch.setattr(self_check, "package_importable", lambda: flags["pkg"])
    monkeypatch.setattr(geoip_db, "geoip2_available", lambda: flags["geoip"])
    monkeypatch.setattr(self_check, "datapoints_status", lambda: (flags["data"], "datapoints ok"))
    monkeypatch.setattr(self_check, "browser_status", lambda: (flags["browser"], "browser ok"))
    monkeypatch.setattr(geoip_db, "is_valid_mmdb", lambda p: flags["mmdb"] and Path(p) == mmdb)
    monkeypatch.setattr(geoip_db, "mirror_prefixes_from_settings", lambda root=None: ["https://m.example/"])
    return flags


def test_all_healthy_passes_without_actions(tmp_path: Path, monkeypatch):
    _healthy(monkeypatch, tmp_path)
    manager = _make_manager(tmp_path)

    def forbidden(*args, **kwargs):  # pragma: no cover - must not be called
        raise AssertionError("repair action must not run for a healthy environment")

    monkeypatch.setattr(manager, "_pip_install", forbidden)
    monkeypatch.setattr(manager, "_fetch_browser_inprocess", forbidden)
    monkeypatch.setattr(geoip_db, "ensure_mmdb", forbidden)

    view = manager.run(repair=True)
    assert view["status"] == "done"
    assert view["ok"] is True
    assert view["summary"]["issues"] == 0
    assert view["summary"]["repaired"] == 0
    assert [c["id"] for c in view["checks"]] == list(self_check.CHECK_IDS)
    assert all(c["status"] == "ok" for c in view["checks"])


def test_check_only_reports_missing_without_repairing(tmp_path: Path, monkeypatch):
    flags = _healthy(monkeypatch, tmp_path)
    for key in flags:
        flags[key] = False
    manager = _make_manager(tmp_path)

    def forbidden(*args, **kwargs):  # pragma: no cover - must not be called
        raise AssertionError("repair must not run when repair=False")

    monkeypatch.setattr(manager, "_pip_install", forbidden)
    monkeypatch.setattr(manager, "_fetch_browser_inprocess", forbidden)
    monkeypatch.setattr(geoip_db, "ensure_mmdb", forbidden)

    view = manager.run(repair=False)
    assert view["status"] == "done"
    assert view["ok"] is False
    by_id = {c["id"]: c for c in view["checks"]}
    assert by_id["package"]["status"] == "missing"
    assert by_id["geoip_extra"]["status"] == "missing"
    assert by_id["datapoints"]["status"] == "missing"
    assert by_id["browser"]["status"] == "missing"
    assert by_id["geoip_db"]["status"] == "missing"
    assert view["summary"]["issues"] == 5


def test_source_mode_pip_repair_runs_once_and_fixes_package_geoip_datapoints(tmp_path: Path, monkeypatch):
    flags = _healthy(monkeypatch, tmp_path)
    flags["pkg"] = False
    flags["geoip"] = False
    flags["data"] = False
    manager = _make_manager(tmp_path)
    calls: list = []

    def fake_pip(packages, *, timeout=300):
        calls.append((list(packages), timeout))
        flags["pkg"] = flags["geoip"] = flags["data"] = True
        return {"ok": True, "stdout": "installed", "stderr": ""}

    monkeypatch.setattr(manager, "_pip_install", fake_pip)
    view = manager.run(repair=True)

    assert view["status"] == "done"
    assert view["ok"] is True
    assert view["summary"]["issues"] == 0
    assert len(calls) == 1
    packages, _timeout = calls[0]
    assert any(p.startswith("camoufox[geoip]") for p in packages)
    by_id = {c["id"]: c for c in view["checks"]}
    assert by_id["package"]["status"] == "repaired"
    assert by_id["geoip_extra"]["status"] == "ok"
    assert by_id["datapoints"]["status"] == "ok"


def test_source_mode_repairs_missing_geoip_extra(tmp_path: Path, monkeypatch):
    flags = _healthy(monkeypatch, tmp_path)
    flags["geoip"] = False
    manager = _make_manager(tmp_path)
    calls: list = []

    def fake_pip(packages, *, timeout=300):
        calls.append(list(packages))
        flags["geoip"] = True
        return {"ok": True, "stdout": "installed", "stderr": ""}

    monkeypatch.setattr(manager, "_pip_install", fake_pip)
    view = manager.run(repair=True)
    by_id = {c["id"]: c for c in view["checks"]}
    assert by_id["geoip_extra"]["status"] == "repaired"
    assert len(calls) == 1
    assert view["ok"] is True


def test_frozen_build_reports_missing_geoip_extra_without_pip(tmp_path: Path, monkeypatch):
    flags = _healthy(monkeypatch, tmp_path)
    flags["geoip"] = False
    manager = _make_manager(tmp_path, frozen=True)

    def forbidden(*args, **kwargs):  # pragma: no cover - must not be called
        raise AssertionError("frozen build must not run pip")

    monkeypatch.setattr(manager, "_pip_install", forbidden)
    view = manager.run(repair=True)
    by_id = {c["id"]: c for c in view["checks"]}
    item = by_id["geoip_extra"]
    assert item["status"] == "failed"
    assert "重新安装" in item["detail"] or "更新" in item["detail"]
    assert view["ok"] is False
    assert view["summary"]["issues"] == 1


def test_frozen_build_repairs_browser_with_inprocess_fetch_only(tmp_path: Path, monkeypatch):
    flags = _healthy(monkeypatch, tmp_path)
    flags["browser"] = False
    manager = _make_manager(tmp_path, frozen=True)
    seen: list = []

    def fake_fetch(prefix):
        seen.append(prefix)
        flags["browser"] = True

    monkeypatch.setattr(manager, "_fetch_browser_inprocess", fake_fetch)

    def forbidden_cli():  # pragma: no cover - frozen build has no CLI
        raise AssertionError("frozen build must not call camoufox CLI")

    monkeypatch.setattr(manager, "_run_cli_fetch", forbidden_cli)
    view = manager.run(repair=True)
    by_id = {c["id"]: c for c in view["checks"]}
    assert by_id["browser"]["status"] == "repaired"
    assert seen == ["https://m.example/"]
    assert view["ok"] is True


def test_browser_repair_falls_back_to_direct_github(tmp_path: Path, monkeypatch):
    flags = _healthy(monkeypatch, tmp_path)
    flags["browser"] = False
    manager = _make_manager(tmp_path)
    seen: list = []

    def fake_fetch(prefix):
        seen.append(prefix)
        if prefix is not None:
            raise RuntimeError("mirror down")
        flags["browser"] = True

    monkeypatch.setattr(manager, "_fetch_browser_inprocess", fake_fetch)
    view = manager.run(repair=True)
    by_id = {c["id"]: c for c in view["checks"]}
    assert by_id["browser"]["status"] == "repaired"
    assert seen == ["https://m.example/", None]
    assert view["ok"] is True


def test_browser_missing_without_package_fails_cleanly(tmp_path: Path, monkeypatch):
    flags = _healthy(monkeypatch, tmp_path)
    flags["pkg"] = False
    flags["browser"] = False
    manager = _make_manager(tmp_path)
    monkeypatch.setattr(
        manager,
        "_repair_python_deps",
        lambda: {"ok": False, "stdout": "", "stderr": "offline"},
    )

    def forbidden(prefix):  # pragma: no cover - must not be called
        raise AssertionError("cannot fetch browser without the camoufox package")

    monkeypatch.setattr(manager, "_fetch_browser_inprocess", forbidden)
    view = manager.run(repair=True)
    by_id = {c["id"]: c for c in view["checks"]}
    assert by_id["package"]["status"] == "failed"
    assert by_id["browser"]["status"] == "failed"
    assert "package unavailable" in by_id["browser"]["detail"]


def test_geoip_db_missing_is_downloaded_into_persistent_path(tmp_path: Path, monkeypatch):
    flags = _healthy(monkeypatch, tmp_path)
    flags["mmdb"] = False
    manager = _make_manager(tmp_path)
    seen: dict = {}

    def fake_ensure(data_root=None, **kwargs):
        seen["data_root"] = data_root
        seen["kwargs"] = kwargs
        flags["mmdb"] = True
        return geoip_db.mmdb_path(data_root)

    monkeypatch.setattr(geoip_db, "ensure_mmdb", fake_ensure)
    view = manager.run(repair=True)
    by_id = {c["id"]: c for c in view["checks"]}
    assert by_id["geoip_db"]["status"] == "repaired"
    assert seen["data_root"] == tmp_path / "data"
    assert seen["kwargs"]["mirror_prefixes"] == ["https://m.example/"]
    assert view["ok"] is True


def test_geoip_db_skips_download_when_geoip2_missing(tmp_path: Path, monkeypatch):
    flags = _healthy(monkeypatch, tmp_path)
    flags["mmdb"] = False
    flags["geoip"] = False
    manager = _make_manager(tmp_path, frozen=True)

    def forbidden(*args, **kwargs):  # pragma: no cover - must not be called
        raise AssertionError("cannot validate mmdb without geoip2/maxminddb")

    monkeypatch.setattr(geoip_db, "ensure_mmdb", forbidden)
    view = manager.run(repair=True)
    by_id = {c["id"]: c for c in view["checks"]}
    assert by_id["geoip_db"]["status"] == "failed"
    assert "geoip2" in by_id["geoip_db"]["detail"]


def test_data_dir_missing_is_created(tmp_path: Path, monkeypatch):
    _healthy(monkeypatch, tmp_path)
    # Remove the data dir created by the fixture after probes captured the path.
    import shutil

    shutil.rmtree(tmp_path / "data")
    manager = _make_manager(tmp_path)
    view = manager.run(repair=True)
    by_id = {c["id"]: c for c in view["checks"]}
    assert by_id["data_dir"]["status"] == "repaired"
    assert (tmp_path / "data").is_dir()
    assert view["ok"] is True


def test_github_mirror_rewrites_only_github_urls_and_restores(monkeypatch):
    import requests

    seen: list = []

    def fake_get(url, *args, **kwargs):
        seen.append(url)
        return "resp"

    monkeypatch.setattr(requests, "get", fake_get)
    with self_check.github_mirror("https://mirror.example/"):
        assert requests.get("https://api.github.com/repos/x/y") == "resp"
        assert requests.get("https://example.com/file") == "resp"
    assert requests.get is fake_get
    assert seen == [
        "https://mirror.example/https://api.github.com/repos/x/y",
        "https://example.com/file",
    ]


def test_start_runs_in_background_and_is_idempotent_while_running(tmp_path: Path, monkeypatch):
    _healthy(monkeypatch, tmp_path)
    gate = threading.Event()

    def slow_package():
        gate.wait(2.0)
        return True

    monkeypatch.setattr(self_check, "package_importable", slow_package)
    manager = _make_manager(tmp_path)

    first = manager.start(repair=True)
    second = manager.start(repair=True)
    assert first["status"] == "running"
    assert second["status"] == "running"
    gate.set()
    deadline = time.time() + 3.0
    status = manager.status()
    while status["status"] == "running" and time.time() < deadline:
        time.sleep(0.02)
        status = manager.status()
    assert status["status"] == "done"
    assert status["ok"] is True


def test_routes_expose_selfcheck_and_system_payload(monkeypatch):
    from backend.models import SelfCheckRequest
    from backend.routes import system as system_routes

    class _FakeManager:
        def __init__(self) -> None:
            self.started: list[bool] = []

        def status(self):
            return {"status": "idle", "checks": [], "summary": {"issues": 0}}

        def start(self, *, repair=True):
            self.started.append(repair)
            return {"status": "running", "repair": repair, "checks": [], "summary": {"issues": 0}}

    fake = _FakeManager()
    monkeypatch.setattr(system_routes, "self_check_manager", fake)
    assert system_routes.system_selfcheck_status()["status"] == "idle"
    started = system_routes.system_selfcheck_run(SelfCheckRequest(repair=True))
    assert started["status"] == "running"
    system_routes.system_selfcheck_run(None)
    assert fake.started == [True, True]

    data = system_routes.system()
    assert "selfcheck" in data
    assert "geoip" in data
    assert data["geoip"]["mmdb_path"].endswith("GeoLite2-City.mmdb")


def test_setup_manager_needs_setup_flags_missing_geoip_extra(tmp_path: Path, monkeypatch):
    from backend.setup_manager import SetupManager

    manager = SetupManager(
        is_frozen=False,
        executable=Path(sys.executable),
        root=tmp_path,
        create_no_window=0,
        camoufox_command=lambda *a: ["camoufox", *a],
        import_available=lambda name: True,
    )
    monkeypatch.setattr(geoip_db, "geoip2_available", lambda: False)
    assert manager.needs_setup() is True
