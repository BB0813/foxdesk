from __future__ import annotations

import json
import sys
from pathlib import Path

import pytest

from backend import geoip_db


def test_mmdb_path_uses_explicit_data_root(tmp_path: Path):
    assert geoip_db.mmdb_path(tmp_path) == tmp_path / "geoip" / "GeoLite2-City.mmdb"


def test_configure_camoufox_mmdb_points_locale_at_persistent_path(tmp_path: Path, monkeypatch):
    from camoufox import locale as camoufox_locale

    monkeypatch.setattr(camoufox_locale, "MMDB_FILE", camoufox_locale.MMDB_FILE, raising=False)
    path = geoip_db.configure_camoufox_mmdb(tmp_path)
    assert path == tmp_path / "geoip" / geoip_db.MMDB_FILENAME
    assert camoufox_locale.MMDB_FILE == path


def test_is_valid_mmdb_rejects_missing_tiny_and_garbage(tmp_path: Path):
    assert geoip_db.is_valid_mmdb(tmp_path / "missing.mmdb") is False
    tiny = tmp_path / "tiny.mmdb"
    tiny.write_bytes(b"x")
    assert geoip_db.is_valid_mmdb(tiny) is False
    garbage = tmp_path / "garbage.mmdb"
    garbage.write_bytes(b"not a maxmind database" * 200)
    assert geoip_db.is_valid_mmdb(garbage) is False


def test_mirror_candidates_mirrors_first_and_https_only():
    urls = geoip_db._mirror_candidates(
        "https://github.com/a/b", ["https://m1.example/", "http://insecure.example", "https://m1.example"]
    )
    assert urls == [
        "https://m1.example/https://github.com/a/b",
        "https://github.com/a/b",
    ]
    assert geoip_db._mirror_candidates("https://github.com/a/b", []) == ["https://github.com/a/b"]


class _FakeResponse:
    def __init__(self, payload=None, content: bytes = b"", headers: dict | None = None):
        self._payload = payload
        self._content = content
        self.headers = headers or {}
        self.closed = False

    def raise_for_status(self):
        return None

    def json(self):
        return self._payload

    def iter_content(self, chunk_size: int = 8192):
        for i in range(0, len(self._content), chunk_size):
            yield self._content[i : i + chunk_size]

    def close(self):
        self.closed = True


def test_download_mmdb_tries_mirror_first_then_direct_and_replaces_atomically(tmp_path: Path, monkeypatch):
    import requests

    api_payload = {
        "assets": [
            {"name": "GeoLite2-Country.mmdb", "browser_download_url": "https://github.com/dl/country.mmdb"},
            {"name": "GeoLite2-City.mmdb", "browser_download_url": "https://github.com/dl/city.mmdb"},
        ]
    }
    seen: list[str] = []
    body = b"m" * 4096

    def fake_get(url, **kwargs):
        seen.append(url)
        if "api.github.com" in url:
            if not url.startswith("https://mirror.example/"):
                raise RuntimeError("blocked direct")
            return _FakeResponse(payload=api_payload)
        if url == "https://mirror.example/https://github.com/dl/city.mmdb":
            raise RuntimeError("mirror download failed")
        if url == "https://github.com/dl/city.mmdb":
            return _FakeResponse(content=body, headers={"content-length": str(len(body))})
        raise RuntimeError(f"unexpected url {url}")

    monkeypatch.setattr(requests, "get", fake_get)
    monkeypatch.setattr(
        geoip_db,
        "is_valid_mmdb",
        lambda p: Path(p).is_file() and Path(p).stat().st_size == len(body),
    )
    logs: list[str] = []
    dest = tmp_path / "geoip" / geoip_db.MMDB_FILENAME
    result = geoip_db.download_mmdb(dest, mirror_prefixes=["https://mirror.example/"], log=logs.append)

    assert result == dest
    assert dest.read_bytes() == body
    assert seen[0] == "https://mirror.example/" + geoip_db._LATEST_API
    assert "https://mirror.example/https://github.com/dl/city.mmdb" in seen
    assert seen[-1] == "https://github.com/dl/city.mmdb"
    # Atomic write: no leftover partial files next to the final database.
    assert [p.name for p in dest.parent.iterdir()] == [geoip_db.MMDB_FILENAME]
    assert any("database ready" in line for line in logs)


def test_download_mmdb_failure_leaves_no_file(tmp_path: Path, monkeypatch):
    import requests

    def fake_get(url, **kwargs):
        raise RuntimeError("offline")

    monkeypatch.setattr(requests, "get", fake_get)
    dest = tmp_path / "geoip" / geoip_db.MMDB_FILENAME
    with pytest.raises(RuntimeError, match="could not resolve"):
        geoip_db.download_mmdb(dest, mirror_prefixes=["https://mirror.example/"])
    assert not dest.exists()
    assert not list((tmp_path / "geoip").glob("*.part"))


def test_ensure_mmdb_adopts_legacy_camoufox_copy(tmp_path: Path, monkeypatch):
    legacy = tmp_path / "legacy" / geoip_db.MMDB_FILENAME
    legacy.parent.mkdir(parents=True)
    legacy.write_bytes(b"legacy-mmdb")
    dest = geoip_db.mmdb_path(tmp_path)
    monkeypatch.setattr(geoip_db, "_legacy_mmdb_paths", lambda: [legacy])
    monkeypatch.setattr(
        geoip_db, "is_valid_mmdb", lambda p: Path(p) in {legacy, dest} and Path(p).exists()
    )

    def fail_download(*args, **kwargs):  # pragma: no cover - must not be called
        raise AssertionError("download should not run when a legacy copy exists")

    monkeypatch.setattr(geoip_db, "download_mmdb", fail_download)
    path = geoip_db.ensure_mmdb(tmp_path)
    assert path == dest
    assert dest.read_bytes() == b"legacy-mmdb"


def test_mirror_prefixes_from_settings(tmp_path: Path):
    (tmp_path / "settings.json").write_text(json.dumps({"update_mirror": "official"}), encoding="utf-8")
    assert geoip_db.mirror_prefixes_from_settings(tmp_path) == []
    (tmp_path / "settings.json").write_text(json.dumps({"update_mirror": "ghproxy"}), encoding="utf-8")
    prefixes = geoip_db.mirror_prefixes_from_settings(tmp_path)
    assert prefixes and all(p.startswith("https://") for p in prefixes)


def test_prepare_for_launch_requires_geoip2(tmp_path: Path, monkeypatch):
    monkeypatch.setattr(geoip_db, "geoip2_available", lambda: False)
    with pytest.raises(RuntimeError, match="geoip2"):
        geoip_db.prepare_for_launch(tmp_path)


def test_prepare_for_launch_configures_path_without_download(tmp_path: Path, monkeypatch):
    from camoufox import locale as camoufox_locale

    monkeypatch.setattr(camoufox_locale, "MMDB_FILE", camoufox_locale.MMDB_FILE, raising=False)
    dest = geoip_db.mmdb_path(tmp_path)
    monkeypatch.setattr(geoip_db, "geoip2_available", lambda: True)
    monkeypatch.setattr(geoip_db, "is_valid_mmdb", lambda p: Path(p) == dest)

    def unexpected_download(*args, **kwargs):  # pragma: no cover - must not be called
        raise AssertionError("download should not run for a valid database")

    monkeypatch.setattr(geoip_db, "ensure_mmdb", unexpected_download)
    path = geoip_db.prepare_for_launch(tmp_path)
    assert path == dest
    assert camoufox_locale.MMDB_FILE == dest


def test_prepare_for_launch_downloads_when_missing(tmp_path: Path, monkeypatch):
    from camoufox import locale as camoufox_locale

    monkeypatch.setattr(camoufox_locale, "MMDB_FILE", camoufox_locale.MMDB_FILE, raising=False)
    monkeypatch.setattr(geoip_db, "geoip2_available", lambda: True)
    monkeypatch.setattr(geoip_db, "is_valid_mmdb", lambda p: False)
    monkeypatch.setattr(geoip_db, "mirror_prefixes_from_settings", lambda root=None: ["https://m.example/"])
    seen: dict = {}

    def fake_ensure(data_root=None, **kwargs):
        seen["root"] = data_root
        seen["kwargs"] = kwargs
        return geoip_db.mmdb_path(tmp_path)

    monkeypatch.setattr(geoip_db, "ensure_mmdb", fake_ensure)
    logs: list[str] = []
    geoip_db.prepare_for_launch(tmp_path, log=logs.append)
    assert seen["root"] == tmp_path
    assert seen["kwargs"]["mirror_prefixes"] == ["https://m.example/"]
    assert any("downloading" in line for line in logs)


def _make_setup_manager(tmp_path: Path):
    from backend.setup_manager import SetupManager

    return SetupManager(
        is_frozen=False,
        executable=Path(sys.executable),
        root=tmp_path,
        create_no_window=0,
        camoufox_command=lambda *a: ["camoufox", *a],
        import_available=lambda name: False,
    )


def test_setup_manager_ensure_geoip_db_logs_when_unavailable(tmp_path: Path, monkeypatch):
    monkeypatch.setattr(geoip_db, "geoip2_available", lambda: False)
    manager = _make_setup_manager(tmp_path)
    manager._ensure_geoip_db(None)
    assert any("geoip2 module missing" in line for line in manager.state.logs)


def test_setup_manager_ensure_geoip_db_uses_channel_mirror(tmp_path: Path, monkeypatch):
    target = tmp_path / "geoip" / geoip_db.MMDB_FILENAME
    monkeypatch.setattr(geoip_db, "geoip2_available", lambda: True)
    monkeypatch.setattr(geoip_db, "mmdb_path", lambda data_root=None: target)
    monkeypatch.setattr(geoip_db, "is_valid_mmdb", lambda p: False)
    seen: dict = {}

    def fake_ensure(data_root=None, **kwargs):
        seen.update(kwargs)
        return target

    monkeypatch.setattr(geoip_db, "ensure_mmdb", fake_ensure)
    manager = _make_setup_manager(tmp_path)
    manager._ensure_geoip_db("https://mirror.example/")
    assert seen["mirror_prefixes"] == ["https://mirror.example/"]
    assert any("geoip" in line for line in manager.state.logs)
