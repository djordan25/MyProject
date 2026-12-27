#!/bin/bash
# The iPhone app for the App Store, in two steps.
#   ios.sh archive  builds it without signing it, so that this needs no key and can be tried on every change
#   ios.sh send     signs it with the certificate Apple keeps for the account, and sends it to App Store Connect
# Signing only at the end is on purpose: signing the build itself would leave a new development certificate in the
# account on every run, because each run is on a new machine, and Apple allows only a few.
set -euo pipefail
ARCHIVE=build-release/App.xcarchive
STORE="node .github/release/app-store.mjs"

if [ "$1" = archive ]; then
  xcodebuild archive -project ios/App/App.xcodeproj -scheme App -configuration Release \
    -destination 'generic/platform=iOS' -archivePath "$ARCHIVE" -derivedDataPath build-ios -quiet \
    CODE_SIGNING_ALLOWED=NO MARKETING_VERSION="$(node -p 'require("./package.json").version')" CURRENT_PROJECT_VERSION="$BUILD"
  read_app() { /usr/libexec/PlistBuddy -c "Print $1" "$ARCHIVE/Products/Applications/App.app/Info.plist"; }
  echo "Built $(read_app CFBundleIdentifier) $(read_app CFBundleShortVersionString) ($(read_app CFBundleVersion)) with $(read_app DTSDKName)"
  [ "$(read_app CFBundleVersion)" = "$BUILD" ]
  test -f "$ARCHIVE/Products/Applications/App.app/public/index.html"
fi

if [ "$1" = send ]; then
  $STORE hide # keeps the owner's name and IDs out of the public log
  WORK=$(mktemp -d)
  trap 'rm -rf "$WORK"' EXIT
  $STORE key "$WORK/key.p8"
  cat > "$WORK/options.plist" <<PLIST
<?xml version="1.0" encoding="UTF-8"?>
<!DOCTYPE plist PUBLIC "-//Apple//DTD PLIST 1.0//EN" "http://www.apple.com/DTDs/PropertyList-1.0.dtd">
<plist version="1.0"><dict>
  <key>method</key><string>app-store-connect</string>
  <key>destination</key><string>upload</string>
  <key>signingStyle</key><string>automatic</string>
  <key>teamID</key><string>$($STORE team)</string>
  <key>manageAppVersionAndBuildNumber</key><false/>
  <key>uploadSymbols</key><true/>
</dict></plist>
PLIST
  if ! xcodebuild -exportArchive -archivePath "$ARCHIVE" -exportPath "$WORK/out" -exportOptionsPlist "$WORK/options.plist" \
    -allowProvisioningUpdates -authenticationKeyPath "$WORK/key.p8" \
    -authenticationKeyID "$(tr -d '[:space:]' <<<"$APP_STORE_KEY_ID")" -authenticationKeyIssuerID "$(tr -d '[:space:]' <<<"$APP_STORE_ISSUER_ID")"; then
    # xcodebuild says little; Apple's reasons are in its own log.
    find "${TMPDIR:-/tmp}" -name 'IDEDistribution.standard.log' -newer "$WORK/options.plist" -exec grep -iE 'error|invalid' {} + 2>/dev/null |
      grep -viE 'authorization|bearer|token' | cut -c1-400 | tail -30 || true
    exit 1
  fi
fi
