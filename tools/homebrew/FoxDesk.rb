# Homebrew Cask template for FoxDesk macOS builds.
#
# Copy this file to Casks/foxdesk.rb in BB0813/homebrew-foxdesk, then replace
# the two SHA256 placeholders with the values from the matching release
# `SHA256SUMS-macos-*` files. The release contains native archives for both
# Apple Silicon and Intel; Homebrew selects the correct one automatically.
#
#   brew tap BB0813/foxdesk
#   brew install --cask foxdesk
cask "foxdesk" do
  version "1.6.4"

  on_arm do
    url "https://github.com/BB0813/foxdesk/releases/download/v#{version}/FoxDesk-macos-arm64-#{version}.zip"
    sha256 "REPLACE_WITH_ARM64_SHA256"
  end

  on_intel do
    url "https://github.com/BB0813/foxdesk/releases/download/v#{version}/FoxDesk-macos-x64-#{version}.zip"
    sha256 "REPLACE_WITH_X64_SHA256"
  end

  name "FoxDesk"
  desc "Local fingerprint browser manager (Camoufox + Chromium)"
  homepage "https://github.com/BB0813/foxdesk"

  app "FoxDesk.app"

  caveats <<~EOS
    Experimental macOS build. The app is ad-hoc signed but not Apple-notarized.
    No anti-detect/payment/signup guarantees are provided.
  EOS
end
