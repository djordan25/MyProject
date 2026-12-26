#!/bin/bash
# Tries the iPhone app on a simulator. ios-page.js is added to this test copy of the app only: it uses the app from the
# inside, and writes what it finds to the app's log, which is read here. It also asks here for pictures of the screen.
set -euo pipefail
ID=com.apologeticstrainer.app
APP=build-ios/Build/Products/Debug-iphonesimulator/App.app
LOG=screens/console.txt
mkdir -p screens

cp .github/device-checks/ios-page.js "$APP/public/ios-page.js"
sed -i '' 's|</body>|<script src="./ios-page.js"></script></body>|' "$APP/public/index.html"

UDID=$(xcrun simctl list devices available -j | python3 -c '
import json, sys
d = json.load(sys.stdin)["devices"]
phones = [(r, x["name"], x["udid"]) for r in d if "iOS-26" in r for x in d[r] if x["name"].startswith("iPhone")]
print(max(phones, key=lambda p: (p[1] in ("iPhone 16", "iPhone 17"), p[0], p[1]))[2])')
xcrun simctl boot "$UDID"
xcrun simctl bootstatus "$UDID" -b | tail -1
xcrun simctl install "$UDID" "$APP"

# Says yes to notifications ahead of time, since nothing here can tap the question.
export HOMEBREW_NO_AUTO_UPDATE=1
brew tap wix/brew
brew trust --formula wix/brew/applesimutils # only this one tool, on a throwaway machine that holds no secrets
# Homebrew sometimes fails its own checks on these machines, and then works when it is asked again.
for try in 1 2 3 4; do
  brew install wix/brew/applesimutils && break
  [ "$try" = 4 ] && exit 1
  sleep 20
done
applesimutils --byId "$UDID" --bundle $ID --setPermissions notifications=YES

# That restarts the simulator's home screen, and nothing can be opened until it is back. Sometimes the simulator never
# recovers and stays black with nothing in the app's log, so it is then restarted.
for try in 1 2 3; do
  sleep 20
  xcrun simctl launch --console-pty "$UDID" $ID > $LOG 2>&1 &
  LAUNCH=$!
  for _ in $(seq 1 45); do
    grep -aq 'CHECK' $LOG && break 2
    grep -aq 'An error was encountered' $LOG && break
    sleep 4
  done
  [ "$try" = 3 ] && break
  echo "The app gave no sign of opening on try $try"
  cp $LOG "screens/console-try-$try.txt"
  kill $LAUNCH 2>/dev/null || true
  xcrun simctl shutdown "$UDID" || true
  xcrun simctl boot "$UDID"
  xcrun simctl bootstatus "$UDID" -b | tail -1
done
taken=''
for _ in $(seq 1 300); do
  for name in $(grep -ao 'CHECK shot [a-z0-9-]*' $LOG | awk '{print $3}'); do
    case "$taken" in *" $name "*) ;; *) xcrun simctl io "$UDID" screenshot "screens/$name.png" 2>/dev/null; taken="$taken $name " ;; esac
  done
  grep -aq 'CHECK done' $LOG && break
  sleep 2
done
grep -a 'CHECK' $LOG | grep -av 'CHECK shot' || true
if ! grep -aq 'CHECK done' $LOG; then
  xcrun simctl io "$UDID" screenshot screens/stuck.png
  tail -60 $LOG
  echo 'The checks did not finish'
  exit 1
fi
! grep -aq 'CHECK FAIL' $LOG
