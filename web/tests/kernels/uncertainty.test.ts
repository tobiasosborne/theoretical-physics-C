// Test of web/src/kernels/uncertainty.ts (lecture 9, Unschärfe) against values derived by hand
// or by brute force, independently of the kernel's closed forms, and the default states of
// c06.demo.parabel and c06.demo.zwei against the numbers of fig_vl09_unschaerfe and the lecture.
import { describe, expect, it } from 'vitest';
import {
  addSample, allowed, boxMuller, EMPTY, fGeneral, fMin, gaussianPoint, gaussianProduct, hyperbola, kappaOf, lambdaStar, lambdaStarGeneral,
  mulberry32, parabola, predictedProduct, recordStats, sampleMomentum, samplePosition, sdProduct, statsOf, VERTEX_MU, verdict, vertexHeight,
} from '../../src/kernels/uncertainty';
import { DEFAULTS as PARABEL } from '../../src/demos/c06.demo.parabel';
import { DEFAULTS as ZWEI } from '../../src/demos/c06.demo.zwei';

describe('the parabola of eq:parabel', () => {
  it('vertex heights of the figure: 0.75, 0, -0.1875 for kappa = 1, 1/2, 1/4', () => {
    // kappa^2 - 1/4 by hand: 1 - 0.25, 0.25 - 0.25, 0.0625 - 0.25
    expect(vertexHeight(1)).toBe(0.75);
    expect(vertexHeight(0.5)).toBe(0);
    expect(vertexHeight(0.25)).toBe(-0.1875);
    for (const k of [1, 0.5, 0.25]) expect(parabola(VERTEX_MU, k)).toBe(vertexHeight(k));
  });
  it('g(mu) is f(lambda) (Delta x)^2/hbar^2 with alpha = (Delta p)^2, beta = (Delta x)^2, gamma = hbar', () => {
    for (const [dx, dp, lam] of [[1, 0.5, -0.3], [2, 0.7, 0.4], [0.6, 1.3, -2.1]]) {
      const mu = lam * dx * dx;
      expect(parabola(mu, dx * dp)).toBeCloseTo(fGeneral(lam, dp * dp, dx * dx, 1) * dx * dx, 12);
    }
  });
  it('the minimum of f found by a brute-force scan agrees with alpha - gamma^2/4 beta at lambda_* = -gamma/2 beta', () => {
    for (const [a, b, g] of [[2, 1, 1], [0.25, 4, -3], [1.5, 0.3, 2], [0.1, 2, 0.9]]) {
      let best = Infinity, at = NaN;
      for (let i = 0; i <= 200000; i++) { const l = -10 + (20 * i) / 200000; const v = fGeneral(l, a, b, g); if (v < best) { best = v; at = l; } }
      expect(Math.abs(at - lambdaStarGeneral(b, g))).toBeLessThan(2e-4);
      expect(best).toBeCloseTo(fMin(a, b, g), 6);
    }
  });
  it('lambda_* (Delta x)^2 = -hbar/2', () => {
    for (const dx of [0.5, 1, 2]) expect(lambdaStar(dx) * dx * dx).toBe(-0.5);
    expect(lambdaStar(1)).toBe(lambdaStarGeneral(1, 1));
  });
  it('verdict: above, on and below the hyperbola', () => {
    expect(verdict(1, 1)).toBe('allowed');
    expect(verdict(1, 0.5)).toBe('equality');
    expect(verdict(1.25, 0.4)).toBe('equality');     // 1.25 * 0.4 in binary
    expect(verdict(1, 0.25)).toBe('forbidden');
    expect(allowed(0.5, 1)).toBe(true);
    expect(allowed(0.5, 0.99)).toBe(false);
    expect(hyperbola(2)).toBe(0.25);
  });
});

describe('the Gaussian packet of lecture 8', () => {
  it('lies on the hyperbola at t = 0 for every width', () => {
    for (const s of [0.3, 0.5, 1, 2, 2.5]) {
      const g = gaussianPoint(s, 0);
      expect(g.dx).toBe(s);
      expect(g.dp).toBe(1 / (2 * s));
      expect(verdict(g.dx, g.dp)).toBe('equality');
    }
  });
  it('the product is sqrt(2)/2 at t = tau and moves only in Delta x', () => {
    for (const s of [0.5, 1, 2]) {
      expect(gaussianProduct(s, 1)).toBeCloseTo(Math.SQRT2 / 2, 14);
      expect(gaussianPoint(s, 1).dp).toBe(gaussianPoint(s, 0).dp);
      expect(gaussianPoint(s, -1).dx).toBe(gaussianPoint(s, 1).dx);
    }
    // the two-experiment demo's units: tau = sigma^2 tau0
    expect(predictedProduct(1, 1)).toBeCloseTo(Math.SQRT2 / 2, 14);
    expect(predictedProduct(2, 4)).toBeCloseTo(Math.SQRT2 / 2, 14);
    expect(predictedProduct(1, 0)).toBe(0.5);
  });
});

describe('sampling and the statistics of a record', () => {
  it('Box-Muller at hand-computed points', () => {
    // u1 = e^-2: sqrt(-2 ln u1) = 2; u2 = 1/8: cos = sin = sqrt(2)/2
    const [a, b] = boxMuller(Math.exp(-2), 1 / 8);
    expect(a).toBeCloseTo(Math.SQRT2, 14); expect(b).toBeCloseTo(Math.SQRT2, 14);
    // u1 = e^-1/2: radius 1; u2 = 1/4: (0, 1)
    const [c, d] = boxMuller(Math.exp(-0.5), 1 / 4);
    expect(c).toBeCloseTo(0, 14); expect(d).toBeCloseTo(1, 14);
    // u1 = 1: radius 0
    expect(boxMuller(1, 0.3).map(Math.abs)).toEqual([0, 0]);
  });
  it('record statistics of small lists checked by hand', () => {
    // [1, 2, 3, 4]: mean 2.5, mean of squares 7.5, s = sqrt(7.5 - 6.25) = sqrt(1.25)
    const r = recordStats([1, 2, 3, 4]);
    expect(r.n).toBe(4); expect(r.mean).toBe(2.5); expect(r.sd).toBeCloseTo(Math.sqrt(1.25), 14);
    expect(recordStats([-1, 1])).toEqual({ n: 2, mean: 0, sd: 1 });
    expect(recordStats([3, 3, 3]).sd).toBe(0);
    expect(Number.isNaN(statsOf(EMPTY).sd)).toBe(true);
    expect(statsOf(addSample(addSample(EMPTY, 2), 4))).toEqual({ n: 2, mean: 3, sd: 1 });
    expect(sdProduct(0.5, 3)).toBe(1.5);
  });
  it('200 000 samples with a fixed seed have sample sd within 1 % of sigma_t and sigma_p', () => {
    for (const [sigma, t] of [[1, 0], [1, 1], [0.5, 2], [2, 0.5]]) {
      const sigmaT = sigma * Math.sqrt(1 + (t / (sigma * sigma)) ** 2), sigmaP = 1 / (2 * sigma);   // vl08, by hand
      const rx = mulberry32(12345), rp = mulberry32(67890);
      let sx = EMPTY, sp = EMPTY;
      for (let i = 0; i < 200000; i++) { sx = addSample(sx, samplePosition(rx, sigma, t)); sp = addSample(sp, sampleMomentum(rp, sigma)); }
      const a = statsOf(sx), b = statsOf(sp);
      expect(Math.abs(a.sd / sigmaT - 1)).toBeLessThan(0.01);
      expect(Math.abs(b.sd / sigmaP - 1)).toBeLessThan(0.01);
      expect(Math.abs(a.mean)).toBeLessThan(0.01 * sigmaT);
      expect(Math.abs(b.mean)).toBeLessThan(0.01 * sigmaP);
      expect(Math.abs(sdProduct(a.sd, b.sd) / predictedProduct(sigma, t) - 1)).toBeLessThan(0.02);
    }
  });
  it('the generator replays from its seed', () => {
    const a = mulberry32(7), b = mulberry32(7);
    for (let i = 0; i < 10; i++) expect(a()).toBe(b());
  });
});

describe('c06 demos at their default state show the figure\'s middle numbers', () => {
  it('c06.demo.parabel: Delta x = a, Delta p = hbar/2a, kappa = 1/2, vertex height 0, mu = -1/2', () => {
    expect(PARABEL.dx).toBe(1); expect(PARABEL.dp).toBe(0.5); expect(PARABEL.mu).toBe(-0.5); expect(PARABEL.packet).toBe(false);
    const k = kappaOf(PARABEL.dx, PARABEL.dp);
    expect(k).toBe(0.5);
    expect(vertexHeight(k)).toBe(0);
    expect(parabola(PARABEL.mu, k)).toBe(0);
    expect(verdict(PARABEL.dx, PARABEL.dp)).toBe('equality');
    const g = gaussianPoint(PARABEL.sigma, PARABEL.s);
    expect([g.dx, g.dp]).toEqual([1, 0.5]);
  });
  it('c06.demo.zwei: sigma = sigma0, t = 0, prediction hbar/2', () => {
    expect(ZWEI.sigma).toBe(1); expect(ZWEI.t).toBe(0); expect(ZWEI.runs).toBe(400);
    expect(predictedProduct(ZWEI.sigma, ZWEI.t)).toBe(0.5);
    expect(vertexHeight(predictedProduct(ZWEI.sigma, ZWEI.t))).toBe(0);
  });
});
