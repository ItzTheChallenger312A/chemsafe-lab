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
