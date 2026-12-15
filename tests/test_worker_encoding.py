from __future__ import annotations

import json
import os
import subprocess
import sys
from pathlib import Path

import pytest

from backend import camoufox_worker, chromium_worker
from backend.process_utils import force_utf8_stdio, utf8_env

ROOT = Path(__file__).resolve().parents[1]


class _GbkOnlyStream:
    """Mimics Windows stdout whose ANSI code page is GBK (cp936)."""

    def __init__(self) -> None:
        self.lines: list[str] = []

    def write(self, text: str) -> int:
        text.encode("gbk")  # raises UnicodeEncodeError for non-GBK characters
        self.lines.append(text)
        return len(text)

    def flush(self) -> None:
        pass


class _RecordingStream:
    def __init__(self) -> None:
        self.reconfigured: dict | None = None

    def reconfigure(self, **kwargs) -> None:
        self.reconfigured = kwargs


@pytest.mark.parametrize("worker", [camoufox_worker, chromium_worker])
def test_emit_falls_back_to_ascii_when_stream_rejects_character(worker, monkeypatch):
    stream = _GbkOnlyStream()
    monkeypatch.setattr(sys, "stdout", stream)
    worker.emit("error", message="맑은 고딕")
    payload = json.loads("".join(stream.lines).strip())
    assert payload == {"event": "error", "message": "맑은 고딕"}


def test_force_utf8_stdio_reconfigures_both_streams(monkeypatch):
    out, err = _RecordingStream(), _RecordingStream()
    monkeypatch.setattr(sys, "stdout", out)
    monkeypatch.setattr(sys, "stderr", err)
    force_utf8_stdio()
    assert out.reconfigured == {"encoding": "utf-8", "errors": "replace"}
    assert err.reconfigured == {"encoding": "utf-8", "errors": "replace"}


def test_utf8_env_forces_child_python_utf8():
    env = utf8_env({"PATH": "/bin"})
    assert env["PYTHONIOENCODING"] == "utf-8"
    assert env["PYTHONUTF8"] == "1"
    assert env["PATH"] == "/bin"


@pytest.mark.parametrize("script", ["backend/camoufox_worker.py", "backend/chromium_worker.py"])
def test_worker_survives_non_gbk_output_on_gbk_stdout(tmp_path: Path, script: str):
    """Regression for issue #10: Chinese Windows stdout is GBK; non-GBK chars killed the worker."""
    missing = tmp_path / "맑-missing.json"
    env = os.environ.copy()
    env["PYTHONIOENCODING"] = "gbk"
    env["PYTHONUTF8"] = "0"
    proc = subprocess.run(
        [sys.executable, str(ROOT / script), str(missing)],
        cwd=str(ROOT),
        env=env,
        capture_output=True,
        timeout=30,
    )
    assert proc.returncode == 66, proc.stderr.decode("utf-8", errors="replace")
    payload = json.loads(proc.stdout.decode("utf-8").strip().splitlines()[-1])
    assert payload["event"] == "error"
    assert "맑" in payload["message"]


def test_run_browser_emits_structured_error_when_launch_kwargs_fail(tmp_path: Path, monkeypatch):
    events: list[tuple[str, dict]] = []
    monkeypatch.setattr(camoufox_worker, "emit", lambda event, **p: events.append((event, p)))

    def boom(profile):
        raise RuntimeError("GeoIP setup failed: network down")

    monkeypatch.setattr(camoufox_worker, "safe_launch_kwargs", boom)
    rc = camoufox_worker.run_browser({"geoip": True}, tmp_path / "runtime.json")
    assert rc == 1
    assert events and events[-1][0] == "error"
    assert events[-1][1]["message"] == "GeoIP setup failed: network down"


def test_safe_launch_kwargs_prepares_geoip_only_when_enabled(monkeypatch):
    prepared: list[int] = []
    monkeypatch.setattr(camoufox_worker, "build_kwargs", lambda profile: {"geoip": bool(profile.get("geoip"))})
    monkeypatch.setattr(camoufox_worker, "_prepare_geoip_db", lambda: prepared.append(1))

    # Avoid the camoufox launch_options probe inside safe_launch_kwargs.
    import camoufox.utils

    monkeypatch.setattr(camoufox.utils, "launch_options", lambda **kwargs: {})

    camoufox_worker.safe_launch_kwargs({"geoip": False})
    assert prepared == []
    camoufox_worker.safe_launch_kwargs({"geoip": True})
    assert prepared == [1]
