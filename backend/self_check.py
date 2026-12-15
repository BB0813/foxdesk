"""Self-check & auto-repair for FoxDesk's local runtime environment.

The System page "自检修复" button runs these checks and, when ``repair`` is
enabled (the default), automatically fixes what it can:

- ``data_dir``      create the FoxDesk data directory and verify it is writable
- ``package``       Camoufox Python package (source mode: pip install camoufox[geoip])
- ``geoip_extra``   geoip2/maxminddb for the GeoIP toggle (source: pip install)
- ``datapoints``    browserforge/apify fingerprint zip data (source: pip install)
- ``browser``       Camoufox browser binary (in-process fetch + default addons)
- ``geoip_db``      GeoLite2-City.mmdb (atomic download, ghproxy mirror fallback)

Frozen (PyInstaller) builds cannot pip-install at runtime: bundled components
that are missing are reported as failed with an update/reinstall hint — this
is the exact gap behind issue #10.
"""
from __future__ import annotations

import contextlib
import os
import subprocess
import sys
import threading
import time
from dataclasses import dataclass, field
from pathlib import Path
from typing import Any, Callable, Iterator, Sequence

from backend import geoip_db
from backend.process_utils import CREATE_NO_WINDOW, utf8_env

CHECK_IDS = ("data_dir", "package", "geoip_extra", "datapoints", "browser", "geoip_db")

# Same constraints as requirements.txt so the repair never downgrades the
# verified Camoufox 0.4.x line or drifts the frozen datapoint packages.
_PIP_REPAIR_PACKAGES = (
    "camoufox[geoip]>=0.4,<0.5",
    "browserforge>=1.2,<2",
    "apify-fingerprint-datapoints>=0.13,<0.14",
)

_DATAPOINT_FILES = (
    "input-network-definition.zip",
    "header-network-definition.zip",
    "fingerprint-network-definition.zip",
)


@dataclass
class SelfCheckItem:
    id: str
    status: str = "pending"  # pending | running | ok | repaired | missing | failed | skipped
    detail: str = ""
    action: str = ""


@dataclass
class SelfCheckState:
    status: str = "idle"  # idle | running | done | failed
    repair: bool = True
    checks: list[SelfCheckItem] = field(default_factory=list)
    logs: list[str] = field(default_factory=list)
    started_at: float | None = None
    finished_at: float | None = None
    error: str | None = None

    def view(self) -> dict[str, Any]:
        counts: dict[str, int] = {}
        for item in self.checks:
            counts[item.status] = counts.get(item.status, 0) + 1
        issues = counts.get("failed", 0) + counts.get("missing", 0)
        return {
            "status": self.status,
            "repair": self.repair,
            "ok": self.status == "done" and issues == 0,
            "summary": {
                "total": len(self.checks),
                "ok": counts.get("ok", 0),
                "repaired": counts.get("repaired", 0),
                "missing": counts.get("missing", 0),
                "failed": counts.get("failed", 0),
                "skipped": counts.get("skipped", 0),
                "issues": issues,
            },
            "checks": [
                {
                    "id": item.id,
                    "status": item.status,
                    "detail": item.detail,
                    "action": item.action,
                }
                for item in self.checks
            ],
            "logs": self.logs[-200:],
            "started_at": self.started_at,
            "finished_at": self.finished_at,
            "error": self.error,
        }


# ---- environment probes (module-level so tests can monkeypatch them) ----


def package_importable() -> bool:
    """Camoufox Python package (and its fingerprint module) importable."""
    try:
        import camoufox  # noqa: F401
        from camoufox import fingerprints  # noqa: F401
        from camoufox.pkgman import INSTALL_DIR  # noqa: F401

        return True
    except Exception:
        return False


def datapoints_status() -> tuple[bool, str]:
    """browserforge + apify_fingerprint_datapoints data/*.zip present."""
    try:
        import apify_fingerprint_datapoints
        import browserforge  # noqa: F401
    except Exception as exc:
        return False, str(exc)
    data_dir = Path(apify_fingerprint_datapoints.__file__).resolve().parent / "data"
    missing = [name for name in _DATAPOINT_FILES if not (data_dir / name).exists()]
    if missing:
        return False, f"missing datapoint files: {', '.join(missing)}"
    return True, str(data_dir)


def browser_status() -> tuple[bool, str]:
    """Camoufox browser binary present, supported and launchable."""
    try:
        from camoufox.pkgman import INSTALL_DIR, LAUNCH_FILE, OS_NAME, Version
    except Exception as exc:
        return False, f"camoufox package unavailable: {exc}"
    try:
        if not INSTALL_DIR.exists() or not any(INSTALL_DIR.iterdir()):
            return False, f"not installed ({INSTALL_DIR})"
        try:
            version = Version.from_path(INSTALL_DIR)
            version_text = version.full_string
            if not version.is_supported():
                return False, f"unsupported version {version_text}"
        except Exception as exc:
            return False, f"version check failed: {exc}"
        launch = INSTALL_DIR / LAUNCH_FILE[OS_NAME]
        if OS_NAME == "mac":
            launch = INSTALL_DIR / "Camoufox.app" / "Contents" / "MacOS" / "camoufox"
        if not Path(launch).exists():
            return False, f"binary missing: {launch}"
        return True, f"{INSTALL_DIR} (v{version_text})"
    except Exception as exc:
        return False, str(exc)


def run_command(
    command: list[str],
    *,
    cwd: Path,
    timeout: int = 300,
    log: Callable[[str], None] | None = None,
) -> dict[str, Any]:
    if log:
        log(f"$ {' '.join(command)}")
    try:
        completed = subprocess.run(
            command,
            cwd=str(cwd),
            text=True,
            encoding="utf-8",
            errors="replace",
            env=utf8_env(),
            capture_output=True,
            timeout=timeout,
            creationflags=CREATE_NO_WINDOW,
        )
    except Exception as exc:
        if log:
            log(f"[error] {exc}")
        return {"ok": False, "returncode": None, "stdout": "", "stderr": str(exc)}
    out = (completed.stdout or "").strip()
    err = (completed.stderr or "").strip()
    if log:
        for line in (out.splitlines() + err.splitlines())[-30:]:
            log(line)
    return {"ok": completed.returncode == 0, "returncode": completed.returncode, "stdout": out, "stderr": err}


@contextlib.contextmanager
def github_mirror(prefix: str | None) -> Iterator[None]:
    """Rewrite GitHub URLs through a ghproxy-style prefix while active."""
    if not prefix:
        yield
        return
    import requests

    base = prefix.strip().rstrip("/") + "/"
    original_get = requests.get

    def rewritten_get(url: Any, *args: Any, **kwargs: Any) -> Any:
        if isinstance(url, str) and not url.startswith(base):
            if "github.com" in url or "githubusercontent.com" in url:
                url = base + url
        return original_get(url, *args, **kwargs)

    requests.get = rewritten_get  # type: ignore[assignment]
    try:
        yield
    finally:
        requests.get = original_get  # type: ignore[assignment]


class SelfCheckManager:
    """Runs environment checks in a background thread and auto-repairs."""

    def __init__(self, *, is_frozen: bool, root: Path, data_dir: Path) -> None:
        self.is_frozen = bool(is_frozen)
        self.root = Path(root)
        self.data_dir = Path(data_dir)
        self.lock = threading.RLock()
        self.state = SelfCheckState()
        self._thread: threading.Thread | None = None
        self._deps_repair_result: dict[str, Any] | None = None

    # ---- public API ----

    def status(self) -> dict[str, Any]:
        with self.lock:
            data = self.state.view()
        data["frozen"] = self.is_frozen
        data["started"] = self.state.status == "running"
        return data

    def start(self, *, repair: bool = True) -> dict[str, Any]:
        """Start a check run in a background thread (idempotent while running)."""
        with self.lock:
            if self.state.status == "running" and self._thread and self._thread.is_alive():
                return self.status()
            self._begin(bool(repair))
            thread = threading.Thread(
                target=self._run_pipeline,
                args=(bool(repair),),
                daemon=True,
                name="foxdesk-selfcheck",
            )
            self._thread = thread
            thread.start()
        return self.status()

    def run(self, *, repair: bool = True) -> dict[str, Any]:
        """Run checks synchronously (tests / CLI callers)."""
        with self.lock:
            if self.state.status == "running" and self._thread and self._thread.is_alive():
                thread = self._thread
            else:
                self._begin(bool(repair))
                thread = None
        if thread is not None:
            thread.join()
            return self.status()
        self._run_pipeline(bool(repair))
        return self.status()

    # ---- internals ----

    def _begin(self, repair: bool) -> None:
        self._deps_repair_result = None
        self.state = SelfCheckState(
            status="running",
            repair=repair,
            checks=[SelfCheckItem(id=cid) for cid in CHECK_IDS],
            started_at=time.time(),
        )

    def _log(self, line: str) -> None:
        text = str(line)
        with self.lock:
            self.state.logs.append(text)
            if len(self.state.logs) > 1000:
                self.state.logs = self.state.logs[-1000:]

    def _set_item(self, check_id: str, **fields: Any) -> None:
        with self.lock:
            for item in self.state.checks:
                if item.id == check_id:
                    for key, value in fields.items():
                        setattr(item, key, value)
                    break

    def _finish(self, check_id: str, status: str, detail: str = "", action: str = "") -> None:
        self._set_item(check_id, status=status, detail=detail, action=action)
        suffix = f" — {action}" if action else ""
        self._log(f"[{check_id}] {status}: {detail}{suffix}")

    def _mirror_prefixes(self) -> list[str]:
        try:
            return list(geoip_db.mirror_prefixes_from_settings(self.data_dir))
        except Exception:
            return []

    def _pip_install(self, packages: Sequence[str], *, timeout: int = 300) -> dict[str, Any]:
        command = [sys.executable, "-m", "pip", "install", "--upgrade", *packages]
        return run_command(command, cwd=self.root, timeout=timeout, log=self._log)

    def _repair_python_deps(self) -> dict[str, Any] | None:
        """Source-mode pip repair (once per run); frozen builds cannot install."""
        if self.is_frozen:
            return None
        if self._deps_repair_result is None:
            self._log("installing missing Python dependencies via pip")
            self._deps_repair_result = self._pip_install(_PIP_REPAIR_PACKAGES, timeout=600)
        return self._deps_repair_result

    def _repair_failure_detail(self, result: dict[str, Any] | None, fallback: str) -> str:
        if not result:
            return fallback
        detail = (result.get("stderr") or result.get("stdout") or fallback).strip()
        return detail[-400:]

    def _run_pipeline(self, repair: bool) -> None:
        try:
            self._check_data_dir(repair)
            self._check_package(repair)
            self._check_geoip_extra(repair)
            self._check_datapoints(repair)
            self._check_browser(repair)
            self._check_geoip_db(repair)
            with self.lock:
                self.state.status = "done"
                self.state.finished_at = time.time()
            self._log("self-check complete")
        except Exception as exc:
            with self.lock:
                self.state.status = "failed"
                self.state.error = str(exc)
                self.state.finished_at = time.time()
            self._log(f"[failed] {exc}")

    # ---- individual checks ----

    def _check_data_dir(self, repair: bool) -> bool:
        self._set_item("data_dir", status="running")
        created = False
        try:
            if not self.data_dir.exists():
                if not repair:
                    self._finish("data_dir", "missing", f"data directory missing: {self.data_dir}")
                    return False
                self.data_dir.mkdir(parents=True, exist_ok=True)
                created = True
            probe = self.data_dir / f".selfcheck-{os.getpid()}-{threading.get_ident()}.tmp"
            probe.write_text("ok", encoding="utf-8")
            probe.unlink(missing_ok=True)
        except Exception as exc:
            self._finish("data_dir", "failed", str(exc))
            return False
        if created:
            self._finish("data_dir", "repaired", str(self.data_dir), "created data directory")
        else:
            self._finish("data_dir", "ok", str(self.data_dir))
        return True

    def _check_package(self, repair: bool) -> bool:
        self._set_item("package", status="running")
        if package_importable():
            self._finish("package", "ok", "camoufox package importable")
            return True
        if not repair:
            self._finish("package", "missing", "camoufox package not importable")
            return False
        if self.is_frozen:
            self._finish(
                "package",
                "failed",
                "camoufox 组件未随安装包提供，请更新或重新安装 FoxDesk",
                "frozen build cannot pip-install at runtime",
            )
            return False
        result = self._repair_python_deps()
        if package_importable():
            self._finish("package", "repaired", "camoufox package installed", "pip install camoufox[geoip]")
            return True
        self._finish(
            "package",
            "failed",
            self._repair_failure_detail(result, "camoufox package still not importable"),
            "pip install camoufox[geoip] failed",
        )
        return False

    def _check_geoip_extra(self, repair: bool) -> bool:
        self._set_item("geoip_extra", status="running")
        if geoip_db.geoip2_available():
            self._finish("geoip_extra", "ok", "geoip2 available")
            return True
        if not repair:
            self._finish("geoip_extra", "missing", "geoip2 module not importable")
            return False
        if self.is_frozen:
            self._finish(
                "geoip_extra",
                "failed",
                "当前安装包未包含 GeoIP 组件 (geoip2)，请更新或重新安装 FoxDesk",
                "frozen build cannot pip-install at runtime",
            )
            return False
        result = self._repair_python_deps()
        if geoip_db.geoip2_available():
            self._finish("geoip_extra", "repaired", "geoip2 installed", "pip install camoufox[geoip]")
            return True
        self._finish(
            "geoip_extra",
            "failed",
            self._repair_failure_detail(result, "geoip2 still not importable"),
            "pip install camoufox[geoip] failed",
        )
        return False

    def _check_datapoints(self, repair: bool) -> bool:
        self._set_item("datapoints", status="running")
        ok, detail = datapoints_status()
        if ok:
            self._finish("datapoints", "ok", detail)
            return True
        if not repair:
            self._finish("datapoints", "missing", detail)
            return False
        if self.is_frozen:
            self._finish(
                "datapoints",
                "failed",
                f"指纹数据缺失 ({detail})，请更新或重新安装 FoxDesk",
                "frozen build cannot pip-install at runtime",
            )
            return False
        result = self._repair_python_deps()
        ok, detail = datapoints_status()
        if ok:
            self._finish(
                "datapoints",
                "repaired",
                detail,
                "pip install browserforge apify-fingerprint-datapoints",
            )
            return True
        self._finish(
            "datapoints",
            "failed",
            self._repair_failure_detail(result, detail),
            "pip install browserforge apify-fingerprint-datapoints failed",
        )
        return False

    def _check_browser(self, repair: bool) -> bool:
        self._set_item("browser", status="running")
        ok, detail = browser_status()
        if ok:
            self._finish("browser", "ok", detail)
            return True
        if not repair:
            self._finish("browser", "missing", detail)
            return False
        if not self.is_frozen and not package_importable():
            self._finish(
                "browser",
                "failed",
                "Camoufox package unavailable; cannot download browser binary",
                "install camoufox[geoip] first",
            )
            return False
        self._log(f"downloading Camoufox browser files ({detail})")
        last_error: Exception | None = None
        prefixes = [p for p in self._mirror_prefixes()[:1]] + [None]
        for prefix in prefixes:
            try:
                self._fetch_browser_inprocess(prefix)
                last_error = None
                break
            except Exception as exc:
                last_error = exc
                self._log(f"browser fetch via {prefix or 'official GitHub'} failed: {exc}")
        if last_error is not None and not self.is_frozen:
            try:
                self._run_cli_fetch()
                last_error = None
            except Exception as exc:
                self._log(f"CLI browser fetch failed: {exc}")
                last_error = exc
        ok, detail = browser_status()
        if ok:
            self._finish("browser", "repaired", detail, "downloaded Camoufox browser")
            return True
        self._finish(
            "browser",
            "failed",
            (str(last_error) if last_error else "") or detail,
            "camoufox browser fetch failed",
        )
        return False

    def _fetch_browser_inprocess(self, prefix: str | None) -> None:
        if prefix:
            self._log(f"using download mirror: {prefix}")
        with github_mirror(prefix):
            from camoufox.__main__ import CamoufoxUpdate

            self._log("fetch: CamoufoxUpdate().update()")
            CamoufoxUpdate().update()
            try:
                from camoufox.addons import DefaultAddons, maybe_download_addons

                maybe_download_addons(list(DefaultAddons))
            except Exception as exc:
                self._log(f"addons download skipped: {exc}")

    def _run_cli_fetch(self) -> None:
        if self.is_frozen:
            raise RuntimeError("camoufox CLI unavailable in frozen build")
        self._log("fallback: camoufox fetch via CLI")
        result = run_command(
            [sys.executable, "-m", "camoufox", "fetch"],
            cwd=self.root,
            timeout=600,
            log=self._log,
        )
        if not result.get("ok"):
            raise RuntimeError(result.get("stderr") or result.get("stdout") or "camoufox fetch failed")

    def _check_geoip_db(self, repair: bool) -> bool:
        self._set_item("geoip_db", status="running")
        path = geoip_db.mmdb_path(self.data_dir)
        if geoip_db.is_valid_mmdb(path):
            self._finish("geoip_db", "ok", str(path))
            return True
        if not repair:
            self._finish("geoip_db", "missing", f"GeoLite2-City.mmdb missing or invalid: {path}")
            return False
        if not geoip_db.geoip2_available():
            self._finish(
                "geoip_db",
                "failed",
                "geoip2 module unavailable — install camoufox[geoip] first",
                "skipped GeoIP database download",
            )
            return False
        self._log(f"downloading GeoIP database {geoip_db.MMDB_FILENAME} (~48 MB)")
        try:
            geoip_db.ensure_mmdb(
                self.data_dir,
                mirror_prefixes=geoip_db.mirror_prefixes_from_settings(self.data_dir),
                log=self._log,
            )
        except Exception as exc:
            self._finish("geoip_db", "failed", str(exc), "GeoLite2-City.mmdb download failed")
            return False
        if geoip_db.is_valid_mmdb(path):
            self._finish("geoip_db", "repaired", str(path), "downloaded GeoLite2-City.mmdb")
            return True
        self._finish("geoip_db", "failed", f"database still invalid at {path}")
        return False
