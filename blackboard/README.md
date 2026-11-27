# blackboard/: what was written on the board

A student photographed the blackboard in the lectures of the running course
(winter 2026/27). The lecturer (TJO) often leaves the script to follow one idea
further, so the board is a second record of the course. This folder turns the
photographs into LaTeX: a parallel set of notes that will later be used to
update and complement the script in `latex/lectures/`.

Nothing here is built by `check.sh` or published.

```
photos/<date>_VLnn/VLnn_<i>_<hhmmss>.jpg   the photographs (gitignored)
raw/VLnn.tex        first transcription, one file per session, photo by photo
tex/00-uebersicht.tex  overview: sessions <-> script, board-only material, open readings
tex/VLnn.tex        the checked, unified transcription of one session, with "Abgleich"
tex/skizzen.txt     crops of the drawings: name, photograph, geometry
PLAN.md             proposal: what of the board goes into the script, in which order, open decisions
PLAN-details.md     the item-by-item reading behind the plan (38 additions, differences of order)
tafel.tex           the macros of the transcriptions
build.sh            compile fragments with the style of the script -> build/ (gitignored);
                    cuts the crops of tex/skizzen.txt into build/skizzen/ first
```

The whole set: `bash blackboard/build.sh blackboard/tex/00-uebersicht.tex
blackboard/tex/VL*.tex --name Tafelanschrieb` gives `build/Tafelanschrieb.pdf`.
Without the photographs the crops are skipped and `\tafelskizze` prints the
description alone.

`VLnn` is the student's count of the sessions (Thursday and Friday, two a
week), not the lecture number of the script; the two drift apart. In a file
name `<i>` is the student's own index and `<hhmmss>` the time the photograph
was taken (from the EXIF data; the date is the folder name). Sessions 1
(2026-10-22) and 4 (2026-10-30) have no photographs.

## Rules for a transcription (`raw/VLnn.tex`)

The board is the ground truth. The aim is a faithful record of what is written
there, in German as written, not a better lecture.

1. **Read at full resolution.** The photographs are panoramas about 3800 px
   wide; a viewer that scales them down loses subscripts, hats and primes. Cut
   each one into overlapping tiles (ImageMagick `convert -crop`, written under
   `blackboard/build/tiles/VLnn/`) and read the tiles as well as the whole.
2. **Transcribe, do not compose.** Every formula and every word on the board,
   nothing that is not on the board. No completing of a derivation, no
   correcting, no physics from memory. If the board has an evident slip, write
   it as it stands and add `\anm{...}`.
3. **Mark doubt.** `\unsicher{...}` around a reading you are not sure of,
   `\unleserlich` where something is written and cannot be read. A wrong symbol
   that looks certain is worse than an honest `\unsicher`. Things hidden by a
   chair, a person or glare are `\unleserlich` with an `\anm{verdeckt}`.
4. **One photograph after the other**, in the order in which the board was
   written. Usually that is the order of the times; where the student's index
   disagrees with the time, look at the content and decide, and say so in a
   comment. Start each with `\tafelfoto{VLnn_i_hhmmss}`. Within a photograph
   follow the order of writing (as a rule left to right, top to bottom, panel
   by panel). Two photographs often show the same board, the later one with
   more on it or partly wiped: write each piece of content once, at the place
   where it first appears complete, and note the overlap in a `%` comment.
5. **Structure as on the board.** The file is a fragment that starts with
   `\section{Tafelanschrieb VL nn, <Datum>}`. Underlined headings become
   `\subsection*{...}` or a bold run-in label; what the board calls Definition,
   Beispiel, Satz, Übung goes into `definition`, `beispiel`, `theorem`,
   `übung`; a boxed formula is `\eqbox{...}` inside its display. Arrows and
   asides ("→ Hilfsoperatoren", "(≠ Detektoren)") stay where they are, as
   text. Coloured chalk that carries meaning: `\kreide{gelb}{...}`.
6. **Drawings** go into `\begin{skizze} ... \end{skizze}`: what is drawn, the
   axes and every label, precisely enough that it could be redrawn. No TikZ at
   this stage.
7. **Notation.** Use the macros of the script (`latex/tpc-macros.sty`,
   `latex/tpc-notation.sty`): `\ket`, `\bra`, `\braket`, `\ketbra`, `\op{A}`
   for a hat that is on the board (no hat where the board has none), `\abs`,
   `\norm`, `\Hil`, `\mathbb{I}`. The script (`latex/lectures/de/vlNN.tex`)
   and the record of the 2022 lecture videos (`transcripts/clean/`) may be
   read to learn the notation and to decide between two readings of a
   scrawl. They are never a source of content: text that is in the script and
   not on the board does not go in.
8. **Comparison with the script**, at the end of the file under
   `\subsection*{Abgleich mit dem Skript}`: which lecture and sections of the
   script the board covers (file and line), what is on the board and not in
   the script (this is what the work is for: examples, side remarks, other
   routes through a derivation, different notation), and what of the matching
   script sections did not appear on the board. Short and concrete.
9. **It compiles**: `bash blackboard/build.sh blackboard/raw/VLnn.tex`.
