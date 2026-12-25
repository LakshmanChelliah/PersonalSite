// Procedural, stylised Nissan 350Z (Z33) point cloud for ASCII rendering. Original geometry, no third-party model.
function lerpTable(t, x) { // piecewise-linear through [[x,y],...] with smoothstep easing
  if (x <= t[0][0]) return t[0][1];
  for (let i = 1; i < t.length; i++) if (x <= t[i][0]) { const [x0, y0] = t[i - 1], [x1, y1] = t[i]; let k = (x - x0) / (x1 - x0); k = k * k * (3 - 2 * k); return y0 + (y1 - y0) * k; }
  return t[t.length - 1][1];
}
const sp = (v, e) => Math.sign(v) * Math.pow(Math.abs(v), e);
export function buildZ33() {
  const P = [], N = [], M = [];
  const AX = [-1.32, 1.33], WR = 0.33;
  const TOP = [[-2.15, 0.50], [-2.02, 0.62], [-1.7, 0.71], [-1.3, 0.79], [-0.55, 0.86], [0.2, 0.88], [1.0, 0.91], [1.6, 0.95], [2.0, 0.93], [2.15, 0.82]];
  const BOT = [[-2.15, 0.26], [-1.9, 0.17], [1.9, 0.17], [2.15, 0.3]];
  const HW = [[-2.15, 0.62], [-1.95, 0.80], [-1.32, 0.91], [-0.6, 0.86], [0.6, 0.86], [1.33, 0.92], [1.9, 0.86], [2.15, 0.74]];
  const ROOF = [[-0.62, 0.86], [-0.2, 1.17], [0.15, 1.29], [0.55, 1.26], [1.05, 1.1], [1.6, 0.95]];
  const GW = [[-0.62, 0.76], [0.15, 0.7], [1.0, 0.66], [1.6, 0.6]];
  const push = (f) => { // f(u,v) -> [x,y,z]; sample with numeric normal
    return (u, v, du, dv) => {
      const p = f(u, v), a = f(u + du, v), b = f(u, v + dv);
      const ax = [a[0] - p[0], a[1] - p[1], a[2] - p[2]], bx = [b[0] - p[0], b[1] - p[1], b[2] - p[2]];
      let n = [ax[1] * bx[2] - ax[2] * bx[1], ax[2] * bx[0] - ax[0] * bx[2], ax[0] * bx[1] - ax[1] * bx[0]];
      const l = Math.hypot(...n) || 1; n = n.map(c => c / l);
      return [p, n];
    };
  };
  // body
  const body = (x, v) => {
    const t = lerpTable(TOP, x), b = lerpTable(BOT, x), w = lerpTable(HW, x);
    const cy = (t + b) / 2, hh = (t - b) / 2;
    return [x, cy + hh * sp(Math.sin(v), 0.45), w * sp(Math.cos(v), 0.35)];
  };
  const fb = push(body);
  for (let x = -2.15; x <= 2.15; x += 0.015) for (let v = 0; v < 6.283; v += 0.042) {
    const [p, n] = fb(x, v, 0.004, 0.01);
    const inArch = AX.some(a => Math.hypot(p[0] - a, p[1] - WR) < WR + 0.07) && Math.abs(p[2]) > 0.55;
    if (inArch) continue;
    // orient outward: normal should point away from centreline
    const c = [p[0], (lerpTable(TOP, x) + lerpTable(BOT, x)) / 2, 0];
    if ((p[0] - c[0]) * n[0] + (p[1] - c[1]) * n[1] + (p[2] - c[2]) * n[2] < 0) n.forEach((_, i) => n[i] = -n[i]);
    P.push(p); N.push(n); M.push(0);
  }
  // greenhouse (upper half super-ellipse loft)
  const gh = (x, v) => {
    const r = lerpTable(ROOF, x), base = lerpTable(TOP, x) - 0.02, w = lerpTable(GW, x);
    return [x, base + (r - base) * sp(Math.sin(v), 0.6), w * sp(Math.cos(v), 0.5) * (1 - 0.18 * Math.sin(v))];
  };
  const fg = push(gh);
  for (let x = -0.62; x <= 1.6; x += 0.012) for (let v = 0.02; v < 3.12; v += 0.03) {
    const [p, n] = fg(x, v, 0.004, 0.01);
    const c = [p[0], lerpTable(TOP, x), 0];
    if ((p[1] - c[1]) * n[1] + p[2] * n[2] < 0) n.forEach((_, i) => n[i] = -n[i]);
    P.push(p); N.push(n); M.push(n[1] > 0.88 ? 0 : 1);
  }
  // tyres (tori) and rims (disks)
  for (const ax of AX) for (const s of [-1, 1]) {
    const cz = s * 0.8;
    for (let a = 0; a < 6.283; a += 0.05) for (let b = 0; b < 6.283; b += 0.16) {
      const R = 0.235, r = 0.1, ca = Math.cos(a), sa = Math.sin(a), cb = Math.cos(b), sb = Math.sin(b);
      P.push([ax + (R + r * cb) * ca, WR + (R + r * cb) * sa, cz + r * sb * 1.25]); N.push([cb * ca, cb * sa, sb]); M.push(2);
    }
    for (let a = 0; a < 6.283; a += 0.09) for (let rr = 0.03; rr < 0.2; rr += 0.03) {
      const spoke = (Math.round(a / 1.2566) * 1.2566);
      if (rr > 0.07 && Math.abs(a - spoke) > 0.2) continue; // five spokes
      P.push([ax + rr * Math.cos(a), WR + rr * Math.sin(a), cz + s * 0.06]); N.push([0, 0, s]); M.push(3);
    }
  }
  return { P, N, M };
}
export function renderAscii(model, W, H, yaw, pitch, out) {
  const lum = " .,-~:;=!*#$@";
  const buf = out || new Array(W * H); buf.fill(" "); const z = new Float32Array(W * H);
  const cy = Math.cos(yaw), sy = Math.sin(yaw), cp = Math.cos(pitch), spn = Math.sin(pitch);
  const L = [-0.35, 0.62, -0.7]; const ll = Math.hypot(...L); L.forEach((_, i) => L[i] /= ll);
  const S = W / 6.2, K = 5.6;
  for (let i = 0; i < model.P.length; i++) {
    let [x, y, zz] = model.P[i]; y -= 0.62;
    let [nx, ny, nz] = model.N[i];
    let X = x * cy + zz * sy, Z = -x * sy + zz * cy;
    let NX = nx * cy + nz * sy, NZ = -nx * sy + nz * cy;
    let Y = y * cp - Z * spn; Z = y * spn + Z * cp;
    let NY = ny * cp - NZ * spn; NZ = ny * spn + NZ * cp;
    if (NZ > 0.15) continue; // back-face (camera looks +z)
    const D = 1 / (Z + K);
    const px = (W / 2 + S * K * D * X) | 0, py = (H / 2 - S * 0.62 * K * D * Y) | 0;
    if (px < 0 || px >= W || py < 0 || py >= H) continue;
    const o = px + py * W;
    if (D > z[o]) { z[o] = D; const b = Math.max(0, NX * L[0] + NY * L[1] + NZ * L[2]); const m = model.M[i]; let v = 0.2 + 0.8 * b;
      if (m === 1) v = 0.1 + 0.2 * b; else if (m === 2) v = 0.28 + 0.2 * b; else if (m === 3) v = 0.95;
      buf[o] = lum[1 + Math.min(11, (Math.min(1, v) * 11.99) | 0)]; }
  }
  let s = ""; for (let r = 0; r < H; r++) s += buf.slice(r * W, r * W + W).join("") + "\n";
  return s;
}
