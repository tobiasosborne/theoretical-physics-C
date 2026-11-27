# Plan: bringing the board into the script, lectures 1 to 8

2026-11-27. A proposal for TJO; nothing in lectures 1 to 8 has been changed for it.

It rests on the checked transcriptions of eight sessions (`blackboard/tex/`, 23.10. to
20.11.2026) and on an item-by-item reading of board against script, `PLAN-details.md` in this
folder: 38 candidate additions (numbered 1.1 to 8.3 there and cited here), ten differences of
order (O1 to O10), and for each item the passage of the 2022 video record where the same thing
is said aloud, if there is one. Places in the script are given as lecture:line of the German
file at commit `18af02e`; the English file has the same line numbers.

## Status after the first round of work, 2026-11-27

Written and committed on local master (commits `ef10e93` to `a70b18d`, after the lecture 9
rewrite), German and English, `./check.sh --tests` passing: WP1 with momentum option (a),
WP3, WP4, WP5 and WP6, by four authors in parallel, then one independent check of the whole
diff (`build/review.md`, 23 findings) and one repair pass. Decisions taken as recommended
below: D1 (a), D4 the script's letters, D6, D9 the script's caution, D11 nothing adopted.

Not written, waiting for TJO: WP2 (the reorder of lecture 8, entries 8.1 to 8.3) until the
photographs of 26. and 27.11. are in; and everything that needs his wording or a source:
entries 4.1, 1.8, 5.4, 7.9, the sentence on the "kleinste Vektorraum" in 7.1, the step from
the density to ⟨x|y⟩ = δ(x − y) in 7.4, spin d/2 and the two levels of hydrogen in 6.1, and
the remark on heterodyne and homodyne detection (decisions D3, D5 in part, D7, D8, D10).

## 1. What the comparison shows

**The script's architecture is already yours; three threads are not carried through.** The
script puts detectors before observables (P3 before the hermitian operator, `vl06:77-85`),
calls x̂ "das erste Moment der Ortsmessung" (`vl07:93`) and says that behind ⟨x̂⟩ "steckt ein
ganzes Verfahren" (`vl07:97`). What the board adds is not a different course. It is three
threads that the board follows from session to session and the script states once and drops:

- **A. Detectors, from the die to the uncertainty relation.** Yes/no questions as subsets,
  with both answers (session 2) → P3/P4 as the pair F̂, 𝕀 − F̂ (session 6) → two preparations
  that one detector cannot tell apart (session 7) → the position detector F̂_[a,b] (session 8)
  → x̂ as the mean of an array of detectors, a "Hilfsoperator", "nicht (direkt) messbar"
  (sessions 9, 10) → momentum detectors (asked in session 9) → the two separate experiments of
  lecture 9. The script has the first, fourth and last link; the rewritten lecture 9 now has
  the array, the collider and the word "Hilfsoperator", but lecture 7, where x̂ is introduced,
  does not. This thread is the spine of the plan.
- **B. Solving the dynamics means diagonalising.** The board teaches eigenvalues and
  diagonalisation as the means to solve P5 (session 6), writes the equation for U_t itself,
  and solves the free particle by letting U_t act on the momentum eigenkets (session 10). The
  script announces this in the last Merksatz of lecture 5 (`vl05:95`) and then solves the free
  particle through the differential equation and a plane-wave ansatz (`vl08:50-66`). In 2022
  you said of the route through the completeness relations: "Ich finde diese Erklärung ein
  bisschen besser als das, was ich im Skript geschrieben habe, weil sie systematisch ist"
  (v12, 60:01, as quoted in the reconstruction; the remark was made in the lecture on the
  spreading packet, so it bears on lecture 10 as well when that is rewritten).
- **C. The postulates as a checklist.** On the board P0 and P1 appear in session 3, each class
  of operators is tied to its postulate when it is introduced (session 5), and sessions 8, 9
  and 10 open with the row P0 to P5 and what each is for the particle. The full statements
  come at the same point as in the script and in its wording, so nothing needs to move; what
  is missing are the pointers forward and back.

**Smaller habits of the board** that recur and that the script could take over where it costs
a sentence: the meaning of a ket or detector before its formula ("|x⟩ steht für: das Teilchen
befindet sich an der Stelle x"); a step back into ℂ² or ℂ^d at the moment the continuum
enters (operators as recipes for matrix elements, a "momentum basis" of ℂ²); small explicit
matrices; and "Ü" over an equals sign for a one-line check left to the students (twelve
places; the script has an exercise at none of them).

**What the board cannot show.** Only what was written: the spoken commentary is not on the
photographs. Sessions 1 and 4 are missing, and the last photograph is from the middle of
lecture 8. So the absence of something from the board (the history, the δ(0) warning, the
proofs, the Schrödinger PDE) is no evidence that you dropped it; several of these are things
you said aloud in 2022. The plan therefore adds and reorders; it proposes no cuts.

**Three impressions that did not survive the reading**, so that they do not come back: the
board does not state the postulates earlier than the script (it names them earlier); it does
not derive p̂ from detectors (only x̂; p̂ is set with "!"); and it has no running example
across sessions other than the qubit (the ball on the ramp and the "Gewinn" appear once).

## 2. Work packages, in the order I propose

Each package is German first, then English, `./check.sh`, small commits; whether a package
gets an independent reading is your call per lecture.

### WP1. x̂ and p̂ are not measured (decided 2026-11-27)

Lectures 7, 6, 4, 8 and a trim of 9. Worked out in `PLAN-details.md`, section 2.0.

1. **Lecture 7, "Ort, Impuls und Energie" (`vl07:88-109`), rewritten.** Lead with the position
   measurement as an array of yes/no detectors, the collider detector as the picture (your
   primary example; in one dimension the model is the grid of intervals). Then the board's
   argument of session 9 (photos 6, 7): cells of width ε, detectors F̂_j, the recorded value
   jε, the mean Σ_j jε tr(ρF̂_j) = tr(ρ Σ_j jε F̂_j), the error of order ε, the limit
   tr(ρx̂). Then the statement in your words: x̂ is a Hilfsoperator, not a detector, not
   directly measurable; it stands for the expected value of the array. This replaces the
   sentence at `vl07:89` that takes the step to the continuum "informell".
2. **The action of x̂ derived** by the "Methode" (7.7): a rule for ⟨y|x̂|ψ⟩ for all y and ψ
   fixes the operator. This needs entry 4.6 (an operator is given by a recipe for its matrix
   elements, with the non-example) at `vl04:65` first. Then x̂|y⟩ = y|y⟩ (7.8).
3. **Momentum.** See decision D1. The proposal that follows the board: p̂ stays postulated
   in lecture 7 but is called a Hilfsoperator at once, with a pointer to lecture 8; in
   lecture 8 the momentum detector (`vl08:152-158`) moves in front of the moments
   (`vl08:134-151`), with the array sentence for momentum.
4. **Lecture 6, `vl06:85`**, strengthened from the 2022 lecture (v08, 36:41 to 40:23): the
   hermitian operator is introduced to stay consistent with the literature; textbooks go the
   other way; the experimentalists who, asked which hermitian matrix they measure, answered
   that what they do is a measurement with their detector.
5. **Lecture 4, `vl04:49`**, which now begins "Die hermiteschen Operatoren beschreiben die
   Observablen": rewritten with the board's assignment (positive → preparation, P2;
   detectors → P3 and P4; unitary → dynamics, P5; hermitian tied to no postulate). See D6.
6. **Wording sweep.** Eighteen sentences in lectures 1 to 8 say or imply that an operator or
   "an observable" is measured, or use hermiticity as the criterion of observability; they are
   listed with a proposal each in `PLAN-details.md`, section 2.0. Most are mild; the ones that
   need your wording are `vl06:120` ("Standardobservablen"), `vl07:105` and `vl08:222`
   ("Eine Observable soll hermitesch sein"; "dieser Unterschied ist beobachtbar").
7. **Lecture 9** then repeats lecture 7 in its second paragraph. It keeps the
   three-dimensional collider version and refers back. Five sentences of lecture 9 lean on
   lecture 7's present wording (`eq:xwirkung`, x̂² from x̂ = ∫x|x⟩⟨x|dx, the smooth wave
   functions, "nicht im Zustand |x⟩ präparierbar", p̂ = −iħ d/dx); the labels stay, so they
   survive.

To be checked before it is written: the explicit error bound (the difference of the two means
lies in [0, ε) for a pure state) is the reading agent's derivation, not the board's; and
`eq:observableA` is stated in a lecture that assumes finite dimension, so the countable sum
over cells needs a word.

Where your remark on heterodyne and homodyne detection would fit: `vl06:85`, next to the
2022 remark that P3 fits real experiments "besonders in der Quantenoptik", or in lecture 7
after the collider. The wording has to come from you; nothing about it is in the 2022 record.

### WP2. Lecture 8 in the order of the board (decision D2)

The running lecture. Proposed order (O8): the Schrödinger equation in general form, kept
short → the momentum basis, with the ℂ² model first (8.1) and the plane wave derived from
the definition of its ket instead of the reverse (8.2) → the momentum detector → the Fourier
transform as the change of basis → the free particle solved by U_t on the eigenkets (8.3),
with the differential equation, the plane-wave ansatz and the dispersion relation as the
check in the position representation → the Gaussian packet → the statistics. All labels
survive, and the figure and the demo `c05.demo.zerfliessen` move with the Gaussian packet.
The script's two Fourier normalisations (Ψ̃(k) at `vl08:65`, Φ(p) at `vl08:113`) collapse
into the one the board uses.

Against it: it touches most of a lecture that was rewritten on 11.11., and the photographs
stop on 20.11. in the middle of it, so what you did with the differential equation and the
Gaussian packet on 26. and 27.11. is not known. The photographs of those two sessions would
settle the order; I would ask the student for them before this package is written.

### WP3. Lecture 6: what a state is known by

- **Two preparations one detector cannot tell apart** (6.3; session 7, photos 6, 7): diag(½,½)
  and |ψ⟩⟨ψ| with ψ = (1,1)/√2 both give ½ with F̂ = |0⟩⟨0|, "effektiv gleich"; a second
  detector Ĝ gives ½ against 1. As an example after `vl06:75`. The strongest single addition
  outside WP1; the demo `c02.demo.distinguish` is the game on the same question and its
  caption can point to it.
- **P3 and P4 as the pair "ja"/"nein"** (6.2): 𝕀 − F̂ is the detector for "nein", which is the
  reason for the second half of P3. With its classical ancestor in lecture 1 (1.5): P[nein] =
  1 − P[ja].
- **More examples for P1** (6.1): photon polarisation, spin ½. See D8.
- **The plan of the course next to the postulates** (1.8). See D7.
- **"Bornsche Regel"** as the name of P4, in the comment and not in the postulate text.

### WP4. Lecture 7: reasons before definitions

- **Why L² and not the densities** (7.1; session 7, photos 2 to 4): the densities are not a
  vector space; many wave functions give one density, √p and √p·e^{iθ(x)}. At `vl07:42`; the
  demo `c03.demo.komplex` already shows the phase and can move to it. See D10.
- **What |x⟩ means, before it is defined** (7.4; O7), at `vl07:20`. See D10.
- **dim L²(ℝ) = ∞ by the indicator functions** f_j (7.3), with the board's two "Ü" as an
  exercise.
- **The detector for the whole line is 𝕀** (7.5), which is also the first step of the grid
  argument of WP1.
- **The postulate row for the particle** (7.10), one line at `vl07:40`.

### WP5. Lecture 4: what operators are for

- **The time-evolution operator as the first example of an operator** (4.2; O4), before the
  definition or after `vl04:17`.
- **Examples on ℂ²** (4.5): a hermitian matrix, a projector, Pauli y, Hadamard, and the
  isometry ℂ² → ℂ³ with Â⁺Â = 𝕀. The isometry has content: it needs "isometrisch" extended
  to maps between two spaces, and `vl04:57` ("In endlicher Dimension ist jede Isometrie
  unitär") then has to say "von ℋ auf sich". See D5.
- **The adjoint checked with columns** as an exercise (4.3); the script's basis-free
  definition stays.
- **Conjugate symmetry from the cross operation** (3.1), after `vl04:37`.

### WP6. Small additions and the exercises

Lecture 1: the ball on the ramp as the continuous example, which plants the detector
F̂_[a,b] early (1.1); 𝒫(X) and p against P (1.2); the numbers for overlapping events (1.3);
2ⁿ yes/no questions (1.4); the "Gewinn" as an exercise in the board's form, "Im Schnitt wie
viel?" (1.6); "Theoretisch" against "Praktisch" and the question how large the deviation is
(1.7; see D9). Lecture 2: the divergent inner product of two different columns (2.1).
Lecture 5: tr(AB) = tr(BA) on a row and a column (5.1); a generic vector is not an
eigenvector (5.2); the step to Â|y⟩ = a_y|y⟩ (5.3); σ_x from its eigenprojectors with
matrices (5.5); the equation for U_t with U_0 = 𝕀 as the check after `vl05:84` (6.4), which
is the first link of thread B.

The twelve "Ü" of the board are listed with the state of the script at each place in
`PLAN-details.md`, section 4. Nine of them could become one-line exercises at the place where
they stand on the board; at three the script does the step in the text.

### Order and dependencies

WP1 first: it is decided, it is the foundation lecture 9 already stands on, and lecture 7 is
what the students are revising while lecture 9 is taught. WP2 next, once the photographs of
26. and 27.11. are in. WP3 to WP6 concern lectures the course has passed; they matter for
revision and for next year, in that order of weight. Within the packages: 4.6 before 7.7;
1.5 before 6.2; the momentum part of WP1 and the detector's place in WP2 are one decision.

## 3. Decisions I need from you

- **D1. Momentum.** (a) p̂ postulated in lecture 7 and named a Hilfsoperator, its meaning as
  the mean of an array of momentum detectors given in lecture 8 (what the board does), or
  (b) momentum detectors as the primary object and p̂ derived from them. (b) needs a reason,
  independent of p̂, why ∫_c^d |Ψ_p⟩⟨Ψ_p| dp is the detector "Impuls in [c,d]". Is your
  "Differenz von zwei Ortsdetektoren" (session 9, photo 2; the rest is hidden by a chair) that
  reason? I recommend (a) unless it is.
- **D2. Lecture 8.** Reorder as in WP2, or keep the present order and add 8.1 to 8.3 beside it?
- **D3. "Zustandsraum = Hilbertraum"** (session 6) and the Leitsatz "Hilberträume = Zustände
  (Kinematik), Operatoren = Dynamik" (session 5) against the script's warning "Der Hilbertraum
  beschreibt nicht unmittelbar die Zustände" (`vl06:27`). The board also calls the outcome
  set X "Zustandsraum" in session 2. Which usage should the script have?
- **D4. k or p.** On the board k is a momentum (p̂|Ψ_k⟩ = k|Ψ_k⟩, ħ in the exponent); in the
  script k is the wave number and p = ħk. The board's ψ̃(k) is the script's Φ(p), not its
  Ψ̃(k). I recommend the script's letters.
- **D5. The projector on ℂ²** with prefactor 1/√2 (session 5, photo 5; not a projector, ½
  would be): slip, or deliberate with the "Ü" beside it? And may "isometrisch" be extended to
  maps ℋ₁ → ℋ₂?
- **D6. "Projektor → Messungen (P3 & P4)"** on the board against P3's 0 ≤ F̂ ≤ 𝕀: the script
  at `vl04:49` has the same looseness. Say "Detektoren, im idealen Fall Projektoren"?
- **D7. The plan of the course**: what P6 and P7 are (the script has "Postulat 6" in lecture 18
  and "(P6): Mehrteilchensystem" stands on the board of session 8), what Teil III is, and
  whether "N = 10²³" goes in (a number on the board; it needs your wording or a source).
- **D8. P1 examples.** "Spin d/2-Teilchen: ℋ = ℂ^d" needs a source before it goes in; "erste
  zwei Niveaus" of hydrogen needs your wording as an approximation.
- **D9. The frequency limit.** The board boxes lim N(x)/N = p(x); the script avoids the
  equation on purpose ("Deutung", `vl01:114`). Keep the script's caution?
- **D10. Wording only you can give**, because the board is too short and 2022 has nothing:
  "L²(ℝ) ≡ kleinste Vektorraum aufgebaut von 𝒫" (7.1); the step from the density of a
  particle at x to ⟨x|y⟩ = δ(x − y) (7.4); "effektiv gleich" (6.3); in what sense |0̄⟩, |1̄⟩
  is a momentum basis of ℂ² (8.1); the heterodyne and homodyne remark; the collider sentence
  for lecture 7.
- **D11. Low stakes.** "≡" for definitions (the board uses it loosely, so I would not adopt
  it); ψ on the board against Ψ in lectures 7 onward (the script itself switches at lecture 7).
- **D12. The open readings and suspected slips** listed at the end of the overview
  (`blackboard/tex/00-uebersicht.tex`): those that touch an item above are named in
  `PLAN-details.md` at the item.

## 4. What I advise against

- Moving lecture 5 behind lecture 6 to match the board's order: lecture 6 uses lecture 5 in
  four places. One sentence at the opening of lecture 5 ("Die Dynamik lösen heißt
  diagonalisieren") does the work.
- Changing the wording of P1 to P5: it is your v0.2 wording by an earlier decision, and the
  board of session 7 states them in that wording.
- Cutting what the board passed over, for the reason given in section 1.
- Renumbering the lectures to match the sessions. Ten sessions reached the middle of script
  lecture 8, and lecture 7 alone took parts of four sessions, so "Vorlesung N" is now a
  chapter number. Splitting lecture 7 would renumber the fifteen lectures after it, their page addresses
  and every "Vorlesung~N" in the text. Not during the semester.

## 5. Keeping it going

The pipeline is repeatable: new photographs into `photos/`, transcription and check as in
`README.md`, the comparison with the script in the same four-part form, and the new items
appended here. Worth asking the student for: sessions 1 (22.10.) and 4 (30.10.), which would
close the gaps at the history and at lecture 3, and everything from 26.11. on.
