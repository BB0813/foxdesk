"""GeoIP database helpers for Camoufox ``geoip`` profiles.

Camoufox resolves the exit-IP geolocation from a MaxMind ``GeoLite2-City.mmdb``
file (``camoufox.locale.MMDB_FILE``). Its default location lives inside the
installed ``camoufox`` package — in the frozen build that is
``_internal/camoufox``, which is wiped by every upgrade and can be read-only
under Program Files. FoxDesk keeps its own copy in the user data directory
and points ``camoufox.locale.MMDB_FILE`` at it before each launch.

The downloader below fetches the upstream release asset used by Camoufox
(``P3TERX/GeoLite.mmdb``), but adds what Camoufox's built-in helper lacks:
atomic temp-file + replace (a half-written mmdb breaks the next launch),
mirror fallbacks for restricted networks, and validation before accepting.
"""
from __future__ import annotations

import json
import os
import shutil
import sys
import tempfile
from pathlib import Path
from typing import Any, Callable, Sequence

MMDB_FILENAME = "GeoLite2-City.mmdb"
MMDB_REPO = "P3TERX/GeoLite.mmdb"
_LATEST_API = f"https://api.github.com/repos/{MMDB_REPO}/releases/latest"
_USER_AGENT = "FoxDesk-GeoIP"
_CHUNK_SIZE = 256 * 1024

Logger = Callable[[str], None] | None


def app_data_dir(explicit: Path | str | None = None) -> Path:
    """Resolve FoxDesk's data dir (same value as ``backend.core.DATA_DIR``)."""
    if explicit:
        return Path(explicit)
    try:
        from backend.core import DATA_DIR

        return Path(DATA_DIR)
    except Exception:
        pass
    if os.name == "nt":
        base = os.environ.get("APPDATA")
        home = Path(base) if base else Path.home() / "AppData" / "Roaming"
    elif sys.platform == "darwin":
        base = os.environ.get("FOXDESK_CONFIG_HOME") or os.environ.get("XDG_CONFIG_HOME")
        home = Path(base).expanduser() if base else Path.home() / "Library" / "Application Support"
    else:
        base = os.environ.get("FOXDESK_CONFIG_HOME") or os.environ.get("XDG_CONFIG_HOME")
        home = Path(base).expanduser() if base else Path.home() / ".config"
    return home / "FoxDesk"


def mmdb_path(data_root: Path | str | None = None) -> Path:
    """Persistent location of FoxDesk's GeoLite2-City.mmdb copy."""
    return app_data_dir(data_root) / "geoip" / MMDB_FILENAME


def geoip2_available() -> bool:
    """True when the optional ``geoip2`` module (camoufox[geoip]) is importable."""
    try:
        import geoip2.database  # noqa: F401

        return True
    except Exception:
        return False


def is_valid_mmdb(path: Path | str) -> bool:
    """Cheap structural check: can maxminddb open the file and read metadata?"""
    path = Path(path)
    try:
        if not path.is_file() or path.stat().st_size < 1024:
            return False
        import maxminddb

        reader = maxminddb.open_database(str(path))
        try:
            meta = reader.metadata()
            return bool(getattr(meta, "node_count", 0))
        finally:
            reader.close()
    except Exception:
        return False


def configure_camoufox_mmdb(data_root: Path | str | None = None) -> Path:
    """Point ``camoufox.locale.MMDB_FILE`` at FoxDesk's persistent copy.

    Safe to call before or after importing camoufox: the function reads the
    module global ``MMDB_FILE`` at call time.
    """
    path = mmdb_path(data_root)
    try:
        from camoufox import locale as camoufox_locale

        camoufox_locale.MMDB_FILE = path
    except Exception:
        pass
    return path


def _legacy_mmdb_paths() -> list[Path]:
    """Where Camoufox's own download_mmdb() would have saved the database."""
    paths: list[Path] = []
    try:
        from camoufox.pkgman import LOCAL_DATA

        paths.append(Path(LOCAL_DATA) / MMDB_FILENAME)
    except Exception:
        pass
    return paths


def _mirror_candidates(url: str, mirror_prefixes: Sequence[str]) -> list[str]:
    """Mirror-prefixed candidates first, original URL last; https only."""
    urls: list[str] = []
    for raw_prefix in mirror_prefixes or ():
        prefix = str(raw_prefix or "").strip()
        if not prefix:
            continue
        if "://" not in prefix:
            prefix = "https://" + prefix
        if not prefix.lower().startswith("https://"):
            continue
        prefix = prefix.rstrip("/") + "/"
        candidate = url if url.startswith(prefix) else prefix + url
        if candidate not in urls:
            urls.append(candidate)
    if url not in urls:
        urls.append(url)
    return urls


def mirror_prefixes_from_settings(data_root: Path | str | None = None) -> list[str]:
    """ghproxy prefixes when the user's update mirror setting is ghproxy."""
    try:
        settings_file = app_data_dir(data_root) / "settings.json"
        data: dict[str, Any] = json.loads(settings_file.read_text(encoding="utf-8"))
    except Exception:
        data = {}
    mirror = str(data.get("update_mirror") or "ghproxy").strip().lower()
    if mirror != "ghproxy":
        return []
    try:
        from backend.update_manager import GHPROXY_PREFIXES

        return list(GHPROXY_PREFIXES)
    except Exception:
        return ["https://ghproxy.net/", "https://mirror.ghproxy.com/"]


def _resolve_asset_url(
    requests_mod: Any,
    mirror_prefixes: Sequence[str],
    timeout: float,
) -> str:
    headers = {"Accept": "application/vnd.github+json", "User-Agent": _USER_AGENT}
    errors: list[str] = []
    for url in _mirror_candidates(_LATEST_API, mirror_prefixes):
        try:
            resp = requests_mod.get(url, headers=headers, timeout=timeout)
            try:
                resp.raise_for_status()
                payload = resp.json()
            finally:
                close = getattr(resp, "close", None)
                if close is not None:
                    close()
            releases = payload if isinstance(payload, list) else [payload]
            for release in releases:
                if not isinstance(release, dict):
                    continue
                for asset in release.get("assets") or []:
                    name = str(asset.get("name") or "")
                    asset_url = asset.get("browser_download_url")
                    if name.endswith("-City.mmdb") and asset_url:
                        return str(asset_url)
            errors.append(f"{url}: no -City.mmdb asset")
        except Exception as exc:
            errors.append(f"{url}: {exc}")
    raise RuntimeError(
        "could not resolve GeoLite2-City.mmdb release asset: " + "; ".join(errors[-3:])
    )


def download_mmdb(
    dest: Path | str,
    *,
    mirror_prefixes: Sequence[str] = (),
    log: Logger = None,
    timeout: float = 30.0,
) -> Path:
    """Download GeoLite2-City.mmdb into ``dest`` atomically and validate it."""
    import requests

    dest = Path(dest)
    dest.parent.mkdir(parents=True, exist_ok=True)
    asset_url = _resolve_asset_url(requests, mirror_prefixes, timeout)
    candidates = _mirror_candidates(asset_url, mirror_prefixes)

    last_error: Exception | None = None
    for url in candidates:
        tmp_path: Path | None = None
        try:
            resp = requests.get(
                url,
                stream=True,
                timeout=(timeout, 120.0),
                headers={"User-Agent": _USER_AGENT},
            )
            try:
                resp.raise_for_status()
                total = int(resp.headers.get("content-length") or 0)
                fd, tmp_name = tempfile.mkstemp(
                    prefix=dest.name + ".", suffix=".part", dir=str(dest.parent)
                )
                tmp_path = Path(tmp_name)
                written = 0
                next_percent_mark = 25
                with os.fdopen(fd, "wb") as fh:
                    for chunk in resp.iter_content(chunk_size=_CHUNK_SIZE):
                        if not chunk:
                            continue
                        fh.write(chunk)
                        written += len(chunk)
                        if log and total >= 10 * 1024 * 1024:
                            pct = min(100, int(written * 100 / total))
                            if pct >= next_percent_mark:
                                log(
                                    f"geoip: downloading {MMDB_FILENAME} "
                                    f"{pct}% ({written // (1024 * 1024)} MB)"
                                )
                                next_percent_mark = (pct // 25 + 1) * 25
            finally:
                close = getattr(resp, "close", None)
                if close is not None:
                    close()
            if not is_valid_mmdb(tmp_path):
                raise RuntimeError("downloaded file is not a valid MaxMind database")
            os.replace(tmp_path, dest)
            tmp_path = None
            if log:
                log(f"geoip: database ready at {dest}")
            return dest
        except Exception as exc:
            last_error = exc
        finally:
            if tmp_path is not None:
                try:
                    tmp_path.unlink(missing_ok=True)
                except OSError:
                    pass
    raise RuntimeError(f"failed to download {MMDB_FILENAME}: {last_error}")


def ensure_mmdb(
    data_root: Path | str | None = None,
    *,
    mirror_prefixes: Sequence[str] = (),
    log: Logger = None,
    timeout: float = 30.0,
) -> Path:
    """Return a valid mmdb at FoxDesk's persistent path, downloading if needed."""
    path = mmdb_path(data_root)
    if is_valid_mmdb(path):
        return path
    # Adopt a valid copy downloaded by Camoufox's own helper (source mode).
    for legacy in _legacy_mmdb_paths():
        try:
            if legacy == path or not is_valid_mmdb(legacy):
                continue
            path.parent.mkdir(parents=True, exist_ok=True)
            tmp_path = path.with_name(f"{path.name}.{os.getpid()}.part")
            shutil.copyfile(legacy, tmp_path)
            os.replace(tmp_path, path)
            if log:
                log(f"geoip: reused existing database from {legacy}")
            return path
        except Exception:
            continue
    download_mmdb(path, mirror_prefixes=mirror_prefixes, log=log, timeout=timeout)
    return path


def prepare_for_launch(
    data_root: Path | str | None = None,
    *,
    log: Logger = None,
) -> Path:
    """Prepare Camoufox GeoIP before a worker launches a profile.

    Configures the persistent mmdb path and downloads the database on first
    use (when it is missing or corrupted). Raises RuntimeError with an
    actionable message when the optional ``geoip2`` module is not present.
    """
    path = configure_camoufox_mmdb(data_root)
    if not geoip2_available():
        raise RuntimeError(
            "GeoIP support is missing in this FoxDesk build (the geoip2 module is not "
            'bundled). Update/reinstall FoxDesk, or in source mode run: pip install "camoufox[geoip]"'
        )
    if is_valid_mmdb(path):
        return path
    if log:
        log(f"geoip: database missing, downloading {MMDB_FILENAME} (~48 MB)")
    return ensure_mmdb(
        data_root,
        mirror_prefixes=mirror_prefixes_from_settings(data_root),
        log=log,
    )
