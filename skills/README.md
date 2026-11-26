# Skills

## salesprofessor-video
Claude skill for SalesProfessor.ai short-form videos ("Operator Explainer" style): HeyGen avatar clip + exact script →
word-synced captions, motion-graphic B-roll, logo and end card, rendered with Remotion.

- `SKILL.md` – workflow, rules and known pitfalls (read this first)
- `references/style.md` – full style spec
- `scripts/prepare_video.sh` – transcode, black-background check, head-top/scale, speech segments
- `scripts/align.py` – sentence timings from the exact script (with plausibility warnings)
- `assets/template/` – Remotion project template (scene libraries, captions, brand tokens, logo)

Install in Claude: package this folder as a `.skill` file (skill-creator `package_skill`) and use "Save skill",
or copy it into your skills directory.
