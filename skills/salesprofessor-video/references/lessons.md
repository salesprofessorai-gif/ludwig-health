# Lessons and decisions (ten productions, Nov–Dec 2026)

## Edwin's decisions
- **Style**: "Operator Explainer" – calm base, but "dynamisch" is now the normal request: lots of movement, eye-catchers, and visuals that *explain* the sentence being spoken.
- **No music** under speech (tested four ducked beds at ~18 dB below the voice: harder to follow). Optional sting on the end card only, from a licensed track he supplies.
- **Speaker size**: head top at y ≈ 665 (`speakerScaleFor`). Canva-prepared looks already sit there (scale 1.0); the first raw export needed 1.15. Bigger (125%) hides the head behind cards and crops the hands.
- **Looks**: camel blazer preferred; navy blazer and navy polo work on the standard dark backdrop.
- **Slogan** "Sell smarter. Grow faster." is his own and may close partner videos.
- **Partner videos**: SalesProfessor.ai branding, "In partnership with …" line; partner logos only when he supplies them.
- **Disclosure**: "Professor Max is an AI avatar." on every avatar video's end card.

## Timing and captions
- Always get the exact text. A reconstructed script once shifted every caption by a segment and cost a rebuild.
- `align.py` was wrong on 2 of 10 videos (one boundary off by 1–2 segments). It warns on implausible rates (lines of ≤ 3 words are skipped – too noisy), but not on every error. Check each sentence end against the peaks per segment.
- HeyGen sometimes pauses mid-sentence and runs sentences together; long gaps (≥ 0.3 s) usually mark sentence ends, short ones (< 0.15 s) rarely do.
- Anchors on repeated words break the timeline (they match every occurrence). Check uniqueness in a script before writing `SENTENCES`.
- Signal captions: max 3 words per chunk and wrap within 940 px (a 4-word chunk once ran off screen).
- Punch captions scale in from 0.55 with a wide gap (scaling down from large made words collide).
- Use digits in captions (`95%`, `30 years`); the weighting reads them as spoken words. Years 2000–2099 are weighted as "twenty …".
- Mark the closing "Comment X." as `punch`; hide captions when a full-screen card already shows the line.

## Layout
- Graphics live in the top zone (y 205–645, cards at 88 %). Always check enlarged crops: labels colliding, text wrapping and stamps covering faces were only visible zoomed in.
- Long labels: `whiteSpace: 'nowrap'` + smaller size, or rewrite shorter. Two-line headlines on end cards: break manually for even lines.
- Hide the corner logo while a scene shows the big logo (no double logos).
- Stamps and badges: put them where there is empty space (e.g. top-right beside a bubble), never over the face.
- Zoom punches ≥ 0.3 s apart, otherwise Remotion throws "inputRange must be strictly monotonically increasing".

## Backdrop and footage
- Lighten blend needs a truly black background (≤ 6/255). White or transparent PNG looks render white in HeyGen; Edwin must put the cut-out on a `#000000` page in Canva and export without transparency.
- Keep the backdrop dark: a brighter glow shines *through* dark clothing.
- HEVC .MOV → always transcode (script does). HeyGen exports are often 25 fps or 720p; both are fine (720p: face slightly softer).

## Facts and credibility
- Put a small source line under every statistic (MIT NANDA, McKinsey, GitHub, IDC, Anthropic…).
- Mark invented illustrations (example chat lines, PR numbers, pipeline steps, comparison bars) as illustrative and list them in the summary.
- Anything dated after your knowledge cutoff: say you could not verify it and ask Edwin to check the source.
- Regulatory topics: name scope limits (EU Product Liability Directive protects natural persons; business losses are contract law), keep "not legal advice".
- Quotes: exact wording from the source or present as paraphrase in the post.

## Delivery and repo
- Keep MP4s < 30 MB when Edwin re-uploads them here (upload limit of this surface).
- Commit and push the project after each video (MP4s and `node_modules` are git-ignored); copy new reusable scenes into this skill and add them to `scene-catalog.md`; repackage the skill and send it.
