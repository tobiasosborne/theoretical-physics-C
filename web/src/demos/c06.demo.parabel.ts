// c06.demo.parabel: where the bound comes from. The positivity parabola tr(rho M)(lambda) of
// vl09 eq:parabel and the pair (Delta x, Delta p) it belongs to (figure fig_vl09_unschaerfe, set
// in motion; on the web it takes the place of that figure). 2D, SVG on the plate; animated.
//
// (b) the (Delta x/a, Delta p a/hbar) plane with the hyperbola Delta x Delta p = hbar/2 and the
// region below it hatched ("no state"). The reader drags the point (or uses the two sliders); its
// product kappa = Delta x Delta p/hbar fixes the parabola in (a).
// (a) g(mu) = mu^2 + mu + kappa^2 in mu = lambda (Delta x)^2/hbar, the vertical axis
// tr(rho M)(Delta x)^2/hbar^2, the half-plane g < 0 hatched (M = C^dag C >= 0 forbids it). The vertex
// sits at mu = -1/2 (lambda_* = -hbar/2(Delta x)^2) with height kappa^2 - 1/4; a marker shows g at
// the reader's lambda (slider). Below kappa = 1/2 the vertex dips into the forbidden half-plane:
// the parabola is drawn dashed in the "no state" colour, as the red dashed curve of the figure.
// "Gaussian packet": the point becomes the free Gaussian packet of vl08 of width sigma at time
// t: (Delta x, Delta p) = (sigma sqrt(1 + (t/tau)^2), hbar/2 sigma). At t = 0 it lies on the
// hyperbola; as t runs it moves to the right at fixed Delta p. Its path for t in [-2 tau, 2 tau]
// is drawn faintly. PLAY runs t at 0.5 tau per second (a drawing choice) from -2 tau to 2 tau and
// wraps; Play in point mode switches the packet on.
//
// COLOUR ROLES as in the figure (it codes kappa and nothing else): allowed kappa > 1/2 in q6 (the
// figure's teal), equality kappa = 1/2 and the hyperbola in state (the figure's navy), no state in
// dynamics (the only warm token of the palette; the figure has red) and dashed. Grey is reference
// only: the zero line, the vertex vertical, the faint kappa = 1/2 parabola, the hatching.
//
// Units: Delta x in a (an arbitrary length), Delta p in hbar/a, lambda in hbar/a^2, t in tau of the
// packet. Every number shown is an input or computed by web/src/kernels/uncertainty.ts.
// Default state: the figure's middle case, Delta x = a, Delta p = hbar/2a (kappa = 1/2), mu = -1/2,
// packet mode off.
import type { DemoContext, DemoInstance, DemoMeta } from '../demo/types';
import { gaussianPoint, gaussianProduct, hyperbola, kappaOf, lambdaOfMu, lambdaStar, parabola, VERTEX_MU, verdict, vertexHeight, type Verdict } from '../kernels/uncertainty';
import { ensureStyle, fix, num, svgEl, toggle } from './c03/common';
import { label, pathD, scale } from './c03/plot';

export const meta: DemoMeta = { animated: true, aspect: 1.9, surface: 'plate' };

/** the default state (the figure's middle case); the kernel test reads it */
export const DEFAULTS = { dx: 1, dp: 0.5, mu: -0.5, packet: false, sigma: 1, s: 0 } as const;

const MU0 = -1.35, MU1 = 1.15;
const X1 = 2.62, Y1 = 1.85;
const DX_MIN = 0.05, DX_MAX = 2.6, DP_MIN = 0.05, DP_MAX = 1.85;
const S_MAX = 2, S_RATE = 0.5;            // t/tau in [-2, 2]; play runs 0.5 tau per second
let uid = 0;

export function mount(stage: HTMLElement, ctx: DemoContext): DemoInstance {
  ensureStyle();
  const id = `c06p${++uid}`;
  const svg = svgEl('svg', { 'aria-hidden': 'true' });
  svg.style.position = 'absolute'; svg.style.inset = '0'; svg.style.width = '100%'; svg.style.height = '100%';
  svg.style.touchAction = 'none'; svg.style.userSelect = 'none';
  stage.append(svg);

  const p = ctx.params;
  const clamp = (v: number, lo: number, hi: number) => Math.max(lo, Math.min(hi, v));
  const par = (key: string, d: number) => { const v = Number(p[key] ?? d); return Number.isFinite(v) ? v : d; };
  let dx = clamp(par('dx', DEFAULTS.dx), DX_MIN, DX_MAX), dp = clamp(par('dp', DEFAULTS.dp), DP_MIN, DP_MAX);
  let mu = clamp(par('mu', DEFAULTS.mu), MU0, MU1);
  let packet = p.packet === '1';
  let sigma = clamp(par('sigma', DEFAULTS.sigma), 0.3, 2.5), s = clamp(par('t', DEFAULTS.s), -S_MAX, S_MAX);
  let lastTime = 0;

  const sx2 = (v: number) => (Math.round(v * 100) / 100);
  const fromPacket = () => { const g = gaussianPoint(sigma, s); dx = g.dx; dp = g.dp; };
  if (packet) fromPacket();

  const sMu = ctx.ui.slider({
    label: ctx.text('λ in Einheiten von ħ/(Δx)²', 'λ in units of ħ/(Δx)²'),
    labelHtml: '<math><mi>λ</mi><msup><mrow><mo>(</mo><mi>Δ</mi><mi>x</mi><mo>)</mo></mrow><mn>2</mn></msup><mo>/</mo><mi>ħ</mi></math>',
    min: MU0, max: MU1, step: 0.01, value: mu, primary: true, format: (v) => fix(ctx, v, 2),
    onInput: (v) => { mu = v; },
  });
  const leavePacket = () => { if (packet) { packet = false; tPacket.set(false); ctx.announce(ctx.text('Gauß-Paket aus: der Punkt ist frei', 'Gaussian packet off: the point is free')); } };
  const sDx = ctx.ui.slider({
    label: ctx.text('Δx in Einheiten von a', 'Δx in units of a'),
    labelHtml: '<math><mi>Δ</mi><mi>x</mi><mo>/</mo><mi>a</mi></math>',
    min: DX_MIN, max: DX_MAX, step: 0.01, value: dx, format: (v) => fix(ctx, v, 2),
    onInput: (v) => { leavePacket(); dx = v; },
  });
  const sDp = ctx.ui.slider({
    label: ctx.text('Δp in Einheiten von ħ/a', 'Δp in units of ħ/a'),
    labelHtml: '<math><mi>Δ</mi><mi>p</mi><mspace width="0.17em"/><mi>a</mi><mo>/</mo><mi>ħ</mi></math>',
    min: DP_MIN, max: DP_MAX, step: 0.01, value: dp, format: (v) => fix(ctx, v, 2),
    onInput: (v) => { leavePacket(); dp = v; },
  });
  const enterPacket = () => { if (!packet) { packet = true; tPacket.set(true); } fromPacket(); syncXY(); };
  const tPacket = toggle(ctx, ctx.text('Gauß-Paket', 'Gaussian packet'), null, packet, (on) => { packet = on; if (on) { fromPacket(); syncXY(); } });
  const sSig = ctx.ui.slider({
    label: ctx.text('Breite σ des Gauß-Pakets in Einheiten von a', 'width σ of the Gaussian packet in units of a'),
    labelHtml: '<math><mi>σ</mi><mo>/</mo><mi>a</mi></math>',
    min: 0.3, max: 2.5, step: 0.01, value: sigma, format: (v) => fix(ctx, v, 2),
    onInput: (v) => { sigma = v; enterPacket(); },
  });
  const sT = ctx.ui.slider({
    label: ctx.text('Zeit t nach der Präparation, in Einheiten von τ = 2mσ²/ħ', 'time t after the preparation, in units of τ = 2mσ²/ħ'),
    labelHtml: '<math><mi>t</mi><mo>/</mo><mi>τ</mi></math>',
    min: -S_MAX, max: S_MAX, step: 0.01, value: s, format: (v) => fix(ctx, v, 2),
    onInput: (v) => { s = v; enterPacket(); },
  });
  const syncXY = () => { sDx.set(dx); sDp.set(dp); };

  const rDx = ctx.ui.readout(ctx.text('Δx/a', 'Δx/a'), '<math><mi>Δ</mi><mi>x</mi><mo>/</mo><mi>a</mi></math>');
  const rDp = ctx.ui.readout(ctx.text('Δp a/ħ', 'Δp a/ħ'), '<math><mi>Δ</mi><mi>p</mi><mspace width="0.17em"/><mi>a</mi><mo>/</mo><mi>ħ</mi></math>');
  const rK = ctx.ui.readout(ctx.text('Produkt κ = ΔxΔp/ħ', 'product κ = ΔxΔp/ħ'), '<math><mi>κ</mi><mo>=</mo><mi>Δ</mi><mi>x</mi><mi>Δ</mi><mi>p</mi><mo>/</mo><mi>ħ</mi></math>');
  const rV = ctx.ui.readout(ctx.text('Scheitelhöhe κ² − 1/4', 'vertex height κ² − 1/4'), `<math><msup><mi>κ</mi><mn>2</mn></msup><mo>−</mo><mfrac><mn>1</mn><mn>4</mn></mfrac></math>`);
  const rL = ctx.ui.readout(ctx.text('Scheitel bei λ* in Einheiten von ħ/a²', 'vertex at λ* in units of ħ/a²'), '<math><msub><mi>λ</mi><mo>*</mo></msub><msup><mi>a</mi><mn>2</mn></msup><mo>/</mo><mi>ħ</mi></math>');
  const rG = ctx.ui.readout(ctx.text('Wert der Parabel beim gewählten λ', 'value of the parabola at the chosen λ'), '<math><mi>g</mi><mo>(</mo><mi>λ</mi><mo>)</mo></math>');
  const rVer = ctx.ui.readout(ctx.text('Urteil', 'verdict'));

  const verdictText = (v: Verdict) => v === 'allowed'
    ? ctx.text('erlaubt: ΔxΔp > ħ/2', 'allowed: ΔxΔp > ħ/2')
    : v === 'equality' ? ctx.text('Gleichheit: ΔxΔp = ħ/2', 'equality: ΔxΔp = ħ/2')
      : ctx.text('verboten: kein Zustand', 'forbidden: no state');

  // geometry of panel (b) at the last paint, for the pointer
  let B = { x0: 0, x1: 1, y0: 1, y1: 0 };
  const at = (ev: PointerEvent) => { const r = svg.getBoundingClientRect(); return [ev.clientX - r.left, ev.clientY - r.top]; };
  let dragging = false;
  const toData = (px: number, py: number) => {
    const x = ((px - B.x0) / (B.x1 - B.x0)) * X1, y = ((B.y0 - py) / (B.y0 - B.y1)) * Y1;
    return [clamp(sx2(x), DX_MIN, DX_MAX), clamp(sx2(y), DP_MIN, DP_MAX)];
  };
  const onDown = (ev: PointerEvent) => {
    const [px, py] = at(ev);
    const pad = 12;
    if (px < B.x0 - pad || px > B.x1 + pad || py < B.y1 - pad || py > B.y0 + pad) return;
    dragging = true;
    try { svg.setPointerCapture(ev.pointerId); } catch { /* a synthetic or already released pointer: dragging works without capture */ }
    ev.preventDefault();
    onMove(ev);
  };
  const onMove = (ev: PointerEvent) => {
    if (!dragging) return;
    const [px, py] = at(ev);
    leavePacket();
    [dx, dp] = toData(px, py);
    syncXY();
    ctx.invalidate();
  };
  const onUp = () => {
    if (!dragging) return;
    dragging = false;
    ctx.announce(`Δx = ${fix(ctx, dx, 2)} a, Δp = ${fix(ctx, dp, 2)} ħ/a, κ = ${fix(ctx, kappaOf(dx, dp), 3)}: ${verdictText(verdict(dx, dp))}`);
  };
  svg.addEventListener('pointerdown', onDown);
  svg.addEventListener('pointermove', onMove);
  svg.addEventListener('pointerup', onUp);
  svg.addEventListener('pointercancel', onUp);

  const paint = () => {
    const k = ctx.tokens;
    let box = stage.getBoundingClientRect();
    const narrow = !p.stage && box.width > 0 && box.width < 560;
    const want = narrow ? '0.62' : String(meta.aspect);
    if (!p.stage && stage.style.aspectRatio !== want) { stage.style.aspectRatio = want; box = stage.getBoundingClientRect(); }
    const W = Math.max(260, box.width), H = Math.max(160, box.height);
    const fs = Math.min(k.font('label').sizePx, W / (narrow ? 28 : 50));
    svg.setAttribute('viewBox', `0 0 ${W} ${H}`);
    svg.replaceChildren();
    const ink = k.color('plate-ink'), muted = k.color('plate-muted'), rule = k.color('plate-rule'), plate = k.color('plate');
    const cAllowed = k.color('q6'), cEq = k.color('state'), cNo = k.color('dynamics'), hatchInk = k.color('bath-edge');
    const kap = kappaOf(dx, dp), ver = verdict(dx, dp);
    const col = ver === 'allowed' ? cAllowed : ver === 'equality' ? cEq : cNo;

    const defs = svgEl('defs', {}, svg);
    const pat = svgEl('pattern', { id: `${id}-h`, width: 6, height: 6, patternUnits: 'userSpaceOnUse', patternTransform: 'rotate(45)' }, defs);
    svgEl('line', { x1: 0, y1: 0, x2: 0, y2: 6, stroke: hatchInk, 'stroke-width': Math.max(0.7, k.stroke('thin')), 'stroke-opacity': 0.55 }, pat);
    const line = (x1: number, y1: number, x2: number, y2: number, stroke: string, w: number, extra: Record<string, string | number> = {}, parent: Element = svg) =>
      svgEl('line', { x1, y1, x2, y2, stroke, 'stroke-width': w, ...extra }, parent);
    svgEl('rect', { x: 0, y: 0, width: W, height: H, fill: plate }, svg);

    // panel rectangles (plot area): (a) left, (b) right; on a phone (b) above (a)
    const padL = 3.4 * fs, padB = 3.0 * fs, padT = 2.4 * fs, padR = 1.0 * fs;
    let PA: { x0: number; x1: number; y0: number; y1: number }, PB: typeof PA;
    if (narrow) {
      const h = H / 2;
      PB = { x0: padL, x1: W - padR, y1: padT, y0: h - padB };
      PA = { x0: padL, x1: W - padR, y1: h + padT, y0: H - padB };
    } else {
      const split = W * 0.535;
      PA = { x0: padL, x1: split - 1.5 * fs, y1: padT, y0: H - padB };
      PB = { x0: split + padL, x1: W - padR, y1: padT, y0: H - padB };
    }
    B = PB;

    // ── (a) the parabola ──
    const vh = vertexHeight(kap);
    const yMax = Math.max(1.78, vh + 0.75);
    const yMin = -0.40 * (yMax / 1.78);
    const ax = scale('lin', MU0, MU1, PA.x0, PA.x1), ay = scale('lin', yMin, yMax, PA.y0, PA.y1);
    const clipA = svgEl('clipPath', { id: `${id}-a` }, defs);
    svgEl('rect', { x: PA.x0, y: PA.y1, width: PA.x1 - PA.x0, height: PA.y0 - PA.y1 }, clipA);
    svgEl('rect', { x: PA.x0, y: ay(0), width: PA.x1 - PA.x0, height: PA.y0 - ay(0), fill: `url(#${id}-h)` }, svg);
    line(PA.x0, ay(0), PA.x1, ay(0), muted, k.stroke('thin'), { 'stroke-dasharray': '4 2.5' });
    line(ax(VERTEX_MU), PA.y0, ax(VERTEX_MU), PA.y1 + 3.4 * fs, muted, k.stroke('thin'), { 'stroke-dasharray': '1.2 2.4' });
    // frame and ticks
    line(PA.x0, PA.y0, PA.x1, PA.y0, ink, k.stroke('thin'));
    line(PA.x0, PA.y0, PA.x0, PA.y1, ink, k.stroke('thin'));
    for (const [v, t] of [[-1, '−1'], [-0.5, '−½'], [0, '0'], [0.5, '½'], [1, '1']] as const) {
      line(ax(v), PA.y0, ax(v), PA.y0 + 0.3 * fs, ink, k.stroke('hair'));
      label(ctx, svg, ax(v), PA.y0 + 1.3 * fs, t, fs, { anchor: 'middle', fill: muted, size: 0.85 });
    }
    const yStep = yMax <= 2 ? 0.5 : yMax <= 5 ? 1 : yMax <= 12 ? 2 : 5;
    for (let v = 0; v <= yMax + 1e-9; v += yStep) {
      line(PA.x0 - 0.3 * fs, ay(v), PA.x0, ay(v), ink, k.stroke('hair'));
      label(ctx, svg, PA.x0 - 0.45 * fs, ay(v) + 0.32 * fs, num(ctx, v, 1), fs, { anchor: 'end', fill: muted, size: 0.85 });
    }
    label(ctx, svg, (PA.x0 + PA.x1) / 2, PA.y0 + 2.55 * fs, 'λ(Δx)²/ħ', fs, { anchor: 'middle', size: 0.9 });
    const yl = label(ctx, svg, 0, 0, 'tr(ρM̂)(Δx)²/ħ²', fs, { anchor: 'middle', size: 0.9 });
    yl.setAttribute('transform', `translate(${PA.x0 - 2.5 * fs} ${(PA.y0 + PA.y1) / 2}) rotate(-90)`);
    label(ctx, svg, PA.x0, PA.y1 - 0.9 * fs, `(a) ${ctx.text('Eine Parabel, die nicht eintauchen darf', 'A parabola that may not dip')}`, fs, { size: 0.95 });

    const gA = svgEl('g', { 'clip-path': `url(#${id}-a)` }, svg);
    const curve = (kk: number) => {
      const pts: Array<[number, number]> = [];
      for (let i = 0; i <= 200; i++) { const m = MU0 + ((MU1 - MU0) * i) / 200; pts.push([ax(m), ay(parabola(m, kk))]); }
      return pathD(pts);
    };
    if (ver !== 'equality') svgEl('path', { d: curve(0.5), fill: 'none', stroke: muted, 'stroke-width': k.stroke('thin'), 'stroke-opacity': 0.55, 'stroke-dasharray': '1.2 2.4' }, gA);
    svgEl('path', { d: curve(kap), fill: 'none', stroke: col, 'stroke-width': k.stroke('state'), 'stroke-linejoin': 'round', ...(ver === 'forbidden' ? { 'stroke-dasharray': '7 4' } : {}) }, gA);
    // the vertex
    svgEl('circle', { cx: ax(VERTEX_MU), cy: ay(vh), r: 0.38 * fs, fill: col }, gA);
    label(ctx, svg, ax(VERTEX_MU), PA.y1 + 0.9 * fs, `λ*(Δx)²/ħ = −½`, fs, { anchor: 'middle', size: 0.8, fill: muted });
    label(ctx, svg, ax(VERTEX_MU), PA.y1 + 2.0 * fs, `${ctx.text('Scheitelhöhe', 'vertex height')} κ² − ¼ = ${fix(ctx, vh, 3)}`, fs, { anchor: 'middle', size: 0.8, fill: col === cAllowed ? ink : col, weight: '600' });
    // the reader's lambda
    const g = parabola(mu, kap);
    const gy = Math.max(PA.y1, Math.min(PA.y0, ay(g)));
    line(ax(mu), PA.y0, ax(mu), gy, ink, k.stroke('hair'), { 'stroke-dasharray': '2 2.5' }, gA);
    if (ay(g) >= PA.y1) svgEl('circle', { cx: ax(mu), cy: gy, r: 0.48 * fs, fill: plate, stroke: ink, 'stroke-width': k.stroke('regular') }, gA);
    else svgEl('path', { d: `M ${ax(mu)} ${PA.y1} l ${-0.45 * fs} ${0.8 * fs} l ${0.9 * fs} 0 Z`, fill: ink }, svg);
    const lx = ax(mu) > (PA.x0 + PA.x1) / 2 ? ax(mu) - 0.7 * fs : ax(mu) + 0.7 * fs;
    label(ctx, svg, lx, Math.max(PA.y1 + 3.3 * fs, gy - 0.6 * fs), `g = ${fix(ctx, g, 3)}`, fs, { anchor: ax(mu) > (PA.x0 + PA.x1) / 2 ? 'end' : 'start', size: 0.8 });
    // the hatched half-plane and the parabola of no state
    const nb = label(ctx, svg, PA.x1 - 0.3 * fs, PA.y0 - 0.45 * fs, `M̂ = Ĉ†Ĉ ≥ 0: ${ctx.text('unmöglich', 'impossible')}`, fs, { anchor: 'end', size: 0.8, fill: cNo });
    nb.setAttribute('stroke-width', String(0.5 * fs));
    if (ver === 'forbidden') label(ctx, svg, ax(0.2), ay(Math.max(0.25, Math.min(yMax * 0.55, parabola(0.2, kap)))) , ctx.text('kein Zustand', 'no state'), fs, { anchor: 'start', size: 0.9, fill: cNo, weight: '600' });
    else if (ver !== 'equality') label(ctx, svg, ax(0.62), ay(parabola(0.62, 0.5)) + 1.1 * fs, 'ΔxΔp = ħ/2', fs, { anchor: 'start', size: 0.75, fill: muted });

    // ── (b) the pairs (Delta x, Delta p) ──
    const bx = scale('lin', 0, X1, PB.x0, PB.x1), by = scale('lin', 0, Y1, PB.y0, PB.y1);
    for (const v of [1, 2]) line(bx(v), PB.y0, bx(v), PB.y1, rule, k.stroke('hair'));
    for (const v of [0.5, 1, 1.5]) line(PB.x0, by(v), PB.x1, by(v), rule, k.stroke('hair'));
    const xh = 0.5 / Y1;                       // where the hyperbola leaves the frame at the top
    const hyp: Array<[number, number]> = [];
    for (let i = 0; i <= 200; i++) { const x = xh + ((X1 - xh) * i) / 200; hyp.push([bx(x), by(hyperbola(x))]); }
    svgEl('path', { d: `M ${bx(0)} ${by(0)} L ${bx(0)} ${by(Y1)} ${pathD(hyp).replace(/^M/, 'L')} L ${bx(X1)} ${by(0)} Z`, fill: `url(#${id}-h)`, stroke: 'none' }, svg);
    svgEl('path', { d: pathD(hyp), fill: 'none', stroke: cEq, 'stroke-width': k.stroke('state') }, svg);
    line(PB.x0, PB.y0, PB.x1, PB.y0, ink, k.stroke('thin'));
    line(PB.x0, PB.y0, PB.x0, PB.y1, ink, k.stroke('thin'));
    for (const v of [0, 1, 2]) {
      line(bx(v), PB.y0, bx(v), PB.y0 + 0.3 * fs, ink, k.stroke('hair'));
      label(ctx, svg, bx(v), PB.y0 + 1.3 * fs, num(ctx, v, 0), fs, { anchor: 'middle', fill: muted, size: 0.85 });
    }
    for (const v of [0, 0.5, 1, 1.5]) {
      line(PB.x0 - 0.3 * fs, by(v), PB.x0, by(v), ink, k.stroke('hair'));
      label(ctx, svg, PB.x0 - 0.45 * fs, by(v) + 0.32 * fs, num(ctx, v, 1), fs, { anchor: 'end', fill: muted, size: 0.85 });
    }
    label(ctx, svg, (PB.x0 + PB.x1) / 2, PB.y0 + 2.55 * fs, 'Δx/a', fs, { anchor: 'middle', size: 0.9 });
    const yl2 = label(ctx, svg, 0, 0, 'Δp a/ħ', fs, { anchor: 'middle', size: 0.9 });
    yl2.setAttribute('transform', `translate(${PB.x0 - 2.4 * fs} ${(PB.y0 + PB.y1) / 2}) rotate(-90)`);
    label(ctx, svg, PB.x0, PB.y1 - 0.9 * fs, `(b) ${ctx.text('Welche Paare übrig bleiben', 'Which pairs survive')}`, fs, { size: 0.95 });
    const ns = label(ctx, svg, 0, 0, ctx.text('kein Zustand', 'no state'), fs, { anchor: 'middle', size: 0.85, fill: muted });
    ns.setAttribute('transform', `translate(${bx(xh / 2) + 0.3 * fs} ${by(Y1 * 0.5)}) rotate(-90)`);
    label(ctx, svg, bx(2.58), by(0.40), ctx.text('Gauß, t = 0: Gleichheit', 'Gaussian, t = 0: equality'), fs, { anchor: 'end', size: 0.8, fill: cEq });
    label(ctx, svg, bx(2.58), by(0.40) + 1.05 * fs, 'ΔxΔp = ħ/2', fs, { anchor: 'end', size: 0.8, fill: cEq });

    // the Gaussian packet: its path for t in [-2 tau, 2 tau], faint
    if (packet) {
      const g0 = gaussianPoint(sigma, 0), g2 = gaussianPoint(sigma, S_MAX);
      line(bx(g0.dx), by(g0.dp), bx(Math.min(X1, g2.dx)), by(g0.dp), cEq, k.stroke('regular'), { 'stroke-opacity': 0.3, 'stroke-linecap': 'round' });
      svgEl('circle', { cx: bx(g0.dx), cy: by(g0.dp), r: 0.25 * fs, fill: cEq, 'fill-opacity': 0.5 }, svg);
      const tx = `${ctx.text('Gauß', 'Gaussian')}: σ = ${fix(ctx, sigma, 2)} a, t = ${fix(ctx, s, 2)} τ`;
      label(ctx, svg, PB.x1 - 0.2 * fs, PB.y1 + 0.4 * fs, tx, fs, { anchor: 'end', size: 0.8, fill: cEq });
    }
    // the point
    const px = bx(Math.min(dx, X1)), py = by(Math.min(dp, Y1));
    line(px, PB.y0, px, py, muted, k.stroke('hair'), { 'stroke-dasharray': '2 2.5' });
    line(PB.x0, py, px, py, muted, k.stroke('hair'), { 'stroke-dasharray': '2 2.5' });
    svgEl('circle', { cx: px, cy: py, r: 1.4 * fs, fill: col, 'fill-opacity': 0.12, stroke: 'none' }, svg);  // touch target, faint
    if (ver === 'forbidden') svgEl('circle', { cx: px, cy: py, r: 0.5 * fs, fill: plate, stroke: col, 'stroke-width': k.stroke('state') }, svg);
    else svgEl('circle', { cx: px, cy: py, r: 0.5 * fs, fill: col }, svg);
    const right = px < (PB.x0 + PB.x1) * 0.55;
    label(ctx, svg, right ? px + 1.0 * fs : px - 1.0 * fs, py - 0.7 * fs, `κ = ${fix(ctx, kap, 3)}`, fs, { anchor: right ? 'start' : 'end', size: 0.85, fill: col === cAllowed ? ink : col, weight: '600' });
    if (!narrow && !ctx.deterministic) label(ctx, svg, PB.x1, H - 0.4 * fs, ctx.text('den Punkt ziehen', 'drag the point'), fs, { anchor: 'end', size: 0.75, fill: muted });

    rDx.set(fix(ctx, dx, 3)); rDp.set(fix(ctx, dp, 3)); rK.set(fix(ctx, kap, 3));
    rV.set(fix(ctx, vh, 4)); rL.set(fix(ctx, lambdaStar(dx), 3));
    rG.set(`${fix(ctx, g, 3)} ħ²/(Δx)²  (λ = ${fix(ctx, lambdaOfMu(mu, dx), 3)} ħ/a²)`);
    rVer.set(verdictText(ver));
  };

  return {
    render(_frame, time) {
      const dt = time - lastTime;
      lastTime = time;
      if (dt > 0) {
        if (!packet) { packet = true; tPacket.set(true); ctx.announce(ctx.text('Gauß-Paket ein', 'Gaussian packet on')); }
        s += dt * S_RATE;
        if (s > S_MAX) s = -S_MAX;
        sT.set(s); fromPacket(); syncXY();
      }
      sSig.set(sigma); sMu.set(mu);
      paint();
    },
    destroy() {
      svg.removeEventListener('pointerdown', onDown); svg.removeEventListener('pointermove', onMove);
      svg.removeEventListener('pointerup', onUp); svg.removeEventListener('pointercancel', onUp);
      svg.remove();
    },
    info: () => {
      const kap = kappaOf(dx, dp);
      return { dx, dp, kappa: kap, vertexHeight: vertexHeight(kap), mu, g: parabola(mu, kap), lambdaStar: lambdaStar(dx), verdict: verdict(dx, dp), packet, sigma, t: s, packetProduct: gaussianProduct(sigma, s) };
    },
  };
}
