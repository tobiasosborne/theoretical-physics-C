// Kernel uncertainty: the numbers of lecture 9 (Unschärfe) that its two demos show,
// c06.demo.parabel and c06.demo.zwei. Test: web/tests/kernels/uncertainty.test.ts.
//
// Pure functions: no DOM, no clock. The only randomness is mulberry32, a seeded generator
// (the same algorithm as the harness's ctx.random, here restartable from a seed); everything
// drawn from it is a deterministic function of the seed.
//
// ── THE PARABOLA (vl09, eq:parabel, the minimisation after it, eq:allgunschaerfe) ─────────
// For hermitian A, B and real lambda, M = C^dag C with C = A + i lambda B is positive, and
//   f(lambda) = tr(rho M) = alpha + beta lambda^2 + gamma lambda >= 0,                (eq:parabel)
//   alpha = tr(rho A^2),  beta = tr(rho B^2),  gamma = tr(rho i[A,B]).
// For beta > 0: f'(lambda) = 2 beta lambda + gamma = 0 at lambda_* = -gamma/(2 beta), and
//   f(lambda_*) = alpha - gamma^2/(4 beta) >= 0;  times beta: eq:allgunschaerfe.
// Position and momentum (vl09, "Ort und Impuls"): A = p - <p>, B = x - <x>, so
//   alpha = (Delta p)^2, beta = (Delta x)^2, gamma = hbar (i[A,B] = hbar I).
// Dimensionless variables (the comment of fig_vl09_unschaerfe.tex):
//   mu = lambda (Delta x)^2 / hbar,  g = f (Delta x)^2 / hbar^2,  kappa = Delta x Delta p / hbar.
// Then f (Delta x)^2/hbar^2 = (Delta x Delta p/hbar)^2 + (lambda (Delta x)^2/hbar)^2
//                             + lambda (Delta x)^2/hbar, that is
//   g(mu) = mu^2 + mu + kappa^2,
// a family depending on kappa alone. g'(mu) = 2 mu + 1 = 0 at mu = -1/2, i.e.
// lambda_* (Delta x)^2 = -hbar/2, and g(-1/2) = 1/4 - 1/2 + kappa^2 = kappa^2 - 1/4.
// Positivity of the vertex is kappa >= 1/2: (Delta x)(Delta p) >= hbar/2 (eq:unschaerfe).
//
// Units of c06.demo.parabel: Delta x in a (an arbitrary length), Delta p in hbar/a, lambda in
// hbar/a^2 (f has the units of (Delta p)^2 = hbar^2/a^2, lambda (Delta x)^2 those of hbar).
// So lambda_* = -1/(2 (Delta x/a)^2) hbar/a^2.
//
// ── THE GAUSSIAN PACKET (vl08 eq:gausspaket; vl09, Beispiel "Wann gilt Gleichheit?") ────
// The free packet of width sigma, k0 = 0: position width sigma_t = sigma sqrt(1 + t^2/tau^2),
// tau = 2 m sigma^2/hbar, momentum width sigma_p = hbar/(2 sigma) for all t (eq:impulszeit),
//   Delta x Delta p = (hbar/2) sqrt(1 + t^2/tau^2).
// Kernel particle.ts has these in the units x in sigma0, p in hbar/sigma0, t in tau0 =
// 2 m sigma0^2/hbar, where tau = sigma^2 tau0. With a = sigma0 the parabel demo, whose time
// slider is s = t/tau of the packet itself, calls them with t = s tau = s sigma^2.
//
// ── TWO EXPERIMENTS (vl09, "Zwei Experimente an derselben Präparation", eq:varx, eq:varp) ─
// Each run prepares a fresh particle and makes one measurement. The position result of a
// run is distributed with density |Psi(x,t)|^2, a Gaussian of mean 0 and standard deviation
// sigma_t; the momentum result with |Phi(p)|^2, mean 0 and standard deviation sigma_p
// (particle.ts, freeDensity and momentumDensity, k0 = 0, centre 0).
// One standard normal number from two uniforms (Box and Muller): for u1 in (0, 1], u2 in [0, 1),
//   z0 = sqrt(-2 ln u1) cos(2 pi u2),  z1 = sqrt(-2 ln u1) sin(2 pi u2)
// are independent standard normal; the test checks the transform at hand-computed points and
// the moments of 200 000 samples. A result is then x = sigma_t z0, or p = sigma_p z0.
// The record of N results v_1..v_N is described by its sample mean and its sample standard
// deviation, eq:varx (variance = second moment minus squared mean) applied to the record:
//   mean = (1/N) sum v_i,   s = sqrt( (1/N) sum v_i^2 - mean^2 ).
// (The 1/N form, not 1/(N-1): the standard deviation of the recorded list itself.)
import { momentumWidth, spreadTime, spreadWidth, widthProduct } from './particle';

// ── the parabola ─────────────────────────────────────────────────────────────────────────
/** f(lambda) = alpha + beta lambda^2 + gamma lambda (eq:parabel) */
export function fGeneral(lambda: number, alpha: number, beta: number, gamma: number): number {
  return alpha + beta * lambda * lambda + gamma * lambda;
}
/** lambda_* = -gamma/(2 beta), beta > 0 */
export function lambdaStarGeneral(beta: number, gamma: number): number { return -gamma / (2 * beta); }
/** f(lambda_*) = alpha - gamma^2/(4 beta), beta > 0 */
export function fMin(alpha: number, beta: number, gamma: number): number { return alpha - (gamma * gamma) / (4 * beta); }

/** kappa = Delta x Delta p / hbar (Delta x in a, Delta p in hbar/a) */
export function kappaOf(dx: number, dp: number): number { return dx * dp; }
/** g(mu) = mu^2 + mu + kappa^2 */
export function parabola(mu: number, kappa: number): number { return mu * mu + mu + kappa * kappa; }
/** the vertex of g: mu = -1/2 */
export const VERTEX_MU = -0.5;
/** the height of the vertex, kappa^2 - 1/4 */
export function vertexHeight(kappa: number): number { return kappa * kappa - 0.25; }
/** lambda in units hbar/a^2 from mu: lambda = mu hbar/(Delta x)^2 */
export function lambdaOfMu(mu: number, dx: number): number { return mu / (dx * dx); }
/** lambda_* = -hbar/(2 (Delta x)^2), in units hbar/a^2 */
export function lambdaStar(dx: number): number { return lambdaOfMu(VERTEX_MU, dx); }

export type Verdict = 'allowed' | 'equality' | 'forbidden';
/** relative tolerance for kappa = 1/2: products of slider values like 1.25 * 0.4 are not exact in binary */
const EQ_TOL = 1e-12;
/** where (Delta x, Delta p) lies: above the hyperbola, on it, or below it (no state) */
export function verdict(dx: number, dp: number): Verdict {
  const d = kappaOf(dx, dp) - 0.5;
  if (Math.abs(d) <= EQ_TOL) return 'equality';
  return d > 0 ? 'allowed' : 'forbidden';
}
/** is (Delta x, Delta p) the pair of some state: Delta x Delta p >= hbar/2 */
export function allowed(dx: number, dp: number): boolean { return verdict(dx, dp) !== 'forbidden'; }
/** the hyperbola Delta x Delta p = hbar/2: Delta p a/hbar = 1/(2 Delta x/a) */
export function hyperbola(dx: number): number { return 0.5 / dx; }

// ── the Gaussian packet in the (Delta x, Delta p) plane ──────────────────────────────────
/** (Delta x, Delta p) of the free Gaussian packet of width sigma (in a) at s = t/tau */
export function gaussianPoint(sigma: number, s: number): { dx: number; dp: number } {
  return { dx: spreadWidth(sigma, s * spreadTime(sigma)), dp: momentumWidth(sigma) };
}
/** its product kappa = (1/2) sqrt(1 + s^2) */
export function gaussianProduct(sigma: number, s: number): number { return widthProduct(sigma, s * spreadTime(sigma)); }
/** the prediction for the two-experiment demo (units of particle.ts): (1/2) sqrt(1 + t^2/tau^2), tau = sigma^2 */
export function predictedProduct(sigma: number, t: number): number { return widthProduct(sigma, t); }

// ── randomness ───────────────────────────────────────────────────────────────────────────
/** mulberry32: a small seeded generator of uniform numbers in [0, 1) */
export function mulberry32(seed: number): () => number {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0; // tpc-lint: allow(mulberry32 state increment, not a colour)
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
/** Box-Muller: two independent standard normal numbers from u1 in (0, 1], u2 in [0, 1) */
export function boxMuller(u1: number, u2: number): [number, number] {
  const r = Math.sqrt(-2 * Math.log(u1));
  return [r * Math.cos(2 * Math.PI * u2), r * Math.sin(2 * Math.PI * u2)];
}
/** one standard normal number from a generator of [0, 1): uses two uniforms, keeps z0 */
export function standardNormal(rand: () => number): number {
  const u1 = 1 - rand();          // (0, 1]: the logarithm stays finite
  return boxMuller(u1, rand())[0];
}
/** the result of one position measurement on a freshly prepared packet (sigma, t; centre 0, k0 = 0) */
export function samplePosition(rand: () => number, sigma: number, t: number): number { return spreadWidth(sigma, t) * standardNormal(rand); }
/** the result of one momentum measurement on a freshly prepared packet (sigma; centre 0, k0 = 0) */
export function sampleMomentum(rand: () => number, sigma: number): number { return momentumWidth(sigma) * standardNormal(rand); }

// ── the statistics of a record ───────────────────────────────────────────────────────────
/** running sums of a record: N, sum of v, sum of v^2 */
export interface Sums { readonly n: number; readonly s1: number; readonly s2: number }
export const EMPTY: Sums = { n: 0, s1: 0, s2: 0 };
export function addSample(r: Sums, v: number): Sums { return { n: r.n + 1, s1: r.s1 + v, s2: r.s2 + v * v }; }
export interface Stats { n: number; mean: number; sd: number }
/** mean and s = sqrt(mean of squares - square of mean) (eq:varx applied to the record); NaN for N = 0 */
export function statsOf(r: Sums): Stats {
  if (r.n === 0) return { n: 0, mean: Number.NaN, sd: Number.NaN };
  const mean = r.s1 / r.n;
  // rounding can make the difference a tiny negative number for a record of equal values
  return { n: r.n, mean, sd: Math.sqrt(Math.max(0, r.s2 / r.n - mean * mean)) };
}
/** the same from a list of values */
export function recordStats(values: readonly number[]): Stats { return statsOf(values.reduce(addSample, EMPTY)); }
/** the product of the two sample standard deviations, in units of hbar (x in sigma0, p in hbar/sigma0) */
export function sdProduct(sx: number, sp: number): number { return sx * sp; }
