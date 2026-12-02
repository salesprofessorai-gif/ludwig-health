# Logos, partner assets, avatar looks, files

## SalesProfessor.ai logo
`assets/template/public/logo.png` – official round logo, transparent PNG; the circle fills the inner 78 %, `Logo.tsx` crops it. Use unaltered: 150 px corner logo during the video, 220–330 px on hero/end cards.

## Partner logos (only when Edwin supplies them)
- Round seals on white: mask everything outside the outer ring to a transparent circle (supersampled ellipse mask, crop to the ring, 1000 px). Don't alter the artwork. Example: `crickets-seal.png`, `crickets-ambassador-seal.png`.
- Square logos with stray edge pixels: show with rounded corners and a slight overscale (`margin: -8`) to hide the edge.
- Mascots with transparency: trim to the alpha bbox; animate (crawl in, hop) for eye-catchers.
- Flag usage risks briefly (e.g. EU stars + "European Ambassador" may suggest EU endorsement – ask the partner to confirm it's their official seal).
- Never draw third-party product logos (Microsoft, Copilot, Anthropic, GitHub, Konica Minolta…); use names as text.

## Avatar looks (Canva → HeyGen)
- Size the look in Canva at 1080×1920 with the head top around y ≈ 680 (then no scaling is needed).
- Background must be pure `#000000`: remove the photo background in Canva, set the page colour to black, export PNG **without** transparency. HeyGen shows transparent PNGs on white.
- Close-up looks (head at ~530) leave no room for top-zone cards; use them only for short statements or alternate cuts.

## Files and uploads
- Upload limit on this surface is ~30 MB. Routes: compress in CapCut (1080p, lower bitrate), download 720p from HeyGen, or put the MP4 in Google Drive and fetch it via the Drive connector (try this for long videos; record the result here).
- Renders are typically 12–27 MB at CRF 18 for 35–80 s.
- YouTube thumbnails: a site that embeds the YouTube player follows YouTube's thumbnail (after cache); a CMS that stored its own copy needs a manual update. LinkedIn link previews refresh via the Post Inspector.
