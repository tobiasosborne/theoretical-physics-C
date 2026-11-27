// c06.demo.zwei: two separate experiments on the same preparation (vl09, "Zwei Experimente an
// derselben Präparation" and "Was die Ungleichung sagt, und was nicht"). 2D, SVG on the plate;
// animated.
//
// The preparation is the free Gaussian packet of vl08 (centre 0, k0 = 0) of width sigma, measured
// a time t after the preparation. LEFT, experiment 1: every run prepares a fresh particle and
// measures its position, nothing else; the result goes into a histogram under |Psi(x,t)|^2.
// RIGHT, experiment 2: every run prepares a fresh particle and measures its momentum, nothing
// else; histogram under |Phi(p)|^2. The procedure is drawn at the top of each half
// (prepare -> measure position -> record, prepare -> measure momentum -> record); while the runs
// are slow, each run is a dot that leaves that experiment's source, ends at that experiment's
// detector, and its result drops into the record. No particle ever passes through both halves.
// Below each histogram: N, the sample mean and the sample standard deviation s of the record
// (s = sqrt(mean of squares - square of mean), eq:varx applied to the recorded list; kernel
// statsOf). At the bottom: the product s_x s_p in units of hbar next to the prediction of the
// lecture, (1/2) sqrt(1 + t^2/tau^2) with tau = sigma^2 tau0 (Beispiel "Wann gilt Gleichheit?").
// With few runs the product scatters and can fall below 1/2; that is the statistics of a finite
// record and is shown as it is.
//
// A new preparation (sigma or t changed) is a new pair of experiments: both records are cleared.
// PLAY runs both experiments, each with its own fresh particles and its own random stream: 2 runs
// per second each for 3 seconds, then the rate doubles every 0.8 seconds up to 4000 per second (a
// drawing choice). Dots are drawn while the rate is at most 30 per second.
//
// Units (kernel particle.ts): x in sigma0, p in hbar/sigma0, t in tau0 = 2 m sigma0^2/hbar. Bins
// are fixed in these units (0.25 sigma0 and 0.1 hbar/sigma0), so a wider distribution covers more
// bins; the bars show count/(N bin width), the empirical density, on the scale of the curve. Randomness: mulberry32 streams seeded from ctx.seed (kernel uncertainty.ts), one per
// experiment; the samples are Box-Muller normals scaled by sigma_t and sigma_p.
// Every number shown is an input, a count, or computed by web/src/kernels/{particle,uncertainty}.ts.
// Default state (the poster): sigma = sigma0, t = 0, 400 runs recorded in each experiment.
import type { DemoContext, DemoInstance, DemoMeta } from '../demo/types';
import { freeDensity, momentumDensity, momentumWidth, spreadTime, spreadWidth } from '../kernels/particle';
import { addSample, EMPTY, mulberry32, predictedProduct, sampleMomentum, samplePosition, sdProduct, statsOf, type Sums } from '../kernels/uncertainty';
import { ensureStyle, fix, int, num, svgEl } from './c03/common';
import { label, pathD, scale } from './c03/plot';

export const meta: DemoMeta = { animated: true, aspect: 1.65, surface: 'plate' };

/** the default state (the poster); the kernel test reads it */
export const DEFAULTS = { sigma: 1, t: 0, runs: 400 } as const;

const MAX_RUNS = 2_000_000;
const SLOW = 2, SLOW_FOR = 3, DOUBLE_EVERY = 0.8, FAST = 4000, DOTS_UP_TO = 30, FLIGHT = 0.9;

interface Exp {
  kind: 'x' | 'p';
  span: number; bin: number;
  counts: Int32Array; out: number;
  sums: Sums;
  rand: () => number;
  acc: number;
  last: number | null;
  flights: Array<{ born: number; v: number | null }>;
}

export function mount(stage: HTMLElement, ctx: DemoContext): DemoInstance {
  ensureStyle();
  const svg = svgEl('svg', { 'aria-hidden': 'true' });
  svg.style.position = 'absolute'; svg.style.inset = '0'; svg.style.width = '100%'; svg.style.height = '100%';
  stage.append(svg);

  const p = ctx.params;
  const clamp = (v: number, lo: number, hi: number) => Math.max(lo, Math.min(hi, v));
  const par = (key: string, d: number) => { const v = Number(p[key] ?? d); return Number.isFinite(v) ? v : d; };
  let sigma = clamp(par('sigma', DEFAULTS.sigma), 0.5, 2), t = clamp(par('t', DEFAULTS.t), 0, 2);
  const initialRuns = clamp(Math.round(par('runs', DEFAULTS.runs)), 0, 100000);

  const make = (kind: 'x' | 'p', seed: number): Exp => {
    const span = kind === 'x' ? 8 : 3.5, bin = kind === 'x' ? 0.25 : 0.1;
    return { kind, span, bin, counts: new Int32Array(Math.round((2 * span) / bin)), out: 0, sums: EMPTY, rand: mulberry32(seed), acc: kind === 'x' ? 0 : 0.5, last: null, flights: [] };
  };
  // one stream per experiment: the two experiments share nothing but the preparation procedure
  const EX = make('x', ctx.seed * 1000 + 1), EP = make('p', ctx.seed * 1000 + 2);
  const sample = (e: Exp) => (e.kind === 'x' ? samplePosition(e.rand, sigma, t) : sampleMomentum(e.rand, sigma));
  const record = (e: Exp, v: number) => {
    if (e.sums.n >= MAX_RUNS) return;
    e.sums = addSample(e.sums, v);
    const i = Math.floor((v + e.span) / e.bin);
    if (i >= 0 && i < e.counts.length) e.counts[i] += 1; else e.out += 1;
    e.last = v;
  };
  const runNow = (e: Exp, n: number) => { for (let i = 0; i < n; i++) record(e, sample(e)); };
  const clear = (e: Exp) => { e.counts.fill(0); e.out = 0; e.sums = EMPTY; e.last = null; e.flights = []; e.acc = e.kind === 'x' ? 0 : 0.5; };
  runNow(EX, initialRuns); runNow(EP, initialRuns);

  let lastTime = 0, playT = 0, cleared = false;
  const newPreparation = () => {
    clear(EX); clear(EP); playT = 0; cleared = true;
    ctx.announce(ctx.text('Neue Präparation, also zwei neue Experimente: beide Aufzeichnungen gelöscht', 'New preparation, so two new experiments: both records cleared'));
  };

  ctx.ui.slider({
    label: ctx.text('Breite σ des präparierten Pakets in Einheiten von σ₀', 'width σ of the prepared packet in units of σ₀'),
    labelHtml: '<math><mi>σ</mi><mo>/</mo><msub><mi>σ</mi><mn>0</mn></msub></math>',
    min: 0.5, max: 2, step: 0.05, value: sigma, primary: true, format: (v) => fix(ctx, v, 2),
    onInput: (v) => { sigma = v; newPreparation(); },
  });
  ctx.ui.slider({
    label: ctx.text('Zeit t zwischen Präparation und Messung, in Einheiten von τ₀ = 2mσ₀²/ħ', 'time t between preparation and measurement, in units of τ₀ = 2mσ₀²/ħ'),
    labelHtml: '<math><mi>t</mi><mo>/</mo><msub><mi>τ</mi><mn>0</mn></msub></math>',
    min: 0, max: 2, step: 0.05, value: t, format: (v) => fix(ctx, v, 2),
    onInput: (v) => { t = v; newPreparation(); },
  });
  const after = () => { cleared = false; };
  ctx.ui.button(ctx.text('+1 Ort', '+1 position'), () => { after(); runNow(EX, 1); ctx.announce(ctx.text(`neues Teilchen präpariert, Ort gemessen: x = ${fix(ctx, EX.last!, 2)} σ₀`, `new particle prepared, position measured: x = ${fix(ctx, EX.last!, 2)} σ₀`)); });
  ctx.ui.button(ctx.text('+1 Impuls', '+1 momentum'), () => { after(); runNow(EP, 1); ctx.announce(ctx.text(`neues Teilchen präpariert, Impuls gemessen: p = ${fix(ctx, EP.last!, 2)} ħ/σ₀`, `new particle prepared, momentum measured: p = ${fix(ctx, EP.last!, 2)} ħ/σ₀`)); });
  ctx.ui.button(ctx.text('+1000 je Experiment', '+1000 each'), () => { after(); runNow(EX, 1000); runNow(EP, 1000); ctx.announce(ctx.text('je 1000 neue Durchgänge', '1000 new runs in each experiment')); });
  ctx.ui.button(ctx.text('Zurücksetzen', 'Reset'), () => { clear(EX); clear(EP); playT = 0; cleared = false; ctx.announce(ctx.text('beide Aufzeichnungen gelöscht', 'both records cleared')); });
  const rX = ctx.ui.readout(ctx.text('Ortsexperiment: N, Mittelwert, Standardabweichung', 'position experiment: N, mean, standard deviation'), '<math><msub><mi>s</mi><mi>x</mi></msub></math>');
  const rP = ctx.ui.readout(ctx.text('Impulsexperiment: N, Mittelwert, Standardabweichung', 'momentum experiment: N, mean, standard deviation'), '<math><msub><mi>s</mi><mi>p</mi></msub></math>');
  const rProd = ctx.ui.readout(ctx.text('Produkt der Standardabweichungen in Einheiten von ħ, und die Vorhersage', 'product of the standard deviations in units of ħ, and the prediction'), '<math><msub><mi>s</mi><mi>x</mi></msub><msub><mi>s</mi><mi>p</mi></msub><mo>/</mo><mi>ħ</mi></math>');

  const statLine = (e: Exp) => {
    const s = statsOf(e.sums);
    const u = e.kind === 'x' ? 'σ₀' : 'ħ/σ₀', v = e.kind === 'x' ? 'x' : 'p';
    if (s.n === 0) return `N = 0`;
    return `N = ${int(ctx, s.n)},\u2003${v}̄ = ${fix(ctx, s.mean, 3)} ${u},\u2003s${e.kind === 'x' ? 'ₓ' : 'ₚ'} = ${fix(ctx, s.sd, 3)} ${u}`;
  };

  const advance = (dt: number, now: number) => {
    playT += dt;
    const rate = playT < SLOW_FOR ? SLOW : Math.min(FAST, SLOW * Math.pow(2, (playT - SLOW_FOR) / DOUBLE_EVERY));
    const dots = rate <= DOTS_UP_TO && !ctx.reducedMotion;
    for (const e of [EX, EP]) {
      e.acc += rate * dt;
      const n = Math.floor(e.acc);
      e.acc -= n;
      if (dots) for (let i = 0; i < n; i++) e.flights.push({ born: now - (i * dt) / Math.max(1, n), v: null });
      else {
        // fast: the dots in flight land at once, then the runs are recorded directly
        for (const f of e.flights) record(e, f.v ?? sample(e));
        e.flights = [];
        runNow(e, n);
      }
    }
    if (n0(EX) + n0(EP) > 0) cleared = false;
  };
  const n0 = (e: Exp) => e.sums.n + e.flights.length;
  const land = (now: number) => {
    for (const e of [EX, EP]) {
      const keep: typeof e.flights = [];
      for (const f of e.flights) {
        const age = (now - f.born) / FLIGHT;
        if (age >= 0.5 && f.v === null) f.v = sample(e);     // the detector answers
        if (age >= 1) record(e, f.v!); else keep.push(f);
      }
      e.flights = keep;
    }
  };

  const paint = (now: number) => {
    const k = ctx.tokens;
    let box = stage.getBoundingClientRect();
    const narrow = !p.stage && box.width > 0 && box.width < 560;
    const want = narrow ? '0.56' : String(meta.aspect);
    if (!p.stage && stage.style.aspectRatio !== want) { stage.style.aspectRatio = want; box = stage.getBoundingClientRect(); }
    const W = Math.max(260, box.width), H = Math.max(160, box.height);
    const fs = Math.min(k.font('label').sizePx, W / (narrow ? 27 : 52));
    svg.setAttribute('viewBox', `0 0 ${W} ${H}`);
    svg.replaceChildren();
    const ink = k.color('plate-ink'), muted = k.color('plate-muted'), rule = k.color('plate-rule'), plate = k.color('plate');
    const line = (x1: number, y1: number, x2: number, y2: number, stroke: string, w: number, extra: Record<string, string | number> = {}) =>
      svgEl('line', { x1, y1, x2, y2, stroke, 'stroke-width': w, ...extra }, svg);
    svgEl('rect', { x: 0, y: 0, width: W, height: H, fill: plate }, svg);

    // the preparation procedure, common to both experiments
    const prepA = ctx.text('Präparierverfahren: freies Gauß-Paket', 'Preparation: free Gaussian packet');
    const prepB = ctx.text(`σ = ${fix(ctx, sigma, 2)} σ₀, gemessen ${fix(ctx, t, 2)} τ₀ nach der Präparation`, `σ = ${fix(ctx, sigma, 2)} σ₀, measured ${fix(ctx, t, 2)} τ₀ after the preparation`);
    const each = ctx.text('Jeder Durchgang: ein neu präpariertes Teilchen, genau eine Messung', 'Each run: a freshly prepared particle, exactly one measurement');
    if (narrow) {
      label(ctx, svg, W / 2, 1.2 * fs, prepA, fs, { anchor: 'middle', size: 0.9, weight: '600' });
      label(ctx, svg, W / 2, 2.3 * fs, prepB, fs, { anchor: 'middle', size: 0.85 });
      label(ctx, svg, W / 2, 3.4 * fs, each, fs, { anchor: 'middle', size: 0.78, fill: muted });
    } else {
      label(ctx, svg, W / 2, 1.3 * fs, `${prepA}, ${prepB}`, fs, { anchor: 'middle', size: 0.9, weight: '600' });
      label(ctx, svg, W / 2, 2.5 * fs, each, fs, { anchor: 'middle', size: 0.8, fill: muted });
    }

    const bottom = narrow ? 3.2 * fs : 2.6 * fs;
    const top = (narrow ? 4.4 : 3.5) * fs;
    const halves = narrow
      ? [{ x0: 0.8 * fs, x1: W - 0.8 * fs, y0: top, y1: top + (H - top - bottom) / 2 - 0.4 * fs }, { x0: 0.8 * fs, x1: W - 0.8 * fs, y0: top + (H - top - bottom) / 2 + 0.4 * fs, y1: H - bottom }]
      : [{ x0: 0.8 * fs, x1: W / 2 - 1.2 * fs, y0: top, y1: H - bottom }, { x0: W / 2 + 1.2 * fs, x1: W - 0.8 * fs, y0: top, y1: H - bottom }];
    if (!narrow) line(W / 2, top + 0.4 * fs, W / 2, H - bottom - 0.4 * fs, rule, k.stroke('thin'));
    else line(halves[0].x0, (halves[0].y1 + halves[1].y0) / 2, halves[0].x1, (halves[0].y1 + halves[1].y0) / 2, rule, k.stroke('thin'));

    const drawExp = (e: Exp, h: typeof halves[0], col: string) => {
      const isX = e.kind === 'x';
      // title and the procedure row
      label(ctx, svg, h.x0, h.y0 + 0.9 * fs, isX ? ctx.text('Experiment 1: nur der Ort', 'Experiment 1: position only') : ctx.text('Experiment 2: nur der Impuls', 'Experiment 2: momentum only'), fs, { size: 0.95, weight: '600', fill: col });
      const steps = [ctx.text('präparieren', 'prepare'), isX ? ctx.text('Ort messen', 'measure position') : ctx.text('Impuls messen', 'measure momentum'), ctx.text('notieren', 'record')];
      const rowY = h.y0 + 2.0 * fs, bh = 1.6 * fs;
      const gapA = 1.6 * fs;
      const bw = (h.x1 - h.x0 - 2 * gapA) / 3;
      const bx = (i: number) => h.x0 + i * (bw + gapA);
      steps.forEach((s, i) => {
        svgEl('rect', { x: bx(i), y: rowY, width: bw, height: bh, rx: 0.3 * fs, fill: plate, stroke: i === 1 ? col : muted, 'stroke-width': i === 1 ? k.stroke('regular') : k.stroke('thin') }, svg);
        label(ctx, svg, bx(i) + bw / 2, rowY + bh / 2 + 0.33 * fs, s, fs, { anchor: 'middle', size: narrow ? 0.78 : 0.85, halo: false, fill: i === 1 ? col : ink });
        if (i < 2) {
          const ax0 = bx(i) + bw + 0.2 * fs, ax1 = bx(i + 1) - 0.25 * fs, ay = rowY + bh / 2;
          line(ax0, ay, ax1 - 0.3 * fs, ay, muted, k.stroke('thin'));
          svgEl('path', { d: `M ${ax1} ${ay} l ${-0.55 * fs} ${-0.3 * fs} l 0 ${0.6 * fs} Z`, fill: muted }, svg);
        }
      });
      // histogram area
      const hx0 = h.x0 + 0.4 * fs, hx1 = h.x1 - 0.4 * fs;
      const statsY = h.y1 - 0.4 * fs;
      const base = statsY - 2.5 * fs, hTop = rowY + bh + 1.6 * fs;
      // vertical scale: 1.3 times the peak of the current density (the bins are fixed, the height is not)
      const peak = isX ? freeDensity(0, t, sigma, 0, 0) : momentumDensity(0, sigma, 0);
      const sx = scale('lin', -e.span, e.span, hx0, hx1), sy = scale('lin', 0, 1.3 * peak, base, hTop);
      const n = e.sums.n;
      // bars: count / (N bin) is the empirical density, to be compared with the curve
      if (n > 0) {
        for (let i = 0; i < e.counts.length; i++) {
          const c = e.counts[i];
          if (!c) continue;
          const d = c / (n * e.bin);
          const xa = sx(-e.span + i * e.bin), xb = sx(-e.span + (i + 1) * e.bin);
          const ya = Math.max(hTop, sy(d));
          svgEl('rect', { x: xa + 0.3, y: ya, width: Math.max(0.5, xb - xa - 0.6), height: base - ya, fill: col, 'fill-opacity': 0.32 }, svg);
        }
      }
      // the density of the preparation
      const pts: Array<[number, number]> = [];
      for (let i = 0; i <= 300; i++) {
        const v = -e.span + (2 * e.span * i) / 300;
        const d = isX ? freeDensity(v, t, sigma, 0, 0) : momentumDensity(v, sigma, 0);
        pts.push([sx(v), Math.max(hTop, sy(d))]);
      }
      svgEl('path', { d: pathD(pts), fill: 'none', stroke: col, 'stroke-width': k.stroke('state'), 'stroke-linejoin': 'round' }, svg);
      line(hx0, base, hx1, base, ink, k.stroke('thin'));
      const ticks = isX ? [-8, -4, 0, 4, 8] : [-3, -2, -1, 0, 1, 2, 3];
      for (const v of ticks) {
        line(sx(v), base, sx(v), base + 0.3 * fs, ink, k.stroke('hair'));
        label(ctx, svg, sx(v), base + 1.2 * fs, num(ctx, v, 0), fs, { anchor: 'middle', size: 0.8, fill: muted });
      }
      label(ctx, svg, hx1, base - 0.4 * fs, isX ? 'x/σ₀' : 'pσ₀/ħ', fs, { anchor: 'end', italic: true, size: 0.85 });
      label(ctx, svg, hx0, hTop + 0.2 * fs, isX ? '|Ψ(x,t)|²' : '|Φ(p)|²', fs, { size: 0.85, fill: col });
      // the drop from "record" to the histogram
      const recX = bx(2) + bw / 2;
      line(recX, rowY + bh, recX, rowY + bh + 0.9 * fs, rule, k.stroke('thin'), { 'stroke-dasharray': '2 2' });
      // flights: a fresh particle from this experiment's source to this experiment's detector;
      // the detector's answer drops from the record into its bin
      for (const f of e.flights) {
        const age = (now - f.born) / FLIGHT;
        if (age < 0) continue;
        if (age < 0.5) {
          const u = age / 0.5;
          const x = bx(0) + bw * 0.85 + u * (bx(1) + bw * 0.15 - bx(0) - bw * 0.85);
          svgEl('circle', { cx: x, cy: rowY + bh / 2, r: 0.32 * fs, fill: col }, svg);
        } else if (f.v !== null) {
          const u = (age - 0.5) / 0.5;
          const xt = sx(clamp(f.v, -e.span, e.span));
          const x = recX + u * (xt - recX), y = rowY + bh + u * (base - rowY - bh);
          svgEl('rect', { x: x - 0.12 * fs, y: y - 0.5 * fs, width: 0.24 * fs, height: 0.9 * fs, fill: col }, svg);
          if (u < 0.35) svgEl('rect', { x: bx(1), y: rowY, width: bw, height: bh, rx: 0.3 * fs, fill: col, 'fill-opacity': 0.18 * (1 - u / 0.35) }, svg);
        }
      }
      // the last result
      if (e.last !== null) {
        const xl = sx(clamp(e.last, -e.span, e.span));
        svgEl('path', { d: `M ${xl} ${base + 0.05 * fs} l ${-0.4 * fs} ${-0.7 * fs} l ${0.8 * fs} 0 Z`, fill: ink }, svg);
      }
      // stats
      label(ctx, svg, h.x0, statsY - 0.2 * fs, statLine(e), fs, { size: narrow ? 0.8 : 0.88 });
      if (e.out > 0) label(ctx, svg, hx1, hTop + 1.3 * fs, ctx.text(`${int(ctx, e.out)} außerhalb des Bildes (mitgezählt)`, `${int(ctx, e.out)} outside the window (counted)`), fs, { anchor: 'end', size: 0.75, fill: muted });
      const last = e.last === null ? '' : `${ctx.text('letzter Durchgang', 'last run')}: ${isX ? 'x' : 'p'} = ${fix(ctx, e.last, 2)}`;
      if (last) label(ctx, svg, hx1, hTop + 0.2 * fs, last, fs, { anchor: 'end', size: 0.8, fill: muted });
    };
    drawExp(EX, halves[0], k.color('q4'));
    drawExp(EP, halves[1], k.color('effect'));

    // the product of the two experiments
    const sxs = statsOf(EX.sums), sps = statsOf(EP.sums);
    const pred = predictedProduct(sigma, t);
    const prod = sxs.n > 1 && sps.n > 1 ? sdProduct(sxs.sd, sps.sd) : NaN;
    const prodTxt = Number.isFinite(prod) ? `${fix(ctx, prod, 3)} ħ` : '–';
    const yb = H - (narrow ? 1.8 : 0.9) * fs;
    const msg = cleared
      ? ctx.text('Neue Präparation, also zwei neue Experimente: Aufzeichnungen gelöscht', 'New preparation, so two new experiments: records cleared')
      : `sₓ · sₚ = ${prodTxt}\u2003\u2003${ctx.text('Vorhersage', 'prediction')} ½√(1 + t²/τ²) ħ = ${fix(ctx, pred, 3)} ħ\u2003\u2003${ctx.text('Schranke', 'bound')} ħ/2`;
    if (narrow && !cleared) {
      label(ctx, svg, W / 2, yb, `sₓ · sₚ = ${prodTxt}`, fs, { anchor: 'middle', weight: '600', size: 0.95 });
      label(ctx, svg, W / 2, yb + 1.25 * fs, `${ctx.text('Vorhersage', 'prediction')} ½√(1 + t²/τ²) ħ = ${fix(ctx, pred, 3)} ħ`, fs, { anchor: 'middle', size: 0.82, fill: muted });
    } else label(ctx, svg, W / 2, yb, msg, fs, { anchor: 'middle', weight: cleared ? '400' : '600', size: 0.95, fill: cleared ? muted : ink });

    const fmtS = (e: Exp) => { const s = statsOf(e.sums); return s.n === 0 ? 'N = 0' : `N = ${int(ctx, s.n)}, ${ctx.text('Mittel', 'mean')} ${fix(ctx, s.mean, 3)}, s = ${fix(ctx, s.sd, 3)}`; };
    rX.set(fmtS(EX)); rP.set(fmtS(EP));
    rProd.set(`${Number.isFinite(prod) ? fix(ctx, prod, 3) : '–'} (${ctx.text('Vorhersage', 'prediction')} ${fix(ctx, pred, 3)})`);
  };

  return {
    render(_frame, time) {
      const dt = time - lastTime;
      lastTime = time;
      if (dt > 0) advance(dt, time);
      land(time);
      paint(time);
    },
    destroy() { svg.remove(); },
    info: () => {
      const sx = statsOf(EX.sums), sp = statsOf(EP.sums);
      return {
        sigma, t, tau: spreadTime(sigma), sigmaT: spreadWidth(sigma, t), sigmaP: momentumWidth(sigma),
        nX: sx.n, meanX: sx.mean, sdX: sx.sd, outX: EX.out, nP: sp.n, meanP: sp.mean, sdP: sp.sd, outP: EP.out,
        inFlight: EX.flights.length + EP.flights.length,
        product: sx.n > 1 && sp.n > 1 ? sdProduct(sx.sd, sp.sd) : Number.NaN, predicted: predictedProduct(sigma, t), cleared,
      };
    },
  };
}
