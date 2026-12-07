'use strict';

(function () {
  const { TAU, num, clamp, fract, mix, rand } = window.OmniLab.math;

  function normalized(lesson, values, index) {
    const param = lesson.params[index];
    if (!param) return 0.5;
    const fallback = num(param.value, num(param.min, 0));
    const span = num(param.max, fallback + 1) - num(param.min, 0);
    return clamp((num(values[index], fallback) - num(param.min, 0)) / (span || 1), 0, 1);
  }

  function initialValues(lesson, sim) {
    const values = sim.displayParams || sim.params;
    if (Array.isArray(values)) return values;
    return lesson.params.map(p => p.value);
  }

  function decorative(object) {
    object.userData.ignorePick = true;
    return object;
  }

  function setArrow(THREE, helper, from, to, headLen = 0.2, headWid = 0.12) {
    const start = from.isVector3 ? from : new THREE.Vector3(...from);
    const end = to.isVector3 ? to : new THREE.Vector3(...to);
    const dir = end.clone().sub(start);
    const len = dir.length();
    helper.position.copy(start);
    if (len > 0.015) {
      helper.visible = true;
      helper.setDirection(dir.normalize());
      helper.setLength(len, Math.min(headLen, len * 0.45), headWid);
    } else {
      helper.visible = false;
    }
  }

  function setLineEnd(lineObj, idx, x, y, z = 0) {
    const pos = lineObj.geometry.attributes.position;
    pos.setXYZ(idx, x, y, z);
    pos.needsUpdate = true;
  }

  function physicsLayout(overrides = {}) {
    return Object.assign({
      hideHud: true,
      scale: 1.0,
      position: [0, -0.05, 0],
      distance: 11.8,
      compactScale: 0.86,
      compactPosition: [0, -0.05, 0],
      compactDistance: 12.2,
      narrowScale: 0.72,
      narrowPosition: [0, 0.08, 0],
      narrowDistance: 13.0
    }, overrides);
  }

  function makeDialGauge(THREE, kit, key, accentColor = 0x38bdf8, radius = 0.52) {
    const group = kit.part(key, new THREE.Group());
    const rim = kit.mesh(new THREE.CylinderGeometry(radius, radius * 1.04, 0.14, 28), kit.standard(0x1e293b, 0.4, 0.45), key);
    rim.rotation.x = Math.PI / 2;
    const face = kit.mesh(new THREE.CircleGeometry(radius * 0.88, 28), new THREE.MeshBasicMaterial({ color: 0x091628 }), key);
    face.position.z = 0.075;
    group.add(rim, face);

    for (let i = -4; i <= 4; i++) {
      const a = (i / 4) * 1.95;
      const tick = kit.box(0.024, i % 2 === 0 ? 0.1 : 0.06, 0.02, i === 0 ? accentColor : 0x94a3b8, key);
      tick.position.set(Math.sin(a) * radius * 0.7, Math.cos(a) * radius * 0.7, 0.085);
      tick.rotation.z = -a;
      group.add(tick);
    }
    const pivot = new THREE.Group();
    pivot.position.z = 0.09;
    const needle = kit.box(0.028, radius * 0.68, 0.025, accentColor, key);
    needle.position.y = radius * 0.28;
    const cap = kit.sphere(0.055, 0xf8fafc, key, accentColor, 0.4, 12);
    pivot.add(needle, cap);
    group.add(pivot);
    return { group, pivot };
  }

  function makeBarMeter(kit, key, height, color) {
    const frame = kit.box(0.32, height + 0.1, 0.22, 0x0f1f33, key, 0.6, 0.2);
    frame.material.transparent = true;
    frame.material.opacity = 0.65;
    const fill = kit.mesh(new THREE.BoxGeometry(0.24, height, 0.24), kit.standard(color, 0.3, 0.15, color, 0.45), key);
    return { frame, fill, height };
  }

  function updateBarFill(bar, ratio, baseCenterY) {
    const r = clamp(ratio, 0.04, 1);
    bar.fill.scale.y = r;
    bar.fill.position.y = baseCenterY - bar.height * 0.5 + bar.height * 0.5 * r;
  }

  // 1. Free Fall & Bounce
  function srBuildFreeFallScene(THREE, lesson, sim) {
    const kit = srEarthSceneKit(THREE, lesson, sim, { accent: '#38bdf8', rimColor: 0x60a5fa, warmColor: 0xfbbf24 });
    kit.grid(9, 10, -2.05);

    const ground = kit.part('ground', new THREE.Group());
    const pad = kit.box(5.8, 0.24, 3.0, 0x1e293b, 'ground', 0.6, 0.25);
    pad.position.set(0, -1.96, 0);
    const sensorPlate = kit.box(1.65, 0.07, 1.65, 0x0ea5e9, 'ground', 0.3, 0.4);
    sensorPlate.position.set(0, -1.81, 0);
    const shockRing = kit.mesh(new THREE.RingGeometry(0.35, 0.55, 32), new THREE.MeshBasicMaterial({ color: 0x38bdf8, transparent: true, opacity: 0.7, side: THREE.DoubleSide }), 'ground');
    shockRing.rotation.x = -Math.PI / 2;
    shockRing.position.set(0, -1.76, 0);
    ground.add(pad, sensorPlate, shockRing);

    const tower = kit.part('tower', new THREE.Group());
    const mast = kit.box(0.16, 4.1, 0.16, 0x475569, 'tower', 0.4, 0.5);
    mast.position.set(-1.65, 0.12, 0);
    const releaseArm = kit.box(1.5, 0.1, 0.14, 0x64748b, 'tower', 0.4, 0.5);
    releaseArm.position.set(-0.92, 1.9, 0);
    const gateTop = kit.torus(0.46, 0.032, 0x22d3ee, 'tower', 0.85, 0x06b6d4);
    gateTop.rotation.x = Math.PI / 2;
    gateTop.position.set(0, 0.65, 0);
    const gateBot = kit.torus(0.46, 0.032, 0xf472b6, 'tower', 0.85, 0xdb2777);
    gateBot.rotation.x = Math.PI / 2;
    gateBot.position.set(0, -0.95, 0);
    tower.add(mast, releaseArm, gateTop, gateBot);
    for (let i = 0; i <= 8; i++) {
      const tick = kit.box(i % 2 === 0 ? 0.38 : 0.2, 0.035, 0.07, i % 2 === 0 ? 0x38bdf8 : 0x64748b, 'tower');
      tick.position.set(-1.38, -1.78 + i * 0.46, 0);
      tower.add(tick);
    }

    const ballGroup = kit.part('ball', new THREE.Group());
    const sphere = kit.sphere(0.3, 0x38bdf8, 'ball', 0x0284c7, 0.5, 28);
    const ballGlow = kit.glow(0x38bdf8, 1.45, 0.36);
    ballGroup.add(sphere, ballGlow);
    const velArrow = kit.arrow([0.45, 0, 0], [0.45, -0.8, 0], 0xfbbf24, 0.22, 0.12);
    decorative(velArrow);

    const strobeDots = [];
    for (let i = 0; i < 6; i++) {
      const s = kit.sphere(0.085, 0x7dd3fc, 'ball', 0x38bdf8, 0.35, 10);
      s.material.transparent = true;
      s.material.opacity = 0.28 + i * 0.06;
      s.position.set(-0.62, 0, -0.15);
      strobeDots.push(s);
    }

    const energyGroup = kit.part('energy', new THREE.Group());
    const peBar = makeBarMeter(kit, 'energy', 3.2, 0x38bdf8);
    peBar.frame.position.set(1.85, -0.2, 0);
    peBar.fill.position.set(1.85, -0.2, 0);
    const keBar = makeBarMeter(kit, 'energy', 3.2, 0xfbbf24);
    keBar.frame.position.set(2.35, -0.2, 0);
    keBar.fill.position.set(2.35, -0.2, 0);
    energyGroup.add(peBar.frame, peBar.fill, keBar.frame, keBar.fill);

    const values = initialValues(lesson, sim);
    function update(time, state, delta, controls, ctx) {
      const cur = state.displayParams || state.params || values;
      const hNorm = normalized(lesson, cur, 0);
      const e = clamp(num(cur[1], 0.8), 0.2, 0.95);
      const g = clamp(num(cur[2], 9.8), 1.6, 25);
      const speedScale = Math.sqrt(g / 9.8);
      const ff = srPhysicsFreeFallState(ctx.motionTime, speedScale, e);
      const yNorm = ff.yNorm;
      const velY = ff.velNorm;
      const flash = ff.flash;

      const maxY = mix(-0.2, 1.85, hNorm);
      const minY = -1.48;
      const ballY = mix(minY, maxY, yNorm);
      releaseArm.position.y = maxY;
      ballGroup.position.set(0, ballY, 0);
      setArrow(THREE, velArrow, [0.45, ballY, 0.15], [0.45, ballY + velY * 0.85, 0.15]);

      const squash = !ff.settled && ballY < minY + 0.08 ? 0.18 : 0;
      sphere.scale.set(1 + squash, 1 - squash, 1 + squash);
      shockRing.scale.setScalar(0.5 + flash * 1.5);
      shockRing.material.opacity = flash * 0.75;

      const keRatio = clamp((velY * velY) / 1.96, 0.02, 1);
      const peRatio = clamp((ballY - minY) / Math.max(0.4, maxY - minY), 0.02, 1);
      updateBarFill(peBar, peRatio, -0.2);
      updateBarFill(keBar, keRatio, -0.2);

      strobeDots.forEach((dot, i) => {
        const u = i / 5;
        dot.position.y = mix(maxY, minY, u * u);
      });

      ctx.finish(physicsLayout());
    }

    return kit.api(update, [
      { key: 'ball', point: () => ballGroup.localToWorld(new THREE.Vector3(0, 0.32, 0)) },
      { key: 'tower', point: () => tower.localToWorld(new THREE.Vector3(-1.45, 0.8, 0)) },
      { key: 'ground', point: () => ground.localToWorld(new THREE.Vector3(0, -1.85, 0)) },
      { key: 'energy', point: () => energyGroup.localToWorld(new THREE.Vector3(2.1, 0.9, 0)) }
    ]);
  }

  // 2. Projectile Motion
  function srBuildProjectileScene(THREE, lesson, sim) {
    const kit = srEarthSceneKit(THREE, lesson, sim, { accent: '#38bdf8', rimColor: 0x38bdf8, warmColor: 0xf59e0b });
    kit.grid(10, 12, -1.65);

    const floor = kit.box(7.2, 0.16, 2.4, 0x1e293b, 'target', 0.65, 0.2);
    floor.position.set(0, -1.58, 0);

    const launcher = kit.part('launcher', new THREE.Group());
    const platform = kit.box(1.0, 0.3, 0.9, 0x334155, 'launcher', 0.5, 0.3);
    const cannonPivot = new THREE.Group();
    const barrel = kit.cylinder(0.14, 0.2, 1.05, 0x60a5fa, 'launcher');
    barrel.rotation.z = -Math.PI / 2;
    barrel.position.set(0.42, 0, 0);
    const wheelL = kit.cylinder(0.24, 0.24, 0.08, 0x94a3b8, 'launcher', 18);
    wheelL.rotation.x = Math.PI / 2;
    wheelL.position.z = 0.28;
    const wheelR = wheelL.clone();
    wheelR.position.z = -0.28;
    cannonPivot.add(barrel, wheelL, wheelR);
    launcher.add(platform, cannonPivot);

    const trajectory = kit.part('trajectory', new THREE.Group());
    const arcPts = [];
    for (let i = 0; i <= 40; i++) arcPts.push(new THREE.Vector3(i * 0.1, 0, 0));
    const arcGeo = new THREE.BufferGeometry().setFromPoints(arcPts);
    const arcLine = new THREE.Line(arcGeo, new THREE.LineBasicMaterial({ color: 0x38bdf8, transparent: true, opacity: 0.85 }));
    const apexBeacon = kit.sphere(0.13, 0x34d399, 'trajectory', 0x10b981, 0.7, 16);
    trajectory.add(arcLine, apexBeacon);

    const projectile = kit.part('projectile', new THREE.Group());
    const ball = kit.sphere(0.22, 0xfbbf24, 'projectile', 0xf59e0b, 0.6, 22);
    const glow = kit.glow(0xfbbf24, 1.25, 0.4);
    projectile.add(ball, glow);
    const vxArrow = kit.arrow([0, 0, 0], [0.8, 0, 0], 0x34d399, 0.18, 0.1);
    const vyArrow = kit.arrow([0, 0, 0], [0, 0.8, 0], 0xf472b6, 0.18, 0.1);
    decorative(vxArrow);
    decorative(vyArrow);

    const target = kit.part('target', new THREE.Group());
    const targetRing = kit.torus(0.36, 0.05, 0xf43f5e, 'target', 0.9, 0xe11d48);
    targetRing.rotation.x = Math.PI / 2;
    targetRing.position.set(2.0, -1.46, 0);
    target.add(targetRing);

    const values = initialValues(lesson, sim);
    function update(time, state, delta, controls, ctx) {
      const cur = state.displayParams || state.params || values;
      const v0 = clamp(num(cur[0], 20), 5, 40);
      const ang = clamp(num(cur[1], 45), 15, 75) * Math.PI / 180;
      const h0 = clamp(num(cur[2], 2), 0, 20);
      const g = 9.81;
      const vx0 = v0 * Math.cos(ang);
      const vy0 = v0 * Math.sin(ang);
      const tFlight = (vy0 + Math.sqrt(vy0 * vy0 + 2 * g * h0)) / g;
      const scale = 5.4 / 170.0;
      const baseY = -1.42;
      const startY = baseY + h0 * 0.075;

      launcher.position.set(-2.95, baseY + h0 * 0.0375, 0);
      platform.scale.y = Math.max(0.4, 1 + h0 * 0.25);
      cannonPivot.position.y = h0 * 0.0375 + 0.12;
      cannonPivot.rotation.z = ang;

      const posAttr = arcGeo.attributes.position;
      let peakX = -2.95;
      let peakY = startY;
      for (let i = 0; i <= 40; i++) {
        const tt = (i / 40) * tFlight;
        const x = clamp(-2.95 + vx0 * tt * scale, -3.2, 3.4);
        const y = startY + (vy0 * tt - 0.5 * g * tt * tt) * scale;
        posAttr.setXYZ(i, x, y, 0);
        if (y > peakY) {
          peakY = y;
          peakX = x;
        }
      }
      posAttr.needsUpdate = true;
      apexBeacon.position.set(peakX, peakY, 0);

      const landX = clamp(-2.95 + vx0 * tFlight * scale, -2.5, 3.25);
      targetRing.position.set(landX, -1.46, 0);

      const flightDur = clamp(tFlight * 0.72, 1.9, 4.2);
      const bouncePeakScale = Math.max(0.25, peakY - baseY);
      const vxVis = (landX - (-2.95)) / flightDur;
      const vyImpactVis = (4 * bouncePeakScale) / flightDur;
      const projState = srPhysicsProjectileState(
        ctx.motionTime,
        flightDur,
        startY - baseY,
        bouncePeakScale,
        0.48,
        vxVis,
        vyImpactVis,
        -2.95,
        landX,
        3.42,
        baseY,
        (u) => {
          const tt = u * tFlight;
          return {
            x: clamp(-2.95 + vx0 * tt * scale, -3.2, 3.4),
            y: Math.max(baseY, startY + (vy0 * tt - 0.5 * g * tt * tt) * scale),
            vy: vy0 - g * tt
          };
        }
      );
      const px = projState.x;
      const py = projState.y;
      projectile.position.set(px, py, 0);

      const inFlight = ctx.motionTime <= flightDur;
      const vxArrowLen = inFlight ? (vx0 / 35) * 1.15 : (projState.vx / Math.max(0.05, vxVis)) * (vx0 / 35) * 1.15;
      const vyArrowBase = (Math.sqrt(vy0 * vy0 + 2 * g * h0) / 35) * 1.15;
      const vyArrowLen = inFlight ? (projState.vy / 35) * 1.15 : (projState.vy / Math.max(0.1, vyImpactVis)) * vyArrowBase;
      setArrow(THREE, vxArrow, [px, py, 0.26], [px + vxArrowLen, py, 0.26]);
      setArrow(THREE, vyArrow, [px, py, 0.26], [px, py + vyArrowLen, 0.26]);

      ctx.finish(physicsLayout());
    }

    return kit.api(update, [
      { key: 'launcher', point: () => launcher.localToWorld(new THREE.Vector3(0.15, 0.3, 0)) },
      { key: 'trajectory', point: () => apexBeacon.localToWorld(new THREE.Vector3(0, 0.2, 0)) },
      { key: 'projectile', point: () => projectile.localToWorld(new THREE.Vector3(0, 0.25, 0)) },
      { key: 'target', point: () => targetRing.localToWorld(new THREE.Vector3(0, 0.15, 0)) }
    ]);
  }

  // 3. Inclined Plane Forces
  function srBuildInclineScene(THREE, lesson, sim) {
    const kit = srEarthSceneKit(THREE, lesson, sim, { accent: '#fbbf24', rimColor: 0x38bdf8, warmColor: 0xf97316 });
    kit.grid(9, 10, -1.75);

    const ramp = kit.part('ramp', new THREE.Group());
    const rampGroup = new THREE.Group();
    rampGroup.position.set(-2.5, -1.5, 0);
    const board = kit.box(5.8, 0.2, 1.9, 0x334155, 'ramp', 0.55, 0.25);
    board.position.set(2.9, 0, 0);
    rampGroup.add(board);
    ramp.add(rampGroup);

    const protArc = kit.mesh(new THREE.RingGeometry(0.95, 1.12, 24, 1, 0, Math.PI / 3), new THREE.MeshBasicMaterial({ color: 0x38bdf8, transparent: true, opacity: 0.6, side: THREE.DoubleSide }), 'ramp');
    protArc.position.set(-2.5, -1.48, 0.98);
    ramp.add(protArc);

    const block = kit.part('block', new THREE.Group());
    const boxMesh = kit.box(0.8, 0.56, 0.8, 0xf59e0b, 'block', 0.4, 0.2);
    block.add(boxMesh);
    rampGroup.add(block);

    const vectors = kit.part('vectors', new THREE.Group());
    const pArrow = kit.arrow([0, 0, 0], [0, -1, 0], 0xf43f5e, 0.2, 0.12);
    const pxArrow = kit.arrow([0, 0, 0], [1, 0, 0], 0xfbbf24, 0.2, 0.12);
    const nArrow = kit.arrow([0, 0, 0], [0, 1, 0], 0x38bdf8, 0.2, 0.12);
    const fArrow = kit.arrow([0, 0, 0], [-1, 0, 0], 0x34d399, 0.2, 0.12);
    vectors.add(pArrow, pxArrow, nArrow, fArrow);

    const sensor = kit.part('sensor', new THREE.Group());
    const stopper = kit.box(0.24, 0.5, 1.85, 0x06b6d4, 'sensor', 0.35, 0.45);
    stopper.position.set(5.7, 0.22, 0);
    sensor.add(stopper);
    rampGroup.add(sensor);

    const values = initialValues(lesson, sim);
    function update(time, state, delta, controls, ctx) {
      const cur = state.displayParams || state.params || values;
      const deg = clamp(num(cur[0], 30), 10, 60);
      const rad = (deg * Math.PI) / 180;
      const mu = clamp(num(cur[1], 0.15), 0, 0.6);
      const m = clamp(num(cur[2], 2), 1, 10);
      const net = Math.max(0, Math.sin(rad) - mu * Math.cos(rad));

      rampGroup.rotation.z = -rad;
      protArc.rotation.z = -rad;
      boxMesh.scale.setScalar(0.8 + (m / 10) * 0.45);

      const maxBlockX = 5.56 - 0.4 * boxMesh.scale.x;
      const inc = srPhysicsInclineState(ctx.motionTime, net, Math.max(0.5, maxBlockX - 1.0));
      block.position.set(1.0 + inc.dist, 0.12 + 0.28 * boxMesh.scale.y, 0);

      const wb = new THREE.Vector3();
      block.getWorldPosition(wb);
      const wScale = 0.85 + (m / 10) * 0.55;
      setArrow(THREE, pArrow, [wb.x, wb.y, wb.z + 0.48], [wb.x, wb.y - wScale, wb.z + 0.48]);
      setArrow(THREE, pxArrow, [wb.x, wb.y, wb.z + 0.5], [wb.x + Math.cos(rad) * Math.sin(rad) * wScale, wb.y - Math.sin(rad) * Math.sin(rad) * wScale, wb.z + 0.5]);
      setArrow(THREE, nArrow, [wb.x, wb.y, wb.z + 0.48], [wb.x + Math.sin(rad) * Math.cos(rad) * wScale, wb.y + Math.cos(rad) * Math.cos(rad) * wScale, wb.z + 0.48]);
      const fLen = Math.min(Math.sin(rad), mu * Math.cos(rad)) * wScale + 0.16;
      setArrow(THREE, fArrow, [wb.x, wb.y, wb.z + 0.5], [wb.x - Math.cos(rad) * fLen, wb.y + Math.sin(rad) * fLen, wb.z + 0.5]);

      ctx.finish(physicsLayout());
    }

    return kit.api(update, [
      { key: 'ramp', point: () => rampGroup.localToWorld(new THREE.Vector3(2.8, 0, 0)) },
      { key: 'block', point: () => block.localToWorld(new THREE.Vector3(0, 0.35, 0)) },
      { key: 'vectors', point: () => block.localToWorld(new THREE.Vector3(0.5, 0.9, 0.4)) },
      { key: 'sensor', point: () => stopper.localToWorld(new THREE.Vector3(0, 0.25, 0)) }
    ]);
  }

  // 4. Circular Motion & Centripetal Force
  function srBuildCircularScene(THREE, lesson, sim) {
    const kit = srEarthSceneKit(THREE, lesson, sim, { accent: '#38bdf8', rimColor: 0x22d3ee, warmColor: 0xfbbf24 });
    kit.grid(9, 10, -1.65);

    const center = kit.part('center', new THREE.Group());
    const pedestal = kit.cylinder(0.32, 0.44, 0.8, 0x334155, 'center', 24);
    pedestal.position.y = -0.35;
    const hub = kit.sphere(0.24, 0x38bdf8, 'center', 0x0284c7, 0.45, 20);
    center.add(pedestal, hub);

    const orbit = kit.part('orbit', new THREE.Group());
    const ring = kit.torus(2.1, 0.045, 0x38bdf8, 'orbit', 0.8, 0x0284c7);
    ring.rotation.x = Math.PI / 2;
    const sweepRing = kit.mesh(new THREE.RingGeometry(0.15, 2.1, 36), new THREE.MeshBasicMaterial({ color: 0x0ea5e9, transparent: true, opacity: 0.12, side: THREE.DoubleSide }), 'orbit');
    sweepRing.rotation.x = Math.PI / 2;
    orbit.add(ring, sweepRing);

    const tether = kit.line([[0, 0, 0], [2.1, 0, 0]], 0xa5f3fc, 0.9);
    decorative(tether);

    const mass = kit.part('mass', new THREE.Group());
    const bob = kit.sphere(0.28, 0xfbbf24, 'mass', 0xd97706, 0.55, 24);
    const bobGlow = kit.glow(0xfbbf24, 1.1, 0.35);
    mass.add(bob, bobGlow);

    const vectors = kit.part('vectors', new THREE.Group());
    const velArrow = kit.arrow([0, 0, 0], [0, 0, 1], 0x34d399, 0.22, 0.13);
    const cenArrow = kit.arrow([0, 0, 0], [-1, 0, 0], 0xf43f5e, 0.22, 0.13);
    vectors.add(velArrow, cenArrow);

    const values = initialValues(lesson, sim);
    function update(time, state, delta, controls, ctx) {
      const cur = state.displayParams || state.params || values;
      const r = mix(1.0, 2.75, normalized(lesson, cur, 0));
      const w = clamp(num(cur[1], 2.5), 0.5, 6);
      const m = clamp(num(cur[2], 1.5), 0.5, 5);
      const angle = ctx.motionTime * w * 0.62;

      ring.scale.setScalar(r / 2.1);
      sweepRing.scale.setScalar(r / 2.1);
      bob.scale.setScalar(0.8 + (m / 5) * 0.45);
      const mx = Math.cos(angle) * r;
      const mz = Math.sin(angle) * r;
      mass.position.set(mx, 0, mz);
      setLineEnd(tether, 1, mx, 0, mz);

      const vLen = 0.55 + (w * r) / 13;
      setArrow(THREE, velArrow, [mx, 0.28, mz], [mx - Math.sin(angle) * vLen, 0.28, mz + Math.cos(angle) * vLen]);
      const fcLen = clamp(0.45 + (m * w * w * r) / 48, 0.45, 1.9);
      setArrow(THREE, cenArrow, [mx, 0, mz], [mx - Math.cos(angle) * fcLen, 0, mz - Math.sin(angle) * fcLen]);

      ctx.finish(physicsLayout());
    }

    return kit.api(update, [
      { key: 'center', point: () => new THREE.Vector3(0, 0.25, 0) },
      { key: 'orbit', point: () => new THREE.Vector3(-1.4, 0, 1.4) },
      { key: 'mass', point: () => mass.localToWorld(new THREE.Vector3(0, 0.3, 0)) },
      { key: 'vectors', point: () => mass.localToWorld(new THREE.Vector3(0.4, 0.4, 0.4)) }
    ]);
  }

  // 5. Momentum Collisions
  function srBuildCollisionScene(THREE, lesson, sim) {
    const kit = srEarthSceneKit(THREE, lesson, sim, { accent: '#34d399', rimColor: 0x38bdf8, warmColor: 0xf59e0b });
    const track = kit.part('track', new THREE.Group());
    const rail = kit.box(7.2, 0.22, 1.45, 0x1e293b, 'track', 0.45, 0.4);
    rail.position.set(0, -1.0, 0);
    track.add(rail);
    for (let i = -3; i <= 3; i++) {
      const tick = kit.box(0.05, 0.04, 1.38, 0x38bdf8, 'track');
      tick.position.set(i * 1.0, -0.88, 0);
      track.add(tick);
    }

    const cart1 = kit.part('cart1', new THREE.Group());
    const body1 = kit.box(0.95, 0.56, 0.82, 0x38bdf8, 'cart1', 0.35, 0.25);
    const weights = [];
    for (let i = 0; i < 4; i++) {
      const wPlate = kit.box(0.75, 0.11, 0.64, 0x0284c7, 'cart1', 0.3, 0.5);
      wPlate.position.y = 0.34 + i * 0.13;
      cart1.add(wPlate);
      weights.push(wPlate);
    }
    cart1.add(body1);

    const cart2 = kit.part('cart2', new THREE.Group());
    const body2 = kit.box(0.95, 0.56, 0.82, 0xfbbf24, 'cart2', 0.35, 0.25);
    const springBumper = kit.torus(0.22, 0.04, 0x94a3b8, 'cart2', 0.9);
    springBumper.rotation.y = Math.PI / 2;
    springBumper.position.x = -0.52;
    cart2.add(body2, springBumper);

    const spark = kit.glow(0xffffff, 1.5, 0);
    spark.position.set(0, -0.5, 0.5);
    decorative(spark);

    const momentum = kit.part('momentum', new THREE.Group());
    const p1Bar = makeBarMeter(kit, 'momentum', 2.0, 0x38bdf8);
    p1Bar.frame.position.set(-1.3, 1.15, -0.3);
    p1Bar.fill.position.set(-1.3, 1.15, -0.3);
    const p2Bar = makeBarMeter(kit, 'momentum', 2.0, 0xfbbf24);
    p2Bar.frame.position.set(1.3, 1.15, -0.3);
    p2Bar.fill.position.set(1.3, 1.15, -0.3);
    momentum.add(p1Bar.frame, p1Bar.fill, p2Bar.frame, p2Bar.fill);

    const v1Arr = kit.arrow([0, 0, 0], [1, 0, 0], 0x38bdf8, 0.2, 0.12);
    const v2Arr = kit.arrow([0, 0, 0], [1, 0, 0], 0xfbbf24, 0.2, 0.12);
    decorative(v1Arr);
    decorative(v2Arr);

    const values = initialValues(lesson, sim);
    function update(time, state, delta, controls, ctx) {
      const cur = state.displayParams || state.params || values;
      const m1 = clamp(num(cur[0], 2), 1, 8);
      const e = clamp(num(cur[1], 1), 0, 1);
      const v1i = clamp(num(cur[2], 4), 1, 8);
      const m2 = 2;
      const plateCount = Math.ceil((m1 / 8) * 4);
      weights.forEach((w, i) => { w.visible = i < plateCount; });

      const v1VisScale = 0.55;
      const col = srPhysicsCollisionState(ctx.motionTime, m1, m2, e, v1i * v1VisScale, 0, -2.7, 0.55, -3.05, 3.05, 1.06);
      const x1 = col.x1;
      const x2 = col.x2;
      const curV1 = col.v1 / v1VisScale;
      const curV2 = col.v2 / v1VisScale;
      spark.position.x = col.impactX;
      spark.material.opacity = col.impactAge >= 0 ? Math.max(0, 1 - col.impactAge * 3.5) * 0.85 : 0;
      cart1.position.set(x1, -0.58, 0);
      cart2.position.set(x2, -0.58, 0);

      setArrow(THREE, v1Arr, [x1, -0.15, 0.5], [x1 + curV1 * 0.16, -0.15, 0.5]);
      setArrow(THREE, v2Arr, [x2, -0.15, 0.5], [x2 + curV2 * 0.16, -0.15, 0.5]);
      const pTot = Math.max(1, m1 * v1i);
      updateBarFill(p1Bar, Math.abs(m1 * curV1) / pTot, 1.15);
      updateBarFill(p2Bar, Math.abs(m2 * curV2) / pTot, 1.15);

      ctx.finish(physicsLayout());
    }

    return kit.api(update, [
      { key: 'track', point: () => new THREE.Vector3(0, -1.0, 0) },
      { key: 'cart1', point: () => cart1.localToWorld(new THREE.Vector3(0, 0.55, 0)) },
      { key: 'cart2', point: () => cart2.localToWorld(new THREE.Vector3(0, 0.45, 0)) },
      { key: 'momentum', point: () => new THREE.Vector3(0, 1.85, -0.3) }
    ]);
  }

  // 6. Hydrostatic Pressure & Connected Vessels
  function srBuildHydrostaticScene(THREE, lesson, sim) {
    const kit = srEarthSceneKit(THREE, lesson, sim, { accent: '#38bdf8', rimColor: 0x22d3ee, warmColor: 0x34d399 });
    const vessels = kit.part('vessels', new THREE.Group());
    const glassMat = new THREE.MeshPhysicalMaterial({ color: 0x93c5fd, transparent: true, opacity: 0.25, roughness: 0.12, side: THREE.DoubleSide });
    const leftWall = kit.mesh(new THREE.CylinderGeometry(0.66, 0.66, 3.1, 24, 1, true), glassMat, 'vessels');
    leftWall.position.set(-1.75, 0, 0);
    const midWall = kit.mesh(new THREE.CylinderGeometry(0.32, 0.32, 3.3, 20, 1, true), glassMat, 'vessels');
    midWall.position.set(-0.2, 0, 0);
    midWall.rotation.z = -0.22;
    const rightWall = kit.mesh(new THREE.CylinderGeometry(0.4, 0.4, 3.1, 22, 1, true), glassMat, 'vessels');
    rightWall.position.set(1.25, 0, 0);
    const bridgeWall = kit.mesh(new THREE.CylinderGeometry(0.24, 0.24, 3.1, 16, 1, true), glassMat, 'vessels');
    bridgeWall.rotation.z = Math.PI / 2;
    bridgeWall.position.set(-0.25, -1.35, 0);
    vessels.add(leftWall, midWall, rightWall, bridgeWall);

    const fluid = kit.part('fluid', new THREE.Group());
    const liqMat = kit.standard(0x0ea5e9, 0.2, 0.1, 0x0284c7, 0.4);
    liqMat.transparent = true;
    liqMat.opacity = 0.78;
    const lLiq = kit.mesh(new THREE.CylinderGeometry(0.61, 0.61, 2.2, 24), liqMat, 'fluid');
    lLiq.position.set(-1.75, -0.45, 0);
    const mLiq = kit.mesh(new THREE.CylinderGeometry(0.28, 0.28, 2.3, 18), liqMat, 'fluid');
    mLiq.position.set(-0.28, -0.45, 0);
    mLiq.rotation.z = -0.22;
    const rLiq = kit.mesh(new THREE.CylinderGeometry(0.36, 0.36, 2.2, 22), liqMat, 'fluid');
    rLiq.position.set(1.25, -0.45, 0);
    const bLiq = kit.mesh(new THREE.CylinderGeometry(0.2, 0.2, 3.1, 16), liqMat, 'fluid');
    bLiq.rotation.z = Math.PI / 2;
    bLiq.position.set(-0.25, -1.35, 0);
    fluid.add(lLiq, mLiq, rLiq, bLiq);

    const probe = kit.part('probe', new THREE.Group());
    const sensor = kit.sphere(0.18, 0xfbbf24, 'probe', 0xf59e0b, 0.6, 18);
    const stem = kit.cylinder(0.032, 0.032, 2.5, 0x94a3b8, 'probe');
    stem.position.y = 1.25;
    probe.add(sensor, stem);

    const gauge = makeDialGauge(THREE, kit, 'gauge', 0x38bdf8, 0.56);
    gauge.group.position.set(2.45, 0.95, 0);

    const tube = kit.line([[-1.75, 1.55, 0], [2.45, 0.95, 0]], 0x94a3b8, 0.7);
    decorative(tube);

    const values = initialValues(lesson, sim);
    function update(time, state, delta, controls, ctx) {
      const cur = state.displayParams || state.params || values;
      const hNorm = normalized(lesson, cur, 0);
      const rhoNorm = normalized(lesson, cur, 1);
      const p0Norm = normalized(lesson, cur, 2);

      glassMat.opacity = state.cutaway ? 0.12 : 0.26;
      const col = new THREE.Color(0x0ea5e9).lerp(new THREE.Color(0x34d399), rhoNorm);
      liqMat.color.copy(col);
      liqMat.emissive.copy(col);

      const probeY = mix(0.55, -1.25, hNorm);
      probe.position.set(-1.75, probeY, 0);
      sensor.scale.setScalar(1 + hNorm * 0.25);
      setLineEnd(tube, 0, -1.75, probeY + 2.35, 0);

      const totalNorm = clamp(0.15 + hNorm * 0.65 + rhoNorm * 0.15 + p0Norm * 0.1, 0.05, 1);
      gauge.pivot.rotation.z = mix(1.9, -1.9, totalNorm);

      ctx.finish(physicsLayout());
    }

    return kit.api(update, [
      { key: 'vessels', point: () => new THREE.Vector3(-0.2, 0.9, 0) },
      { key: 'fluid', point: () => new THREE.Vector3(-1.75, -0.7, 0) },
      { key: 'probe', point: () => probe.localToWorld(new THREE.Vector3(0, 0, 0)) },
      { key: 'gauge', point: () => gauge.group.localToWorld(new THREE.Vector3(0, 0.5, 0)) }
    ]);
  }

  // 7. Harmonic Spring & Phasor Circle
  function srBuildSpringScene(THREE, lesson, sim) {
    const kit = srEarthSceneKit(THREE, lesson, sim, { accent: '#38bdf8', rimColor: 0x38bdf8, warmColor: 0xa78bfa });
    const mount = kit.box(2.2, 0.2, 1.0, 0x475569);
    mount.position.set(-0.65, 2.08, 0);
    decorative(mount);

    const spring = kit.part('spring', new THREE.Group());
    const coilPts = [];
    for (let i = 0; i <= 96; i++) {
      const u = i / 96;
      const a = u * Math.PI * 2 * 10;
      coilPts.push(new THREE.Vector3(Math.cos(a) * 0.34, -u * 2.2, Math.sin(a) * 0.34));
    }
    const coilMat = kit.standard(0x7dd3fc, 0.3, 0.5, 0x0284c7, 0.35);
    const coilMesh = kit.mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(coilPts), 84, 0.045, 6, false), coilMat, 'spring');
    coilMesh.position.set(-0.65, 1.98, 0);
    spring.add(coilMesh);

    const mass = kit.part('mass', new THREE.Group());
    const block = kit.box(0.95, 0.72, 0.95, 0xf59e0b, 'mass', 0.38, 0.2);
    mass.add(block);
    const forceArrow = kit.arrow([0, 0, 0], [0, 1, 0], 0x34d399, 0.2, 0.12);
    decorative(forceArrow);

    const ruler = kit.part('ruler', new THREE.Group());
    const rulerCol = kit.box(0.12, 3.3, 0.12, 0x475569, 'ruler');
    rulerCol.position.set(-2.1, -0.3, 0);
    ruler.add(rulerCol);
    for (let i = -4; i <= 4; i++) {
      const tick = kit.box(i === 0 ? 0.55 : 0.24, 0.035, 0.06, i === 0 ? 0xfbbf24 : 0x64748b, 'ruler');
      tick.position.set(-1.92, -0.3 + i * 0.32, 0);
      ruler.add(tick);
    }

    const phasor = kit.part('phasor', new THREE.Group());
    phasor.position.set(1.75, -0.3, 0);
    const phCircle = kit.torus(0.95, 0.032, 0xa78bfa, 'phasor', 0.8, 0x7c3aed);
    const phBead = kit.sphere(0.13, 0x38bdf8, 'phasor', 0x0284c7, 0.65, 14);
    const phRadius = kit.line([[0, 0, 0], [0.95, 0, 0]], 0xfbbf24, 0.9, 'phasor');
    phasor.add(phCircle, phBead, phRadius);

    const projLine = kit.line([[-0.65, -0.3, 0], [1.75, -0.3, 0]], 0x7dd3fc, 0.45, '', true);
    decorative(projLine);

    const values = initialValues(lesson, sim);
    function update(time, state, delta, controls, ctx) {
      const cur = state.displayParams || state.params || values;
      const k = clamp(num(cur[0], 40), 10, 120);
      const m = clamp(num(cur[1], 1), 0.2, 4);
      const ampCm = clamp(num(cur[2], 8), 2, 15);
      const w = Math.sqrt(k / m);
      const staticDrop = clamp((m * 9.81) / k, 0.05, 1.2) * 0.48;
      const ampVis = mix(0.24, 0.85, (ampCm - 2) / 13);
      const phase = ctx.motionTime * w * 0.45;
      const disp = Math.cos(phase) * ampVis;
      const eqY = -0.25 - staticDrop * 0.28;
      const massY = eqY + disp;

      const coilLen = clamp(1.98 - (massY + 0.36), 0.75, 3.2);
      coilMesh.scale.y = coilLen / 2.2;
      mass.position.set(-0.65, massY, 0);
      mass.scale.setScalar(0.85 + (m / 4) * 0.32);
      setArrow(THREE, forceArrow, [-0.65 + 0.68, massY, 0], [-0.65 + 0.68, massY - disp * 1.15, 0]);

      const px = Math.sin(phase) * ampVis;
      phCircle.scale.setScalar(ampVis / 0.95);
      phasor.position.y = eqY;
      phBead.position.set(px, disp, 0);
      setLineEnd(phRadius, 1, px, disp, 0);
      setLineEnd(projLine, 0, -0.65, massY, 0);
      setLineEnd(projLine, 1, 1.75 + px, massY, 0);

      ctx.finish(physicsLayout());
    }

    return kit.api(update, [
      { key: 'spring', point: () => new THREE.Vector3(-0.65, 1.1, 0) },
      { key: 'mass', point: () => mass.localToWorld(new THREE.Vector3(0, 0, 0)) },
      { key: 'ruler', point: () => new THREE.Vector3(-2.1, -0.3, 0) },
      { key: 'phasor', point: () => phasor.localToWorld(new THREE.Vector3(0, 0.85, 0)) }
    ]);
  }

  // 8. Simple Pendulum
  function srBuildPendulumScene(THREE, lesson, sim) {
    const kit = srEarthSceneKit(THREE, lesson, sim, { accent: '#a78bfa', rimColor: 0x38bdf8, warmColor: 0xfbbf24 });
    const stand = kit.box(2.8, 0.16, 1.0, 0x475569);
    stand.position.set(-0.35, 2.08, 0);
    decorative(stand);

    const pivot = kit.part('pivot', new THREE.Group());
    pivot.position.set(-0.35, 1.98, 0);
    const protArc = kit.mesh(new THREE.RingGeometry(0.65, 0.78, 28, 1, -Math.PI * 0.75, Math.PI * 0.5), new THREE.MeshBasicMaterial({ color: 0xa78bfa, transparent: true, opacity: 0.6, side: THREE.DoubleSide }), 'pivot');
    pivot.add(protArc);

    const swingPivot = new THREE.Group();
    pivot.add(swingPivot);

    const wire = kit.part('wire', new THREE.Group());
    const arm = kit.cylinder(0.032, 0.032, 2.6, 0x94a3b8, 'wire');
    arm.position.y = -1.3;
    wire.add(arm);
    swingPivot.add(wire);

    const bob = kit.part('bob', new THREE.Group());
    const sphere = kit.sphere(0.32, 0xa78bfa, 'bob', 0x7c3aed, 0.45, 24);
    bob.add(sphere);
    swingPivot.add(bob);

    const wVec = kit.arrow([0, 0, 0], [0, -1, 0], 0xf43f5e, 0.18, 0.1);
    const tVec = kit.arrow([0, 0, 0], [0, 1, 0], 0x38bdf8, 0.18, 0.1);
    decorative(wVec);
    decorative(tVec);

    const energy = kit.part('energy', new THREE.Group());
    const peBar = makeBarMeter(kit, 'energy', 2.8, 0xfbbf24);
    peBar.frame.position.set(1.85, 0, 0);
    peBar.fill.position.set(1.85, 0, 0);
    const keBar = makeBarMeter(kit, 'energy', 2.8, 0x34d399);
    keBar.frame.position.set(2.35, 0, 0);
    keBar.fill.position.set(2.35, 0, 0);
    energy.add(peBar.frame, peBar.fill, keBar.frame, keBar.fill);

    const values = initialValues(lesson, sim);
    function update(time, state, delta, controls, ctx) {
      const cur = state.displayParams || state.params || values;
      const len = clamp(num(cur[0], 1.5), 0.4, 4);
      const ampDeg = clamp(num(cur[1], 12), 4, 24);
      const g = clamp(num(cur[2], 9.8), 1.6, 15);
      const omega = Math.sqrt(g / len);
      const visLen = mix(1.4, 3.0, normalized(lesson, cur, 0));

      arm.scale.y = visLen / 2.6;
      arm.position.y = -visLen * 0.5;
      bob.position.y = -visLen;

      const phase = ctx.motionTime * omega * 0.85;
      const angle = ((ampDeg * Math.PI) / 180) * 1.55 * Math.cos(phase);
      swingPivot.rotation.z = angle;

      const wb = new THREE.Vector3();
      bob.getWorldPosition(wb);
      const wp = new THREE.Vector3();
      pivot.getWorldPosition(wp);
      setArrow(THREE, wVec, [wb.x, wb.y, wb.z + 0.3], [wb.x, wb.y - 0.85, wb.z + 0.3]);
      const dirUp = wp.clone().sub(wb).normalize();
      setArrow(THREE, tVec, [wb.x, wb.y, wb.z + 0.3], [wb.x + dirUp.x * 0.9, wb.y + dirUp.y * 0.9, wb.z + 0.3]);

      const cosRatio = Math.pow(Math.cos(phase), 2);
      updateBarFill(peBar, cosRatio, 0);
      updateBarFill(keBar, 1 - cosRatio, 0);

      ctx.finish(physicsLayout());
    }

    return kit.api(update, [
      { key: 'pivot', point: () => pivot.localToWorld(new THREE.Vector3(0, -0.35, 0)) },
      { key: 'wire', point: () => wire.localToWorld(new THREE.Vector3(0, -0.9, 0)) },
      { key: 'bob', point: () => bob.localToWorld(new THREE.Vector3(0, 0, 0)) },
      { key: 'energy', point: () => new THREE.Vector3(2.1, 1.0, 0) }
    ]);
  }

  // 9. Two-Source Wave Interference
  function srBuildInterferenceScene(THREE, lesson, sim) {
    const kit = srEarthSceneKit(THREE, lesson, sim, { accent: '#38bdf8', rimColor: 0x22d3ee, warmColor: 0x34d399 });

    const surfaceGroup = kit.part('surface', new THREE.Group());
    const tankFrame = kit.box(6.0, 0.6, 4.5, 0x0ea5e9, 'surface', 0.2, 0.1);
    tankFrame.material.transparent = true;
    tankFrame.material.opacity = 0.14;
    tankFrame.position.y = -0.35;
    surfaceGroup.add(tankFrame);

    const segX = 52;
    const segZ = 38;
    const surfGeo = new THREE.PlaneGeometry(5.8, 4.3, segX, segZ);
    surfGeo.rotateX(-Math.PI / 2);
    const surfColors = new Float32Array(surfGeo.attributes.position.count * 3);
    surfGeo.setAttribute('color', new THREE.BufferAttribute(surfColors, 3));
    const surfMat = new THREE.MeshStandardMaterial({
      vertexColors: true,
      roughness: 0.18,
      metalness: 0.35,
      side: THREE.DoubleSide
    });
    const surfMesh = kit.mesh(surfGeo, surfMat, 'surface');
    surfaceGroup.add(surfMesh);

    const sources = kit.part('sources', new THREE.Group());
    const gantry = kit.box(4.8, 0.12, 0.18, 0x475569, 'sources');
    gantry.position.set(0, 1.05, 0);
    const s1 = kit.sphere(0.16, 0xfbbf24, 'sources', 0xf59e0b, 0.8, 16);
    const rod1 = kit.cylinder(0.035, 0.035, 0.9, 0x94a3b8, 'sources');
    const s2 = kit.sphere(0.16, 0xfbbf24, 'sources', 0xf59e0b, 0.8, 16);
    const rod2 = kit.cylinder(0.035, 0.035, 0.9, 0x94a3b8, 'sources');
    sources.add(gantry, s1, rod1, s2, rod2);

    const antinodes = kit.part('antinodes', new THREE.Group());
    const centerGuide = kit.line([[0, 0.25, -2.0], [0, 0.25, 2.0]], 0x34d399, 0.75, 'antinodes', true);
    const leftHyp = kit.curve([[-0.4, 0.25, -1.8], [-0.25, 0.25, 0], [-0.4, 0.25, 1.8]], 0x7dd3fc, 0.025, 0.55, 'antinodes');
    const rightHyp = kit.curve([[0.4, 0.25, -1.8], [0.25, 0.25, 0], [0.4, 0.25, 1.8]], 0x7dd3fc, 0.025, 0.55, 'antinodes');
    antinodes.add(centerGuide, leftHyp, rightHyp);

    const buoy = kit.part('buoy', new THREE.Group());
    const buoyMesh = kit.sphere(0.2, 0xf43f5e, 'buoy', 0xe11d48, 0.65, 16);
    buoy.add(buoyMesh);

    const pos = surfGeo.attributes.position;
    const colAttr = surfGeo.attributes.color;
    const baseXZ = [];
    for (let i = 0; i < pos.count; i++) baseXZ.push([pos.getX(i), pos.getZ(i)]);
    const deepC = new THREE.Color(0x082f49);
    const midC = new THREE.Color(0x0ea5e9);
    const peakC = new THREE.Color(0xa5f3fc);
    const tmpC = new THREE.Color();

    const values = initialValues(lesson, sim);
    function update(time, state, delta, controls, ctx) {
      const cur = state.displayParams || state.params || values;
      const f = clamp(num(cur[0], 3), 1, 8);
      const sep = mix(0.6, 2.0, normalized(lesson, cur, 1));
      const vNorm = normalized(lesson, cur, 2);

      tankFrame.visible = !state.cutaway;
      const bobDip = Math.sin(ctx.motionTime * f * 3.2) * 0.08;
      s1.position.set(-sep, 0.14 + bobDip, 0);
      rod1.position.set(-sep, 0.6, 0);
      s2.position.set(sep, 0.14 + bobDip, 0);
      rod2.position.set(sep, 0.6, 0);

      const lambdaNorm = (0.4 + vNorm * 0.8) / Math.max(0.8, f * 0.35);
      const k = (2 * Math.PI) / clamp(lambdaNorm, 0.45, 2.2);
      const w = f * 3.0;
      for (let i = 0; i < pos.count; i++) {
        const x = baseXZ[i][0];
        const z = baseXZ[i][1];
        const r1 = Math.hypot(x + sep, z);
        const r2 = Math.hypot(x - sep, z);
        const y = ((Math.sin(k * r1 - w * ctx.motionTime) / (1 + r1 * 0.42)) + (Math.sin(k * r2 - w * ctx.motionTime) / (1 + r2 * 0.42))) * 0.28;
        pos.setY(i, y);
        const hT = clamp((y + 0.4) / 0.8, 0, 1);
        if (hT < 0.5) tmpC.copy(deepC).lerp(midC, hT * 2);
        else tmpC.copy(midC).lerp(peakC, (hT - 0.5) * 2);
        colAttr.setXYZ(i, tmpC.r, tmpC.g, tmpC.b);
      }
      pos.needsUpdate = true;
      colAttr.needsUpdate = true;
      surfGeo.computeVertexNormals();

      const buoyR = Math.hypot(sep, 1.35);
      buoy.position.set(0, (Math.sin(k * buoyR - w * ctx.motionTime) / (1 + buoyR * 0.42)) * 0.56 + 0.15, 1.35);

      ctx.finish(physicsLayout());
    }

    return kit.api(update, [
      { key: 'sources', point: () => s1.localToWorld(new THREE.Vector3(0, 0.35, 0)) },
      { key: 'surface', point: () => new THREE.Vector3(-1.4, 0.15, 0.8) },
      { key: 'antinodes', point: () => new THREE.Vector3(0, 0.25, -1.6) },
      { key: 'buoy', point: () => buoy.localToWorld(new THREE.Vector3(0, 0.25, 0)) }
    ]);
  }

  // 10. Sound Waves & Doppler Effect
  function srBuildDopplerScene(THREE, lesson, sim) {
    const kit = srEarthSceneKit(THREE, lesson, sim, { accent: '#38bdf8', rimColor: 0x38bdf8, warmColor: 0xf43f5e });
    kit.grid(10, 12, -1.2);

    const emitter = kit.part('emitter', new THREE.Group());
    const capsule = kit.cylinder(0.24, 0.24, 0.7, 0xfbbf24, 'emitter', 18);
    capsule.rotation.z = Math.PI / 2;
    const cone = kit.mesh(new THREE.ConeGeometry(0.24, 0.3, 18), kit.standard(0xf59e0b, 0.3, 0.3, 0xf59e0b, 0.6), 'emitter');
    cone.rotation.z = -Math.PI / 2;
    cone.position.x = 0.5;
    emitter.add(capsule, cone);

    const wavefronts = kit.part('wavefronts', new THREE.Group());
    const rings = [];
    for (let i = 0; i < 10; i++) {
      const ring = kit.torus(1, 0.028, 0x38bdf8, 'wavefronts', 0.8, 0x0284c7);
      ring.rotation.x = Math.PI / 2;
      wavefronts.add(ring);
      rings.push(ring);
    }

    const observerFront = kit.part('observerFront', new THREE.Group());
    const dishF = kit.mesh(new THREE.SphereGeometry(0.45, 18, 12, 0, Math.PI), kit.standard(0x34d399, 0.35, 0.3, 0x059669, 0.35), 'observerFront');
    dishF.rotation.y = -Math.PI / 2;
    observerFront.position.set(2.9, 0, 0);
    observerFront.add(dishF);

    const observerBack = kit.part('observerBack', new THREE.Group());
    const dishB = kit.mesh(new THREE.SphereGeometry(0.45, 18, 12, 0, Math.PI), kit.standard(0xf472b6, 0.35, 0.3, 0xdb2777, 0.35), 'observerBack');
    dishB.rotation.y = Math.PI / 2;
    observerBack.position.set(-2.9, 0, 0);
    observerBack.add(dishB);

    const values = initialValues(lesson, sim);
    function update(time, state, delta, controls, ctx) {
      const cur = state.displayParams || state.params || values;
      const fNorm = normalized(lesson, cur, 0);
      const vs = clamp(num(cur[1], 60), 0, 150);
      const c = clamp(num(cur[2], 340), 330, 360);
      const beta = clamp(vs / c, 0, 0.52);

      const phase = ctx.motionTime * (0.4 + beta * 1.1);
      const srcX = Math.sin(phase) * (0.3 + beta * 2.4);
      const dir = Math.cos(phase);
      emitter.position.set(srcX, 0, 0);
      emitter.rotation.y = dir >= 0 ? 0 : Math.PI;

      const rate = 0.25 + fNorm * 0.45;
      for (let i = 0; i < rings.length; i++) {
        const age = fract(ctx.motionTime * rate + i / rings.length);
        const emitX = srcX - dir * age * beta * 3.1;
        rings[i].position.set(emitX, 0, 0);
        rings[i].scale.setScalar(0.22 + age * 2.6);
        rings[i].material.opacity = (1 - age) * 0.85;
      }

      ctx.finish(physicsLayout());
    }

    return kit.api(update, [
      { key: 'emitter', point: () => emitter.localToWorld(new THREE.Vector3(0, 0.3, 0)) },
      { key: 'wavefronts', point: () => new THREE.Vector3(0, 0.1, 1.5) },
      { key: 'observerFront', point: () => observerFront.localToWorld(new THREE.Vector3(0, 0.4, 0)) },
      { key: 'observerBack', point: () => observerBack.localToWorld(new THREE.Vector3(0, 0.4, 0)) }
    ]);
  }

  // 11. Ideal Gas Kinetic Theory
  function srBuildIdealGasScene(THREE, lesson, sim) {
    const kit = srEarthSceneKit(THREE, lesson, sim, { accent: '#fb923c', rimColor: 0x38bdf8, warmColor: 0xf97316 });

    const chamber = kit.part('chamber', new THREE.Group());
    const wallMat = new THREE.MeshPhysicalMaterial({ color: 0x7dd3fc, transparent: true, opacity: 0.18, roughness: 0.1, side: THREE.DoubleSide });
    const glassBox = kit.mesh(new THREE.BoxGeometry(3.6, 3.1, 2.3), wallMat, 'chamber');
    const bottomCap = kit.box(3.8, 0.18, 2.5, 0x334155, 'chamber');
    bottomCap.position.y = -1.62;
    chamber.add(glassBox, bottomCap);

    const piston = kit.part('piston', new THREE.Group());
    const pistonPlate = kit.box(3.52, 0.2, 2.22, 0x64748b, 'piston', 0.35, 0.55);
    const pistonRod = kit.cylinder(0.14, 0.14, 0.9, 0x94a3b8, 'piston');
    pistonRod.position.y = 0.55;
    const gauge = makeDialGauge(THREE, kit, 'piston', 0xf97316, 0.48);
    gauge.group.position.set(1.25, 0.65, 0.5);
    piston.add(pistonPlate, pistonRod, gauge.group);

    const heater = kit.part('heater', new THREE.Group());
    const burnerMat = kit.standard(0xf97316, 0.3, 0.2, 0xea580c, 0.7);
    const burnerCoil = kit.mesh(new THREE.TorusGeometry(0.95, 0.1, 10, 32), burnerMat, 'heater');
    burnerCoil.rotation.x = Math.PI / 2;
    burnerCoil.position.y = -1.86;
    heater.add(burnerCoil);

    const molecules = kit.part('molecules', new THREE.Group());
    const molCount = 48;
    const molGeo = new THREE.SphereGeometry(0.095, 10, 8);
    const molMat = kit.standard(0x38bdf8, 0.2, 0.1, 0x38bdf8, 0.7);
    const molData = [];
    for (let i = 0; i < molCount; i++) {
      const m = new THREE.Mesh(molGeo, molMat);
      molecules.add(m);
      molData.push({
        mesh: m,
        px: (rand(i, 11) - 0.5) * 3.0,
        py: (rand(i, 12) - 0.5) * 2.0,
        pz: (rand(i, 13) - 0.5) * 1.8,
        vx: (rand(i, 14) - 0.5) * 2.4,
        vy: (rand(i, 15) - 0.5) * 2.4,
        vz: (rand(i, 16) - 0.5) * 2.4
      });
    }

    const coolCol = new THREE.Color(0x38bdf8);
    const hotCol = new THREE.Color(0xf97316);
    const values = initialValues(lesson, sim);
    function update(time, state, delta, controls, ctx) {
      const cur = state.displayParams || state.params || values;
      const tNorm = normalized(lesson, cur, 0);
      const vNorm = normalized(lesson, cur, 1);
      const nNorm = normalized(lesson, cur, 2);

      wallMat.opacity = state.cutaway ? 0.08 : 0.2;
      const topY = mix(-0.15, 1.35, vNorm);
      piston.position.y = topY;

      molMat.color.copy(coolCol).lerp(hotCol, tNorm);
      molMat.emissive.copy(molMat.color);
      burnerMat.emissiveIntensity = 0.25 + tNorm * 1.25;

      const activeMols = Math.max(12, Math.round(14 + nNorm * (molCount - 14)));
      const speedScale = ctx.reducedMotion ? 0 : (0.65 + tNorm * 1.9) * Math.min(0.04, (delta || 16) * 0.001);
      for (let i = 0; i < molData.length; i++) {
        const d = molData[i];
        d.mesh.visible = i < activeMols;
        if (!d.mesh.visible) continue;
        d.px += d.vx * speedScale;
        d.py += d.vy * speedScale;
        d.pz += d.vz * speedScale;
        if (d.px > 1.62 || d.px < -1.62) { d.vx *= -1; d.px = clamp(d.px, -1.62, 1.62); }
        if (d.py > topY - 0.22 || d.py < -1.4) { d.vy *= -1; d.py = clamp(d.py, -1.4, topY - 0.22); }
        if (d.pz > 0.96 || d.pz < -0.96) { d.vz *= -1; d.pz = clamp(d.pz, -0.96, 0.96); }
        d.mesh.position.set(d.px, d.py, d.pz);
      }

      const pApprox = clamp(((0.2 + nNorm * 1.8) * (0.33 + tNorm * 0.67)) / (0.2 + vNorm * 0.8) * 0.45, 0.05, 1);
      gauge.pivot.rotation.z = mix(1.9, -1.9, pApprox);

      ctx.finish(physicsLayout());
    }

    return kit.api(update, [
      { key: 'chamber', point: () => new THREE.Vector3(-1.5, 0.2, 0.8) },
      { key: 'piston', point: () => piston.localToWorld(new THREE.Vector3(0.5, 0.45, 0)) },
      { key: 'molecules', point: () => new THREE.Vector3(0, -0.45, 0.5) },
      { key: 'heater', point: () => new THREE.Vector3(0, -1.85, 0.7) }
    ]);
  }

  // 12. Optics Refraction & TIR
  function srBuildRefractionScene(THREE, lesson, sim) {
    const kit = srEarthSceneKit(THREE, lesson, sim, { accent: '#38bdf8', rimColor: 0x38bdf8, warmColor: 0x34d399 });

    const protractor = kit.part('protractor', new THREE.Group());
    const disc = kit.torus(2.25, 0.04, 0x94a3b8, 'protractor', 0.72);
    const normalLine = kit.line([[0, -2.25, 0], [0, 2.25, 0]], 0x94a3b8, 0.7, 'protractor', true);
    const interfaceLine = kit.line([[-2.6, 0, 0], [2.6, 0, 0]], 0x7dd3fc, 0.65, 'protractor');
    protractor.add(disc, normalLine, interfaceLine);

    const medium = kit.part('medium', new THREE.Group());
    const lowMat = new THREE.MeshPhysicalMaterial({ color: 0x0ea5e9, transparent: true, opacity: 0.36, roughness: 0.1, side: THREE.DoubleSide });
    const highMat = new THREE.MeshPhysicalMaterial({ color: 0x34d399, transparent: true, opacity: 0.14, roughness: 0.1, side: THREE.DoubleSide });
    const lowerSlab = kit.mesh(new THREE.BoxGeometry(5.0, 1.85, 1.8), lowMat, 'medium');
    lowerSlab.position.set(0, -0.95, 0);
    const upperSlab = kit.mesh(new THREE.BoxGeometry(5.0, 1.85, 1.8), highMat, 'medium');
    upperSlab.position.set(0, 0.95, 0);
    medium.add(lowerSlab, upperSlab);

    const laser = kit.part('laser', new THREE.Group());
    const laserBody = kit.cylinder(0.14, 0.14, 0.68, 0xfbbf24, 'laser', 16);
    laser.add(laserBody);

    const rays = kit.part('rays', new THREE.Group());
    const incRay = kit.line([[-2, -1.8, 0], [0, 0, 0]], 0xfbbf24, 0.96, 'rays');
    const refRay = kit.line([[0, 0, 0], [2, 1.8, 0]], 0x34d399, 0.96, 'rays');
    const reflRay = kit.line([[0, 0, 0], [2, -1.8, 0]], 0xf43f5e, 0.75, 'rays');
    rays.add(incRay, refRay, reflRay);

    const values = initialValues(lesson, sim);
    function update(time, state, delta, controls, ctx) {
      const cur = state.displayParams || state.params || values;
      const iRad = (clamp(num(cur[0], 35), 5, 80) * Math.PI) / 180;
      const n1 = clamp(num(cur[1], 1.5), 1.0, 2.0);
      const n2 = clamp(num(cur[2], 1.0), 1.0, 1.8);
      const len = 2.35;

      lowMat.opacity = 0.12 + (n1 - 1.0) * 0.32;
      highMat.opacity = 0.08 + (n2 - 1.0) * 0.34;

      const ix = -Math.sin(iRad) * len;
      const iy = -Math.cos(iRad) * len;
      laser.position.set(ix, iy, 0);
      laser.rotation.z = -iRad;

      setLineEnd(incRay, 0, ix, iy, 0);
      setLineEnd(reflRay, 1, Math.sin(iRad) * len, -Math.cos(iRad) * len, 0);

      const sinR = (n1 / n2) * Math.sin(iRad);
      if (sinR >= 1) {
        refRay.visible = false;
        reflRay.material.opacity = 1.0;
      } else {
        refRay.visible = true;
        reflRay.material.opacity = 0.25 + 0.55 * Math.pow(1 - Math.cos(iRad), 3);
        const rRad = Math.asin(Math.min(1, sinR));
        setLineEnd(refRay, 1, Math.sin(rRad) * len, Math.cos(rRad) * len, 0);
      }

      ctx.finish(physicsLayout());
    }

    return kit.api(update, [
      { key: 'laser', point: () => laser.localToWorld(new THREE.Vector3(0, 0, 0)) },
      { key: 'protractor', point: () => new THREE.Vector3(0, 2.1, 0) },
      { key: 'medium', point: () => new THREE.Vector3(-1.8, -0.9, 0.5) },
      { key: 'rays', point: () => new THREE.Vector3(1.1, 0.85, 0) }
    ]);
  }

  // 13. Coulomb's Law & Dipole Electric Field
  function srBuildCoulombScene(THREE, lesson, sim) {
    const kit = srEarthSceneKit(THREE, lesson, sim, { accent: '#38bdf8', rimColor: 0x38bdf8, warmColor: 0xf43f5e });

    const chargePos = kit.part('chargePos', new THREE.Group());
    const q1Mesh = kit.sphere(0.38, 0xf43f5e, 'chargePos', 0xe11d48, 0.72, 24);
    const q1Ped = kit.cylinder(0.08, 0.14, 1.35, 0x475569, 'chargePos');
    q1Ped.position.y = -0.78;
    chargePos.add(q1Mesh, q1Ped);

    const chargeNeg = kit.part('chargeNeg', new THREE.Group());
    const q2Mesh = kit.sphere(0.31, 0x38bdf8, 'chargeNeg', 0x0284c7, 0.72, 24);
    const q2Ped = kit.cylinder(0.08, 0.14, 1.35, 0x475569, 'chargeNeg');
    q2Ped.position.y = -0.78;
    chargeNeg.add(q2Mesh, q2Ped);

    const field = kit.part('field', new THREE.Group());
    const fieldCurves = [];
    for (let i = 0; i < 8; i++) {
      const a = (i / 8) * TAU;
      const c = kit.curve([
        [-1.4, 0, 0],
        [-0.7, Math.cos(a) * 0.95, Math.sin(a) * 0.95],
        [0, Math.cos(a) * 1.25, Math.sin(a) * 1.25],
        [0.7, Math.cos(a) * 0.95, Math.sin(a) * 0.95],
        [1.4, 0, 0]
      ], 0x7dd3fc, 0.022, 0.58, 'field');
      field.add(c);
      fieldCurves.push(c);
    }
    const pulseDots = [];
    for (let i = 0; i < 8; i++) {
      const p = kit.sphere(0.065, 0xa5f3fc, 'field', 0x38bdf8, 0.9, 10);
      field.add(p);
      pulseDots.push(p);
    }

    const forceVec = kit.part('forceVec', new THREE.Group());
    const forceA = kit.arrow([0, 0, 0], [1, 0, 0], 0xfbbf24, 0.22, 0.13);
    const forceB = kit.arrow([0, 0, 0], [-1, 0, 0], 0xfbbf24, 0.22, 0.13);
    forceVec.add(forceA, forceB);

    const values = initialValues(lesson, sim);
    function update(time, state, delta, controls, ctx) {
      const cur = state.displayParams || state.params || values;
      const qNorm = normalized(lesson, cur, 0);
      const rNorm = normalized(lesson, cur, 1);
      const eps = clamp(num(cur[2], 1), 1, 6);
      const halfDist = mix(0.85, 2.35, rNorm);

      chargePos.position.set(-halfDist, 0, 0);
      chargeNeg.position.set(halfDist, 0, 0);
      q1Mesh.scale.setScalar(0.85 + qNorm * 0.55);

      field.scale.x = halfDist / 1.4;
      field.scale.y = (0.8 + qNorm * 0.4) / Math.pow(eps, 0.22);
      field.scale.z = field.scale.y;
      field.rotation.x = ctx.motionTime * 0.24;

      fieldCurves.forEach((c, idx) => {
        const u = fract(ctx.motionTime * 0.35 + idx * 0.125);
        const pt = c.userData.curve.getPointAt(u);
        pulseDots[idx].position.copy(pt);
        pulseDots[idx].scale.setScalar(0.35 + 0.85 * Math.sin(u * Math.PI));
      });

      const fLen = clamp((0.5 + qNorm) / (eps * Math.pow(0.5 + rNorm, 1.4)), 0.32, 1.55);
      setArrow(THREE, forceA, [-halfDist, 0.55, 0], [-halfDist + fLen, 0.55, 0]);
      setArrow(THREE, forceB, [halfDist, 0.55, 0], [halfDist - fLen, 0.55, 0]);

      ctx.finish(physicsLayout());
    }

    return kit.api(update, [
      { key: 'chargePos', point: () => chargePos.localToWorld(new THREE.Vector3(0, 0.4, 0)) },
      { key: 'chargeNeg', point: () => chargeNeg.localToWorld(new THREE.Vector3(0, 0.4, 0)) },
      { key: 'field', point: () => new THREE.Vector3(0, 1.25, 0) },
      { key: 'forceVec', point: () => new THREE.Vector3(0, 0.55, 0.2) }
    ]);
  }

  // 14. Faraday Electromagnetic Induction & AC Generator
  function srBuildFaradayScene(THREE, lesson, sim) {
    const kit = srEarthSceneKit(THREE, lesson, sim, { accent: '#fbbf24', rimColor: 0x38bdf8, warmColor: 0xf59e0b });

    const magnet = kit.part('magnet', new THREE.Group());
    magnet.position.set(-1.95, 0, 0);
    const north = kit.box(0.56, 1.0, 0.66, 0xef4444, 'magnet');
    north.position.y = 0.5;
    const south = kit.box(0.56, 1.0, 0.66, 0x3b82f6, 'magnet');
    south.position.y = -0.5;
    const shaft = kit.cylinder(0.08, 0.08, 1.1, 0x94a3b8, 'magnet');
    shaft.rotation.x = Math.PI / 2;
    magnet.add(north, south, shaft);

    const coil = kit.part('coil', new THREE.Group());
    coil.position.set(0.1, 0, 0);
    const ironCore = kit.cylinder(0.32, 0.32, 1.75, 0x475569, 'coil', 20);
    ironCore.rotation.z = Math.PI / 2;
    coil.add(ironCore);
    const loopList = [];
    for (let i = -5; i <= 5; i++) {
      const loop = kit.torus(0.9, 0.052, 0xf59e0b, 'coil', 0.92, 0xb45309);
      loop.position.x = i * 0.14;
      loop.rotation.y = Math.PI / 2;
      coil.add(loop);
      loopList.push(loop);
    }

    const galv = makeDialGauge(THREE, kit, 'galvanometer', 0x38bdf8, 0.54);
    galv.group.position.set(1.75, 1.18, 0);

    const lamp = kit.part('lamp', new THREE.Group());
    lamp.position.set(2.35, -0.2, 0);
    const bulbMat = kit.standard(0xfef08a, 0.18, 0.1, 0xfbbf24, 0.5);
    bulbMat.transparent = true;
    bulbMat.opacity = 0.85;
    const bulb = kit.mesh(new THREE.SphereGeometry(0.45, 24, 18), bulbMat, 'lamp');
    const filament = kit.torus(0.14, 0.025, 0xfef08a, 'lamp', 0.95, 0xf59e0b);
    const socket = kit.cylinder(0.24, 0.24, 0.4, 0x64748b, 'lamp');
    socket.position.y = -0.48;
    const bulbGlow = kit.glow(0xfbbf24, 1.8, 0.4);
    lamp.add(bulb, filament, socket, bulbGlow);

    const wireTop = kit.line([[0.8, 0.9, 0], [1.75, 0.9, 0], [2.35, 0.25, 0]], 0x94a3b8, 0.85);
    const wireBot = kit.line([[0.8, -0.9, 0], [2.35, -0.9, 0], [2.35, -0.65, 0]], 0x94a3b8, 0.85);
    decorative(wireTop);
    decorative(wireBot);

    const values = initialValues(lesson, sim);
    function update(time, state, delta, controls, ctx) {
      const cur = state.displayParams || state.params || values;
      const wNorm = normalized(lesson, cur, 0);
      const nNorm = normalized(lesson, cur, 1);
      const bNorm = normalized(lesson, cur, 2);
      const omega = mix(2, 12, wNorm);

      const visibleLoops = Math.max(4, Math.round(4 + nNorm * 7));
      loopList.forEach((l, idx) => { l.visible = idx < visibleLoops; });

      magnet.rotation.z = ctx.motionTime * omega * 0.55;
      const sinVal = Math.sin(magnet.rotation.z);
      const amp = (0.28 + wNorm * 0.45) * (0.35 + nNorm * 0.45) * (0.4 + bNorm * 0.6);
      const eInst = Math.abs(sinVal) * amp;

      galv.pivot.rotation.z = -sinVal * clamp(amp * 1.9, 0.25, 1.8);
      bulbMat.emissiveIntensity = 0.2 + eInst * 1.95;
      bulbGlow.material.opacity = 0.14 + eInst * 0.72;
      bulbGlow.scale.setScalar(1.25 + eInst * 1.3);

      ctx.finish(physicsLayout());
    }

    return kit.api(update, [
      { key: 'magnet', point: () => magnet.localToWorld(new THREE.Vector3(0, 0.95, 0)) },
      { key: 'coil', point: () => coil.localToWorld(new THREE.Vector3(0, 0.9, 0)) },
      { key: 'galvanometer', point: () => galv.group.localToWorld(new THREE.Vector3(0, 0.45, 0)) },
      { key: 'lamp', point: () => lamp.localToWorld(new THREE.Vector3(0, 0.45, 0)) }
    ]);
  }

  // 15. Photoelectric Effect & Photons
  function srBuildPhotoelectricScene(THREE, lesson, sim) {
    const kit = srEarthSceneKit(THREE, lesson, sim, { accent: '#a78bfa', rimColor: 0x38bdf8, warmColor: 0x34d399 });

    const tubeMat = new THREE.MeshPhysicalMaterial({ color: 0x93c5fd, transparent: true, opacity: 0.16, roughness: 0.08, side: THREE.DoubleSide });
    const glassTube = kit.mesh(new THREE.CylinderGeometry(1.55, 1.55, 4.4, 24, 1, true), tubeMat, 'cathode');
    glassTube.rotation.z = Math.PI / 2;
    decorative(glassTube);

    const cathode = kit.part('cathode', new THREE.Group());
    const plateMat = kit.standard(0x94a3b8, 0.28, 0.8);
    const plate = kit.mesh(new THREE.BoxGeometry(0.28, 2.35, 1.55), plateMat, 'cathode');
    plate.position.set(-1.35, 0, 0);
    cathode.add(plate);

    const anode = kit.part('anode', new THREE.Group());
    const anodePlate = kit.box(0.2, 2.0, 1.35, 0x94a3b8, 'anode', 0.35, 0.68);
    anodePlate.position.set(1.65, 0, 0);
    const ammeter = makeDialGauge(THREE, kit, 'anode', 0x38bdf8, 0.5);
    ammeter.group.position.set(2.55, -0.95, 0);
    anode.add(anodePlate, ammeter.group);

    const photons = kit.part('photons', new THREE.Group());
    const photonMat = kit.standard(0x8b5cf6, 0.2, 0.1, 0x8b5cf6, 1.2);
    const photonList = [];
    for (let i = 0; i < 16; i++) {
      const pMesh = kit.mesh(new THREE.SphereGeometry(0.1, 10, 8), photonMat, 'photons');
      photons.add(pMesh);
      photonList.push(pMesh);
    }

    const electrons = kit.part('electrons', new THREE.Group());
    const eMat = kit.standard(0x38bdf8, 0.2, 0.1, 0x38bdf8, 1.0);
    const eList = [];
    for (let i = 0; i < 18; i++) {
      const eMesh = kit.mesh(new THREE.SphereGeometry(0.08, 10, 8), eMat, 'electrons');
      electrons.add(eMesh);
      eList.push(eMesh);
    }

    const values = initialValues(lesson, sim);
    function update(time, state, delta, controls, ctx) {
      const cur = state.displayParams || state.params || values;
      const lambda = clamp(num(cur[0], 300), 180, 700);
      const workFunc = clamp(num(cur[1], 2.3), 1.8, 5.0);
      const intensity = clamp(num(cur[2], 70), 20, 100) / 100;
      const eps = 1240 / lambda;
      const kMax = Math.max(0, eps - workFunc);

      tubeMat.opacity = state.cutaway ? 0.08 : 0.18;
      plateMat.color.setHSL(0.58 - ((workFunc - 1.8) / 3.2) * 0.45, 0.25, 0.62);

      const hue = clamp((lambda - 200) / 500, 0, 1);
      const pColor = new THREE.Color().setHSL(0.76 * (1 - hue), 0.9, 0.6);
      photonMat.color.copy(pColor);
      photonMat.emissive.copy(pColor);

      const pActive = Math.max(4, Math.round(intensity * photonList.length));
      for (let i = 0; i < photonList.length; i++) {
        photonList[i].visible = i < pActive;
        if (!photonList[i].visible) continue;
        const u = fract(ctx.motionTime * 0.68 + i / pActive);
        photonList[i].position.set(mix(-3.1, -1.45, u), mix(1.45, -0.55 + (i % 4) * 0.38, u), ((i % 3) - 1) * 0.35);
        photonList[i].scale.setScalar(0.35 + 0.8 * Math.sin(u * Math.PI));
      }

      const emitActive = kMax > 0.01;
      electrons.visible = emitActive;
      const eCount = emitActive ? Math.max(4, Math.round(intensity * eList.length)) : 0;
      if (emitActive) {
        const eSpeed = 0.42 + Math.sqrt(kMax) * 0.65;
        for (let i = 0; i < eList.length; i++) {
          eList[i].visible = i < eCount;
          if (!eList[i].visible) continue;
          const u = fract(ctx.motionTime * eSpeed + i / eCount);
          eList[i].position.set(mix(-1.15, 1.5, u), ((i % 5) - 2) * 0.36 + Math.sin(u * 4 + i) * 0.08, ((i % 3) - 1) * 0.3);
          eList[i].scale.setScalar(0.35 + 0.8 * Math.sin(u * Math.PI));
        }
      }
      ammeter.pivot.rotation.z = emitActive ? mix(1.85, -1.75, clamp(intensity * (0.4 + Math.min(0.6, kMax * 0.2)), 0.1, 1)) : 1.85;

      ctx.finish(physicsLayout());
    }

    return kit.api(update, [
      { key: 'photons', point: () => new THREE.Vector3(-2.4, 0.95, 0) },
      { key: 'cathode', point: () => plate.localToWorld(new THREE.Vector3(0, 1.05, 0)) },
      { key: 'electrons', point: () => new THREE.Vector3(0.25, 0.35, 0) },
      { key: 'anode', point: () => ammeter.group.localToWorld(new THREE.Vector3(0, 0.45, 0)) }
    ]);
  }

  function buildPhysicsLesson3DScene(THREE, lesson, sim) {
    switch (lesson.id) {
      case 'free-fall-gravity': return srBuildFreeFallScene(THREE, lesson, sim);
      case 'projectile-motion': return srBuildProjectileScene(THREE, lesson, sim);
      case 'inclined-plane-forces': return srBuildInclineScene(THREE, lesson, sim);
      case 'circular-centripetal': return srBuildCircularScene(THREE, lesson, sim);
      case 'momentum-collisions': return srBuildCollisionScene(THREE, lesson, sim);
      case 'hydrostatic-pressure': return srBuildHydrostaticScene(THREE, lesson, sim);
      case 'harmonic-spring': return srBuildSpringScene(THREE, lesson, sim);
      case 'simple-pendulum': return srBuildPendulumScene(THREE, lesson, sim);
      case 'wave-interference': return srBuildInterferenceScene(THREE, lesson, sim);
      case 'sound-doppler-waves': return srBuildDopplerScene(THREE, lesson, sim);
      case 'ideal-gas-heat': return srBuildIdealGasScene(THREE, lesson, sim);
      case 'optics-refraction': return srBuildRefractionScene(THREE, lesson, sim);
      case 'electric-field-coulomb': return srBuildCoulombScene(THREE, lesson, sim);
      case 'faraday-induction-circuit': return srBuildFaradayScene(THREE, lesson, sim);
      case 'photoelectric-bohr': return srBuildPhotoelectricScene(THREE, lesson, sim);
      default: throw new Error(`Unsupported Physics 3D lesson: ${lesson.id}`);
    }
  }

  window.buildPhysicsLesson3DScene = buildPhysicsLesson3DScene;
})();
