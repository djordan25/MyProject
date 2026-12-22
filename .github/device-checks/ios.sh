#!/bin/bash
# Tries the iPhone app on a simulator with Maestro, which taps the screen the way a person would.
set -euo pipefail
mkdir -p screens
curl -fsSL https://get.maestro.mobile.dev | bash
export PATH="$PATH:$HOME/.maestro/bin"
UDID=$(xcrun simctl list devices available -j | python3 -c '
import json, sys
d = json.load(sys.stdin)["devices"]
phones = [x for r in sorted(d) if "iOS" in r for x in d[r] if x["name"].startswith("iPhone")]
print(phones[-1]["udid"]); print(phones[-1]["name"], file=sys.stderr)')
xcrun simctl boot "$UDID"
xcrun simctl bootstatus "$UDID" -b
xcrun simctl install "$UDID" build-ios/Build/Products/Debug-iphonesimulator/App.app
status=0
maestro --device "$UDID" test .github/device-checks/ios.yaml --debug-output screens/maestro || status=$?
mv ./*.png screens/ 2>/dev/null || true
exit $status
