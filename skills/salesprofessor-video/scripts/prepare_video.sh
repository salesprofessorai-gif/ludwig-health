#!/usr/bin/env bash
# Usage: prepare_video.sh <input video> <project dir>
# Transcodes (HEVC .MOV → H.264 mp4), checks the background is pure black,
# and prints sentence boundaries from the audio pauses.
set -euo pipefail
IN="$1"; PROJ="$2"
mkdir -p "$PROJ/public"
ffprobe -v error -show_entries format=duration:stream=codec_type,codec_name,width,height,r_frame_rate -of compact "$IN"
ffmpeg -v error -y -i "$IN" -c:v libx264 -crf 16 -preset medium -pix_fmt yuv420p -c:a aac -b:a 192k -movflags +faststart "$PROJ/public/speaker.mp4"
TMP=$(mktemp -d)
ffmpeg -v error -y -ss 1 -i "$IN" -frames:v 1 -vf scale=540:-1 "$TMP/f.png"
python3 - "$TMP/f.png" <<'PY'
import sys
from PIL import Image
im = Image.open(sys.argv[1]).convert('RGB'); w, h = im.size
pts = [(5, 5), (w - 5, 5), (w // 2, 20), (5, h // 3), (w - 5, h // 3)]
vals = [im.getpixel(p) for p in pts]
black = all(max(v) <= 6 for v in vals)
print('Background samples:', vals)
print('PURE BLACK: lighten-blend backdrop will work' if black else 'NOT pure black: lighten-blend will not hide the background. Ask for a black-background export or plan a full-frame layout.')
g = im.convert('L').resize((1080, 1920)); px = g.load()
top = next((y for y in range(1920) if any(px[x, y] > 40 for x in range(270, 810))), None)
if top is not None:
    sc = max(1.0, round((1920 - 665) / (1920 - top), 2))
    print(f'HEAD TOP y = {top} (at 1080x1920) -> speaker scale {sc} (set HEAD_TOP = {top} in the composition)')
PY
ffmpeg -v error -y -i "$IN" -ac 1 -ar 16000 "$TMP/a.wav"
echo "--- Speech segments (start-end s), from pauses >= 0.08 s ---"
ffmpeg -hide_banner -i "$TMP/a.wav" -af silencedetect=noise=-32dB:d=0.08 -f null - 2>&1 \
 | grep -oE "silence_(start|end): [0-9.]+" | awk '{print $2}' \
 | python3 -c "
import sys
v=[float(x) for x in sys.stdin.read().split()]
dur=float('$(ffprobe -v error -show_entries format=duration -of csv=p=0 "$IN")')
starts=[0.0]+v[1::2]; ends=v[0::2]+[dur]
for s,e in zip(starts,ends):
    if e-s>0.15: print(f'{s:6.2f} - {e:6.2f}  ({e-s:.2f}s)')
"
rm -rf "$TMP"
