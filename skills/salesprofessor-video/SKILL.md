---
name: salesprofessor-video
description: Edit SalesProfessor.ai talking-head videos (Edwin or the Professor Max avatar from HeyGen) into branded vertical social videos with Remotion – word-synced alternating captions, motion-graphic B-roll that illustrates each sentence, the official logo and a branded end card, in the fixed "Operator Explainer" house style. Also writes the hook-story-close avatar script from a Substack article or brief. Use this skill whenever Edwin uploads or mentions a video, reel, short, clip, LinkedIn/Instagram/TikTok video, HeyGen avatar export or .MOV/.MP4 and wants captions, ondertiteling, B-roll, animaties, graphics, motion graphics, "bewerken", "eindproduct", "in onze stijl", or pastes a Substack link / article and asks for a video script or avatar text, or says /remotion – even if he does not name the style or this skill.
---

# SalesProfessor.ai short-form video ("Operator Explainer")

This skill turns a raw talking-head clip into a finished vertical video in the house style Edwin approved in November 2026 (references: "Who shows up?" – service robots; "Customer Zero" – Microsoft partners). The point of the style is consistency: every video should be recognisable as SalesProfessor.ai within one second, and calm enough to sit next to a serious industry report – no tech theatre.

Also apply the `salesprofessor-brand` skill (colours, voice, claims). Communicate with Edwin in Dutch; on-screen text and scripts are English unless he asks otherwise.

## The production loop Edwin uses

1. Edwin pastes a **Substack link or article** (or a brief) → you write the avatar script (see "Writing the script").
2. Edwin generates the avatar video **himself in the HeyGen app** and uploads the MP4. (The HeyGen API is connected, but its wallet is separate from his app plan and was $0 – don't generate videos through the API unless he explicitly asks and has topped up.)
3. You turn the MP4 into the final video with the template → deliver the MP4.

Sometimes he skips step 1 and arrives with a video plus his own script and **graphics cues** ("0–4s: notification card …"). His cues are the brief: follow them, but align their times to the real sentence timings rather than his rough seconds, and say where you deviated. His cue times are written for the length he expects; HeyGen output is often shorter (e.g. "≈45 s" came out at 37 s).

## What's bundled

- `assets/template/` – the working Remotion project (React/TypeScript). Copy it; don't rebuild from scratch.
  - `src/script.ts` – sentences, timings, caption style, emphasis (single words or multi-word phrases such as "no users," – matched on consecutive words, so a repeated word elsewhere isn't highlighted), and `anchors` (pin a word – usually a number the graphics react to – to its measured start time). Numbers are weighted as spoken words.
  - `src/Layout.tsx` – `Speaker` (lighten-blend backdrop, punch-in zoom, `speakerScaleFor(headTop)`), `CornerLogo`, `CaptionShade`, `useBrandFonts`.
  - `src/Captions.tsx` – the three caption styles. `src/brand.ts` – palette/font tokens. `public/logo.png` – official logo.
  - `src/Scenes.tsx` – scene library + shared helpers (`useEnterExit`, `TopZone`/`ZONE`, `card`, `Label`, `Check`): clock, warehouse cut-away, incoming call, Europe, vendor/customer switch, checklist, contract, full-screen quote card, document with empty fields, end card.
  - `src/ScenesCZ.tsx` – more scenes: notification card, attributed quote card, animated bar counters with source line, two-state toggle, 3-item tick list, end card with comment-CTA and AI-avatar disclosure.
  - `src/ScenesUK.tsx` – calendar card + on/off switch, admin notice that flips state, region chips with source line, settings panel with radio buttons, full-screen question card with gold bar, phone notification, 3-item tick list, and a generic `EndCardCTA({headline, cta, sub})` – prefer this end card for new videos.
  - `src/ScenesRB.tsx` – the high-motion set (use when Edwin asks for 'dynamic', 'more movement', 'eye catchers'): printer→robot swap with shake + blinking STOPPED, bouncing '?', full-screen announcement with expanding star ring, sliding chips + stopwatch, self-drawing line chart with counting % badge, arrow timeline (years → decades), skill tiles that merge into a robot, items dropping into a contract, equal-cost bars vs rotating revenue loop, pulsing CTA end card. `src/RobotCall.tsx` is its composition (with a `punch()` zoom helper).
  - `src/ScenesKM.tsx` + `src/PrintRobots.tsx` – print/robotics set: robot moving along a 3-station track with ticks, counting number + feature label, press→finishing transport lane, staff-shortage people icons with shrinking workload bar, full-screen attributed quote with word-by-word pop, 'customers buy' chips, digital + physical cards. `src/ScenesBV.tsx` holds `Sparkle` and `NodeNetwork` (AI motifs).
  - `src/ScenesSP.tsx` + `src/CompanyIntro.tsx` – SalesProfessor.ai company intro: logo hero with pulse rings, delivery vs. sputtering new-business gauge with 'New business' chip pushed off by 'Busy', Today/Tomorrow + 'one approach' bracket, 4-item service grid, AI/automation/robotics merging into 'Managed services' → position/price/sell, counting '30 years' with channel chips and HANDS-ON stamp striking 'theory', pipeline scan to '?', book-a-call end card with URL.
  - `src/ScenesPL.tsx` + `src/AgentLiability.tsx` – explainer/legal set for longer videos (75 s): chat bubble with wrong AI answer + WHO PAYS? stamp, calendar date with EU ring and topic chips, 'applies to you' target, a 5-node liability chain where a CLAIM token lands at the bottom and climbs link by link (warranty, indemnity, liability cap) until a missing term breaks the chain and 'YOU' lights up, contract with struck clause + stamp, role flip to 'Manufacturer', 5-question list, 'not legal advice' scale card.
  - `src/ScenesQA.tsx` + `src/AIQuality.tsx` – software/AI-quality set: code editor typed by AI with quality shield '?', PR card travelling Review → Fix → Approve with a policy lock note, counting % with 10 PR tiles lighting up, issues sliding past a scan line, 'who signs off / who answers' slots, struck 'Writing software' → 'Managing reliability' card with gauge.
  - `src/ScenesPS.tsx` + `src/PostSale.tsx` – market-news set: month chip flip (OCT → NOV), robot makers → distributors line, SOLD tag + 'who keeps it running?', '$1T+ by 2035' with comparison bars (marked illustrative), 3-item news ticker with place pins and tags, back-flipping robot vs. day counter that breaks the SLA.
  - `src/ClaudeUKCopilot.tsx` – a calmer full composition; copy its structure (scene windows `SCN`, `Win`, zoom keys, `HEAD_TOP`). `ScenesCZ.tsx` (Customer Zero) is still there as a further scene library.
- `scripts/align.py <video> <script.txt>` – sentence start/end times from the exact script (no speech recognition needed).
- `scripts/prepare_video.sh <video> <project>` – transcodes to H.264, checks the background is pure black, measures the head top and recommends the speaker scale, prints speech segments from the audio pauses.
- `references/style.md` – the full style spec (layout zones, sizes, motion, structure). Read it before designing scenes.

## Writing the script (from an article)

- Read the article (if the link can't be fetched from the container, ask Edwin to paste the text). Use only facts, names and numbers that are in it, with their source.
- 60–110 words (25–45 s). Structure **hook → story → close**:
  - Hook (1–2 sentences): the news or contradiction, concrete, in the first 3 seconds.
  - Story: one data point or quote with its source, then the commercial implication ("So practise what you preach. If your own sales team does not use AI, you are not credible selling it.").
  - Close: practical next step + CTA ("The full story is on the SalesProfessor Substack. Comment ZERO and I will send you the link.").
- Edwin's voice: experienced operator, direct, short sentences, one quotable line, no hype words.
- Deliver as plain text ready to paste into HeyGen, plus a short scene list (which graphic per sentence) and the HeyGen checklist: 9:16 1080×1920, pure black background, preferred look camel (navy is fine too), voice "Edwin" in English, paste the script unchanged (tell Claude about any edits).

## Editing workflow

### 1. Intake
Run `prepare_video.sh` first so you work from facts (duration, fps, black background, head top, pauses). You need the **exact spoken text** – ask for it before building if Edwin didn't paste it (automatic transcription is blocked in the cloud container, and the HeyGen API does not return the script of app-made videos). If he edited the script in HeyGen, the edited version counts. If there are no graphics cues, present a short storyboard table (time → sentence → caption style → visual) in Dutch and get a go before rendering; if he gave cues, build directly.

### 2. Set up
Copy `assets/template/` to a new folder named after the video (outside unrelated app code), `npm install` (or symlink an existing `node_modules`), put the clip at `public/speaker.mp4` via the script. Rename the composition and register it in `Root.tsx`; `TOTAL_SECONDS = SPEAKER_END + 2.5–3`.

### 3. Timing – exact text first, then align
Never build on a reconstructed script: with a wrong guess the timing drifts by a whole segment and captions show words that aren't spoken (this happened once and cost a rebuild). Get the exact text Edwin pasted into HeyGen, save it to a file, and run:

```bash
python3 scripts/align.py public/speaker.mp4 script.txt
```

It splits the text into sentences, finds the speech segments from the pauses, counts syllable peaks in the audio and assigns segments to sentences by dynamic programming (duration + syllable count + preference for long pauses at sentence ends). It is right most of the time but not always: on two of six videos one boundary was off by a segment or two. It now prints a `<-- CHECK` warning (short closing lines like 'Comment below.' can trigger it falsely) when a sentence's speaking rate is implausible versus the median – fix those by moving the boundary to a neighbouring pause. It cannot catch every error (both neighbours can look plausible), so also check each sentence boundary yourself: the syllable count of the last clause should fit the segments it lands in (`align.energy_peaks` + `speech_segments` give peaks per segment; a 7-word clause cannot fit a 0.6 s segment). Copy its start/end values into `SENTENCES`; add `anchors` for words the graphics must hit exactly (e.g. a percentage) and check those on a still. Word timing inside a sentence is still estimated – say so to Edwin.

### 4. Speaker size
Set `HEAD_TOP` to the measured value and use `speakerScaleFor(HEAD_TOP)`: it scales from bottom-centre so the head top lands at y ≈ 665. The first HeyGen export (head at 828) needed 1.15; Edwin's Canva-sized looks (head ≈ 680) need 1.0. Never let a card touch the head.

### 5. Design: one visual per sentence
- Structure: hook → context/proof → turn (signal caption) → practical steps → end card with one CTA.
- Speaker visible → graphics only in the top zone (`ZONE`, y 205–645, cards at 88%). Full-screen cut-aways: max 2–3, 2–3 s each.
- Caption styles alternate: `highlight` (long sentences, emphasis words on blue), `punch` (short lines), `signal` (gold bar, the turn; max twice), `hidden` when a card already shows the line.
- Gold = one signal per scene (a quote mark, a CTA button, a signal caption).
- Numbers on screen only from the script/article, with a source line. Illustrative details must be obviously decorative.
- AI avatar videos: put "Professor Max is an AI avatar." small on the end card.
- No third-party logos (e.g. Microsoft) unless Edwin provides and approves them.

### 6. Check stills, then render
Render one still per scene at `--scale=0.4`, `hstack` them into a contact sheet and look: head clear of cards, captions not overlapping, text fits on its lines, numbers correct. Then `npx remotion render <Comp> out/<name>.mp4 --codec=h264 --crf=18`.

### 7. Deliver
Send the MP4 with a short Dutch summary: scene table, deviations from his cues, assumptions, anything to verify (e.g. names/titles/figures you could not check). Commit the project (exclude `public/*.mp4`, `out/`, `node_modules`).

## Music
Default: **no music under the speech.** Edwin tested four ducked music beds (≈18 dB under the voice) and found that music makes it harder to concentrate and process the information – these videos are dense (numbers, sources, captions, cards). Keep the voice alone.
Optional, only if he asks: a short musical sting on the end card only (after the last spoken word, 2–3 s), from a track he supplies with a commercial licence (e.g. Pixabay Music). Mix with ffmpeg on the rendered MP4 (`-c:v copy`), fade in/out, and normalise the result to −14 LUFS / −1.5 dBTP.

## Known pitfalls

- **HEVC .MOV** doesn't play in Chromium – always transcode (the script does). HeyGen exports may be 25 fps; the 30 fps composition handles that.
- **Lighten blend** needs a truly black background (≤ 6/255). White or transparent PNG looks render white in HeyGen: Edwin must set the Canva page background to `#000000` (after background removal) and export without transparency.
- **Keep the backdrop dark.** A brighter glow behind the speaker shines *through* dark clothing (lighten takes the lighter pixel), making a navy jacket look transparent. The standard radial navy backdrop keeps navy outfits readable.
- **Signal captions** are big: max 3 words per chunk and they wrap within 940 px – a 4-word line ran off screen once.
- **Punch captions** scale in from small (0.55 → 1) with a wide gap; scaling down from large makes words collide.
- **Anchors only on words that occur once in the sentence** – an anchor key matches every occurrence ("it" in "Behind it is … IT"), which breaks the timeline.
- **Zoom punches must not overlap** – keep ≥ 0.3 s between one punch's end and the next one's start, or Remotion throws 'inputRange must be strictly monotonically increasing'.
- **`clean()` keeps digits** – needed so `wordStart(i, '78')` works.
- **Fonts**: keep `useBrandFonts()` so DM Sans is loaded before frames render.
- **Logo**: use `public/logo.png` unaltered.
