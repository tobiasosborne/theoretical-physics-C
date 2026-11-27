# Board and script: the item-by-item reading behind `PLAN.md`

The detailed reading that `blackboard/PLAN.md` rests on, made on 2026-11-27 by a separate agent
(Claude Opus) from the checked transcriptions; nothing in the script was changed for it. Entry
numbers (1.1 ... 8.3), order differences (O1 ... O10) and section 2.0 are cited from the plan.

**Sources.** Board: `blackboard/tex/VL02.tex` ... `VL10.tex` (sessions of 23.10 to 20.11.2026; sessions 1 and 4 have no photographs), overview `blackboard/tex/00-uebersicht.tex`. Script: `latex/lectures/de/vlNN.tex`, state of 27.11.2026 including commits 4455d75 and 18af02e (new labels in vl01, vl04, vl08; vl09 rewritten); I rechecked the cited anchor lines after those commits. The English files `latex/lectures/en/lecNN.tex` have the same line numbers as the German ones at every place I checked (04:49, 05:80, 06:85, 06:99, 06:104, 06:120, 07:5, 07:13, 07:89, 07:93, 07:97, 07:101, 07:105, 07:115, 08:96, 08:100, 08:134, 08:152, 08:195, 08:222, 01:102), so a German citation `vlNN:L` stands for `lecNN:L` too. 2022 record: `transcripts/clean/vNN.md`, cited as `vNN [mm:ss]`. A citation of a "Kommentar" bullet in a transcript is the transcriber's summary of what was said, not a verbatim quote.

Photo references are "VLnn/i" for `VLnn_i_...jpg`, as in the overview.

**Weight scale.** *Idea*: a new idea or argument that changes what a student takes away. *Example*: a clarifying example or a missing step that makes an existing statement concrete. *Detail*: a small addition.

---

## 1. Catalogue of additions, per script lecture

### Lecture 1 (`vl01.tex`)

**1.1 The ball on the ramp as the continuous example** (VL02/1, VL02/4)
- *What.* Sketch of a ball rolling down a ramp, result a position "z. B. 1,3 m"; repetitions "1,3; 1,4; 1,29 ..."; "Die Menge der möglichen Ergebnisse X = {Positionen x ≥ 0}"; "Messungen → ja/nein: 1,2 ≤ Ballposition ≤ 1,4"; flow chart "Präparation + Durchführung" → "Messung" → "Ergebnis".
- *Missing?* Yes. The box at 52-57 names "ein Würfel oder im Labor ein Lichtstrahl"; "Kontinuierliche Ergebnisse" (174-182) starts from "Ein Teilchen in einer Dimension hat eine Position" without a concrete experiment and without a yes/no event of the form a ≤ x ≤ b.
- *Where.* Two light touches: (a) in the box, 53, one clause next to the die; (b) at the start of "Kontinuierliche Ergebnisse", 175, as the motivating example: repeated runs give different positions, the yes/no question "liegt die Kugel zwischen 1,2 m und 1,4 m?" is the event [a,b] whose probability is the first formula of eq:ctsprob. This is the classical twin of the position detector F_[a,b] of vl07:46-48, and that is the reason to add it: it plants the detector early. Costs two or three sentences in a compact section.
- *Needs.* No 2022 wording found (no ball in v01, v02). The sketch has marks "p" on the vertical axis, "D" under a brace and "M 1,3 m" whose meaning the board does not say; do not draw them without TJO. The board calls X here "Zustandsraum" (see 3.6).
- *Weight.* Example; it links the finite die to the continuum and foreshadows vl07.

**1.2 P as a map on all subsets** (VL02/3)
- *What.* "P = Wahrscheinlichkeitsmaß ← Verteilung: p: X → ℝ⁺"; "P: 𝒫(X) → ℝ⁺", "𝒫(X): Menge aller Teilmengen von X".
- *Missing?* Mostly not. vl01:99 says "Eine solche Mengenfunktion heißt ... Maß". What is missing is the name 𝒫(X) and the explicit contrast p (on points) against P (on sets).
- *Where.* vl01:99, one clause after "Mengenfunktion". No effect on flow.
- *Needs.* Nothing. 2022: v02 [33:20] (properties of P, measure concept, deliberately no measure theory).
- *Weight.* Detail.

**1.3 Counterexample to additivity for overlapping events** (VL02/3)
- *What.* "S₁ = {1,2}, S₂ = {2,3}, S₁ ∪ S₂ = {1,2,3}, P[S₁ ∪ S₂] ≠ P[{1,2}] + P[{2,3}]", next to the disjoint example S₁ = {1,2}, S₂ = {3,4}. Not evaluated on the board; for the fair die the two sides are 1/2 and 2/3 (computed).
- *Missing?* The words are there: vl01:99 "Überlappen sich die Ereignisse, so zählt die rechte Seite Ergebnisse doppelt." The numbers are not.
- *Where.* vl01:99, "zum Beispiel ..." with the two numbers. One line.
- *Needs.* The board writes "Unabhängigkeit" with an arrow onto the additivity equation (VL02/3, the transcription notes it is not a heading). The script does not use the word, and it is not the usual name for additivity of disjoint events; do not take the label over without TJO. 2022: v02 [36:14] gives the reason (double counting), which the script already has.
- *Weight.* Detail.

**1.4 Number of yes/no questions: 2⁶ for the die** (VL02/2)
- *What.* "Teilmengen S ⟺ ja/nein Fragen", "Messungen = alle möglichen Teilmengen; z. B. X = {1,...,6}: 2⁶", listing ∅, {1}, {1,2}, ..., X.
- *Missing?* The correspondence is at vl01:129; the count is not in prose. The demo caption at vl01:139 has "bei drei Ergebnissen erscheinen alle acht Ereignisse".
- *Where.* vl01:129, after "durch die Menge S bestimmt": "Bei n Ergebnissen gibt es 2ⁿ Ja-Nein-Messungen, beim Würfel 64."
- *Needs.* 2022 wording: v02 [38:07] and [41:00] ("2³ = 8, nicht 6"; "alle Teilmengen ⇒ alle Indikatorfunktionen").
- *Weight.* Detail.

**1.5 P[nein] = 1 − P[ja], S_nein = X \ S_ja** (VL02/2)
- *What.* "P[„nein“] = 1 − P[„ja“]"; "S_ja = {1,2} „ja“, S_nein = {3,4,5,6}, S_nein = X \ S_ja".
- *Missing?* Yes in prose; only the demo caption at 139 says "bilden Sie das Komplement".
- *Where.* vl01:137, after "Wahrscheinlichkeiten sind also besondere Erwartungswerte": one sentence, χ_{X\S} = 1 − χ_S and P[X \ S] = 1 − P[S] (from additivity with P[X] = 1). The point of adding it is the thread it starts: the board comes back to the "nein" answer in P3/P4 (VL06/1, VL07/7; entry 6.2), where 𝕀 − F̂ is the quantum version of 1 − χ_S. Say so in a forward clause.
- *Needs.* No 2022 wording found for the complement itself.
- *Weight.* Example; it gives P3's second condition a classical ancestor.

**1.6 The "Gewinn" example** (VL02/5)
- *What.* "z. B. f = „Gewinn“, f: X → ℝ, f = „Observable“ (Beliebige Funktionen)"; f(1) = −1 €, f(2) = 0 €, f(3) = 1 €, f(4) = 2 €, f(5) = f(6) = 3 €; "Im Schnitt wie viel?" with an arrow to E[f] ≡ Σ p(x) f(x). Not computed on the board (for the fair die it is 4/3 €, computed).
- *Missing?* Yes. Before the die example at vl01:153 (f(x) = x) the script has no numerical E[f], and no measurement with negative values.
- *Where.* As an `übung` after the eqbox at vl01:104, in the board's own form: the question "Im Schnitt wie viel?" without the answer. It also carries the remark that measured values may be negative while probabilities may not.
- *Needs.* The sign after "viel" is an open reading (overview, open readings 1); irrelevant for an exercise. 2022 has a different example with the same point: v02 [46:26] f = (−1, 0, +1) as an angular-momentum measurement, E[f] = −1/4, and [48:44] "Negative Messwerte sind erlaubt".
- *Weight.* Example.

**1.7 "Theoretisch (N = ∞)" against "Praktisch (N-mal)"** (VL02/5, VL02/6)
- *What.* Table "Theoretisch: E[f] = Σ p(x) f(x)" / "Praktisch: Σ N(x)/N f(x)"; "Wie groß? E[f] − Σ N(x)/N f(x)"; boxed "lim_{N→∞} N(x)/N_ges = p(x)"; and the mean of the series written with ≈ instead of the script's exact equation.
- *Missing?* The question is in the script, but only in the `webonly` block at 118-124 (with a bound falling like 1/N). The core text at 114 says h_N lies "mit hoher Wahrscheinlichkeit nahe bei p(x)" and calls this "eine Deutung".
- *Where.* vl01:114: one sentence that asks the board's question "Wie groß ist die Abweichung?" and points to the webonly answer. The juxtaposition theoretical/practical could be the opening of that sentence.
- *Needs.* A decision, not a wording: the board boxes the limit as an equation; the script deliberately avoids it ("Deutung", "kann abweichen"). The script's version is the more careful one and the webonly bound supports it; the board's box should not replace it without TJO. No 2022 wording for the limit; v02 [06:44] presents the frequency reading "als Motivation, nicht als Definition".
- *Weight.* Detail (emphasis: the board puts the deviation question in the core).

**1.8 The plan of the course** (VL06/1)
- *What.* "Plan: Teil I (Einzelne Teilchen), Teil II 2 → unendlich Teilchen, Teil III"; "QM: Mikroskopische Physik: (Elementarteilchen: e⁻, γ, ..., H, ..., g (Graviton?))"; "P6, P7."; "N = 10²³", "Schwierig!" with a sketch of one dot and many dots; "Statistische Physik", "Makroskopische Physik", "Thermodynamik".
- *Missing?* Mostly. vl01:59 has the ladder in one sentence and the demo `c00.demo.leiter`; no parts, no P6/P7, no N = 10²³.
- *Where.* Two options. (a) vl01:59, extend the sentence. (b) Where the board put it: next to the postulates, vl06 after 17, as "the postulates P0 to P5 cover Teil I; for many systems come P6, P7". I prefer (b): the plan on the board is a statement about the postulates, not about history.
- *Needs.* TJO: what P6 and P7 are. The script has "Postulat 6" in vl18:100 (identical particles) and the tensor product as a box in vl17:84, not numbered; VL08/1 writes "(P6): Mehrteilchensystem". "Teil III" has no content on the board. "N = 10²³" is a number on the board; under the rule "no estimates" it needs either TJO's wording or a source. "g (Graviton?)" is TJO's own board; keep the question mark if used. 2022: v09 [53:26] (map of the rest of the course), v06 [24:07] (four examples).
- *Weight.* Example (orientation; it tells students that the postulate list will grow).

### Lecture 2 (`vl02.tex`)

**2.1 Divergent inner product of two different infinite columns** (VL03/5)
- *What.* "n = ∞", v = (1, 1, ...), w = (2, 2, ...), "v⁺w = Σ v_j* w_j = Σ 1·2 = Σ 2 ⇒ ∞", under "Endliche Dimensionen" crossed out and "(die | v⁺v < ∞)".
- *Missing?* Partly. The core text at vl02:59 says "Setzt man in den Formeln einfach n = ∞, so kann das Skalarprodukt divergieren"; the example is only in the `webonly` block at 62 and only for v⁺v.
- *Where.* vl02:59, one clause in the core: the board's example is the cheapest proof of that sentence. Flow unchanged.
- *Needs.* Nothing. 2022: v03 [20:44], with the v⁺v version (v03 "Tafelrechnungen").
- *Weight.* Detail.

### Lecture 3 (`vl03.tex`)

**3.1 Conjugate symmetry from the cross operation** (VL05/3)
- *What.* "(|v⟩)⁺ = ⟨v|", "(⟨v|w⟩)⁺ = (⟨v| |w⟩)⁺ = (|w⟩)⁺(⟨v|)⁺", "⟨v|w⟩* = ⟨w|v⟩". The board stops at (|w⟩)⁺(⟨v|)⁺; the last step (= ⟨w|v⟩) is not written.
- *Missing?* The script states ⟨φ|ψ⟩ = ⟨ψ|φ⟩* at vl03:77 as a consequence of the axioms, without proof; vl02:57 shows it in a numerical example. The board's two-line reason in ℂⁿ is not there.
- *Where.* The step needs (AB)† = B†A†, which the script has only at vl04:35. So either vl04 after 37, as an application of the product rule to "row times column", or vl03:77 with a forward pointer. vl04 is the cleaner place.
- *Needs.* The missing last step and the fact that the cross of a 1×1 matrix is its conjugate must be written (derivation to be checked, short). 2022: v03 [12:59] (order matters, w†v = (v†w)*), shown only on numbers.
- *Weight.* Example.

### Lecture 4 (`vl04.tex`)

**4.1 The two "Leitsätze"** (VL05/1)
- *What.* "Hilberträume = Zustände (Kinematik), Operatoren = Dynamik" and "Operatoren ≡ Matrizen (dim ℋ < ∞)".
- *Missing?* The second is at vl04:17 ("Mit einer Basis ist ein Operator nichts anderes als eine n×n-Matrix"); drop it. The first is not in the script, and as written it conflicts with two script sentences: vl04:7 ("Mit ihnen beschreibt die Quantenmechanik Zustände, Messungen und Dynamik") and the warning at vl06:27 ("Der Hilbertraum beschreibt *nicht* unmittelbar die Zustände ... die Zustände selbst sind Operatoren").
- *Where.* If at all, vl04:7. Not verbatim.
- *Needs.* TJO: what "Kinematik / Dynamik" is meant to carry, and how to say it without contradicting vl06:27. 2022 said something else again: v04 [00:14] "Zustände sind die Vektoren, Observablen sind die Operatoren". In the light of TJO's decision on observables (section 2.0), the 2026 board's "Operatoren = Dynamik" fits better than 2022's "Observablen sind die Operatoren".
- *Weight.* Idea (it reframes what operators are for), but only after TJO's wording.

**4.2 The time-evolution operator as the first example of an operator** (VL05/2, VL05/4)
- *What.* "„Zum Zeitpunkt t = 0 befindet sich das System im Zustand |ψ⟩.“ T sei später ... |ψ⟩ → |φ⟩; Zeitentwicklung(soperator): U_T", drawn as matrix times column; heading on VL05/4 "Dynamik = Operator (Nur Besondere Operatoren!)".
- *Missing?* Yes. U_t first appears at vl05:80-84 (functional calculus) and in P5.
- *Where.* vl04 after 7, before the definition, or after 17 ("denken Sie an eine Tabelle"): two sentences. Effect on flow: gives the definition a physical job before the six classes, and prepares 4.4.
- *Needs.* Wording: "Zustand |ψ⟩" must read "reiner Zustand" or the vector, to agree with vl06:25-27. No 2022 wording for this (2022 opened operators with observables, v04 [00:14]).
- *Weight.* Idea (motivation of operators by dynamics).

**4.3 The adjoint: definition by inner product, check with columns** (VL05/2, VL05/3)
- *What.* The board first gives the matrix rule "M⁺ = (Mᵀ)*" with entries written out, then a boxed "Beobachtung: ⟨φ|Âψ⟩ = ⟨Â⁺φ|ψ⟩", checked with columns (with two uncertain "Ü" marks).
- *Missing?* The script defines the adjoint by the inner-product equation (vl04:29) and states that in ℂⁿ it is transpose plus conjugate (31), without the check.
- *Where.* Keep the script's definition (it is basis-free and the script explains why, 31). Add the board's check as an exercise after 31: "Rechnen Sie mit Spalten nach, dass (Mᵀ)* die definierende Gleichung erfüllt." The route difference is in section 2 (O3).
- *Needs.* The "Ü" readings in VL05/3 are uncertain (overview, open readings 4); for an exercise that does not matter.
- *Weight.* Example (exercise).

**4.4 Each class tied to a postulate; hermitian tied to none** (VL05/4)
- *What.* In colour: "positiv → Präparation (P2)", "Projektor → „Messungen“ (P3 & P4)", "Unitär → Dynamik in der QM (P5)". Hermitian, isometric and normal have no postulate.
- *Missing?* vl04:49 gives roles without postulate numbers, and it starts with "Die hermiteschen Operatoren beschreiben die Observablen".
- *Where.* Rewrite vl04:49 with the postulate numbers and a forward pointer to vl06. Under TJO's decision (section 2.0) the hermitian clause should no longer come first or be stated as "describe the observables".
- *Needs.* TJO wording, and one consistency point: the board says "Projektor → Messungen (P3 & P4)", but P3 allows any 0 ≤ F̂ ≤ 𝕀, and vl06:81 gives the non-projector detector qF̂. The class that belongs to P3 is "positive with 𝕀 − F̂ positive"; projectors are the special case. The script's present 49 ("die Projektoren Ja-Nein-Messungen") has the same looseness. 2022: v04 [73:03] gave the full map including "hermitesch = Observablen".
- *Weight.* Idea (with the decision on observables).

**4.5 Examples on ℂ²: hermitian, projector, isometry ℂ² → ℂ³, Pauli y, Hadamard** (VL05/5, VL05/6)
- *What.* Â = [[1, 3+i], [3−i, 2]]; "P = 1/√2 [[1,1],[1,1]]" with "(Ü: P·P̂ =? P̂)"; Â = [[1/√2, 0], [1/√2, 0], [0, 1]] as a map ℂ² → ℂ³ with Â⁺ written and Â⁺Â = 𝕀; "U = [[0, −i], [i, 0]]" („Pauli y“) and "U' = 1/√2 [[1,1],[1,−1]]" („Hadamard Gatter“).
- *Missing?* Yes. The script's examples are the three operators on ℂ³ (84-110); Hadamard appears only in vl05:66-68 as the diagonaliser; Pauli y does not occur in vl01-vl08; there is no isometry between different spaces.
- *Where.* A short `beispiel` "Auf ℂ²" before the ℂ³ example at 84, or a three-line exercise list after it. It lengthens vl04 by a block; the isometry is the item with content, the rest is practice.
- *Needs.* (i) The projector prefactor: suspected slip (overview, slips 1); with 1/√2 the matrix is not a projector, with 1/2 it is. Decide whether the slip was deliberate. (ii) The isometry needs the definition of "isometrisch" extended to maps ℋ₁ → ℋ₂ (vl04:45 defines it only on ℋ), and the sentence at vl04:57 "In endlicher Dimension ist jede Isometrie unitär" must then say "jede Isometrie von ℋ auf sich". The hook exists: vl04:67 already uses the adjoint between two Hilbert spaces. (iii) The other checks are computations (I did them: the hermitian matrix is self-adjoint, σ_y is unitary, the isometry has orthonormal columns). 2022: v04 [64:36] had a 2×2 adjoint example whose entries the ASR lost.
- *Weight.* Example; the isometry ℂ² → ℂ³ is close to an idea (it corrects the impression left by 57).

**4.6 An operator is given by a recipe for its matrix elements** (VL09/4, VL09/5)
- *What.* "Wie beschreiben wir Operatoren (Matrizen)? ℋ = ℂ^d": (1) a matrix of numbers, (2) a diagonal matrix, (3) "Rezept (≡ Algorithmus) für M_{j,k}", example M_{j,k} = j for j = k, 0 otherwise, i.e. diag(1, 2, 3, ...); (4) "⟨j|M̂|k⟩ = M_{j,k}". Then: "Sobald wir „genug“ Ket Vektoren |φ_j⟩ ∈ ℋ besitzen, dann ist ein Alg für ⟨φ_j|M̂|φ_k⟩ eine Vollständige Beschreibung der Operator M̂. Bsp.: |φ_j⟩ = |j⟩ (Basis); Nicht Bsp.: |φ⟩ = |0⟩, ⟨φ|M|φ⟩."
- *Missing?* The sentence is at vl04:65 ("Ein Operator ist bekannt, sobald man seine Matrixelemente kennt"); the recipe idea, the example and the non-example are not.
- *Where.* The general statement with the non-example at vl04:65 (two sentences). The use, "Methode" for x̂, in vl07 (entry 7.7). The example diag(1, 2, 3, ...) is the discrete twin of the multiplication operator x̂; that is why the board put this block in front of x̂.
- *Needs.* 2022 wording: v05 [10:51] ("Was heißt „ein Operator ist bekannt“? ... sobald man seine Matrixelemente kennt ... unendlich-dimensional braucht man eine Methode, die Zahlen zu spezifizieren"), and v12 [31:35] (p̂ can only be applied through ⟨x|; "gilt für alle x, also als Operatorgleichung"). The matrix entry under the 1 in (1) is an open reading (overview 10), irrelevant.
- *Weight.* Idea (operator = algorithm for matrix elements; the hinge to the continuum).

### Lecture 5 (`vl05.tex`)

**5.1 tr(AB) = tr(BA) with a row and a column** (VL08/6)
- *What.* A = (a₁ ... aₙ), B = column (b₁, ..., bₙ): tr(AB) = Σ a_j b_j (a number), tr(BA) = trace of the n×n matrix with entries b_j a_k; and "tr(|x⟩⟨y|) = tr(⟨y|x⟩) = ⟨y|x⟩".
- *Missing?* The rule for A: ℋ₁ → ℋ₂, B: ℋ₂ → ℋ₁ is at vl05:16-19 and tr(|Ψ⟩⟨Φ|) = ⟨Φ|Ψ⟩ at 22, in general form. The concrete case where one side is 1×1 and the other n×n is not shown.
- *Where.* vl05 after 19, one display: it is exactly the case ℋ₁ = ℂ the script then uses at 20-22. Makes "beliebiges Vertauschen ist nicht erlaubt" and "der Index an der Spur sagt, in welchem Raum" concrete.
- *Needs.* Nothing. 2022: v08 [78:16]/[80:03] (cyclicity is provable, not a postulate; AB ≠ BA but under the trace).
- *Weight.* Example.

**5.2 A generic vector is not an eigenvector** (VL06/2)
- *What.* Next to the boxed eigenvalue equation, in yellow: matrix times a column w marked "Beliebig!", "≠ λ w".
- *Missing?* Yes; vl05:29 has only the definition.
- *Where.* vl05:29, a clause after the definition. Negligible length.
- *Needs.* No 2022 wording found.
- *Weight.* Detail.

**5.3 The step from ⟨x|Â|y⟩ = δ_{xy} a_x to Â = Σ a_z |z⟩⟨z| and Â|y⟩ = a_y |y⟩** (VL06/3)
- *What.* "⟨x|Â|y⟩ = Σ_z a_z ⟨x|z⟩⟨z|y⟩ = a_x δ_{x,y}" with the Kronecker deltas labelled, and "(*) ⇒ Â|y⟩ = a_y|y⟩".
- *Missing?* The script states both forms as equivalent (vl05:31, "also Â = Σ a_x |x⟩⟨x|") and "jeder Basisvektor ist also ein Eigenvektor" (33); the two-line computation is not shown.
- *Where.* vl05:31-33, as a step. One display.
- *Needs.* Nothing.
- *Weight.* Detail.

**5.4 "gilt für alle normalen Operatoren"** (VL06/2)
- *What.* Under the definition of "diagonal in der Orthonormalbasis": "(gilt für alle Â⁺Â = ÂÂ⁺ ⇒ „normal“)".
- *Missing?* The script's spectral theorem (vl05:54-56) is stated for hermitian and unitary operators; vl04:57 says these are normal. The board's parenthesis claims (in some direction) a link between unitary diagonalisability and normality that the script does not state.
- *Where.* After the Merksatz at 56, one sentence, if TJO wants it.
- *Needs.* TJO and a source: the board does not say which direction is meant, and the statement goes beyond what the board and the 2022 record carry (2022 v06 [14:36] only says "nur für bestimmte Klassen").
- *Weight.* Detail (or idea, if the full statement is wanted).

**5.5 σ_x assembled from its eigenprojectors, with matrices** (VL06/3)
- *What.* "Â = [[0,1],[1,0]]", |x₀⟩ = (|0⟩ + |1⟩)/√2, a₀ = 1; |x₁⟩ = (|0⟩ − |1⟩)/√2, a₁ = −1; "Â =(Ü) 1·|x₀⟩⟨x₀| + (−1)|x₁⟩⟨x₁| = ½[[1,1],[1,1]] − ½[[1,−1],[−1,1]]".
- *Missing?* The decomposition σ_x = |φ₀⟩⟨φ₀| − |φ₁⟩⟨φ₁| is stated at vl05:91 ("wegen ..."); the matrices are not written, and the example at 59-68 builds Û (Hadamard) rather than the spectral decomposition.
- *Where.* In the example 59-68, one display after the eigenvectors: "Umgekehrt setzt sich σ_x aus seinen Eigenprojektoren zusammen", the spectral decomposition of 44 made concrete. Or as an exercise (the board's Ü).
- *Needs.* Nothing (the eigenvector names x₀, x₁ against φ₀, φ₁ are cosmetic).
- *Weight.* Example.

### Lecture 6 (`vl06.tex`)

**6.1 More examples for P1** (VL03/4, VL07/1)
- *What.* VL03/4: "1. Qubit: ℋ = ℂ²; 2. Polarisation von Photonen: ℋ = ℂ²; (3. Wasserstoffatom: erste zwei Niveaus mit ℋ = ℂ²)". VL07/1: "Qubit ℂ², Qudit ℂ^d; (iii) Spin-½ Teilchen: ℋ = ℂ²; (iv) Spin d/2-Teilchen: ℋ = ℂ^d; (v) Ein Teilchen im 1D Raum: ℋ = L²(ℝ)".
- *Missing?* vl06:22 has qubit, qudit, L²(ℝ³). Photon polarisation, the two-level truncation of hydrogen and spin-½ are missing.
- *Where.* vl06:22, extend the list by one clause. Slight lengthening.
- *Needs.* (i) "Spin d/2 ↔ ℂ^d": flagged by the overview (slips 5) for checking against a source; do not adopt until checked (the script's spin lecture vl17 is the place to check against; I did not find a stated dimension formula there in a quick search). (ii) "erste zwei Niveaus" is an approximation; needs TJO's wording to say so (the board's parentheses suggest he flagged it). 2022: v03 [09:40] (ℂ² for qubit and electron spin); no wording for polarisation.
- *Weight.* Example.

**6.2 P3 and P4 as the pair "ja" / "nein"** (VL06/1, VL05/7, VL07/7)
- *What.* VL06/1: "P3 Detektoren: F (positiv) = „ja“; 𝕀 − F (positiv) = „nein“ (F ≥ 0) (𝕀 − F ≥ 0)"; "P4 Born'sche Regeln: p_ja = tr(ρ·F); P_nein = tr(ρ·(𝕀 − F))". VL05/7: "F̂ positiv & 𝕀 − F̂ positiv". VL07/7: "P[„Nicht |0⟩“] = 1 − tr(ρF̂) = 1 − p". VL07/1: flow chart Prep → Dyn. → Mess. → "P[„ja“] = ? P[„nein“] = ?".
- *Missing?* vl06:52 explains that P3 means two conditions, but nowhere does the script say that 𝕀 − F̂ is the detector for "nein" or write P[nein] = tr(ρ(𝕀 − F̂)) = 1 − tr(ρF̂).
- *Where.* vl06 after 52 (or after P4 at 62): one sentence. It gives the second condition its reason: 𝕀 − F̂ is the "nein" detector and must itself be a detector. It closes the thread begun in 1.5.
- *Needs.* The board pairs the two answers; the reasoning "𝕀 − F̂ ≥ 0 so that P[nein] ≥ 0 for every ρ" is implied, not written; TJO's wording. The board's lower-case p_ja against P_nein is an open reading (overview 5), irrelevant. No 2022 wording found for the pair (v07 [57:08] stresses that 𝕀 − F̂ ≥ 0 must be checked separately, which the script has).
- *Weight.* Example (gives a reason for half of P3).

**6.3 Two qubit preparations that one detector cannot tell apart** (VL07/6, VL07/7)
- *What.* Preparations (i) ρ = diag(p, 1−p), (ii) ρ = ½[[1,1],[1,1]] = |ψ⟩⟨ψ| with |ψ⟩ = (1,1)/√2. Detector "Qubit befindet sich in Zustand |0⟩", F̂ = |0⟩⟨0|: (i) gives p, (ii) gives ½. "Setzen wir p = ½: kein Unterschied zw. diag(½,½) & ½[[1,1],[1,1]]. Wenn wir nur F̂ Detektoren besitzen ⟹ Effektiv gleich." "Ĝ = |+⟩⟨+| = ½[[1,1],[1,1]] ← Detektor 2", q = tr(ρĜ): (i) ½, (ii) 1. (I checked the four traces.)
- *Missing?* Yes. The Z-measurement example (vl06:69-75) computes tr(ρF̂) = p for the general qubit state and says the diagonal entries are probabilities "für die Messung in der Basis, in der man die Matrix hinschreibt" (74); the figure text says "der Detektor liest nur die waagerechte Koordinate ab" (118). Neither says that two different states give identical statistics under that detector, nor shows a second detector that separates them.
- *Where.* A `beispiel` right after 75, before the POVM paragraph at 77. It costs one block and makes the figure's sentence at 118 concrete. The demo `c02.demo.distinguish` (91) is the game version of the same question; its caption could point back to this example.
- *Needs.* Notation: |+⟩ is not defined on the board; the script's name is |e₊⟩ (vl03:17). TJO's wording for "Effektiv gleich" (operationally equivalent relative to the detectors one has). No 2022 wording found.
- *Weight.* Idea (a state is known only through the detectors one has; why off-diagonal entries matter). The strongest single item of session 7.

**6.4 The time evolution as an equation for Û_t, with Û₀ = 𝕀 ("P5'")** (VL06/2, VL06/4)
- *What.* VL06/2: "P5' Schrödinger. Hamiltonoperator: ⟺ Jedem System, Ĥ⁺ = Ĥ; Dynamik: dU_t/dt = −iħ Ĥ U_t (?) ⟹ Setze U₀ = 𝕀 → U_t (Schrödinger gl.)". VL06/4: "Angenommen: Ĥ = Σ h_x |x⟩⟨x| (Hamiltonoperator ⇒ hermitesch) ⇒ Normal"; "iħ dU_t/dt =! Ĥ U_t"; "Lösung: U_t = Σ e^{−ith_x/ħ} |x⟩⟨x|"; check "LHS" and "RHS" with "Ü".
- *Missing?* Yes as an operator equation. The script defines Û_t by the functional calculus (vl05:80-84), states P5 (vl06:98-103), and derives the equation for the vector |Ψ(t)⟩ in vl08:9-21 via the power series.
- *Where.* Three options. (a) vl05 after 84, as the check that the functional-calculus Û_t satisfies iħ dÛ_t/dt = ĤÛ_t, Û₀ = 𝕀 (in finite dimension the derivative of the diagonal form is termwise, which is simpler than the series argument). (b) vl06 after 104, as a remark "P5'". (c) vl08:13-21, as the operator form before the vector form. I prefer (a) plus a forward pointer in (c): the computation belongs to the functional calculus, and vl08 says "Fundamental bleibt bei uns P5", which a label "P5'" could blur.
- *Needs.* The board's slips: VL06/2 writes −iħ where −i/ħ is needed (overview, slips 2), VL06/4 omits iħ on the LHS (slips 3); the corrected form is VL06/4's iħ dU_t/dt = ĤU_t. Wording for whether "P5'" is a postulate or a consequence: TJO. 2022: v06 [88:44] ("das ist eigentlich schon die Schrödingergleichung"; he prefers U_t to the differential equation), v09 [41:04] (U_t rather than Ĥ as fundamental), v09 [44:30]-[46:57] (derivation via the power series).
- *Weight.* Example (a step that makes the bridge vl05 → vl08 explicit).

### Lecture 7 (`vl07.tex`)

**7.1 Why the Hilbert space is L² and not the set of densities** (VL07/2, VL07/3, VL07/4)
- *What.* VL07/2: "P1: Unterschied zw. 𝒫 = {p: ℝ → ℝ⁺ | ∫p = 1} und L²(ℝ) = {f: ℝ → ℂ | ∫|f|² < ∞} → Zustände der QM, 1D Teilchen", with |f(x)|² ⇒ "∼ p(x)". VL07/3: "𝒫 ist kein Vektorraum!", r = αp + βq, "α, β > 0 (✓)", "α > 0, β < 0 (!)"; "L²(ℝ) ≡ „minimal“ oder „kleinste“ Vektorraum aufgebaut von 𝒫"; "Mehrere Möglichkeiten: f(x) = √p(x), g(x) = √p(x) e^{iθ(x)}, θ(x) ∈ [0, 2π)", ∫|f|² = ∫|√p|² = 1. VL07/4: Re f / Im f axes, the curve g winding round the bell, "→ Web Kurs".
- *Missing?* Yes. vl07:16 states ℋ = L²(ℝ); 42 says "Die Wellenfunktion ist damit bislang nur Notation"; the intuition box 66 warns against reading Ψ as a density; the phase is shown only in the demo `c03.demo.komplex` (37) and the vl02 webonly (72). Nowhere does the script say why the states are not simply densities.
- *Where.* vl07:42 ("P1 und P2"), before "Erlaubt sind nur normierte Wellenfunktionen": a short paragraph (densities are not a vector space; many amplitudes give one density). The demo `c03.demo.komplex` at 37 already shows the phase and could move down to it. Adds a paragraph to a section that is otherwise a checklist.
- *Needs.* TJO's wording for "kleinste Vektorraum aufgebaut von 𝒫": as written it is not a statement about the linear span of 𝒫 (the span of 𝒫 contains real functions only, under real coefficients), but about amplitudes whose squared modulus is a density; the precise sentence must come from him. The "→ Web Kurs" note suggests he wanted the picture on the web. No 2022 wording found.
- *Weight.* Idea (why amplitudes).

**7.2 Counterexamples to square integrability, as an exercise** (VL07/5)
- *What.* "u(x) = 1 ∀x, u ∉ L²(ℝ)"; "f(x) = 1/x^s (x > 1), 0 sonst; (?) s < ½; Ü welche s?".
- *Missing?* Partly. The constant function and (1+|x|)^{-s} are in the vl02 webonly (82) and in the demo caption at vl07:44, which already states the answer ("Für s > ½ bleibt das Integral beschränkt").
- *Where.* `übung` after 44. But since the caption gives the answer for the sister function, the exercise would duplicate it; either keep the exercise and soften the caption, or drop.
- *Needs.* The board's "s < ½" is a suspected slip or a deliberate open question (overview, slips 4). 2022: v03 [42:15] (the non-example f = 1).
- *Weight.* Detail.

**7.3 dim L²(ℝ) = ∞, shown with indicator functions** (VL08/2, VL08/3)
- *What.* "ℋ = L²(ℝ); dim(ℋ) = ∞"; "∃ unendlich viele Orthonormale Vektoren (≡ Funktionen)": f_j(x) = 1 for j−1 < x < j, 0 otherwise, sketch of unit boxes; "Ü f_j quadrat integrierbar ...? → f_j ∈ ℋ"; "⟨f_j|f_k⟩ = ∫ f_j* f_k dx =(Ü) δ_jk, j,k ∈ ℤ"; VL08/3: "{|f_j⟩} ist unvollständig!".
- *Missing?* Yes. vl07:16 asserts "Für ein Teilchen auf der Geraden ist er es nicht mehr".
- *Where.* vl07:16, one sentence and the definition of f_j; the two Ü as an exercise. The remark "unvollständig" ties to the basis notion of vl03:100-104 (and its warning about the two meanings of "vollständig").
- *Needs.* The board asserts "unvollständig" without reason; a one-line reason (a function with zero integral over each unit interval is orthogonal to all f_j) is a derivation to be checked, or leave it as an exercise. No 2022 wording found.
- *Weight.* Example (gives a reason for a bare claim).

**7.4 |x⟩ motivated by the position density before it is defined** (VL08/3, VL09/1)
- *What.* VL08/3: "Wie beschreiben wir Elementen von ℋ? x ∈ ℝ → f(x) ∈ ℂ"; "„Nicht-Basis“: ∀x ∈ ℝ: |x⟩ steht für „das Teilchen befindet sich an der Stelle x“"; "p(y) =! 0 ∀y ≠ x, p(x) =?! ?"; "∫p(z) dz = 1 = ∫δ(x−z) dz" ("Dirac Delta"); "|x⟩ wird betrachtet als Element von ℋ. (ist aber nicht!)"; "⟨x|y⟩ = δ(x−y)". VL09/1: "Formal: „|x⟩“ wird eingeführt ⇓ „Positions eigenketvektoren“ = „ein Teilchen befindet sich an der Stelle x“"; "Definition: (0) |x⟩ ∉ L²(ℝ) (ℋ); (1) ⟨x|y⟩ ≡ δ(x−y) (Dirac); (2) |x⟩ liefert eine Vollständige „Basis“: |ψ⟩ = ∫ψ_x |x⟩ dx", ψ_x ↔ ψ(x) = Wellenfunktion ⇒ |ψ(x)|² ⇒ p(x).
- *Missing?* The physical motivation is. vl07:20-27 introduces ⟨x| via Dirac's improper bra ⟨x|Ψ⟩ = Ψ(x) and continues "als wären sie eine Orthonormalbasis"; the meaning "particle at x" comes only at 99, negatively (cannot be prepared).
- *Where.* vl07:20, before the formal introduction, two or three sentences; the board's three-point definition (0)-(2) is what 24-32 already says in prose, so no new display is needed. See also O7.
- *Needs.* The step from "the density of a particle at x is δ(x − ·)" to "⟨x|y⟩ = δ(x − y)" mixes a density (|ψ|²) and an amplitude; the board does not justify it, and the wording must be TJO's so that it does not suggest |x⟩'s density is δ in the sense of |⟨y|x⟩|² (which would be δ²). 2022 wording: v05 [73:19] ("|x⟩ ist der Zustand eines Teilchens, das sich mit Sicherheit an der Stelle x befindet", with the immediate caveat that a position can never be fixed with 100 % precision); v12 [10:23] ("im strengen Sinn ist das gar keine Basis ... solange wir vorsichtig sind").
- *Weight.* Example (operational motivation).

**7.5 The detector for the whole line is 𝕀** (VL08/7)
- *What.* "P[x ∈ ℝ] = tr(ρ F̂_[−∞,∞]) =! ∫|ψ(x)|² dx = 1"; "= 1 ∀ρ" (circled); "⇒ F̂_[−∞,∞] = 𝕀"; "ℋ ∋ |ψ⟩ stellt einen reinen Zst. dar nur dann wenn ∫|ψ(x)|² dx = 1"; boxed p(x) = |ψ(x)|².
- *Missing?* Mostly present: 𝕀 = ∫|x⟩⟨x|dx (30), normalisation as the limit a → −∞, b → ∞ (59), only normalised vectors are pure states (vl06:29, vl07:42). The sentence "the detector that watches the whole line is the identity; it always answers yes" is not there.
- *Where.* vl07:59, one clause. It is also the first step of the grid argument (Σ_j F̂_j = 𝕀) in section 2.0.
- *Needs.* The board's interval brackets vary (overview, slips 12); irrelevant. 2022: v08 [19:00] (F(X) = 𝕀, "denn irgendein Ergebnis findet immer statt").
- *Weight.* Detail.

**7.6 x̂ as the limit of an array of detectors; x̂, p̂ "Hilfsoperatoren"** (VL09/3, VL09/6, VL09/7, VL10/1, VL10/2)
- Decided by TJO; worked out in section 2.0.
- *Weight.* Idea. The weightiest addition of the eight sessions.

**7.7 The action of x̂ derived, by the "Methode"** (VL09/5)
- *What.* "x̂ =? ? Methode. ∀|ψ⟩ ∈ ℋ, ∀y ∈ ℝ: ? = ⟨y|x̂|ψ⟩"; "Sobald wir ein Rezept für ⟨y|x̂|ψ⟩ haben können wir x̂ beliebig anwenden"; boxed "⟨y|x̂|ψ⟩ ≡ ∫ x δ(x−y) ψ(x) dx = y ψ(y)", from x̂ = ∫x|x⟩⟨x|dx with ⟨y|x⟩ = δ(x−y), ⟨x|ψ⟩ = ψ(x).
- *Missing?* The result is eq:xwirkung (vl07:95, referenced from vl09); the two-line derivation and the reason why the result suffices (the recipe of 4.6) are not.
- *Where.* vl07:93-95, inside the rewritten section 2.0; the derivation is one display before eq:xwirkung. Keep the label.
- *Needs.* The "≡" on a derived line (see 3.6). 2022: v09 [19:38] (the action computed on the ket, x Ψ(x)).
- *Weight.* Example.

**7.8 x̂|y⟩ = y|y⟩ next to p̂|Ψ_k⟩ = k|Ψ_k⟩** (VL10/3)
- *What.* "Vgl. Teilchen an der Stelle x → |x⟩ ∉ ℋ, ⟨x|y⟩ = δ(x−y)"; "⟨x|x̂|y⟩ = y δ(x−y) ⇒ x̂|y⟩ = y|y⟩" (boxed), "x̂ ⇒ Multiplikationsoperator"; on the same board p̂|Ψ_k⟩ = k|Ψ_k⟩.
- *Missing?* vl07:99 has the converse: an eigenvector of x̂ "hätte als Wellenfunktion eine Deltafunktion, wäre also ein Element der Positionsbasis".
- *Where.* vl07:99, the equation before "Ein Eigenvektor ...". In vl08 at the momentum eigen-equation (102), a back-reference "wie x̂|y⟩ = y|y⟩".
- *Needs.* Nothing. 2022: v09 [22:00] and [24:17].
- *Weight.* Detail (the x/p parallel).

**7.9 The momentum detector posed as a question** (VL09/2)
- *What.* "Impulsdetektoren? Ĝ_{k_a ≤ k ≤ k_b} = ? ... ? „Impuls liegt zwischen k_a & k_b“ ⟺ „F̂₁ − F̂₂“, „Differenz von zwei Ortsdetektoren“"; what is written under this line is hidden by a chair.
- *Missing?* The script answers in vl08:152-158 (F̂^(p)_[c,d] = ∫|Ψ_p⟩⟨Ψ_p| dp), after the moments; the question is not posed in vl07, and "Differenz von zwei Ortsdetektoren" appears nowhere.
- *Where.* Part of section 2.0 (momentum).
- *Needs.* TJO: what "Differenz von zwei Ortsdetektoren" means (overview, open readings 9; the quotation marks around F̂₁ − F̂₂ are on the board). Not answered on the photographed boards of session 10.
- *Weight.* Idea, if TJO's answer is an operational definition of momentum detectors (see 2.0).

**7.10 The postulate checklist and "Kochbuch"** (VL08/1, VL09/1, VL10/1)
- *What.* VL08/1: "P0 ✓, P1: ℋ, P2: ρ, P3: F̂, (P4) ✓, P5: Ĥ (⇔ Û_t), (P6): Mehrteilchensystem"; "Quantisierung = Vermutung! ⇒ Kochbuch". VL09/1: "Ein Teilchen in 1D: P0 ✓, P1: ℋ = L²(ℝ), P2 ρ ≥ 0, tr ρ = 1, P3 0 ≤ F ≤ 𝕀, P4, P5 Ĥ = ?". VL10/1: P1 to P4 again for the particle.
- *Missing?* In prose: vl07:13 ("Liste"), 40 ("Wie immer gehen wir pflichtgemäß die Postulate durch"), 115 ("Jede Quantisierung bleibt eine Vermutung"). The row itself, "Kochbuch" and "(P6)" are not.
- *Where.* vl07:40, optionally as a one-line row of the postulates with what each is for the particle. Small.
- *Needs.* "(P6)" as in 1.8. 2022: v08 [56:44]/[58:54] ("Jedes Mal müssen wir durch diese Postulate gehen, das ist unsere Pflicht").
- *Weight.* Detail.

### Lecture 8 (`vl08.tex`)

**8.1 The momentum basis first in ℂ²** (VL10/2)
- *What.* In a frame: "ℋ = ℂ²; Basis 1: |0⟩, |1⟩" („Positionsbasis für ℂ²“); "|0̄⟩ = (1,1)/√2, |1̄⟩ = (1,−1)/√2" („Impulsbasis“); "|ψ⟩ = ψ(0)|0⟩ + ψ(1)|1⟩ =! ψ̃(0)|0̄⟩ + ψ̃(1)|1̄⟩ ⇒(Ü) ψ̃(0) = (ψ(0) + ψ(1))/√2, ψ̃(1) = (ψ(0) − ψ(1))/√2", arrows "Wellenfunktion" to ψ(0), ψ(1) and "Fourier transformation von ψ" to ψ̃(0), ψ̃(1).
- *Missing?* The vectors are |e±⟩ (vl03:17) and the coefficients (α ± β)/√2 are at vl03:106; the intuition box vl08:106-108 says "derselbe Vektor, zwei völlig verschiedene Zahlenlisten". What is missing is naming them a "momentum basis" and the coefficients a Fourier transform, i.e. the finite model of what vl08 does next.
- *Where.* Into the intuition box at vl08:106-108, or as a short example before 96 (which, after reorder O8, would open the momentum section).
- *Needs.* TJO: in what sense |0̄⟩, |1̄⟩ is a momentum basis of ℂ² (there is no momentum operator on ℂ² in the script). The coefficient formula is a computation (the 2×2 matrix is the Hadamard matrix of vl05:66). No 2022 wording found for the ℂ² model; v12 [07:29] (second basis, second representation of the same vector) and v10 [51:02] (two bases drawn in two colours) say the general point aloud.
- *Weight.* Idea (finite model of the Fourier transform as change of basis).

**8.2 Ψ_k(x) derived from the definition of |Ψ_k⟩** (VL10/3, VL10/4)
- *What.* "Definition: Ein Teilchen mit Impuls genau k: |Ψ_k⟩ = „Ein Teilchen mit genau Impuls k“; ⟨Ψ_k|Ψ_ℓ⟩ = δ(k−ℓ) (Dirac)"; "⟨Ψ_k| p̂|ψ⟩ = k ψ̃(k) (*)", boxed "p̂|Ψ_k⟩ = k|Ψ_k⟩"; "Ziel: |Ψ_k⟩ = ∫ · |x⟩ dx"; complex conjugate, insert ⟨x|, partial integration (a branch that the board leaves at "=! k ψ̃(k)"); then "⟨x|p̂|Ψ_k⟩ = ⟨x|k|Ψ_k⟩ = k Ψ_k(x)", boxed "−iħ dΨ_k(x)/dk = k Ψ_k(x)" and "Ψ_k(x) =! e^{ixk/ħ}/√(2πħ)".
- *Missing?* The script goes the other way (vl08:96-104): apply p̂ to the plane wave, find the eigenvalue ħk, then give the plane wave a ket and fix the prefactor by the δ-normalisation.
- *Where.* vl08:96-104, replacing the order: properties first (δ-orthonormal, eigenket of p̂), then the differential equation ⟨x|p̂|Ψ⟩ = −iħ d/dx ⟨x|Ψ⟩ = p ⟨x|Ψ⟩, solution, prefactor from eq:deltafourier (the script's 104 already does the prefactor). Same length as now. See O8.
- *Needs.* The slip dk for dx in the box (overview, slips 10). The partial-integration branch: what it was for is not clear from the board; TJO. The letter: the board's k is a momentum; in the script k is the wave number and p = ħk (see 3.6). The definition "Ein Teilchen mit genau Impuls k" sits next to the script's "Die ebene Welle ist ein Lösung der Gleichung, aber kein Zustand" (71): needs the same caveat as |x⟩ (idealised, not in ℋ). 2022: v12 [13:53] (the kets defined by their position representation, "eine Definition eines mathematischen Objekts"), [31:35] ("Warum heißt das Impuls?", and why p̂ cannot be applied directly).
- *Weight.* Example (route), idea in combination with O8.

**8.3 The free particle solved on the level of kets** (VL10/5, VL10/6)
- *What.* "(i) |ψ⟩ = ∫ψ̃(k)|Ψ_k⟩ dk, (ii) |ψ⟩ = ∫ψ(x)|x⟩ dx" ("Vollständige Beschreibung" for both); "ψ̃(k) = (2πħ)^{-1/2} ∫ψ(x) e^{−ikx/ħ} dx" („Fourier Transf.“, with "Ü" from ⟨Ψ_k|ψ⟩); "P5: U_t = e^{−itĤ/ħ}, Ĥ = p̂²/2m, Freies Teilchen"; "|ψ_t⟩ = U_t|ψ_{t=0}⟩"; VL10/6: "Û_t|Ψ_k⟩ = e^{−itĤ/ħ}|Ψ_k⟩ = e^{−(it/ħ) p̂²/2m}|Ψ_k⟩ = e^{−(it/ħ) k²/2m}|Ψ_k⟩", "|ψ_t⟩ = ∫ψ̃(k) e^{−(it/ħ) k²/2m} |Ψ_k⟩ dk".
- *Missing?* The result is in the script (eq:freieloesung, eq:impulszeit at 118-121, the three-step Merksatz 67-69), reached through the PDE and the plane-wave ansatz (50-66). The operator route (Û_t is a phase on each eigenket of Ĥ) is not used, although vl05's closing Merksatz (95) announces it: "„Die Dynamik lösen“ heißt deshalb: den Hamiltonoperator diagonalisieren."
- *Where.* See O8: as the main route of "Lösung für das freie Teilchen", with the PDE solution as the check in the position representation.
- *Needs.* The lower limit "∞" without minus (overview, slips 11). The k/p letter (3.6). 2022 wording: v12 [60:01] ("Ich finde diese Erklärung ein bisschen besser als das, was ich im Skript geschrieben habe, weil sie systematisch ist"), [60:47] (operator in the exponent becomes a number on an eigenvector), [61:02], [66:03] (warning: only on eigenvectors).
- *Weight.* Idea (it ties vl05's Merksatz to vl08).

### Dropped as already in the script (in other words)

| Board | Script | Why dropped |
|---|---|---|
| Closure rules (1), (2) with entries (VL03/2) | vl02:14 | Entrywise rules stated in one sentence |
| Sketch "Hilbertraum ⊂ komplexe Vektorräume" (VL03/2), scheme ℂⁿ × ℂⁿ → ℂ (VL03/5) | vl02:14 ("Zusatzstruktur ... erst mit ihnen wird aus ℂⁿ ein Hilbertraum"), 32 | Same content in words |
| w = (1, 2)ᵀ, w⁺ = (1 2) (VL03/2-3) | vl02:22, w = (1, −1)ᵀ | Same role, other numbers |
| Orthonormal basis (i)-(iii) (VL06/3) | vl03:84-112 | Present (the board's ‖x‖ = ⟨x|x⟩ without root is a slip; the script is right) |
| Matrix rules (i)-(iv), M⁺ = (Mᵀ)* written out (VL05/2) | vl04:17, 31 | Present in words |
| "Operatoren ≡ Matrizen (dim ℋ < ∞)" (VL05/1) | vl04:17 | Present |
| Trace as the sum of diagonal entries, with picture (VL05/4) | vl05:9 ("Aus der Matrizenrechnung kennen Sie die Summe der Diagonaleinträge") | Present |
| [Â]_jk = row × matrix × column with e_j (VL05/5) | vl04:62, vl05:64 | Present |
| "Hadamard Gatter" (VL05/6) | vl05:68 "Hadamard-Matrix" | Naming only (3.6) |
| Pure states "Idealisiert! Ohne Rauschen, Ohne Umgebung" (VL07/5) | vl06:27 | Script says it at more length |
| tr(|ψ⟩(⟨ψ|F̂)) = tr((⟨ψ|F̂)|ψ⟩) = ⟨ψ|F̂|ψ⟩ (VL08/6) | vl06:65 | Same chain |
| L²(ℝ³) with triple integral, L²(ℝ^d) (VL07/5, VL08/1) | vl06:22, vl08:164-175 | Present |
| Σ f_x |x⟩ crossed out → ∫f(x)|x⟩dx; ⟨f|g⟩ computed (VL08/4) | vl07:30-34 | Same computation in one line |
| P4 for the position detector with ψ*(x), ψ(x) labels (VL08/6, VL10/1) | vl07:52-58 | Same result; the script's three-integral form is longer but equivalent |
| "Vollständige Beschreibung" for both representations (VL10/5) | vl08:117 ("dieselbe Information") | Present |
| Postulates as "Entwurf 1" (VL05/7) | vl06 | Content present; the route difference is O6 |

---

## 2. Order of exposition

### 2.0 Decided: x̂ and p̂ are not presented as directly measured (lecture 7, with lectures 4, 6, 8)

TJO's decision of 2026-11-27: x̂ and p̂ are not directly observable; they stand for the expected value of arrays of detectors; the leading example is the detector array at a collider (LHC at CERN), the secondary connection is quantum optics (heterodyne and homodyne detection).

**What the script says now.**
- vl06:77-85. A measurement with outcomes x is a family of detectors F̂_x ≥ 0, Σ F̂_x = 𝕀 (POVM); for real outcomes the mean is Σ x tr(ρF̂_x) = tr(ρÂ) with Â = Σ x F̂_x (eq:observableA); "Man liest deshalb häufig als Definition, dass die Observablen genau die hermiteschen Operatoren sind. Das ist der projektorwertige Spezialfall; der Detektor mit F̂ = q|0⟩⟨0| ist darin nicht enthalten." This is the board's argument in finite form, detector first.
- vl07:89-93. "Informell darf man sich |x⟩⟨x| dx als das Ereignis vorstellen, dass das Teilchen in einem Streifen der Breite dx bei x gefunden wird. Die Ortsmessung hat reelle Ergebnisse, und nach Gl. (eq:observableA) gehört zu ihr der hermitesche Operator x̂ = ∫x|x⟩⟨x|dx ... Er ist das erste Moment der Ortsmessung". The step from the finite eq:observableA to the continuum is asserted ("informell"), not made.
- vl07:95-97. eq:xwirkung, ⟨x̂⟩ = ∫x p(x) dx; "Hinter dem Symbol ⟨x̂⟩ steckt ein ganzes Verfahren: präparieren, messen, notieren, viele Male, bis der Mittelwert steht."
- vl07:101-109. "Der Impulsoperator des Teilchens ist p̂ = −iħ d/dx ... die ehrliche Antwort ist, dass die Natur es so gewollt hat ... Nachprüfen können wir, dass die Wahl zulässig ist: p̂ ist hermitesch." Postulated; no detector.
- vl08:96-162. Momentum: apply p̂ to the plane wave (96-104), "sie beschreibt ein Teilchen mit dem scharfen Impuls ħk" (100), momentum wave function (110-117), moments of p̂ from the position and from the momentum wave function (134-151), and only then "Dahinter steht wie in Vorlesung 7 ein Detektor" with F̂^(p)_[c,d] = ∫|Ψ_p⟩⟨Ψ_p| dp (152-158). Order: operator → eigenkets → density → detector.
- vl09:12-24 (rewritten by the other agent, committed as 4455d75 while I worked). Already has the array reading, the camera, the LHC and the word: "Eine Ortsmessung ist dabei ein Gitter von Ja/Nein-Detektoren F̂_S ... im Grunde eine Kamera ... So arbeiten auch die Detektoren an einem Teilchenbeschleuniger wie dem LHC am CERN. Nach dem Zusammenstoß fliegen die Teilchen durch eine Schale aus Detektoren, von denen jeder „Treffer“ oder „kein Treffer“ meldet ..."; "Der Operator x̂_j selbst wird nie direkt gemessen ... In diesem Sinn ist x̂_j ein Hilfsoperator: Er steht für den Erwartungswert eines Gitters von Detektoren." (12, 22); "Die Impulsmessung läuft genau so ... Auch p̂_j wird nicht direkt gemessen" (24).

**What the board does instead.**
- VL09/3: "Impulsoperator p̂ (≠ Detektoren) & Ortsoperator x̂ → Hilfsoperatoren. Definition: x̂: ℋ → ℋ; p̂: ℋ → ℋ („Matrizen“)"; x̂ = ∫x|x⟩⟨x|dx with the three factors circled.
- VL09/6-7, under "Erwartungswerte: Erwartete position eines Teilchens? ε = Präzision": sketch of an axis cut into cells of width ε, "F̂_j = ∫_{jε}^{(j+1)ε} |x⟩⟨x| dx → Eine Sammlung von Detektoren"; "⟨x⟩ = Σ_j p_j·(jε)"; "Messung → F̂_j → tr(ρF̂_j) = p_j" („Wahrscheinlichkeit, dass Teilch. a. d. Stelle zw. jε, (j+1)ε“); "⟨x⟩ = Σ_j tr(ρF̂_j)(jε) = tr(ρ[Σ_j F̂_j (jε)]) = tr(ρ[Σ_j ∫_{jε}^{(j+1)ε} |x⟩⟨x| dx (jε)]) ≈ (Fehler 𝒪(ε)) tr(ρ[Σ_j ∫ x|x⟩⟨x| dx]) =(ε→0) tr(ρ ∫x|x⟩⟨x|dx) = tr(ρx̂) → Ortsoperatoren ⇒ Erwartungswerte".
- VL10/1: "Hilfsoperatoren (Nicht (direkt) Messbar!)", x̂ =! ∫x|x⟩⟨x|dx ↔ ⟨y|x̂|ψ⟩ ≡ yψ(y) | ⟨y|p̂|ψ⟩ ≡ −iħ dψ(y)/dy. VL10/2: "⟨x⟩ = tr(x̂ρ) = ⟨ψ|x̂|ψ⟩ = ∫x|ψ(x)|² dx ⇓ Info von Exp? ⇐ Sammlung von Detektoren."
- For momentum the board is not detector first. p̂ is defined by its matrix element with "!" (VL09/6: "p̂ =! iħ d/dx" with a sign slip, boxed ⟨y|p̂|ψ⟩ ≡ −iħ dψ(y)/dy). The momentum detector is posed (VL09/2: Ĝ = ? ... ?, „Differenz von zwei Ortsdetektoren“) and not answered on the photographed boards; session 10 defines |Ψ_k⟩ through p̂ (p̂|Ψ_k⟩ = k|Ψ_k⟩) and never writes a momentum detector.

**What the 2022 record says (wording source).**
- v11 [03:43]-[06:23]: classically one looks at the particle or shoots a test particle at it; quantum mechanically one must model measurements with operators, "Detektoren sind Operatoren"; the x-component is obtained "indirekt" as the first moment of a position measurement.
- v11 [10:17]: decompose space into many small cells, a yes/no measurement in each; then one knows in which cell the particle is, "effektiv eine Ortsmessung"; the first moment in the limit of infinitesimal cells gives x̂, ŷ, ẑ, "die effektive Ortsmessung".
- v11 [14:08] (Kommentar [14:32]): "im Grunde eine Kamera"; many pixels; one takes a photograph; one cell says yes.
- v11 [14:08] (Kommentar [15:17]): "Viele Autoren schreiben, man „führe eine Ortsmessung mit Hilfe dieser drei Operatoren durch“ ... man kann diese Operatoren selbst gar nicht direkt messen, das ist physikalisch nicht möglich. Die drei Operatoren stehen für das Verfahren". (The transcriber's summary flags this as the most important conceptual warning of the lecture.)
- v11 [16:13]-[19:40]: momentum detectors "völlig analog, nur mit anderen Detektoren", F̂_{S'} = ∫_{S'} |p⟩⟨p| d³p with the plane waves as fictive basis kets; "Die ersten Momente der Impulsmessung werden durch andere Operatoren beschrieben, nämlich p̂_j ... Das Verfahren selbst bleibt gleich: Man zerlegt den Impulsraum in infinitesimal kleine Volumenelemente ... und bildet den empirischen Mittelwert".
- v11 [23:33]: the same for position ("was eigentlich schon vorher hätte an der Tafel stehen sollen"); [24:50]: so far no difference in the predictions of classical and quantum physics.
- v11 [51:41], [58:06]: the cloud of points; "zwei unabhängige Experimente".
- v08 [36:41], Kommentar [38:14], [40:23]: the hermitian operator Â = Σ x F_x is introduced "um mit der übrigen Literatur konsistent zu bleiben"; textbooks go the other way (hermitian operator → spectral theorem → projectors); "leider wird auch der hermitesche Operator selbst „Observable“ genannt"; the anecdote: asked which hermitian matrix they measure, experimentalists answered "Ich weiß nicht, was ich mache, ist eine Messung mit meinem Detektor"; P3 "passe besser zu realen Experimenten, besonders in der Quantenoptik". This is the strongest 2022 wording for TJO's decision and belongs at vl06:85.
- v09 [16:21], Kommentar [38:00]: x̂ as "erstes Moment"; ⟨x̂⟩ "steht für ein ganzes Verfahren" (already in vl07:93, 97).

**Collider example: every 2022 passage.**
- v11 Kommentar [56:24] (file line 396-401), timeline [56:21] "Analogie: Streuexperiment mit Detektorkugel": "In einem Collider stoßen Teilchen zusammen, streuen auseinander und fliegen durch ein Gitter von Detektoren, die „Treffer“ oder „kein Treffer“ melden. Nach vielen Durchläufen entsteht ein Bild. Realistisch ist es meist eine Kugelfläche von Detektoren, also effektiv ein zweidimensionales Bild, während an der Tafel drei Dimensionen gezeichnet werden. Anschließend wird der Impuls gemessen." The name of the facility was lost in the ASR (v11 "Unsichere Stellen", file line 486-490: "fast genau im juni war beim sam"; the transcriber infers a collider experiment). This passage exists only as a commentary bullet; the reconstructed course text at [51:41] has the cloud of points but not the collider.
- v11 [14:08]/[14:32]: the camera and pixels (not the collider, but the same picture).
- v16 [47:19] (file line 263-277, Kommentar 450-462): the LHC as a scattering experiment ("Physiker am CERN jeden Tag mit dem LHC ... präparieren Zustände von Protonen und Antiprotonen, schießen diese gegeneinander und beobachten die herausstreuenden Wellenpakete"). This is about preparation and scattering, not about the detector array; it is used in script vl13:14.
- No other passage in v01-v25 mentions a collider, CERN, LHC or a detector shell.
- Script vl01-vl08: the example does not occur (searched: Beschleuniger, Collider, CERN, LHC, Kamera, Pixel, Schale). It occurs in vl09:12 (rewrite) and vl13:14 (scattering).

**What the rewrite of vl07 "Ort, Impuls und Energie" consists of.**
1. *Lead.* The position measurement as an array of yes/no detectors, with the collider detector shell as the leading example (wording: v11 [56:24], [10:17], [14:08]; vl09:12 already has a German sentence of TJO's content). Caveat for the wording: vl07 is one-dimensional, the collider shell is a surface in three dimensions (v11 [56:24] says so); the one-dimensional grid of intervals is the model, the collider the picture.
2. *Grid.* Cells [jε, (j+1)ε], detectors F̂_j = F̂_[jε,(j+1)ε] (eq:ortsdetektor). They form a measurement in the sense of vl06:79: F̂_j ≥ 0 and Σ_j F̂_j = F̂_[−∞,∞] = 𝕀 (additivity vl07:50 and entry 7.5). Outcome recorded: jε. P4: p_j = tr(ρF̂_j).
3. *Mean.* ⟨x⟩_ε = Σ_j jε p_j = tr(ρ Σ_j jε F̂_j) by eq:observableA. Note for the derivation: eq:observableA is stated for a set X of outcomes without a finiteness condition at vl06:77-83, but vl06 assumes finite dimension (22); the countable sum over j needs a word (derivation to be checked).
4. *Error.* Inside each cell replace jε by x: Σ_j ∫_{jε}^{(j+1)ε} x|x⟩⟨x| dx = x̂. The board writes "Fehler 𝒪(ε)". In a pure state the difference of the two means is ∫(x − jε(x))|ψ(x)|² dx with 0 ≤ x − jε(x) < ε, so it lies in [0, ε) (my derivation, to be checked; it turns the board's 𝒪(ε) into an explicit bound with the precision ε of the detectors).
5. *Limit.* ε → 0 gives ⟨x̂⟩ = tr(ρx̂). Then the statement, in the board's words: x̂ is a "Hilfsoperator", "≠ Detektor", "nicht (direkt) messbar": it is not 0 ≤ F̂ ≤ 𝕀, it stands for the expected value of the array. vl09:22 has a German sentence that could move here verbatim.
6. *Action.* The "Methode" (entry 4.6/7.7): a rule for ⟨y|x̂|ψ⟩ for all y and ψ determines x̂; derive ⟨y|x̂|ψ⟩ = yψ(y) (keep eq:xwirkung, it is referenced from vl09). Then x̂|y⟩ = y|y⟩ (7.8) and the existing 99.
7. *Momentum.* p̂ cannot be obtained from detectors in vl07 because the momentum detectors need the momentum basis of vl08. Two honest options for TJO:
   (a) p̂ stays postulated in vl07 (as now and as on the board), but is called a Hilfsoperator at once, with the sentence that its meaning as the first moment of an array of momentum detectors comes in vl08; vl08 then moves the detector F̂^(p) (152-158) in front of the moments (134-151) and adds the grid sentence for momentum (wording v11 [19:40]); the identity "first moment of the momentum array = p̂" is the expectation-level computation that vl08:141-146 already does (⟨p̂⟩ = ∫p|Φ|² dp), read backwards.
   (b) Momentum detectors are taken as the primary object and p̂ is derived: ⟨x|∫p|Ψ_p⟩⟨Ψ_p| dp|Ψ⟩ = −iħ Ψ'(x). This needs |Ψ_p⟩ defined without p̂ (as plane waves, v12 [13:53] does exactly that: "Definition eines mathematischen Objekts") and an independent reason why ∫_c^d |Ψ_p⟩⟨Ψ_p| dp is the detector "momentum in [c,d]". That reason is not in the script, not on the board (VL09/2 asks it and the answer is hidden or missing: „Differenz von zwei Ortsdetektoren“) and not in the 2022 record (v11 [16:13] asserts it). Needs TJO; it is physics the sources at hand do not carry.
   The board itself does (a). I recommend (a) unless TJO's "Differenz von zwei Ortsdetektoren" is the independent reason for (b).
8. *What stays.* vl06:77-85 (with the last two sentences of 85 strengthened from v08 [36:41]-[40:23]); vl07:46 ("Wir beschreiben hier nur Ortsdetektoren"), 50, 52-63; vl07:89 first sentence (|x⟩⟨x| dx as the event of a strip: it becomes the cell of the grid); vl07:93 "Er ist das erste Moment der Ortsmessung"; vl07:97 "Hinter dem Symbol ⟨x̂⟩ steckt ein ganzes Verfahren ..."; vl07:99; vl08:152-160 (moved up).
9. *Cost.* Labels in the passage: eq:xwirkung (referenced by vl09), eq:phermitesch (unreferenced), eq:hfrei (vl08), eq:observableA (vl07 only). Figure fig_vl07_dichte and demo `c05.demo.detektor` (69-71) sit before the section and are untouched; the demo caption already has "Lassen Sie den Streifen bei c schrumpfen: Seine Wahrscheinlichkeit geht gegen null, ihr Verhältnis zur Breite gegen p(c)", which is the grid in miniature. vl09:12-24 would then repeat what vl07 says; vl09 is being rewritten by another agent and should be told (its paragraph can shrink to a back-reference, or keep the 3D collider version while vl07 has the 1D grid). English lec07, lec08, lec09 in parity.
10. *Against.* vl07 is compact (134 lines) and the grid argument adds a derivation; but it replaces the "informell" sentence at 89, so the net growth is about one paragraph and one display.

**Wording search: sentences in vl01-vl08 that say or imply that an operator or "an observable" is measured directly, or that use "observable = hermitian operator" as the primary notion.** (German line = English line.)

| File:line (de = en) | Sentence (de) | Reading | Proposal |
|---|---|---|---|
| vl01:102 | "Eine Messung (Observable, Zufallsvariable) ist eine Funktion f: X → ℝ." | Classical, correct; but it is where the word "Observable" enters, as a synonym of "measurement". The board does the same (VL02/5 "f = „Observable“"). | Keep; when the quantum "Observable" comes, say the word shifts. |
| vl04:49 | "Die hermiteschen Operatoren beschreiben die Observablen, ..." | Primary notion, stated first. | Rewrite (entry 4.4): classes tied to P2, P3/P4, P5 as on VL05/4; hermitian as the operators that collect expectation values (vl06:85). |
| vl05:80 | "Sei Ĥ = Σ E_x |φ_x⟩⟨φ_x| hermitesch, in Vorlesung 6 der Hamiltonoperator mit den Energien E_x" | Eigenvalues called energies; implies measured energies. Mild. | Keep or "Energieniveaus"; TJO. |
| vl06:85 | "Man liest deshalb häufig als Definition, dass die Observablen genau die hermiteschen Operatoren sind. Das ist der projektorwertige Spezialfall ..." | Already carries the framing. | Keep; strengthen with v08 [36:41]-[40:23] (wording there). |
| vl06:99-101 (P5) | "... die Messung mit einer Verzögerung von t Sekunden an, so erhält man den Erwartungswert ⟨Â⟩(t)" | Â as the expectation encoding of a measurement; consistent. P5 is in TJO's v0.2 wording by decision D-WORTLAUT (vl06 header comment). | Keep. |
| vl06:104 | "zeitabhängige Observablen Â_t = Û_t†ÂÛ_t" | Operators called observables. Mild. | "zeitabhängige Operatoren" or a pointer to 85; TJO. |
| vl06:120 | "Der häufigste Zugang ist, Standardobservablen auszuzeichnen ...: Ort, Impuls, Energie, Drehimpuls." | Implies the standard observables are these operators. | Rephrase toward standard detectors and their Hilfsoperatoren; TJO. |
| vl07:5, 13 | "welche Observablen zu einem gegebenen System gehören"; "eine Liste von Hilberträumen, Hamiltonoperatoren und Observablen" | Mild; "Observablen" as operators. | Optionally "Detektoren (Messungen)". |
| vl07:89 | "Die Ortsmessung hat reelle Ergebnisse, und nach Gl. (eq:observableA) gehört zu ihr der hermitesche Operator" | Continuum step asserted. | Replace by the grid (2.0). |
| vl07:101 | "Der Impulsoperator des Teilchens ist p̂ = −iħ d/dx" | Operator given directly, no measurement behind it. | Add "Hilfsoperator" and the forward pointer (2.0, option a). |
| vl07:105 | "Nachprüfen können wir, dass die Wahl zulässig ist: p̂ ist hermitesch." | Admissibility = hermiticity, i.e. "observable = hermitian" as criterion. | Reword: hermitian so that its expectation values are real (and so that it is the first moment of a real-valued measurement); TJO. |
| vl07:115 | "Der Hamiltonoperator ist die klassische Energie, mit Hüten." | Operator = quantity; it is the quantisation rule, mild. | Keep (rule of thumb, already called so). |
| vl08:96 | "Wie gewinnt man aus der Wellenfunktion die Statistik von Impulsmessungen? Wenden wir den Impulsoperator auf eine ebene Welle an" | Operator first route to momentum statistics. | Reorder (2.0 option a; O8). |
| vl08:100 | "Die ebene Welle ist ein „Eigenvektor“ von p̂ zum Eigenwert p = ħk; sie beschreibt ein Teilchen mit dem scharfen Impuls ħk." | Eigenvalue read as a sharp measured value. | Add "idealisiert", parallel to |x⟩ at vl07:99. |
| vl08:134 | "Die Momente der Impulsmessung lassen sich aus der Ortswellenfunktion berechnen" | Moments via p̂ before the detector is given. | Move the detector (152-158) before this. |
| vl08:195 | "Aus Funktionen der klassischen Variablen Ort und Impuls werden Operatoren auf den Wellenfunktionen." | Classical quantity ↦ operator; standard, mild. | Keep. |
| vl08:222 | "Hier hilft noch eine Forderung weiter: Eine Observable soll hermitesch sein, und das ist nur das symmetrische Mittel." | Primary notion. | Reword (e.g. real expectation values); TJO. |
| vl08:222 | "Die Differenz x̂p̂_x − p̂_xx̂ ist klassisch exakt null und quantenmechanisch gleich iħ𝕀 ... und dieser Unterschied ist beobachtbar." | Suggests the operator difference is observed. | Say what is observed (the statistics of the two separate experiments, vl09); TJO. |

**Heterodyne and homodyne detection.** Nothing about them in `transcripts/clean/` (searched: Homodyn, Heterodyn; "Quantenoptik" occurs only in v08 [25:47]/[38:14] about real detectors not being ideal and P3 fitting quantum optics, and v16 [39:42] about the oscillator). Places where a remark of TJO's would fit, wording to come from him or a source:
- vl06:85, after the hermitian-operator sentences, next to the v08 [38:14] remark that P3 fits real experiments "besonders in der Quantenoptik".
- vl07, rewritten section, after the collider example, as the secondary example of "an operator stands for an array of detectors".
- vl12 (harmonic oscillator, outside lectures 1-8), where v16 [39:42] connects the oscillator to quantum optics; flag only.

### 2.1 Other differences of order, lecture by lecture

**O1 Lecture 2: the Hilbert space named at the start** (VL03/1, VL03/5). The board opens session 3 with "Hilberträume = „Vektorräume über ℂ mit Skalarprodukt ⟨·|·⟩“" and the roadmap "ℂ → Vektorräume, Matrizen, Skalarprodukte"; the script names the goal at vl02:5 and defines the Hilbert space only at vl03:90-97. Proposal: one forward sentence at vl02:5 with the provisional definition. Cost: none (no labels). Against: vl02:14 already says "erst mit ihnen wird aus ℂⁿ ein Hilbertraum"; the gain is small.

**O2 Lecture 2/6: P1 at the first ℂ²** (VL03/4). On the board P0 and P1 with the qubit, photon polarisation and hydrogen examples come right after ℂⁿ and the inner product (session 3), before Dirac notation. Script: vl02:16 says ℂ² describes the pure states of a qubit, P1 comes at vl06:19. Proposal: a forward pointer at vl02:16 to P1. Cost: none. Against: the script keeps the postulates as one block, which is also how the board finally stated them (VL07).

**O3 Lecture 4: the adjoint** (VL05/2-3). Board: matrix rule first, inner-product property as "Beobachtung". Script: inner-product definition first, matrix rule as consequence (vl04:27-31), with the explicit remark that the matrix rule depends on the inner product. Proposal: keep the script's order (it is the one that survives in infinite dimension); add the board's check as an exercise (entry 4.3). Not a reorder.

**O4 Lecture 4: operators motivated by dynamics** (VL05/1, /2, /4). Board: "Operatoren = Dynamik", U_T as the first operator, heading "Dynamik = Operator (Nur Besondere Operatoren!)", then the classes each tied to a postulate, hermitian to none. Script: "Zustände, Messungen und Dynamik" (vl04:7), classes, roles with hermitian = observables first (49). Proposal: rewrite vl04:7 and 49 (entries 4.2, 4.4). Cost: vl04:7, 49 and lec04 same lines; no labels; vl04:57 if the isometry example (4.5) is added. Against: P2-P5 are not yet stated in vl04; needs forward references "Vorlesung 6".

**O5 Lecture 5 after the postulates?** On the board, eigenvalues, diagonalisation and the solution U_t = Σ e^{−ith_x/ħ}|x⟩⟨x| come in session 6, after the postulate overviews (VL05/7, VL06/1) and as the means to solve P5 ("Angenommen: Ĥ = Σ h_x |x⟩⟨x|"). The script has vl05 before vl06. A reorder of whole lectures is not worth it: vl06 uses vl05 at 29 (spectral decomposition of ρ, tr(|ψ⟩⟨ψ|) = ⟨ψ|ψ⟩), 63 (cyclicity), 85 (spectral theorem), 109 (Û_t for εσ_x); the references "Vorlesung~5" at vl06:29, 63, 109 would all break. What is cheap: move the message of vl05's final Merksatz (95, "Die Dynamik lösen heißt: den Hamiltonoperator diagonalisieren") to the opening of vl05 (6) as motivation. Cost: one sentence.

**O6 Lecture 6: P5 as unitary dynamics first, Hamiltonian second** (VL05/7, VL06/1, VL06/2). Board drafts: "P5 Dynamik: Unitär matrix Û_t: ρ_t ≡ U_tρU_t⁺" (VL05/7), "P5 Dynamik ⇒ „Unitär operator U_t ≡ „Zeitentwicklungsoperator“" (VL06/1), then "P5' ... Hamiltonoperator" with the differential equation (VL06/2). Script: P5 states Ĥ and Û_t = e^{−itĤ/ħ} together (vl06:98-103), in TJO's v0.2 wording by decision D-WORTLAUT (vl06 header comment, lines 3-5). Proposal: do not change the postulate text; add the operator equation as a remark (entry 6.4). Against a reorder: D-WORTLAUT.

**O7 Lecture 7: meaning before formalism for |x⟩; detectors before x̂** (VL08/3, VL09/1, VL09/3-7). Board order in sessions 8 and 9: L²(ℝ^d), dim = ∞ (VL08/2) → |x⟩ as "Teilchen an der Stelle x" (VL08/3) → expansion and inner product (VL08/4) → F̂_[a,b] and P4 (VL08/5-7) → definition (0)-(2) (VL09/1) → x̂, p̂ as Hilfsoperatoren (VL09/3) → 𝕀, F̂² (VL09/2) → momentum detector question (VL09/2) → operators as recipes (VL09/4-5) → action of x̂ (VL09/5) → p̂ (VL09/6) → grid → tr(ρx̂) (VL09/6-7). Note the board names x̂ first and justifies it last; with TJO's decision the script should put the grid first (2.0). Script order: Positionsbasis (vl07:15-35) formally, then P1-P4, then x̂ via eq:observableA, p̂ postulated. Proposal: (i) entry 7.4 before vl07:20; (ii) entry 7.1 at 42; (iii) the rewrite 2.0 for 88-109. Cost: labels eq:posbasis, eq:posentwicklung (referenced within vl07) unaffected if the displays stay; the demo `c03.demo.komplex` at 37 might move to 42. Against: the compact kernel grows by two short paragraphs.

**O8 Lecture 8: momentum basis and Û_t before the Schrödinger PDE** (VL10/2-6; v12 [60:01]). Board order in session 10: momentum basis in ℂ² (VL10/2) → |Ψ_k⟩ by definition, Ψ_k(x) derived (VL10/3-4) → the Fourier transform as the coefficient ⟨Ψ_k|ψ⟩ (VL10/5) → P5 for the free particle: Û_t is a phase on each |Ψ_k⟩, |ψ_t⟩ = ∫ψ̃(k)e^{...}|Ψ_k⟩dk (VL10/5-6). The PDE, the plane-wave ansatz, the dispersion relation and the Gaussian packet are not on the photographed boards (the last photographed session is 20.11; they may come next, so this is not evidence that they are dropped). Script order: Schrödinger equation (8-27) → Fourier transform as a tool (29-48) → plane-wave ansatz, dispersion, superposition, Fourier "wiederentdeckt" (50-66) → three-step Merksatz (67-69) → warning (71) → Gaussian packet (75-93) → Impulsraum (95-131) → statistics, detector (133-162). TJO in 2022, on the same choice: "Ich finde diese Erklärung ein bisschen besser als das, was ich im Skript geschrieben habe, weil sie systematisch ist" (v12 [60:01]); the transcriber reads it as "eine Aufforderung, vl10 auf den Vollständigkeitsrelations-Weg umzuschreiben", so the remark was made about lecture 10 (v12 is the lecture on the spreading packet, which redoes the momentum space of vl08 on the way); it supports the systematic route in general and is not a statement about the order of vl08 as such.
- *Proposal.* 8.1 Schrödinger equation in general form (keep 8-21 short; the 1D PDE can stay as a consequence). 8.2 Impulsbasis: ℂ² model (entry 8.1), |Ψ_p⟩ defined, eigenket of p̂, δ-normalisation, completeness (v12 [15:55]); the momentum detector (152-158) here, which serves 2.0. 8.3 Fourier transform as change of basis: Φ(p) = ⟨Ψ_p|Ψ⟩ = eq:impulswf, inversion via eq:deltafourier (the proof at 37-43). 8.4 Free particle: Û_t on |Ψ_p⟩ (entry 8.3), Φ(p,t) = eq:impulszeit, back to position space = eq:freieloesung; the plane wave + dispersion relation as the check that this solves the PDE (keeps eq:dispersion and the heat-equation remark at 27). 8.5 Gaussian packet. 8.6 Statistics (moments now after the detector).
- *Cost.* Labels and who refers to them: eq:1dfpschr (vl08 only, the exercise at 92), eq:invfourier, eq:deltafourier, eq:freieloesung, eq:phik, eq:gausspaket, eq:ebenewelle, eq:impulswf (vl08 only), eq:impulszeit, eq:pmomenteort, eq:pmomente, eq:ccr (also vl09), eq:dispersion, eq:schrallg (unreferenced). All survive a reorder if the displays are kept; vl09's references are label-based. Figure fig_vl08_fourier and demo `c05.demo.zerfliessen` (123-125) are about the Gaussian packet and move with it. Two normalisations collapse into one: the script now has both Ψ̃(k) with 1/√(2π) (eq:phik, 65) and Φ(p) with 1/√(2πħ) (113), linked at 117 ("Φ(p,0) = Ψ̃(p/ħ)/√ħ"), although the file header (2-4) says "Eine Fourier-Konvention durchgehend"; the board uses only the ħ version. If eq:phik and Ψ̃ disappear, the Merksatz 67-69 must be rewritten in Φ(p). Old vl10 uses Ψ_p, Φ(p) (vl10:36, 60, 68) and is unaffected. English lec08 in parity.
- *Against.* The present route teaches the "alter Werkzeugkasten" of PDEs (27) and is the textbook route; the reorder touches most of vl08, which was rewritten only on 11.11.

**O9 Lecture 1 → 6: the yes/no thread.** Board: the complement (VL02/2) → the P3/P4 pair (VL06/1) → "Nicht |0⟩" (VL07/7). Proposal: entries 1.5 and 6.2 with a forward and a backward pointer. Cost: two sentences.

**O10 Plan of the course with the postulates** (VL06/1). Entry 1.8, option (b): at vl06:17 rather than vl01:59. Cost: none; the demo `c00.demo.leiter` stays in vl01.

**Recommended, in order:** (1) the decided rewrite 2.0 (vl07 with vl04:49, vl06:85, vl08 momentum detector moved up, vl09 trimmed); (2) O8 (vl08 reorder); (3) O4 (vl04:7, 49); (4) entries 6.3 and 6.2 in vl06; (5) O7 (i)-(ii) in vl07. Smaller: O5 sentence, O9, O10. Not recommended: moving vl05 after vl06; changing the wording of P1-P5; adopting the board's k as momentum.

---

## 3. Emphasis: the six readings tested

**H1. Postulates as the frame from early on.** Borne out, with two corrections.
- *For.* P0 heads the first photograph of session 3 ("Postulat 0 (!) Alle Theorien liefern uns Vorhersagen in Form von Wahrscheinlichkeiten", VL03/1), and P0, P1 with three examples close the same session (VL03/4) before Dirac notation. Session 5 ties positive, projector, unitary to P2, P3&P4, P5 in colour (VL05/4) and ends with "Postulate der QM (Entwurf 1)" (VL05/7). Session 6 opens with the postulates and the plan (VL06/1). Sessions 8, 9, 10 open with the postulate row as a checklist (VL08/1, VL09/1, VL10/1).
- *Corrections.* (i) The full statements of P1-P4 come on the board in session 7 (VL07/1, /5, /6), at the same point of the course as the script's vl06, and in the script's wording ("Jeder Sorte QM Systeme", "Ansprechhäufigkeit"); the earlier boards are drafts that change from day to day (overview, "Unterschiede der Tafel von Tag zu Tag"). So the board does not state the postulates earlier; it names them early and keeps pointing to them. (ii) The script is not postulate-free before vl06: P0 is the Merksatz at vl01:41-43 and the "Grundsatz" at 50, and vl04:49 gives the roles of the classes (without numbers). (iii) On the board the mathematics of vl05 (eigenvalues, diagonalisation, U_t) comes after the first postulate overviews, in session 6, motivated by P5; "builds the mathematics in lectures 2 to 5" fits the script, not the board, which interleaves. Session 4 (no photographs) falls between P1 and the operator classes; what it said about postulates is unknown.

**H2. Consistently operational; x̂, p̂ derived from detectors.** Settled by TJO's decision; the board bears it out for x̂ and not for p̂.
- *For.* VL09/3 "(≠ Detektoren) ... → Hilfsoperatoren", VL10/1 "Nicht (direkt) Messbar!", VL10/2 "Info von Exp? ⇐ Sammlung von Detektoren", the grid VL09/6-7; meanings before formulas ("|x⟩ steht für „das Teilchen befindet sich an der Stelle x“", VL08/3; "|Ψ_k⟩ = „Ein Teilchen mit genau Impuls k“", VL10/3; "F̂_[a,b] = „Teilchen befindet sich in [a,b]“", VL08/5); the indistinguishable preparations (VL07/7).
- *Against / correction.* p̂ is not derived on the board: it is defined by its matrix element with "!" (VL09/6, VL10/1), and |Ψ_k⟩ is then defined through p̂. The momentum detector is asked for (VL09/2) and not answered on the photographed boards. Second, the script is less direct than "introduces x̂ and p̂ more directly" suggests: its architecture is already detector first (P3 before observables, vl06:77-85 with "das ist der projektorwertige Spezialfall", x̂ "erstes Moment der Ortsmessung" vl07:93, "Hinter dem Symbol ⟨x̂⟩ steckt ein ganzes Verfahren" 97). What it lacks is the continuum step (89 "informell"), the word Hilfsoperator and the explicit warning, and for momentum the order (detector only at vl08:152).

**H3. Finite-dimensional first.** Too strong as a general statement; true at the seam to the continuum.
- *For.* ℂ² momentum basis (VL10/2); operators as recipes shown on ℂ^d with diag(1, 2, 3, ...) just before x̂ (VL09/4-5); tr(AB) = tr(BA) on a row and a column (VL08/6); trace as a diagonal sum with picture (VL05/4); matrix rules with entries (VL05/2); adjoint as conjugate transpose first (VL05/2-3).
- *Against.* The script is finite first throughout vl02-vl06 (vl04:17 "denken Sie an eine Tabelle", vl05:11 finite index sets, vl06:22 "In dieser Vorlesung ist ℋ endlichdimensional") and says the trace is the diagonal sum (vl05:9). The board goes straight to the continuum at |x⟩ (physical motivation, VL08/3) and at dim L² = ∞ (VL08/2). The board's distinctive habit is narrower: at the moment the continuum enters (sessions 9, 10) it steps back into ℂ^d or ℂ² to build a bridge, and it writes matrix pictures where the script uses basis-free sentences.

**H4. Running concrete examples.** Wrong as stated.
- *Against.* The ball appears in one session only (VL02/1, VL02/4); the "Gewinn" function once (VL02/5) and is not even evaluated; the die only in session 2. The script carries the die further than the board (vl01:88, 153, the demos at 73-172).
- *What is true instead.* The board's running threads are the qubit (VL03/4, VL05/5-6, VL06/3, VL07/6-7, VL10/2) and the postulate checklist (VL05/7, VL06/1, VL07, VL08/1, VL09/1, VL10/1). The script has a running qubit too (vl02:16, vl03:9-21, vl05:59-68, vl06:33-75 and 108-114). The difference is what the qubit is used for on the board: operational points (two preparations one detector cannot separate; a "momentum basis" of ℂ²).

**H5. Many "Ü", fewer exercises in the script.** Borne out in count, but the two are different things.
- *For.* Twelve places (thirteen marks) in eight sessions (section 4); the script has five formal exercises in vl01-vl08 (vl01:91, 141; vl06:45; vl07:129; vl08:91), none at a board Ü.
- *Correction.* The board's Ü marks a one-line check inside a calculation; the script's exercises are separate tasks. At three of the twelve places the script does the step in the text (F̂_[a,b]² at vl07:80-83; the |e±⟩ coefficients at vl03:106; the variance identity "folgt aus der Linearität", vl01:150). The 2022 record shows the same habit by voice (v02 Tafelrechnungen [74:29] "= (Übung) M₂ − M₁²"; v06 [59:33] five exercises given in passing; v07 [38:06]), and one of them became a script exercise (v07 [38:06] → vl06:45). What cannot be seen: whether a spoken "Übung" accompanied the boards without a written Ü, or a spoken "trivial" an Ü.

**H6. Notation that carries meaning.** Item by item:
- *≡ for definitions.* Partly. The board uses ≡ for definitions (E[f] ≡, the three continuous formulas VL02/6, F̂_[a,b] ≡ VL08/5, ⟨x|y⟩ ≡ δ VL09/1, ⟨y|p̂|ψ⟩ ≡ VL09/6) but also for identifications ("Operatoren ≡ Matrizen" VL05/1, "Rezept (≡ Algorithmus)" VL09/4, "Vektoren (≡ Funktionen)" VL08/2, "L²(ℝ) ≡ „minimal“ ..." VL07/3) and on derived lines (⟨y|x̂|ψ⟩ ≡ ∫xδψ = yψ(y), VL09/5, while x̂ = ∫x|x⟩⟨x|dx carries "!"). 2022 does the same (v08 [56:44] ℋ ≡ L², v12 [13:53] ⟨x|Ψ_p⟩ ≡). The script marks definitions with words and environments. A signal, but applied loosely; I see no case for adopting it. TJO's call, low stakes.
- *k as momentum with ħ in the exponent.* Carries meaning and needs a decision. Board: p̂|Ψ_k⟩ = k|Ψ_k⟩, Ψ_k = e^{ixk/ħ}/√(2πħ), ψ̃(k) = (2πħ)^{-1/2}∫ψ e^{−ikx/ħ}dx, Ĝ_{k_a≤k≤k_b}. Script: k is the wave number (plane wave, dispersion, eq:phik), p = ħk, |Ψ_p⟩, Φ(p). The board's ψ̃(k) is the script's Φ(p), not the script's Ψ̃(k): a student comparing the two will meet the same letter with different normalisations. 2022 used k as wave number (v10). Recommend the script's letters; if O8 is done, the script's own two conventions collapse to Φ(p) and the clash with the board shrinks to the letter.
- *ψ against Ψ.* Cosmetic, but it reveals a seam inside the script: vl03-vl06 write ψ (vl06:25 "ρ = |ψ⟩⟨ψ|"), vl07 onward Ψ (vl07:16, 42). The board stays with ψ (and f, g). Changing vl07-vl22 is not worth it; harmonise silently or leave.
- *Ĥ with eigenvalues h_x.* No meaning. The script's \op{\Ham} is defined as H (tpc-notation.sty:160), so the glyph is the same; only the eigenvalue letter differs (E_x against h_x). Leave.
- *"Zustandsraum = Hilbertraum".* Carries meaning and needs a decision. VL06/1 "P1 Zustandsraum = Hilbertraum ℋ"; VL05/7 "(Zustandsraum)" next to P1; and VL02/4 calls the outcome set X "Zustandsraum" (and also "Ergebnisraum"), a third meaning. The script warns explicitly (vl06:27) and uses "Zustandsraum" for the convex set of states in the webonly (vl06:55). The board's VL07 version of P2 has the script's wording ("Zustand bzw. Dichtematrix"). The same tension sits in the Leitsatz "Hilberträume = Zustände" (entry 4.1). TJO's call; the script's version follows 2022 (v07 [24:47]).
- *"Bornsche Regel".* Naming only, no conflict: VL05/7 "„Bornsche Regel“", VL06/1 "Born'sche Regeln"; the script never names P4 (vl01:45 mentions Born 1926 for the statistical interpretation). Adding the name to P4's comment (vl06:63) gives students a literature hook; cheap. Decision needed only because P4's text is under D-WORTLAUT (put the name in the comment, not in the postulate).
- *+ against †.* No meaning: the board writes the cross as "+" throughout (VL03/3, VL05, VL08/4); the script calls it "Kreuz-Operation" and prints †. Leave; at most a remark that a handwritten dagger looks like +.

**Patterns not on the list.**
- *Yes/no as the unit, with both answers.* P[nein] = 1 − P[ja] (VL02/2), "F = ja, 𝕀 − F = nein" (VL06/1), "Nicht |0⟩" (VL07/7), the flow chart ending in "P[„ja“] = ? P[„nein“] = ?" (VL07/1). The script has "ja" only.
- *Meaning before formula.* Kets and detectors are introduced by what they say about the particle ("Teilchen an der Stelle x", "Teilchen mit genau Impuls k", "Teilchen befindet sich in [a,b]", "Qubit befindet sich in Zustand |0⟩"), then given formulas. The script defines and then interprets (vl07:20-27, vl08:96-104).
- *Dynamics as the first job of operators, and hermitian operators without a postulate* (VL05/2, VL05/4). Consistent with TJO's decision.
- *Short slogans for mathematical status, repeated each session:* "(ist aber nicht!)", "Nicht-Basis", "Formal", "|x⟩ ∉ L²", "„Basis“" in quotes. The script has the same content in prose (vl07:24, 28, 85).
- *Small explicit matrices on ℂ²* where the script works on ℂ³ (vl04:84-110).
- *The Schrödinger PDE is absent so far:* "P5'" is an equation for the operator U_t (VL06/2-4), and the free particle is solved in the momentum basis (VL10/5-6). Cannot conclude it is dropped (photographs end on 20.11).

**What the script spends space on that the board passed over (the (c) parts), and what that means.**
- vl01: history (9-47), determinism Merksatz (164-166), Gaussian, moments (184-202). Session 1 has no photographs, so the history cannot be judged at all.
- vl02: why complex numbers (7), positivity and the counterexample without conjugation (43-47), the numeric −2i example (49-56).
- vl03: inner-product axioms, Schwarz, triangle, Gram-Schmidt: session 4 has no photographs; no conclusion possible.
- vl04: linearity, identity and zero operator, the hat Merksatz (8-23), (AB)† = B†A† (35), consequences of the classes (51-57), kets and bras as maps (67-82), eigenvalue constraints of the classes with figure (112-133).
- vl05: basis independence of the trace (16), construction and proof of the unitary Û (33-47), orthogonality of eigenvectors, spectral theorem (49-57), the exponential series (84).
- vl06: status box (13-15), wave function ≠ state, mixtures, extremal points (27-29), qubit Bloch disc and exercise (33-47), operator inequality and dual (52), effects (54-56), POVM and observables (77-85), Heisenberg and Schrödinger picture (104), hermiticity of Ĥ (106), the dynamics example and figure (108-118), the gap in the postulates (120).
- vl07: decoherence and the inverse problem (5-11; the board has only "Quantisierung = Vermutung! ⇒ Kochbuch"), δ(0) and the point detector with the Merksatz (26-28, 75-86; the board has only F̂² = F̂ as Ü), hermiticity of p̂ (105-109), the uniform example and the Gaussian exercise (117-134).
- vl08: the PDE and everything after the momentum basis (the last photographed session stops there).
- *What can be concluded.* Little about TJO's weighting. The photographs carry only what was written; the 2022 record shows that several of these are things he says rather than writes (δ(0): v05 [67:01], v09 [07:37]-[12:17] with a red marking; decoherence: v08 [49:23]-[56:03]; wave function ≠ state: v07 [24:47], v12 [46:00]; the status of the postulates: v07 [10:00]). Two sessions are missing, and the last photographed session ends mid-lecture 8. What can be said: the board omits the script's mathematical guards and proofs (constraints of the classes, proof of unitarity of Û, hermiticity of p̂, Schwarz) and its interpretive asides, and spends its space on worked small cases and on the operational meaning of the objects. That is a difference of medium (board against reading text) as much as of emphasis; it supports adding the board's operational items, not cutting the script's guards.

---

## 4. Every "Ü" on the board

| # | Session/photo | Equation on the board | Script at that place |
|---|---|---|---|
| 1 | VL02/6 | Var[f] = E[(f − E[f])²] =(Ü) E[f²] − E[f]² | vl01:148-150: stated, "Die zweite Form folgt aus der Linearität"; no exercise. 2022 marked the continuous version as Übung (v02 [74:29]). |
| 2 | VL05/3 (two marks, both uncertain) | Box "Beobachtung": (φ)⁺[(Â)(ψ)] !=(Ü) ... = (Â⁺φ)⁺(ψ), i.e. ⟨φ|Âψ⟩ = ⟨Â⁺φ|ψ⟩ checked with columns | vl04:29 definition, 31 matrix rule stated; no check, no exercise (entry 4.3). |
| 3 | VL05/5 | [Â]_jk = a_jk =(Ü) (0 ... 1 ... 0) · A · (0, ..., 1, ..., 0)ᵀ | vl04:62 definition; vl05:64 "Ein Ket ist eine Spalte, ein Bra eine Zeile"; no exercise. |
| 4 | VL05/5 | "(Ü: P·P̂ =? P̂)" for P = 1/√2 [[1,1],[1,1]] (suspected slip in the prefactor) | No 2×2 example; the ℂ³ projector B̂ is checked in the text (vl04:92). |
| 5 | VL06/3 | Â =(Ü) 1·|x₀⟩⟨x₀| + (−1)|x₁⟩⟨x₁| = ½[[1,1],[1,1]] − ½[[1,−1],[−1,1]] | vl05:91 states σ_x = |φ₀⟩⟨φ₀| − |φ₁⟩⟨φ₁| without matrices; no exercise (entry 5.5). |
| 6 | VL06/4 | (Σ_x h_x|x⟩⟨x|)(Σ_{x'} e^{−ith_{x'}/ħ}|x'⟩⟨x'|)·iħ =(Ü) Σ_x iħ h_x e^{−ith_x/ħ}|x⟩⟨x| | No operator equation for Û_t in the script; the analogous product Û_t†Û_t is computed at vl05:84 (entry 6.4). |
| 7 | VL07/5 | f(x) = x^{−s} (x > 1), 0 sonst; "(?) s < ½; Ü welche s?" | vl07:44 demo caption gives the answer for (1+|x|)^{−s}; vl02:82 webonly; no exercise (entry 7.2). |
| 8 | VL08/2 | "Ü f_j quadrat integrierbar ...? → f_j ∈ ℋ" | Nothing (entry 7.3). |
| 9 | VL08/2 | ⟨f_j|f_k⟩ = ∫ f_j* f_k dx =(Ü) δ_jk | Nothing (entry 7.3). |
| 10 | VL09/2 | F̂_[a,b]² =(Ü) F̂_[a,b] | vl07:80-83: proved in the text. |
| 11 | VL10/2 | (ψ(0), ψ(1)) ⇒(Ü) ψ̃(0) = (ψ(0) + ψ(1))/√2, ψ̃(1) = (ψ(0) − ψ(1))/√2 | vl03:106: ⟨e±|ψ⟩ = (α ± β)/√2 stated in the text (entry 8.1). |
| 12 | VL10/5 | "Ü" on the arrow from ⟨Ψ_k|ψ⟩ = ψ̃(k) to ψ̃(k) = (2πħ)^{−1/2}∫ψ(x)e^{−ikx/ħ}dx | vl08:110-113: "Φ(p,t) = ⟨Ψ_p|Ψ(t)⟩, ausgeschrieben" (the insertion of 𝕀 = ∫|x⟩⟨x| is implicit); no exercise. 2022 did the step on the board (v12 [29:10]). |

Script exercises in vl01-vl08, for comparison: vl01:91 (two dice), vl01:141 (X = {1,2,3}), vl06:45 (qubit eigenvalues), vl07:129 (Gaussian packet moments), vl08:91 (Gaussian packet solves the PDE). Plus imperative checks in the text: vl04:82 "Prüfen Sie sie", vl05:68 "man rechnet ... nach".

---

## Open points for TJO collected from the entries

1. "Unabhängigkeit" as the board's label for additivity (1.3).
2. Whether to state lim N(x)/N = p(x) (1.7).
3. P6, P7; "N = 10²³" source; "Teil III" (1.8).
4. Meaning of "Hilberträume = Zustände (Kinematik), Operatoren = Dynamik" against vl06:27 (4.1); "Zustandsraum = Hilbertraum" (3, H6).
5. Projector prefactor 1/√2 deliberate or slip (4.5); extending "isometrisch" to ℋ₁ → ℋ₂ (4.5).
6. "Projektor → Messungen (P3 & P4)" against P3's 0 ≤ F̂ ≤ 𝕀 (4.4).
7. Normal operators and diagonalisability (5.4): direction and source.
8. Spin d/2 ↔ ℂ^d (6.1): source; "erste zwei Niveaus" wording.
9. "Effektiv gleich" wording (6.3); P5' as postulate or consequence (6.4).
10. "kleinste Vektorraum aufgebaut von 𝒫" (7.1); the δ step for |x⟩ (7.4).
11. "Differenz von zwei Ortsdetektoren" (7.9) and option (a) or (b) for momentum (2.0).
12. "Impulsbasis für ℂ²" (8.1); the partial-integration branch in VL10/4 (8.2).
13. Heterodyne/homodyne remark (2.0), wording from TJO or a source.
