#!/bin/zsh
# FoxDesk macOS launcher. Double-click this file from a source checkout,
# or use the .app bundle produced by the release build.
set -e
SCRIPT_DIR="${0:A:h}"
cd "$SCRIPT_DIR"

if [[ -x "$SCRIPT_DIR/FoxDesk.app/Contents/MacOS/FoxDesk" ]]; then
  open "$SCRIPT_DIR/FoxDesk.app"
  exit 0
fi

if ! command -v python3 >/dev/null 2>&1; then
  osascript -e 'display alert "FoxDesk needs Python 3" message "Install Python 3.12+ or download the macOS app bundle from GitHub Releases."'
  exit 1
fi
exec python3 "$SCRIPT_DIR/desktop.py"
