'use strict';

  var srRenderState = { prefer2d: false, reduced: false, fastParticles: false };
  var srBackCache = new Map();

  function srSyncRenderState(sim) {
    srRenderState.prefer2d = !!(sim && sim.prefer2d);
    srRenderState.reduced = !!(sim && sim.reduced);
    srRenderState.fastParticles = srRenderState.prefer2d || srRenderState.reduced;
  }

  function srBack(ctx, w, h, a, b) {
    var rw = Math.max(1, Math.round(w));
    var rh = Math.max(1, Math.round(h));
    var key = rw + "|" + rh + "|" + (a || "") + "|" + (b || "");
    if (typeof document !== "undefined") {
      var cached = srBackCache.get(key);
      if (!cached) {
        cached = document.createElement("canvas");
        cached.width = rw;
        cached.height = rh;
        var bctx = cached.getContext("2d");
        if (bctx) {
          srDrawBackGradient(bctx, rw, rh, a, b);
          if (srBackCache.size >= 8) {
            var oldest = srBackCache.keys().next().value;
            srBackCache.delete(oldest);
          }
          srBackCache.set(key, cached);
        }
      }
      if (cached && cached.width === rw && cached.height === rh) {
        ctx.drawImage(cached, 0, 0, w, h);
        return;
      }
    }
    srDrawBackGradient(ctx, w, h, a, b);
  }

  function srDrawBackGradient(ctx, w, h, a, b) {
    var g = ctx.createLinearGradient(0, 0, w * 0.25, h);
    g.addColorStop(0, a || "#030711");
    g.addColorStop(1, b || "#09182a");
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, w, h);
    var ambient = ctx.createRadialGradient(w * .28, h * .18, 0, w * .28, h * .18, Math.max(w, h) * .72);
    ambient.addColorStop(0, "rgba(56,189,248,0.11)");
    ambient.addColorStop(.38, "rgba(59,130,246,0.045)");
    ambient.addColorStop(1, "rgba(59,130,246,0)");
    ctx.fillStyle = ambient;
    ctx.fillRect(0, 0, w, h);
    var warm = ctx.createRadialGradient(w * .82, h * .86, 0, w * .82, h * .86, Math.max(w, h) * .62);
    warm.addColorStop(0, "rgba(124,58,237,0.07)");
    warm.addColorStop(1, "rgba(124,58,237,0)");
    ctx.fillStyle = warm;
    ctx.fillRect(0, 0, w, h);
    var vignette = ctx.createRadialGradient(w * .5, h * .48, Math.min(w, h) * .18, w * .5, h * .48, Math.max(w, h) * .74);
    vignette.addColorStop(0, "rgba(0,0,0,0)");
    vignette.addColorStop(.68, "rgba(0,0,0,0.04)");
    vignette.addColorStop(1, "rgba(0,0,0,0.34)");
    ctx.fillStyle = vignette;
    ctx.fillRect(0, 0, w, h);
  }

function srRoundRect(ctx, x, y, w, h, r) {
  r = Math.min(Math.abs(w) * 0.5, Math.abs(h) * 0.5, Math.max(0, r));
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.lineTo(x + w - r, y);
  ctx.quadraticCurveTo(x + w, y, x + w, y + r);
  ctx.lineTo(x + w, y + h - r);
  ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
  ctx.lineTo(x + r, y + h);
  ctx.quadraticCurveTo(x, y + h, x, y + h - r);
  ctx.lineTo(x, y + r);
  ctx.quadraticCurveTo(x, y, x + r, y);
  ctx.closePath();
}
// SUBJECT_EXTENSION_srPanel:START
  function srPanel(ctx, x, y, w, h, fill, stroke, r) {
    var radius = r === undefined ? 12 : r;
    srRoundRect(ctx, x, y, w, h, radius);
    ctx.fillStyle = fill || "rgba(8,20,36,0.72)";
    ctx.fill();
    if (!srRenderState.fastParticles && w > 24 && h > 16) {
      ctx.save();
      srRoundRect(ctx, x, y, w, h, radius);
      ctx.clip();
      var sheen = ctx.createLinearGradient(x, y, x + w * .7, y + h);
      sheen.addColorStop(0, "rgba(255,255,255,0.075)");
      sheen.addColorStop(.42, "rgba(255,255,255,0.018)");
      sheen.addColorStop(1, "rgba(255,255,255,0)");
      ctx.fillStyle = sheen;
      ctx.fillRect(x, y, w, h);
      ctx.restore();
    }
    if (stroke) {
      ctx.strokeStyle = stroke;
      ctx.lineWidth = 1;
      ctx.stroke();
    }
  }

function srLabel(ctx, tr, text, x, y, size, color, align, weight) {
  var s = typeof tr === "function" ? tr(text) : text[1] || text[0];
  ctx.save();
  ctx.font = (weight || 600) + " " + Math.max(9, size) + "px system-ui, sans-serif";
  ctx.textAlign = align || "left";
  ctx.textBaseline = "middle";
  ctx.fillStyle = color || "#e8f3ff";
  ctx.fillText(String(s), x, y);
  ctx.restore();
}
function srValue(ctx, value, x, y, size, color, align, digits) {
  ctx.save();
  ctx.font = "600 " + Math.max(9, size) + "px system-ui, sans-serif";
  ctx.textAlign = align || "left";
  ctx.textBaseline = "middle";
  ctx.fillStyle = color || "#e8f3ff";
  ctx.fillText(Number(value).toFixed(digits === undefined ? 2 : digits), x, y);
  ctx.restore();
}
function srArrow(ctx, x1, y1, x2, y2, color, width, head) {
  var dx = x2 - x1, dy = y2 - y1, d = Math.hypot(dx, dy);
  if (d < 0.001) return;
  ctx.save();
  ctx.strokeStyle = color;
  ctx.fillStyle = color;
  ctx.lineWidth = width || 1.5;
  ctx.lineCap = "round";
  ctx.beginPath();
  ctx.moveTo(x1, y1);
  ctx.lineTo(x2, y2);
  ctx.stroke();
  var a = Math.atan2(dy, dx), h = head || 7;
  ctx.beginPath();
  ctx.moveTo(x2, y2);
  ctx.lineTo(x2 - Math.cos(a - 0.48) * h, y2 - Math.sin(a - 0.48) * h);
  ctx.lineTo(x2 - Math.cos(a + 0.48) * h, y2 - Math.sin(a + 0.48) * h);
  ctx.closePath();
  ctx.fill();
  ctx.restore();
}
function srCurveArrow(ctx, points, color, width, head) {
  if (points.length < 2) return;
  ctx.save();
  ctx.strokeStyle = color;
  ctx.lineWidth = width || 1.5;
  ctx.lineCap = "round";
  ctx.lineJoin = "round";
  ctx.beginPath();
  ctx.moveTo(points[0][0], points[0][1]);
  for (var i = 1; i < points.length; i++) ctx.lineTo(points[i][0], points[i][1]);
  ctx.stroke();
  var p = points[points.length - 2], q = points[points.length - 1];
  var a = Math.atan2(q[1] - p[1], q[0] - p[0]), h = head || 7;
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.moveTo(q[0], q[1]);
  ctx.lineTo(q[0] - Math.cos(a - 0.48) * h, q[1] - Math.sin(a - 0.48) * h);
  ctx.lineTo(q[0] - Math.cos(a + 0.48) * h, q[1] - Math.sin(a + 0.48) * h);
  ctx.closePath();
  ctx.fill();
  ctx.restore();
}
function srGrid(ctx, w, h, step, color, ox, oy) {
  step = Math.max(20, step || 40);
  ctx.save();
  ctx.strokeStyle = color || "rgba(130,180,220,0.08)";
  ctx.lineWidth = 1;
  ctx.beginPath();
  var x = (ox || 0) % step, y = (oy || 0) % step;
  for (; x < w; x += step) { ctx.moveTo(x, 0); ctx.lineTo(x, h); }
  for (; y < h; y += step) { ctx.moveTo(0, y); ctx.lineTo(w, y); }
  ctx.stroke();
  ctx.restore();
}
// SUBJECT_EXTENSION_srStars:START
  function srStars(ctx, w, h, t, count, alpha) {
    var total = srRenderState.fastParticles ? Math.max(8, Math.round(count * 0.55)) : count;
    ctx.save();
    if (!srRenderState.fastParticles) ctx.globalCompositeOperation = "lighter";
    for (var i = 0; i < total; i++) {
      var depth = 0.25 + srRnd(i, 2) * 0.75;
      var x = srFract(srRnd(i, 1) + t * 0.002 * depth) * w;
      var y = srRnd(i, 3) * h;
      var r = 0.45 + depth * 1.15;
      var twinkle = .8 + .2 * Math.sin(t * 1.5 + i);
      ctx.globalAlpha = (alpha || 0.7) * (0.45 + depth * 0.55) * twinkle;
      ctx.fillStyle = i % 7 === 0 ? "#9fc9ff" : "#eef6ff";
      ctx.beginPath();
      ctx.arc(x, y, r, 0, Math.PI * 2);
      ctx.fill();
      if (!srRenderState.fastParticles && i % 11 === 0) {
        var flare = r * (4.5 + depth * 2);
        ctx.globalAlpha *= .42;
        ctx.strokeStyle = i % 7 === 0 ? "#93c5fd" : "#ffffff";
        ctx.lineWidth = .65;
        ctx.beginPath();
        ctx.moveTo(x - flare, y); ctx.lineTo(x + flare, y);
        ctx.moveTo(x, y - flare); ctx.lineTo(x, y + flare);
        ctx.stroke();
        ctx.globalAlpha *= .55;
        ctx.beginPath(); ctx.arc(x, y, flare * .42, 0, Math.PI * 2); ctx.stroke();
      }
    }
    ctx.restore();
  }

// SUBJECT_EXTENSION_srHalo:START
  function srHalo(ctx, x, y, r, color, alpha) {
    if (r <= 0) return;
    ctx.save();
    ctx.globalCompositeOperation = "lighter";
    var strength = alpha || 0.5;
    if (srRenderState.fastParticles && r <= 24) {
      ctx.fillStyle = srRGBA(color, strength * 0.42);
      ctx.beginPath();
      ctx.arc(x, y, r * 0.65, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
      return;
    }
    var g = ctx.createRadialGradient(x, y, 0, x, y, r);
    g.addColorStop(0, srRGBA(color, strength * 0.9));
    g.addColorStop(0.14, srRGBA(color, strength * 0.58));
    g.addColorStop(0.42, srRGBA(color, strength * 0.2));
    g.addColorStop(1, srRGBA(color, 0));
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

// SUBJECT_EXTENSION_srDisk:START
  function srDisk(ctx, x, y, r, inner, outer, edge) {
    if (r <= 0) return;
    // Fast shaded particle dot path (eliminates per-particle radial gradients in 2D)
    if (typeof outer !== "object" && (r <= 7.5 || (srRenderState.fastParticles && r <= 12))) {
      ctx.fillStyle = outer || "#f59e0b";
      ctx.beginPath();
      ctx.arc(x, y, r, 0, Math.PI * 2);
      ctx.fill();
      if (r >= 2.8) {
        ctx.fillStyle = inner || "#fff3c4";
        ctx.beginPath();
        ctx.arc(x - r * 0.28, y - r * 0.3, Math.max(1, r * 0.42), 0, Math.PI * 2);
        ctx.fill();
      }
      if (r >= 5 && edge) {
        ctx.strokeStyle = srRGBA(edge, 0.45);
        ctx.lineWidth = 0.9;
        ctx.beginPath();
        ctx.arc(x, y, r, 0, Math.PI * 2);
        ctx.stroke();
      }
      return;
    }
    ctx.save();
    var g = ctx.createRadialGradient(x - r * 0.32, y - r * 0.38, r * 0.05, x, y, r);
    g.addColorStop(0, inner || "#fff3c4");
    g.addColorStop(0.55, outer || "#f59e0b");
    g.addColorStop(1, edge || srMix(outer || "#f59e0b", "#07111f", 0.38));
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fill();
    ctx.save();
    ctx.clip();
    var highlight = ctx.createRadialGradient(x - r * .34, y - r * .4, 0, x - r * .34, y - r * .4, r * 1.15);
    highlight.addColorStop(0, "rgba(255,255,255,0.32)");
    highlight.addColorStop(.32, "rgba(255,255,255,0.08)");
    highlight.addColorStop(1, "rgba(255,255,255,0)");
    ctx.fillStyle = highlight;
    ctx.fillRect(x - r, y - r, r * 2, r * 2);
    ctx.restore();
    ctx.strokeStyle = srRGBA(edge || "#ffffff", 0.32);
    ctx.lineWidth = 1;
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(x, y, r * .94, Math.PI * 1.08, Math.PI * 1.72);
    ctx.strokeStyle = "rgba(255,255,255,0.24)";
    ctx.lineWidth = .8;
    ctx.stroke();
    ctx.restore();
  }

function srEllipse(ctx, x, y, rx, ry, rot, color, width, dash) {
  ctx.save();
  ctx.beginPath();
  ctx.ellipse(x, y, Math.max(0.1, rx), Math.max(0.1, ry), rot || 0, 0, Math.PI * 2);
  if (dash) ctx.setLineDash(dash);
  ctx.strokeStyle = color;
  ctx.lineWidth = width || 1;
  ctx.stroke();
  ctx.restore();
}
function srGauge(ctx, x, y, w, h, v, a, b) {
  srPanel(ctx, x, y, w, h, "rgba(2,8,18,0.65)", "rgba(170,210,240,0.18)", h * 0.4);
  var g = ctx.createLinearGradient(x, y, x + w, y);
  g.addColorStop(0, a || "#22d3ee");
  g.addColorStop(1, b || "#a78bfa");
  ctx.fillStyle = g;
  srRoundRect(ctx, x + 3, y + 3, Math.max(0, (w - 6) * srClamp(v, 0, 1)), h - 6, (h - 6) * 0.4);
  ctx.fill();
}
// SUBJECT_EXTENSION_srNucleus:START
  function srNucleus(ctx, x, y, r, phase, count, hot) {
    if (hot > 0) srHalo(ctx, x, y, r * 2.8, hot > 0.5 ? "#fb923c" : "#22d3ee", 0.35 * hot);
    ctx.save();
    for (var i = 0; i < count; i++) {
      var a = phase + i * 2.399963;
      var d = r * (0.18 + 0.42 * srRnd(i, Math.round(phase * 10) + 4));
      var xx = x + Math.cos(a) * d, yy = y + Math.sin(a) * d;
      var nucleonR = Math.max(1.4, r * 0.27);
      ctx.fillStyle = i % 2 ? "#dbeafe" : (hot > 0.4 ? "#fbbf24" : "#67e8f9");
      ctx.strokeStyle = "rgba(3,12,24,0.55)";
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.arc(xx, yy, nucleonR, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = "rgba(255,255,255,0.5)";
      ctx.beginPath();
      ctx.arc(xx - nucleonR * .28, yy - nucleonR * .3, Math.max(.45, nucleonR * .24), 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
  }

function srPolygon(ctx, points, fill, stroke, width) {
  if (!points.length) return;
  ctx.save();
  ctx.beginPath();
  ctx.moveTo(points[0][0], points[0][1]);
  for (var i = 1; i < points.length; i++) ctx.lineTo(points[i][0], points[i][1]);
  ctx.closePath();
  if (fill) { ctx.fillStyle = fill; ctx.fill(); }
  if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = width || 1; ctx.stroke(); }
  ctx.restore();
}
function srAnnularSector(ctx, x, y, inner, outer, a0, a1, color) {
  ctx.save();
  ctx.beginPath();
  ctx.arc(x, y, outer, a0, a1);
  ctx.arc(x, y, inner, a1, a0, true);
  ctx.closePath();
  ctx.fillStyle = color;
  ctx.fill();
  ctx.restore();
}
function srOrbitPoint(cx, cy, rx, ry, e, m, rot) {
  var E = m;
  for (var i = 0; i < 5; i++) E -= (E - e * Math.sin(E) - m) / (1 - e * Math.cos(E));
  var x = rx * (Math.cos(E) - e), y = ry * Math.sqrt(1 - e * e) * Math.sin(E);
  return [cx + x * Math.cos(rot) - y * Math.sin(rot), cy + x * Math.sin(rot) + y * Math.cos(rot)];
}
function srSector(ctx, focus, points, color) {
  if (points.length < 2) return;
  var poly = [[focus[0], focus[1]]];
  for (var i = 0; i < points.length; i++) poly.push(points[i]);
  poly.push([focus[0], focus[1]]);
  srPolygon(ctx, poly, color, srRGBA("#dbeafe", 0.25), 1);
}
function srTorusPoint(cx, cy, scale, R, r, u, v) {
  var x = (R + r * Math.cos(v)) * Math.cos(u);
  var y = (R + r * Math.cos(v)) * Math.sin(u);
  var z = r * Math.sin(v);
  return [cx + (x + z * 0.28) * scale, cy + (y * 0.48 + z * 0.72) * scale, z];
}











const GRAPH_2D_KINDS = new Set([
  'decay', 'dating', 'binding', 'gamma', 'radiation', 'spectrum', 'hr', 'doppler', 'transit',
  'layers', 'seismic', 'free-fall', 'projectile', 'incline', 'circular', 'collision', 'hydrostatic',
  'spring', 'pendulum', 'interference', 'sound-wave', 'refraction', 'coulomb', 'faraday',
  'enzyme', 'circulation', 'natural-selection', 'genetics-selection'
]);

function subjectMotionProfile(subject, lesson, sim){
  const kind = lesson?.kind || '';
  const hot = ['overheat', 'passive', 'volcano', 'convection', 'greenhouse', 'red-dwarf', 'sun-life', 'supergiant'].includes(kind);
  const waves = ['radiation', 'gamma', 'tides', 'eclipses', 'doppler', 'transit', 'seismic', 'ozone'].includes(kind);
  const slow = ['decay', 'dating', 'spectrum', 'hr', 'layers', 'carbon', 'thermohaline'].includes(kind);
  const palette = subject === 'earth'
    ? (hot ? ['251,191,36', '110,231,183'] : ['110,231,183', '34,211,238'])
    : subject === 'astronomy'
      ? (hot ? ['251,146,60', '196,181,253'] : ['196,181,253', '103,232,249'])
      : subject === 'physics'
        ? ['96,165,250', '52,211,153']
        : subject === 'biology'
          ? ['52,211,153', '56,189,248']
          : (hot ? ['251,191,36', '248,113,113'] : ['103,232,249', '253,230,138']);
  return {
    accent: palette[0],
    secondary: palette[1],
    speed: slow ? .48 : hot ? 1.08 : waves ? .82 : .68,
    flow: ['magnetic', 'moderator', 'tokamak', 'radiation'].includes(kind) ? 'field'
      : ['spectrum', 'hr'].includes(kind) ? 'spectral'
        : subject === 'earth' ? 'current' : 'orbit',
    waves,
    diagram: GRAPH_2D_KINDS.has(kind),
    energy: srClamp(.58 + srParam(sim, 1, .5) * .34 + srNum(sim.paramPulse, 0) * .22, .35, 1)
  };
}

function drawSubjectMotionOverlay(ctx, subject, lesson, sim, w, h, time){
  if (!ctx || w < 2 || h < 2) return;
  const pulse = Math.max(0, srNum(sim.paramPulse, 0));
  const profile = subjectMotionProfile(subject, lesson, sim);
  if (profile.diagram && pulse <= 0) return;

  const t = Math.max(0, time) * .001;
  const running = sim.running ? 1 : .48;
  const reduced = !!sim.reduced;
  const prefer2d = !!sim.prefer2d;
  const cx = w * .5;
  const cy = h * .48;
  const radius = Math.min(w, h) * .31;
  const spin = t * profile.speed;
  ctx.save();
  ctx.globalCompositeOperation = 'lighter';
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';

  if (!profile.diagram) {
    if (!reduced && !prefer2d) {
      for (let i = 0; i < 2; i++){
        const lx = w * (.28 + i * .42) + Math.sin(spin * .19 + i * 2.1) * w * .09;
        const ly = h * (.3 + i * .28) + Math.cos(spin * .16 + i) * h * .08;
        const light = ctx.createRadialGradient(lx, ly, 0, lx, ly, Math.max(w, h) * .44);
        light.addColorStop(0, `rgba(${i ? profile.secondary : profile.accent},${.052 * running * profile.energy})`);
        light.addColorStop(.5, `rgba(${profile.accent},${.018 * running})`);
        light.addColorStop(1, 'rgba(0,0,0,0)');
        ctx.fillStyle = light;
        ctx.fillRect(0, 0, w, h);
      }
    }

    ctx.save();
    ctx.strokeStyle = `rgba(${profile.accent},${(reduced ? .045 : prefer2d ? .06 : .085) * running})`;
    ctx.lineWidth = .8;
    ctx.setLineDash([2, 11]);
    ctx.lineDashOffset = -spin * 13;
    const flowCount = reduced ? 2 : prefer2d ? 3 : profile.flow === 'current' ? 6 : 4;
    for (let i = 0; i < flowCount; i++){
      const f = i / Math.max(1, flowCount - 1);
      ctx.beginPath();
      if (profile.flow === 'field'){
        ctx.ellipse(cx, cy, radius * (.72 + f * .5), radius * (.28 + f * .34), -.22 + Math.sin(spin * .08) * .04, 0, Math.PI * 2);
      } else if (profile.flow === 'current'){
        const y = h * (.16 + f * .68);
        ctx.moveTo(-w * .04, y);
        ctx.bezierCurveTo(w * .22, y - Math.sin(spin * .22 + i) * h * .07, w * .48, y + Math.cos(spin * .19 + i) * h * .08, w * .7, y - Math.sin(spin * .16 + i) * h * .035);
        ctx.bezierCurveTo(w * .84, y - h * .02, w * .94, y + h * .04, w * 1.04, y);
      } else if (profile.flow === 'spectral'){
        const x = w * (.12 + f * .76);
        ctx.moveTo(x, h * .16);
        ctx.bezierCurveTo(x + Math.sin(spin * .35 + i) * w * .035, h * .38, x - Math.cos(spin * .28 + i) * w * .025, h * .66, x, h * .84);
      } else {
        ctx.ellipse(cx, cy, radius * (.7 + f * .52), radius * (.28 + f * .42), -.18 + f * .36, 0, Math.PI * 2);
      }
      ctx.stroke();
    }
    ctx.restore();

    const particleCount = reduced ? 6 : prefer2d ? 10 : 18;
    const flatten = profile.flow === 'current' ? .96 : .63;
    const xMult = profile.flow === 'current' ? 1.42 : 1.12;
    const tailScale = radius * .04 * profile.speed;
    const baseAlpha = (.18 + profile.energy * .22) * running;
    for (let i = 0; i < particleCount; i++){
      const phase = srFract(spin * (.06 + (i % 6) * .006) + i / particleCount);
      const angle = phase * Math.PI * 2 + subject.length * .21 + (i % 3) * .035;
      const r = radius * (.62 + srRnd(i, 302) * .72);
      const cosA = Math.cos(angle);
      const sinA = Math.sin(angle);
      const x = cx + cosA * r * xMult;
      const y = cy + sinA * r * flatten;
      const tail = tailScale * (0.75 + (i % 5) * .18);
      const tailX = x + sinA * tail;
      const tailY = y - cosA * tail * flatten;
      const colRgb = i % 3 ? profile.accent : profile.secondary;
      const shimmer = .7 + .3 * Math.sin(spin * 1.8 + i * 1.7);
      ctx.strokeStyle = `rgba(${colRgb},${(baseAlpha * .52).toFixed(3)})`;
      ctx.lineWidth = i % 5 === 0 ? 1.6 : .85;
      ctx.beginPath();
      ctx.moveTo(x, y);
      ctx.lineTo(tailX, tailY);
      ctx.stroke();
      ctx.fillStyle = `rgba(${colRgb},${(baseAlpha * shimmer).toFixed(3)})`;
      ctx.beginPath();
      ctx.arc(x, y, i % 5 === 0 ? 2.8 : 1.6, 0, Math.PI * 2);
      ctx.fill();
    }

    if (profile.waves && !reduced && !prefer2d){
      ctx.save();
      ctx.lineWidth = 1;
      for (let i = 0; i < 3; i++){
        const wave = srFract(spin * .13 + i / 3);
        const ease = 1 - Math.pow(1 - wave, 3);
        ctx.strokeStyle = `rgba(${i % 2 ? profile.secondary : profile.accent},${Math.sin(wave * Math.PI) * .15 * running * profile.energy})`;
        ctx.beginPath();
        ctx.ellipse(cx, cy, radius * (.35 + ease * .95), radius * (.2 + ease * .66), 0, 0, Math.PI * 2);
        ctx.stroke();
      }
      ctx.restore();
    }
  }

  if (pulse > 0){
    const ease = 1 - pulse;
    for (let ring = 0; ring < 3; ring++){
      const ringPulse = srClamp(pulse * 1.35 - ring * .13, 0, 1);
      const rr = radius * (.36 + ease * (.64 + ring * .08));
      ctx.strokeStyle = `rgba(${ring % 2 ? profile.secondary : profile.accent},${ringPulse * .34})`;
      ctx.lineWidth = ring === 0 ? 1.6 : .8;
      ctx.beginPath();
      ctx.ellipse(cx, cy, rr, rr * .7, -.08, -Math.PI * .15, Math.PI * 1.35);
      ctx.stroke();
    }
    const burstRays = prefer2d || reduced ? 8 : 14;
    for (let i = 0; i < burstRays; i++){
      const angle = i / burstRays * Math.PI * 2 + ease * .2;
      const r0 = radius * (.42 + ease * .35);
      const r1 = r0 + pulse * (6 + i % 3 * 3);
      ctx.strokeStyle = `rgba(255,255,255,${pulse * .3})`;
      ctx.lineWidth = i % 3 === 0 ? 1.4 : .7;
      ctx.beginPath();
      ctx.moveTo(cx + Math.cos(angle) * r0, cy + Math.sin(angle) * r0 * .7);
      ctx.lineTo(cx + Math.cos(angle) * r1, cy + Math.sin(angle) * r1 * .7);
      ctx.stroke();
    }
  }
  ctx.restore();
}

function drawNuclearScene(ctx, lesson, sim, w, h, time, tr) {
  srSyncRenderState(sim);
  var W = Math.max(1, srNum(w, 1)), H = Math.max(1, srNum(h, 1));
  var p = srProgress(sim), t = srClock(sim, time);
  var a = srVisualParam(sim, lesson, 0, 0.5), b = srVisualParam(sim, lesson, 1, 0.5);
  var kind = lesson && lesson.kind || "";
  ctx.save();
  ctx.globalAlpha = 1;
  ctx.shadowBlur = 0;
  srBack(ctx, W, H, "#030711", "#09182a");
  switch (kind) {
    case "chain": srNuclearChain(ctx, W, H, p, t, a, b, tr); break;
    case "reactor": srNuclearReactor(ctx, W, H, p, t, a, b, tr); break;
    case "critical": srNuclearCritical(ctx, W, H, p, t, a, b, tr); break;
    case "density": srNuclearDensity(ctx, W, H, p, t, a, b, tr); break;
    case "radiation": srNuclearRadiation(ctx, W, H, p, t, a, b, tr); break;
    case "gamma": srNuclearGamma(ctx, W, H, p, t, a, b, tr); break;
    case "decay": srNuclearDecay(ctx, W, H, p, t, a, b, tr); break;
    case "dating": srNuclearDating(ctx, W, H, p, t, a, b, tr); break;
    case "binding": srNuclearBinding(ctx, W, H, p, t, a, b, tr); break;
    case "fission": srNuclearFission(ctx, W, H, p, t, a, b, tr); break;
    case "fusion": srNuclearFusion(ctx, W, H, p, t, a, b, tr); break;
    case "overheat": srNuclearOverheat(ctx, W, H, p, t, a, b, tr); break;
    case "passive": srNuclearPassive(ctx, W, H, p, t, a, b, tr); break;
    case "tokamak": srNuclearTokamak(ctx, W, H, p, t, a, b, tr, sim); break;
    case "moderator": srNuclearModerator(ctx, W, H, p, t, a, b, tr); break;
    default: srNuclearChain(ctx, W, H, p, t, a, b, tr); break;
  }
  ctx.restore();
}

function srNuclearChain(ctx, w, h, p, t, a, b, tr) {
  ctx.save();
  srHalo(ctx, w * 0.46, h * 0.5, Math.min(w, h) * 0.5, "#0e7490", 0.16);
  srGrid(ctx, w, h, Math.min(w, h) / 10, "rgba(90,180,210,0.07)", 0, h * 0.12);
  var cols = 6, rows = 4, n = cols * rows;
  var sx = Math.min(w * 0.115, h * 0.19), sy = Math.min(h * 0.145, w * 0.12);
  var pts = [];
  for (var j = 0; j < rows; j++) for (var i = 0; i < cols; i++) {
    pts.push([w * 0.17 + i * sx + (j % 2) * sx * 0.45, h * 0.27 + j * sy]);
  }
  ctx.save();
  ctx.strokeStyle = "rgba(115,180,210,0.13)";
  ctx.lineWidth = 1;
  ctx.beginPath();
  for (j = 0; j < n; j++) {
    var right = j % cols < cols - 1 ? j + 1 : -1;
    var down = j + cols < n ? j + cols : -1;
    if (right >= 0) { ctx.moveTo(pts[j][0], pts[j][1]); ctx.lineTo(pts[right][0], pts[right][1]); }
    if (down >= 0) { ctx.moveTo(pts[j][0], pts[j][1]); ctx.lineTo(pts[down][0], pts[down][1]); }
  }
  ctx.stroke();
  ctx.restore();
  var front = p * (n - 1);
  for (j = 0; j < n; j++) {
    var q = srClamp(front - j, 0, 1), hot = q * (0.55 + b * 0.45);
    var split = Math.max(0, q - 0.35) * 0.65;
    var dir = srRnd(j, 9) * Math.PI * 2;
    if (q > 0) {
      srNucleus(ctx, pts[j][0] + Math.cos(dir) * split * 17, pts[j][1] + Math.sin(dir) * split * 12, 12 + a * 3, t * 0.2 + j, 3, hot);
      if (q > 0.45) srNucleus(ctx, pts[j][0] - Math.cos(dir) * split * 13, pts[j][1] - Math.sin(dir) * split * 9, 9, -t * 0.2 + j, 2, hot * 0.7);
    } else {
      srNucleus(ctx, pts[j][0], pts[j][1], 12, j, 5, 0);
    }
    var next = j % cols < cols - 1 ? j + 1 : j + cols;
    if (next < n && front >= j && front < next + 1) {
      var u = srClamp(front - j, 0, 1);
      var x = pts[j][0] + (pts[next][0] - pts[j][0]) * u;
      var y = pts[j][1] + (pts[next][1] - pts[j][1]) * u;
      srHalo(ctx, x, y, 13, "#67e8f9", 0.35);
      var trailU = Math.max(0, u - .22);
      var trailX = pts[j][0] + (pts[next][0] - pts[j][0]) * trailU;
      var trailY = pts[j][1] + (pts[next][1] - pts[j][1]) * trailU;
      if (srRenderState.fastParticles) {
        ctx.strokeStyle = "rgba(34,211,238,0.68)";
        ctx.lineWidth = 2.2;
      } else {
        var neutronTrail = ctx.createLinearGradient(trailX, trailY, x, y);
        neutronTrail.addColorStop(0, "rgba(103,232,249,0)");
        neutronTrail.addColorStop(.55, "rgba(34,211,238,.48)");
        neutronTrail.addColorStop(1, "rgba(236,254,255,.95)");
        ctx.strokeStyle = neutronTrail; ctx.lineWidth = 2.4; ctx.shadowColor = "#22d3ee"; ctx.shadowBlur = 8;
      }
      ctx.beginPath(); ctx.moveTo(trailX, trailY); ctx.lineTo(x, y); ctx.stroke(); ctx.shadowBlur = 0;
      ctx.fillStyle = "#ecfeff";
      ctx.beginPath(); ctx.arc(x, y, 3, 0, Math.PI * 2); ctx.fill();
    }
  }
  srPanel(ctx, w * 0.79, h * 0.2, w * 0.15, h * 0.6, "rgba(5,18,31,0.78)", "rgba(100,220,240,0.22)");
  srLabel(ctx, tr, ["k", "k", "k", "k", "k", "k"], w * 0.825, h * 0.25, 18, "#a5f3fc");
  srValue(ctx, 1 + p * 1.6 * b, w * 0.865, h * 0.33, 24, p > 0.55 ? "#fbbf24" : "#67e8f9", "center");
  srGauge(ctx, w * 0.815, h * 0.41, w * 0.1, 10, p, "#22d3ee", "#fbbf24");
  srLabel(ctx, tr, ["n", "n", "n", "n", "n", "n"], w * 0.825, h * 0.52, 16, "#bfdbfe");
  srValue(ctx, Math.round(2 + p * 62 * b), w * 0.865, h * 0.59, 20, "#e0f2fe", "center", 0);
  for (i = 0; i < 12; i++) {
    var yy = h * (0.68 + i * 0.008);
    ctx.fillStyle = i / 12 < p ? "#67e8f9" : "rgba(148,163,184,0.18)";
    ctx.fillRect(w * 0.815, yy, w * 0.1, 3);
  }
  if (p > 0.5) {
    var burstQ = srClamp((p - 0.5) / 0.5, 0, 1);
    var blast = Math.sin(Math.PI * srClamp(burstQ * 1.12, 0, 1));
    var bx = w * 0.45, by = h * 0.5, maxBurst = Math.hypot(w, h) * 0.58;
    var sparkCount = srRenderState.fastParticles ? 68 : 140;
    var debrisCount = srRenderState.fastParticles ? 16 : 32;
    ctx.save();
    ctx.globalCompositeOperation = "lighter";
    var core = ctx.createRadialGradient(bx, by, 0, bx, by, Math.min(w, h) * (0.07 + burstQ * 0.3));
    core.addColorStop(0, srRGBA("#fff7ed", blast * 0.95));
    core.addColorStop(0.2, srRGBA("#fbbf24", blast * 0.78));
    core.addColorStop(0.52, srRGBA("#f97316", blast * 0.42));
    core.addColorStop(1, "rgba(249,115,22,0)");
    ctx.fillStyle = core;
    ctx.fillRect(0, 0, w, h);
    for (i = 0; i < (srRenderState.fastParticles ? 6 : 10); i++) {
      var ringR = Math.max(0, burstQ - i * 0.018) * maxBurst * (0.46 + i * 0.062);
      if (ringR <= 0) continue;
      ctx.globalAlpha = blast * (0.82 - i * 0.055);
      srEllipse(ctx, bx, by, ringR, ringR * (0.34 + i * 0.026), -0.1, i % 2 ? "#fbbf24" : "#fb923c", 2.5 + (9 - i) * 0.42);
    }
    for (i = 0; i < sparkCount; i++) {
      ang = srRnd(i, 141) * Math.PI * 2;
      speed = 0.18 + srRnd(i, 142) * 0.95;
      d = burstQ * maxBurst * speed;
      x = bx + Math.cos(ang) * d;
      y = by + Math.sin(ang) * d * 0.68;
      ctx.globalAlpha = blast * (0.28 + srRnd(i, 143) * 0.72);
      ctx.strokeStyle = i % 4 ? "#fde68a" : "#67e8f9";
      ctx.lineWidth = 0.8 + srRnd(i, 144) * 2.2;
      ctx.beginPath();
      ctx.moveTo(x, y);
      ctx.lineTo(x - Math.cos(ang) * (4 + burstQ * 20), y - Math.sin(ang) * (4 + burstQ * 15));
      ctx.stroke();
    }
    var flare = ctx.createLinearGradient(bx - maxBurst * .72, by, bx + maxBurst * .72, by);
    flare.addColorStop(0, "rgba(249,115,22,0)");
    flare.addColorStop(.38, "rgba(251,191,36,0.12)");
    flare.addColorStop(.5, "rgba(255,255,255,0.78)");
    flare.addColorStop(.62, "rgba(251,191,36,0.12)");
    flare.addColorStop(1, "rgba(249,115,22,0)");
    ctx.fillStyle = flare;
    ctx.fillRect(bx - maxBurst * .72, by - 1.2, maxBurst * 1.44, 2.4);
    for (i = 0; i < 5; i++) {
      var ghostX = bx - maxBurst * (.12 + i * .085), ghostY = by + maxBurst * (.04 + i * .035);
      ctx.fillStyle = srRGBA(i % 2 ? "#67e8f9" : "#fbbf24", blast * (.16 - i * .022));
      ctx.beginPath(); ctx.arc(ghostX, ghostY, 5 + i * 2.5, 0, Math.PI * 2); ctx.fill();
    }
    ctx.globalCompositeOperation = "source-over";
    for (i = 0; i < debrisCount; i++) {
      ang = srRnd(i, 145) * Math.PI * 2;
      d = burstQ * maxBurst * (0.22 + srRnd(i, 146) * 0.74);
      x = bx + Math.cos(ang) * d;
      y = by + Math.sin(ang) * d * 0.64;
      ctx.save();
      ctx.translate(x, y);
      ctx.rotate(ang + t * (0.5 + srRnd(i, 147)));
      ctx.globalAlpha = blast * 0.9;
      srPolygon(ctx, [[-4, -2], [7, 0], [-2, 4]], i % 3 ? "#94a3b8" : "#f97316");
      ctx.restore();
    }
    ctx.restore();
  }
  ctx.restore();
}

function srNuclearReactor(ctx, w, h, p, t, a, b, tr) {
  ctx.save();
  var cx = w * 0.45, cy = h * 0.52, vw = Math.min(w * 0.48, h * 0.7), vh = h * 0.66;
  srHalo(ctx, cx, cy + vh * 0.1, vw * 0.75, "#0891b2", 0.18 + b * 0.12);
  var body = ctx.createLinearGradient(cx - vw / 2, 0, cx + vw / 2, 0);
  body.addColorStop(0, "#172b3e"); body.addColorStop(0.22, "#6b8497"); body.addColorStop(0.5, "#263d50"); body.addColorStop(0.82, "#7891a3"); body.addColorStop(1, "#142638");
  srPanel(ctx, cx - vw / 2, cy - vh / 2, vw, vh, body, "#9fc3d8", vw * 0.18);
  ctx.save();
  srRoundRect(ctx, cx - vw / 2, cy - vh / 2, vw, vh, vw * 0.18);
  ctx.clip();
  var glass = ctx.createLinearGradient(cx - vw / 2, cy - vh / 2, cx + vw / 2, cy + vh / 2);
  glass.addColorStop(0, "rgba(255,255,255,0.16)");
  glass.addColorStop(.28, "rgba(255,255,255,0.035)");
  glass.addColorStop(.52, "rgba(255,255,255,0)");
  glass.addColorStop(1, "rgba(103,232,249,0.05)");
  ctx.fillStyle = glass;
  ctx.fillRect(cx - vw / 2, cy - vh / 2, vw, vh);
  ctx.restore();
  ctx.save();
  srRoundRect(ctx, cx - vw * 0.42, cy - vh * 0.41, vw * 0.84, vh * 0.78, vw * 0.13);
  ctx.clip();
  var core = ctx.createRadialGradient(cx, cy + vh * 0.12, 2, cx, cy + vh * 0.12, vw * 0.37);
  core.addColorStop(0, srRGBA("#fef3c7", 0.5 + b * 0.45));
  core.addColorStop(0.35, srRGBA("#22d3ee", 0.25 + b * 0.32));
  core.addColorStop(1, "rgba(3,15,27,0.1)");
  ctx.fillStyle = core; ctx.fillRect(cx - vw / 2, cy - vh / 2, vw, vh);
  for (var i = 0; i < 9; i++) {
    var x = cx + (i - 4) * vw * 0.085;
    ctx.fillStyle = i % 2 ? "#a78bfa" : "#38bdf8";
    srRoundRect(ctx, x - vw * 0.018, cy - vh * 0.06, vw * 0.036, vh * 0.48, 3);
    ctx.fill();
    ctx.strokeStyle = "rgba(224,242,254,0.5)"; ctx.lineWidth = 1; ctx.stroke();
  }
  var rodDepth = vh * (0.12 + a * 0.59);
  for (i = 0; i < 4; i++) {
    x = cx + (i - 1.5) * vw * 0.2;
    var rg = ctx.createLinearGradient(x - 7, 0, x + 7, 0);
    rg.addColorStop(0, "#334155"); rg.addColorStop(0.45, "#cbd5e1"); rg.addColorStop(1, "#475569");
    ctx.fillStyle = rg;
    srRoundRect(ctx, x - 7, cy - vh * 0.52, 14, rodDepth + vh * 0.12, 5); ctx.fill();
    ctx.fillStyle = "#0f172a"; ctx.fillRect(x - 12, cy - vh * 0.55, 24, 8);
  }
  var count = 12 + Math.round(b * 38);
  for (i = 0; i < count; i++) {
    var ang = srRnd(i, 11) * Math.PI * 2 + t * (0.18 + srRnd(i, 12) * 0.3);
    var rad = Math.sqrt(srRnd(i, 13)) * vw * 0.35;
    x = cx + Math.cos(ang) * rad; var y = cy + vh * 0.18 + Math.sin(ang) * rad * 0.75;
    var absorbed = y < cy - vh / 2 + rodDepth && Math.abs(Math.sin((x - cx) / vw * Math.PI * 3)) > 0.72;
    ctx.globalAlpha = absorbed ? 0.12 : 0.45 + b * 0.5;
    ctx.fillStyle = "#ecfeff"; ctx.beginPath(); ctx.arc(x, y, 1.8 + b, 0, Math.PI * 2); ctx.fill();
  }
  ctx.globalAlpha = 1;
  ctx.restore();
  srEllipse(ctx, cx, cy - vh / 2, vw / 2, vh * 0.11, 0, "#b6d3e2", 2);
  srEllipse(ctx, cx, cy + vh / 2, vw / 2, vh * 0.08, 0, "#53778d", 2);
  ctx.save();
  ctx.strokeStyle = "#22d3ee"; ctx.lineWidth = 7; ctx.lineCap = "round";
  ctx.beginPath(); ctx.moveTo(cx - vw * 0.5, cy + vh * 0.22); ctx.bezierCurveTo(w * 0.12, cy + vh * 0.35, w * 0.12, cy - vh * 0.42, cx - vw * 0.3, cy - vh * 0.42); ctx.stroke();
  ctx.strokeStyle = "#67e8f9"; ctx.lineWidth = 2; ctx.setLineDash([8, 12]); ctx.lineDashOffset = -t * 28; ctx.stroke();
  ctx.restore();
  srArrow(ctx, w * 0.12, cy - vh * 0.18, w * 0.12, cy + vh * 0.12, "#67e8f9", 2, 8);
  srPanel(ctx, w * 0.73, h * 0.22, w * 0.2, h * 0.56, "rgba(5,18,31,0.82)", "rgba(125,211,252,0.25)");
  srLabel(ctx, tr, ["thanh đk", "rod", "控制棒", "制御棒", "제어봉", "tige"], w * 0.765, h * 0.28, 14, "#cbd5e1");
  srGauge(ctx, w * 0.755, h * 0.33, w * 0.15, 11, a, "#94a3b8", "#e2e8f0");
  srLabel(ctx, tr, ["n", "n", "n", "n", "n", "n"], w * 0.765, h * 0.46, 15, "#a5f3fc");
  srGauge(ctx, w * 0.755, h * 0.51, w * 0.15, 11, b, "#22d3ee", "#fbbf24");
  srValue(ctx, b * (1 - a * 0.62), w * 0.83, h * 0.65, 22, "#e0f2fe", "center");
  ctx.restore();
}

function srNuclearCritical(ctx, w, h, p, t, a, b, tr) {
  ctx.save();
  var cx = w * 0.31, cy = h * 0.52, r = Math.min(w, h) * 0.19;
  var k = 0.62 + b * 1.05 * (1 - a * 0.72) + p * 0.12;
  var col = Math.abs(k - 1) < 0.08 ? "#4ade80" : (k > 1 ? "#fb923c" : "#38bdf8");
  srHalo(ctx, cx, cy, r * 2.4, col, 0.22);
  srEllipse(ctx, cx, cy, r * 1.35, r * 0.92, -0.2, "rgba(125,211,252,0.25)", 1.5, [5, 7]);
  srDisk(ctx, cx, cy, r, srMix(col, "#ffffff", 0.45), srMix(col, "#07111f", 0.52), col);
  var rodDepth = r * (0.45 + a * 1.5);
  for (var i = 0; i < 5; i++) {
    var x = cx + (i - 2) * r * 0.26;
    ctx.fillStyle = "#64748b"; srRoundRect(ctx, x - 4, cy - r * 1.6, 8, rodDepth, 3); ctx.fill();
    ctx.fillStyle = "#e2e8f0"; ctx.fillRect(x - 7, cy - r * 1.65, 14, 5);
  }
  var count = 18 + Math.round(b * 38);
  for (i = 0; i < count; i++) {
    var ang = srRnd(i, 21) * Math.PI * 2 + t * (0.25 + b * 0.6);
    var rr = r * (0.35 + srRnd(i, 22) * 0.95);
    var loss = a * srRnd(i, 23);
    ctx.globalAlpha = 0.25 + (1 - loss) * 0.7;
    ctx.fillStyle = loss > 0.62 ? "#64748b" : "#d9f99d";
    ctx.beginPath(); ctx.arc(cx + Math.cos(ang) * rr, cy + Math.sin(ang) * rr * 0.75, 2, 0, Math.PI * 2); ctx.fill();
  }
  ctx.globalAlpha = 1;
  srLabel(ctx, tr, ["k eff", "k eff", "k eff", "k eff", "k eff", "k eff"], cx, cy + r * 0.1, 16, "#f8fafc", "center");
  srValue(ctx, k, cx, cy + r * 0.43, 25, col, "center");
  var gx = w * 0.58, gy = h * 0.2, gw = w * 0.32, gh = h * 0.56;
  srPanel(ctx, gx, gy, gw, gh, "rgba(5,18,31,0.8)", "rgba(148,163,184,0.22)");
  ctx.save(); ctx.translate(gx, gy); srGrid(ctx, gw, gh, gh / 5, "rgba(148,163,184,0.1)"); ctx.restore();
  ctx.save(); ctx.translate(gx, gy); ctx.strokeStyle = "rgba(203,213,225,0.5)"; ctx.lineWidth = 1;
  ctx.beginPath(); ctx.moveTo(28, gh - 26); ctx.lineTo(gw - 16, gh - 26); ctx.moveTo(28, 14); ctx.lineTo(28, gh - 26); ctx.stroke(); ctx.restore();
  ctx.save(); ctx.setLineDash([4, 5]); ctx.strokeStyle = "#4ade80"; ctx.beginPath(); ctx.moveTo(gx + 28, gy + gh * 0.35); ctx.lineTo(gx + gw - 16, gy + gh * 0.35); ctx.stroke(); ctx.restore();
  ctx.save(); ctx.strokeStyle = col; ctx.lineWidth = 2.5; ctx.beginPath();
  for (i = 0; i <= 50; i++) {
    var u = i / 50, kk = 0.62 + b * 1.05 * (1 - u * 0.72) + p * 0.12;
    var x = gx + 28 + u * (gw - 44), y = gy + gh - 26 - srClamp(kk, 0, 1.8) / 1.8 * (gh - 40);
    if (!i) ctx.moveTo(x, y); else ctx.lineTo(x, y);
  }
  ctx.stroke(); ctx.restore();
  ctx.fillStyle = col; ctx.beginPath(); ctx.arc(gx + 28 + a * (gw - 44), gy + gh - 26 - srClamp(k, 0, 1.8) / 1.8 * (gh - 40), 5, 0, Math.PI * 2); ctx.fill();
  srLabel(ctx, tr, ["1", "1", "1", "1", "1", "1"], gx + 18, gy + gh * 0.35, 12, "#86efac", "right");
  srLabel(ctx, tr, ["k", "k", "k", "k", "k", "k"], gx + 12, gy + 12, 13, "#cbd5e1");
  srLabel(ctx, tr, ["rod", "rod", "rod", "棒", "棒", "tige"], gx + gw - 14, gy + gh - 10, 12, "#94a3b8", "right");
  ctx.restore();
}

function srNuclearDensity(ctx, w, h, p, t, a, b, tr) {
  ctx.save();
  var x0 = w * 0.12, y0 = h * 0.18, ww = w * 0.64, hh = h * 0.64;
  srPanel(ctx, x0, y0, ww, hh, "rgba(4,18,32,0.76)", "rgba(125,211,252,0.3)", 24);
  for (var j = 0; j < 5; j++) srEllipse(ctx, x0 + ww / 2, y0 + hh * (0.2 + j * 0.15), ww * 0.43, hh * 0.08, 0, "rgba(56,189,248,0.12)", 1);
  var rodY = y0 + hh * (0.06 + a * 0.55);
  for (var i = 0; i < 5; i++) {
    var x = x0 + ww * (0.22 + i * 0.14);
    var g = ctx.createLinearGradient(x - 6, 0, x + 6, 0);
    g.addColorStop(0, "#334155"); g.addColorStop(0.5, "#cbd5e1"); g.addColorStop(1, "#475569");
    ctx.fillStyle = g; srRoundRect(ctx, x - 6, y0 - 8, 12, rodY - y0 + 12, 4); ctx.fill();
  }
  var count = 30 + Math.round(b * 90);
  for (i = 0; i < count; i++) {
    var depth = srRnd(i, 31), xx = x0 + ww * (0.06 + srFract(srRnd(i, 32) + t * (0.006 + depth * 0.012)) * 0.88);
    var yy = y0 + hh * (0.08 + srRnd(i, 33) * 0.84) + Math.sin(t * 0.8 + i) * 3;
    var nearRod = yy < rodY && Math.abs(Math.sin((xx - x0) / ww * Math.PI * 5)) > 0.72;
    ctx.globalAlpha = nearRod ? 0.08 : 0.25 + depth * 0.7;
    ctx.fillStyle = depth > 0.65 ? "#67e8f9" : "#bae6fd";
    ctx.beginPath(); ctx.arc(xx, yy, 1.3 + depth * 1.8, 0, Math.PI * 2); ctx.fill();
  }
  ctx.globalAlpha = 1;
  srHalo(ctx, x0 + ww * 0.5, y0 + hh * 0.55, ww * 0.48, "#22d3ee", b * 0.1);
  srPanel(ctx, w * 0.81, h * 0.2, w * 0.14, h * 0.6, "rgba(5,18,31,0.8)", "rgba(125,211,252,0.22)");
  srLabel(ctx, tr, ["ρn", "ρn", "ρn", "ρn", "ρn", "ρn"], w * 0.85, h * 0.25, 16, "#a5f3fc");
  srGauge(ctx, w * 0.825, h * 0.31, w * 0.11, 12, b, "#0ea5e9", "#67e8f9");
  srValue(ctx, count, w * 0.88, h * 0.43, 25, "#e0f2fe", "center", 0);
  srLabel(ctx, tr, ["rod", "rod", "rod", "棒", "棒", "tige"], w * 0.85, h * 0.55, 13, "#cbd5e1");
  srGauge(ctx, w * 0.825, h * 0.61, w * 0.11, 12, a, "#475569", "#cbd5e1");
  srValue(ctx, a, w * 0.88, h * 0.72, 19, "#e2e8f0", "center");
  ctx.restore();
}

function srNuclearRadiation(ctx, w, h, p, t, a, b, tr) {
  ctx.save();
  srGrid(ctx, w, h, Math.min(w, h) / 11, "rgba(148,163,184,0.06)", 0, 0);
  var sx = w * 0.12, dx = w * 0.88, cy = h * 0.5;
  var fx0 = w * 0.36, fx1 = w * 0.72;
  var alphaBend = h * (0.025 + a * 0.09) / (0.45 + b * 0.55);
  var betaBend = h * (0.12 + a * 0.32) / (0.35 + b * 0.65);
  srHalo(ctx, sx, cy, Math.min(w, h) * 0.12, "#f59e0b", 0.2);
  srDisk(ctx, sx, cy, Math.min(w, h) * 0.045, "#fff7ed", "#f59e0b", "#fbbf24");
  ctx.fillStyle = "rgba(59,130,246,0.08)"; ctx.fillRect(fx0, h * 0.16, fx1 - fx0, h * 0.68);
  ctx.strokeStyle = "rgba(96,165,250,0.2)"; ctx.lineWidth = 1; ctx.strokeRect(fx0, h * 0.16, fx1 - fx0, h * 0.68);
  for (var i = 0; i < 7; i++) {
    var xx = fx0 + (i + 0.5) / 7 * (fx1 - fx0);
    ctx.save(); ctx.strokeStyle = "rgba(147,197,253,0.25)"; ctx.setLineDash([3, 5]); ctx.beginPath(); ctx.moveTo(xx, h * 0.2); ctx.lineTo(xx, h * 0.8); ctx.stroke(); ctx.restore();
  }
  ctx.fillStyle = "#dc2626"; ctx.fillRect(fx0, h * 0.13, fx1 - fx0, h * 0.055);
  ctx.fillStyle = "#2563eb"; ctx.fillRect(fx0, h * 0.815, fx1 - fx0, h * 0.055);
  srLabel(ctx, tr, ["N", "N", "N", "N", "N", "N"], fx0 + 12, h * 0.165, 12, "#fff");
  srLabel(ctx, tr, ["S", "S", "S", "S", "S", "S"], fx0 + 12, h * 0.85, 12, "#fff");
  srLabel(ctx, tr, ["B", "B", "B", "B", "B", "B"], fx1 - 12, h * 0.5, 18, "#93c5fd", "right");
  function pathY(x, bend, sign) {
    if (x <= fx0) return cy;
    if (x >= fx1) return cy + sign * bend * (1 + (x - fx1) / Math.max(1, dx - fx1) * 0.22);
    var u = (x - fx0) / (fx1 - fx0), e = u * u * (3 - 2 * u);
    return cy + sign * bend * e;
  }
  function drawPath(color, bend, sign) {
    ctx.save(); ctx.strokeStyle = color; ctx.lineWidth = 2.2; ctx.shadowColor = color; ctx.shadowBlur = 8; ctx.beginPath();
    for (var j = 0; j <= 80; j++) {
      var x = sx + 22 + j / 80 * (dx - sx - 30), y = pathY(x, bend, sign);
      if (!j) ctx.moveTo(x, y); else ctx.lineTo(x, y);
    }
    ctx.stroke(); ctx.restore();
  }
  drawPath("#fbbf24", alphaBend, -1);
  drawPath("#22d3ee", betaBend, 1);
  for (i = 0; i < 15; i++) {
    var u = srFract(i / 15 + t * (0.08 + b * 0.05));
    var x = sx + 22 + u * (dx - sx - 30), y = pathY(x, alphaBend, -1);
    ctx.globalAlpha = 0.35 + 0.65 * u; ctx.fillStyle = "#fde68a"; ctx.beginPath(); ctx.arc(x, y, 4.2, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = "#fff7ed"; ctx.beginPath(); ctx.arc(x - 3, y, 2.2, 0, Math.PI * 2); ctx.fill(); ctx.beginPath(); ctx.arc(x + 3, y, 2.2, 0, Math.PI * 2); ctx.fill();
  }
  for (i = 0; i < 22; i++) {
    u = srFract(i / 22 + t * (0.11 + b * 0.06));
    x = sx + 22 + u * (dx - sx - 30); y = pathY(x, betaBend, 1);
    ctx.globalAlpha = 0.35 + 0.65 * u; ctx.fillStyle = "#67e8f9"; ctx.beginPath(); ctx.arc(x, y, 2.8, 0, Math.PI * 2); ctx.fill();
  }
  ctx.globalAlpha = 1;
  srLabel(ctx, tr, ["α +", "α +", "α +", "α +", "α +", "α +"], w * 0.055, cy - alphaBend * 0.55, 20, "#fbbf24", "center");
  srLabel(ctx, tr, ["β −", "β −", "β −", "β −", "β −", "β −"], w * 0.055, cy + betaBend * 0.55, 20, "#22d3ee", "center");
  srLabel(ctx, tr, ["r = mv / |q|B", "r = mv / |q|B", "r = mv / |q|B", "r = mv / |q|B", "r = mv / |q|B", "r = mv / |q|B"], w * 0.54, h * 0.91, 14, "#cbd5e1", "center");
  ctx.restore();
}

function srNuclearGamma(ctx, w, h, p, t, a, b, tr) {
  ctx.save();
  var sx = w * 0.13, cy = h * 0.5, bx = w * 0.45, thick = w * (0.055 + a * 0.16), bh = h * 0.54;
  srHalo(ctx, sx, cy, Math.min(w, h) * 0.2, "#e879f9", 0.25);
  srDisk(ctx, sx, cy, Math.min(w, h) * 0.047, "#fdf4ff", "#c026d3", "#f0abfc");
  var mu = 2.2 + a * 5.5 + (1 - b) * 1.8, trans = Math.exp(-mu * (0.5 + a * 2.2));
  for (var i = 0; i < 28; i++) {
    var y = cy - bh * 0.46 + bh * 0.92 * i / 27;
    var bend = (srRnd(i, 51) - 0.5) * bh * 0.08;
    ctx.save(); ctx.strokeStyle = "rgba(232,121,249,0.72)"; ctx.lineWidth = 1.3;
    ctx.beginPath(); ctx.moveTo(sx + 24, y); ctx.lineTo(bx, y + bend * 0.2); ctx.stroke();
    if (srRnd(i, 52) < trans * 1.8) {
      ctx.globalAlpha = 0.2 + trans * 0.8;
      ctx.beginPath(); ctx.moveTo(bx + thick, y + bend * 0.8); ctx.lineTo(w * 0.87, y + bend); ctx.stroke();
    }
    ctx.restore();
    if (srRnd(i, 53) < 0.7) {
      ctx.fillStyle = srRGBA("#f5d0fe", 0.15 + trans * 0.4);
      ctx.beginPath(); ctx.arc(bx + thick * srRnd(i, 54), y + bend * srRnd(i, 55), 1.8, 0, Math.PI * 2); ctx.fill();
    }
  }
  ctx.save();
  ctx.globalCompositeOperation = "lighter";
  var gammaPhotons = srRenderState.fastParticles ? 12 : 22;
  for (i = 0; i < gammaPhotons; i++) {
    var rayY = cy - bh * 0.45 + bh * 0.9 * i / Math.max(1, gammaPhotons - 1);
    var rayBend = (srRnd(i, 57) - 0.5) * bh * 0.06;
    var photon = srFract(t * (0.34 + a * 0.48) + srRnd(i, 58));
    var stopX = bx + thick * (0.18 + srRnd(i, 59) * 0.72);
    var photonX = sx + 26 + (stopX - sx - 26) * photon;
    var photonY = rayY + rayBend * photon * 0.25;
    ctx.strokeStyle = "rgba(240,171,252,0.45)"; ctx.lineWidth = 1.4;
    ctx.beginPath(); ctx.moveTo(photonX - 20, photonY); ctx.lineTo(photonX, photonY); ctx.stroke();
    ctx.fillStyle = "rgba(255,255,255,0.9)";
    ctx.beginPath(); ctx.arc(photonX, photonY, 1.8, 0, Math.PI * 2); ctx.fill();
    if (photon > 0.86) {
      var impact = (photon - 0.86) / 0.14;
      ctx.strokeStyle = "rgba(253,224,71," + ((1 - impact) * 0.48).toFixed(3) + ")";
      ctx.beginPath(); ctx.arc(stopX, photonY, 2 + impact * 7, 0, Math.PI * 2); ctx.stroke();
    }
  }
  var shieldSweep = cy - bh * 0.48 + bh * 0.96 * srFract(t * 0.19);
  ctx.fillStyle = "rgba(226,232,240,0.08)";
  ctx.fillRect(bx - 2, shieldSweep - 10, thick + 8, 20);
  ctx.restore();
  for (i = 0; i < 5; i++) {
    var ox = i * 5, oy = -i * 4;
    srPanel(ctx, bx + ox, cy - bh / 2 + oy, thick / 5, bh, i % 2 ? "#475569" : "#64748b", "rgba(226,232,240,0.45)", 2);
    ctx.fillStyle = "rgba(15,23,42,0.25)"; ctx.fillRect(bx + ox + thick * 0.025, cy - bh / 2 + oy, 2, bh);
  }
  ctx.fillStyle = "rgba(6,15,26,0.88)"; ctx.fillRect(w * 0.87, cy - bh * 0.55, w * 0.07, bh * 1.1);
  srHalo(ctx, w * 0.875, cy, bh * 0.52, "#e879f9", trans * 0.32);
  srLabel(ctx, tr, ["Pb", "Pb", "Pb", "Pb", "Pb", "Pb"], bx + thick * 0.5, cy - bh * 0.59, 18, "#e2e8f0", "center");
  srLabel(ctx, tr, ["I/I₀", "I/I₀", "I/I₀", "I/I₀", "I/I₀", "I/I₀"], w * 0.79, h * 0.2, 14, "#f5d0fe");
  srValue(ctx, trans, w * 0.84, h * 0.26, 24, "#f0abfc", "center", 3);
  srGauge(ctx, w * 0.76, h * 0.31, w * 0.16, 12, trans, "#7e22ce", "#f0abfc");
  srLabel(ctx, tr, ["μ", "μ", "μ", "μ", "μ", "μ"], w * 0.79, h * 0.72, 14, "#cbd5e1");
  srValue(ctx, mu, w * 0.84, h * 0.78, 20, "#e2e8f0", "center", 1);
  ctx.restore();
}

function srNuclearDecay(ctx, w, h, p, t, a, b, tr) {
  ctx.save();
  var half = 0.8 + a * 6.2, cycles = p * 4, ratio = Math.pow(2, -cycles);
  var cx = w * 0.27, cy = h * 0.49, rr = Math.min(w * 0.25, h * 0.3);
  srHalo(ctx, cx, cy, rr * 1.4, "#14b8a6", 0.1);
  srEllipse(ctx, cx, cy, rr, rr * 0.92, 0, "rgba(94,234,212,0.35)", 2);
  for (var j = 0; j < 4; j++) for (var i = 0; i < 7; i++) {
    var id = j * 7 + i, x = cx + (i - 3) * rr * 0.24, y = cy + (j - 1.5) * rr * 0.21;
    if (Math.hypot(x - cx, y - cy) > rr * 0.85) continue;
    var threshold = srRnd(id, 61);
    var alive = threshold <= ratio;
    if (alive) {
      ctx.fillStyle = "#5eead4"; ctx.beginPath(); ctx.arc(x, y, 6, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = "#ccfbf1"; ctx.beginPath(); ctx.arc(x - 1.5, y - 1.5, 2, 0, Math.PI * 2); ctx.fill();
    } else {
      ctx.fillStyle = "rgba(100,116,139,0.45)"; ctx.beginPath(); ctx.arc(x, y, 5, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = "#94a3b8"; ctx.lineWidth = 1; ctx.stroke();
      if (ratio - threshold > -0.05 && ratio - threshold < 0) {
        ctx.strokeStyle = "rgba(94,234,212,0.75)";
        ctx.beginPath(); ctx.arc(x, y, 9, 0, Math.PI * 2); ctx.stroke();
      }
    }
  }
  ctx.save();
  ctx.globalCompositeOperation = "lighter";
  ctx.strokeStyle = "rgba(94,234,212,0.24)"; ctx.lineWidth = 1; ctx.setLineDash([3, 8]);
  ctx.lineDashOffset = -t * 8; ctx.beginPath(); ctx.arc(cx, cy, rr * 1.04, 0, Math.PI * 2); ctx.stroke(); ctx.setLineDash([]);
  var emissionCount = srRenderState.fastParticles ? 8 : 16;
  for (i = 0; i < emissionCount; i++) {
    var emission = srFract(t * (0.12 + srRnd(i, 62) * 0.12) + srRnd(i, 63));
    var emissionAngle = srRnd(i, 64) * Math.PI * 2 + emission * 0.32;
    var emissionRadius = rr * (0.22 + emission * 0.94);
    var ex = cx + Math.cos(emissionAngle) * emissionRadius;
    var ey = cy + Math.sin(emissionAngle) * emissionRadius * 0.92;
    var emissionAlpha = Math.sin(emission * Math.PI) * (0.12 + ratio * 0.42);
    ctx.fillStyle = "rgba(153,246,228," + emissionAlpha.toFixed(3) + ")";
    ctx.beginPath(); ctx.arc(ex, ey, 1.2 + (1 - emission) * 1.8, 0, Math.PI * 2); ctx.fill();
  }
  ctx.restore();
  var gx = w * 0.55, gy = h * 0.18, gw = w * 0.34, gh = h * 0.62;
  srPanel(ctx, gx, gy, gw, gh, "rgba(5,18,31,0.82)", "rgba(94,234,212,0.22)");
  ctx.save(); ctx.translate(gx, gy); ctx.strokeStyle = "rgba(203,213,225,0.45)"; ctx.lineWidth = 1;
  ctx.beginPath(); ctx.moveTo(36, gh - 32); ctx.lineTo(gw - 18, gh - 32); ctx.moveTo(36, 18); ctx.lineTo(36, gh - 32); ctx.stroke(); ctx.restore();
  for (i = 0; i <= 4; i++) {
    var xx = gx + 36 + i / 4 * (gw - 54), yy = gy + gh - 32 - Math.pow(0.5, i) * (gh - 50);
    ctx.strokeStyle = "rgba(94,234,212,0.18)"; ctx.setLineDash([3, 5]); ctx.beginPath(); ctx.moveTo(xx, yy); ctx.lineTo(xx, gy + gh - 32); ctx.stroke(); ctx.setLineDash([]);
    ctx.fillStyle = "rgba(94,234,212,0.45)"; ctx.beginPath(); ctx.arc(xx, yy, 2.2, 0, Math.PI * 2); ctx.fill();
    srValue(ctx, i, xx, gy + gh - 17, 10, "#94a3b8", "center", 0);
  }
  ctx.save(); ctx.strokeStyle = "rgba(45,212,191,0.34)"; ctx.lineWidth = 2; ctx.beginPath();
  for (i = 0; i <= 80; i++) {
    var u = i / 80, yv = Math.pow(0.5, u * 4);
    xx = gx + 36 + u * (gw - 54); yy = gy + gh - 32 - yv * (gh - 50);
    if (!i) ctx.moveTo(xx, yy); else ctx.lineTo(xx, yy);
  }
  ctx.stroke(); ctx.restore();
  var uNow = srClamp(cycles / 4, 0, 1);
  if (uNow > 0.005) {
    ctx.save();
    ctx.fillStyle = "rgba(45,212,191,0.14)";
    ctx.beginPath();
    ctx.moveTo(gx + 36, gy + gh - 32);
    for (i = 0; i <= 48; i++) {
      var ut = uNow * (i / 48), yvt = Math.pow(0.5, ut * 4);
      ctx.lineTo(gx + 36 + ut * (gw - 54), gy + gh - 32 - yvt * (gh - 50));
    }
    ctx.lineTo(gx + 36 + uNow * (gw - 54), gy + gh - 32);
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = "#5eead4"; ctx.lineWidth = 2.6; ctx.beginPath();
    for (i = 0; i <= 48; i++) {
      var ut2 = uNow * (i / 48), yvt2 = Math.pow(0.5, ut2 * 4);
      var cx2 = gx + 36 + ut2 * (gw - 54), cy2 = gy + gh - 32 - yvt2 * (gh - 50);
      if (!i) ctx.moveTo(cx2, cy2); else ctx.lineTo(cx2, cy2);
    }
    ctx.stroke();
    ctx.restore();
  }
  var px = gx + 36 + uNow * (gw - 54), py = gy + gh - 32 - ratio * (gh - 50);
  ctx.save(); ctx.strokeStyle = "rgba(153,246,228,0.45)"; ctx.setLineDash([3, 3]);
  ctx.beginPath(); ctx.moveTo(gx + 36, py); ctx.lineTo(px, py); ctx.lineTo(px, gy + gh - 32); ctx.stroke(); ctx.restore();
  srHalo(ctx, px, py, 16, "#2dd4bf", 0.3); ctx.fillStyle = "#ccfbf1"; ctx.beginPath(); ctx.arc(px, py, 4.5, 0, Math.PI * 2); ctx.fill();
  srLabel(ctx, tr, ["N/N₀", "N/N₀", "N/N₀", "N/N₀", "N/N₀", "N/N₀"], gx + 12, gy + 12, 12, "#99f6e4");
  srLabel(ctx, tr, ["t/T½", "t/T½", "t/T½", "t/T½", "t/T½", "t/T½"], gx + gw - 12, gy + gh - 5, 11, "#94a3b8", "right");
  srValue(ctx, ratio, w * 0.27, h * 0.82, 23, "#5eead4", "center", 3);
  srValue(ctx, cycles * half, w * 0.27, h * 0.88, 13, "#94a3b8", "center", 1);
  ctx.restore();
}

function srNuclearDating(ctx, w, h, p, t, a, b, tr) {
  ctx.save();
  var half = [5730, 7140, 1600][Math.min(2, Math.floor(a * 3))];
  var ageHL = p * 5, parent = Math.pow(2, -ageHL), initial = 36 + Math.round(b * 20);
  var cx = w * 0.27, cy = h * 0.5, r = Math.min(w * 0.24, h * 0.29);
  srDisk(ctx, cx, cy, r, "#475569", "#1e293b", "#94a3b8");
  ctx.save(); ctx.beginPath(); ctx.arc(cx, cy, r * 0.9, 0, Math.PI * 2); ctx.clip();
  for (var j = 0; j < 6; j++) {
    ctx.fillStyle = j % 2 ? "rgba(120,113,108,0.4)" : "rgba(87,83,78,0.35)";
    ctx.fillRect(cx - r, cy - r + j * r / 3, r * 2, r / 3);
  }
  var alive = Math.round(initial * parent);
  for (var i = 0; i < initial; i++) {
    var ang = srRnd(i, 71) * Math.PI * 2, rad = Math.sqrt(srRnd(i, 72)) * r * 0.82;
    var x = cx + Math.cos(ang) * rad, y = cy + Math.sin(ang) * rad;
    ctx.fillStyle = i < alive ? "#fbbf24" : "#2dd4bf";
    ctx.globalAlpha = i < alive ? 0.95 : 0.7;
    ctx.beginPath(); ctx.arc(x, y, i < alive ? 3.2 : 2.4, 0, Math.PI * 2); ctx.fill();
  }
  ctx.globalAlpha = 1; ctx.restore();
  ctx.save();
  ctx.globalCompositeOperation = "lighter";
  for (i = 0; i < 16; i++) {
    var datePhase = srFract(t * (0.1 + srRnd(i, 73) * 0.08) + srRnd(i, 74));
    var dateAngle = srRnd(i, 75) * Math.PI * 2;
    var dateRadius = r * (0.15 + datePhase * 0.96);
    var dateAlpha = Math.sin(datePhase * Math.PI) * (0.08 + parent * 0.32);
    ctx.fillStyle = "rgba(254,243,199," + dateAlpha + ")";
    ctx.beginPath(); ctx.arc(cx + Math.cos(dateAngle) * dateRadius, cy + Math.sin(dateAngle) * dateRadius, 1 + (1 - datePhase) * 1.4, 0, Math.PI * 2); ctx.fill();
  }
  for (i = 0; i < 2; i++) {
    var dateWave = srFract(t * 0.09 + i * 0.5);
    ctx.strokeStyle = "rgba(251,191,36," + Math.sin(dateWave * Math.PI) * 0.12 * parent + ")";
    ctx.lineWidth = 1; ctx.beginPath(); ctx.arc(cx, cy, r * (0.94 + dateWave * 0.22), 0, Math.PI * 2); ctx.stroke();
  }
  ctx.restore();
  var gx = w * 0.57, gy = h * 0.2, gw = w * 0.31, gh = h * 0.6;
  srPanel(ctx, gx, gy, gw, gh, "rgba(5,18,31,0.82)", "rgba(251,191,36,0.24)");
  var mx = gx + gw * 0.5, my = gy + gh * 0.34, mr = Math.min(gw, gh) * 0.24;
  srEllipse(ctx, mx, my, mr, mr, 0, "rgba(251,191,36,0.45)", 5);
  ctx.save(); ctx.strokeStyle = "#fbbf24"; ctx.lineWidth = 5; ctx.beginPath(); ctx.arc(mx, my, mr, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * srFract(ageHL)); ctx.stroke(); ctx.restore();
  srArrow(ctx, mx, my, mx + Math.cos(-Math.PI / 2 + ageHL * Math.PI * 2) * mr * 0.65, my + Math.sin(-Math.PI / 2 + ageHL * Math.PI * 2) * mr * 0.65, "#fef3c7", 2, 7);
  srLabel(ctx, tr, ["T½", "T½", "T½", "T½", "T½", "T½"], mx, gy + gh * 0.68, 14, "#fbbf24", "center");
  srValue(ctx, half, mx, gy + gh * 0.77, 24, "#fef3c7", "center", 0);
  srLabel(ctx, tr, ["hạt mẹ", "parent", "parent", "parent", "parent", "parent"], gx + 18, gy + 18, 11, "#94a3b8");
  srGauge(ctx, gx + 18, gy + gh * 0.9, gw * 0.34, 9, parent, "#fbbf24", "#fef3c7");
  srLabel(ctx, tr, ["hạt con", "daughter", "daughter", "daughter", "daughter", "daughter"], gx + gw * 0.54, gy + 18, 11, "#94a3b8");
  srGauge(ctx, gx + gw * 0.54, gy + gh * 0.9, gw * 0.34, 9, 1 - parent, "#0f766e", "#5eead4");
  srValue(ctx, ageHL * half, w * 0.27, h * 0.84, 21, "#e2e8f0", "center", 0);
  ctx.restore();
}

function srNuclearBinding(ctx, w, h, p, t, a, b, tr) {
  ctx.save();
  var A = Math.round(16 + a * 208), bound = srClamp(p * 1.25, 0, 1);
  function srLocalBinding(x) { return x < 56 ? 8.65 * (1 - Math.exp(-x / 18)) : 8.65 - (x - 56) * 0.023; }
  var be = srLocalBinding(A), energy = be * A * bound;
  var cx = w * 0.27, cy = h * 0.49, r = Math.min(w * 0.2, h * 0.23) * (1.12 - bound * 0.12);
  srHalo(ctx, cx, cy, r * 2.4, "#a78bfa", bound * 0.24);
  var nDots = Math.max(8, Math.min(34, Math.round(6 + a * 28)));
  for (var i = 0; i < nDots; i++) {
    var ang = i * 2.399963 + t * 0.04, rad = Math.sqrt((i + 0.5) / nDots) * r;
    var x = cx + Math.cos(ang) * rad, y = cy + Math.sin(ang) * rad * 0.82;
    ctx.fillStyle = i % 2 ? "#c4b5fd" : "#67e8f9";
    ctx.beginPath(); ctx.arc(x, y, Math.max(3.5, r * 0.12), 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = "rgba(3,12,24,0.5)"; ctx.lineWidth = 1; ctx.stroke();
  }
  var gx = w * 0.53, gy = h * 0.16, gw = w * 0.36, gh = h * 0.65;
  srPanel(ctx, gx, gy, gw, gh, "rgba(5,18,31,0.82)", "rgba(167,139,250,0.25)");
  ctx.save(); ctx.translate(gx, gy); ctx.strokeStyle = "rgba(203,213,225,0.45)";
  ctx.beginPath(); ctx.moveTo(36, gh - 32); ctx.lineTo(gw - 18, gh - 32); ctx.moveTo(36, 18); ctx.lineTo(36, gh - 32); ctx.stroke(); ctx.restore();
  var uFe = (56 - 8) / 232, feX = gx + 36 + uFe * (gw - 54), feY = gy + gh - 32 - 8.65 / 9.5 * (gh - 50);
  ctx.save(); ctx.setLineDash([2, 4]); ctx.strokeStyle = "rgba(52,211,153,0.42)";
  ctx.beginPath(); ctx.moveTo(feX, feY); ctx.lineTo(feX, gy + gh - 32); ctx.stroke(); ctx.restore();
  srLabel(ctx, tr, ["⁵⁶Fe", "⁵⁶Fe", "⁵⁶Fe", "⁵⁶Fe", "⁵⁶Fe", "⁵⁶Fe"], feX, feY - 10, 10, "#6ee7b7", "center");
  ctx.save(); ctx.strokeStyle = "#a78bfa"; ctx.lineWidth = 2.5; ctx.beginPath();
  for (i = 0; i <= 100; i++) {
    var u = i / 100, mass = 8 + u * 232, val = srLocalBinding(mass);
    var xx = gx + 36 + u * (gw - 54), yy = gy + gh - 32 - val / 9.5 * (gh - 50);
    if (!i) ctx.moveTo(xx, yy); else ctx.lineTo(xx, yy);
  }
  ctx.stroke(); ctx.restore();
  var px = gx + 36 + (A - 8) / 232 * (gw - 54), py = gy + gh - 32 - be / 9.5 * (gh - 50);
  ctx.save(); ctx.setLineDash([3, 4]); ctx.strokeStyle = "#f0abfc"; ctx.beginPath();
  ctx.moveTo(gx + 36, py); ctx.lineTo(px, py); ctx.lineTo(px, gy + gh - 32); ctx.stroke(); ctx.restore();
  var bindPulse = 0.5 + 0.5 * Math.sin(t * 2.2);
  srHalo(ctx, px, py, 14 + bindPulse * 4, "#f0abfc", 0.25 + bindPulse * 0.15);
  ctx.fillStyle = "#f5d0fe"; ctx.beginPath(); ctx.arc(px, py, 5, 0, Math.PI * 2); ctx.fill();
  srLabel(ctx, tr, ["BE/A", "BE/A", "BE/A", "BE/A", "BE/A", "BE/A"], gx + 12, gy + 12, 12, "#ddd6fe");
  srLabel(ctx, tr, ["A", "A", "A", "A", "A", "A"], gx + gw - 12, gy + gh - 8, 12, "#94a3b8", "right");
  srValue(ctx, A, w * 0.27, h * 0.8, 20, "#e9d5ff", "center", 0);
  srValue(ctx, be, w * 0.27, h * 0.87, 16, "#c4b5fd", "center");
  srValue(ctx, energy, w * 0.69, h * 0.87, 16, "#f5d0fe", "center", 0);
  ctx.restore();
}

function srNuclearFission(ctx, w, h, p, t, a, b, tr) {
  ctx.save();
  var cx = w * 0.5, cy = h * 0.5, q = srClamp((p - 0.12) / 0.88, 0, 1);
  var split = srClamp((p - 0.24) / 0.28, 0, 1), burst = Math.sin(Math.PI * srClamp(q * 1.08, 0, 1));
  var shake = burst * 5.5;
  ctx.translate(Math.sin(t * 47) * shake, Math.cos(t * 53) * shake * 0.7);
  srGrid(ctx, w, h, Math.min(w, h) / 12, "rgba(148,163,184,0.06)", t * 3, 0);
  if (burst > 0.01) srHalo(ctx, cx, cy, Math.min(w, h) * (0.15 + q * 0.5), "#fb923c", burst * 0.5);
  if (split < 0.95) {
    ctx.save(); ctx.translate(cx, cy); ctx.scale(1 + split * 1.6, 1 - split * 0.35);
    srNucleus(ctx, 0, 0, Math.min(w, h) * 0.075, t * 0.15, 18, 0.7); ctx.restore();
  }
  if (split > 0) {
    var drift = split * Math.min(w, h) * 0.15;
    srNucleus(ctx, cx - drift, cy - drift * 0.2, Math.min(w, h) * 0.052, t * 0.2, 11, 0.8);
    srNucleus(ctx, cx + drift * 0.8, cy + drift * 0.3, Math.min(w, h) * 0.047, -t * 0.18, 10, 0.8);
  }
  var maxR = Math.hypot(w, h) * 0.58;
  for (var i = 0; i < 8; i++) {
    var rr = Math.max(0, q - 0.08 - i * 0.025) * maxR * (0.62 + i * 0.075);
    if (rr <= 0) continue;
    ctx.save(); ctx.globalAlpha = (1 - q) * (0.8 - i * 0.065);
    srEllipse(ctx, cx, cy, rr, rr * (0.38 + i * 0.025), -0.12, i % 2 ? "#fbbf24" : "#fb923c", 3 + (7 - i) * 0.45);
    ctx.restore();
  }
  var sparkN = srRenderState.fastParticles ? 42 : 92;
  for (i = 0; i < sparkN; i++) {
    var ang = srRnd(i, 81) * Math.PI * 2, speed = 0.2 + srRnd(i, 82) * 0.95;
    var d = q * maxR * speed, x = cx + Math.cos(ang) * d, y = cy + Math.sin(ang) * d * 0.68;
    ctx.globalAlpha = burst * (0.35 + srRnd(i, 83) * 0.65);
    ctx.strokeStyle = i % 3 ? "#fde68a" : "#67e8f9"; ctx.lineWidth = 1 + srRnd(i, 84) * 2;
    ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x - Math.cos(ang) * (5 + q * 16), y - Math.sin(ang) * (5 + q * 16)); ctx.stroke();
  }
  ctx.globalAlpha = 1;
  var debrisN = srRenderState.fastParticles ? 16 : 34;
  for (i = 0; i < debrisN; i++) {
    ang = srRnd(i, 85) * Math.PI * 2; d = q * maxR * (0.25 + srRnd(i, 86) * 0.72);
    x = cx + Math.cos(ang) * d; y = cy + Math.sin(ang) * d * 0.65;
    ctx.save(); ctx.translate(x, y); ctx.rotate(ang + t * (0.4 + srRnd(i, 87)));
    ctx.globalAlpha = burst * 0.85;
    srPolygon(ctx, [[-4, -2], [6, 0], [-2, 3]], i % 2 ? "#94a3b8" : "#f97316");
    ctx.restore();
  }
  ctx.restore();
}

function srNuclearFusion(ctx, w, h, p, t, a, b, tr) {
  ctx.save();
  var cx = w * 0.5, cy = h * 0.51, R = Math.min(w, h) * 0.27;
  var lawson = (0.35 + a * 1.2) * (0.4 + b * 1.8), ignited = lawson > 0.95;
  srHalo(ctx, cx, cy, R * 1.8, ignited ? "#fbbf24" : "#22d3ee", 0.2);
  for (var i = 0; i < 7; i++) srEllipse(ctx, cx, cy, R * (0.55 + i * 0.11), R * (0.22 + i * 0.065), -0.25 + i * 0.04, "rgba(34,211,238,0.2)", 1.3);
  for (i = 0; i < 12; i++) {
    var ang = i / 12 * Math.PI * 2;
    ctx.save(); ctx.translate(cx + Math.cos(ang) * R * 1.02, cy + Math.sin(ang) * R * 0.48); ctx.rotate(ang);
    ctx.fillStyle = "#0e7490"; ctx.strokeStyle = "#67e8f9"; ctx.lineWidth = 1;
    srRoundRect(ctx, -5, -15, 10, 30, 4); ctx.fill(); ctx.stroke(); ctx.restore();
  }
  var approach = srClamp(p * 1.5, 0, 1), sep = (1 - approach) * w * 0.22;
  if (p < 0.7) {
    srNucleus(ctx, cx - sep, cy, 18 + a * 5, t * 0.3, 2, 0.4);
    srNucleus(ctx, cx + sep, cy, 20 + a * 6, -t * 0.25, 3, 0.4);
    srLabel(ctx, tr, ["D", "D", "D", "D", "D", "D"], cx - sep, cy - 38, 17, "#a5f3fc", "center");
    srLabel(ctx, tr, ["T", "T", "T", "T", "T", "T"], cx + sep, cy - 38, 17, "#c4b5fd", "center");
  }
  if (p >= 0.58) {
    var q = srClamp((p - 0.58) / 0.42, 0, 1);
    srNucleus(ctx, cx, cy, 25 + a * 8, t * 0.2, 6, ignited ? 1 : 0.5);
    srHalo(ctx, cx, cy, 75 + q * 40, ignited ? "#fbbf24" : "#38bdf8", 0.3 + q * 0.3);
    srArrow(ctx, cx + 25, cy, cx + 25 + q * w * 0.27, cy - q * h * 0.08, "#fef3c7", 2, 8);
    ctx.fillStyle = "#fff7ed"; ctx.beginPath(); ctx.arc(cx + 25 + q * w * 0.27, cy - q * h * 0.08, 4, 0, Math.PI * 2); ctx.fill();
    srLabel(ctx, tr, ["⁴He", "⁴He", "⁴He", "⁴He", "⁴He", "⁴He"], cx, cy + 52, 15, "#fde68a", "center");
  }
  for (i = 0; i < 30; i++) {
    var u = srFract(srRnd(i, 91) + t * (0.04 + a * 0.09));
    var rr = R * (0.35 + srRnd(i, 92) * 0.75), aa = u * Math.PI * 2;
    ctx.fillStyle = i % 2 ? "#67e8f9" : "#c4b5fd"; ctx.globalAlpha = 0.25 + b * 0.5;
    ctx.beginPath(); ctx.arc(cx + Math.cos(aa) * rr, cy + Math.sin(aa) * rr * 0.42, 1.8, 0, Math.PI * 2); ctx.fill();
  }
  ctx.globalAlpha = 1;
  srPanel(ctx, w * 0.78, h * 0.23, w * 0.16, h * 0.54, "rgba(5,18,31,0.82)", "rgba(34,211,238,0.24)");
  srLabel(ctx, tr, ["nτ", "nτ", "nτ", "nτ", "nτ", "nτ"], w * 0.83, h * 0.29, 17, "#a5f3fc");
  srValue(ctx, lawson, w * 0.86, h * 0.38, 23, ignited ? "#fbbf24" : "#67e8f9", "center");
  srGauge(ctx, w * 0.8, h * 0.46, w * 0.12, 12, lawson / 2.2, "#22d3ee", "#fbbf24");
  srLabel(ctx, tr, ["T", "T", "T", "T", "T", "T"], w * 0.815, h * 0.59, 13, "#cbd5e1");
  srGauge(ctx, w * 0.8, h * 0.64, w * 0.12, 10, a, "#38bdf8", "#fb923c");
  srLabel(ctx, tr, ["τ", "τ", "τ", "τ", "τ", "τ"], w * 0.815, h * 0.72, 13, "#cbd5e1");
  srGauge(ctx, w * 0.8, h * 0.77, w * 0.12, 10, b, "#0ea5e9", "#a78bfa");
  ctx.restore();
}

function srNuclearOverheat(ctx, w, h, p, t, a, b, tr) {
  ctx.save();
  var cx = w * 0.36, cy = h * 0.52, r = Math.min(w * 0.19, h * 0.25);
  var temp = srClamp(0.2 + p * 0.62 + a * 0.32 - b * 0.25, 0, 1);
  var hot = srMix("#22d3ee", "#ef4444", temp);
  srHalo(ctx, cx, cy, r * 2.4, hot, 0.2 + temp * 0.22);
  srEllipse(ctx, cx, cy, r * 1.25, r * 1.1, 0, "rgba(148,163,184,0.35)", 2);
  srDisk(ctx, cx, cy, r, srMix(hot, "#fff7ed", 0.35), hot, "#fca5a5");
  for (var i = 0; i < 10; i++) {
    var ang = i * 2.399 + t * 0.08, rr = r * (0.25 + srRnd(i, 101) * 0.6);
    ctx.fillStyle = "rgba(255,255,255,0.25)"; ctx.beginPath(); ctx.arc(cx + Math.cos(ang) * rr, cy + Math.sin(ang) * rr, 3 + temp * 4, 0, Math.PI * 2); ctx.fill();
  }
  for (i = 0; i < 18; i++) {
    var u = srFract(srRnd(i, 102) + t * (0.08 + temp * 0.15));
    var x = cx + (srRnd(i, 103) - 0.5) * r * 1.7, y = cy - r * 0.65 - u * h * 0.34;
    ctx.globalAlpha = (1 - u) * temp;
    srArrow(ctx, x, y + 12, x + Math.sin(t + i) * 3, y, "#fb923c", 1.4, 5);
  }
  ctx.globalAlpha = 1;
  var ex = w * 0.69, ey = h * 0.42;
  for (i = 0; i < 8; i++) {
    ctx.fillStyle = i % 2 ? "#334155" : "#475569"; ctx.fillRect(ex + i * 13, ey - 45 + i * 2, 8, 105 - i * 4);
  }
  ctx.save(); ctx.strokeStyle = "#38bdf8"; ctx.lineWidth = 6; ctx.lineCap = "round";
  ctx.beginPath(); ctx.moveTo(cx + r, cy + r * 0.35); ctx.bezierCurveTo(w * 0.55, cy + r, w * 0.56, ey + 60, ex, ey + 60); ctx.stroke();
  ctx.strokeStyle = "#a5f3fc"; ctx.lineWidth = 2; ctx.setLineDash([7, 10]); ctx.lineDashOffset = -t * (20 + b * 40); ctx.stroke(); ctx.restore();
  var tx = w * 0.84, ty = h * 0.28, th = h * 0.46;
  srPanel(ctx, tx - 16, ty - 15, 32, th + 30, "rgba(5,18,31,0.85)", "rgba(148,163,184,0.3)", 15);
  ctx.fillStyle = srMix("#22d3ee", "#ef4444", temp); srRoundRect(ctx, tx - 8, ty + th * (1 - temp), 16, th * temp, 7); ctx.fill();
  for (i = 0; i <= 4; i++) { ctx.fillStyle = "#e2e8f0"; ctx.fillRect(tx + 17, ty + th * i / 4, 7, 1); }
  srValue(ctx, 20 + temp * 980, tx, ty + th + 35, 18, hot, "center", 0);
  srGauge(ctx, w * 0.62, h * 0.79, w * 0.22, 12, b, "#0ea5e9", "#67e8f9");
  ctx.restore();
}

function srNuclearPassive(ctx, w, h, p, t, a, b, tr) {
  ctx.save();
  var vx = w * 0.16, vy = h * 0.26, vw = w * 0.3, vh = h * 0.48;
  var temp = srClamp(0.2 + a * 0.55 + p * 0.2, 0, 1), hot = srMix("#fbbf24", "#ef4444", temp);
  srPanel(ctx, vx, vy, vw, vh, "rgba(8,25,39,0.85)", "rgba(148,197,220,0.4)", 22);
  srHalo(ctx, vx + vw * 0.5, vy + vh * 0.72, vw * 0.55, hot, 0.28);
  srDisk(ctx, vx + vw * 0.5, vy + vh * 0.73, vw * 0.18, "#fff7ed", hot, "#fb7185");
  var rx = w * 0.67, ry = h * 0.23, rw = w * 0.23, rh = h * 0.5;
  for (var i = 0; i < 10; i++) {
    ctx.fillStyle = i % 2 ? "#334155" : "#475569"; ctx.fillRect(rx + i * rw / 10, ry, rw / 14, rh);
  }
  ctx.save(); ctx.strokeStyle = "#64748b"; ctx.lineWidth = 3; ctx.strokeRect(rx - 5, ry - 5, rw + 10, rh + 10); ctx.restore();
  var loop = [];
  loop.push([vx + vw * 0.78, vy + vh * 0.68]); loop.push([w * 0.55, vy + vh * 0.68]); loop.push([w * 0.59, ry + rh * 0.82]); loop.push([rx, ry + rh * 0.82]); loop.push([rx, ry + rh * 0.18]); loop.push([w * 0.57, ry + rh * 0.18]); loop.push([w * 0.54, vy + vh * 0.22]); loop.push([vx + vw * 0.78, vy + vh * 0.22]);
  srCurveArrow(ctx, loop, srMix("#22d3ee", "#fb923c", temp * 0.35), 7, 10);
  for (i = 0; i < 34; i++) {
    var u = srFract(srRnd(i, 111) + t * (0.025 + b * 0.08));
    var seg = Math.floor(u * (loop.length - 1)), f = u * (loop.length - 1) - seg;
    var x = loop[seg][0] + (loop[seg + 1][0] - loop[seg][0]) * f;
    var y = loop[seg][1] + (loop[seg + 1][1] - loop[seg][1]) * f;
    ctx.fillStyle = seg < 3 ? "#fb923c" : "#67e8f9"; ctx.globalAlpha = 0.45 + b * 0.45;
    ctx.beginPath(); ctx.arc(x, y, 2.6, 0, Math.PI * 2); ctx.fill();
  }
  ctx.globalAlpha = 1;
  for (i = 0; i < 7; i++) {
    var xx = rx + (i + 0.5) * rw / 7;
    srArrow(ctx, xx, ry + rh * 0.7, xx + Math.sin(t * 0.5 + i) * 4, ry + rh * 0.15, "rgba(165,243,252,0.55)", 1.2, 5);
  }
  srLabel(ctx, tr, ["đối lưu tự nhiên", "natural circulation", "自然循环", "自然循環", "자연 순환", "circulation naturelle"], w * 0.54, h * 0.84, 13, "#a5f3fc", "center");
  srGauge(ctx, w * 0.14, h * 0.82, w * 0.26, 11, temp, "#fbbf24", "#ef4444");
  srGauge(ctx, w * 0.68, h * 0.82, w * 0.22, 11, b, "#0e7490", "#67e8f9");
  ctx.restore();
}

function srNuclearTokamak(ctx, w, h, p, t, a, b, tr, sim) {
  ctx.save();
  srBack(ctx, w, h, "#07131c", "#02070d");
  srGrid(ctx, w, h, Math.max(24, Math.min(w, h) / 22), "rgba(83,150,177,0.075)");
  var state = sim || {};
  var explosion = clamp(srNum(state.tokamakExplode, 0), 0, 1);
  var cx = w * .5, top = h * .085 + explosion * h * .035, bottom = h * .875 - explosion * h * .04;
  var rx = Math.min(w * .225, h * .25) * (1 - explosion * .12), ry = rx * .27;
  var coreY = h * .535, R = rx * .64, tube = rx * .2;
  var plasmaX = cx - explosion * rx * .28, plasmaY = coreY + explosion * h * .06;
  var towerH = bottom - top, plasmaRot = t * (.12 + a * .08), pulse = .5 + .5 * Math.sin(t * 2.2);
  var shellX = -explosion * rx * 1.12, shellY = -explosion * h * .055;
  var coilSpread = 1 + explosion * .95;
  var i, j, u, v, pt;
  var panel = function(x, y, ww, hh, radius) {
    ctx.beginPath();
    ctx.moveTo(x + radius, y); ctx.lineTo(x + ww - radius, y); ctx.quadraticCurveTo(x + ww, y, x + ww, y + radius);
    ctx.lineTo(x + ww, y + hh - radius); ctx.quadraticCurveTo(x + ww, y + hh, x + ww - radius, y + hh);
    ctx.lineTo(x + radius, y + hh); ctx.quadraticCurveTo(x, y + hh, x, y + hh - radius);
    ctx.lineTo(x, y + radius); ctx.quadraticCurveTo(x, y, x + radius, y); ctx.closePath();
  };

  var floorGlow = ctx.createRadialGradient(cx, bottom + ry * .25, 0, cx, bottom + ry * .25, rx * 1.35);
  floorGlow.addColorStop(0, "rgba(48,132,157,.24)"); floorGlow.addColorStop(.55, "rgba(15,35,48,.38)"); floorGlow.addColorStop(1, "rgba(2,6,13,0)");
  ctx.fillStyle = floorGlow; ctx.beginPath(); ctx.ellipse(cx, bottom + ry * .25, rx * 1.35, ry * .75, 0, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = "#09151e"; ctx.beginPath(); ctx.ellipse(cx, bottom + ry * .2, rx * 1.08, ry * .55, 0, 0, Math.PI * 2); ctx.fill();
  srEllipse(ctx, cx, bottom + ry * .2, rx * 1.08, ry * .55, 0, "rgba(114,167,188,.38)", 1.4);

  if (explosion > .025) {
    ctx.save();
    ctx.strokeStyle = "rgba(103,216,239,.24)";
    ctx.lineWidth = 1;
    ctx.setLineDash([4, 6]);
    ctx.beginPath();
    ctx.moveTo(cx - rx * .55, top + towerH * .48);
    ctx.lineTo(cx + shellX - rx * .55, top + shellY + towerH * .48);
    ctx.moveTo(cx, top + towerH * .34);
    ctx.lineTo(cx - explosion * rx * .34, top - explosion * h * .16 + towerH * .34);
    ctx.moveTo(cx - rx * .9, coreY);
    ctx.lineTo(cx - rx * (.9 + explosion * .76), coreY);
    ctx.moveTo(cx + rx * .9, coreY);
    ctx.lineTo(cx + rx * (.9 + explosion * .76), coreY);
    ctx.moveTo(cx, coreY + tube * 1.55);
    ctx.lineTo(cx, coreY + tube * 1.55 + explosion * h * .11);
    ctx.stroke();
    ctx.restore();
  }

  ctx.save(); ctx.translate(shellX, shellY);
  var shell = ctx.createLinearGradient(cx - rx, top, cx + rx, bottom);
  shell.addColorStop(0, "#aab6bc"); shell.addColorStop(.12, "#52616a"); shell.addColorStop(.48, "#1d2c35"); shell.addColorStop(.78, "#667780"); shell.addColorStop(1, "#17242d");
  ctx.fillStyle = shell; ctx.beginPath();
  ctx.moveTo(cx - rx, top); ctx.lineTo(cx - rx, bottom); ctx.ellipse(cx, bottom, rx, ry, 0, Math.PI, 0, true); ctx.lineTo(cx + rx, top); ctx.closePath(); ctx.fill();
  ctx.fillStyle = "rgba(134,156,168,.16)"; ctx.beginPath(); ctx.ellipse(cx, top, rx, ry, 0, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = "rgba(210,225,232,.48)"; ctx.lineWidth = Math.max(1, rx * .012);
  ctx.beginPath(); ctx.moveTo(cx - rx * .72, top + ry * .1); ctx.lineTo(cx - rx * .72, bottom - ry * .12); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(cx + rx * .72, top + ry * .1); ctx.lineTo(cx + rx * .72, bottom - ry * .12); ctx.stroke();
  ctx.restore();

  var cavity = ctx.createLinearGradient(cx - rx, top, cx + rx, bottom);
  cavity.addColorStop(0, "rgba(9,21,29,.9)"); cavity.addColorStop(.45, "rgba(21,39,49,.96)"); cavity.addColorStop(1, "rgba(6,15,22,.98)");
  ctx.fillStyle = cavity; panel(cx - rx * .82, top + ry * .5, rx * 1.64, towerH - ry * .62, rx * .12); ctx.fill();
  ctx.save(); panel(cx - rx * .82, top + ry * .5, rx * 1.64, towerH - ry * .62, rx * .12); ctx.clip();

  var solenoidX = cx - rx * .12 - explosion * rx * .34, solenoidY = top + ry * .3 - explosion * h * .16, solenoidW = rx * .24, solenoidH = towerH * .69;
  var solenoid = ctx.createLinearGradient(solenoidX, 0, solenoidX + solenoidW, 0);
  solenoid.addColorStop(0, "#3b3028"); solenoid.addColorStop(.2, "#c38b54"); solenoid.addColorStop(.46, "#f0d3a0"); solenoid.addColorStop(.72, "#9b693f"); solenoid.addColorStop(1, "#2e2b29");
  ctx.fillStyle = solenoid; panel(solenoidX, solenoidY, solenoidW, solenoidH, solenoidW * .16); ctx.fill();
  ctx.strokeStyle = "rgba(17,29,36,.72)"; ctx.lineWidth = Math.max(1, rx * .008);
  for (i = 0; i <= 48; i++) {
    var sy = solenoidY + solenoidH * i / 48;
    ctx.beginPath(); ctx.ellipse(cx, sy, solenoidW * .51, Math.max(1.2, rx * .018), 0, 0, Math.PI * 2); ctx.stroke();
  }
  ctx.strokeStyle = "rgba(211,151,91,.85)"; ctx.lineWidth = Math.max(.8, rx * .009);
  for (i = 0; i <= 44; i++) {
    sy = solenoidY + solenoidH * i / 44;
    ctx.beginPath(); ctx.ellipse(cx, sy, solenoidW * .54, Math.max(1, rx * .014), 0, 0, Math.PI); ctx.stroke();
  }
  [solenoidY, solenoidY + solenoidH].forEach(function(y) {
    ctx.fillStyle = "#23343e"; ctx.beginPath(); ctx.ellipse(cx, y, solenoidW * .66, rx * .045, 0, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = "rgba(192,214,223,.7)"; ctx.lineWidth = 1; ctx.stroke();
  });

  ctx.strokeStyle = "rgba(115,145,160,.3)"; ctx.lineWidth = 1;
  for (u = 0; u < 11; u++) {
    var uu = u / 11 * Math.PI * 2;
    ctx.beginPath();
    for (v = 0; v <= 64; v++) {
      var vv = v / 64 * Math.PI * 2;
      pt = srTorusPoint(cx, coreY, 1, R, tube * 1.25, uu, vv);
      if (!v) ctx.moveTo(pt[0], pt[1]); else ctx.lineTo(pt[0], pt[1]);
    }
    ctx.stroke();
  }

  for (var side = -1; side <= 1; side += 2) {
    for (i = 0; i < 4; i++) {
      var ox = cx + side * rx * (.57 + i * .055) * coilSpread, oy = coreY + (i - 1.5) * ry * .12;
      var cw = rx * .25, ch = rx * (1.08 + i * .018), left = ox - cw * .5, upper = oy - ch * .5;
      var casing = ctx.createLinearGradient(left, upper, left + cw, upper + ch);
      casing.addColorStop(0, "#101920"); casing.addColorStop(.24, "#586974"); casing.addColorStop(.5, "#1c2b35"); casing.addColorStop(.78, "#8b765f"); casing.addColorStop(1, "#111d26");
      ctx.fillStyle = casing; ctx.strokeStyle = "rgba(177,201,212,.46)"; ctx.lineWidth = 1;
      ctx.beginPath();
      if (side > 0) {
        ctx.moveTo(left, upper + ch * .12); ctx.lineTo(left + cw * .52, upper); ctx.quadraticCurveTo(left + cw, upper, left + cw, upper + ch * .18);
        ctx.lineTo(left + cw, upper + ch * .82); ctx.quadraticCurveTo(left + cw, upper + ch, left + cw * .52, upper + ch); ctx.lineTo(left, upper + ch * .88); ctx.closePath();
      } else {
        ctx.moveTo(left + cw, upper + ch * .12); ctx.lineTo(left + cw * .48, upper); ctx.quadraticCurveTo(left, upper, left, upper + ch * .18);
        ctx.lineTo(left, upper + ch * .82); ctx.quadraticCurveTo(left, upper + ch, left + cw * .48, upper + ch); ctx.lineTo(left + cw, upper + ch * .88); ctx.closePath();
      }
      ctx.fill(); ctx.stroke();
      for (j = 1; j <= 5; j++) {
        var cy = upper + ch * j / 6;
        ctx.beginPath(); ctx.moveTo(left + cw * .1, cy); ctx.lineTo(left + cw * .9, cy);
        ctx.strokeStyle = j % 2 ? "rgba(217,166,108,.66)" : "rgba(177,199,210,.48)"; ctx.lineWidth = Math.max(.8, rx * .008); ctx.stroke();
      }
      ctx.beginPath(); ctx.moveTo(left + cw * .5, upper + ch * .08); ctx.lineTo(left + cw * .5, upper + ch * .92);
      ctx.strokeStyle = "rgba(8,15,21,.72)"; ctx.lineWidth = Math.max(1, rx * .012); ctx.stroke();
    }
  }

  for (i = 0; i < 16; i++) {
    var ba = i / 16 * Math.PI * 2;
    if (Math.sin(ba) > .45) continue;
    var bx = cx + Math.cos(ba) * R * (1.16 + explosion * .7), by = coreY + Math.sin(ba) * tube * (1.4 + explosion * .68);
    ctx.save(); ctx.translate(bx, by); ctx.rotate(-ba);
    var block = ctx.createLinearGradient(-rx * .08, 0, rx * .08, 0);
    block.addColorStop(0, "#172630"); block.addColorStop(.5, "#83939b"); block.addColorStop(1, "#263b47");
    ctx.fillStyle = block; panel(-rx * .065, -rx * .26, rx * .13, rx * .52, rx * .018); ctx.fill();
    ctx.strokeStyle = "rgba(190,211,220,.45)"; ctx.lineWidth = .8; ctx.stroke();
    for (j = 0; j < 5; j++) {
      var byy = -rx * .21 + j * rx * .105;
      ctx.beginPath(); ctx.moveTo(-rx * .065, byy); ctx.lineTo(rx * .065, byy); ctx.strokeStyle = "rgba(15,28,37,.75)"; ctx.stroke();
    }
    ctx.restore();
  }

  ctx.save(); ctx.globalCompositeOperation = "lighter";
  var plasma = ctx.createLinearGradient(plasmaX - R, plasmaY, plasmaX + R, plasmaY);
  plasma.addColorStop(0, "#7654ff"); plasma.addColorStop(.32, "#d57cff"); plasma.addColorStop(.58, "#ff9bd7"); plasma.addColorStop(.82, "#ffad75"); plasma.addColorStop(1, "#8d55ff");
  for (i = 0; i < 6; i++) {
    var vv = -.36 + i * .14;
    ctx.strokeStyle = plasma; ctx.globalAlpha = i === 2 || i === 3 ? .82 : .25;
    ctx.lineWidth = (i === 2 || i === 3 ? 3.2 : 1.2) + b * 1.2;
    ctx.shadowColor = "#bd68ff"; ctx.shadowBlur = 11 + pulse * 7;
    ctx.beginPath();
    for (u = 0; u <= 140; u++) {
      pt = srTorusPoint(plasmaX, plasmaY, 1, R, tube * .57, u / 140 * Math.PI * 2 + plasmaRot, vv);
      if (!u) ctx.moveTo(pt[0], pt[1]); else ctx.lineTo(pt[0], pt[1]);
    }
    ctx.stroke();
  }
  for (i = 0; i < 46; i++) {
    var pu = srRnd(i, 121) * Math.PI * 2 + t * (.22 + a * .5), pv = Math.sin(i * 2.4) * .3;
    pt = srTorusPoint(plasmaX, plasmaY, 1, R, tube * .57, pu, pv);
    ctx.globalAlpha = .25 + b * .55; ctx.fillStyle = i % 3 ? "#e9b7ff" : "#fff0dc";
    ctx.beginPath(); ctx.arc(pt[0], pt[1], Math.max(.7, rx * .009), 0, Math.PI * 2); ctx.fill();
  }
  ctx.restore();

  var divertorY = coreY + tube * 1.55 + explosion * h * .11;
  ctx.strokeStyle = "#cf7b43"; ctx.lineWidth = Math.max(2, rx * .025); ctx.shadowColor = "#ff7a36"; ctx.shadowBlur = 6 + b * 6;
  ctx.beginPath(); ctx.ellipse(cx, divertorY, R * .86, tube * .34, 0, .12, Math.PI - .12); ctx.stroke(); ctx.shadowBlur = 0;
  ctx.strokeStyle = "rgba(205,224,232,.62)"; ctx.lineWidth = Math.max(1, rx * .012);
  ctx.beginPath(); ctx.ellipse(cx, divertorY + tube * .07, R * .9, tube * .37, 0, .08, Math.PI - .08); ctx.stroke();

  ctx.lineCap = "round";
  for (side = -1; side <= 1; side += 2) {
    var px = cx + side * rx * (.9 + explosion * .76);
    ctx.beginPath(); ctx.moveTo(px, top + ry * .45); ctx.bezierCurveTo(cx + side * rx * (1.06 + explosion * .62), top + towerH * .25, cx + side * rx * (1.02 + explosion * .62), bottom - towerH * .2, px, bottom - ry * .32);
    ctx.strokeStyle = "rgba(4,13,20,.92)"; ctx.lineWidth = Math.max(5, rx * .055); ctx.stroke();
    ctx.strokeStyle = "#397c88"; ctx.lineWidth = Math.max(2.5, rx * .027); ctx.stroke();
    ctx.strokeStyle = "rgba(125,211,252,.62)"; ctx.lineWidth = Math.max(.7, rx * .007); ctx.stroke();
    for (i = 0; i < 3; i++) {
      var py = coreY + (i - 1) * rx * .34;
      ctx.beginPath(); ctx.moveTo(cx + side * rx * .7, py); ctx.lineTo(cx + side * rx * (1.23 + explosion * .62), py);
      ctx.strokeStyle = "#0c1b25"; ctx.lineWidth = Math.max(7, rx * .07); ctx.stroke();
      ctx.strokeStyle = "#8299a6"; ctx.lineWidth = Math.max(3, rx * .03); ctx.stroke();
      ctx.fillStyle = "#263c49"; panel(cx + side * rx * (1.18 + explosion * .62) - rx * .07, py - rx * .095, rx * .16, rx * .19, rx * .015); ctx.fill();
      ctx.strokeStyle = "rgba(170,200,214,.55)"; ctx.lineWidth = .8; ctx.stroke();
    }
  }
  for (i = 0; i < 3; i++) {
    ctx.beginPath(); ctx.ellipse(cx, bottom - towerH * (.04 + i * .035), rx * (.7 + i * .035), ry * (.48 + i * .04), 0, 0, Math.PI * 2);
    ctx.strokeStyle = i === 1 ? "rgba(94,211,230,.72)" : "rgba(45,116,133,.62)"; ctx.lineWidth = Math.max(1.2, rx * (i === 1 ? .018 : .012)); ctx.stroke();
  }
  for (i = 0; i < 10; i++) {
    var ca = i / 10 * Math.PI * 2;
    var crx = cx + Math.cos(ca) * rx * .38, cry = top + ry * .82 + Math.sin(ca) * ry * .32;
    ctx.save(); ctx.translate(crx, cry); ctx.rotate(Math.cos(ca) * .18);
    var correction = ctx.createLinearGradient(-rx * .055, 0, rx * .055, 0);
    correction.addColorStop(0, "#26333a"); correction.addColorStop(.5, "#c49a67"); correction.addColorStop(1, "#1c2a32");
    ctx.fillStyle = correction; panel(-rx * .055, -rx * .085, rx * .11, rx * .17, rx * .012); ctx.fill();
    ctx.strokeStyle = "rgba(211,225,232,.5)"; ctx.lineWidth = .8; ctx.stroke(); ctx.restore();
  }
  ctx.restore();

  ctx.save(); ctx.translate(shellX, shellY);
  for (i = 0; i <= 24; i++) {
    var ribAngle = i / 24 * Math.PI * 2, ribX = cx + Math.cos(ribAngle) * rx, ribY = top + Math.sin(ribAngle) * ry;
    ctx.beginPath(); ctx.moveTo(ribX, ribY); ctx.lineTo(ribX, bottom + Math.sin(ribAngle) * ry);
    ctx.strokeStyle = Math.sin(ribAngle) > -.1 ? "rgba(31,49,60,.84)" : "rgba(126,151,164,.48)"; ctx.lineWidth = Math.max(1, rx * .012); ctx.stroke();
  }
  [-.92, .12, 1.08].forEach(function(ratio) {
    var by = top + towerH * ratio;
    ctx.beginPath(); ctx.ellipse(cx, by, rx, ry, 0, 0, Math.PI * 2); ctx.strokeStyle = "rgba(139,165,178,.58)"; ctx.lineWidth = Math.max(1.5, rx * .018); ctx.stroke();
  });

  ctx.fillStyle = "#516873"; ctx.beginPath(); ctx.ellipse(cx, top, rx, ry, 0, 0, Math.PI * 2); ctx.fill();
  var deck = ctx.createLinearGradient(cx - rx, top - ry, cx + rx, top + ry);
  deck.addColorStop(0, "#b5c2c8"); deck.addColorStop(.45, "#4e636f"); deck.addColorStop(1, "#8c9da6");
  ctx.fillStyle = deck; ctx.beginPath(); ctx.ellipse(cx, top, rx, ry, 0, 0, Math.PI * 2); ctx.ellipse(cx, top + ry * .04, rx * .225, ry * .55, 0, 0, Math.PI * 2, true); ctx.fill("evenodd");
  ctx.strokeStyle = "rgba(215,229,235,.75)"; ctx.lineWidth = Math.max(1.2, rx * .015);
  ctx.beginPath(); ctx.ellipse(cx, top, rx, ry, 0, 0, Math.PI * 2); ctx.stroke();
  ctx.beginPath(); ctx.ellipse(cx, top + ry * .04, rx * .225, ry * .55, 0, 0, Math.PI * 2); ctx.stroke();
  for (i = 0; i < 24; i++) {
    var ra = i / 24 * Math.PI * 2;
    ctx.beginPath(); ctx.moveTo(cx + Math.cos(ra) * rx * .235, top + ry * .04 + Math.sin(ra) * ry * .56);
    ctx.lineTo(cx + Math.cos(ra) * rx * .97, top + Math.sin(ra) * ry * .94);
    ctx.strokeStyle = "rgba(31,48,58,.68)"; ctx.lineWidth = Math.max(.8, rx * .008); ctx.stroke();
  }
  ctx.fillStyle = "#0b1821"; ctx.beginPath(); ctx.ellipse(cx, top + ry * .04, rx * .2, ry * .48, 0, 0, Math.PI * 2); ctx.fill();
  ctx.restore();

  ctx.fillStyle = "#182a35"; ctx.beginPath(); ctx.ellipse(cx, bottom + explosion * h * .045, rx * 1.04, ry * .68, 0, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = "rgba(147,179,194,.65)"; ctx.lineWidth = Math.max(2, rx * .023);
  ctx.beginPath(); ctx.ellipse(cx, bottom + explosion * h * .045, rx * 1.04, ry * .68, 0, 0, Math.PI * 2); ctx.stroke();
  for (i = 0; i < 8; i++) {
    var sa = i / 8 * Math.PI * 2;
    var sx = cx + Math.cos(sa) * rx * .84, sTop = bottom - towerH * .12;
    var fx = cx + Math.cos(sa) * rx * 1.13, fy = bottom + ry * .45;
    ctx.beginPath(); ctx.moveTo(sx, sTop); ctx.lineTo(fx, fy); ctx.strokeStyle = "#0a1720"; ctx.lineWidth = Math.max(5, rx * .05); ctx.stroke();
    ctx.strokeStyle = "#59717f"; ctx.lineWidth = Math.max(2, rx * .022); ctx.stroke();
    ctx.fillStyle = "#1d323e"; panel(fx - rx * .06, fy - rx * .025, rx * .14, rx * .07, rx * .01); ctx.fill();
  }

  var ax = w * .075, ay = h * .865, al = Math.min(w, h) * .075;
  srArrow(ctx, ax, ay, ax + al, ay, "#ef6a6a", 1.6, 5);
  srArrow(ctx, ax, ay, ax, ay - al, "#74d77d", 1.6, 5);
  srArrow(ctx, ax, ay, ax - al * .45, ay + al * .35, "#6aa9ef", 1.6, 5);
  srLabel(ctx, tr, ["X", "X", "X", "X", "X", "X"], ax + al + 7, ay, 10, "#ef8b8b");
  srLabel(ctx, tr, ["Y", "Y", "Y", "Y", "Y", "Y"], ax, ay - al - 8, 10, "#8ae591", "center");
  srLabel(ctx, tr, ["Z", "Z", "Z", "Z", "Z", "Z"], ax - al * .45 - 7, ay + al * .35, 10, "#8abcf5", "right");
  srLabel(ctx, tr, ["ORTHO", "ORTHO", "ORTHO", "ORTHO", "ORTHO", "ORTHO"], w * .95, h * .055, 9, "#94a3b8", "right");
  ctx.restore();
}
function srNuclearModerator(ctx, w, h, p, t, a, b, tr) {
  ctx.save();
  var x0 = w * 0.1, y0 = h * 0.17, ww = w * 0.65, hh = h * 0.66;
  srPanel(ctx, x0, y0, ww, hh, "rgba(5,24,38,0.8)", "rgba(125,211,252,0.3)", 18);
  for (var j = 0; j < 5; j++) for (var i = 0; i < 8; i++) {
    var x = x0 + ww * (0.1 + i * 0.112), y = y0 + hh * (0.13 + j * 0.18);
    ctx.fillStyle = "rgba(56,189,248,0.1)"; ctx.strokeStyle = "rgba(125,211,252,0.32)"; ctx.lineWidth = 1;
    ctx.beginPath(); ctx.arc(x, y, 12, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.fillStyle = "rgba(165,243,252,0.35)"; ctx.beginPath(); ctx.arc(x - 7, y + 5, 4, 0, Math.PI * 2); ctx.fill(); ctx.beginPath(); ctx.arc(x + 6, y + 6, 4, 0, Math.PI * 2); ctx.fill();
  }
  var rodX = x0 + ww * 0.57, rodBottom = y0 + hh * (0.08 + a * 0.72);
  ctx.fillStyle = "#475569"; srRoundRect(ctx, rodX - 8, y0 - 6, 16, rodBottom - y0 + 12, 4); ctx.fill();
  ctx.fillStyle = "#cbd5e1"; ctx.fillRect(rodX - 12, y0 - 12, 24, 7);
  var count = Math.round((22 + b * 55) * (srRenderState.fastParticles ? 0.55 : 1));
  for (i = 0; i < count; i++) {
    var u = srFract(srRnd(i, 131) + t * (0.035 + p * 0.08));
    var xx = x0 + ww * (0.05 + u * 0.9), yy = y0 + hh * (0.1 + srRnd(i, 132) * 0.8) + Math.sin(u * 38 + i) * 5;
    var absorbed = Math.abs(xx - rodX) < 13 && yy < rodBottom;
    var speed = 1 - u;
    var col = speed > 0.5 ? "#fb923c" : "#67e8f9";
    ctx.globalAlpha = absorbed ? 0.08 : 0.45 + speed * 0.45;
    ctx.fillStyle = col;
    ctx.beginPath(); ctx.arc(xx, yy, 2 + speed, 0, Math.PI * 2); ctx.fill();
    if (!absorbed) { ctx.strokeStyle = col; ctx.globalAlpha *= 0.55; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(xx, yy); ctx.lineTo(xx + 4 + speed * 7, yy); ctx.stroke(); }
  }
  ctx.globalAlpha = 1;
  var gx = w * 0.79, gy = h * 0.2, gw = w * 0.16, gh = h * 0.58;
  srPanel(ctx, gx, gy, gw, gh, "rgba(5,18,31,0.82)", "rgba(125,211,252,0.22)");
  ctx.save(); ctx.translate(gx, gy); ctx.strokeStyle = "rgba(203,213,225,0.4)"; ctx.beginPath(); ctx.moveTo(20, gh - 25); ctx.lineTo(gw - 12, gh - 25); ctx.moveTo(20, 15); ctx.lineTo(20, gh - 25); ctx.stroke(); ctx.restore();
  var xi = 1.6 + (1 - b) * 3.8;
  ctx.save(); ctx.strokeStyle = "#67e8f9"; ctx.lineWidth = 2.4; ctx.beginPath();
  for (i = 0; i <= 32; i++) {
    var uc = i / 32, vx = Math.exp(-xi * uc);
    var cxm = gx + 20 + uc * (gw - 32), cym = gy + gh - 25 - vx * (gh - 42);
    if (!i) ctx.moveTo(cxm, cym); else ctx.lineTo(cxm, cym);
  }
  ctx.stroke(); ctx.restore();
  var uSlide = srFract(t * 0.22);
  var mxSlide = gx + 20 + uSlide * (gw - 32), mySlide = gy + gh - 25 - Math.exp(-xi * uSlide) * (gh - 42);
  ctx.fillStyle = "#fde68a"; ctx.beginPath(); ctx.arc(mxSlide, mySlide, 4, 0, Math.PI * 2); ctx.fill();
  srLabel(ctx, tr, ["v", "v", "v", "v", "v", "v"], gx + 10, gy + 12, 12, "#a5f3fc");
  srLabel(ctx, tr, ["x", "x", "x", "x", "x", "x"], gx + gw - 8, gy + gh - 9, 12, "#94a3b8", "right");
  srGauge(ctx, w * 0.12, h * 0.88, w * 0.28, 9, b, "#f97316", "#67e8f9");
  srGauge(ctx, w * 0.52, h * 0.88, w * 0.22, 9, a, "#334155", "#cbd5e1");
  ctx.restore();
}

function drawAstronomyScene(ctx, lesson, sim, w, h, time, tr) {
  srSyncRenderState(sim);
  var W = Math.max(1, srNum(w, 1)), H = Math.max(1, srNum(h, 1));
  var p = srProgress(sim), t = srClock(sim, time);
  var a = srVisualParam(sim, lesson, 0, 0.5), b = srVisualParam(sim, lesson, 1, 0.5);
  var kind = lesson && lesson.kind || "";
  ctx.save();
  ctx.globalAlpha = 1;
  ctx.shadowBlur = 0;
  srBack(ctx, W, H, "#01030b", "#081327");
  switch (kind) {
    case "star-fusion": srAstroStarFusion(ctx, W, H, p, t, a, b, tr); break;
    case "cno": srAstroCNO(ctx, W, H, p, t, a, b, tr); break;
    case "red-dwarf": srAstroRedDwarf(ctx, W, H, p, t, a, b, tr); break;
    case "sun-life": srAstroSunLife(ctx, W, H, p, t, a, b, tr); break;
    case "supergiant": srAstroSupergiant(ctx, W, H, p, t, a, b, tr); break;
    case "orbit": srAstroOrbit(ctx, W, H, p, t, a, b, tr, false); break;
    case "kepler": srAstroOrbit(ctx, W, H, p, t, a, b, tr, true); break;
    case "cosmic": srAstroCosmic(ctx, W, H, p, t, a, b, tr, srParam(sim, 0, 1), srParam(sim, 1, 1)); break;
    case "tides": srAstroTides(ctx, W, H, p, t, a, b, tr); break;
    case "eclipses": srAstroEclipses(ctx, W, H, p, t, a, b, tr); break;
    case "spectrum": srAstroSpectrum(ctx, W, H, p, t, a, b, tr); break;
    case "hr": srAstroHR(ctx, W, H, p, t, a, b, tr); break;
    case "doppler": srAstroDoppler(ctx, W, H, p, t, a, b, tr); break;
    case "transit": srAstroTransit(ctx, W, H, p, t, a, b, tr); break;
    case "blackhole": srAstroBlackhole(ctx, W, H, p, t, a, b, tr); break;
    default: srAstroOrbit(ctx, W, H, p, t, a, b, tr, false); break;
  }
  ctx.restore();
}

  function srAstroStarFusion(ctx, w, h, p, t, a, b, tr) {
    ctx.save();
    srStars(ctx, w, h, t, 58, 0.62);
    var cx = w * 0.39, cy = h * 0.5, r = Math.min(w * 0.27, h * 0.32);
    var heat = srMix("#fbbf24", "#fff7ed", a * 0.45);
    srHalo(ctx, cx, cy, r * 1.95, "#f59e0b", 0.28 + a * 0.14);
    srHalo(ctx, cx, cy, r * 1.28, "#fef3c7", 0.12 + b * 0.08);
    ctx.save();
    ctx.globalCompositeOperation = "lighter";
    for (var i = 0; i < 26; i++) {
      var rayAngle = i / 26 * Math.PI * 2 + t * .012;
      var rayWave = .5 + .5 * Math.sin(t * (1.1 + a) + i * 1.7);
      var innerR = r * (1.01 + rayWave * .025);
      var outerR = r * (1.1 + rayWave * .14 + a * .05);
      ctx.strokeStyle = srRGBA(i % 3 ? "#fbbf24" : "#fff7ed", .06 + rayWave * .13);
      ctx.lineWidth = .8 + rayWave * 1.2;
      ctx.beginPath();
      ctx.moveTo(cx + Math.cos(rayAngle) * innerR, cy + Math.sin(rayAngle) * innerR);
      ctx.quadraticCurveTo(cx + Math.cos(rayAngle + .035) * r * 1.14, cy + Math.sin(rayAngle + .035) * r * 1.14, cx + Math.cos(rayAngle) * outerR, cy + Math.sin(rayAngle) * outerR);
      ctx.stroke();
    }
    ctx.restore();
    srDisk(ctx, cx, cy, r, "#fffde7", heat, "#f97316");
    srStellarSurface(ctx, cx, cy, r, t, heat, .62 + a * .28);
    ctx.save(); ctx.beginPath(); ctx.arc(cx, cy, r * 0.97, 0, Math.PI * 2); ctx.clip();
    for (i = 0; i < 38; i++) {
      var ang = srRnd(i, 141) * Math.PI * 2, rr = Math.sqrt(srRnd(i, 142)) * r * 0.95;
      ctx.fillStyle = "rgba(255,247,214,0.14)"; ctx.beginPath(); ctx.arc(cx + Math.cos(ang) * rr, cy + Math.sin(ang) * rr, 3 + srRnd(i, 143) * 7, 0, Math.PI * 2); ctx.fill();
    }
    ctx.fillStyle = "rgba(7,18,34,0.3)"; ctx.beginPath(); ctx.moveTo(cx, cy); ctx.arc(cx, cy, r, -Math.PI / 2, 0); ctx.closePath(); ctx.fill();
    var core = ctx.createRadialGradient(cx, cy, 0, cx, cy, r * 0.58);
    core.addColorStop(0, "#fffde7"); core.addColorStop(0.22, "#fef08a"); core.addColorStop(0.58, "rgba(249,115,22,0.64)"); core.addColorStop(1, "rgba(249,115,22,0)");
    ctx.fillStyle = core; ctx.beginPath(); ctx.arc(cx, cy, r * 0.58, 0, Math.PI * 2); ctx.fill();
    for (i = 0; i < 12; i++) {
      var u = srFract(srRnd(i, 144) + t * (0.06 + a * 0.12));
      var aa = i * 2.399 + t * 0.08, rad = r * (0.08 + u * 0.43);
      ctx.fillStyle = i % 2 ? "#fef3c7" : "#fb923c"; ctx.globalAlpha = 0.35 + b * 0.6;
      ctx.beginPath(); ctx.arc(cx + Math.cos(aa) * rad, cy + Math.sin(aa) * rad, 2.5, 0, Math.PI * 2); ctx.fill();
    }
    ctx.globalAlpha = 1;
    for (i = 0; i < 24; i++) {
      u = srFract(srRnd(i, 145) + t * (0.018 + a * 0.025)); aa = i * 2.399;
      var x = cx + Math.cos(aa) * r * u * 0.92, y = cy + Math.sin(aa) * r * u * 0.92 + Math.sin(t + i) * 3;
      ctx.fillStyle = "#fde68a"; ctx.globalAlpha = (1 - u) * 0.75;
      ctx.beginPath(); ctx.arc(x, y, 1.6, 0, Math.PI * 2); ctx.fill();
    }
    ctx.globalAlpha = 1; ctx.restore();
    ctx.save();
    ctx.globalCompositeOperation = "lighter";
    for (i = 0; i < 9; i++) {
      var flareAngle = i / 9 * Math.PI * 2 + .17;
      var flarePulse = .5 + .5 * Math.sin(t * (.7 + a) + i * 2.1);
      var baseX = cx + Math.cos(flareAngle) * r * .96;
      var baseY = cy + Math.sin(flareAngle) * r * .96;
      var tipX = cx + Math.cos(flareAngle + .08) * r * (1.08 + flarePulse * .18);
      var tipY = cy + Math.sin(flareAngle + .08) * r * (1.08 + flarePulse * .18);
      ctx.strokeStyle = srRGBA(i % 2 ? "#fb923c" : "#fef3c7", .18 + flarePulse * .42);
      ctx.lineWidth = 1.4 + flarePulse * 2.2;
      ctx.lineCap = "round";
      ctx.beginPath(); ctx.moveTo(baseX, baseY); ctx.quadraticCurveTo(cx + Math.cos(flareAngle) * r * 1.16, cy + Math.sin(flareAngle) * r * 1.16, tipX, tipY); ctx.stroke();
    }
    ctx.restore();
    srEllipse(ctx, cx, cy, r * 1.12, r * 1.12, 0, "rgba(251,191,36,0.4)", 1);
    for (i = 0; i < 4; i++) {
      var ux = srFract(i / 4 + t * 0.16), xx = cx - r * 0.45 + ux * r * 0.9, yy = cy + Math.sin(i * 2.1) * r * 0.12;
      srNucleus(ctx, xx, yy, 8, t * 0.2 + i, 2, 0.4);
    }
    srPanel(ctx, w * 0.72, h * 0.23, w * 0.2, h * 0.5, "rgba(5,18,31,0.76)", "rgba(251,191,36,0.26)");
    srLabel(ctx, tr, ["p + p → D", "p + p → D", "p + p → D", "p + p → D", "p + p → D", "p + p → D"], w * 0.77, h * 0.3, 14, "#fde68a");
    srLabel(ctx, tr, ["D + p → ³He", "D + p → ³He", "D + p → ³He", "D + p → ³He", "D + p → ³He", "D + p → ³He"], w * 0.77, h * 0.4, 14, "#fdba74");
    srLabel(ctx, tr, ["³He + ³He → ⁴He", "³He + ³He → ⁴He", "³He + ³He → ⁴He", "³He + ³He → ⁴He", "³He + ³He → ⁴He", "³He + ³He → ⁴He"], w * 0.77, h * 0.5, 13, "#fef3c7");
    srLabel(ctx, tr, ["γ", "γ", "γ", "γ", "γ", "γ"], w * 0.77, h * 0.62, 18, "#fbbf24");
    srGauge(ctx, w * 0.745, h * 0.68, w * 0.15, 10, a * b, "#f59e0b", "#fef3c7");
    ctx.restore();
  }

function srStellarSurface(ctx, x, y, r, t, color, strength) {
  if (r <= 0) return;
  ctx.save();
  ctx.beginPath(); ctx.arc(x, y, r * .98, 0, Math.PI * 2); ctx.clip();
  ctx.globalCompositeOperation = "lighter";
  for (var i = 0; i < 16; i++) {
    var ang = srRnd(i, 401) * Math.PI * 2 + t * (.018 + (i % 4) * .006);
    var rr = Math.sqrt(srRnd(i, 402)) * r * .88;
    var cell = r * (.045 + srRnd(i, 403) * .085) * (1 + Math.sin(t * .8 + i) * .08);
    var xx = x + Math.cos(ang) * rr, yy = y + Math.sin(ang) * rr;
    ctx.fillStyle = srRGBA(i % 3 ? color : "#fff7ed", .035 + (strength || .5) * .11);
    ctx.beginPath(); ctx.ellipse(xx, yy, cell * 1.35, cell, ang, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = "rgba(255,255,255,0.08)";
    ctx.beginPath(); ctx.arc(xx - cell * .25, yy - cell * .28, cell * .32, 0, Math.PI * 2); ctx.fill();
  }
  for (i = 0; i < 5; i++) {
    ctx.strokeStyle = srRGBA(i % 2 ? "#fff7ed" : color, .04 + (strength || .5) * .055);
    ctx.lineWidth = r * (.018 + i * .004);
    ctx.beginPath();
    ctx.ellipse(x, y, r * (.28 + i * .14), r * (.12 + i * .055), -.3 + Math.sin(t * .07 + i) * .08, Math.PI * .08, Math.PI * 1.92);
    ctx.stroke();
  }
  ctx.restore();
}
function srAstroCNO(ctx, w, h, p, t, a, b, tr) {
  ctx.save();
  srStars(ctx, w, h, t, 42, 0.5);
  var cx = w * 0.37, cy = h * 0.51, r = Math.min(w * 0.25, h * 0.31);
  srHalo(ctx, cx, cy, r * 1.7, "#f59e0b", 0.22);
  srDisk(ctx, cx, cy, r, "#fff7d6", "#fb923c", "#ef4444");
  ctx.save(); ctx.beginPath(); ctx.arc(cx, cy, r * 0.98, 0, Math.PI * 2); ctx.clip();
  ctx.fillStyle = "rgba(7,18,34,0.34)"; ctx.beginPath(); ctx.moveTo(cx, cy); ctx.arc(cx, cy, r, 0, Math.PI / 2); ctx.closePath(); ctx.fill(); ctx.restore();
  var ring = r * 0.56, nodes = ["¹²C", "¹³N", "¹³C", "¹⁴N", "¹⁵O", "¹⁵N"];
  var cols = ["#67e8f9", "#c4b5fd", "#5eead4", "#fbbf24", "#fb7185", "#a3e635"];
  for (var i = 0; i < 6; i++) {
    var aa = i / 6 * Math.PI * 2 - Math.PI / 2;
    var x = cx + Math.cos(aa) * ring, y = cy + Math.sin(aa) * ring;
    srHalo(ctx, x, y, 25, cols[i], 0.16);
    ctx.fillStyle = cols[i]; ctx.beginPath(); ctx.arc(x, y, 13, 0, Math.PI * 2); ctx.fill();
    srLabel(ctx, tr, [nodes[i], nodes[i], nodes[i], nodes[i], nodes[i], nodes[i]], x, y, 9, "#07111f", "center", 800);
    var bb = (i + 1) / 6 * Math.PI * 2 - Math.PI / 2;
    var pts = [];
    for (var j = 0; j <= 12; j++) {
      var ang = aa + (bb - aa) * j / 12, rr = ring + Math.sin(j / 12 * Math.PI) * 8;
      pts.push([cx + Math.cos(ang) * rr, cy + Math.sin(ang) * rr]);
    }
    srCurveArrow(ctx, pts, "rgba(254,240,138,0.55)", 1.4, 5);
  }
  var phase = srFract(p + t * (0.025 + a * 0.07));
  for (i = 0; i < 18; i++) {
    var u = srFract(i / 18 + phase * 0.3), ang = u * Math.PI * 2 - Math.PI / 2;
    ctx.fillStyle = "#fff7ed"; ctx.globalAlpha = 0.35 + b * 0.6;
    ctx.beginPath(); ctx.arc(cx + Math.cos(ang) * ring, cy + Math.sin(ang) * ring, 2.5, 0, Math.PI * 2); ctx.fill();
  }
  ctx.globalAlpha = 1;
  srNucleus(ctx, cx, cy, 22, t * 0.15, 6, 0.8);
  srPanel(ctx, w * 0.69, h * 0.23, w * 0.22, h * 0.52, "rgba(5,18,31,0.76)", "rgba(196,181,253,0.22)");
  srLabel(ctx, tr, ["C · N · O", "C · N · O", "C · N · O", "C · N · O", "C · N · O", "C · N · O"], w * 0.74, h * 0.3, 17, "#c4b5fd");
  srLabel(ctx, tr, ["vòng xúc tác", "catalyst cycle", "催化循环", "触媒サイクル", "촉매 순환", "cycle catalytique"], w * 0.74, h * 0.39, 12, "#94a3b8");
  srGauge(ctx, w * 0.72, h * 0.49, w * 0.16, 11, a, "#38bdf8", "#fb923c");
  srValue(ctx, a, w * 0.8, h * 0.61, 22, "#fde68a", "center");
  srLabel(ctx, tr, ["⁴He", "⁴He", "⁴He", "⁴He", "⁴He", "⁴He"], w * 0.8, h * 0.69, 15, "#fef3c7", "center");
  ctx.restore();
}

function srAstroRedDwarf(ctx, w, h, p, t, a, b, tr) {
  ctx.save();
  srStars(ctx, w, h, t, 52, 0.6);
  var cx = w * 0.45, cy = h * 0.51, r = Math.min(w, h) * (0.11 + a * 0.055);
  srHalo(ctx, cx, cy, r * 2.4, "#ef4444", 0.16 + b * 0.12);
  srDisk(ctx, cx, cy, r, "#fed7aa", "#ef4444", "#7f1d1d");
  srStellarSurface(ctx, cx, cy, r, t, "#ef4444", .48 + b * .24);
  ctx.save(); ctx.beginPath(); ctx.arc(cx, cy, r * 0.98, 0, Math.PI * 2); ctx.clip();
  for (var i = 0; i < 44; i++) {
    var ang = srRnd(i, 151) * Math.PI * 2, rr = Math.sqrt(srRnd(i, 152)) * r * 0.92;
    var x = cx + Math.cos(ang) * rr, y = cy + Math.sin(ang) * rr;
    ctx.fillStyle = i % 3 ? "rgba(127,29,29,0.2)" : "rgba(254,215,170,0.22)";
    ctx.beginPath(); ctx.arc(x, y, 3 + srRnd(i, 153) * 5, 0, Math.PI * 2); ctx.fill();
  }
  ctx.restore();
  for (i = 0; i < 7; i++) {
    var aa = i / 7 * Math.PI * 2 + t * 0.03;
    ctx.save(); ctx.strokeStyle = "rgba(251,113,133,0.35)"; ctx.lineWidth = 1.2;
    ctx.beginPath(); ctx.ellipse(cx, cy, r * (0.9 + srRnd(i, 154) * 0.5), r * (0.45 + srRnd(i, 155) * 0.5), aa, 0, Math.PI); ctx.stroke(); ctx.restore();
  }
  for (i = 0; i < 26; i++) {
    var u = srFract(srRnd(i, 156) + t * (0.05 + b * 0.08)), ang = srRnd(i, 157) * Math.PI * 2;
    var d = r * (0.9 + u * 1.2);
    ctx.fillStyle = "#fb7185"; ctx.globalAlpha = (1 - u) * b;
    ctx.beginPath(); ctx.arc(cx + Math.cos(ang) * d, cy + Math.sin(ang) * d, 1.8, 0, Math.PI * 2); ctx.fill();
  }
  ctx.globalAlpha = 1;
  srEllipse(ctx, cx, cy, r * 2.6, r * 2.6, 0, "rgba(148,163,184,0.16)", 1, [4, 6]);
  srLabel(ctx, tr, ["M", "M", "M", "M", "M", "M"], cx, cy + r * 2.85, 14, "#fca5a5", "center");
  srPanel(ctx, w * 0.72, h * 0.26, w * 0.19, h * 0.45, "rgba(5,18,31,0.75)", "rgba(248,113,113,0.22)");
  srLabel(ctx, tr, ["R", "R", "R", "R", "R", "R"], w * 0.77, h * 0.32, 14, "#fecaca");
  srValue(ctx, 0.2 + a * 0.35, w * 0.815, h * 0.42, 24, "#fca5a5", "center");
  srLabel(ctx, tr, ["L", "L", "L", "L", "L", "L"], w * 0.77, h * 0.55, 14, "#fecaca");
  srValue(ctx, 0.001 + a * 0.02, w * 0.815, h * 0.64, 20, "#fdba74", "center", 3);
  ctx.restore();
}

function srLifeState(p) {
  if (p < 0.18) return [0.07 + p * 0.55, srMix("#fb7185", "#fbbf24", p / 0.18), 0];
  if (p < 0.62) return [0.17 + Math.sin((p - 0.18) / 0.44 * Math.PI) * 0.025, srMix("#fef3c7", "#fbbf24", (p - 0.18) / 0.44), 1];
  if (p < 0.84) return [0.18 + (p - 0.62) / 0.22 * 0.18, srMix("#fbbf24", "#ef4444", (p - 0.62) / 0.22), 2];
  if (p < 0.94) return [0.36 - (p - 0.84) / 0.1 * 0.25, srMix("#ef4444", "#67e8f9", (p - 0.84) / 0.1), 3];
  return [0.075, "#e0f2fe", 4];
}
function srAstroSunLife(ctx, w, h, p, t, a, b, tr) {
  ctx.save();
  srStars(ctx, w, h, t, 48, 0.55);
  var state = srLifeState(p), cx = w * 0.37, cy = h * 0.48, r = Math.min(w, h) * state[0];
  var col = state[1], stage = state[2];
  srHalo(ctx, cx, cy, r * 2.2, col, stage === 4 ? 0.18 : 0.25);
  if (stage === 3) {
    for (var i = 0; i < 4; i++) srEllipse(ctx, cx, cy, r * (1.15 + i * 0.23), r * (0.65 + i * 0.12), i * 0.35, srRGBA(i % 2 ? "#22d3ee" : "#a78bfa", 0.35 - i * 0.05), 2);
  }
  if (stage === 2) {
    for (i = 0; i < 26; i++) {
      var aa = srRnd(i, 161) * Math.PI * 2, d = r * (1 + srRnd(i, 162) * 0.35);
      ctx.fillStyle = "#fb923c"; ctx.globalAlpha = 0.25;
      ctx.beginPath(); ctx.arc(cx + Math.cos(aa) * d, cy + Math.sin(aa) * d, 2 + srRnd(i, 163) * 3, 0, Math.PI * 2); ctx.fill();
    }
    ctx.globalAlpha = 1;
  }
  srDisk(ctx, cx, cy, r, stage === 4 ? "#ffffff" : srMix(col, "#ffffff", 0.35), col, stage === 4 ? "#bae6fd" : srMix(col, "#7f1d1d", 0.35));
  srStellarSurface(ctx, cx, cy, r, t, col, stage === 4 ? .25 : .58);
  if (stage === 1) {
    ctx.save(); ctx.beginPath(); ctx.arc(cx, cy, r, 0, Math.PI * 2); ctx.clip();
    for (i = 0; i < 22; i++) {
      var ang = srRnd(i, 164) * Math.PI * 2, rad = Math.sqrt(srRnd(i, 165)) * r;
      ctx.fillStyle = "rgba(255,247,214,0.14)"; ctx.beginPath(); ctx.arc(cx + Math.cos(ang) * rad, cy + Math.sin(ang) * rad, 3 + srRnd(i, 166) * 5, 0, Math.PI * 2); ctx.fill();
    }
    ctx.restore();
  }
  var gx = w * 0.7, gy = h * 0.16, gh = h * 0.68;
  ctx.save(); ctx.strokeStyle = "rgba(148,163,184,0.35)"; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(gx, gy + 12); ctx.lineTo(gx, gy + gh - 12); ctx.stroke(); ctx.restore();
  var names = [
    ["tiền sao", "protostar", "原恒星", "原始星", "원시별", "proto-étoile"],
    ["dãy chính", "main sequence", "主序星", "主系列星", "주계열성", "séquence principale"],
    ["khổng lồ đỏ", "red giant", "红巨星", "赤色巨星", "적색거성", "géante rouge"],
    ["tinh vân", "nebula", "星云", "星雲", "성운", "nébuleuse"],
    ["lùn trắng", "white dwarf", "白矮星", "白色矮星", "백색왜성", "naine blanche"]
  ];
  for (i = 0; i < 5; i++) {
    var y = gy + i / 4 * (gh - 24);
    ctx.fillStyle = i === stage ? "#fbbf24" : "#475569"; ctx.beginPath(); ctx.arc(gx, y, i === stage ? 7 : 4, 0, Math.PI * 2); ctx.fill();
    srLabel(ctx, tr, names[i], gx + 18, y, 12, i === stage ? "#fef3c7" : "#94a3b8");
  }
  srGauge(ctx, w * 0.16, h * 0.86, w * 0.43, 10, p, "#fb7185", "#e0f2fe");
  ctx.restore();
}

function srAstroSupergiant(ctx, w, h, p, t, a, b, tr) {
  ctx.save();
  srStars(ctx, w, h, t, 38, 0.5);
  var cx = w * 0.39, cy = h * 0.51, r = Math.min(w * 0.3, h * 0.36) * (0.85 + a * 0.22);
  var outer = a < 0.5 ? srMix("#60a5fa", "#ef4444", a * 2) : "#ef4444";
  srHalo(ctx, cx, cy, r * 1.55, outer, 0.24);
  srDisk(ctx, cx, cy, r, srMix(outer, "#fff7ed", 0.38), outer, srMix(outer, "#450a0a", 0.4));
  srStellarSurface(ctx, cx, cy, r, t, outer, .68);
  ctx.save(); ctx.beginPath(); ctx.arc(cx, cy, r * 0.98, 0, Math.PI * 2); ctx.clip();
  var shells = ["#fef3c7", "#fde68a", "#fb923c", "#ef4444", "#7f1d1d"];
  for (var i = 0; i < 5; i++) {
    ctx.fillStyle = shells[i]; ctx.beginPath(); ctx.moveTo(cx, cy); ctx.arc(cx, cy, r * (1 - i * 0.18), -Math.PI / 2, 0); ctx.closePath(); ctx.fill();
  }
  for (i = 0; i < 26; i++) {
    var aa = srRnd(i, 171) * Math.PI * 2, rr = r * (0.2 + srRnd(i, 172) * 0.75);
    ctx.strokeStyle = "rgba(255,255,255,0.12)"; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.arc(cx + Math.cos(aa) * rr * 0.4, cy + Math.sin(aa) * rr * 0.4, rr * 0.35, 0, Math.PI * 1.4); ctx.stroke();
  }
  ctx.restore();
  for (i = 0; i < 42; i++) {
    var u = srFract(srRnd(i, 173) + t * (0.025 + b * 0.05)), ang = srRnd(i, 174) * Math.PI * 2;
    var d = r * (0.95 + u * 0.45), x = cx + Math.cos(ang) * d, y = cy + Math.sin(ang) * d;
    ctx.fillStyle = outer; ctx.globalAlpha = (1 - u) * 0.45;
    ctx.beginPath(); ctx.arc(x, y, 1.5 + srRnd(i, 175) * 2, 0, Math.PI * 2); ctx.fill();
  }
  ctx.globalAlpha = 1;
  var sx = w * 0.82, sy = h * 0.64, sr = Math.min(w, h) * 0.035;
  srDisk(ctx, sx, sy, sr, "#fff7d6", "#fbbf24", "#f97316");
  srArrow(ctx, sx - sr * 3.2, sy, cx + r * 1.05, cy, "rgba(148,163,184,0.4)", 1, 6);
  srEllipse(ctx, sx, sy, sr * 3.2, sr * 3.2, 0, "rgba(148,163,184,0.2)", 1, [4, 5]);
  srPanel(ctx, w * 0.72, h * 0.18, w * 0.2, h * 0.28, "rgba(5,18,31,0.72)", "rgba(248,113,113,0.2)");
  srLabel(ctx, tr, ["H", "H", "H", "H", "H", "H"], w * 0.77, h * 0.23, 13, "#fef3c7");
  srLabel(ctx, tr, ["He", "He", "He", "He", "He", "He"], w * 0.82, h * 0.28, 13, "#fde68a");
  srLabel(ctx, tr, ["C", "C", "C", "C", "C", "C"], w * 0.77, h * 0.33, 13, "#fb923c");
  srLabel(ctx, tr, ["O", "O", "O", "O", "O", "O"], w * 0.82, h * 0.38, 13, "#ef4444");
  srValue(ctx, 12 + a * 38, w * 0.82, h * 0.79, 20, "#fca5a5", "center", 0);
  ctx.restore();
}

function srAstroOrbit(ctx, w, h, p, t, a, b, tr, kepler) {
  ctx.save();
  srStars(ctx, w, h, t, kepler ? 35 : 48, 0.5);
  var cx = w * 0.48, cy = h * 0.5, rx = w * 0.34, ry = h * 0.3, e = 0.04 + a * 0.72, rot = -0.22;
  var m = p * Math.PI * 2 + t * (0.06 + b * 0.12);
  srHalo(ctx, cx, cy, Math.min(w, h) * 0.22, "#fbbf24", 0.2);
  srDisk(ctx, cx, cy, Math.min(w, h) * 0.065, "#fff7d6", "#fbbf24", "#f97316");
  ctx.save(); ctx.translate(cx, cy); ctx.rotate(rot); ctx.beginPath(); ctx.ellipse(e * rx, 0, rx, ry * Math.sqrt(1 - e * e), 0, 0, Math.PI * 2); ctx.strokeStyle = "rgba(125,211,252,0.4)"; ctx.lineWidth = 1.5; ctx.stroke(); ctx.restore();
  if (kepler) {
    var delta = 0.52 + b * 0.22;
    for (var k = 0; k < 2; k++) {
      var pts = [];
      for (var i = 0; i <= 24; i++) pts.push(srOrbitPoint(cx, cy, rx, ry, e, m - delta + k * delta + delta * i / 24, rot));
      srSector(ctx, [cx, cy], pts, k ? "rgba(251,191,36,0.2)" : "rgba(34,211,238,0.2)");
    }
    srLabel(ctx, tr, ["A₁ = A₂", "A₁ = A₂", "A₁ = A₂", "A₁ = A₂", "A₁ = A₂", "A₁ = A₂"], w * 0.53, h * 0.8, 16, "#fde68a", "center");
  }
  var pos = srOrbitPoint(cx, cy, rx, ry, e, m, rot);
  var prev = srOrbitPoint(cx, cy, rx, ry, e, m - 0.05, rot);
  ctx.save(); ctx.beginPath();
  for (i = 0; i <= 26; i++) {
    var q = srOrbitPoint(cx, cy, rx, ry, e, m - i * 0.025, rot);
    if (!i) ctx.moveTo(q[0], q[1]); else ctx.lineTo(q[0], q[1]);
  }
  var trailGradient = ctx.createLinearGradient(q[0], q[1], pos[0], pos[1]);
  trailGradient.addColorStop(0, "rgba(103,232,249,0)");
  trailGradient.addColorStop(.55, "rgba(103,232,249,0.24)");
  trailGradient.addColorStop(1, "rgba(236,254,255,0.92)");
  ctx.strokeStyle = trailGradient; ctx.lineWidth = 2.2; ctx.shadowColor = "#22d3ee"; ctx.shadowBlur = 9; ctx.stroke(); ctx.restore();
  srHalo(ctx, pos[0], pos[1], 28, "#22d3ee", 0.25);
  srDisk(ctx, pos[0], pos[1], 10 + b * 3, "#a5f3fc", "#0e7490", "#67e8f9");
  srArrow(ctx, pos[0], pos[1], pos[0] + (pos[0] - prev[0]) * 8, pos[1] + (pos[1] - prev[1]) * 8, "#ecfeff", 1.5, 6);
  srEllipse(ctx, cx + e * rx * Math.cos(rot), cy + e * rx * Math.sin(rot), 4, 4, 0, "#f8fafc", 1);
  srPanel(ctx, w * 0.78, h * 0.23, w * 0.16, h * 0.48, "rgba(5,18,31,0.75)", "rgba(125,211,252,0.22)");
  srLabel(ctx, tr, ["e", "e", "e", "e", "e", "e"], w * 0.825, h * 0.29, 15, "#a5f3fc");
  srValue(ctx, e, w * 0.86, h * 0.38, 23, "#e0f2fe", "center");
  srGauge(ctx, w * 0.8, h * 0.47, w * 0.12, 10, a, "#38bdf8", "#a78bfa");
  srLabel(ctx, tr, ["T", "T", "T", "T", "T", "T"], w * 0.825, h * 0.6, 15, "#cbd5e1");
  srValue(ctx, 0.6 + b * 1.8, w * 0.86, h * 0.69, 21, "#fde68a", "center");
  ctx.restore();
}

function srAstroCosmic(ctx, w, h, p, t, a, b, tr, mass, radius) {
  ctx.save();
  srStars(ctx, w, h, t, 52, 0.5);
  var cx = w * 0.32, cy = h * 0.56, r = Math.min(w * 0.18, h * 0.23);
  var ratio = Math.sqrt(Math.max(0.01, srNum(mass, 1) / Math.max(0.01, srNum(radius, 1))));
  var speeds = [7.91 * ratio, 11.19 * ratio, Math.sqrt(Math.pow(11.19 * ratio, 2) + 42.1 * 42.1)];
  var colors = ["#67e8f9", "#fbbf24", "#c084fc"];
  srHalo(ctx, cx, cy, r * 1.8, "#38bdf8", 0.2);
  srDisk(ctx, cx, cy, r, "#7dd3fc", "#0369a1", "#082f49");
  ctx.save(); ctx.beginPath(); ctx.arc(cx, cy, r * 0.96, 0, Math.PI * 2); ctx.clip();
  for (var j = 0; j < 7; j++) {
    ctx.fillStyle = j % 2 ? "rgba(74,222,128,0.34)" : "rgba(14,116,144,0.55)";
    ctx.beginPath(); ctx.moveTo(cx - r, cy - r + j * r * 0.29); ctx.bezierCurveTo(cx - r * 0.35, cy - r * 0.75 + j * r * 0.25, cx + r * 0.4, cy - r * 0.85 + j * r * 0.3, cx + r, cy - r + j * r * 0.3); ctx.lineTo(cx + r, cy - r + (j + 1) * r * 0.29); ctx.lineTo(cx - r, cy - r + (j + 1) * r * 0.29); ctx.closePath(); ctx.fill();
  }
  ctx.restore();
  var orbitR = r * 1.75;
  ctx.save(); ctx.strokeStyle = colors[0]; ctx.lineWidth = 2.4; ctx.shadowColor = colors[0]; ctx.shadowBlur = 10; ctx.beginPath(); ctx.ellipse(cx, cy, orbitR, orbitR * 0.58, -0.22, 0, Math.PI * 2); ctx.stroke(); ctx.restore();
  ctx.save(); ctx.strokeStyle = colors[1]; ctx.lineWidth = 2.7; ctx.beginPath(); ctx.moveTo(cx + r * 0.8, cy - r * 0.55); ctx.bezierCurveTo(cx + r * 2.1, cy - r * 2.7, w * 0.57, cy - h * 0.36, w * 0.65, h * 0.12); ctx.stroke(); ctx.restore();
  ctx.save(); ctx.strokeStyle = colors[2]; ctx.lineWidth = 2.8; ctx.setLineDash([9, 6]); ctx.beginPath(); ctx.moveTo(cx + r * 0.9, cy - r * 0.35); ctx.bezierCurveTo(cx + r * 2.8, cy - r * 3.7, w * 0.5, h * 0.02, w * 0.7, -h * 0.08); ctx.stroke(); ctx.restore();
  var u = srFract(t * 0.12), oa = -0.22 + u * Math.PI * 2;
  var px = cx + Math.cos(oa) * orbitR, py = cy + Math.sin(oa) * orbitR * 0.58;
  ctx.save(); ctx.translate(px, py); ctx.rotate(oa); srPolygon(ctx, [[8, 0], [-5, -4], [-2, 0], [-5, 4]], "#e0f2fe", colors[0], 1); ctx.restore();
  var eu = srClamp(p * 1.15, 0, 1), ex = cx + r * 0.8 + (w * 0.65 - cx - r * 0.8) * eu, ey = cy - r * 0.55 + (h * 0.12 - cy + r * 0.55) * eu - Math.sin(eu * Math.PI) * h * 0.16;
  ctx.fillStyle = colors[1]; ctx.shadowColor = colors[1]; ctx.shadowBlur = 12; ctx.beginPath(); ctx.arc(ex, ey, 4.5, 0, Math.PI * 2); ctx.fill(); ctx.shadowBlur = 0;
  srArrow(ctx, w * 0.56, h * 0.2, w * 0.64, h * 0.12, colors[1], 2, 7);
  srArrow(ctx, w * 0.59, h * 0.09, w * 0.69, -h * 0.06, colors[2], 2, 7);
  var gx = w * 0.69, gy = h * 0.2, gw = w * 0.26, gh = h * 0.6;
  srPanel(ctx, gx, gy, gw, gh, "rgba(5,18,31,0.82)", "rgba(167,139,250,0.22)");
  var maxSpeed = Math.max.apply(null, speeds);
  for (var i = 0; i < 3; i++) {
    var yy = gy + gh * (0.2 + i * 0.25);
    srLabel(ctx, tr, [["I · quỹ đạo", "I · orbit", "I · 轨道", "I · 軌道", "I · 궤도", "I · orbite"], ["II · thoát", "II · escape", "II · 逃逸", "II · 脱出", "II · 탈출", "II · libération"], ["III · Mặt Trời", "III · Sun", "III · 太阳", "III · 太陽", "III · 태양", "III · Soleil"]][i], gx + gw * 0.07, yy, 12, colors[i]);
    srValue(ctx, speeds[i], gx + gw * 0.93, yy + gh * 0.09, 19, "#f8fafc", "right", 2);
    srGauge(ctx, gx + gw * 0.07, yy + gh * 0.17, gw * 0.86, 8, speeds[i] / maxSpeed, colors[i], colors[i]);
  }
  srLabel(ctx, tr, ["km/s", "km/s", "km/s", "km/s", "km/s", "km/s"], gx + gw * 0.93, gy + gh * 0.93, 11, "#94a3b8", "right");
  ctx.restore();
}

function srAstroTides(ctx, w, h, p, t, a, b, tr) {
  ctx.save();
  srStars(ctx, w, h, t, 42, 0.45);
  var cx = w * 0.43, cy = h * 0.54, r = Math.min(w * 0.18, h * 0.23);
  var mx = w * (0.76 + a * 0.08), my = h * 0.27, ang = Math.atan2(my - cy, mx - cx);
  srEllipse(ctx, mx, my, r * 2.6, r * 1.25, ang, "rgba(148,163,184,0.22)", 1, [5, 7]);
  srHalo(ctx, cx, cy, r * 1.8, "#38bdf8", 0.16);
  ctx.save(); ctx.translate(cx, cy); ctx.rotate(ang);
  var water = ctx.createRadialGradient(-r * 0.25, -r * 0.3, 2, 0, 0, r * 1.3);
  water.addColorStop(0, "rgba(103,232,249,0.55)"); water.addColorStop(0.72, "rgba(14,165,233,0.22)"); water.addColorStop(1, "rgba(14,165,233,0)");
  ctx.fillStyle = water; ctx.beginPath(); ctx.ellipse(0, 0, r * (1.23 + a * 0.08), r * (0.96 - a * 0.04), 0, 0, Math.PI * 2); ctx.fill(); ctx.restore();
  srDisk(ctx, cx, cy, r * 0.93, "#7dd3fc", "#0369a1", "#0c4a6e");
  ctx.save(); ctx.beginPath(); ctx.arc(cx, cy, r * 0.91, 0, Math.PI * 2); ctx.clip();
  ctx.fillStyle = "#34d399"; ctx.beginPath(); ctx.moveTo(cx - r * 0.7, cy - r * 0.25); ctx.lineTo(cx - r * 0.15, cy - r * 0.55); ctx.lineTo(cx + r * 0.2, cy - r * 0.35); ctx.lineTo(cx + r * 0.1, cy); ctx.lineTo(cx + r * 0.55, cy + r * 0.2); ctx.lineTo(cx + r * 0.35, cy + r * 0.6); ctx.lineTo(cx - r * 0.25, cy + r * 0.45); ctx.lineTo(cx - r * 0.4, cy + r * 0.05); ctx.closePath(); ctx.fill(); ctx.restore();
  for (var i = 0; i < 4; i++) {
    var aa = ang + i * Math.PI / 2, rr = r * (i % 2 ? 0.98 : 1.27);
    var x = cx + Math.cos(aa) * rr, y = cy + Math.sin(aa) * rr;
    ctx.fillStyle = i % 2 ? "#38bdf8" : "#fbbf24"; ctx.beginPath(); ctx.arc(x, y, 5, 0, Math.PI * 2); ctx.fill();
    srArrow(ctx, cx + Math.cos(aa) * r * 0.55, cy + Math.sin(aa) * r * 0.55, x, y, i % 2 ? "rgba(56,189,248,0.45)" : "rgba(251,191,36,0.45)", 1.2, 5);
  }
  srDisk(ctx, mx, my, r * 0.27, "#f8fafc", "#94a3b8", "#cbd5e1");
  if (b > 0.05) {
    var sx = w * 0.12, sy = h * 0.2;
    srHalo(ctx, sx, sy, 40, "#fbbf24", 0.2); srDisk(ctx, sx, sy, 17, "#fff7ed", "#fbbf24", "#f59e0b");
    for (i = 0; i < 4; i++) srArrow(ctx, sx + 25, sy + i * 4, cx - r * 1.3, cy - r * 0.3 + i * 5, "rgba(251,191,36,0.14)", 1, 4);
  }
  for (i = 0; i < 28; i++) {
    var u = srFract(srRnd(i, 191) + t * 0.025), aa = ang + (u - 0.5) * Math.PI;
    var xx = cx + Math.cos(aa) * r * 1.05, yy = cy + Math.sin(aa) * r * 1.05;
    ctx.fillStyle = "#a5f3fc"; ctx.globalAlpha = 0.35; ctx.beginPath(); ctx.arc(xx, yy, 1.8, 0, Math.PI * 2); ctx.fill();
  }
  ctx.globalAlpha = 1;
  srPanel(ctx, w * 0.72, h * 0.58, w * 0.2, h * 0.26, "rgba(5,18,31,0.75)", "rgba(56,189,248,0.22)");
  srLabel(ctx, tr, ["Δh", "Δh", "Δh", "Δh", "Δh", "Δh"], w * 0.77, h * 0.64, 15, "#a5f3fc");
  srValue(ctx, 0.3 + a * 1.6, w * 0.82, h * 0.74, 24, "#67e8f9", "center");
  srGauge(ctx, w * 0.745, h * 0.8, w * 0.15, 8, b, "#f59e0b", "#fef3c7");
  ctx.restore();
}

function srAstroEclipses(ctx, w, h, p, t, a, b, tr) {
  ctx.save();
  srStars(ctx, w, h, t, 45, 0.5);
  var solar = a < 0.5, align = b, y = h * 0.5;
  var sx = w * 0.12, ex = solar ? w * 0.8 : w * 0.48, mx = solar ? w * 0.57 : w * 0.8;
  var sunR = Math.min(w, h) * 0.085, earthR = Math.min(w, h) * 0.072, moonR = Math.min(w, h) * 0.03;
  var offset = (1 - align) * h * 0.22, ey = y + (solar ? offset * 0.25 : 0), my = y + offset;
  var orbitalDrift = Math.sin(t * 0.48) * moonR * 0.42 * (1 - align * 0.35);
  my += orbitalDrift;
  srHalo(ctx, sx, y, sunR * 2.2, "#fbbf24", 0.24); srDisk(ctx, sx, y, sunR, "#fff7ed", "#fbbf24", "#f97316");
  ctx.save(); ctx.globalCompositeOperation = "lighter"; ctx.lineCap = "round";
  for (var i = 0; i < 18; i++) {
    var coronaAngle = i / 18 * Math.PI * 2 + t * 0.035;
    var coronaPulse = 0.5 + 0.5 * Math.sin(t * 1.3 + i * 1.7);
    var coronaInner = sunR * 1.05, coronaOuter = sunR * (1.35 + coronaPulse * 0.24);
    var coronaGradient = ctx.createLinearGradient(sx + Math.cos(coronaAngle) * coronaInner, y + Math.sin(coronaAngle) * coronaInner, sx + Math.cos(coronaAngle) * coronaOuter, y + Math.sin(coronaAngle) * coronaOuter);
    coronaGradient.addColorStop(0, "rgba(253,224,71,0.34)"); coronaGradient.addColorStop(1, "rgba(251,191,36,0)");
    ctx.strokeStyle = coronaGradient; ctx.lineWidth = i % 3 === 0 ? 2 : 1;
    ctx.beginPath(); ctx.moveTo(sx + Math.cos(coronaAngle) * coronaInner, y + Math.sin(coronaAngle) * coronaInner); ctx.lineTo(sx + Math.cos(coronaAngle) * coronaOuter, y + Math.sin(coronaAngle) * coronaOuter); ctx.stroke();
  }
  ctx.restore();
  ctx.save(); ctx.strokeStyle = "rgba(251,191,36,0.16)"; ctx.lineWidth = 1;
  for (var i = 0; i < 7; i++) { ctx.beginPath(); ctx.arc(sx, y, sunR * (1.35 + i * 0.22), 0, Math.PI * 2); ctx.stroke(); } ctx.restore();
  srDisk(ctx, ex, ey, earthR, "#7dd3fc", "#0369a1", "#0c4a6e");
  ctx.fillStyle = "#34d399"; ctx.beginPath(); ctx.ellipse(ex - earthR * 0.2, ey - earthR * 0.15, earthR * 0.45, earthR * 0.25, -0.4, 0, Math.PI * 2); ctx.fill();
  srDisk(ctx, mx, my, moonR, "#e2e8f0", "#64748b", "#94a3b8");
  ctx.save(); ctx.globalCompositeOperation = "lighter";
  for (var i = 0; i < 14; i++) {
    var lightPhase = srFract(t * (0.18 + a * 0.08) + i / 14);
    var lightStart = sx + sunR * 1.08;
    var lightEnd = solar ? mx - moonR * 0.8 : mx + moonR * 0.8;
    var lightX = lightStart + (lightEnd - lightStart) * lightPhase;
    var lightY = y + (my - y) * lightPhase + (srRnd(i, 221) - 0.5) * sunR * 0.22;
    var lightAlpha = Math.sin(lightPhase * Math.PI) * (solar ? 0.5 : 0.24);
    var lightGradient = ctx.createLinearGradient(lightX - 18, lightY, lightX + 2, lightY);
    lightGradient.addColorStop(0, "rgba(251,191,36,0)"); lightGradient.addColorStop(1, "rgba(254,243,199," + lightAlpha + ")");
    ctx.strokeStyle = lightGradient; ctx.lineWidth = 1.2; ctx.beginPath(); ctx.moveTo(lightX - 18, lightY); ctx.lineTo(lightX, lightY); ctx.stroke();
  }
  ctx.restore();
  ctx.save(); ctx.fillStyle = "rgba(2,6,23,0.5)"; ctx.beginPath();
  if (solar) {
    ctx.moveTo(mx + moonR * 0.4, my - moonR * 0.35); ctx.lineTo(ex + earthR * 0.15, ey - earthR * 0.45); ctx.lineTo(ex + earthR * 0.15, ey + earthR * 0.45); ctx.lineTo(mx + moonR * 0.4, my + moonR * 0.35);
  } else {
    ctx.moveTo(ex + earthR * 0.3, ey - earthR * 0.4); ctx.lineTo(mx - moonR * 0.2, my - moonR * 0.7); ctx.lineTo(mx - moonR * 0.2, my + moonR * 0.7); ctx.lineTo(ex + earthR * 0.3, ey + earthR * 0.4);
  }
  ctx.closePath(); ctx.fill(); ctx.restore();
  ctx.save(); ctx.strokeStyle = "rgba(226,232,240,0.2)"; ctx.setLineDash([4, 7]); ctx.beginPath(); ctx.moveTo(sx + sunR, y); ctx.lineTo(w * 0.92, y); ctx.stroke(); ctx.restore();
  srArrow(ctx, sx + sunR * 1.3, y, mx - moonR * 1.4, my, "rgba(251,191,36,0.5)", 1.5, 6);
  srLabel(ctx, tr, [solar ? "☼" : "☾", solar ? "☼" : "☾", solar ? "☼" : "☾", solar ? "☼" : "☾", solar ? "☼" : "☾", solar ? "☼" : "☾"], w * 0.5, h * 0.18, 22, solar ? "#fde68a" : "#c4b5fd", "center");
  srLabel(ctx, tr, [solar ? "nhật thực" : "nguyệt thực", solar ? "solar" : "lunar", solar ? "日食" : "月食", solar ? "日食" : "月食", solar ? "일식" : "월식", solar ? "solaire" : "lunaire"], w * 0.5, h * 0.25, 14, "#e2e8f0", "center");
  srPanel(ctx, w * 0.36, h * 0.73, w * 0.28, h * 0.16, "rgba(5,18,31,0.76)", "rgba(148,163,184,0.2)");
  srLabel(ctx, tr, ["thẳng hàng", "alignment", "对齐", "整列", "정렬", "alignement"], w * 0.39, h * 0.78, 11, "#94a3b8");
  srGauge(ctx, w * 0.39, h * 0.84, w * 0.22, 8, align, "#475569", "#fbbf24");
  ctx.restore();
}

function srAstroSpectrum(ctx, w, h, p, t, a, b, tr) {
  ctx.save();
  srStars(ctx, w, h, t, 24, 0.35);
  var cls = Math.min(6, Math.floor(a * 7)), letters = ["O", "B", "A", "F", "G", "K", "M"];
  var colors = ["#60a5fa", "#93c5fd", "#e0f2fe", "#fef9c3", "#fde68a", "#fb923c", "#ef4444"];
  var sx = w * 0.18, sy = h * 0.5, r = Math.min(w, h) * 0.07;
  srHalo(ctx, sx, sy, r * 2, colors[cls], 0.2); srDisk(ctx, sx, sy, r, "#ffffff", colors[cls], colors[cls]);
  ctx.save(); ctx.globalCompositeOperation = "lighter";
  for (var i = 0; i < 10; i++) {
    var flareAngle = i / 10 * Math.PI * 2 + t * 0.09;
    var flarePulse = 0.5 + 0.5 * Math.sin(t * 1.1 + i * 1.9);
    ctx.strokeStyle = srRGBA(colors[cls], 0.08 + flarePulse * 0.18); ctx.lineWidth = i % 3 === 0 ? 1.6 : 0.8;
    ctx.beginPath(); ctx.moveTo(sx + Math.cos(flareAngle) * r * 0.92, sy + Math.sin(flareAngle) * r * 0.92); ctx.lineTo(sx + Math.cos(flareAngle) * r * (1.25 + flarePulse * 0.3), sy + Math.sin(flareAngle) * r * (1.25 + flarePulse * 0.3)); ctx.stroke();
  }
  ctx.restore();
  var px = w * 0.37, py = h * 0.52;
  srPolygon(ctx, [[px - 22, py - 35], [px + 22, py], [px - 22, py + 35]], "rgba(226,232,240,0.12)", "rgba(226,232,240,0.6)", 1.3);
  srArrow(ctx, sx + r * 1.2, sy, px - 28, py, "rgba(254,240,138,0.7)", 2, 7);
  var bx = w * 0.46, by = h * 0.39, bw = w * 0.46, bh = h * 0.24;
  for (var i = 0; i < 64; i++) {
    var hue = 220 - i / 63 * 220;
    ctx.fillStyle = "hsla(" + hue + ",90%," + (48 + b * 15) + "%," + (0.55 + b * 0.4) + ")";
    ctx.fillRect(bx + i * bw / 64, by, bw / 64 + 1, bh);
  }
  ctx.save(); ctx.globalCompositeOperation = "lighter";
  for (var i = 0; i < 12; i++) {
    var spectralPhase = srFract(t * 0.24 + i / 12);
    var spectralX = sx + r * 1.15 + (bx - sx - r * 1.15) * spectralPhase;
    var spectralY = sy + (by + bh * 0.5 - sy) * spectralPhase;
    ctx.fillStyle = "rgba(254,243,199," + Math.sin(spectralPhase * Math.PI) * 0.55 + ")";
    ctx.beginPath(); ctx.arc(spectralX, spectralY, 1.3, 0, Math.PI * 2); ctx.fill();
  }
  var spectrumSweep = bx + bw * srFract(t * 0.08);
  var spectrumGlow = ctx.createLinearGradient(spectrumSweep - 24, 0, spectrumSweep + 24, 0);
  spectrumGlow.addColorStop(0, "rgba(255,255,255,0)"); spectrumGlow.addColorStop(0.5, "rgba(255,255,255,0.14)"); spectrumGlow.addColorStop(1, "rgba(255,255,255,0)");
  ctx.fillStyle = spectrumGlow; ctx.fillRect(spectrumSweep - 24, by, 48, bh);
  ctx.restore();
  var lines = 7 + cls * 4;
  for (i = 0; i < lines; i++) {
    var lx = bx + bw * (0.05 + srRnd(i, 201 + cls) * 0.9);
    var linePulse = 0.72 + 0.28 * Math.sin(t * 1.4 + i * 0.8);
    ctx.fillStyle = "rgba(2,6,23," + linePulse + ")"; ctx.fillRect(lx, by, 1.5 + cls * 0.3, bh);
  }
  srArrow(ctx, px + 28, py, bx - 8, by + bh * 0.5, "rgba(254,240,138,0.45)", 1.4, 6);
  var chipW = w * 0.115;
  for (i = 0; i < 7; i++) {
    var x = w * 0.1 + i * w * 0.125;
    srPanel(ctx, x, h * 0.18, chipW, h * 0.1, srRGBA(colors[i], i === cls ? 0.28 : 0.09), srRGBA(colors[i], i === cls ? 0.8 : 0.3), 7);
    srLabel(ctx, tr, [letters[i], letters[i], letters[i], letters[i], letters[i], letters[i]], x + chipW / 2, h * 0.23, 16, i === cls ? "#ffffff" : colors[i], "center");
  }
  srPanel(ctx, w * 0.46, h * 0.7, w * 0.46, h * 0.16, "rgba(5,18,31,0.76)", "rgba(148,163,184,0.2)");
  srLabel(ctx, tr, ["λ", "λ", "λ", "λ", "λ", "λ"], w * 0.49, h * 0.75, 13, "#cbd5e1");
  srGauge(ctx, w * 0.515, h * 0.75, w * 0.37, 8, 1 - a, "#60a5fa", "#ef4444");
  srValue(ctx, 30000 * Math.pow(0.105, a), w * 0.84, h * 0.82, 16, colors[cls], "center", 0);
  ctx.restore();
}

function srAstroHR(ctx, w, h, p, t, a, b, tr) {
  ctx.save();
  srStars(ctx, w, h, t, 22, 0.3);
  var gx = w * 0.12, gy = h * 0.13, gw = w * 0.75, gh = h * 0.72;
  srPanel(ctx, gx, gy, gw, gh, "rgba(5,18,31,0.84)", "rgba(148,163,184,0.24)", 10);
  ctx.save(); ctx.translate(gx, gy); srGrid(ctx, gw, gh, gh / 6, "rgba(148,163,184,0.1)"); ctx.strokeStyle = "rgba(203,213,225,0.5)"; ctx.lineWidth = 1;
  ctx.beginPath(); ctx.moveTo(48, gh - 40); ctx.lineTo(gw - 20, gh - 40); ctx.moveTo(48, 18); ctx.lineTo(48, gh - 40); ctx.stroke(); ctx.restore();
  var plotW = gw - 68, plotH = gh - 58;
  function srHRPoint(temp, lum) {
    return [gx + 48 + srClamp((Math.log10(32000) - Math.log10(temp)) / (Math.log10(32000) - Math.log10(2500)), 0, 1) * plotW, gy + 22 + srClamp((6 - Math.log10(lum)) / 8, 0, 1) * plotH];
  }
  ctx.save(); ctx.strokeStyle = "#fde68a"; ctx.lineWidth = 2.5; ctx.beginPath();
  for (var i = 0; i <= 55; i++) {
    var u = i / 55, temp = 30000 * Math.pow(2500 / 30000, u), lum = Math.pow(10, -2 + u * 4.8);
    var q = srHRPoint(temp, lum); if (!i) ctx.moveTo(q[0], q[1]); else ctx.lineTo(q[0], q[1]);
  }
  ctx.stroke(); ctx.restore();
  ctx.save(); ctx.globalCompositeOperation = "lighter";
  var sequencePhase = srFract(t * 0.026 + 0.08);
  for (var i = 0; i < 9; i++) {
    var sequenceU = srClamp(sequencePhase - i * 0.008, 0, 1);
    var sequenceTemp = 30000 * Math.pow(2500 / 30000, sequenceU);
    var sequenceLum = Math.pow(10, -2 + sequenceU * 4.8);
    var sequencePoint = srHRPoint(sequenceTemp, sequenceLum);
    ctx.fillStyle = "rgba(254,243,199," + (1 - i / 9) * 0.72 + ")";
    ctx.beginPath(); ctx.arc(sequencePoint[0], sequencePoint[1], i === 0 ? 3.2 : 1.8, 0, Math.PI * 2); ctx.fill();
  }
  ctx.restore();
  for (i = 0; i < 24; i++) {
    var temp = 3300 + srRnd(i, 211) * 4200, lum = Math.pow(10, 1 + srRnd(i, 212) * 3.4);
    var starPulse = 0.82 + 0.18 * Math.sin(t * (0.7 + srRnd(i, 220) * 0.8) + i);
    q = srHRPoint(temp, lum); ctx.fillStyle = i % 2 ? "#fb923c" : "#f87171"; ctx.globalAlpha = 0.55 + starPulse * 0.18; ctx.beginPath(); ctx.arc(q[0], q[1], (4 + srRnd(i, 213) * 5) * starPulse, 0, Math.PI * 2); ctx.fill();
  }
  ctx.globalAlpha = 1;
  for (i = 0; i < 16; i++) {
    temp = 7000 + srRnd(i, 214) * 18000; lum = Math.pow(10, 3.8 + srRnd(i, 215) * 1.8); q = srHRPoint(temp, lum);
    ctx.fillStyle = "#fca5a5"; ctx.beginPath(); ctx.arc(q[0], q[1], 5 + srRnd(i, 216) * 6, 0, Math.PI * 2); ctx.fill();
  }
  for (i = 0; i < 14; i++) {
    temp = 9000 + srRnd(i, 217) * 17000; lum = Math.pow(10, -3.6 + srRnd(i, 218) * 2.3); q = srHRPoint(temp, lum);
    ctx.fillStyle = "#bae6fd"; ctx.beginPath(); ctx.arc(q[0], q[1], 3 + srRnd(i, 219) * 3, 0, Math.PI * 2); ctx.fill();
  }
  var selTemp = 28000 * Math.pow(2500 / 28000, a), selLum = Math.pow(10, -1.8 + a * 4.6 + b * 0.6);
  var selCol = selTemp < 3800 ? "#ef4444" : selTemp < 5200 ? "#fb923c" : selTemp < 6200 ? "#fde68a" : selTemp < 9000 ? "#f8fafc" : selTemp < 15000 ? "#93c5fd" : "#60a5fa";
  q = srHRPoint(selTemp, selLum);
  var selectionPulse = 0.5 + 0.5 * Math.sin(t * 2.1);
  ctx.save(); ctx.setLineDash([3, 4]); ctx.strokeStyle = srRGBA(selCol, 0.42);
  ctx.beginPath(); ctx.moveTo(gx + 48, q[1]); ctx.lineTo(q[0], q[1]); ctx.lineTo(q[0], gy + gh - 40); ctx.stroke(); ctx.restore();
  srHalo(ctx, q[0], q[1], 18 + selectionPulse * 6, selCol, 0.24 + selectionPulse * 0.14);
  ctx.save(); ctx.strokeStyle = srRGBA(selCol, 0.3 + selectionPulse * 0.25); ctx.lineWidth = 1.2;
  ctx.beginPath(); ctx.arc(q[0], q[1], 10 + selectionPulse * 4, 0, Math.PI * 2); ctx.stroke(); ctx.restore();
  ctx.fillStyle = selCol; ctx.beginPath(); ctx.arc(q[0], q[1], 5, 0, Math.PI * 2); ctx.fill();
  srLabel(ctx, tr, ["L", "L", "L", "L", "L", "L"], gx + 18, gy + 12, 14, "#fde68a");
  srLabel(ctx, tr, ["T →", "T →", "T →", "T →", "T →", "T →"], gx + gw - 18, gy + gh - 18, 12, "#cbd5e1", "right");
  srLabel(ctx, tr, ["30k K", "30k K", "30k K", "30k K", "30k K", "30k K"], gx + 54, gy + gh - 25, 10, "#93c5fd");
  srLabel(ctx, tr, ["3k K", "3k K", "3k K", "3k K", "3k K", "3k K"], gx + gw - 52, gy + gh - 25, 10, "#fb923c", "right");
  var hrBx = q[0] > gx + gw - 102 ? q[0] - 86 : q[0] + 10;
  var hrBy = srClamp(q[1] - 18, gy + 10, gy + gh - 78);
  srPanel(ctx, hrBx, hrBy, 76, 34, "rgba(5,18,31,0.88)", srRGBA(selCol, 0.55), 6);
  srValue(ctx, selTemp, hrBx + 6, hrBy + 6, 10.5, selCol);
  srValue(ctx, selLum, hrBx + 6, hrBy + 20, 10.5, "#fde68a", "left", 1);
  ctx.restore();
}

function srAstroDoppler(ctx, w, h, p, t, a, b, tr) {
  ctx.save();
  srStars(ctx, w, h, t, 40, 0.45);
  var vel = a * 2 - 1, cx = w * 0.32, cy = h * 0.48, r = Math.min(w, h) * 0.13;
  var starCol = srMix(srMix("#60a5fa", "#fef3c7", b), "#ef4444", b * 0.65);
  srHalo(ctx, cx, cy, r * 1.8, starCol, 0.2); srDisk(ctx, cx, cy, r, "#ffffff", starCol, starCol);
  srArrow(ctx, cx - r * 1.2, cy + r * 1.5, cx + vel * r * 2.2, cy + r * 1.5, vel >= 0 ? "#fb7185" : "#60a5fa", 2.5, 8);
  for (var i = 0; i < 7; i++) {
    var yy = cy - r * 0.8 + i * r * 0.27;
    ctx.save(); ctx.strokeStyle = "rgba(226,232,254,0.28)"; ctx.lineWidth = 1.2; ctx.beginPath();
    var wl = 15 - vel * 6;
    for (var x = cx + r * 1.1; x < w * 0.64; x += 3) {
      var y = yy + Math.sin((x - cx) / wl * Math.PI * 2 - t * 2.4) * 3;
      if (x === cx + r * 1.1) ctx.moveTo(x, y); else ctx.lineTo(x, y);
    }
    ctx.stroke(); ctx.restore();
  }
  var gx = w * 0.68, gy = h * 0.2, gw = w * 0.24, gh = h * 0.56;
  srPanel(ctx, gx, gy, gw, gh, "rgba(5,18,31,0.8)", "rgba(148,163,184,0.22)");
  var grad = ctx.createLinearGradient(gx + 18, 0, gx + gw - 18, 0);
  grad.addColorStop(0, "#60a5fa"); grad.addColorStop(0.5, "#fef3c7"); grad.addColorStop(1, "#ef4444");
  ctx.fillStyle = grad; ctx.fillRect(gx + 18, gy + gh * 0.3, gw - 36, gh * 0.18);
  for (i = 0; i < 6; i++) {
    var base = gx + 18 + (gw - 36) * (0.18 + i * 0.125), shift = vel * 16;
    ctx.fillStyle = "rgba(2,6,23,0.85)"; ctx.fillRect(base, gy + gh * 0.28, 2, gh * 0.22);
    ctx.fillStyle = vel >= 0 ? "#fb7185" : "#60a5fa"; ctx.fillRect(base + shift, gy + gh * 0.56, 2, gh * 0.12);
  }
  srLabel(ctx, tr, ["đứng yên", "rest", "rest", "rest", "rest", "repos"], gx + gw / 2, gy + gh * 0.2, 11, "#94a3b8", "center");
  srLabel(ctx, tr, ["quan sát", "observed", "observed", "observed", "observed", "observé"], gx + gw / 2, gy + gh * 0.76, 11, vel >= 0 ? "#fda4af" : "#93c5fd", "center");
  srValue(ctx, vel, w * 0.8, h * 0.82, 20, vel >= 0 ? "#fb7185" : "#60a5fa", "center");
  srValue(ctx, 1 + vel * 0.18, w * 0.8, h * 0.88, 13, "#e2e8f0", "center", 3);
  ctx.restore();
}

function srAstroTransit(ctx, w, h, p, t, a, b, tr) {
  ctx.save();
  srStars(ctx, w, h, t, 36, 0.4);
  var cx = w * 0.37, cy = h * 0.4, R = Math.min(w * 0.17, h * 0.22), ratio = 0.07 + a * 0.2;
  var depth = ratio * ratio, impact = Math.abs(b - 0.5) * 1.25;
  var chord = Math.max(0.25, Math.sqrt(Math.max(0, 1 - impact * impact)));
  function transitDip(u) {
    var dNorm = Math.abs(u * 2 - 1) / chord;
    return dNorm < 1 ? Math.pow(1 - dNorm * dNorm, 0.5) * depth : 0;
  }
  var phase = srFract(t * 0.075) * 2 - 1, uCur = (phase + 1) * 0.5, curDip = transitDip(uCur);
  var px = cx + phase * R * 1.35, py = cy + (b - 0.5) * R * 1.25;
  srHalo(ctx, cx, cy, R * 1.55, "#fbbf24", 0.22 * (1 - curDip * 2.2));
  srDisk(ctx, cx, cy, R, "#fff7d6", "#fbbf24", "#f97316");
  srDisk(ctx, px, py, R * ratio, "#111827", "#020617", "#334155");
  ctx.save(); ctx.strokeStyle = "rgba(226,232,240,0.25)"; ctx.setLineDash([4, 5]); ctx.beginPath(); ctx.moveTo(cx - R * 1.45, py); ctx.lineTo(cx + R * 1.45, py); ctx.stroke(); ctx.restore();
  var gx = w * 0.61, gy = h * 0.2, gw = w * 0.3, gh = h * 0.58;
  var curveScale = gh * 0.42 / Math.max(0.06, depth * 1.3);
  srPanel(ctx, gx, gy, gw, gh, "rgba(5,18,31,0.8)", "rgba(251,191,36,0.22)");
  ctx.save(); ctx.translate(gx, gy); ctx.strokeStyle = "rgba(203,213,225,0.4)"; ctx.beginPath(); ctx.moveTo(28, gh - 28); ctx.lineTo(gw - 14, gh - 28); ctx.moveTo(28, 16); ctx.lineTo(28, gh - 28); ctx.stroke(); ctx.restore();
  ctx.save(); ctx.strokeStyle = "rgba(253,230,138,0.38)"; ctx.lineWidth = 2; ctx.beginPath();
  for (var i = 0; i <= 80; i++) {
    var u = i / 80, x = gx + 28 + u * (gw - 42), y = gy + 22 + transitDip(u) * curveScale;
    if (!i) ctx.moveTo(x, y); else ctx.lineTo(x, y);
  }
  ctx.stroke();
  ctx.strokeStyle = "#fde68a"; ctx.lineWidth = 2.6; ctx.beginPath();
  for (i = 0; i <= 48; i++) {
    var ut = uCur * (i / 48), xt = gx + 28 + ut * (gw - 42), yt = gy + 22 + transitDip(ut) * curveScale;
    if (!i) ctx.moveTo(xt, yt); else ctx.lineTo(xt, yt);
  }
  ctx.stroke(); ctx.restore();
  var lx = gx + 28 + uCur * (gw - 42), ly = gy + 22 + curDip * curveScale;
  ctx.save(); ctx.setLineDash([2, 3]); ctx.strokeStyle = "rgba(103,232,249,0.5)";
  ctx.beginPath(); ctx.moveTo(lx, gy + 22); ctx.lineTo(lx, gy + gh - 28); ctx.stroke(); ctx.restore();
  srHalo(ctx, lx, ly, 12, "#67e8f9", 0.35);
  ctx.fillStyle = "#67e8f9"; ctx.beginPath(); ctx.arc(lx, ly, 4.2, 0, Math.PI * 2); ctx.fill();
  srLabel(ctx, tr, ["F", "F", "F", "F", "F", "F"], gx + 12, gy + 12, 12, "#fde68a");
  srLabel(ctx, tr, ["t", "t", "t", "t", "t", "t"], gx + gw - 10, gy + gh - 10, 12, "#94a3b8", "right");
  srValue(ctx, (1 - curDip) * 100, w * 0.76, h * 0.84, 18, curDip > 0.002 ? "#67e8f9" : "#fde68a", "center", 2);
  srGauge(ctx, w * 0.16, h * 0.82, w * 0.32, 9, a, "#0f172a", "#64748b");
  ctx.restore();
}

// SUBJECT_EXTENSION_srAstroBlackhole:START
  function srAstroBlackhole(ctx, w, h, p, t, a, b, tr) {
    ctx.save();
    srStars(ctx, w, h, t, 72, 0.66);
    var cx = w * 0.47, cy = h * 0.5, horizon = Math.min(w, h) * 0.062, rx = w * 0.32, ry = h * 0.125, rot = -0.18 + a * 0.12;
    srHalo(ctx, cx, cy, rx * 1.15, "#7c3aed", 0.1 + b * 0.05);
    srHalo(ctx, cx, cy, horizon * 4.1, "#f59e0b", 0.2 + b * 0.16);
    ctx.save();
    ctx.globalCompositeOperation = "lighter";
    var jetTop = ctx.createLinearGradient(cx, cy - horizon, cx, cy - h * .42);
    jetTop.addColorStop(0, "rgba(186,230,253,0.34)"); jetTop.addColorStop(.35, "rgba(103,232,249,0.12)"); jetTop.addColorStop(1, "rgba(103,232,249,0)");
    ctx.fillStyle = jetTop; ctx.beginPath(); ctx.moveTo(cx - horizon * .16, cy - horizon); ctx.lineTo(cx - horizon * .7, cy - h * .42); ctx.lineTo(cx + horizon * .7, cy - h * .42); ctx.lineTo(cx + horizon * .16, cy - horizon); ctx.closePath(); ctx.fill();
    var jetBottom = ctx.createLinearGradient(cx, cy + horizon, cx, cy + h * .42);
    jetBottom.addColorStop(0, "rgba(196,181,253,0.3)"); jetBottom.addColorStop(.35, "rgba(167,139,250,0.1)"); jetBottom.addColorStop(1, "rgba(167,139,250,0)");
    ctx.fillStyle = jetBottom; ctx.beginPath(); ctx.moveTo(cx - horizon * .16, cy + horizon); ctx.lineTo(cx - horizon * .7, cy + h * .42); ctx.lineTo(cx + horizon * .7, cy + h * .42); ctx.lineTo(cx + horizon * .16, cy + horizon); ctx.closePath(); ctx.fill();
    ctx.restore();
    ctx.save(); ctx.translate(cx, cy); ctx.rotate(rot);
    for (var layer = 0; layer < 4; layer++) {
      var disk = ctx.createRadialGradient(0, 0, horizon * (.8 + layer * .15), 0, 0, rx * (1 - layer * .08));
      disk.addColorStop(0, "rgba(255,247,237,0)");
      disk.addColorStop(.2, layer % 2 ? "rgba(255,179,71,0.34)" : "rgba(255,241,184,0.42)");
      disk.addColorStop(.48, "rgba(249,115,22,0.2)");
      disk.addColorStop(.76, "rgba(139,92,246,0.09)");
      disk.addColorStop(1, "rgba(109,40,217,0)");
      ctx.fillStyle = disk; ctx.beginPath(); ctx.ellipse(0, 0, rx * (1 - layer * .06), ry * (1 - layer * .06), 0, 0, Math.PI * 2); ctx.fill();
    }
    ctx.restore();
    for (var ring = 0; ring < 6; ring++) {
      for (var i = 0; i < 24; i++) {
        var u = srRnd(i + ring * 24, 221) * Math.PI * 2 + t * (.1 + ring * .028) * (.65 + b);
        var rr = .34 + ring * .115, x0 = Math.cos(u) * rx * rr, y0 = Math.sin(u) * ry * rr;
        var x = cx + x0 * Math.cos(rot) - y0 * Math.sin(rot), y = cy + x0 * Math.sin(rot) + y0 * Math.cos(rot);
        var tail = 4 + (6 - ring) * 1.4;
        ctx.strokeStyle = srRGBA(ring < 2 ? "#fff7ed" : ring < 4 ? "#fb923c" : "#a78bfa", (.18 + b * .5) * (1 - ring * .08));
        ctx.lineWidth = .7 + (6 - ring) * .16;
        ctx.beginPath(); ctx.moveTo(x - Math.sin(u) * tail, y + Math.cos(u) * tail * .32); ctx.lineTo(x, y); ctx.stroke();
      }
    }
    ctx.save();
    ctx.translate(cx, cy); ctx.rotate(rot);
    ctx.strokeStyle = "rgba(255,244,214,0.92)"; ctx.lineWidth = 2.4; ctx.shadowColor = "#f59e0b"; ctx.shadowBlur = 14;
    ctx.beginPath(); ctx.ellipse(0, 0, horizon * 1.16, horizon * .42, 0, 0, Math.PI * 2); ctx.stroke();
    ctx.shadowBlur = 0; ctx.strokeStyle = "rgba(251,146,60,0.44)"; ctx.lineWidth = 5;
    ctx.beginPath(); ctx.ellipse(0, 0, horizon * 1.22, horizon * .5, 0, 0, Math.PI * 2); ctx.stroke();
    ctx.restore();
    var shadow = ctx.createRadialGradient(cx - horizon * .2, cy - horizon * .25, horizon * .1, cx, cy, horizon * 1.06);
    shadow.addColorStop(0, "#000000"); shadow.addColorStop(.82, "#000000"); shadow.addColorStop(1, "#08020d");
    ctx.fillStyle = shadow; ctx.beginPath(); ctx.arc(cx, cy, horizon, 0, Math.PI * 2); ctx.fill();
    ctx.save(); ctx.strokeStyle = "rgba(255,240,190,0.78)"; ctx.lineWidth = 1.4; ctx.shadowColor = "#fbbf24"; ctx.shadowBlur = 8;
    ctx.beginPath(); ctx.ellipse(cx, cy, horizon * 1.72, horizon * .7, rot, Math.PI, Math.PI * 2); ctx.stroke();
    ctx.beginPath(); ctx.ellipse(cx, cy, horizon * 1.72, horizon * .7, rot, 0, Math.PI); ctx.stroke(); ctx.restore();
    for (i = 0; i < 18; i++) {
      var ang = i / 18 * Math.PI * 2, d = horizon * (2 + srRnd(i, 223) * .8);
      var px = cx + Math.cos(ang) * d, py = cy + Math.sin(ang) * d * .55;
      ctx.fillStyle = i % 2 ? "#fde68a" : "#93c5fd"; ctx.globalAlpha = .34 + b * .3;
      ctx.beginPath(); ctx.arc(px, py, 1.2 + srRnd(i, 224) * 1.2, 0, Math.PI * 2); ctx.fill();
    }
    ctx.globalAlpha = 1;
    srPanel(ctx, w * 0.76, h * 0.23, w * 0.17, h * 0.47, "rgba(5,18,31,0.78)", "rgba(251,146,60,0.26)");
    srLabel(ctx, tr, ["bồi tụ", "accretion", "吸积", "降着", "강착", "accrétion"], w * 0.8, h * 0.29, 12, "#fdba74");
    srGauge(ctx, w * 0.785, h * 0.37, w * 0.12, 10, b, "#9a3412", "#fef3c7");
    srLabel(ctx, tr, ["thấu kính", "lensing", "引力透镜", "重力レンズ", "중력렌즈", "lentille gravitationnelle"], w * 0.8, h * 0.53, 11, "#fde68a");
    srGauge(ctx, w * 0.785, h * 0.61, w * 0.12, 10, a, "#475569", "#fbbf24");
    ctx.restore();
  }

function drawEarthScene(ctx, lesson, sim, w, h, time, tr) {
  srSyncRenderState(sim);
  var W = Math.max(1, srNum(w, 1)), H = Math.max(1, srNum(h, 1));
  var p = srProgress(sim), t = srClock(sim, time);
  var a = srVisualParam(sim, lesson, 0, 0.5), b = srVisualParam(sim, lesson, 1, 0.5);
  var kind = lesson && lesson.kind || "";
  ctx.save();
  ctx.globalAlpha = 1;
  ctx.shadowBlur = 0;
  srBack(ctx, W, H, "#020b16", "#0b2638");
  switch (kind) {
    case "layers": srEarthLayers(ctx, W, H, p, t, a, b, tr, sim); break;
    case "convection": srEarthConvection(ctx, W, H, p, t, a, b, tr); break;
    case "convergent": srEarthConvergent(ctx, W, H, p, t, a, b, tr); break;
    case "divergent": srEarthDivergent(ctx, W, H, p, t, a, b, tr); break;
    case "transform": srEarthTransform(ctx, W, H, p, t, a, b, tr); break;
    case "seismic": srEarthSeismic(ctx, W, H, p, t, a, b, tr); break;
    case "volcano": srEarthVolcano(ctx, W, H, p, t, a, b, tr); break;
    case "greenhouse": srEarthGreenhouse(ctx, W, H, p, t, a, b, tr); break;
    case "carbon": srEarthCarbon(ctx, W, H, p, t, a, b, tr); break;
    case "surface-current": srEarthSurfaceCurrent(ctx, W, H, p, t, a, b, tr); break;
    case "thermohaline": srEarthThermohaline(ctx, W, H, p, t, a, b, tr); break;
    case "enso": srEarthENSO(ctx, W, H, p, t, a, b, tr); break;
    case "ozone": srEarthOzone(ctx, W, H, p, t, a, b, tr); break;
    case "water": srEarthWater(ctx, W, H, p, t, a, b, tr); break;
    case "magnetic": srEarthMagnetic(ctx, W, H, p, t, a, b, tr); break;
    default: srEarthLayers(ctx, W, H, p, t, a, b, tr); break;
  }
  ctx.restore();
}

  function srEarthLayers(ctx, w, h, p, t, a, b, tr, sim) {
    ctx.save();
    var state = sim || {};
    var mode = state.earthMode || "structure";
    var cut = clamp(srNum(state.earthCut, .25), .125, .5);
    var depth = clamp(srNum(a, 0), 0, 1) * 6371;
    var gradient = 10 + clamp(srNum(b, .5), 0, 1) * 30;
    var cx = w * .39, cy = h * .5, r = Math.min(w * .265, h * .34);
    var start = -Math.PI / 2, sweep = cut * Math.PI * 2;
    srStars(ctx, w, h, t, 44, .42);
    srHalo(ctx, cx, cy, r * 1.38, "#38bdf8", .13);
    srHalo(ctx, cx, cy, r * 1.13, "#67e8f9", .1);
    var ocean = ctx.createRadialGradient(cx - r * .38, cy - r * .42, r * .05, cx, cy, r);
    ocean.addColorStop(0, "#3b9fc4"); ocean.addColorStop(.48, "#125b83"); ocean.addColorStop(1, "#062c49");
    srDisk(ctx, cx, cy, r, "#75c9e8", ocean, "#38bdf8");
    ctx.save(); ctx.beginPath(); ctx.arc(cx, cy, r * .985, 0, Math.PI * 2); ctx.clip();
    ctx.fillStyle = "rgba(111,132,83,.28)";
    ctx.beginPath();
    ctx.moveTo(cx - r * .82, cy - r * .28); ctx.lineTo(cx - r * .42, cy - r * .7); ctx.lineTo(cx - r * .05, cy - r * .48); ctx.lineTo(cx + r * .25, cy - r * .15); ctx.lineTo(cx + r * .68, cy + r * .04); ctx.lineTo(cx + r * .42, cy + r * .54); ctx.lineTo(cx - r * .12, cy + r * .39); ctx.lineTo(cx - r * .5, cy + r * .08); ctx.closePath(); ctx.fill();
    ctx.fillStyle = "rgba(91,116,72,.24)";
    ctx.beginPath(); ctx.moveTo(cx + r * .36, cy - r * .55); ctx.lineTo(cx + r * .7, cy - r * .4); ctx.lineTo(cx + r * .84, cy - r * .12); ctx.lineTo(cx + r * .62, cy + r * .02); ctx.lineTo(cx + r * .44, cy - r * .18); ctx.closePath(); ctx.fill();
    for (var i = 0; i < 9; i++) {
      var cloudX = cx + Math.sin(t * (.025 + i * .002) + i * 1.9) * r * .68;
      var cloudY = cy + Math.cos(i * 2.3) * r * .56;
      ctx.fillStyle = "rgba(239,249,255,.18)"; ctx.beginPath(); ctx.ellipse(cloudX, cloudY, r * (.09 + i % 3 * .025), r * .022, -.2 + i * .17, 0, Math.PI * 2); ctx.fill();
    }
    ctx.restore();
    ctx.save(); ctx.strokeStyle = "rgba(125,211,252,.48)"; ctx.lineWidth = 1.4; ctx.shadowColor = "#38bdf8"; ctx.shadowBlur = 10; ctx.beginPath(); ctx.arc(cx, cy, r * 1.015, 0, Math.PI * 2); ctx.stroke(); ctx.restore();
    var selected = Number.isInteger(state.earthLayer) ? state.earthLayer : -1;
    var bands = [
      { inner: .95, outer: 1, color: "#98765c", glow: "#5b4030" },
      { inner: .53, outer: .95, color: "#d15a24", glow: "#ef7c32" },
      { inner: .277, outer: .53, color: "#ff4934", glow: "#ff6a45" },
      { inner: 0, outer: .277, color: "#fff0a8", glow: "#fff7d6" }
    ];
    bands.forEach(function(band, index) {
      if (index === 2) {
        for (var shade = 0; shade < 5; shade++) srAnnularSector(ctx, cx, cy, r * band.inner, r * (band.inner + (band.outer - band.inner) * (shade + 1) / 5), start, start + sweep, shade % 2 ? "#d94820" : band.color);
      } else srAnnularSector(ctx, cx, cy, r * band.inner, r * band.outer, start, start + sweep, band.color);
      if (index === selected) {
        ctx.save(); ctx.globalCompositeOperation = "lighter"; srAnnularSector(ctx, cx, cy, r * band.inner, r * band.outer, start, start + sweep, srRGBA("#fff7ed", .26)); ctx.restore();
      }
    });
    srHalo(ctx, cx, cy, r * .31, "#fff1a8", mode === "magnetic" ? .34 : .2);
    ctx.save(); ctx.strokeStyle = "rgba(255,248,220,.34)"; ctx.lineWidth = 1;
    bands.forEach(function(band) { ctx.beginPath(); ctx.arc(cx, cy, r * band.outer, start, start + sweep); ctx.stroke(); });
    ctx.restore();
    if (mode === "structure") {
      ctx.save(); ctx.beginPath(); ctx.arc(cx, cy, r * .92, start, start + sweep); ctx.clip();
      for (i = 0; i < 7; i++) {
        var lane = start + sweep * (i + .5) / 7;
        var phase = t * (.22 + gradient / 120) + i * .7;
        var rad = r * (.69 + Math.cos(phase) * .12);
        var px = cx + Math.cos(lane) * rad, py = cy + Math.sin(lane) * rad;
        var tangent = lane + Math.PI / 2;
        var alpha = .28 + .22 * Math.sin(phase);
        srArrow(ctx, px - Math.cos(tangent) * r * .08, py - Math.sin(tangent) * r * .08, px + Math.cos(tangent) * r * .08, py + Math.sin(tangent) * r * .08, srRGBA(i % 2 ? "#fbbf24" : "#67e8f9", alpha), 1.4, 5);
      }
      ctx.restore();
    }
    if (mode !== "seismic") {
      ctx.save(); ctx.globalCompositeOperation = "lighter";
      for (i = 0; i < 5; i++) {
        ctx.strokeStyle = srRGBA(i % 2 ? "#a78bfa" : "#67e8f9", mode === "magnetic" ? .42 : .1);
        ctx.lineWidth = mode === "magnetic" ? 1.35 : .8;
        ctx.beginPath(); ctx.ellipse(cx, cy, r * (1.25 + i * .24), r * (1.55 + i * .31), -.18, 0, Math.PI * 2); ctx.stroke();
      }
      ctx.restore();
    }
    if (mode === "seismic") {
      var sourceAngle = start + sweep * .32;
      var sx = cx + Math.cos(sourceAngle) * r * .88, sy = cy + Math.sin(sourceAngle) * r * .88;
      ctx.save(); ctx.beginPath(); ctx.arc(cx, cy, r, 0, Math.PI * 2); ctx.clip();
      for (i = 0; i < 4; i++) {
        var phase = srFract(t * .18 + i / 4);
        ctx.strokeStyle = srRGBA("#67e8f9", (1 - phase) * .7); ctx.lineWidth = 2;
        ctx.beginPath(); ctx.arc(sx, sy, r * (.08 + phase * 1.9), 0, Math.PI * 2); ctx.stroke();
      }
      ctx.save(); ctx.beginPath(); ctx.arc(cx, cy, r, 0, Math.PI * 2); ctx.arc(cx, cy, r * .53, 0, Math.PI * 2, true); ctx.clip("evenodd");
      for (i = 0; i < 4; i++) {
        phase = srFract(t * .14 + i / 4);
        ctx.strokeStyle = srRGBA("#fbbf24", (1 - phase) * .72); ctx.lineWidth = 2.2;
        ctx.beginPath(); ctx.arc(sx, sy, r * (.08 + phase * 1.9), 0, Math.PI * 2); ctx.stroke();
      }
      ctx.restore(); ctx.restore();
      ctx.fillStyle = "#ecfeff"; ctx.beginPath(); ctx.arc(sx, sy, 4, 0, Math.PI * 2); ctx.fill();
    }
    var drillAngle = start + sweep * .5;
    var surfaceX = cx + Math.cos(drillAngle) * r, surfaceY = cy + Math.sin(drillAngle) * r;
    var markerDistance = r * (1 - depth / 6371);
    var markerX = cx + Math.cos(drillAngle) * markerDistance, markerY = cy + Math.sin(drillAngle) * markerDistance;
    ctx.save(); ctx.strokeStyle = "rgba(253,230,138,.76)"; ctx.lineWidth = 1.3; ctx.setLineDash([4, 4]); ctx.beginPath(); ctx.moveTo(surfaceX, surfaceY); ctx.lineTo(cx, cy); ctx.stroke(); ctx.setLineDash([]); srHalo(ctx, markerX, markerY, 15, "#fbbf24", .42); ctx.fillStyle = "#fff7d6"; ctx.beginPath(); ctx.arc(markerX, markerY, 4, 0, Math.PI * 2); ctx.fill(); ctx.restore();
    var lx = w * .73, ly = h * .17;
    var labels = mode === "seismic" ? [["Sóng P", "P waves", "P 波", "P 波", "P파", "Ondes P"], ["Sóng S", "S waves", "S 波", "S 波", "S파", "Ondes S"], ["Lõi ngoài lỏng", "Liquid outer core", "液态外核", "液体外核", "액체 외핵", "Noyau externe liquide"]] : mode === "magnetic" ? [["Đường cảm từ", "Field lines", "磁力线", "磁力線", "자기력선", "Lignes de champ"], ["Lõi ngoài", "Outer core", "外核", "外核", "외핵", "Noyau externe"], ["Gió Mặt Trời", "Solar wind", "太阳风", "太陽風", "태양풍", "Vent solaire"]] : [["Vỏ Trái Đất", "Earth’s crust", "地壳", "地殻", "지각", "Croûte terrestre"], ["Manti", "Mantle", "地幔", "マントル", "맨틀", "Manteau"], ["Lõi ngoài", "Outer core", "外核", "外核", "외핵", "Noyau externe"], ["Lõi trong", "Inner core", "内核", "内核", "내핵", "Noyau interne"]];
    var colors = mode === "seismic" ? ["#67e8f9", "#fbbf24", "#fb7185"] : mode === "magnetic" ? ["#a78bfa", "#ff6a45", "#93c5fd"] : ["#b59a82", "#fb923c", "#ff5a45", "#fff0a8"];
    for (i = 0; i < labels.length; i++) {
      ctx.fillStyle = colors[i]; ctx.beginPath(); ctx.arc(lx, ly + i * h * .14, 4.5, 0, Math.PI * 2); ctx.fill();
      srLabel(ctx, tr, labels[i], lx + 14, ly + i * h * .14, Math.max(10, Math.min(13, w * .015)), "#e2e8f0");
    }
    srPanel(ctx, w * .72, h * .73, w * .2, h * .12, "rgba(5,18,31,.76)", "rgba(148,197,220,.2)", 8);
    srLabel(ctx, tr, ["Độ sâu", "Depth", "深度", "深さ", "깊이", "Profondeur"], w * .745, h * .765, 10, "#a5f3fc");
    srValue(ctx, Math.round(depth), w * .82, h * .82, Math.max(15, Math.min(22, w * .026)), "#fde68a", "center", 0);
    srGauge(ctx, w * .16, h * .88, w * .48, 8, clamp(depth / 6371, 0, 1), "#0e7490", "#fbbf24");
    ctx.restore();
  }

function srEarthConvection(ctx, w, h, p, t, a, b, tr) {
  ctx.save();
  var x0 = w * 0.12, y0 = h * 0.17, ww = w * 0.76, hh = h * 0.66;
  srPanel(ctx, x0, y0, ww, hh, "rgba(8,25,39,0.82)", "rgba(148,197,220,0.3)", 12);
  var bg = ctx.createLinearGradient(0, y0, 0, y0 + hh);
  bg.addColorStop(0, "rgba(56,189,248,0.12)"); bg.addColorStop(0.55, "rgba(249,115,22,0.12)"); bg.addColorStop(1, "rgba(239,68,68,0.3)");
  ctx.fillStyle = bg; ctx.fillRect(x0, y0, ww, hh);
  ctx.fillStyle = "#475569"; ctx.fillRect(x0, y0, ww, hh * 0.07);
  ctx.fillStyle = "#64748b"; ctx.fillRect(x0, y0 + hh * 0.07, ww, 4);
  for (var c = 0; c < 6; c++) {
    var left = x0 + ww * (0.04 + c * 0.155), right = left + ww * 0.14, mid = (left + right) / 2;
    var pts = [];
    for (var i = 0; i <= 40; i++) {
      var u = i / 40;
      if (u < 0.5) {
        var v = u * 2; pts.push([mid + Math.sin(v * Math.PI) * ww * 0.045, y0 + hh * 0.9 - v * hh * 0.72]);
      } else {
        v = (u - 0.5) * 2; pts.push([mid - Math.sin(v * Math.PI) * ww * 0.045, y0 + hh * 0.18 + v * hh * 0.72]);
      }
    }
    srCurveArrow(ctx, pts, "rgba(251,146,60,0.48)", 2, 7);
    for (i = 0; i < 6; i++) {
      var f = srFract(i / 6 + t * (0.018 + a * 0.05) * (1.3 - b * 0.5));
      var idx = Math.min(39, Math.floor(f * 40));
      ctx.fillStyle = idx < 20 ? "#fb923c" : "#67e8f9"; ctx.globalAlpha = 0.4 + a * 0.55;
      ctx.beginPath(); ctx.arc(pts[idx][0], pts[idx][1], 2.6, 0, Math.PI * 2); ctx.fill();
    }
  }
  ctx.globalAlpha = 1;
  srArrow(ctx, x0 + ww * 0.5, y0 + hh * 0.94, x0 + ww * 0.5, y0 + hh * 0.78, "#f87171", 2, 7);
  srArrow(ctx, x0 + ww * 0.5, y0 + hh * 0.12, x0 + ww * 0.5, y0 + hh * 0.26, "#38bdf8", 2, 7);
  srPanel(ctx, w * 0.77, h * 0.86, w * 0.16, h * 0.09, "rgba(5,18,31,0.72)", "rgba(148,163,184,0.18)", 6);
  srGauge(ctx, w * 0.785, h * 0.9, w * 0.13, 7, a, "#38bdf8", "#ef4444");
  srGauge(ctx, x0, h * 0.88, w * 0.25, 8, b, "#0ea5e9", "#a78bfa");
  ctx.restore();
}

function srEarthConvergent(ctx, w, h, p, t, a, b, tr) {
  ctx.save();
  var y = h * 0.52, shift = p * w * 0.055 * (0.5 + a);
  ctx.fillStyle = "rgba(14,116,144,0.2)"; ctx.fillRect(w * 0.5, h * 0.2, w * 0.42, y - h * 0.2);
  ctx.save(); ctx.strokeStyle = "rgba(125,211,252,0.3)"; ctx.lineWidth = 1.5;
  for (var i = 0; i < 4; i++) { ctx.beginPath(); ctx.moveTo(w * 0.5, h * (0.25 + i * 0.05)); ctx.bezierCurveTo(w * 0.63, h * (0.23 + i * 0.05), w * 0.75, h * (0.28 + i * 0.05), w * 0.92, h * (0.25 + i * 0.05)); ctx.stroke(); } ctx.restore();
  var left = [[w * 0.08, y], [w * 0.43 - shift, y - h * 0.04], [w * 0.5, y + h * 0.02], [w * 0.45, y + h * 0.14], [w * 0.08, y + h * 0.14]];
  var right = [[w * 0.92, y], [w * 0.57 + shift, y - h * 0.03], [w * 0.5, y + h * 0.02], [w * 0.55, y + h * 0.14], [w * 0.92, y + h * 0.14]];
  srPolygon(ctx, left, "#475569", "#94a3b8", 1.5); srPolygon(ctx, right, "#334155", "#94a3b8", 1.5);
  var sub = [[w * 0.5, y + h * 0.03], [w * 0.61 + shift * 0.4, y + h * 0.13], [w * 0.69, y + h * 0.3], [w * 0.62, y + h * 0.35], [w * 0.55, y + h * 0.16]];
  srPolygon(ctx, sub, "#64748b", "#cbd5e1", 1.2);
  var mh = h * (0.15 + a * 0.12 + p * 0.05);
  srPolygon(ctx, [[w * 0.34, y], [w * 0.49, y - mh], [w * 0.65, y]], "#78716c", "#d6d3d1", 1.2);
  srPolygon(ctx, [[w * 0.465, y - mh * 0.75], [w * 0.49, y - mh], [w * 0.52, y - mh * 0.72]], "#e7e5e4");
  var magma = ctx.createRadialGradient(w * 0.53, y + h * 0.24, 2, w * 0.53, y + h * 0.24, h * 0.18);
  magma.addColorStop(0, "#fef3c7"); magma.addColorStop(0.4, "#f97316"); magma.addColorStop(1, "rgba(239,68,68,0)");
  ctx.fillStyle = magma; ctx.beginPath(); ctx.arc(w * 0.53, y + h * 0.24, h * 0.18, 0, Math.PI * 2); ctx.fill();
  srArrow(ctx, w * 0.2, y - h * 0.1, w * 0.43, y - h * 0.1, "#fbbf24", 2.5, 8);
  srArrow(ctx, w * 0.82, y - h * 0.1, w * 0.59, y - h * 0.1, "#fbbf24", 2.5, 8);
  srArrow(ctx, w * 0.52, y + h * 0.22, w * 0.6, y + h * 0.33, "#fb923c", 1.8, 7);
  for (i = 0; i < 18; i++) {
    var u = srFract(srRnd(i, 231) + t * 0.04), xx = w * (0.2 + u * 0.6), yy = y + h * (0.1 + srRnd(i, 232) * 0.28);
    ctx.fillStyle = i % 2 ? "#fbbf24" : "#fb7185"; ctx.globalAlpha = (1 - u) * b * 0.6; ctx.beginPath(); ctx.arc(xx, yy, 2, 0, Math.PI * 2); ctx.fill();
  }
  ctx.globalAlpha = 1;
  srLabel(ctx, tr, ["hút chìm", "subduction", "俯冲", "沈み込み", "섭입", "subduction"], w * 0.68, h * 0.77, 13, "#fdba74", "center");
  srLabel(ctx, tr, ["va chạm", "collision", "碰撞", "衝突", "충돌", "collision"], w * 0.49, h * 0.82, 13, "#fde68a", "center");
  srGauge(ctx, w * 0.12, h * 0.88, w * 0.28, 8, a, "#475569", "#fbbf24");
  ctx.restore();
}

function srEarthDivergent(ctx, w, h, p, t, a, b, tr) {
  ctx.save();
  var y = h * 0.55, gap = w * (0.035 + p * 0.09), cx = w * 0.5;
  ctx.fillStyle = "rgba(14,116,144,0.16)"; ctx.fillRect(w * 0.08, h * 0.2, w * 0.84, y - h * 0.2);
  var left = [[w * 0.08, y], [cx - gap, y - h * 0.02], [cx - gap * 0.65, y + h * 0.08], [cx - gap, y + h * 0.16], [w * 0.08, y + h * 0.16]];
  var right = [[w * 0.92, y], [cx + gap, y - h * 0.02], [cx + gap * 0.65, y + h * 0.08], [cx + gap, y + h * 0.16], [w * 0.92, y + h * 0.16]];
  srPolygon(ctx, left, "#475569", "#94a3b8", 1.5); srPolygon(ctx, right, "#334155", "#94a3b8", 1.5);
  var magma = ctx.createLinearGradient(cx, y + h * 0.3, cx, y - h * 0.16);
  magma.addColorStop(0, "#ef4444"); magma.addColorStop(0.5, "#f97316"); magma.addColorStop(1, "#fef3c7");
  srPolygon(ctx, [[cx - gap * 0.35, y + h * 0.28], [cx + gap * 0.35, y + h * 0.28], [cx + gap * 0.6, y - h * 0.03], [cx - gap * 0.6, y - h * 0.03]], magma, "#fb923c", 1);
  srHalo(ctx, cx, y, h * 0.18, "#f97316", 0.2 + b * 0.2);
  srArrow(ctx, cx - w * 0.06, y - h * 0.1, cx - gap - w * 0.12, y - h * 0.1, "#fbbf24", 2.5, 8);
  srArrow(ctx, cx + w * 0.06, y - h * 0.1, cx + gap + w * 0.12, y - h * 0.1, "#fbbf24", 2.5, 8);
  srArrow(ctx, cx, y + h * 0.24, cx, y - h * 0.12, "#fb923c", 3, 9);
  for (var i = 0; i < 34; i++) {
    var u = srFract(srRnd(i, 241) + t * (0.04 + b * 0.08)), side = i % 2 ? 1 : -1;
    var xx = cx + side * gap * (0.1 + u * 1.7), yy = y - h * (0.02 + u * 0.1) + Math.sin(i) * 4;
    ctx.fillStyle = u > 0.6 ? "#fbbf24" : "#fb923c"; ctx.globalAlpha = 1 - u;
    ctx.beginPath(); ctx.arc(xx, yy, 2.2, 0, Math.PI * 2); ctx.fill();
  }
  ctx.globalAlpha = 1;
  srLabel(ctx, tr, ["vỏ mới", "new crust", "新地壳", "新しい地殻", "새 지각", "nouvelle croûte"], cx, h * 0.79, 14, "#fde68a", "center");
  srLabel(ctx, tr, ["tách giãn", "rift", "裂谷", "リフト", "열곡", "rift"], cx, h * 0.87, 12, "#fdba74", "center");
  srGauge(ctx, w * 0.12, h * 0.87, w * 0.25, 8, a, "#475569", "#fbbf24");
  srGauge(ctx, w * 0.67, h * 0.87, w * 0.21, 8, b, "#ef4444", "#fef3c7");
  ctx.restore();
}

function srEarthTransform(ctx, w, h, p, t, a, b, tr) {
  ctx.save();
  var cx = w * 0.5, cy = h * 0.5, slip = Math.sin(t * 0.85) * w * 0.045 * (0.4 + a);
  ctx.fillStyle = "#1e3a4c"; ctx.fillRect(w * 0.12, h * 0.19, w * 0.76, h * 0.62);
  ctx.save(); ctx.translate(cx, cy); ctx.rotate(-0.18);
  ctx.fillStyle = "#475569"; ctx.fillRect(-w * 0.34 + slip, -h * 0.29, w * 0.68, h * 0.28);
  ctx.fillStyle = "#334155"; ctx.fillRect(-w * 0.34 - slip, h * 0.01, w * 0.68, h * 0.28);
  ctx.strokeStyle = "#fbbf24"; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(-w * 0.36, 0); ctx.lineTo(w * 0.36, 0); ctx.stroke();
  for (var i = 0; i < 7; i++) {
    var x = -w * 0.3 + i * w * 0.1;
    ctx.fillStyle = i % 2 ? "rgba(251,191,36,0.35)" : "rgba(248,113,113,0.3)"; ctx.beginPath(); ctx.arc(x, 0, 5 + b * 4, 0, Math.PI * 2); ctx.fill();
  }
  ctx.restore();
  srArrow(ctx, w * 0.25, h * 0.28, w * 0.43, h * 0.28, "#fbbf24", 2.5, 8);
  srArrow(ctx, w * 0.75, h * 0.72, w * 0.57, h * 0.72, "#fbbf24", 2.5, 8);
  for (i = 0; i < 4; i++) {
    var rr = h * (0.06 + i * 0.055) * (0.5 + b);
    ctx.save(); ctx.globalAlpha = 0.45 - i * 0.08; ctx.strokeStyle = "#fb7185"; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(cx, cy, rr, Math.PI * 1.05, Math.PI * 1.95); ctx.stroke(); ctx.restore();
  }
  for (i = 0; i < 22; i++) {
    var u = srFract(srRnd(i, 251) + t * (0.04 + a * 0.06));
    ctx.fillStyle = "#fde68a"; ctx.globalAlpha = (1 - u) * b;
    ctx.beginPath(); ctx.arc(cx + (srRnd(i, 252) - 0.5) * w * 0.35, cy + Math.sin(i * 2.4) * h * 0.08, 1.8, 0, Math.PI * 2); ctx.fill();
  }
  ctx.globalAlpha = 1;
  srLabel(ctx, tr, ["đứt gãy", "fault", "断层", "断層", "단층", "faille"], w * 0.5, h * 0.84, 14, "#fde68a", "center");
  srGauge(ctx, w * 0.14, h * 0.87, w * 0.25, 8, a, "#475569", "#fbbf24");
  srGauge(ctx, w * 0.65, h * 0.87, w * 0.21, 8, b, "#7f1d1d", "#fb7185");
  ctx.restore();
}

function srEarthSeismic(ctx, w, h, p, t, a, b, tr) {
  ctx.save();
  var ground = h * 0.36, fx = w * 0.27, fy = ground + h * (0.08 + a * 0.42), maxD = w * 0.65;
  var bg = ctx.createLinearGradient(0, ground, 0, h);
  bg.addColorStop(0, "rgba(120,113,108,0.35)"); bg.addColorStop(1, "rgba(239,68,68,0.12)");
  ctx.fillStyle = bg; ctx.fillRect(0, ground, w, h - ground);
  ctx.fillStyle = "#475569"; ctx.fillRect(0, ground - 8, w, 9);
  for (var i = 0; i < 4; i++) { ctx.strokeStyle = "rgba(203,213,225,0.12)"; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(0, ground + h * (0.12 + i * 0.13)); ctx.lineTo(w, ground + h * (0.12 + i * 0.13)); ctx.stroke(); }
  srHalo(ctx, fx, fy, 28, "#fb7185", 0.35); ctx.fillStyle = "#fb7185"; ctx.beginPath(); ctx.arc(fx, fy, 5, 0, Math.PI * 2); ctx.fill();
  var travel = srFract(t * (0.16 + a * 0.08)), rp = travel * maxD, rs = travel * maxD * 0.62;
  ctx.save(); ctx.strokeStyle = "rgba(251,191,36,0.65)"; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(fx, fy, rp, 0, Math.PI * 2); ctx.stroke(); ctx.restore();
  ctx.save(); ctx.strokeStyle = "rgba(251,113,133,0.45)"; ctx.lineWidth = 1.7; ctx.setLineDash([4, 5]); ctx.beginPath(); ctx.arc(fx, fy, rs, 0, Math.PI * 2); ctx.stroke(); ctx.restore();
  ctx.save(); ctx.strokeStyle = "rgba(167,139,250,0.8)"; ctx.lineWidth = 2.5; ctx.beginPath();
  for (i = 0; i <= 80; i++) {
    var x = fx + i / 80 * rp * 1.3, y = ground - 3 + Math.sin(i * 0.45 - t * 7) * 5 * b * Math.sin(i / 80 * Math.PI);
    if (!i) ctx.moveTo(x, y); else ctx.lineTo(x, y);
  }
  ctx.stroke(); ctx.restore();
  var stations = [w * 0.48, w * 0.66, w * 0.84];
  for (i = 0; i < 3; i++) {
    var sx = stations[i], distSt = Math.hypot(sx - fx, ground - fy);
    var pHit = rp >= distSt, sHit = rs >= distSt;
    srPolygon(ctx, [[sx - 7, ground], [sx, ground - 16], [sx + 7, ground]], sHit ? "#fda4af" : pHit ? "#fde68a" : "#e2e8f0", "#94a3b8", 1);
    ctx.fillStyle = sHit ? "#fb7185" : pHit ? "#fbbf24" : "#22d3ee"; ctx.fillRect(sx - 3, ground - 4, 6, 4);
  }
  // Seismogram triggered accurately at Station 1 arrival phases (P -> S -> Surface)
  var dRef = Math.hypot(stations[0] - fx, ground - fy);
  var arrU = [
    srClamp(dRef / maxD, 0.12, 0.52),
    srClamp((dRef / maxD) / 0.62, 0.22, 0.72),
    srClamp((dRef / maxD) / 0.46, 0.34, 0.86)
  ];
  var freqs = [24, 16, 10];
  var widths = [12, 10, 8];
  var traceY = h * 0.74;
  for (i = 0; i < 3; i++) {
    var yy = traceY + i * h * 0.065;
    ctx.strokeStyle = ["#fbbf24", "#fb7185", "#a78bfa"][i]; ctx.lineWidth = 1.5; ctx.beginPath();
    for (var j = 0; j <= 90; j++) {
      var u = j / 90;
      var gate = u <= travel ? 1 : 0;
      var post = Math.max(0, u - arrU[i]);
      var packet = u >= arrU[i] ? Math.exp(-post * widths[i]) * Math.min(1, post * 22) : 0;
      var amp = gate * packet * h * (0.02 + i * 0.005) * (0.35 + b * 0.85);
      var y = yy + Math.sin(post * freqs[i] * Math.PI - t * 3) * amp;
      if (!j) ctx.moveTo(w * 0.12 + u * w * 0.76, y); else ctx.lineTo(w * 0.12 + u * w * 0.76, y);
    }
    ctx.stroke();
  }
  var curX = w * 0.12 + travel * w * 0.76;
  ctx.save(); ctx.strokeStyle = "rgba(103,232,249,0.35)"; ctx.setLineDash([2, 3]);
  ctx.beginPath(); ctx.moveTo(curX, traceY - 12); ctx.lineTo(curX, traceY + h * 0.16); ctx.stroke(); ctx.restore();
  srLabel(ctx, tr, ["P", "P", "P", "P", "P", "P"], w * 0.09, h * 0.7, 13, "#fbbf24");
  srLabel(ctx, tr, ["S", "S", "S", "S", "S", "S"], w * 0.09, h * 0.765, 13, "#fb7185");
  srLabel(ctx, tr, ["sóng mặt", "surface", "面波", "表面波", "표면파", "surface"], w * 0.09, h * 0.83, 12, "#a78bfa");
  srValue(ctx, 2 + a * 650, w * 0.18, h * 0.9, 16, "#fda4af", "center", 0);
  ctx.restore();
}

function srEarthVolcano(ctx, w, h, p, t, a, b, tr) {
  ctx.save();
  var cx = w * 0.43, base = h * 0.76, peak = h * (0.3 - a * 0.035), half = w * 0.3;
  var visc = a, explosive = visc * b;
  srHalo(ctx, cx, base + h * 0.07, half * 0.7, "#f97316", 0.12 + explosive * 0.16);
  var cone = ctx.createLinearGradient(cx - half, peak, cx + half, base);
  cone.addColorStop(0, "#78716c"); cone.addColorStop(0.5, "#44403c"); cone.addColorStop(1, "#292524");
  srPolygon(ctx, [[cx - half, base], [cx - half * 0.12, peak], [cx + half * 0.12, peak], [cx + half, base]], cone, "#a8a29e", 1.5);
  srPolygon(ctx, [[cx, peak + 8], [cx + half * 0.12, peak], [cx + half, base], [cx, base]], "rgba(15,23,42,0.28)");
  var chamberR = w * (0.05 + b * 0.035);
  srHalo(ctx, cx, base - h * 0.04, chamberR * 2.5, "#f97316", 0.3);
  srDisk(ctx, cx, base - h * 0.04, chamberR, "#fef3c7", "#f97316", "#ef4444");
  ctx.save(); ctx.strokeStyle = "#fb923c"; ctx.lineWidth = 7 + b * 4; ctx.lineCap = "round";
  ctx.beginPath(); ctx.moveTo(cx, base - h * 0.04); ctx.bezierCurveTo(cx - 8, base - h * 0.15, cx + 8, peak + h * 0.1, cx, peak); ctx.stroke(); ctx.restore();
  var erupt = srClamp((p - 0.15) / 0.85, 0, 1);
  if (erupt > 0) {
    var count = 26 + Math.round(explosive * 42);
    for (var i = 0; i < count; i++) {
      var u = srFract(srRnd(i, 261) + t * (0.06 + b * 0.08)), ang = srRnd(i, 262) * Math.PI * 2;
      var d = u * h * (0.12 + explosive * 0.36), x = cx + Math.cos(ang) * d * (0.5 + visc * 0.4), y = peak - Math.sin(u * Math.PI) * h * (0.14 + b * 0.18) - u * h * 0.04;
      ctx.fillStyle = i % 3 ? "#78716c" : "#f97316"; ctx.globalAlpha = (1 - u) * (0.3 + b * 0.6);
      ctx.beginPath(); ctx.arc(x, y, 1.5 + srRnd(i, 263) * (2 + explosive * 3), 0, Math.PI * 2); ctx.fill();
    }
    ctx.globalAlpha = 1;
    var flowW = half * (0.08 + (1 - visc) * 0.12 + erupt * 0.05);
    ctx.save(); ctx.strokeStyle = "#f97316"; ctx.lineWidth = flowW; ctx.lineCap = "round";
    ctx.beginPath(); ctx.moveTo(cx, peak); ctx.bezierCurveTo(cx + half * 0.08, peak + h * 0.16, cx + half * (0.3 + (1 - visc) * 0.3), base - h * 0.06, cx + half * (0.55 + (1 - visc) * 0.35), base); ctx.stroke();
    ctx.strokeStyle = "#fbbf24"; ctx.lineWidth = Math.max(2, flowW * 0.25); ctx.stroke(); ctx.restore();
  }
  srPanel(ctx, w * 0.74, h * 0.22, w * 0.18, h * 0.5, "rgba(5,18,31,0.76)", "rgba(251,146,60,0.22)");
  srLabel(ctx, tr, ["độ nhớt", "viscosity", "黏度", "粘度", "점도", "viscosité"], w * 0.78, h * 0.28, 12, "#fdba74");
  srGauge(ctx, w * 0.765, h * 0.35, w * 0.13, 10, visc, "#fbbf24", "#7c2d12");
  srLabel(ctx, tr, ["lượng khí", "gas", "气体", "ガス", "가스", "gaz"], w * 0.78, h * 0.5, 13, "#cbd5e1");
  srGauge(ctx, w * 0.765, h * 0.56, w * 0.13, 10, b, "#475569", "#fef3c7");
  srValue(ctx, explosive, w * 0.83, h * 0.68, 21, visc > 0.55 ? "#fb7185" : "#fbbf24", "center");
  ctx.restore();
}

function srEarthGreenhouse(ctx, w, h, p, t, a, b, tr) {
  ctx.save();
  srStars(ctx, w, h, t, 34, 0.35);
  var sx = w * 0.14, sy = h * 0.2, ex = w * 0.5, ey = h * 0.74, er = Math.min(w, h) * 0.15;
  srHalo(ctx, sx, sy, 55, "#fbbf24", 0.24); srDisk(ctx, sx, sy, 21, "#fff7ed", "#fbbf24", "#f59e0b");
  for (var i = 0; i < 12; i++) {
    var u = srFract(i / 12 + t * 0.045), x = sx + 35 + u * (ex - sx - er - 45), y = sy + u * (ey - sy - er * 0.2);
    srArrow(ctx, x - 12, y - 7, x, y, "rgba(251,191,36,0.55)", 1.6, 5);
  }
  for (i = 0; i < 5; i++) {
    var ang = Math.PI * (1.08 + i * 0.08);
    srArrow(ctx, ex + Math.cos(ang) * er * 1.05, ey + Math.sin(ang) * er * 1.05, ex + Math.cos(ang) * er * 1.65, ey + Math.sin(ang) * er * 1.65, "rgba(251,191,36,0.5)", 1.5, 5);
  }
  srHalo(ctx, ex, ey, er * 1.6, "#38bdf8", 0.15); srDisk(ctx, ex, ey, er, "#7dd3fc", "#0369a1", "#0c4a6e");
  ctx.fillStyle = "#34d399"; ctx.beginPath(); ctx.ellipse(ex - er * 0.15, ey - er * 0.12, er * 0.5, er * 0.27, -0.3, 0, Math.PI * 2); ctx.fill();
  for (i = 0; i < 4; i++) srEllipse(ctx, ex, ey, er * (1.08 + i * 0.16), er * (1.08 + i * 0.16), 0, "rgba(56,189,248," + (0.22 - i * 0.04) + ")", 1);
  var ghg = 8 + Math.round(a * 22);
  for (i = 0; i < ghg; i++) {
    var ang = srRnd(i, 271) * Math.PI * 2, rr = er * (1.12 + srRnd(i, 272) * 0.38);
    var x = ex + Math.cos(ang) * rr, y = ey + Math.sin(ang) * rr;
    ctx.fillStyle = i % 2 ? "#a78bfa" : "#f472b6"; ctx.globalAlpha = 0.55 + b * 0.25;
    ctx.beginPath(); ctx.arc(x, y, 3, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = "#e0f2fe"; ctx.beginPath(); ctx.arc(x - 5, y + 3, 2, 0, Math.PI * 2); ctx.fill(); ctx.beginPath(); ctx.arc(x + 5, y + 3, 2, 0, Math.PI * 2); ctx.fill();
  }
  ctx.globalAlpha = 1;
  for (i = 0; i < 15; i++) {
    var u = srFract(srRnd(i, 273) + t * 0.055), side = i % 2 ? 1 : -1;
    var x = ex + side * er * (0.6 + u * 0.8), y = ey - er * 0.75 - u * h * 0.28;
    var trapped = srRnd(i, 274) < a;
    ctx.save(); ctx.globalAlpha = trapped ? 0.45 + a * 0.45 : 0.25;
    srArrow(ctx, x, y + 10, x + side * 5, trapped ? y + h * 0.08 : y - 12, "#fb7185", 1.5, 5); ctx.restore();
  }
  srPanel(ctx, w * 0.74, h * 0.23, w * 0.18, h * 0.48, "rgba(5,18,31,0.76)", "rgba(251,113,133,0.22)");
  srLabel(ctx, tr, ["thu vào", "in", "入", "入射", "입사", "entrée"], w * 0.79, h * 0.29, 12, "#fde68a");
  srGauge(ctx, w * 0.765, h * 0.35, w * 0.13, 9, b, "#f59e0b", "#fef3c7");
  srLabel(ctx, tr, ["phát ra", "out", "出", "放射", "방출", "sortie"], w * 0.79, h * 0.5, 12, "#fda4af");
  srGauge(ctx, w * 0.765, h * 0.56, w * 0.13, 9, 1 - a * 0.65, "#7f1d1d", "#fb7185");
  srValue(ctx, 15 + a * 24 + b * 4, w * 0.83, h * 0.68, 20, "#fda4af", "center", 1);
  ctx.restore();
}

function srEarthCarbon(ctx, w, h, p, t, a, b, tr) {
  ctx.save();
  var pts = [[w * 0.5, h * 0.2], [w * 0.78, h * 0.4], [w * 0.64, h * 0.74], [w * 0.32, h * 0.74], [w * 0.18, h * 0.4]];
  var cols = ["#38bdf8", "#34d399", "#a16207", "#64748b", "#0e7490"];
  var labels = [
    ["khí quyển", "atmosphere", "大气", "大気", "대기", "atmosphère"],
    ["sinh quyển", "biosphere", "生物圈", "生物圏", "생물권", "biosphère"],
    ["đất", "soil", "土壤", "土壌", "토양", "sol"],
    ["hóa thạch", "fossil", "化石", "化石", "화석", "fossiles"],
    ["đại dương", "ocean", "海洋", "海洋", "해양", "océan"]
  ];
  for (var i = 0; i < 5; i++) {
    var next = (i + 1) % 5, midx = (pts[i][0] + pts[next][0]) / 2, midy = (pts[i][1] + pts[next][1]) / 2;
    var bend = (midx - w * 0.5) * 0.16, yy = midy + (i % 2 ? 18 : -18) + bend;
    var curve = [pts[i], [midx, yy], pts[next]];
    srCurveArrow(ctx, curve, i === 2 && a > 0.3 ? "rgba(239,68,68,0.75)" : "rgba(148,203,222,0.38)", 2, 7);
    srHalo(ctx, pts[i][0], pts[i][1], 42, cols[i], 0.13);
    srDisk(ctx, pts[i][0], pts[i][1], 23, "#f8fafc", cols[i], cols[i]);
    srLabel(ctx, tr, labels[i], pts[i][0], pts[i][1] + 43, 11, "#cbd5e1", "center");
  }
  for (i = 0; i < 38; i++) {
    var seg = i % 5, next = (seg + 1) % 5, u = srFract(srRnd(i, 281) + t * (0.025 + b * 0.04));
    var mx = (pts[seg][0] + pts[next][0]) / 2, my = (pts[seg][1] + pts[next][1]) / 2 + (seg % 2 ? 18 : -18) + (mx - w * 0.5) * 0.16;
    var om = 1 - u, x = om * om * pts[seg][0] + 2 * om * u * mx + u * u * pts[next][0], y = om * om * pts[seg][1] + 2 * om * u * my + u * u * pts[next][1];
    ctx.fillStyle = seg === 2 && a > 0.25 ? "#fb7185" : cols[seg]; ctx.globalAlpha = 0.55;
    ctx.beginPath(); ctx.arc(x, y, 2.6, 0, Math.PI * 2); ctx.fill();
  }
  ctx.globalAlpha = 1;
  srNucleus(ctx, w * 0.5, h * 0.2, 13, t * 0.1, 4, 0.25);
  srPanel(ctx, w * 0.73, h * 0.79, w * 0.2, h * 0.13, "rgba(5,18,31,0.76)", "rgba(56,189,248,0.22)", 7);
  srLabel(ctx, tr, ["CO₂", "CO₂", "CO₂", "CO₂", "CO₂", "CO₂"], w * 0.77, h * 0.83, 13, "#a5f3fc");
  srValue(ctx, 420 + a * 260 - b * 45, w * 0.88, h * 0.86, 19, "#67e8f9", "center", 0);
  srGauge(ctx, w * 0.12, h * 0.88, w * 0.25, 8, a, "#475569", "#ef4444");
  ctx.restore();
}

function srEarthSurfaceCurrent(ctx, w, h, p, t, a, b, tr) {
  ctx.save();
  var x0 = w * 0.12, y0 = h * 0.18, ww = w * 0.76, hh = h * 0.64;
  srPanel(ctx, x0, y0, ww, hh, "rgba(6,47,70,0.75)", "rgba(56,189,248,0.3)", 18);
  ctx.save(); ctx.beginPath(); srRoundRect(ctx, x0, y0, ww, hh, 18); ctx.clip();
  ctx.fillStyle = "rgba(52,211,153,0.45)";
  ctx.beginPath(); ctx.moveTo(x0 + ww * 0.08, y0 + hh * 0.08); ctx.lineTo(x0 + ww * 0.3, y0 + hh * 0.02); ctx.lineTo(x0 + ww * 0.34, y0 + hh * 0.2); ctx.lineTo(x0 + ww * 0.25, y0 + hh * 0.3); ctx.lineTo(x0 + ww * 0.29, y0 + hh * 0.48); ctx.lineTo(x0 + ww * 0.19, y0 + hh * 0.58); ctx.lineTo(x0 + ww * 0.15, y0 + hh * 0.85); ctx.lineTo(x0 + ww * 0.07, y0 + hh * 0.94); ctx.closePath(); ctx.fill();
  ctx.beginPath(); ctx.moveTo(x0 + ww * 0.67, y0 + hh * 0.05); ctx.lineTo(x0 + ww * 0.92, y0 + hh * 0.12); ctx.lineTo(x0 + ww * 0.86, y0 + hh * 0.32); ctx.lineTo(x0 + ww * 0.93, y0 + hh * 0.55); ctx.lineTo(x0 + ww * 0.78, y0 + hh * 0.7); ctx.lineTo(x0 + ww * 0.73, y0 + hh * 0.93); ctx.lineTo(x0 + ww * 0.62, y0 + hh * 0.82); ctx.lineTo(x0 + ww * 0.6, y0 + hh * 0.45); ctx.closePath(); ctx.fill();
  ctx.restore();
  for (var gyre = 0; gyre < 5; gyre++) {
    var col = gyre % 2, row = Math.floor(gyre / 2), gx = x0 + ww * (0.39 + col * 0.26), gyy = y0 + hh * (0.28 + row * 0.42), sign = (col + row) % 2 ? -1 : 1;
    ctx.save(); ctx.strokeStyle = gyre % 2 ? "rgba(103,232,249,0.5)" : "rgba(96,165,250,0.45)"; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.ellipse(gx, gyy, ww * 0.1, hh * 0.14, sign * 0.2, 0, Math.PI * 2); ctx.stroke(); ctx.restore();
    for (var i = 0; i < 9; i++) {
      var u = srFract(i / 9 + t * (0.025 + a * 0.07) * sign), ang = u * Math.PI * 2 * sign;
      var x = gx + Math.cos(ang) * ww * 0.1, y = gyy + Math.sin(ang) * hh * 0.14;
      ctx.fillStyle = "#a5f3fc"; ctx.globalAlpha = 0.35 + a * 0.55; ctx.beginPath(); ctx.arc(x, y, 2, 0, Math.PI * 2); ctx.fill();
    }
  }
  ctx.globalAlpha = 1;
  for (i = 0; i < 6; i++) {
    var y = y0 + hh * (0.12 + i * 0.14);
    srArrow(ctx, x0 + ww * (0.2 + (i % 2) * 0.45), y, x0 + ww * (0.34 + (i % 2) * 0.45), y, "rgba(254,240,138,0.4)", 1.4, 5);
  }
  srPanel(ctx, w * 0.74, h * 0.86, w * 0.18, h * 0.09, "rgba(5,18,31,0.72)", "rgba(56,189,248,0.2)", 6);
  srGauge(ctx, w * 0.76, h * 0.9, w * 0.14, 7, a, "#0e7490", "#67e8f9");
  srGauge(ctx, w * 0.12, h * 0.88, w * 0.25, 7, b, "#334155", "#a78bfa");
  ctx.restore();
}

function srEarthThermohaline(ctx, w, h, p, t, a, b, tr) {
  ctx.save();
  var x0 = w * 0.12, y0 = h * 0.18, ww = w * 0.76, hh = h * 0.64;
  srPanel(ctx, x0, y0, ww, hh, "rgba(5,35,54,0.82)", "rgba(56,189,248,0.28)", 18);
  var ocean = ctx.createLinearGradient(0, y0, 0, y0 + hh);
  ocean.addColorStop(0, "rgba(239,68,68,0.15)"); ocean.addColorStop(0.45, "rgba(14,165,233,0.13)"); ocean.addColorStop(1, "rgba(30,64,175,0.32)");
  ctx.fillStyle = ocean; ctx.fillRect(x0, y0, ww, hh);
  var path = [[x0 + ww * 0.18, y0 + hh * 0.22], [x0 + ww * 0.48, y0 + hh * 0.18], [x0 + ww * 0.8, y0 + hh * 0.25], [x0 + ww * 0.84, y0 + hh * 0.55], [x0 + ww * 0.58, y0 + hh * 0.82], [x0 + ww * 0.25, y0 + hh * 0.75], [x0 + ww * 0.16, y0 + hh * 0.48], [x0 + ww * 0.18, y0 + hh * 0.22]];
  srCurveArrow(ctx, path, "rgba(103,232,249,0.55)", 3, 9);
  for (var i = 0; i < 46; i++) {
    var u = srFract(srRnd(i, 291) + t * (0.025 + a * 0.05)), seg = Math.floor(u * (path.length - 1)), f = u * (path.length - 1) - seg;
    var x = path[seg][0] + (path[seg + 1][0] - path[seg][0]) * f, y = path[seg][1] + (path[seg + 1][1] - path[seg][1]) * f;
    ctx.fillStyle = seg < 3 ? "#fb923c" : "#60a5fa"; ctx.globalAlpha = 0.4 + b * 0.45;
    ctx.beginPath(); ctx.arc(x, y, 2.4, 0, Math.PI * 2); ctx.fill();
  }
  ctx.globalAlpha = 1;
  for (i = 0; i < 9; i++) {
    var xx = x0 + ww * (0.78 + srRnd(i, 292) * 0.05), yy = y0 + hh * (0.25 + srRnd(i, 293) * 0.35);
    srArrow(ctx, xx, yy, xx - ww * 0.035, yy + hh * 0.25, "#93c5fd", 1.5, 6);
  }
  srPanel(ctx, w * 0.73, h * 0.85, w * 0.2, h * 0.1, "rgba(5,18,31,0.74)", "rgba(56,189,248,0.2)", 6);
  srLabel(ctx, tr, ["ΔT", "ΔT", "ΔT", "ΔT", "ΔT", "ΔT"], w * 0.76, h * 0.89, 11, "#fdba74");
  srGauge(ctx, w * 0.79, h * 0.9, w * 0.12, 7, a, "#38bdf8", "#ef4444");
  srLabel(ctx, tr, ["S", "S", "S", "S", "S", "S"], w * 0.76, h * 0.94, 11, "#93c5fd");
  srGauge(ctx, w * 0.79, h * 0.95, w * 0.12, 5, b, "#0e7490", "#e0f2fe");
  ctx.restore();
}

function srEarthENSO(ctx, w, h, p, t, a, b, tr) {
  ctx.save();
  var x0 = w * 0.12, y0 = h * 0.2, ww = w * 0.76, hh = h * 0.6, index = a * 2 - 1;
  srPanel(ctx, x0, y0, ww, hh, "rgba(5,35,54,0.82)", "rgba(56,189,248,0.28)", 16);
  var warm = ctx.createLinearGradient(x0, 0, x0 + ww, 0);
  warm.addColorStop(0, srRGBA("#ef4444", 0.08 + Math.max(0, index) * 0.35));
  warm.addColorStop(0.65, srRGBA("#f97316", 0.05 + Math.max(0, index) * 0.25));
  warm.addColorStop(1, srRGBA("#38bdf8", 0.1 + Math.max(0, -index) * 0.35));
  ctx.fillStyle = warm; ctx.fillRect(x0, y0, ww, hh);
  ctx.save(); ctx.strokeStyle = "rgba(254,240,138,0.5)"; ctx.setLineDash([5, 5]); ctx.beginPath(); ctx.moveTo(x0, y0 + hh * 0.52); ctx.lineTo(x0 + ww, y0 + hh * 0.52); ctx.stroke(); ctx.restore();
  for (var i = 0; i < 7; i++) {
    var y = y0 + hh * (0.2 + i * 0.09), dir = index > 0 ? -1 : 1;
    var start = dir > 0 ? x0 + ww * 0.15 : x0 + ww * 0.82, end = dir > 0 ? x0 + ww * 0.55 : x0 + ww * 0.42;
    srArrow(ctx, start, y, end, y, "rgba(254,240,138," + (0.25 + b * 0.45) + ")", 1.4, 6);
  }
  ctx.save(); ctx.strokeStyle = index > 0 ? "#fb923c" : "#67e8f9"; ctx.lineWidth = 3; ctx.beginPath();
  for (i = 0; i <= 50; i++) {
    var u = i / 50, x = x0 + u * ww, yy = y0 + hh * (0.58 + index * 0.14 * u + Math.sin(u * Math.PI) * 0.05);
    if (!i) ctx.moveTo(x, yy); else ctx.lineTo(x, yy);
  }
  ctx.stroke(); ctx.restore();
  for (i = 0; i < 44; i++) {
    var u = srFract(srRnd(i, 301) + t * (0.025 + b * 0.07)), direction = index > 0 ? -1 : 1;
    var x = x0 + ww * (direction > 0 ? 0.1 + u * 0.75 : 0.85 - u * 0.75), y = y0 + hh * (0.24 + srRnd(i, 302) * 0.42);
    ctx.fillStyle = x < x0 + ww * 0.55 ? "#fb923c" : "#67e8f9"; ctx.globalAlpha = 0.3 + b * 0.55;
    ctx.beginPath(); ctx.arc(x, y, 2, 0, Math.PI * 2); ctx.fill();
  }
  ctx.globalAlpha = 1;
  srPanel(ctx, w * 0.72, h * 0.84, w * 0.2, h * 0.11, "rgba(5,18,31,0.76)", "rgba(56,189,248,0.22)", 7);
  var phase = index > 0.2 ? ["El Niño", "El Niño", "厄尔尼诺", "エルニーニョ", "엘니뇨", "El Niño"] : index < -0.2 ? ["La Niña", "La Niña", "拉尼娜", "ラニーニャ", "라니냐", "La Niña"] : ["trung tính", "neutral", "中性", "中立", "중립", "neutre"];
  srLabel(ctx, tr, phase, w * 0.82, h * 0.88, 13, index > 0.2 ? "#fb923c" : index < -0.2 ? "#67e8f9" : "#cbd5e1", "center");
  srGauge(ctx, w * 0.75, h * 0.93, w * 0.14, 6, a, "#38bdf8", "#ef4444");
  ctx.restore();
}

function srEarthOzone(ctx, w, h, p, t, a, b, tr) {
  ctx.save();
  srStars(ctx, w, h, t, 30, 0.3);
  var cx = w * 0.43, cy = h * 0.73, r = Math.min(w, h) * 0.18;
  srHalo(ctx, cx, cy, r * 1.6, "#38bdf8", 0.16); srDisk(ctx, cx, cy, r, "#7dd3fc", "#0369a1", "#0c4a6e");
  ctx.fillStyle = "#34d399"; ctx.beginPath(); ctx.ellipse(cx - r * 0.12, cy - r * 0.12, r * 0.48, r * 0.26, -0.3, 0, Math.PI * 2); ctx.fill();
  for (var i = 0; i < 4; i++) srEllipse(ctx, cx, cy, r * (1.1 + i * 0.18), r * (1.1 + i * 0.18), 0, "rgba(56,189,248," + (0.28 - i * 0.05) + ")", 1);
  var layerR = r * 1.38;
  for (i = 0; i < 26; i++) {
    var ang = Math.PI * (1.05 + srRnd(i, 311) * 0.9), rr = layerR + (srRnd(i, 312) - 0.5) * r * 0.14;
    var x = cx + Math.cos(ang) * rr, y = cy + Math.sin(ang) * rr;
    ctx.fillStyle = "rgba(167,139,250," + (0.2 + a * 0.65) + ")"; ctx.beginPath(); ctx.arc(x, y, 3.2, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = "#ddd6fe"; ctx.beginPath(); ctx.arc(x - 4, y + 2, 1.8, 0, Math.PI * 2); ctx.fill(); ctx.beginPath(); ctx.arc(x + 4, y + 2, 1.8, 0, Math.PI * 2); ctx.fill();
  }
  for (i = 0; i < 18; i++) {
    var u = srFract(srRnd(i, 313) + t * (0.04 + b * 0.08)), x = cx + (srRnd(i, 314) - 0.5) * r * 2.4, y = h * 0.08 + u * (cy - r * 1.35 - h * 0.08);
    var stopped = y > cy - layerR * 1.15 && srRnd(i, 315) < a * 0.95;
    ctx.save(); ctx.globalAlpha = stopped ? 0.08 : 0.35 + b * 0.55;
    srArrow(ctx, x, y - 10, x, y, i % 3 ? "#fbbf24" : "#a78bfa", 1.6, 5); ctx.restore();
    if (stopped && i % 2 === 0) { ctx.fillStyle = "#fde68a"; ctx.beginPath(); ctx.arc(x, cy - layerR * 1.08, 1.8, 0, Math.PI * 2); ctx.fill(); }
  }
  srPanel(ctx, w * 0.72, h * 0.23, w * 0.19, h * 0.48, "rgba(5,18,31,0.76)", "rgba(167,139,250,0.24)");
  srLabel(ctx, tr, ["O₃", "O₃", "O₃", "O₃", "O₃", "O₃"], w * 0.78, h * 0.29, 18, "#c4b5fd");
  srGauge(ctx, w * 0.75, h * 0.37, w * 0.13, 10, a, "#4c1d95", "#a78bfa");
  srLabel(ctx, tr, ["UV", "UV", "UV", "UV", "UV", "UV"], w * 0.78, h * 0.52, 14, "#fde68a");
  srGauge(ctx, w * 0.75, h * 0.59, w * 0.13, 10, b * (1 - a * 0.7), "#f59e0b", "#fef3c7");
  srValue(ctx, b * (1 - a * 0.82), w * 0.815, h * 0.69, 18, "#fde68a", "center", 2);
  ctx.restore();
}

function srEarthWater(ctx, w, h, p, t, a, b, tr) {
  ctx.save();
  var sea = h * 0.69;
  var sky = ctx.createLinearGradient(0, 0, 0, sea);
  sky.addColorStop(0, "#071a33"); sky.addColorStop(1, "#164e63");
  ctx.fillStyle = sky; ctx.fillRect(0, 0, w, sea);
  ctx.fillStyle = "#0e7490"; ctx.fillRect(w * 0.52, sea, w * 0.48, h - sea);
  srPolygon(ctx, [[0, sea], [w * 0.16, h * 0.43], [w * 0.3, h * 0.55], [w * 0.4, sea]], "#475569", "#94a3b8", 1);
  srPolygon(ctx, [[w * 0.16, h * 0.43], [w * 0.2, h * 0.5], [w * 0.24, h * 0.47]], "#e2e8f0");
  var sx = w * 0.16, sy = h * 0.17;
  srHalo(ctx, sx, sy, 45, "#fbbf24", 0.22); srDisk(ctx, sx, sy, 18, "#fff7ed", "#fbbf24", "#f59e0b");
  for (var i = 0; i < 5; i++) {
    var xx = w * (0.42 + i * 0.09), yy = h * (0.26 + (i % 2) * 0.035), rr = 22 + (i % 3) * 8;
    ctx.fillStyle = "rgba(226,232,240,0.65)"; ctx.beginPath(); ctx.arc(xx - rr * 0.45, yy, rr * 0.55, 0, Math.PI * 2); ctx.arc(xx + rr * 0.25, yy - rr * 0.18, rr * 0.68, 0, Math.PI * 2); ctx.arc(xx + rr * 0.7, yy + rr * 0.08, rr * 0.45, 0, Math.PI * 2); ctx.fill();
  }
  for (i = 0; i < 25; i++) {
    var u = srFract(srRnd(i, 321) + t * (0.025 + a * 0.06)), x = w * (0.55 + srRnd(i, 322) * 0.35), y = sea - u * h * (0.25 + a * 0.14);
    ctx.save(); ctx.globalAlpha = (1 - u) * (0.25 + a * 0.6); srArrow(ctx, x, y + 12, x + Math.sin(i + t) * 3, y, "#a5f3fc", 1.4, 5); ctx.restore();
  }
  for (i = 0; i < 32; i++) {
    u = srFract(srRnd(i, 323) + t * (0.07 + b * 0.1)); x = w * (0.38 + srRnd(i, 324) * 0.4); y = h * 0.31 + u * (sea - h * 0.31);
    ctx.strokeStyle = "#38bdf8"; ctx.lineWidth = 1.4; ctx.globalAlpha = (1 - u) * b * 0.8; ctx.beginPath(); ctx.moveTo(x, y - 6); ctx.lineTo(x - 2, y + 3); ctx.stroke();
  }
  ctx.globalAlpha = 1;
  ctx.save(); ctx.strokeStyle = "#67e8f9"; ctx.lineWidth = 5; ctx.lineCap = "round"; ctx.beginPath(); ctx.moveTo(w * 0.29, h * 0.56); ctx.bezierCurveTo(w * 0.34, h * 0.63, w * 0.43, h * 0.66, w * 0.52, sea); ctx.stroke(); ctx.restore();
  srArrow(ctx, w * 0.42, h * 0.43, w * 0.5, h * 0.3, "rgba(165,243,252,0.5)", 1.5, 6);
  srArrow(ctx, w * 0.52, h * 0.37, w * 0.58, h * 0.6, "rgba(56,189,248,0.6)", 1.5, 6);
  srLabel(ctx, tr, ["bốc hơi", "evaporation", "蒸发", "蒸発", "증발", "évaporation"], w * 0.72, h * 0.16, 12, "#a5f3fc", "center");
  srLabel(ctx, tr, ["mưa", "rain", "降雨", "降水", "강수", "pluie"], w * 0.75, h * 0.48, 12, "#93c5fd", "center");
  srLabel(ctx, tr, ["dòng chảy", "runoff", "径流", "流出", "유출", "ruissellement"], w * 0.3, h * 0.83, 12, "#67e8f9", "center");
  srGauge(ctx, w * 0.12, h * 0.9, w * 0.28, 8, a, "#164e63", "#fbbf24");
  srGauge(ctx, w * 0.61, h * 0.9, w * 0.27, 8, b, "#0e7490", "#93c5fd");
  ctx.restore();
}

function srEarthMagnetic(ctx, w, h, p, t, a, b, tr) {
  ctx.save();
  srStars(ctx, w, h, t, 35, 0.35);
  var cx = w * 0.58, cy = h * 0.55, r = Math.min(w, h) * 0.13, reach = r * (3.3 + a * 3.8);
  srHalo(ctx, cx, cy, reach * 1.15, "#22d3ee", 0.08);
  ctx.save(); ctx.strokeStyle = "rgba(251,191,36,0.22)"; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(cx - reach * 0.95, cy, reach * 0.95, Math.PI * 0.55, Math.PI * 1.45); ctx.stroke(); ctx.restore();
  for (var i = 0; i < 9; i++) {
    var f = 0.35 + i * 0.11, rr = reach * f;
    ctx.save(); ctx.strokeStyle = i % 2 ? "rgba(34,211,238,0.42)" : "rgba(96,165,250,0.38)"; ctx.lineWidth = 1.3;
    ctx.beginPath(); ctx.moveTo(cx - r * 0.15, cy - r * 0.8); ctx.bezierCurveTo(cx - rr, cy - reach * 0.9, cx + rr, cy - reach * 0.9, cx + r * 0.15, cy + r * 0.8); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(cx - r * 0.15, cy + r * 0.8); ctx.bezierCurveTo(cx - rr, cy + reach * 0.9, cx + rr, cy + reach * 0.9, cx + r * 0.15, cy - r * 0.8); ctx.stroke(); ctx.restore();
    var aa = -Math.PI * 0.25, x = cx + Math.cos(aa) * rr * 0.72, y = cy - reach * 0.45;
    srArrow(ctx, x, y, x + 5, y + 7, "rgba(103,232,249,0.5)", 1, 4);
  }
  srDisk(ctx, cx, cy, r, "#7dd3fc", "#0369a1", "#0c4a6e");
  ctx.save(); ctx.translate(cx, cy); ctx.rotate(-0.28); ctx.strokeStyle = "#fbbf24"; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(0, -r * 1.5); ctx.lineTo(0, r * 1.5); ctx.stroke(); ctx.restore();
  for (i = 0; i < 44; i++) {
    var u = srFract(srRnd(i, 331) + t * (0.04 + b * 0.12)), y = h * (0.12 + srRnd(i, 332) * 0.76), x = w * 0.05 + u * reach * 1.55;
    var dy = y - cy, avoid = Math.exp(-Math.pow(dy / (reach * 0.5), 2)) * reach * 0.75;
    y += dy > 0 ? avoid : -avoid;
    ctx.fillStyle = i % 4 ? "#fde68a" : "#fb7185"; ctx.globalAlpha = (1 - u) * (0.25 + b * 0.65);
    ctx.beginPath(); ctx.arc(x, y, 1.8, 0, Math.PI * 2); ctx.fill();
  }
  ctx.globalAlpha = 1;
  srArrow(ctx, w * 0.1, h * 0.3, w * 0.24, h * 0.3, "#fde68a", 1.8, 7);
  srArrow(ctx, w * 0.1, h * 0.77, w * 0.24, h * 0.77, "#fde68a", 1.8, 7);
  for (i = 0; i < 3; i++) {
    var ay = cy + (i - 1) * r * 0.55;
    ctx.save(); ctx.strokeStyle = i === 1 ? "#4ade80" : "#a78bfa"; ctx.lineWidth = 3; ctx.shadowColor = ctx.strokeStyle; ctx.shadowBlur = 8;
    ctx.beginPath(); ctx.ellipse(cx, ay, r * 0.55, r * 0.12, 0, 0, Math.PI * 2); ctx.stroke(); ctx.restore();
  }
  srPanel(ctx, w * 0.76, h * 0.24, w * 0.17, h * 0.46, "rgba(5,18,31,0.76)", "rgba(34,211,238,0.22)");
  srLabel(ctx, tr, ["B", "B", "B", "B", "B", "B"], w * 0.81, h * 0.3, 16, "#a5f3fc");
  srGauge(ctx, w * 0.785, h * 0.37, w * 0.12, 10, a, "#0e7490", "#67e8f9");
  srLabel(ctx, tr, ["gió Mặt Trời", "solar wind", "太阳风", "太陽風", "태양풍", "vent solaire"], w * 0.81, h * 0.54, 11, "#fde68a");
  srGauge(ctx, w * 0.785, h * 0.61, w * 0.12, 10, b, "#a16207", "#fef3c7");
  ctx.restore();
}


function drawPhysicsScene(ctx, lesson, sim, w, h, time, tr) {
  srSyncRenderState(sim);
  var W = Math.max(1, srNum(w, 1)), H = Math.max(1, srNum(h, 1));
  var t = srClock(sim, time);
  var a = srVisualParam(sim, lesson, 0, 0.5);
  var b = srVisualParam(sim, lesson, 1, 0.5);
  var c = srVisualParam(sim, lesson, 2, 0.5);
  var kind = (lesson && lesson.kind) || "";
  var lerp = function (p1, p2, f) { return p1 + (p2 - p1) * f; };
  var ui = function (txt, x, y, clr, align) {
    ctx.save();
    ctx.font = "600 11px 'Space Grotesk', 'Inter', sans-serif";
    ctx.fillStyle = clr || "rgba(226,232,240,0.88)";
    ctx.textAlign = align || "center";
    ctx.textBaseline = "middle";
    ctx.fillText(txt, x, y);
    ctx.restore();
  };
  ctx.save();
  ctx.globalAlpha = 1;
  ctx.shadowBlur = 0;
  srBack(ctx, W, H, "#030b1a", "#0c2240");
  srGrid(ctx, W, H, 40, "rgba(56,189,248,0.08)");
  switch (kind) {
    case "free-fall": {
      var groundY = H * 0.73, topY = H * (0.44 - a * 0.24), drag = c * 0.35;
      var e = Math.max(0.15, 0.25 + b * 0.68 - drag * 0.2);
      var ffSpeed = 1 + drag * 0.36;
      var ff = srPhysicsFreeFallState(t, ffSpeed, e);
      var yNorm = ff.yNorm, vNorm = Math.abs(ff.velNorm);
      var by = groundY - 14 - yNorm * (groundY - topY);
      var towerX = W * 0.44;
      srPanel(ctx, W * 0.16, groundY, W * 0.56, 10, "rgba(51,65,85,0.85)", "#64748b", 4);
      srPanel(ctx, towerX - 52, H * 0.18, 10, groundY - H * 0.18, "rgba(30,41,59,0.9)", "#475569", 3);
      for (var tk = 0; tk <= 6; tk++) {
        var ty = lerp(H * 0.20, groundY, tk / 6);
        ctx.strokeStyle = "rgba(125,211,252,0.5)"; ctx.lineWidth = 1.4;
        ctx.beginPath(); ctx.moveTo(towerX - 42, ty); ctx.lineTo(towerX - 30, ty); ctx.stroke();
      }
      ctx.strokeStyle = "rgba(56,189,248,0.28)"; ctx.setLineDash([4, 4]);
      ctx.beginPath(); ctx.moveTo(towerX - 42, topY - 14); ctx.lineTo(towerX + 40, topY - 14); ctx.stroke(); ctx.setLineDash([]);
      if (!ff.settled) {
        for (var st = 1; st <= 4; st++) {
          var sySt = srPhysicsFreeFallState(Math.max(0, t - st * 0.09), ffSpeed, e).yNorm;
          srHalo(ctx, towerX, groundY - 14 - sySt * (groundY - topY), 10, "#38bdf8", 0.16 * (1 - st * 0.2));
        }
      }
      if (ff.flash > 0.01) srHalo(ctx, towerX, groundY - 6, 26 + (1 - ff.flash) * 18, "#38bdf8", ff.flash * 0.45);
      srHalo(ctx, towerX, by, 34, "#38bdf8", 0.34);
      srDisk(ctx, towerX, by, 14, "#bae6fd", "#38bdf8", "#0284c7");
      if (vNorm > 0.04) {
        srArrow(ctx, towerX + 26, by, towerX + 26, Math.min(groundY - 4, by + 18 + vNorm * 40), "#fbbf24", 2.2, 7);
        ui("v", towerX + 40, Math.min(groundY - 12, by + 24), "#fbbf24");
      }
      ui("h", towerX - 66, (topY + groundY) * 0.5, "#7dd3fc");
      srPanel(ctx, W * 0.72, H * 0.22, W * 0.15, H * 0.52, "rgba(15,23,42,0.72)", "rgba(56,189,248,0.35)", 8);
      var peRatio = srClamp(yNorm, 0, 1);
      var keRatio = ff.settled ? 0 : srClamp(ff.velNorm * ff.velNorm, 0, 1);
      var peH = peRatio * (H * 0.32), keH = keRatio * (H * 0.32);
      srPanel(ctx, W * 0.75, H * 0.64 - peH, 16, Math.max(2, peH), "rgba(56,189,248,0.85)", "#bae6fd", 3);
      srPanel(ctx, W * 0.81, H * 0.64 - keH, 16, Math.max(2, keH), "rgba(251,191,36,0.85)", "#fef08a", 3);
      ui("PE", W * 0.75 + 8, H * 0.69, "#7dd3fc");
      ui("KE", W * 0.81 + 8, H * 0.69, "#fde68a");
      break;
    }
    case "projectile": {
      var sx = W * 0.20, sy = H * 0.71, ang = (15 + b * 60) * Math.PI / 180, v = 0.44 + a * 0.54;
      var gravScale = 0.65 + (1 - c) * 0.55;
      var rng = Math.min(W * 0.62, W * 0.58 * v * gravScale * Math.sin(2 * ang));
      var peak = Math.min(H * 0.44, H * 0.40 * v * gravScale * Math.pow(Math.sin(ang), 2));
      srPanel(ctx, W * 0.14, sy, W * 0.72, 9, "rgba(51,65,85,0.8)", "#64748b", 4);
      ctx.save(); ctx.translate(sx, sy); ctx.rotate(-ang);
      srPanel(ctx, -10, -8, 34, 16, "rgba(71,85,105,0.95)", "#94a3b8", 4);
      ctx.restore();
      srDisk(ctx, sx, sy, 10, "#cbd5e1", "#64748b", "#334155");
      ctx.strokeStyle = "rgba(56,189,248,0.52)"; ctx.lineWidth = 2; ctx.setLineDash([5, 5]);
      ctx.beginPath();
      for (var i = 0; i <= 36; i++) {
        var u = i / 36, px = sx + rng * u, py = sy - 4 * peak * u * (1 - u);
        if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
      }
      ctx.stroke(); ctx.setLineDash([]);
      srDisk(ctx, sx + rng * 0.5, sy - peak, 4, "#fef08a", "#38bdf8", "#0284c7");
      ctx.strokeStyle = "rgba(52,211,153,0.35)"; ctx.setLineDash([3, 4]);
      ctx.beginPath(); ctx.moveTo(sx + rng * 0.5, sy); ctx.lineTo(sx + rng * 0.5, sy - peak); ctx.stroke(); ctx.setLineDash([]);
      srEllipse(ctx, sx + rng, sy - 2, 16, 6, 0, "#f43f5e", 2);
      var tF2 = 2.0 + v * 1.4;
      var peakScale2 = Math.max(12, peak);
      var vxVis2 = rng / tF2;
      var vyImpVis2 = (4 * peakScale2) / tF2;
      var proj2 = srPhysicsProjectileState(
        t,
        tF2,
        0,
        peakScale2,
        0.48,
        vxVis2,
        vyImpVis2,
        sx,
        sx + rng,
        W * 0.86 - 12,
        0,
        function (u) {
          return {
            x: sx + rng * u,
            y: 4 * peak * u * (1 - u),
            vy: 36 * Math.sin(ang) * (1 - 2 * u)
          };
        }
      );
      var bx = proj2.x, byp = sy - proj2.y;
      var vxArr2 = t <= tF2 ? 42 * Math.cos(ang) : (proj2.vx / Math.max(1, vxVis2)) * 42 * Math.cos(ang);
      var vyComp = t <= tF2 ? proj2.vy : (proj2.vy / Math.max(1, vyImpVis2)) * 36 * Math.sin(ang);
      srHalo(ctx, bx, byp, 26, "#fbbf24", 0.35);
      srDisk(ctx, bx, byp, 11, "#fef08a", "#fbbf24", "#d97706");
      if (Math.abs(vxArr2) > 2) {
        srArrow(ctx, bx, byp, bx + vxArr2, byp, "#34d399", 2, 6);
        ui("vx", bx + vxArr2 + 8, byp - 8, "#34d399");
      }
      if (Math.abs(vyComp) > 2) srArrow(ctx, bx, byp, bx, byp - vyComp, "#fbbf24", 2, 6);
      ui("Hmax", sx + rng * 0.5, sy - peak - 14, "#7dd3fc");
      ui("R", sx + rng * 0.5, sy + 18, "#94a3b8");
      break;
    }
    case "incline": {
      var rad = (12 + a * 44) * Math.PI / 180, len = Math.min(W, H) * 0.50;
      var x0 = W * 0.5 - Math.cos(rad) * len * 0.5, y0 = H * 0.72;
      var x1 = x0 + Math.cos(rad) * len, y1 = y0 - Math.sin(rad) * len;
      srPolygon(ctx, [[x0, y0], [x1, y0], [x1, y1]], "rgba(51,65,85,0.6)", "#38bdf8", 1.8);
      ctx.strokeStyle = "#7dd3fc"; ctx.lineWidth = 1.6;
      ctx.beginPath(); ctx.arc(x0, y0, 34, -rad, 0); ctx.stroke();
      ui("alpha", x0 + 50, y0 - 12, "#7dd3fc");
      var drive = Math.max(0, Math.sin(rad) - b * 0.55 * Math.cos(rad));
      var bSize = 22 + c * 14;
      var fracStart = 0.16, fracMax = Math.max(0.28, 0.95 - (bSize * 0.72) / len);
      var inc = srPhysicsInclineState(t, drive * 1.15, (fracMax - fracStart) * 5.0);
      var fracPos = fracStart + inc.dist / 5.0;
      var bxInc = x1 - Math.cos(rad) * len * fracPos, byInc = y1 + Math.sin(rad) * len * fracPos;
      var nx = -Math.sin(rad), ny = -Math.cos(rad);
      ctx.save(); ctx.translate(x0, y0); ctx.rotate(-rad);
      srPanel(ctx, -4, -18, 8, 18, "rgba(34,211,238,0.85)", "#a5f3fc", 2);
      ctx.restore();
      var cxInc = bxInc + nx * (bSize * 0.55), cyInc = byInc + ny * (bSize * 0.55);
      ctx.save(); ctx.translate(cxInc, cyInc); ctx.rotate(-rad);
      srPanel(ctx, -bSize * 0.7, -bSize * 0.5, bSize * 1.4, bSize, "rgba(245,158,11,0.88)", "#fef08a", 5);
      ctx.restore();
      srArrow(ctx, cxInc, cyInc, cxInc, cyInc + 48, "#f43f5e", 2.2, 7);
      srArrow(ctx, cxInc, cyInc, cxInc + nx * 42, cyInc + ny * 42, "#38bdf8", 2.2, 7);
      srArrow(ctx, cxInc, cyInc, cxInc - Math.cos(rad) * 38, cyInc + Math.sin(rad) * 38, "#fbbf24", 2, 6);
      srArrow(ctx, cxInc, cyInc, cxInc + Math.cos(rad) * (16 + b * 24), cyInc - Math.sin(rad) * (16 + b * 24), "#34d399", 2, 6);
      ui("mg", cxInc + 14, cyInc + 46, "#fda4af");
      ui("N", cxInc + nx * 52, cyInc + ny * 52, "#7dd3fc");
      ui("Fms", cxInc + Math.cos(rad) * 44, cyInc - Math.sin(rad) * 44, "#6ee7b7");
      break;
    }
    case "circular": {
      var ccx = W * 0.44, ccy = H * 0.5, cr = Math.min(W, H) * (0.17 + a * 0.15), angC = t * (0.9 + b * 2.2);
      srEllipse(ctx, ccx, ccy, cr + 14, cr + 14, 0, "rgba(51,65,85,0.45)", 10);
      srEllipse(ctx, ccx, ccy, cr, cr, 0, "rgba(56,189,248,0.58)", 2.2);
      ctx.strokeStyle = "rgba(251,191,36,0.4)"; ctx.lineWidth = 3;
      ctx.beginPath(); ctx.arc(ccx, ccy, cr * 0.42, angC - 0.85, angC); ctx.stroke();
      var mx = ccx + Math.cos(angC) * cr, my = ccy + Math.sin(angC) * cr;
      ctx.strokeStyle = "#94a3b8"; ctx.lineWidth = 2.2; ctx.beginPath(); ctx.moveTo(ccx, ccy); ctx.lineTo(mx, my); ctx.stroke();
      srDisk(ctx, ccx, ccy, 8, "#e2e8f0", "#64748b", "#334155");
      srHalo(ctx, mx, my, 24, "#fbbf24", 0.35);
      srDisk(ctx, mx, my, 10 + c * 7, "#fef08a", "#fbbf24", "#d97706");
      srArrow(ctx, mx, my, mx - Math.sin(angC) * 48, my + Math.cos(angC) * 48, "#34d399", 2.2, 7);
      srArrow(ctx, mx, my, mx - Math.cos(angC) * 42, my - Math.sin(angC) * 42, "#f43f5e", 2.2, 7);
      ui("v", mx - Math.sin(angC) * 58, my + Math.cos(angC) * 58, "#6ee7b7");
      ui("Fc", mx - Math.cos(angC) * 54, my - Math.sin(angC) * 54, "#fda4af");
      srPanel(ctx, W * 0.72, H * 0.28, W * 0.19, H * 0.44, "rgba(15,23,42,0.7)", "rgba(56,189,248,0.35)", 8);
      srGauge(ctx, W * 0.74, H * 0.40, W * 0.15, 10, (0.3 + b * 0.7) * (0.4 + a * 0.6), "#0f172a", "#34d399");
      srGauge(ctx, W * 0.74, H * 0.56, W * 0.15, 10, (0.25 + b * 0.75) * (0.35 + c * 0.65), "#0f172a", "#f43f5e");
      ui("v = w.r", W * 0.815, H * 0.34, "#6ee7b7");
      ui("Fc = m.v^2/r", W * 0.815, H * 0.50, "#fda4af");
      break;
    }
    case "collision": {
      var w1 = 42 + a * 26, w2 = 42 + b * 26, rest = 0.2 + c * 0.8;
      var m1c = 1 + a * 4, m2c = 1 + b * 4, sepC = (w1 + w2) * 0.5 + 4;
      var minC = W * 0.14 + w1 * 0.5, maxC = W * 0.86 - w2 * 0.5;
      var v1Base = W * 0.22;
      var col2 = srPhysicsCollisionState(t, m1c, m2c, rest, v1Base, -W * 0.10, W * 0.22, W * 0.66, minC, maxC, sepC);
      var xL = col2.x1, xR = col2.x2;
      srPanel(ctx, W * 0.1, H * 0.66, W * 0.8, 10, "rgba(51,65,85,0.8)", "#64748b", 4);
      for (var tkc = 0; tkc <= 10; tkc++) {
        var txC = lerp(W * 0.14, W * 0.86, tkc / 10);
        ctx.strokeStyle = "rgba(148,163,184,0.35)"; ctx.beginPath(); ctx.moveTo(txC, H * 0.66); ctx.lineTo(txC, H * 0.71); ctx.stroke();
      }
      if (col2.impactAge >= 0 && col2.impactAge < 0.28) {
        srHalo(ctx, col2.impactX, H * 0.57, 42, "#fbbf24", 0.55 * (1 - col2.impactAge / 0.28));
      }
      srPanel(ctx, xL - w1 * 0.5, H * 0.50, w1, 38, "rgba(56,189,248,0.85)", "#bae6fd", 6);
      srPanel(ctx, xR - w2 * 0.5, H * 0.50, w2, 38, "rgba(251,191,36,0.88)", "#fef08a", 6);
      ui("m1", xL, H * 0.50 + 19, "#030b1a");
      ui("m2", xR, H * 0.50 + 19, "#030b1a");
      var arrV1 = (col2.v1 / v1Base) * 36, arrV2 = (col2.v2 / v1Base) * 36;
      if (Math.abs(arrV1) > 2) srArrow(ctx, xL, H * 0.44, xL + arrV1, H * 0.44, "#38bdf8", 2, 6);
      if (Math.abs(arrV2) > 2) srArrow(ctx, xR, H * 0.44, xR + arrV2, H * 0.44, "#fbbf24", 2, 6);
      srPanel(ctx, W * 0.24, H * 0.16, W * 0.52, H * 0.18, "rgba(15,23,42,0.7)", "rgba(56,189,248,0.35)", 8);
      srGauge(ctx, W * 0.28, H * 0.21, W * 0.2, 10, 0.35 + a * 0.6, "#0f172a", "#38bdf8");
      srGauge(ctx, W * 0.52, H * 0.21, W * 0.2, 10, 0.3 + b * 0.6, "#0f172a", "#fbbf24");
      ui("p1 + p2 = const  (e = " + rest.toFixed(2) + ")", W * 0.5, H * 0.29, "#cbd5e1");
      break;
    }
    case "hydrostatic": {
      var level = H * (0.28 + (1 - a) * 0.24), probeY = Math.max(level + 16, Math.min(H * 0.74, level + a * H * 0.34));
      srPanel(ctx, W * 0.18, H * 0.20, W * 0.11, H * 0.58, "rgba(15,23,42,0.5)", "#7dd3fc", 6);
      srPanel(ctx, W * 0.39, H * 0.20, W * 0.13, H * 0.58, "rgba(15,23,42,0.5)", "#7dd3fc", 6);
      srPanel(ctx, W * 0.62, H * 0.20, W * 0.08, H * 0.58, "rgba(15,23,42,0.5)", "#7dd3fc", 6);
      srPanel(ctx, W * 0.18, H * 0.70, W * 0.52, H * 0.10, "rgba(14,165,233,0.48)", "#7dd3fc", 6);
      var liqClr = c > 0.5 ? "rgba(16,185,129,0.45)" : "rgba(14,165,233,0.48)";
      srPanel(ctx, W * 0.18, level, W * 0.11, H * 0.72 - level, liqClr, "rgba(125,211,252,0.4)", 3);
      srPanel(ctx, W * 0.39, level, W * 0.13, H * 0.72 - level, liqClr, "rgba(125,211,252,0.4)", 3);
      srPanel(ctx, W * 0.62, level, W * 0.08, H * 0.72 - level, liqClr, "rgba(125,211,252,0.4)", 3);
      ctx.strokeStyle = "rgba(251,191,36,0.45)"; ctx.setLineDash([4, 4]);
      ctx.beginPath(); ctx.moveTo(W * 0.16, level); ctx.lineTo(W * 0.73, level); ctx.stroke(); ctx.setLineDash([]);
      srDisk(ctx, W * 0.455, probeY, 9, "#fef08a", "#fbbf24", "#d97706");
      var gCx = W * 0.82, gCy = H * 0.40, gAng = -Math.PI * 0.8 + Math.min(1, 0.2 + a * 0.5 + b * 0.3) * Math.PI * 1.4;
      srDisk(ctx, gCx, gCy, 34, "#1e293b", "#0f172a", "#020617");
      srEllipse(ctx, gCx, gCy, 34, 34, 0, "#38bdf8", 2.2);
      ctx.strokeStyle = "#f43f5e"; ctx.lineWidth = 2.4; ctx.beginPath(); ctx.moveTo(gCx, gCy); ctx.lineTo(gCx + Math.cos(gAng) * 26, gCy + Math.sin(gAng) * 26); ctx.stroke();
      ui("P = P0 + d.g.h", gCx, gCy + 52, "#7dd3fc");
      ui("h", W * 0.56, (level + probeY) * 0.5, "#fde68a");
      break;
    }
    case "spring": {
      var spX = W * 0.26, syS = H * 0.16, eqY = H * (0.48 + b * 0.06), amp = H * (0.08 + c * 0.09);
      var eqCenterY = eqY + 19;
      var phi = t * (1.4 + a * 2.2), myS = eqY + amp * Math.cos(phi);
      var massCenterY = myS + 19;
      srPanel(ctx, spX - 42, syS - 8, 84, 10, "#475569", "#94a3b8", 3);
      ctx.strokeStyle = "rgba(52,211,153,0.4)"; ctx.setLineDash([4, 4]);
      ctx.beginPath(); ctx.moveTo(spX - 56, eqCenterY); ctx.lineTo(W * 0.90, eqCenterY); ctx.stroke(); ctx.setLineDash([]);
      ctx.strokeStyle = "#7dd3fc"; ctx.lineWidth = 2.6; ctx.beginPath(); ctx.moveTo(spX, syS);
      for (var j = 1; j <= 16; j++) ctx.lineTo(spX + (j % 2 ? 19 : -19), syS + ((myS - syS) * j) / 16);
      ctx.stroke();
      var massW = 46 + b * 24;
      srPanel(ctx, spX - massW * 0.5, myS, massW, 38, "rgba(245,158,11,0.9)", "#fef08a", 8);
      ui("m", spX, massCenterY, "#030b1a");
      var phCx = W * 0.78, phCy = eqCenterY, phR = amp;
      srEllipse(ctx, phCx, phCy, phR, phR, 0, "rgba(56,189,248,0.5)", 2);
      var pDotX = phCx + Math.sin(phi) * phR, pDotY = phCy + amp * Math.cos(phi);
      ctx.strokeStyle = "rgba(148,163,184,0.45)"; ctx.beginPath(); ctx.moveTo(phCx, phCy); ctx.lineTo(pDotX, pDotY); ctx.stroke();
      ctx.strokeStyle = "rgba(251,191,36,0.45)"; ctx.setLineDash([3, 3]); ctx.beginPath(); ctx.moveTo(spX + massW * 0.5, massCenterY); ctx.lineTo(pDotX, pDotY); ctx.stroke(); ctx.setLineDash([]);
      // Live scrolling x(t) = A cos(wt) sinusoidal projection
      var waveX0 = spX + massW * 0.5 + 16, waveX1 = phCx - phR - 14;
      if (waveX1 > waveX0 + 24) {
        ctx.strokeStyle = "#34d399"; ctx.lineWidth = 2.1; ctx.beginPath();
        for (var sw = 0; sw <= 40; sw++) {
          var uw = sw / 40, xw = lerp(waveX0, waveX1, uw);
          var yw = eqCenterY + amp * Math.cos(phi - uw * Math.PI * 3.2);
          if (sw === 0) ctx.moveTo(xw, yw); else ctx.lineTo(xw, yw);
        }
        ctx.stroke();
        ctx.fillStyle = "#a7f3d0"; ctx.beginPath(); ctx.arc(waveX0, massCenterY, 3.8, 0, Math.PI * 2); ctx.fill();
      }
      srDisk(ctx, pDotX, pDotY, 7, "#fef08a", "#fbbf24", "#d97706");
      ui("x = A cos(wt)", phCx, phCy + phR + 22, "#7dd3fc");
      break;
    }
    case "pendulum": {
      var pxP = W * 0.40, pyP = H * 0.16, plen = H * (0.34 + a * 0.24);
      var maxAng = 0.14 + b * 0.42, om = 2.6 - a * 1.1;
      var theta = maxAng * Math.cos(t * om), vel = -maxAng * om * Math.sin(t * om);
      var bxP = pxP + Math.sin(theta) * plen, byP = pyP + Math.cos(theta) * plen;
      srPanel(ctx, pxP - 48, pyP - 8, 96, 10, "#475569", "#94a3b8", 3);
      ctx.strokeStyle = "rgba(56,189,248,0.35)"; ctx.lineWidth = 1.6;
      ctx.beginPath(); ctx.arc(pxP, pyP, 54, Math.PI * 0.5 - maxAng, Math.PI * 0.5 + maxAng); ctx.stroke();
      ctx.strokeStyle = "rgba(148,163,184,0.35)"; ctx.setLineDash([4, 4]);
      ctx.beginPath(); ctx.moveTo(pxP, pyP); ctx.lineTo(pxP, pyP + plen + 18); ctx.stroke(); ctx.setLineDash([]);
      ctx.strokeStyle = "#cbd5e1"; ctx.lineWidth = 2.4; ctx.beginPath(); ctx.moveTo(pxP, pyP); ctx.lineTo(bxP, byP); ctx.stroke();
      srHalo(ctx, bxP, byP, 26, "#a78bfa", 0.32);
      srDisk(ctx, bxP, byP, 13 + c * 6, "#ddd6fe", "#a78bfa", "#6d28d9");
      srArrow(ctx, bxP, byP, bxP + Math.cos(theta) * vel * 34, byP - Math.sin(theta) * vel * 34, "#34d399", 2, 6);
      var peRat = maxAng > 0.001 ? srClamp((1 - Math.cos(theta)) / (1 - Math.cos(maxAng)), 0, 1) : 0;
      var keRat = Math.max(0, 1 - peRat);
      srPanel(ctx, W * 0.70, H * 0.22, W * 0.20, H * 0.56, "rgba(15,23,42,0.7)", "rgba(167,139,250,0.38)", 8);
      srPanel(ctx, W * 0.74, H * 0.56 - peRat * H * 0.24, 16, Math.max(2, peRat * H * 0.24), "#a78bfa", "#ddd6fe", 3);
      srPanel(ctx, W * 0.82, H * 0.56 - keRat * H * 0.24, 16, Math.max(2, keRat * H * 0.24), "#34d399", "#a7f3d0", 3);
      ui("PE", W * 0.74 + 8, H * 0.60, "#ddd6fe");
      ui("KE", W * 0.82 + 8, H * 0.60, "#6ee7b7");
      ctx.strokeStyle = "#c4b5fd"; ctx.lineWidth = 1.6; ctx.beginPath();
      for (var pw = 0; pw <= 28; pw++) {
        var up = pw / 28, xpw = lerp(W * 0.72, W * 0.88, up), ypw = H * 0.69 - Math.cos(t * om - up * Math.PI * 2.5) * H * 0.05;
        if (pw === 0) ctx.moveTo(xpw, ypw); else ctx.lineTo(xpw, ypw);
      }
      ctx.stroke();
      break;
    }
    case "interference": {
      var cxI = W * 0.44, cyI = H * 0.52, sep = W * (0.08 + b * 0.14);
      var waveFreq = 0.2 + a * 0.28;
      var fringeHalfWaves = (0.45 + b * 1.1) * (1.4 + a * 2.2);
      srPanel(ctx, W * 0.14, H * 0.18, W * 0.60, H * 0.68, "rgba(8,24,48,0.65)", "rgba(56,189,248,0.42)", 10);
      for (var k = 0; k < 6; k++) {
        var rW = srFract(t * waveFreq + k / 6) * W * 0.27;
        srEllipse(ctx, cxI - sep, cyI, rW, rW, 0, "rgba(56,189,248," + ((1 - rW / (W * 0.28)) * 0.65) + ")", 1.7);
        srEllipse(ctx, cxI + sep, cyI, rW, rW, 0, "rgba(52,211,153," + ((1 - rW / (W * 0.28)) * 0.65) + ")", 1.7);
      }
      ctx.strokeStyle = "rgba(251,191,36,0.45)"; ctx.lineWidth = 1.6;
      ctx.beginPath(); ctx.moveTo(cxI, H * 0.20); ctx.lineTo(cxI, H * 0.84); ctx.stroke();
      srDisk(ctx, cxI - sep, cyI, 6, "#fef08a", "#fbbf24", "#d97706");
      srDisk(ctx, cxI + sep, cyI, 6, "#fef08a", "#fbbf24", "#d97706");
      ui("S1", cxI - sep, cyI + 18, "#fbbf24");
      ui("S2", cxI + sep, cyI + 18, "#fbbf24");
      srPanel(ctx, W * 0.77, H * 0.22, W * 0.14, H * 0.60, "rgba(15,23,42,0.7)", "rgba(56,189,248,0.35)", 8);
      var envI = 0.65 + 0.35 * Math.sin(t * 2.4 * (0.6 + c));
      ctx.strokeStyle = "#38bdf8"; ctx.lineWidth = 2; ctx.beginPath();
      for (var gyI = 0; gyI <= 40; gyI++) {
        var uy = gyI / 40, ampI = Math.pow(Math.cos((uy - 0.5) * fringeHalfWaves * Math.PI), 2) * (0.55 + 0.45 * envI);
        var gxI = W * 0.79 + ampI * W * 0.10, gyPos = lerp(H * 0.25, H * 0.73, uy);
        if (gyI === 0) ctx.moveTo(gxI, gyPos); else ctx.lineTo(gxI, gyPos);
      }
      ctx.stroke();
      ui("I(y)", W * 0.84, H * 0.17, "#7dd3fc");
      break;
    }
    case "sound-wave": {
      var vSrc = 0.08 + b * 0.18, sxW = W * 0.5 + Math.sin(t * (0.6 + b * 1.1)) * W * vSrc;
      for (var m = 0; m < 7; m++) {
        var age = srFract(t * (0.24 + a * 0.36) + m / 7), rr = 14 + age * Math.min(W, H) * 0.32;
        var shift = age * b * 46 * Math.cos(t * (0.6 + b * 1.1));
        srEllipse(ctx, sxW - shift, H * 0.5, rr, rr, 0, "rgba(56,189,248," + ((1 - age) * 0.72) + ")", 1.9);
      }
      srHalo(ctx, sxW, H * 0.5, 22, "#fbbf24", 0.4);
      srDisk(ctx, sxW, H * 0.5, 11, "#fef08a", "#fbbf24", "#d97706");
      srDisk(ctx, W * 0.14, H * 0.5, 9, "#a7f3d0", "#34d399", "#047857");
      srDisk(ctx, W * 0.86, H * 0.5, 9, "#bae6fd", "#38bdf8", "#0369a1");
      ui("R- (f-)", W * 0.14, H * 0.58, "#6ee7b7");
      ui("R+ (f+)", W * 0.86, H * 0.58, "#7dd3fc");
      srGauge(ctx, W * 0.10, H * 0.74, W * 0.20, 8, Math.max(0.15, 0.55 - b * 0.35), "#0f172a", "#34d399");
      srGauge(ctx, W * 0.70, H * 0.74, W * 0.20, 8, Math.min(0.95, 0.55 + b * 0.35 + c * 0.1), "#0f172a", "#38bdf8");
      break;
    }
    case "ideal-gas": {
      var boxW = W * 0.44, boxH = H * (0.28 + b * 0.24), bx0 = W * 0.22, by0 = H * 0.70 - boxH;
      srPanel(ctx, bx0, by0 - 14, boxW, 14, "#64748b", "#cbd5e1", 3);
      srPanel(ctx, bx0 + boxW * 0.44, by0 - 40, boxW * 0.12, 26, "#475569", "#94a3b8", 2);
      srPanel(ctx, bx0, by0, boxW, boxH, "rgba(15,23,42,0.65)", "#38bdf8", 8);
      for (var ht = 0; ht < 5; ht++) {
        srHalo(ctx, bx0 + boxW * (0.18 + ht * 0.16), H * 0.74, 14, a > 0.4 ? "#f97316" : "#38bdf8", 0.25 + a * 0.4);
      }
      var molCount = Math.round(16 + c * 14);
      for (var g = 0; g < molCount; g++) {
        var gx = bx0 + 10 + srBounce01(srRnd(g, 11) + t * (0.22 + a * 0.55) * (g % 2 ? 1 : -1)) * (boxW - 20);
        var gy = by0 + 10 + srBounce01(srRnd(g, 12) + t * (0.26 + a * 0.55) * (g % 3 ? 1 : -1)) * (boxH - 20);
        srDisk(ctx, gx, gy, 5, "#fff", a > 0.5 ? "#f97316" : "#38bdf8", "#0284c7");
      }
      var gpX = W * 0.79, gpY = H * 0.42, pVal = Math.min(1, (0.3 + a * 0.65) * (0.4 + c * 0.6) / (0.4 + b * 0.7));
      var gAngG = -Math.PI * 0.8 + pVal * Math.PI * 1.4;
      srDisk(ctx, gpX, gpY, 34, "#1e293b", "#0f172a", "#020617");
      srEllipse(ctx, gpX, gpY, 34, 34, 0, "#38bdf8", 2.2);
      ctx.strokeStyle = "#f43f5e"; ctx.lineWidth = 2.4; ctx.beginPath(); ctx.moveTo(gpX, gpY); ctx.lineTo(gpX + Math.cos(gAngG) * 26, gpY + Math.sin(gAngG) * 26); ctx.stroke();
      ui("P.V = n.R.T", gpX, gpY + 48, "#7dd3fc");
      ui("T", bx0 + boxW * 0.5, H * 0.77, a > 0.5 ? "#fdba74" : "#7dd3fc");
      break;
    }
    case "refraction": {
      var cxR = W * 0.5, cyR = H * 0.48;
      srPanel(ctx, W * 0.22, cyR, W * 0.56, H * 0.26, "rgba(14,165,233,0.28)", "rgba(125,211,252,0.55)", 6);
      srEllipse(ctx, cxR, cyR, 70, 70, 0, "rgba(148,163,184,0.32)", 1.4);
      ctx.strokeStyle = "rgba(148,163,184,0.45)"; ctx.setLineDash([4, 4]);
      ctx.beginPath(); ctx.moveTo(cxR, cyR - 102); ctx.lineTo(cxR, cyR + 102); ctx.stroke(); ctx.setLineDash([]);
      var iRad = (8 + a * 72) * Math.PI / 180, n1 = 1.0 + b * 0.9, n2 = 1.0 + c * 0.9;
      ctx.strokeStyle = "#fbbf24"; ctx.lineWidth = 2.8;
      ctx.beginPath(); ctx.moveTo(cxR - Math.sin(iRad) * 112, cyR - Math.cos(iRad) * 112); ctx.lineTo(cxR, cyR); ctx.stroke();
      ctx.strokeStyle = "rgba(251,191,36,0.35)"; ctx.lineWidth = 1.6;
      ctx.beginPath(); ctx.moveTo(cxR, cyR); ctx.lineTo(cxR + Math.sin(iRad) * 94, cyR - Math.cos(iRad) * 94); ctx.stroke();
      ctx.strokeStyle = "rgba(251,191,36,0.65)"; ctx.lineWidth = 1.4;
      ctx.beginPath(); ctx.arc(cxR, cyR, 34, -Math.PI * 0.5 - iRad, -Math.PI * 0.5); ctx.stroke();
      ui("i", cxR - Math.sin(iRad * 0.5) * 44, cyR - Math.cos(iRad * 0.5) * 44, "#fde68a");
      var sinR = (n1 / n2) * Math.sin(iRad);
      for (var rp = 0; rp < 3; rp++) {
        var uIn = srFract(t * (0.7 / n1) + rp / 3);
        srDisk(ctx, cxR - Math.sin(iRad) * 112 * (1 - uIn), cyR - Math.cos(iRad) * 112 * (1 - uIn), 3.4, "#fff", "#fbbf24", "#d97706");
        var uOut = srFract(t * (0.7 / (sinR <= 1 ? n2 : n1)) + rp / 3);
        if (sinR <= 1) {
          var rRadP = Math.asin(sinR);
          srDisk(ctx, cxR + Math.sin(rRadP) * 112 * uOut, cyR + Math.cos(rRadP) * 112 * uOut, 3.4, "#fff", "#34d399", "#059669");
        } else {
          srDisk(ctx, cxR + Math.sin(iRad) * 112 * uOut, cyR - Math.cos(iRad) * 112 * uOut, 3.4, "#fff", "#f43f5e", "#be123c");
        }
      }
      if (sinR <= 1) {
        var rRad = Math.asin(sinR);
        ctx.strokeStyle = "#34d399"; ctx.lineWidth = 2.8;
        ctx.beginPath(); ctx.moveTo(cxR, cyR); ctx.lineTo(cxR + Math.sin(rRad) * 112, cyR + Math.cos(rRad) * 112); ctx.stroke();
        ctx.strokeStyle = "rgba(52,211,153,0.65)"; ctx.lineWidth = 1.4;
        ctx.beginPath(); ctx.arc(cxR, cyR, 34, Math.PI * 0.5 - rRad, Math.PI * 0.5); ctx.stroke();
        ui("r", cxR + Math.sin(rRad) * 78 + 12, cyR + Math.cos(rRad) * 78, "#6ee7b7");
      } else {
        ctx.strokeStyle = "#f43f5e"; ctx.lineWidth = 2.8;
        ctx.beginPath(); ctx.moveTo(cxR, cyR); ctx.lineTo(cxR + Math.sin(iRad) * 112, cyR - Math.cos(iRad) * 112); ctx.stroke();
        ui("TIR", cxR + 74, cyR - 58, "#fda4af");
      }
      ui("n1 = " + n1.toFixed(2), cxR - 115, cyR - 18, "#fbbf24");
      ui("n2 = " + n2.toFixed(2), cxR - 115, cyR + 20, "#7dd3fc");
      break;
    }
    case "coulomb": {
      var sepC = W * (0.12 + c * 0.18), q1X = W * 0.5 - sepC, q2X = W * 0.5 + sepC, cyC = H * 0.52;
      for (var f = -3; f <= 3; f++) {
        ctx.strokeStyle = "rgba(125,211,252,0.42)"; ctx.lineWidth = 1.5; ctx.beginPath();
        ctx.moveTo(q1X, cyC); ctx.quadraticCurveTo(W * 0.5, cyC + f * H * 0.08, q2X, cyC); ctx.stroke();
        var uF = srFract(t * 0.45 + Math.abs(f) * 0.15);
        var fx = (1 - uF) * (1 - uF) * q1X + 2 * (1 - uF) * uF * W * 0.5 + uF * uF * q2X;
        var fy = (1 - uF) * (1 - uF) * cyC + 2 * (1 - uF) * uF * (cyC + f * H * 0.08) + uF * uF * cyC;
        ctx.save(); ctx.globalAlpha = 0.25 + 0.75 * Math.sin(uF * Math.PI);
        srDisk(ctx, fx, fy, 3.2, "#e0f2fe", "#38bdf8", "#0284c7");
        ctx.restore();
      }
      var fLen = Math.min(82, 24 + (0.4 + a * 0.6) * (0.4 + b * 0.6) / Math.pow(0.45 + c, 1.3) * 34);
      srArrow(ctx, q1X, cyC, q1X + fLen, cyC, "#fbbf24", 2.2, 7);
      srArrow(ctx, q2X, cyC, q2X - fLen, cyC, "#fbbf24", 2.2, 7);
      srHalo(ctx, q1X, cyC, 26 + a * 8, "#f43f5e", 0.35);
      srHalo(ctx, q2X, cyC, 26 + b * 8, "#38bdf8", 0.35);
      srDisk(ctx, q1X, cyC, 15 + a * 6, "#fecdd3", "#f43f5e", "#be123c");
      srDisk(ctx, q2X, cyC, 15 + b * 6, "#bae6fd", "#38bdf8", "#0369a1");
      ui("+q1", q1X, cyC, "#fff");
      ui("-q2", q2X, cyC, "#030b1a");
      ui("F12", q1X + fLen * 0.55, cyC - 16, "#fde68a");
      ui("F21", q2X - fLen * 0.55, cyC - 16, "#fde68a");
      break;
    }
    case "faraday": {
      var omF = 1.2 + b * 2.5, ampF = (0.3 + a * 0.5) * (0.35 + b * 0.65) * (0.4 + c * 0.6);
      var magX = W * 0.24 + Math.sin(t * omF) * W * 0.09, cyFd = H * 0.44;
      srPanel(ctx, magX - 38, cyFd - 18, 38, 36, "rgba(239,68,68,0.9)", "#fca5a5", 4);
      srPanel(ctx, magX, cyFd - 18, 38, 36, "rgba(59,130,246,0.9)", "#93c5fd", 4);
      ui("S", magX - 19, cyFd, "#fff");
      ui("N", magX + 19, cyFd, "#fff");
      srPanel(ctx, W * 0.44, cyFd - 34, 84, 68, "rgba(245,158,11,0.22)", "#fbbf24", 10);
      for (var wv = 0; wv < 6; wv++) {
        srEllipse(ctx, W * (0.46 + wv * 0.03), cyFd, 6, 36, 0, "#fbbf24", 2);
      }
      var emf = ampF * Math.cos(t * omF);
      var gCxF = W * 0.76, gCyF = H * 0.30, gAngF = -Math.PI * 0.5 + emf * 1.1;
      srDisk(ctx, gCxF, gCyF, 28, "#1e293b", "#0f172a", "#020617");
      srEllipse(ctx, gCxF, gCyF, 28, 28, 0, "#38bdf8", 2);
      ctx.strokeStyle = "#fbbf24"; ctx.lineWidth = 2.2; ctx.beginPath(); ctx.moveTo(gCxF, gCyF); ctx.lineTo(gCxF + Math.cos(gAngF) * 20, gCyF + Math.sin(gAngF) * 20); ctx.stroke();
      ui("G (e)", gCxF, gCyF + 38, "#7dd3fc");
      var glow = 0.2 + Math.min(0.8, Math.abs(emf) * 1.1);
      srHalo(ctx, W * 0.76, H * 0.62, 36, "#fbbf24", glow);
      srDisk(ctx, W * 0.76, H * 0.62, 16, "#fef9c3", "#fbbf24", "#d97706");
      srPanel(ctx, W * 0.14, H * 0.64, W * 0.44, H * 0.17, "rgba(15,23,42,0.8)", "rgba(56,189,248,0.4)", 8);
      ctx.strokeStyle = "rgba(148,163,184,0.32)"; ctx.beginPath(); ctx.moveTo(W * 0.16, H * 0.735); ctx.lineTo(W * 0.56, H * 0.735); ctx.stroke();
      ctx.strokeStyle = "#fbbf24"; ctx.lineWidth = 2; ctx.beginPath();
      for (var ew = 0; ew <= 48; ew++) {
        var ue = ew / 48, ex = lerp(W * 0.16, W * 0.56, ue);
        var ey = H * 0.735 - ampF * Math.cos((t - ue * 3.0) * omF) * H * 0.062;
        if (ew === 0) ctx.moveTo(ex, ey); else ctx.lineTo(ex, ey);
      }
      ctx.stroke();
      ctx.fillStyle = "#fef08a"; ctx.beginPath(); ctx.arc(W * 0.16, H * 0.735 - emf * H * 0.062, 3.8, 0, Math.PI * 2); ctx.fill();
      ui("e(t) = -N dPhi/dt", W * 0.36, H * 0.675, "#7dd3fc");
      break;
    }
    case "photoelectric":
    default: {
      var lam = 180 + a * 520, work = 1.6 + b * 3.0, photonE = 1240 / lam, emit = photonE >= work;
      var photonClr = lam < 380 ? "#a855f7" : lam < 480 ? "#38bdf8" : lam < 580 ? "#34d399" : "#f97316";
      srEllipse(ctx, W * 0.50, H * 0.45, W * 0.28, H * 0.22, 0, "rgba(125,211,252,0.45)", 2);
      srPanel(ctx, W * 0.28, H * 0.29, 14, H * 0.32, "rgba(100,116,139,0.9)", "#cbd5e1", 5);
      srPanel(ctx, W * 0.70, H * 0.32, 12, H * 0.26, "rgba(148,163,184,0.9)", "#e2e8f0", 5);
      for (var ph = 0; ph < 6; ph++) {
        var uPh = srFract(t * 0.55 + ph / 6);
        var phAlpha = 0.2 + 0.8 * Math.sin(uPh * Math.PI);
        ctx.save(); ctx.globalAlpha = phAlpha;
        srDisk(ctx, W * (0.14 + uPh * 0.14), H * (0.24 + uPh * (0.12 + ph * 0.035)), 5, "#fff", photonClr, "#4c1d95");
        if (emit && ph < Math.round(2 + c * 4)) {
          srHalo(ctx, W * (0.31 + uPh * 0.38), H * (0.34 + (ph % 4) * 0.055), 11, "#38bdf8", 0.45);
          srDisk(ctx, W * (0.31 + uPh * 0.38), H * (0.34 + (ph % 4) * 0.055), 4.5, "#e0f2fe", "#38bdf8", "#0284c7");
        }
        ctx.restore();
      }
      ui("K", W * 0.28 + 7, H * 0.65, "#cbd5e1");
      ui("A", W * 0.70 + 6, H * 0.62, "#cbd5e1");
      srPanel(ctx, W * 0.30, H * 0.70, W * 0.40, 24, "rgba(15,23,42,0.75)", "rgba(56,189,248,0.4)", 6);
      ui("hv = " + photonE.toFixed(2) + " eV | A0 = " + work.toFixed(2) + " eV", W * 0.50, H * 0.70 + 12, emit ? "#6ee7b7" : "#fda4af");
      break;
    }
  }
  ctx.restore();
}

function drawBiologyScene(ctx, lesson, sim, w, h, time, tr) {
  srSyncRenderState(sim);
  var W = Math.max(1, srNum(w, 1)), H = Math.max(1, srNum(h, 1));
  var t = srClock(sim, time);
  var a = srVisualParam(sim, lesson, 0, 0.5);
  var b = srVisualParam(sim, lesson, 1, 0.5);
  var c = srVisualParam(sim, lesson, 2, 0.5);
  var kind = (lesson && lesson.kind) || "";
  var lerp = function (p1, p2, f) { return p1 + (p2 - p1) * f; };
  var ui = function (txt, x, y, clr, align) {
    ctx.save();
    ctx.font = "600 11px 'Space Grotesk', 'Inter', sans-serif";
    ctx.fillStyle = clr || "rgba(226,232,240,0.88)";
    ctx.textAlign = align || "center";
    ctx.textBaseline = "middle";
    ctx.fillText(txt, x, y);
    ctx.restore();
  };
  ctx.save();
  ctx.globalAlpha = 1;
  ctx.shadowBlur = 0;
  srBack(ctx, W, H, "#031214", "#082924");
  srGrid(ctx, W, H, 40, "rgba(52,211,153,0.08)");
  switch (kind) {
    case "cell-structure": {
      var cx = W * 0.5, cy = H * 0.52, rx = Math.min(W, H) * 0.36, ry = Math.min(W, H) * 0.29;
      srEllipse(ctx, cx, cy, rx, ry, 0, "#34d399", 3);
      srHalo(ctx, cx - rx * 0.12, cy - ry * 0.08, rx * 0.42, "#818cf8", 0.22);
      srDisk(ctx, cx - rx * 0.12, cy - ry * 0.08, Math.min(W, H) * 0.12, "#c7d2fe", "#818cf8", "#4f46e5");
      srDisk(ctx, cx - rx * 0.12, cy - ry * 0.08, Math.min(W, H) * 0.045, "#eef2ff", "#4f46e5", "#312e81");
      for (var er = 0; er < 3; er++) {
        ctx.strokeStyle = "#38bdf8"; ctx.lineWidth = 2.4;
        ctx.beginPath(); ctx.arc(cx - rx * 0.12, cy - ry * 0.08, Math.min(W, H) * (0.16 + er * 0.03), -0.4, 1.3); ctx.stroke();
      }
      for (var gl = 0; gl < 4; gl++) {
        srPanel(ctx, cx + rx * 0.25, cy - 34 + gl * 11, 34 - gl * 4, 7, "rgba(244,114,182,0.8)", "#fbcfe8", 3);
      }
      srEllipse(ctx, cx + rx * 0.36, cy + ry * 0.36, 24, 12, 0.4, "#fb923c", 2.4);
      srEllipse(ctx, cx - rx * 0.46, cy + ry * 0.34, 22, 11, -0.4, "#fb923c", 2.4);
      var activeGlow = 0.3 + c * 0.5;
      srHalo(ctx, cx + rx * 0.36, cy + ry * 0.36, 22, "#fb923c", activeGlow);
      ui("Nucleus", cx - rx * 0.12, cy - ry * 0.08, "#fff");
      ui("Golgi", cx + rx * 0.33, cy - 46, "#fbcfe8");
      ui("Mitochondria", cx + rx * 0.36, cy + ry * 0.56, "#fdba74");
      break;
    }
    case "osmosis": {
      for (var pIdx = 0; pIdx < 9; pIdx++) {
        var bx = W * 0.16 + pIdx * W * 0.042;
        if (pIdx === 4) {
          srPanel(ctx, bx - 10, H * 0.36, 20, H * 0.26, "rgba(129,140,248,0.8)", "#c7d2fe", 6);
        } else {
          srDisk(ctx, bx, H * 0.42, 7, "#a7f3d0", "#34d399", "#047857");
          srDisk(ctx, bx, H * 0.56, 7, "#a7f3d0", "#34d399", "#047857");
        }
      }
      var flow = a >= 0.5 ? 1 : -1;
      for (var wIdx = 0; wIdx < 10; wIdx++) {
        var uW = srFract(t * 0.35 + wIdx / 10);
        var wy = flow > 0 ? H * (0.20 + uW * 0.58) : H * (0.78 - uW * 0.58);
        srDisk(ctx, W * 0.33 + Math.sin(wIdx * 2) * 14, wy, 4.5, "#e0f2fe", "#38bdf8", "#0284c7");
      }
      var turgor = 0.55 + (1 - a) * 0.45 * (0.7 + c * 0.3);
      srPanel(ctx, W * 0.62, H * 0.28, W * 0.24, H * 0.44, "rgba(21,128,61,0.22)", "#22c55e", 10);
      srEllipse(ctx, W * 0.74, H * 0.50, W * 0.095 * turgor, H * 0.17 * turgor, 0, "#38bdf8", 2.4);
      ui("Aquaporin", W * 0.33, H * 0.28, "#c7d2fe");
      ui(a > 0.6 ? "Plasmolysis" : "Turgid", W * 0.74, H * 0.78, "#6ee7b7");
      break;
    }
    case "enzyme": {
      var phFactor = Math.exp(-Math.pow((b - 0.50) / 0.26, 2));
      var subFactor = 0.35 + c * 0.65;
      var tCurve = Math.exp(-Math.pow((a - 0.52) / 0.24, 2));
      var rate = tCurve * phFactor * subFactor;
      var dock = Math.sin(t * (1.2 + rate * 2.4));
      srDisk(ctx, W * 0.32, H * 0.50, 44, "#a7f3d0", "#10b981", "#047857");
      srPanel(ctx, W * 0.34, H * 0.43, 28, 28, "#031214", "#34d399", 5);
      srDisk(ctx, W * 0.54 - Math.max(0, dock) * W * 0.14, H * 0.50, 15, "#fef08a", "#fbbf24", "#d97706");
      var prodCount = srRenderState.fastParticles ? 3 : 5;
      for (var ep = 0; ep < prodCount; ep++) {
        var uP = srFract(t * (0.25 + rate * 0.65) + ep / prodCount);
        srDisk(ctx, W * (0.24 - uP * 0.12), H * (0.48 + (ep - 1) * 0.05 * uP), 4.2, "#e0f2fe", "#38bdf8", "#0284c7");
      }
      srPanel(ctx, W * 0.64, H * 0.24, W * 0.25, H * 0.50, "rgba(15,23,42,0.7)", "rgba(52,211,153,0.4)", 8);
      ctx.strokeStyle = "rgba(52,211,153,0.28)"; ctx.lineWidth = 1.4; ctx.beginPath();
      for (var ec0 = 0; ec0 <= 24; ec0++) {
        var ux0 = ec0 / 24, ev0 = Math.exp(-Math.pow((ux0 - 0.52) / 0.24, 2));
        var gx0 = lerp(W * 0.67, W * 0.86, ux0), gy0 = H * 0.66 - ev0 * H * 0.30;
        if (ec0 === 0) ctx.moveTo(gx0, gy0); else ctx.lineTo(gx0, gy0);
      }
      ctx.stroke();
      ctx.strokeStyle = "#34d399"; ctx.lineWidth = 2.4; ctx.beginPath();
      for (var ec = 0; ec <= 24; ec++) {
        var ux = ec / 24, ev = Math.exp(-Math.pow((ux - 0.52) / 0.24, 2)) * phFactor * subFactor;
        var gxE = lerp(W * 0.67, W * 0.86, ux), gyE = H * 0.66 - ev * H * 0.30;
        if (ec === 0) ctx.moveTo(gxE, gyE); else ctx.lineTo(gxE, gyE);
      }
      ctx.stroke();
      var dotX = lerp(W * 0.67, W * 0.86, a), dotY = H * 0.66 - rate * H * 0.30;
      ctx.save(); ctx.setLineDash([2, 3]); ctx.strokeStyle = "rgba(251,191,36,0.45)";
      ctx.beginPath(); ctx.moveTo(W * 0.67, dotY); ctx.lineTo(dotX, dotY); ctx.lineTo(dotX, H * 0.66); ctx.stroke(); ctx.restore();
      srDisk(ctx, dotX, dotY, 5.5, "#fef08a", "#fbbf24", "#d97706");
      ui("E + S <-> ES -> E + P", W * 0.38, H * 0.78, "#6ee7b7");
      ui("v(T, pH)", W * 0.765, H * 0.29, "#a7f3d0");
      break;
    }
    case "photosynthesis": {
      srEllipse(ctx, W * 0.36, H * 0.52, W * 0.22, H * 0.23, 0, "#34d399", 2.6);
      for (var gr = 0; gr < 4; gr++) {
        srPanel(ctx, W * 0.25, H * (0.40 + gr * 0.06), 54, 12, "rgba(16,185,129,0.75)", "#6ee7b7", 4);
      }
      srArrow(ctx, W * 0.14, H * 0.22, W * 0.26, H * 0.40, "#fbbf24", 2.2, 6);
      for (var bIdx = 0; bIdx < 6; bIdx++) {
        srDisk(ctx, W * (0.34 + bIdx * 0.025), H * (0.50 - srFract(t * 0.45 + bIdx / 6) * 0.32), 5, "#e0f2fe", "#38bdf8", "#0284c7");
      }
      var calX = W * 0.76, calY = H * 0.52, calR = Math.min(W, H) * 0.14;
      srEllipse(ctx, calX, calY, calR, calR, 0, "#a78bfa", 2.2);
      var rotC = t * (0.8 + a * 1.4 + b * 0.8);
      for (var cc = 0; cc < 3; cc++) {
        var angCal = rotC + cc * Math.PI * 2 / 3;
        srDisk(ctx, calX + Math.cos(angCal) * calR, calY + Math.sin(angCal) * calR, 6.5, "#fef08a", "#fbbf24", "#d97706");
      }
      ui("Thylakoid", W * 0.36, H * 0.80, "#6ee7b7");
      ui("Calvin Cycle", calX, calY, "#ddd6fe");
      ui("O2", W * 0.44, H * 0.22, "#7dd3fc");
      break;
    }
    case "respiration": {
      srEllipse(ctx, W * 0.36, H * 0.52, W * 0.22, H * 0.19, 0, "#fb923c", 2.6);
      ctx.strokeStyle = "#fdba74"; ctx.lineWidth = 2; ctx.beginPath();
      for (var cr = 0; cr <= 12; cr++) {
        var cxR = W * (0.20 + (cr / 12) * 0.32), cyR = H * (0.52 + (cr % 2 ? -0.10 : 0.10));
        if (cr === 0) ctx.moveTo(cxR, cyR); else ctx.lineTo(cxR, cyR);
      }
      ctx.stroke();
      var atpX = W * 0.76, atpY = H * 0.50;
      srEllipse(ctx, atpX, atpY, 34, 34, 0, "#fbbf24", 2.2);
      for (var ap = 0; ap < 6; ap++) {
        var rotA = t * (1.2 + a * 1.6 + b * 0.9) + ap * Math.PI / 3;
        srDisk(ctx, atpX + Math.cos(rotA) * 34, atpY + Math.sin(rotA) * 34, 6.5, "#fef9c3", "#fbbf24", "#d97706");
      }
      ui("Cristae + Krebs", W * 0.36, H * 0.78, "#fdba74");
      ui("ATP Synthase", atpX, atpY, "#fef08a");
      break;
    }
    case "mitosis": {
      var phase = Math.min(1, srFract(t * (0.14 + a * 0.22)) * 1.15);
      var pinch = Math.max(0, (phase - 0.55) / 0.45);
      srEllipse(ctx, W * 0.5 - pinch * 36, H * 0.50, 96 - pinch * 18, 76, 0, "#34d399", 2.4);
      srEllipse(ctx, W * 0.5 + pinch * 36, H * 0.50, 96 - pinch * 18, 76, 0, "#34d399", 2.4);
      srDisk(ctx, W * 0.22, H * 0.50, 7, "#fef08a", "#fbbf24", "#d97706");
      srDisk(ctx, W * 0.78, H * 0.50, 7, "#fef08a", "#fbbf24", "#d97706");
      for (var ch = 0; ch < 4; ch++) {
        var cyCh = H * (0.35 + ch * 0.10), spread = (phase < 0.4 ? 4 : (phase - 0.4) * 110);
        ctx.strokeStyle = "rgba(125,211,252,0.32)"; ctx.lineWidth = 1.2;
        ctx.beginPath(); ctx.moveTo(W * 0.22, H * 0.50); ctx.lineTo(W * 0.5 - spread, cyCh); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(W * 0.78, H * 0.50); ctx.lineTo(W * 0.5 + spread, cyCh); ctx.stroke();
        srPanel(ctx, W * 0.5 - spread - 12, cyCh - 4, 14, 7, "#a78bfa", "#ddd6fe", 3);
        srPanel(ctx, W * 0.5 + spread - 2, cyCh - 4, 14, 7, "#38bdf8", "#bae6fd", 3);
      }
      ui("2n -> 2n + 2n", W * 0.5, H * 0.84, "#6ee7b7");
      break;
    }
    case "meiosis": {
      srEllipse(ctx, W * 0.30, H * 0.50, 74, 68, 0, "#34d399", 2.4);
      for (var bIdxM = 0; bIdxM < 2; bIdxM++) {
        var byM = H * (0.40 + bIdxM * 0.18);
        srPanel(ctx, W * 0.24, byM - 8, 22, 9, "#f43f5e", "#fecdd3", 3);
        srPanel(ctx, W * 0.24, byM + 2, 22, 9, "#38bdf8", "#bae6fd", 3);
        if (b > 0.25) {
          srPanel(ctx, W * 0.24 + 14, byM - 8, 8, 9, "#38bdf8", "#bae6fd", 2);
          srPanel(ctx, W * 0.24 + 14, byM + 2, 8, 9, "#f43f5e", "#fecdd3", 2);
        }
      }
      srArrow(ctx, W * 0.45, H * 0.50, W * 0.56, H * 0.50, "#fbbf24", 2.2, 7);
      for (var gm = 0; gm < 4; gm++) {
        var gxM = W * (0.66 + (gm % 2) * 0.14), gyM = H * (0.36 + Math.floor(gm / 2) * 0.26);
        srEllipse(ctx, gxM, gyM, 26, 26, 0, "#34d399", 2);
        srPanel(ctx, gxM - 8, gyM - 4, 16, 7, gm % 2 ? "#38bdf8" : "#f43f5e", "#e2e8f0", 3);
      }
      ui("Synapsis / Chiasma", W * 0.30, H * 0.78, "#fda4af");
      ui("4 Haploid (n)", W * 0.73, H * 0.78, "#6ee7b7");
      break;
    }
    case "dna-replication": {
      var helixL = W * 0.20, forkX = W * 0.44, rightX = W * 0.80, cyD = H * 0.48;
      var rungs = 12;
      for (var dr = 0; dr < rungs; dr++) {
        var uH = dr / (rungs - 1), hx = lerp(helixL, forkX, uH);
        var phH = uH * Math.PI * 2.4 + t * (0.9 + a * 0.8);
        var dy = Math.sin(phH) * 26;
        var isGC = (dr % 3 === 0) ? (b > 0.25) : (b > 0.72);
        ctx.strokeStyle = isGC ? "#fbbf24" : "#38bdf8";
        ctx.lineWidth = isGC ? 2.6 : 1.8;
        ctx.beginPath(); ctx.moveTo(hx, cyD - dy); ctx.lineTo(hx, cyD + dy); ctx.stroke();
      }
      ctx.lineWidth = 3.2; ctx.strokeStyle = "#2dd4bf"; ctx.beginPath();
      for (var s1 = 0; s1 <= 40; s1++) {
        var u1 = s1 / 40, sx1 = lerp(helixL, forkX, u1), sy1 = cyD + Math.sin(u1 * Math.PI * 2.4 + t * (0.9 + a * 0.8)) * 26;
        if (s1 === 0) ctx.moveTo(sx1, sy1); else ctx.lineTo(sx1, sy1);
      }
      ctx.stroke();
      ctx.strokeStyle = "#38bdf8"; ctx.beginPath();
      for (var s2 = 0; s2 <= 40; s2++) {
        var u2 = s2 / 40, sx2 = lerp(helixL, forkX, u2), sy2 = cyD - Math.sin(u2 * Math.PI * 2.4 + t * (0.9 + a * 0.8)) * 26;
        if (s2 === 0) ctx.moveTo(sx2, sy2); else ctx.lineTo(sx2, sy2);
      }
      ctx.stroke();
      ctx.strokeStyle = "#2dd4bf"; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(forkX, cyD); ctx.lineTo(rightX, cyD - H * 0.16); ctx.stroke();
      ctx.strokeStyle = "#34d399"; ctx.lineWidth = 2.6; ctx.beginPath(); ctx.moveTo(forkX + W * 0.04, cyD + 2); ctx.lineTo(rightX - W * 0.02, cyD - H * 0.13); ctx.stroke();
      ctx.strokeStyle = "#38bdf8"; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(forkX, cyD); ctx.lineTo(rightX, cyD + H * 0.16); ctx.stroke();
      for (var fk = 0; fk < 8; fk++) {
        var uF = (fk + 0.5) / 8, pxF = lerp(forkX + W * 0.05, rightX - W * 0.02, uF);
        var pyTop = lerp(cyD - 2, cyD - H * 0.145, uF), pyBot = lerp(cyD + 2, cyD + H * 0.145, uF);
        ctx.strokeStyle = "#34d399"; ctx.lineWidth = 1.6; ctx.beginPath(); ctx.moveTo(pxF, pyTop); ctx.lineTo(pxF, pyTop + 13); ctx.stroke();
        if (fk % 3 !== 2) {
          ctx.strokeStyle = "#c084fc"; ctx.lineWidth = 2.2; ctx.beginPath(); ctx.moveTo(pxF - 10, pyBot - 13); ctx.lineTo(pxF + 10, pyBot - 10); ctx.stroke();
          ctx.beginPath(); ctx.moveTo(pxF, pyBot); ctx.lineTo(pxF, pyBot - 11); ctx.stroke();
        }
      }
      srHalo(ctx, forkX, cyD, 24, "#22c55e", 0.38);
      srDisk(ctx, forkX, cyD, 15, "#bbf7d0", "#22c55e", "#15803d");
      srDisk(ctx, W * 0.61, cyD - H * 0.08, 9, "#a7f3d0", "#10b981", "#047857");
      ui("Helicase", forkX, cyD - 30, "#86efac");
      ui("5' -> 3'", W * 0.64, cyD - H * 0.19, "#6ee7b7");
      ui("Okazaki", W * 0.64, cyD + H * 0.21, "#e9d5ff");
      break;
    }
    case "transcription": {
      var tL = W * 0.18, tR = W * 0.82, cyT = H * 0.46;
      for (var sT = 0; sT <= 48; sT++) {
        var uT = sT / 48, xT = lerp(tL, tR, uT);
        var bub = Math.exp(-Math.pow((uT - 0.50) / 0.16, 2)) * 30;
        var yT1 = cyT - 12 - bub + Math.sin(uT * 18 + t) * (bub > 5 ? 2 : 12);
        var yT2 = cyT + 12 + bub - Math.sin(uT * 18 + t) * (bub > 5 ? 2 : 12);
        if (sT % 3 === 0) {
          if (bub < 6) {
            ctx.strokeStyle = "rgba(148,163,184,0.45)"; ctx.lineWidth = 1.6;
            ctx.beginPath(); ctx.moveTo(xT, yT1); ctx.lineTo(xT, yT2); ctx.stroke();
          } else {
            srDisk(ctx, xT, yT1, 3.8, "#bae6fd", "#38bdf8", "#0369a1");
            srDisk(ctx, xT, yT2, 3.8, "#a7f3d0", "#2dd4bf", "#0f766e");
          }
        }
        if (uT >= 0.34 && uT <= 0.70) {
          var myT = cyT + 20 + Math.pow((uT - 0.34) / 0.36, 1.3) * 42;
          srDisk(ctx, xT, myT, 4.5, "#fbcfe8", "#f472b6", "#be185d");
        }
      }
      srEllipse(ctx, W * 0.50, cyT, 46, 36, 0, "#a855f7", 3);
      ui("RNA Polymerase", W * 0.50, H * 0.24, "#e9d5ff");
      ui("mRNA (5' -> 3')", W * 0.54, H * 0.72, "#fbcfe8");
      break;
    }
    case "translation": {
      srPanel(ctx, W * 0.16, H * 0.55, W * 0.68, 9, "rgba(244,114,182,0.8)", "#fbcfe8", 4);
      srEllipse(ctx, W * 0.50, H * 0.46, 62, 40, 0, "#38bdf8", 2.8);
      srEllipse(ctx, W * 0.50, H * 0.61, 48, 22, 0, "#818cf8", 2.6);
      for (var trn = 0; trn < 3; trn++) {
        var txR = W * (0.43 + trn * 0.07);
        srPanel(ctx, txR - 8, H * 0.44, 16, 21, "rgba(251,191,36,0.85)", "#fef08a", 4);
        srDisk(ctx, txR, H * 0.40, 6, "#fef08a", "#fbbf24", "#d97706");
      }
      ctx.strokeStyle = "#34d399"; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(W * 0.50, H * 0.34);
      for (var aa = 1; aa <= 6; aa++) {
        var axA = W * 0.50 + Math.sin(aa * 1.1 + t) * 22, ayA = H * (0.34 - aa * 0.036);
        ctx.lineTo(axA, ayA);
      }
      ctx.stroke();
      ui("Ribosome (60S/40S)", W * 0.50, H * 0.72, "#bae6fd");
      ui("Polypeptide", W * 0.62, H * 0.22, "#6ee7b7");
      break;
    }
    case "operon-lac": {
      var lacOn = a >= 0.45 && (b <= 0.65 || c > 0.3);
      srPanel(ctx, W * 0.16, H * 0.46, W * 0.68, 12, "rgba(30,41,59,0.9)", "#475569", 5);
      var segs = [["lacI", 0.18, "#818cf8"], ["P", 0.29, "#34d399"], ["O", 0.39, "#f43f5e"], ["lacZ", 0.50, "#38bdf8"], ["lacY", 0.62, "#fbbf24"], ["lacA", 0.73, "#2dd4bf"]];
      for (var sg = 0; sg < segs.length; sg++) {
        srPanel(ctx, W * segs[sg][1], H * 0.44, W * 0.075, 16, segs[sg][2], "#fff", 4);
        ui(segs[sg][0], W * segs[sg][1] + W * 0.037, H * 0.38, "#e2e8f0");
      }
      if (!lacOn) {
        srDisk(ctx, W * 0.43, H * 0.45, 14, "#fecdd3", "#f43f5e", "#be123c");
        ui("Repressor Blocked (O)", W * 0.50, H * 0.66, "#fda4af");
      } else {
        var polX = W * (0.33 + srFract(t * 0.3) * 0.44);
        srDisk(ctx, polX, H * 0.45, 13, "#ddd6fe", "#a855f7", "#6b21a8");
        srDisk(ctx, W * 0.52, H * 0.63, 12, "#bae6fd", "#38bdf8", "#0369a1");
        srDisk(ctx, W * 0.64, H * 0.63, 12, "#fef08a", "#fbbf24", "#d97706");
        srDisk(ctx, W * 0.76, H * 0.63, 12, "#a7f3d0", "#34d399", "#047857");
        ui("ON: lacZ / lacY / lacA", W * 0.64, H * 0.72, "#6ee7b7");
      }
      break;
    }
    case "circulation": {
      var beatHz = 0.85 + a * 0.9;
      var qrsPulse = Math.exp(-Math.pow((srFract(t * beatHz) - 0.47) / 0.055, 2));
      var beat = 1 + qrsPulse * 0.17;
      var hX = W * 0.40, hY = H * 0.48;
      srEllipse(ctx, hX, H * 0.30, W * 0.16, H * 0.10, 0, "#38bdf8", 2.4);
      srEllipse(ctx, hX, H * 0.65, W * 0.19, H * 0.11, 0, "#f43f5e", 2.4);
      for (var bl = 0; bl < 6; bl++) {
        var uB = srFract(t * beatHz * 0.35 + bl / 6) * Math.PI * 2;
        srDisk(ctx, hX + Math.cos(uB) * W * 0.16, H * 0.30 + Math.sin(uB) * H * 0.10, 4, "#fff", Math.cos(uB) > 0 ? "#f43f5e" : "#38bdf8", "#0f172a");
        srDisk(ctx, hX + Math.cos(-uB) * W * 0.19, H * 0.65 + Math.sin(-uB) * H * 0.11, 4, "#fff", Math.cos(-uB) < 0 ? "#f43f5e" : "#38bdf8", "#0f172a");
      }
      srDisk(ctx, hX - 11, hY, 17 * beat, "#fecdd3", "#f43f5e", "#be123c");
      srDisk(ctx, hX + 11, hY, 15 * beat, "#bfdbfe", "#3b82f6", "#1d4ed8");
      ui("Pulmonary", hX, H * 0.29, "#7dd3fc");
      ui("Systemic", hX, H * 0.65, "#fda4af");
      srPanel(ctx, W * 0.64, H * 0.30, W * 0.24, H * 0.36, "rgba(15,23,42,0.78)", "rgba(52,211,153,0.45)", 8);
      ctx.strokeStyle = "#34d399"; ctx.lineWidth = 2.4; ctx.beginPath();
      for (var ecg = 0; ecg <= 48; ecg++) {
        var uxC = ecg / 48, phC = srFract(t * beatHz - (1 - uxC));
        var ampE = phC > 0.45 && phC < 0.50 ? 32 : phC > 0.50 && phC < 0.55 ? -14 : phC > 0.25 && phC < 0.34 ? 9 : phC > 0.64 && phC < 0.76 ? 11 : 0;
        var xEcg = lerp(W * 0.66, W * 0.86, uxC), yEcg = H * 0.52 - ampE;
        if (ecg === 0) ctx.moveTo(xEcg, yEcg); else ctx.lineTo(xEcg, yEcg);
      }
      ctx.stroke();
      ctx.fillStyle = "#a7f3d0"; ctx.beginPath(); ctx.arc(W * 0.86, H * 0.52 - (qrsPulse * 30), 3.8, 0, Math.PI * 2); ctx.fill();
      ui("ECG (P-QRS-T)", W * 0.76, H * 0.35, "#6ee7b7");
      break;
    }
    case "respiratory-lung": {
      var inf = 1 + (0.5 + 0.5 * Math.sin(t * (1.5 + a * 2.2))) * (0.07 + b * 0.14);
      srPanel(ctx, W * 0.34, H * 0.18, 16, H * 0.18, "rgba(148,163,184,0.65)", "#cbd5e1", 4);
      srEllipse(ctx, W * 0.27, H * 0.45, 32 * inf, 50 * inf, 0, "#f472b6", 2.5);
      srEllipse(ctx, W * 0.45, H * 0.45, 32 * inf, 50 * inf, 0, "#f472b6", 2.5);
      ctx.strokeStyle = "#ef4444"; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(W * 0.18, H * 0.69); ctx.quadraticCurveTo(W * 0.36, H * (0.61 + inf * 0.06), W * 0.54, H * 0.69); ctx.stroke();
      srEllipse(ctx, W * 0.77, H * 0.45, 46, 46, 0, "#fbcfe8", 2.4);
      srEllipse(ctx, W * 0.77, H * 0.61, 52, 14, 0, "#f43f5e", 2.4);
      ui("O2 -> RBC", W * 0.77, H * 0.30, "#7dd3fc");
      ui("Diaphragm", W * 0.36, H * 0.75, "#fca5a5");
      break;
    }
    case "reflex-arc": {
      srPanel(ctx, W * 0.42, H * 0.18, W * 0.16, H * 0.22, "rgba(148,163,184,0.35)", "#cbd5e1", 12);
      ctx.strokeStyle = "#38bdf8"; ctx.lineWidth = 2.6; ctx.beginPath(); ctx.moveTo(W * 0.18, H * 0.68); ctx.quadraticCurveTo(W * 0.32, H * 0.30, W * 0.48, H * 0.28); ctx.stroke();
      ctx.strokeStyle = "#34d399"; ctx.beginPath(); ctx.moveTo(W * 0.52, H * 0.28); ctx.quadraticCurveTo(W * 0.68, H * 0.30, W * 0.82, H * 0.68); ctx.stroke();
      var uR = srFract(t * (0.45 + a * 0.6));
      var rxR = uR < 0.5 ? lerp(W * 0.18, W * 0.50, uR * 2) : lerp(W * 0.50, W * 0.82, (uR - 0.5) * 2);
      var ryR = uR < 0.5 ? lerp(H * 0.68, H * 0.28, uR * 2) : lerp(H * 0.28, H * 0.68, (uR - 0.5) * 2);
      srHalo(ctx, rxR, ryR, 18, "#fbbf24", 0.5);
      srDisk(ctx, rxR, ryR, 7.5, "#fef08a", "#fbbf24", "#d97706");
      srDisk(ctx, W * 0.18, H * 0.68, 12, "#bae6fd", "#38bdf8", "#0369a1");
      srPanel(ctx, W * 0.76, H * 0.64, 36, 20, "rgba(244,63,94,0.8)", "#fecdd3", 6);
      ui("Spinal Cord", W * 0.50, H * 0.14, "#e2e8f0");
      ui("Receptor", W * 0.18, H * 0.76, "#7dd3fc");
      ui("Effector", W * 0.82, H * 0.76, "#6ee7b7");
      break;
    }
    case "genetics-selection":
    case "natural-selection":
    default: {
      var pCur = 0.1 + a * 0.8, s = b * 0.78, pSeries = [];
      for (var g = 0; g <= 24; g++) {
        pSeries.push(pCur);
        var qCur = 1 - pCur;
        pCur = Math.min(0.99, (pCur * pCur + pCur * qCur) / Math.max(0.15, 1 - s * qCur * qCur));
      }
      var genFloat = srFract(t * 0.12) * 24;
      var gLo = Math.floor(genFloat), gHi = Math.min(24, gLo + 1), gf = genFloat - gLo;
      var p1 = lerp(pSeries[gLo], pSeries[gHi], gf);
      var nAA = Math.round(p1 * p1 * 20), nAa = Math.round(2 * p1 * (1 - p1) * 20);
      for (var row = 0; row < 4; row++) {
        for (var col = 0; col < 5; col++) {
          var idx = row * 5 + col;
          var clr = idx < nAA ? "#34d399" : idx < nAA + nAa ? "#38bdf8" : "#fbbf24";
          srDisk(ctx, W * (0.18 + col * 0.085), H * (0.30 + row * 0.13), 10, "#fff", clr, "#0f172a");
        }
      }
      srPanel(ctx, W * 0.62, H * 0.22, W * 0.28, H * 0.56, "rgba(15,23,42,0.72)", "rgba(52,211,153,0.4)", 8);
      srGauge(ctx, W * 0.65, H * 0.31, W * 0.22, 9, p1 * p1, "#0f172a", "#34d399");
      srGauge(ctx, W * 0.65, H * 0.39, W * 0.22, 9, 2 * p1 * (1 - p1), "#0f172a", "#38bdf8");
      srGauge(ctx, W * 0.65, H * 0.47, W * 0.22, 9, (1 - p1) * (1 - p1), "#0f172a", "#fbbf24");
      var g0x = W * 0.65, g1x = W * 0.87, gyTop = H * 0.54, gyBot = H * 0.72;
      ctx.strokeStyle = "rgba(148,163,184,0.3)"; ctx.beginPath(); ctx.moveTo(g0x, gyTop); ctx.lineTo(g0x, gyBot); ctx.lineTo(g1x, gyBot); ctx.stroke();
      ctx.strokeStyle = "#34d399"; ctx.lineWidth = 2; ctx.beginPath();
      for (var k = 0; k <= 24; k++) {
        var xk = lerp(g0x, g1x, k / 24), yk = lerp(gyBot, gyTop, pSeries[k]);
        if (k === 0) ctx.moveTo(xk, yk); else ctx.lineTo(xk, yk);
      }
      ctx.stroke();
      ctx.strokeStyle = "#fbbf24"; ctx.lineWidth = 1.6; ctx.beginPath();
      for (k = 0; k <= 24; k++) {
        var xqk = lerp(g0x, g1x, k / 24), yqk = lerp(gyBot, gyTop, 1 - pSeries[k]);
        if (k === 0) ctx.moveTo(xqk, yqk); else ctx.lineTo(xqk, yqk);
      }
      ctx.stroke();
      var gCurX = lerp(g0x, g1x, genFloat / 24), gCurY = lerp(gyBot, gyTop, p1);
      ctx.fillStyle = "#a7f3d0"; ctx.beginPath(); ctx.arc(gCurX, gCurY, 4, 0, Math.PI * 2); ctx.fill();
      ui("p = " + p1.toFixed(2) + " | n = " + Math.round(genFloat), W * 0.76, H * 0.26, "#a7f3d0");
      ui("p(n) / q(n)", W * 0.76, H * 0.75, "#cbd5e1");
      break;
    }
  }
  ctx.restore();
}
