#!/usr/bin/env bash
# Install the native FoxDesk .app for the current Mac architecture.
# Usage: bash tools/install-macos.sh [version]
# Example: bash tools/install-macos.sh 1.6.4
set -euo pipefail

REPO="BB0813/foxdesk"
VERSION="${1:-}"
ARCH="$(uname -m)"
case "$ARCH" in
  arm64) ASSET_ARCH="arm64" ;;
  x86_64) ASSET_ARCH="x64" ;;
  *) echo "Unsupported macOS architecture: $ARCH" >&2; exit 2 ;;
esac

if [[ -z "$VERSION" ]]; then
  LATEST_URL="$(curl -fsSIL -o /dev/null -w '%{url_effective}' "https://github.com/$REPO/releases/latest")"
  VERSION="${LATEST_URL##*/}"
  VERSION="${VERSION#v}"
fi
VERSION="${VERSION#v}"
TAG="v$VERSION"
ASSET="FoxDesk-macos-${ASSET_ARCH}-${VERSION}.zip"
BASE="https://github.com/$REPO/releases/download/$TAG"
TMP="$(mktemp -d "${TMPDIR:-/tmp}/foxdesk-install.XXXXXX")"
trap 'rm -rf "$TMP"' EXIT

echo "Downloading FoxDesk $VERSION ($ASSET_ARCH) …"
curl -fL --retry 3 --retry-all-errors -o "$TMP/$ASSET" "$BASE/$ASSET"
curl -fL --retry 3 --retry-all-errors -o "$TMP/SHA256SUMS" "$BASE/SHA256SUMS"

CHECK_LINE="$(grep -E "[[:space:]]${ASSET}$" "$TMP/SHA256SUMS" || true)"
if [[ -z "$CHECK_LINE" ]]; then
  echo "No checksum entry found for $ASSET" >&2
  exit 1
fi
printf '%s\n' "$CHECK_LINE" | (cd "$TMP" && shasum -a 256 -c -)

mkdir -p "$TMP/unpacked" "$HOME/Applications"
unzip -q "$TMP/$ASSET" -d "$TMP/unpacked"
APP="$TMP/unpacked/FoxDesk.app"
if [[ ! -x "$APP/Contents/MacOS/FoxDesk" ]]; then
  echo "Downloaded archive does not contain a valid FoxDesk.app" >&2
  exit 1
fi

TARGET="$HOME/Applications/FoxDesk.app"
if [[ -e "$TARGET" ]]; then
  BACKUP="$HOME/Applications/FoxDesk.app.backup.$(date +%Y%m%d%H%M%S)"
  mv "$TARGET" "$BACKUP"
  echo "Previous app moved to $BACKUP"
fi
mv "$APP" "$TARGET"
echo "Installed: $TARGET"
echo "If macOS blocks the first launch: right-click FoxDesk.app → Open."
if ! open "$TARGET" 2>/dev/null; then
  echo "App installed; open it manually from $TARGET."
fi
