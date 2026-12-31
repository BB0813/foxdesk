"""Create a macOS .icns file from static/logo.png on macOS CI.

The script is intentionally a no-op on non-macOS hosts so local/Linux/Windows
builds do not need Apple's ``sips`` or ``iconutil`` commands.
"""
from __future__ import annotations

import platform
import shutil
import subprocess
import tempfile
from pathlib import Path

ROOT = Path(__file__).resolve().parent
SOURCE = ROOT / "static" / "logo.png"
DEST = ROOT / "static" / "logo.icns"


def run(*args: str) -> None:
    subprocess.run(args, check=True, cwd=ROOT)


def main() -> int:
    if platform.system() != "Darwin":
        print("make_icns: skipped (not macOS)")
        return 0
    if not SOURCE.exists():
        raise SystemExit(f"missing icon source: {SOURCE}")
    if shutil.which("sips") is None or shutil.which("iconutil") is None:
        raise SystemExit("make_icns: sips and iconutil are required on macOS")

    # iconutil's documented iconset sizes stop at 512; the @2x variant
    # supplies the 1024px representation without a nonstandard 1024@2x file.
    sizes = (16, 32, 128, 256, 512)
    with tempfile.TemporaryDirectory(prefix="foxdesk-icon-") as raw_dir:
        iconset = Path(raw_dir) / "FoxDesk.iconset"
        iconset.mkdir()
        for size in sizes:
            for scale, suffix in ((1, ""), (2, "@2x")):
                pixels = size * scale
                target = iconset / f"icon_{size}x{size}{suffix}.png"
                run(
                    "sips",
                    "-z",
                    str(pixels),
                    str(pixels),
                    str(SOURCE),
                    "--out",
                    str(target),
                )
        DEST.parent.mkdir(parents=True, exist_ok=True)
        run("iconutil", "-c", "icns", str(iconset), "-o", str(DEST))
    print(f"Created {DEST} ({DEST.stat().st_size} bytes)")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
