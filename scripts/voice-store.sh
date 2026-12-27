#!/usr/bin/env bash
# The recordings (scripts/record-voice.mjs) are kept as one zip for each voice, with the release named “voice”.
#   voice-store.sh fetch <folder>          unpacks those there are into the folder; none at all is no error
#   voice-store.sh save <folder> <voice>   puts that voice's recordings in place of the ones kept
set -euo pipefail
folder=$2
repo=$GITHUB_REPOSITORY
case $1 in
  fetch)
    if ! gh release view voice --repo "$repo" >/dev/null 2>&1; then echo "No recordings yet"; exit 0; fi
    mkdir -p "$folder"
    for voice in philippa james; do
      if gh release download voice --repo "$repo" --pattern "$voice.zip" --dir "$RUNNER_TEMP" --clobber 2>/dev/null; then
        unzip -qo "$RUNNER_TEMP/$voice.zip" -d "$folder"
        echo "$voice: $(ls "$folder/$voice" | wc -l) recordings"
      fi
    done
    du -sh "$folder"
    ;;
  save)
    voice=$3
    if [ -z "$(ls "$folder/$voice" 2>/dev/null)" ]; then echo "Nothing to keep"; exit 0; fi
    gh release view voice --repo "$repo" >/dev/null 2>&1 ||
      gh release create voice --repo "$repo" --title "Recordings" --prerelease --latest=false \
        --notes "What the app reads aloud, recorded with ElevenLabs by the Voice workflow. The website serves them; the phone app downloads each the first time it is played."
    # The new file arrives under another name first, so that there is never a moment without one.
    new="$RUNNER_TEMP/$voice-new.zip"
    rm -f "$new"
    (cd "$folder" && zip -q0r "$new" "$voice")
    gh release upload voice "$new" --repo "$repo" --clobber
    id() { gh api "repos/$repo/releases/tags/voice" --jq ".assets[] | select(.name == \"$1\") | .id"; }
    old=$(id "$voice.zip")
    [ -z "$old" ] || gh api -X DELETE "repos/$repo/releases/assets/$old"
    gh api -X PATCH "repos/$repo/releases/assets/$(id "$voice-new.zip")" -f name="$voice.zip" --jq '"Kept as \(.name), \(.size) bytes"'
    ;;
esac
