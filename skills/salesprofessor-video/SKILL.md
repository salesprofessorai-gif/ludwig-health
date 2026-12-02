---
name: salesprofessor-video
description: End-to-end production of SalesProfessor.ai short-form videos with Remotion – from article or brief to HeyGen avatar script, then from the HeyGen MP4 to a finished vertical video with word-synced captions, explanatory motion graphics, the official logo (and partner logos), an end card with one CTA, and the matching LinkedIn post text. Encodes the approved "Operator Explainer" house style, a catalogue of 100+ reusable animated scenes, the alignment scripts, and every lesson learned across ten productions. Use this skill whenever Edwin uploads or mentions a video, reel, short, clip, HeyGen/avatar export, .MOV/.MP4, or asks for captions/ondertiteling, B-roll, animaties, graphics, "dynamisch", "bewerken", "eindproduct", "in onze stijl", a video script or avatar text from a Substack link/article, a LinkedIn post for a video, a thumbnail or partner-logo question for a video, or says /remotion – even if he doesn't name this skill.
---

# SalesProfessor.ai video production

Goal: every video is recognisable as SalesProfessor.ai within a second, **explains what is being said** with its visuals, and stays credible enough to sit next to an industry report – lively, never tech theatre.

Also apply `salesprofessor-brand` (colours, voice, claims). Talk to Edwin in **Dutch**; scripts, on-screen text and post texts are **English** unless he asks otherwise.

## Read next (only what the task needs)

| File | Read when |
|---|---|
| `references/style.md` | Designing any scene: layout zones, sizes, motion, caption styles, structure |
| `references/scene-catalog.md` | Choosing visuals: every reusable scene by *what it explains*, file and props |
| `references/lessons.md` | Before building and before delivering: decisions Edwin made and every pitfall hit so far |
| `references/script-and-post.md` | Writing the HeyGen script from an article, or the LinkedIn post for a finished video |
| `references/assets.md` | Logos, partner logos, avatar looks (Canva/HeyGen), file size and upload routes |

## The production loop

1. **Script** – Edwin sends a Substack link, article or brief → write the avatar script (hook → story → close) and a scene list. See `script-and-post.md`.
2. **Avatar** – Edwin renders it himself in the HeyGen app (pure black background, 9:16) and uploads the MP4 **plus the exact text he pasted**. The HeyGen API is connected but bills a separate wallet (was $0): never generate through the API unless he asks and has topped up.
3. **Edit** – you build the final video (below) and deliver the MP4 with a Dutch summary.
4. **Post** – on request, write the LinkedIn post (long and/or short).

Edwin sometimes arrives with video + script + his own graphics cues. His cues are the brief; map their times onto the measured sentences (HeyGen output is often shorter than he expects) and say where you deviated.

## Editing workflow

1. **Set up and measure** – one command:
   ```bash
   bash scripts/new_project.sh <video.mp4> <project-dir> [script.txt]
   ```
   It copies the template, links/installs `node_modules`, transcodes to `public/speaker.mp4`, checks the background is pure black, measures the head top (→ speaker scale) and, if a script is given, aligns it. Without the **exact spoken text** stop here and ask for it – transcription is blocked in the container and HeyGen's API doesn't return app scripts. Ask the language if unsure.
2. **Align** – `python3 scripts/align.py public/speaker.mp4 script.txt`. Treat `<-- CHECK` lines seriously and verify every boundary yourself: the last clause of each sentence must fit the segments it lands in. Fill `SENTENCES` in `src/script.ts`; add `anchors` for words a graphic must hit (numbers, names) – only on words that occur once in that sentence.
3. **Storyboard** – one visual per sentence, chosen from `scene-catalog.md` (reuse and adapt; write new scenes in the same patterns). No cues from Edwin and a non-trivial topic → show a Dutch scene table and get a go; with cues or a clear request ("maak het dynamisch") build directly.
4. **Compose** – copy the latest composition (`src/PostSale.tsx`, `src/AIQuality.tsx` or `src/AgentLiability.tsx`) as the skeleton: `SCN` windows, `Win`, `punch()` zoom keys (≥ 0.3 s apart), `HEAD_TOP` + `speakerScaleFor`, corner logo (hidden during full-screen logo scenes), `EndCardCTA` (or a variant), captions last. Register it in `Root.tsx`.
5. **Check** – `npx tsc -p .`, then stills of every scene. Look at enlarged crops of the top zone (`ffmpeg crop=432:330:0:20` at `--scale=0.4`), not only a tiny contact sheet: text on one line where intended, nothing touching the head, labels not colliding, anchors landing on the right word, captions inside the frame.
6. **Render** – `npx remotion render <Comp> out/<name>.mp4 --codec=h264 --crf=18`. Keep it under 30 MB when Edwin will re-upload (usually 12–27 MB).
7. **Deliver** – send the MP4 and a Dutch summary: scene table (time → what you hear → what you see), deviations, illustrative details you invented, and facts to verify (anything after your knowledge cutoff or not checkable here). Commit and push the project and any reusable new scenes into this skill (`assets/template/src/` + catalogue entry), then repackage the skill.

## House rules (non-negotiable unless Edwin says otherwise)

- Voice only – **no music under speech** (Edwin tested it: it hurts comprehension).
- Exact script before building; captions must match the spoken words.
- Numbers, names and quotes only from Edwin's text or a cited source; a small source line on screen; invented examples must look illustrative (and say so in the summary).
- No third-party logos unless Edwin supplies and approves them; partner logos unaltered.
- AI avatar → "Professor Max is an AI avatar." on the end card.
- One gold signal per scene; brand colours and DM Sans only.
- Legal/regulatory topics: keep Edwin's disclaimer, flag scope nuances (e.g. product liability protects people, not business losses).
