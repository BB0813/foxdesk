from __future__ import annotations

import json
import shutil
import sys
from pathlib import Path

import pytest

from backend import core, geoip_db, tunnel

pytestmark = pytest.mark.skipif(sys.platform == "win32", reason="macOS platform tests")


def test_macos_config_home_uses_application_support(monkeypatch, tmp_path: Path):
    monkeypatch.delenv("FOXDESK_CONFIG_HOME", raising=False)
    monkeypatch.setattr(core.os, "name", "posix")
    monkeypatch.setattr(sys, "platform", "darwin")
    monkeypatch.setattr(Path, "home", classmethod(lambda cls: tmp_path))

    assert core._config_home() == tmp_path / "Library" / "Application Support"
    assert core.get_app_data_dir() == tmp_path / "Library" / "Application Support" / "FoxDesk"


def test_config_home_override_is_shared_by_platforms(monkeypatch, tmp_path: Path):
    override = tmp_path / "custom-config"
    monkeypatch.setenv("FOXDESK_CONFIG_HOME", str(override))
    monkeypatch.setattr(sys, "platform", "darwin")
    assert core._config_home() == override


def test_macos_preserves_explicit_xdg_config_home(monkeypatch, tmp_path: Path):
    monkeypatch.delenv("FOXDESK_CONFIG_HOME", raising=False)
    monkeypatch.setenv("XDG_CONFIG_HOME", str(tmp_path / "xdg"))
    monkeypatch.setattr(core.os, "name", "posix")
    monkeypatch.setattr(sys, "platform", "darwin")
    assert core._config_home() == tmp_path / "xdg"


def test_macos_legacy_config_dir_is_migrated(monkeypatch, tmp_path: Path):
    modern_home = tmp_path / "Library" / "Application Support"
    old_dir = tmp_path / ".config" / "FoxDesk"
    old_dir.mkdir(parents=True)
    (old_dir / "profiles.json").write_text('{"profiles": []}', encoding="utf-8")

    monkeypatch.delenv("FOXDESK_CONFIG_HOME", raising=False)
    monkeypatch.setattr(sys, "platform", "darwin")
    monkeypatch.setattr(Path, "home", classmethod(lambda cls: tmp_path))
    monkeypatch.setattr(core, "_config_home", lambda: modern_home)
    monkeypatch.setattr(core, "_legacy_app_data_dirs", lambda: [old_dir])

    core.migrate_legacy_data()
    target = modern_home / "FoxDesk"
    assert (target / "profiles.json").exists()
    assert (target / ".migrated_from_legacy_config_home").read_text(encoding="utf-8") == str(old_dir)


def test_empty_modern_dir_does_not_block_camoufox_manager_migration(tmp_path: Path, monkeypatch):
    home = tmp_path / "config"
    modern = home / "FoxDesk"
    legacy = home / "CamoufoxManager"
    modern.mkdir(parents=True)
    legacy.mkdir(parents=True)
    (legacy / "profiles.json").write_text("[]", encoding="utf-8")

    monkeypatch.setattr(core, "_config_home", lambda: home)
    monkeypatch.setattr(core, "_legacy_app_data_dirs", list)
    core.migrate_legacy_data()

    assert (modern / "profiles.json").read_text(encoding="utf-8") == "[]"
    assert (modern / ".migrated_from_camoufoxmanager").exists()


def test_macos_legacy_profile_paths_are_rewritten_to_new_root(tmp_path: Path, monkeypatch):
    modern_home = tmp_path / "Library" / "Application Support"
    old_root = tmp_path / ".config" / "CamoufoxManager"
    old_profiles = old_root / "profiles"
    old_profiles.mkdir(parents=True)
    old_user_dir = old_profiles / "default"
    old_user_dir.mkdir()
    (old_root / "profiles.json").write_text(
        json.dumps({"schema_version": 2, "profiles": [{"user_data_dir": str(old_user_dir)}]}),
        encoding="utf-8",
    )

    monkeypatch.setattr(core, "_config_home", lambda: modern_home)
    monkeypatch.setattr(core, "_legacy_app_data_dirs", lambda: [old_root])
    core.migrate_legacy_data()

    target = modern_home / "FoxDesk"
    data = __import__("json").loads((target / "profiles.json").read_text(encoding="utf-8"))
    assert data["profiles"][0]["user_data_dir"] == str(target / "profiles" / "default")


def test_macos_legacy_camoufox_manager_location_is_considered(tmp_path: Path, monkeypatch):
    modern_home = tmp_path / "Library" / "Application Support"
    old_root = tmp_path / ".config" / "CamoufoxManager"
    old_root.mkdir(parents=True)
    (old_root / "profiles.json").write_text("[]", encoding="utf-8")

    monkeypatch.setattr(sys, "platform", "darwin")
    monkeypatch.setattr(Path, "home", classmethod(lambda cls: tmp_path))
    monkeypatch.delenv("FOXDESK_CONFIG_HOME", raising=False)
    monkeypatch.setattr(core, "_config_home", lambda: modern_home)

    assert old_root in core._legacy_app_data_dirs()


def test_two_legacy_macos_roots_are_merged_into_one_migration(tmp_path: Path, monkeypatch):
    modern_home = tmp_path / "Library" / "Application Support"
    old_home = tmp_path / ".config"
    manager_root = old_home / "CamoufoxManager"
    fox_root = old_home / "FoxDesk"
    manager_root.mkdir(parents=True)
    fox_root.mkdir(parents=True)
    (manager_root / "proxies.json").write_text("[]", encoding="utf-8")
    (fox_root / "profiles.json").write_text("[]", encoding="utf-8")

    monkeypatch.setattr(core, "_config_home", lambda: modern_home)
    monkeypatch.setattr(core, "_legacy_app_data_dirs", lambda: [manager_root, fox_root])
    core.migrate_legacy_data()

    target = modern_home / "FoxDesk"
    assert (target / "proxies.json").exists()
    assert (target / "profiles.json").exists()


def test_failed_legacy_copy_does_not_leave_a_migration_mask(tmp_path: Path, monkeypatch):
    modern = tmp_path / "Application Support" / "FoxDesk"
    old = tmp_path / ".config" / "FoxDesk"
    old.mkdir(parents=True)
    (old / "profiles.json").write_text("[]", encoding="utf-8")
    original = core.shutil.copytree

    def fail_copy(*args, **kwargs):
        raise OSError("simulated disk full")

    monkeypatch.setattr(core.shutil, "copytree", fail_copy)
    assert core._migrate_tree_atomic([old], modern, ".migrated") is False
    assert not modern.exists()
    monkeypatch.setattr(core.shutil, "copytree", original)


def test_geoip_fallback_uses_macos_application_support(monkeypatch, tmp_path: Path):
    # Force the fallback branch without importing backend.core.DATA_DIR.
    monkeypatch.setattr(geoip_db, "app_data_dir", lambda explicit=None: tmp_path / "Library" / "Application Support" / "FoxDesk")
    assert geoip_db.mmdb_path() == (
        tmp_path / "Library" / "Application Support" / "FoxDesk" / "geoip" / geoip_db.MMDB_FILENAME
    )


def test_macos_xray_binary_uses_application_support_data_dir(tmp_path: Path, monkeypatch):
    binary = tmp_path / "bin" / "xray"
    binary.parent.mkdir(parents=True)
    binary.write_bytes(b"#!/bin/sh\n")
    binary.chmod(0o755)
    monkeypatch.setattr(core, "DATA_DIR", tmp_path)
    monkeypatch.setattr(shutil, "which", lambda _name: None)
    assert tunnel.find_xray_binary() == str(binary)


def test_mac_launcher_is_executable_and_mentions_app_bundle():
    path = Path(__file__).resolve().parents[1] / "Start-FoxDesk.command"
    assert path.exists()
    assert path.stat().st_mode & 0o111
    text = path.read_text(encoding="utf-8")
    assert "FoxDesk.app" in text
    assert "python3" in text
