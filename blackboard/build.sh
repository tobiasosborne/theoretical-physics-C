#!/usr/bin/env bash
# Compile transcriptions of the blackboard with the style of the lecture notes.
#
#   bash blackboard/build.sh blackboard/raw/VL09.tex   -> blackboard/build/VL09.pdf
#   bash blackboard/build.sh A.tex B.tex --name Alles  -> blackboard/build/Alles.pdf
#
# Each file is a fragment (no preamble) that starts with a \section. The PDFs
# are for reading and checking; nothing here is published.
#
# Before compiling, the crops of the drawings listed in blackboard/tex/skizzen.txt
# are cut from the photographs into blackboard/build/skizzen/ (where a photograph
# is missing, the crop is skipped and the notes show the description alone).
set -euo pipefail
ROOT="$(cd "$(dirname "$0")/.." && pwd)"
OUT="$ROOT/blackboard/build"
files=(); name=""
while [[ $# -gt 0 ]]; do
    case "$1" in
        --name) name="$2"; shift 2 ;;
        -h|--help) sed -n '2,/^set /p' "$0" | sed '$d; s/^# \?//'; exit 0 ;;
        *) files+=("$(realpath "$1")"); shift ;;
    esac
done
[[ ${#files[@]} -gt 0 ]] || { echo "build.sh: name at least one .tex fragment" >&2; exit 2; }
[[ -n $name ]] || name="$(basename "${files[0]}" .tex)"
mkdir -p "$OUT"

# Crops of the drawings: one line per crop, "name photo geometry" (ImageMagick WxH+X+Y,
# in pixels of the full photograph); '#' starts a comment.
LIST="$ROOT/blackboard/tex/skizzen.txt"
CROPS="$OUT/skizzen"
if [[ -f $LIST ]] && command -v convert > /dev/null; then
    mkdir -p "$CROPS"
    while read -r cname photo geom _; do
        [[ -z ${cname:-} || $cname == \#* ]] && continue
        src="$(ls "$ROOT"/blackboard/photos/*/"$photo".jpg 2> /dev/null | head -1 || true)"
        dst="$CROPS/$cname.jpg"
        [[ -n $src ]] || continue
        if [[ ! -f $dst || $dst -ot $LIST || $dst -ot $src ]]; then
            convert "$src" -crop "$geom" +repage -auto-level -resize '1400x1400>' -quality 82 "$dst"
        fi
    done < "$LIST"
fi

{
    echo '\documentclass[12pt,oneside,reqno]{amsart}'
    echo '\usepackage[lang=de,edition=full,layout=script,pkg=1,ground=light,math=stix,fonts=open]{tpc-course}'
    echo '\usepackage{tpc-tikz-templates}'
    echo "\\def\\tafelskizzendir{$CROPS}"
    echo "\\input{$ROOT/blackboard/tafel.tex}"
    echo '\begin{document}'
    for f in "${files[@]}"; do echo "\\input{$f}"; done
    echo '\end{document}'
} > "$OUT/$name.wrapper.tex"
cd "$OUT"
export TEXINPUTS="$ROOT/latex//:${TEXINPUTS:-}"
for pass in 1 2; do
    if ! xelatex -interaction=nonstopmode -halt-on-error -jobname="$name" "$name.wrapper.tex" > "$name.stdout" 2>&1; then
        echo "build.sh: LaTeX failed (blackboard/build/$name.log)" >&2
        grep -A4 '^!' "$name.log" | head -20 >&2
        exit 1
    fi
done
echo "blackboard/build/$name.pdf ($(grep -oP 'Output written.*\(\K[0-9]+' "$name.log" | tail -1) pages)"
