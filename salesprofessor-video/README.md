# SalesProfessor.ai – "Who shows up?" (Remotion)

Vertical 1080×1920 social video: speaker footage + word-synced captions (3 alternating styles),
motion-graphic B-roll and an end card, in SalesProfessor.ai brand colours and DM Sans.

## Run
1. Put the speaker clip (H.264) at `public/speaker.mp4` (not committed). From a HEVC .MOV:
   `ffmpeg -i input.MOV -c:v libx264 -crf 16 -pix_fmt yuv420p -c:a aac public/speaker.mp4`
2. `npm install`
3. Preview: `npm run studio` · Render: `npm run render` → `out/who-shows-up.mp4`

## Where to change things
- `src/script.ts` – script, sentence timings, caption style per sentence, emphasised words
- `src/Scenes.tsx` – B-roll scenes (clock, warehouse, call, Europe, customer view, checklist, contract, quote, dealer quote, end card)
- `src/WhoShowsUp.tsx` – scene timing, speaker zoom keyframes, wordmark
- `src/brand.ts` – brand tokens (Brand Guide v2.0 palette only)

The wordmark is a text placeholder; swap in the official logo file when available.
