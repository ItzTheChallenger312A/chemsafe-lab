'use strict';

window.OmniLab = window.OmniLab || { scenes3D: {} };

  const NS = 'http://www.w3.org/2000/svg';
  const POP_TIMES = [0.16, 0.34, 0.52, 0.7, 0.86];
  const QUALITY_PRESETS = {
    ultra: { bubbles: 52, splashes: 42, carbon: 16, popDots: 18, popRings: 5, boilDrops: 25, boilRipples: 7, streamDrops: 15, pourDrops: 34, pourRings: 6, pourCrowns: 4, pourMist: 16, intro: .27, reactionScale: 3.25, spot: .76, dust: 9 }
  };
  const $ = (sel, root) => (root || document).querySelector(sel);
  const $$ = (sel, root) => Array.from((root || document).querySelectorAll(sel));
  const clamp = (v, min, max) => Math.min(max, Math.max(min, v));

const TAU = Math.PI * 2;
function clamp01(value) {
  const number = Number(value);
  return Number.isFinite(number) ? Math.max(0, Math.min(1, number)) : 0;
}
function fract(value) {
  return value - Math.floor(value);
}
function hash(index, salt = 0) {
  const raw = Math.sin(index * 127.1 + salt * 311.7) * 43758.5453123;
  return raw - Math.floor(raw);
}
function smoothstep(min, max, value) {
  const amount = clamp((value - min) / ((max - min) || 1), 0, 1);
  return amount * amount * (3 - 2 * amount);
}

  const UNI_SUB = ['₀', '₁', '₂', '₃', '₄', '₅', '₆', '₇', '₈', '₉'];
  function uniSub(n){
    if (!n || n <= 1) return '';
    return String(n).split('').map(d => UNI_SUB[+d] || d).join('');
  }
  function gcdInt(a, b){ return b ? gcdInt(b, a % b) : Math.abs(a) || 1; }
  function ionIsPoly(ion){ return !/^[A-Z][a-z]?$/.test(ion); }

function srNum(v, f) {
  return typeof v === "number" && isFinite(v) ? v : (f === undefined ? 0 : f);
}
function srClamp(v, a, b) {
  return Math.max(a, Math.min(b, srNum(v, a)));
}
function srParam(sim, i, f) {
  const values = sim && (sim.displayParams || sim.params);
  return srNum(values && values[i], f === undefined ? 0.5 : f);
}
function srVisualParam(sim, lesson, i, f) {
  var value = srParam(sim, i, f);
  var def = lesson && lesson.params && lesson.params[i];
  if (!def || !Number.isFinite(def.min) || !Number.isFinite(def.max) || def.max <= def.min) return srClamp(value, 0, 1);
  return srClamp((value - def.min) / (def.max - def.min), 0, 1);
}
function srProgress(sim) {
  return srClamp(sim && sim.progress, 0, 1);
}
function srClock(sim, time) {
  if (sim && Number.isFinite(sim.visualTime)) return sim.visualTime;
  return sim && sim.running ? srNum(time) * 0.001 : srProgress(sim) * 12;
}
function srRnd(i, k) {
  var x = Math.sin(i * 127.1 + (k || 0) * 311.7) * 43758.5453123;
  return x - Math.floor(x);
}
function srFract(v) {
  return v - Math.floor(v);
}
function srBounce01(v) {
  return 1 - Math.abs(srFract(v * 0.5) * 2 - 1);
}
function srPhysicsFreeFallState(t, speedScale, e) {
  const time = Math.max(0, srNum(t, 0)) * Math.max(0.2, srNum(speedScale, 1));
  const rest = srClamp(e, 0.08, 0.92);
  const tDrop = 1.95;
  if (time < tDrop) {
    const u = time / tDrop;
    return {
      yNorm: 1 - u * u,
      velNorm: -u * 1.4,
      flash: u > 0.92 ? (u - 0.92) / 0.08 : 0,
      settled: false
    };
  }
  let elapsed = tDrop;
  for (let k = 1; k <= 48; k++) {
    const amp = Math.pow(rest, 2 * k);
    if (amp < 0.004) break;
    const dur = 1.75 * tDrop * Math.pow(rest, k);
    if (time < elapsed + dur) {
      const u = (time - elapsed) / dur;
      return {
        yNorm: amp * (1 - Math.pow(2 * u - 1, 2)),
        velNorm: (1 - 2 * u) * Math.pow(rest, k) * 1.35,
        flash: u < 0.12 ? 1 - u / 0.12 : 0,
        settled: false
      };
    }
    elapsed += dur;
  }
  return { yNorm: 0, velNorm: 0, flash: 0, settled: true };
}
function srPhysicsProjectileState(t, flightDuration, hNormStart, bouncePeakScale, groundE, vxWorld, vyImpactWorld, startX, landX, maxX, floorY, arcYAt) {
  const time = Math.max(0, srNum(t, 0));
  const tF = Math.max(0.2, srNum(flightDuration, 2.9));
  if (time <= tF) {
    const u = time / tF;
    const pos = arcYAt(u);
    return {
      x: pos.x,
      y: pos.y,
      vx: vxWorld,
      vy: pos.vy,
      settled: false,
      rolling: false
    };
  }
  let elapsed = tF;
  let x = landX;
  const headroom = Math.max(0.12, maxX - landX);
  let vx = Math.min(Math.max(0.05, vxWorld * 0.55), headroom * 0.42);
  let vy0 = Math.max(0.1, vyImpactWorld);
  const gEff = Math.max(0.5, vy0 * vy0 / Math.max(0.05, 2 * Math.max(0.15, bouncePeakScale)));
  const e = srClamp(groundE, 0.15, 0.72);
  for (let k = 1; k <= 10; k++) {
    vy0 *= e;
    vx *= 0.82;
    const hopPeak = (vy0 * vy0) / (2 * gEff);
    if (hopPeak < Math.max(0.015, bouncePeakScale * 0.02)) break;
    const dur = (2 * vy0) / gEff;
    if (time < elapsed + dur) {
      const dt = time - elapsed;
      const u = dt / dur;
      const hx = Math.min(maxX, x + vx * dt);
      const hy = floorY + (vy0 * dt - 0.5 * gEff * dt * dt);
      return {
        x: hx,
        y: Math.max(floorY, hy),
        vx: hx >= maxX - 1e-4 ? 0 : vx,
        vy: vy0 - gEff * dt,
        settled: false,
        rolling: false
      };
    }
    x = Math.min(maxX, x + vx * dur);
    elapsed += dur;
  }
  const dtRoll = time - elapsed;
  const rem = Math.max(0, maxX - x);
  const rollDist = Math.min(rem, vx * 1.9);
  if (rem <= 1e-4 || vx <= 1e-3 || rollDist <= 1e-4) {
    return { x: Math.min(maxX, x), y: floorY, vx: 0, vy: 0, settled: true, rolling: true };
  }
  const aDecel = (vx * vx) / (2 * rollDist);
  const tStop = vx / Math.max(1e-5, aDecel);
  if (dtRoll >= tStop) {
    return { x: Math.min(maxX, x + rollDist), y: floorY, vx: 0, vy: 0, settled: true, rolling: true };
  }
  return {
    x: Math.min(maxX, x + vx * dtRoll - 0.5 * aDecel * dtRoll * dtRoll),
    y: floorY,
    vx: Math.max(0, vx - aDecel * dtRoll),
    vy: 0,
    settled: false,
    rolling: true
  };
}
function srPhysicsInclineState(t, netAccel, maxTravel) {
  const travel = Math.max(0, srNum(maxTravel, 4));
  const net = Math.max(0, srNum(netAccel, 0));
  if (net <= 0.005 || travel <= 1e-4) {
    return { dist: 0, vel: 0, hitAge: -1, settled: true };
  }
  const a = 0.24 + net * 1.45;
  const tHit = Math.sqrt((2 * travel) / a);
  const time = Math.max(0, srNum(t, 0));
  if (time <= tHit) {
    return { dist: 0.5 * a * time * time, vel: a * time, hitAge: -1, settled: false };
  }
  const dt = time - tHit;
  const reboundDur = 0.26;
  if (dt < reboundDur) {
    const u = dt / reboundDur;
    const bounce = Math.min(0.08, travel * 0.02) * Math.sin(u * Math.PI);
    return { dist: Math.max(0, travel - bounce), vel: 0, hitAge: dt, settled: false };
  }
  return { dist: travel, vel: 0, hitAge: dt, settled: true };
}
function srPhysicsCollisionState(t, m1, m2, e, v1i, v2i, x1Start, x2Start, minCenter, maxCenter, sep) {
  const M1 = Math.max(0.2, srNum(m1, 2));
  const M2 = Math.max(0.2, srNum(m2, 2));
  const rest = srClamp(e, 0, 1);
  let x1 = srNum(x1Start, -2);
  let x2 = srNum(x2Start, 1);
  let v1 = srNum(v1i, 1);
  let v2 = srNum(v2i, 0);
  let rem = Math.max(0, srNum(t, 0));
  let impactX = (x1 + x2) * 0.5;
  let lastImpactElapsed = -1;
  let totalSim = 0;
  const wallE = 0.96;
  for (let iter = 0; iter < 256 && rem > 1e-6; iter++) {
    const gap = x2 - x1 - sep;
    const dtPair = (v1 - v2) > 1e-6 ? Math.max(0, gap / (v1 - v2)) : Infinity;
    const dtWall1 = v1 < -1e-6 ? Math.max(0, (minCenter - x1) / v1) : Infinity;
    const dtWall2 = v2 > 1e-6 ? Math.max(0, (maxCenter - x2) / v2) : Infinity;
    const dtNext = Math.min(dtPair, dtWall1, dtWall2);
    if (!Number.isFinite(dtNext) || dtNext > rem) {
      x1 += v1 * rem;
      x2 += v2 * rem;
      totalSim += rem;
      rem = 0;
      break;
    }
    x1 += v1 * dtNext;
    x2 += v2 * dtNext;
    totalSim += dtNext;
    rem -= dtNext;
    if (dtPair <= dtWall1 && dtPair <= dtWall2) {
      x2 = Math.max(x2, x1 + sep);
      const nextV1 = ((M1 - rest * M2) * v1 + (1 + rest) * M2 * v2) / (M1 + M2);
      const nextV2 = ((1 + rest) * M1 * v1 + (M2 - rest * M1) * v2) / (M1 + M2);
      v1 = nextV1;
      v2 = nextV2;
      impactX = x1 + sep * 0.5;
      lastImpactElapsed = totalSim;
    } else if (dtWall1 <= dtWall2) {
      x1 = minCenter;
      const glued = rest < 0.02 && Math.abs((x2 - x1) - sep) < 1e-3 && Math.abs(v1 - v2) < 1e-3;
      v1 = -v1 * wallE;
      if (glued) v2 = v1;
    } else {
      x2 = maxCenter;
      const glued = rest < 0.02 && Math.abs((x2 - x1) - sep) < 1e-3 && Math.abs(v1 - v2) < 1e-3;
      v2 = -v2 * wallE;
      if (glued) v1 = v2;
    }
    if (Math.abs(v1) < 1e-3 && Math.abs(v2) < 1e-3) {
      v1 = 0;
      v2 = 0;
      break;
    }
  }
  return {
    x1: srClamp(x1, minCenter, maxCenter - sep),
    x2: srClamp(x2, minCenter + sep, maxCenter),
    v1: v1,
    v2: v2,
    impactX: impactX,
    impactAge: lastImpactElapsed >= 0 ? Math.max(0, srNum(t, 0) - lastImpactElapsed) : -1
  };
}
function srRGB(c) {
  var s = String(c || "#000000");
  if (s.indexOf("rgb") === 0) {
    var m = s.match(/[\d.]+/g);
    if (m && m.length >= 3) return [srClamp(Number(m[0]), 0, 255), srClamp(Number(m[1]), 0, 255), srClamp(Number(m[2]), 0, 255)];
  }
  s = s.replace("#", "");
  if (s.length === 3) s = s[0] + s[0] + s[1] + s[1] + s[2] + s[2];
  var n = parseInt(s, 16);
  if (!isFinite(n)) return [0, 0, 0];
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
}
function srRGBA(c, a) {
  var r = srRGB(c);
  return "rgba(" + r[0] + "," + r[1] + "," + r[2] + "," + srClamp(a, 0, 1) + ")";
}
function srMix(a, b, t) {
  var x = srRGB(a), y = srRGB(b), q = srClamp(t, 0, 1);
  return "rgb(" + Math.round(x[0] + (y[0] - x[0]) * q) + "," + Math.round(x[1] + (y[1] - x[1]) * q) + "," + Math.round(x[2] + (y[2] - x[2]) * q) + ")";
}

  function formatTime(ms){
    const total = Math.max(0, Math.floor(ms / 1000));
    return String(Math.floor(total / 60)).padStart(2, '0') + ':' + String(total % 60).padStart(2, '0');
  }

  function sampleKeys(keys, t){
    t = clamp(t, 0, 1);
    if (t <= keys[0][0]) return keys[0][1];
    for (let i = 0; i < keys.length - 1; i++){
      const a = keys[i], b = keys[i + 1];
      if (t >= a[0] && t <= b[0]){
        const local = (t - a[0]) / ((b[0] - a[0]) || 1);
        const eased = local * local * (3 - 2 * local);
        return a[1] + (b[1] - a[1]) * eased;
      }
    }
    return keys[keys.length - 1][1];
  }

  function levelAt(keys, t){
    let level = keys[0][1];
    keys.forEach(k => { if (t >= k[0]) level = k[1]; });
    return level;
  }

  function parseColor(color){
    if (color.startsWith('#')){
      const clean = color.slice(1);
      const full = clean.length === 3 ? clean.split('').map(c => c + c).join('') : clean;
      return {
        r: parseInt(full.slice(0, 2), 16),
        g: parseInt(full.slice(2, 4), 16),
        b: parseInt(full.slice(4, 6), 16)
      };
    }
    const nums = color.match(/\d+/g) || [0, 0, 0];
    return { r: Number(nums[0]), g: Number(nums[1]), b: Number(nums[2]) };
  }

  function mixColor(a, b, t){
    const A = parseColor(a), B = parseColor(b);
    const r = Math.round(A.r + (B.r - A.r) * t);
    const g = Math.round(A.g + (B.g - A.g) * t);
    const bl = Math.round(A.b + (B.b - A.b) * t);
    return `rgb(${r}, ${g}, ${bl})`;
  }

  function sampleColor(keys, t){
    t = clamp(t, 0, 1);
    for (let i = 0; i < keys.length - 1; i++){
      const a = keys[i], b = keys[i + 1];
      if (t >= a[0] && t <= b[0]){
        const local = (t - a[0]) / ((b[0] - a[0]) || 1);
        const eased = local * local * (3 - 2 * local);
        return mixColor(a[1], b[1], eased);
      }
    }
    return keys[keys.length - 1][1];
  }

  function smoothRange(value, start, end){
    const t = clamp((value - start) / ((end - start) || 1), 0, 1);
    return t * t * (3 - 2 * t);
  }


function readMigratedStorage(newKey, legacyKey) {
  try {
    const current = localStorage.getItem(newKey);
    if (current !== null) return current;
    if (legacyKey) {
      const legacy = localStorage.getItem(legacyKey);
      if (legacy !== null) {
        localStorage.setItem(newKey, legacy);
        localStorage.removeItem(legacyKey);
        return legacy;
      }
    }
  } catch (_) {}
  return null;
}

function writeStorage(newKey, legacyKey, value) {
  try {
    localStorage.setItem(newKey, String(value));
    if (legacyKey) localStorage.removeItem(legacyKey);
  } catch (_) {}
}

function lerp(a, b, amount) {
  return a + (b - a) * amount;
}

window.OmniLab.math = {
  TAU,
  clamp,
  clamp01,
  fract,
  hash,
  smoothstep,
  num: srNum,
  mix: lerp,
  rand: srRnd,
  srClamp,
  srRnd,
  srFract
};
window.OmniLab.storage = {
  read: readMigratedStorage,
  write: writeStorage
};
