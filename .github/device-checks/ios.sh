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

# These commands sometimes hang for good, so each is only given so many seconds.
within() { perl -e 'alarm shift; exec @ARGV or exit 127' "$@"; }

PHONES=($(within 120 xcrun simctl list devices available -j | python3 -c '
import json, sys
d = json.load(sys.stdin)["devices"]
phones = [(r, x["name"], x["udid"]) for r in d if "iOS-26" in r for x in d[r] if x["name"].startswith("iPhone")]
phones.sort(key=lambda p: (p[1] in ("iPhone 16", "iPhone 17"), p[0], p[1]), reverse=True)
print(*[p[2] for p in phones])'))
start() {
  UDID=$1
  within 120 xcrun simctl boot "$UDID" && within 600 xcrun simctl bootstatus "$UDID" -b | tail -1 && within 180 xcrun simctl install "$UDID" "$APP"
}
start "${PHONES[0]}" || echo 'The first phone did not start'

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

# Allowing them restarts the simulator's home screen, and nothing can be opened until it is back. Sometimes a simulator
# never recovers, and stays black with nothing in the app's log. Then the next one is tried.
opens() {
  within 120 applesimutils --byId "$UDID" --bundle $ID --setPermissions notifications=YES || return 1
  sleep 20
  xcrun simctl launch --console-pty "$UDID" $ID > $LOG 2>&1 &
  LAUNCH=$!
  for _ in $(seq 1 45); do
    grep -aq 'CHECK' $LOG && return 0
    grep -aq 'An error was encountered' $LOG && break
    sleep 4
  done
  kill $LAUNCH 2>/dev/null || true
  return 1
}
# Takes the pictures the app asks for, until it is done. The simulator now and then ends the app's web page, and the app
# then loads it again from the start. Once is bad luck and another phone is tried; a page that crashes ends every time.
watch() {
  local taken=''
  for _ in $(seq 1 300); do
    for name in $(grep -ao 'CHECK shot [a-z0-9-]*' $LOG | awk '{print $3}'); do
      case "$taken" in *" $name "*) ;; *) within 60 xcrun simctl io "$UDID" screenshot "screens/$name.png" 2>/dev/null || echo "no picture of $name"; taken="$taken $name " ;; esac
    done
    grep -aq 'WebView process terminated' $LOG && return 1
    grep -aq 'CHECK done' $LOG && return 0
    sleep 2
  done
  within 60 xcrun simctl io "$UDID" screenshot screens/stuck.png || true
}
for try in 1 2 3; do
  if ! opens; then why='The app gave no sign of opening'
  elif ! watch; then why='The simulator ended the app’s page'
  else break; fi
  echo "$why on try $try"
  cp $LOG "screens/console-try-$try.txt" 2>/dev/null || true
  cp ~/Library/Logs/DiagnosticReports/*WebContent* screens/ 2>/dev/null || true
  [ "$try" = 3 ] && exit 1
  kill ${LAUNCH:-} 2>/dev/null || true
  within 60 xcrun simctl shutdown "$UDID" || true
  killall -9 com.apple.CoreSimulator.CoreSimulatorService 2>/dev/null || true # starts again by itself, without whatever hung
  sleep 10
  start "${PHONES[$try]:-$UDID}" || echo 'The next phone did not start'
done

grep -a 'CHECK' $LOG | grep -av 'CHECK shot' || true
if ! grep -aq 'CHECK done' $LOG; then
  tail -60 $LOG
  echo 'The checks did not finish'
  exit 1
fi
! grep -aq 'CHECK FAIL' $LOG
