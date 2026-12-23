#!/bin/bash
# Tries the iPhone app on a simulator with Maestro, which taps the screen the way a person would.
set -euo pipefail
mkdir -p screens
curl -fsSL https://get.maestro.mobile.dev | bash
export PATH="$PATH:$HOME/.maestro/bin"
UDID=$(xcrun simctl list devices available -j | python3 -c '
import json, sys
d = json.load(sys.stdin)["devices"]
phones = [(r, x["name"], x["udid"]) for r in d if "iOS-26" in r for x in d[r] if x["name"].startswith("iPhone")]
print(*phones, sep="\n", file=sys.stderr)
print(max(phones, key=lambda p: (p[1] in ("iPhone 16", "iPhone 17"), p[0], p[1]))[2])')
xcrun simctl boot "$UDID"
xcrun simctl bootstatus "$UDID" -b
xcrun simctl install "$UDID" build-ios/Build/Products/Debug-iphonesimulator/App.app

# Opened once by hand first: a slow machine needs the head start, and the picture and log show what went wrong if it fails.
xcrun simctl launch --console-pty "$UDID" com.apologeticstrainer.app > screens/console.txt 2>&1 &
for i in 1 2 3 4; do
  sleep 30
  xcrun simctl io "$UDID" screenshot "screens/0-opened-$i.png"
  xcrun simctl spawn "$UDID" launchctl list | grep apologetics || echo 'The app is not running'
done
tail -40 screens/console.txt
export MAESTRO_DRIVER_STARTUP_TIMEOUT=420000
status=0
maestro --device "$UDID" test .github/device-checks/ios.yaml --debug-output screens/maestro || status=$?
mv ./*.png screens/ 2>/dev/null || true
exit $status
