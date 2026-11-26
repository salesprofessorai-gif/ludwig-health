# SalesProfessor.ai – Short-form video style ("Operator Explainer")

Reference production: `who-shows-up` (Nov 2026). Use this for every vertical talking-head video.

## Format
- 1080×1920, 30 fps, H.264 (CRF 18), AAC audio.
- Length: spoken part + 3 s end card. Target 20–45 s.
- Language: English for social; script in Edwin's voice (observation → implication → uncomfortable question).

## Canvas & speaker
- Speaker recorded/generated on **pure black**. Black is replaced by the brand backdrop with `mix-blend-mode: lighten`
  over a radial gradient: centre `#13234a` → Strategic Navy `#0A1628` → Deep Ink `#060D1A`. No keying.
- Speaker scaled from bottom-centre so the **head top lands at y ≈ 665** (face reads on a phone, hands stay in frame) via speakerScaleFor(headTop) in src/Layout.tsx. First HeyGen export → 115%; Canva-sized looks → 100%.
- Backdrop stays dark: a brighter glow shines through dark clothing in lighten-blend.
- The **top zone (y 205–645)** is reserved for graphics; cards render at 88% inside it (`ZONE` in `src/Scenes.tsx`). Never let a card touch the head.
- Punch-in zooms (1.07–1.16×, origin at the face) on the hook question, the turning point and the final question. Max 4 per video.

## Brand elements
- Logo: `public/logo.png` (official circle logo, unaltered), 150 px top-left during the whole video, 300 px on the end card.
- Colours: only the six Brand Guide colours (`src/brand.ts`). Gold = scarce signal: one gold moment per scene.
- Font: DM Sans 400/600/700/800 only. Labels: 30 px, 700, uppercase, letter-spacing 6.
- Corners 8 px. Cards: Mist at 7% fill + 22% Mist border on dark; Off-White paper cards for documents (quotes, contracts).

## Captions (word-synced, ~bottom 330 px)
Three styles, alternated per sentence so no two consecutive sentences look the same:
1. **Highlight** (default, long sentences): max 3 words, 78 px ExtraBold Off-White; active word + key words on an Electric Blue block.
2. **Punch** (short hooks): 108 px uppercase, words scale in from 0.55×.
3. **Signal** (the question / the turn): 92 px with a Gold bar growing underneath. Max 2× per video.
- Hidden when a full-screen card already shows the line (quote card).
- Timing: sentence boundaries from the audio pauses (`ffmpeg silencedetect`), words distributed by length.

## B-roll = motion graphics (no stock footage)
One visual per sentence, literal and calm, no tech theatre (no glowing brains, circuits, robot hands):
- **Top-zone cards** (speaker visible): clock, phone call, checklist ticks, toggle switch, document/contract, quote form with empty fields.
- **Full-screen cut-aways** (max 2–3 per video, 2–3 s each): a schematic scene (e.g. warehouse floor plan) and the **quote card**
  (gold “ mark, karaoke word highlight) for the key customer question.
- Motion: springs (damping 14–16), enter 7 frames, exit fade 6–7 frames, slide up 30–60 px. Nothing spins or bounces for fun.
- Numbers only if they are in the script or a named source. Illustrative values must be obviously illustrative.

## Structure
1. Hook scene (concrete situation, < 4 s, full-screen cut-away allowed)
2. Context (top-zone cards)
3. Perspective switch (customer view)
4. Key question as full-screen quote card
5. Challenge to the viewer (form/document with what's missing)
6. End card: logo → thesis line (from the live site) → one CTA button (gold) → salesprofessor.ai

## Production workflow
1. Script + video in. Transcode HEVC .MOV → `public/speaker.mp4`.
2. Fill `src/script.ts` (sentences, timings, caption style, emphasis words).
3. Map one scene per sentence in `src/WhoShowsUp.tsx`; reuse components from `src/Scenes.tsx`.
4. Check stills, then render: `npm run render`.
