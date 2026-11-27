# Handoff: Theoretische Physik C

## What this repository is now

The lecture notes of the course TJO is giving, in German (leading) and
English, as a PDF and as one web page per lecture with interactive figures.
The larger "ultimate course" project is parked in `dev/` (see
`dev/README.md`; its own status up to 2026-11-11 is `dev/HANDOFF.md`).
Workflow rules: `CLAUDE.md`.

Priority: material for the running lecture. Changes should reach the students
in minutes.

## Status (2026-11-13: the restructure)

- **Layout.** `latex/` (lectures, masters, figures, style), `web/` (lecture
  page builder, demos, kernels), `scripts/`, `build.sh`, `check.sh`. Everything
  else that belonged to the course project is under `dev/`. The state before
  the move is tagged `course-parked-2026-11-13`.
- **PDF build.** `./build.sh` builds both editions side by side. The 22+1 TikZ
  figures used to cost 137 s per LaTeX pass; `scripts/build_figures.py` now
  compiles each once per language into `build/figures/` (keyed by a hash of the
  figure and the style files) and the masters include the PDFs
  (`\tpcfigcache`, set by `build.sh`; a compile by hand still draws the TikZ).
  Warm build: about 10 s.
- **Web pages.** `web/tools/lecture/` turns `latex/lectures/{de,en}` into one
  page per lecture and language (`build/site/<lang>/vlNN/`), an index, and
  redirects from the old chapter URLs. It counts equation, section and example
  numbers itself; they were compared against the PDF on 2026-11-13 and agree.
  It stops with file:line on any construct it does not know. Warm build: 3 s.
- **Web-only material** is written in the lecture files: `\webdemo{id}{caption}`
  (optionally `[fig_...]` to take the place of a static figure) and the
  `webonly` environment; both are no-ops in print (`tpc-style.sty`).
- **Demos.** All 29 demos are placed: lecture 1 (15), 2 (5), 3 (1), 4 (1),
  6 (3), 7 (3: `c05.demo.detektor` in place of the density figure, and
  `komplex` and `partialintegrale` reused from lecture 2), 8 (2:
  `c05.demo.zerfliessen` in place of the Fourier figure, and `komplex` at the
  plane wave), 16 (3). Captions and the `webonly` lead-ins of lectures 1 to 6
  and 16 were written by agents from the demo sources and the chapter texts,
  those of lectures 7 and 8 in the main session; TJO has not read them yet.
  Every demo mount (both languages) was checked in a headless browser.
- **Checks.** `./check.sh`: parity, figures, PDFs, site (about 15 s warm);
  `--tests` adds the kernel unit tests. The enrichment and migration-map gates
  went to `dev/` with the evidence they read.
- **Publishing.** `.github/workflows/pages.yml` runs
  `scripts/publish_pages.sh` on a push to master that touches `latex/`, `web/`
  or `scripts/`, with caches for TeX Live, the figures and the demo bundles.

## Status (2026-11-27: the blackboard)

- **`blackboard/`.** A student's photographs of the board (sessions of
  23.10. to 20.11.; the photographs themselves are gitignored) transcribed
  into LaTeX: `raw/` photo by photo, `tex/` checked against the photographs
  and compared with the script. `blackboard/README.md` has the layout and the
  rules, `blackboard/PLAN.md` what of the board goes into the script and the
  open decisions, `blackboard/PLAN-details.md` the item-by-item reading.
  Not built by `check.sh`, not published.
- **Into the script.** Lectures 1, 2 and 4 to 9 took up the board (work
  packages WP1 and WP3 to WP6 of the plan): in lecture 7 the position operator
  is built from a grid of detectors and x̂, p̂ are called
  Hilfsoperatoren that are not directly measurable; lecture 9 is rewritten as
  a preparation uncertainty relation with two demos. An independent check
  followed, then a repair pass (a70b18d).
- **Held back.** The reorder of lecture 8 (WP2) waits for the photographs of
  26 and 27 November. The items that need TJO's wording or a source are listed
  in the status block of `blackboard/PLAN.md`.

## Open

- Lectures 5, 8 to 15 and 17 to 22 have only their static figure. Candidates
  for new animations, lecture by lecture, are in the 2026-11-13 session report;
  lectures 9 and 10 come next (the course was at lecture 7/8 on 2026-11-13).
  Two more demos for lectures 7 and 8 are designed but not built
  (`kommutator`, `wellenpaket`; `dev/docs/plan/lec78/DEMOS.md`).
- Lectures 1 to 6 still say in a dozen places that a proof or an example
  "steht im Webkurs" / "is in the web course" (vl01:7, vl02:59, vl03:106,
  vl04:51, vl05:53, 57, 80, vl06:8, 26, 32, 108). The chapter pages they meant
  are no longer published. Either fold that material into `webonly` blocks or
  reword.
- `web/assets/stills/` holds the demo posters as copies from the last chapter
  build (21 MB; three of them are 2 to 4 MB). They are not regenerated.
- The hat seam is at lecture 9/10 (lecture 9 rewritten for v0.3 on 2026-11-27). The open points for TJO listed in
  `dev/HANDOFF.md` are unchanged.
- This restructure started from a local master that was nine commits behind
  origin (the lecture 7/8 rewrite, C5, the lighter workflow of 2026-11-11);
  they were merged in afterwards. Pull before starting.
