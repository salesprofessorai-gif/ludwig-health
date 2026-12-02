#!/usr/bin/env bash
# Usage: new_project.sh <video.mp4|.mov> <project-dir> [script.txt]
# Creates a Remotion project from the skill template, prepares the speaker clip
# (transcode, black-background check, head-top/scale, speech segments) and, if a
# script is given, aligns it to the audio.
set -euo pipefail
VIDEO="$1"; PROJ="$2"; SCRIPT="${3:-}"
HERE="$(cd "$(dirname "$0")" && pwd)"
SKILL="$(dirname "$HERE")"

if [ -e "$PROJ" ]; then echo "Project dir exists: $PROJ" >&2; exit 1; fi
cp -r "$SKILL/assets/template" "$PROJ"
cp "$SKILL/references/style.md" "$PROJ/STYLE.md"

# node_modules: reuse a sibling project's install if there is one, else install
SIB=$(ls -d "$(dirname "$PROJ")"/*/node_modules 2>/dev/null | grep -v "^$PROJ/" | head -1 || true)
if [ -n "$SIB" ] && [ -d "$SIB/remotion" ]; then
  ln -s "$(cd "$SIB" && pwd)" "$PROJ/node_modules"
  echo "node_modules: linked to $SIB"
else
  (cd "$PROJ" && npm install --silent remotion@4.0.242 @remotion/cli@4.0.242 react@18.3.1 react-dom@18.3.1 @fontsource/dm-sans@5.1.0 typescript@5.6.3 @types/react@18.3.12)
fi

bash "$HERE/prepare_video.sh" "$VIDEO" "$PROJ"

if [ -n "$SCRIPT" ]; then
  cp "$SCRIPT" "$PROJ/script.txt"
  echo "--- Alignment ---"
  python3 "$HERE/align.py" "$PROJ/public/speaker.mp4" "$PROJ/script.txt"
fi
echo
echo "Next: fill src/script.ts SENTENCES, copy a reference composition (see SKILL.md step 4), register it in src/Root.tsx."
