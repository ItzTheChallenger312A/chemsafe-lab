'use strict';

(function () {
  const { TAU, num, clamp, fract, mix, rand } = window.OmniLab.math;

  function normalized(lesson, values, index) {
    const param = lesson.params[index];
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

  function setArrow(THREE, helper, from, to, headLen = 0.22, headWid = 0.13) {
    const start = from.isVector3 ? from : new THREE.Vector3(...from);
    const end = to.isVector3 ? to : new THREE.Vector3(...to);
    const dir = end.clone().sub(start);
    const len = dir.length();
    helper.position.copy(start);
    if (len > 0.005) {
      helper.visible = true;
      helper.setDirection(dir.normalize());
      helper.setLength(len, Math.min(headLen, len * 0.45), headWid);
    } else {
      helper.visible = false;
    }
  }

  function physicsLayout() {
    return {
      scale: 0.84,
      position: [-1.75, 0, 0],
      distance: 14.8,
      compactScale: 0.66,
      compactPosition: [-0.2, -0.55, 0],
      compactDistance: 14.4,
      narrowScale: 0.48,
      narrowPosition: [0, 1.0, 0],
      narrowDistance: 16.4,
      hudScale: 0.54,
      hudPosition: [2.25, 0.02, -8.4],
      compactHudScale: 0.5,
      compactHudPosition: [0, 1.55, -8.4],
      narrowHudScale: 0.76,
      narrowHudPosition: [0, -1.45, -8.4]
    };
  }

  function srBuildFreeFallScene(THREE, lesson, sim) {
    const kit = srEarthSceneKit(THREE, lesson, sim, { accent: '#38bdf8', rimColor: 0x60a5fa, warmColor: 0xfbbf24 });
    kit.grid(9, 10, -2.05);

    const ground = kit.box(6.4, 0.24, 3.4, 0x1e293b, 'ground', 0.65, 0.2);
    ground.position.set(0, -2.02, 0);
    const groundRim = kit.line([[-3.1, -1.89, 1.5], [3.1, -1.89, 1.5]], 0x38bdf8, 0.5);
    decorative(groundRim);

    const tower = kit.part('tower', new THREE.Group());
    const mast = kit.box(0.14, 4.1, 0.14, 0x475569);
    mast.position.set(-1.6, 0.15, 0);
    tower.add(mast);
    for (let i = 0; i <= 8; i++) {
      const y = -1.85 + i * 0.48;
      const tick = kit.box(i % 2 === 0 ? 0.36 : 0.22, 0.035, 0.06, i % 2 === 0 ? 0x38bdf8 : 0x64748b);
      tick.position.set(-1.38, y, 0);
      tower.add(tick);
    }

    const ballGroup = kit.part('ball', new THREE.Group());
    const sphere = kit.sphere(0.32, 0x38bdf8, 'ball', 0x0284c7, 0.45, 28);
    ballGroup.add(sphere);
    const ballGlow = kit.glow(0x38bdf8, 1.5, 0.35);
    ballGroup.add(ballGlow);
    const velArrow = kit.arrow([0, 0, 0.4], [0, -0.8, 0.4], 0xfbbf24, 0.22, 0.13);
    decorative(velArrow);

    const trail = kit.particles(24, 0x7dd3fc, 0.07, 0.72);
    const energyTrack = kit.box(0.18, 3.6, 0.14, 0x0f273d);
    energyTrack.position.set(2.2, -0.05, 0);
    decorative(energyTrack);
    const energyBar = kit.box(0.24, 3.5, 0.18, 0x34d399);
    energyBar.position.set(2.2, -0.05, 0.04);
    decorative(energyBar);

    const values = initialValues(lesson, sim);
    function update(time, state, delta, controls, ctx) {
      const cur = state.displayParams || state.params || values;
      const hNorm = normalized(lesson, cur, 0);
      const e = clamp(num(cur[1], 0.8), 0.2, 0.95);
      const tMax = mix(1.4, 3.6, hNorm);
      const cyc = fract(ctx.motionTime * 0.24);
      const fallT = Math.sqrt(1 / (1 + 2 * e / (1 - e * 0.85)));
      let yNorm;
      let velY;
      if (cyc < 0.45) {
        const u = cyc / 0.45;
        yNorm = 1 - u * u;
        velY = -u * 1.4;
      } else if (cyc < 0.78) {
        const u = (cyc - 0.45) / 0.33;
        const h1 = e * e;
        yNorm = h1 * (1 - Math.pow(2 * u - 1, 2));
        velY = (1 - 2 * u) * e * 1.2;
      } else {
        const u = (cyc - 0.78) / 0.22;
        const h2 = Math.pow(e, 4);
        yNorm = h2 * (1 - Math.pow(2 * u - 1, 2));
        velY = (1 - 2 * u) * e * e;
      }

      const maxY = mix(-0.4, 1.9, hNorm);
      const minY = -1.56;
      const ballY = mix(minY, maxY, yNorm);
      ballGroup.position.set(0, ballY, 0);
      setArrow(THREE, velArrow, [0.46, ballY, 0.1], [0.46, ballY + velY * 0.9, 0.1]);

      const squash = ballY < minY + 0.08 ? 0.18 : 0;
      sphere.scale.set(1 + squash, 1 - squash, 1 + squash);

      const keRatio = clamp(Math.abs(velY) / 1.4, 0.05, 1);
      energyBar.scale.y = keRatio;
      energyBar.position.y = -1.8 + 1.75 * keRatio;

      for (let i = 0; i < trail.count; i++) {
        const lag = i / trail.count;
        trail.positions[i * 3] = Math.sin(i * 1.1) * 0.05;
        trail.positions[i * 3 + 1] = mix(ballY, maxY, lag * 0.35);
        trail.positions[i * 3 + 2] = -0.15;
      }
      trail.geometry.attributes.position.needsUpdate = true;
      ctx.finish(physicsLayout());
    }

    return kit.api(update, [
      { key: 'ball', point: () => ballGroup.localToWorld(new THREE.Vector3(0, 0, 0)) },
      { key: 'tower', point: () => tower.localToWorld(new THREE.Vector3(-1.4, 0.6, 0)) },
      { key: 'ground', point: () => ground.localToWorld(new THREE.Vector3(1.6, 0.1, 0)) }
    ]);
  }

  function srBuildProjectileScene(THREE, lesson, sim) {
    const kit = srEarthSceneKit(THREE, lesson, sim, { accent: '#38bdf8', rimColor: 0x38bdf8, warmColor: 0xf59e0b });
    kit.grid(10, 12, -1.65);

    const launcher = kit.part('launcher', new THREE.Group());
    launcher.position.set(-2.9, -1.42, 0);
    const base = kit.box(0.75, 0.3, 0.75, 0x334155);
    const barrel = kit.cylinder(0.14, 0.18, 1.05, 0x60a5fa);
    barrel.rotation.z = -Math.PI / 2;
    barrel.position.set(0.35, 0.18, 0);
    launcher.add(base, barrel);

    const trajectory = kit.part('trajectory', new THREE.Group());
    const arcPoints = [];
    for (let i = 0; i <= 32; i++) arcPoints.push(new THREE.Vector3(i * 0.1, 0, 0));
    const arcGeo = new THREE.BufferGeometry().setFromPoints(arcPoints);
    const arcLine = new THREE.Line(arcGeo, new THREE.LineBasicMaterial({ color: 0x38bdf8, transparent: true, opacity: 0.75 }));
    trajectory.add(arcLine);

    const projectile = kit.part('projectile', new THREE.Group());
    const ball = kit.sphere(0.22, 0xfbbf24, 'projectile', 0xf59e0b, 0.55, 22);
    const glow = kit.glow(0xfbbf24, 1.2, 0.36);
    projectile.add(ball, glow);
    const vxArrow = kit.arrow([0, 0, 0], [0.8, 0, 0], 0x34d399, 0.18, 0.1);
    const vyArrow = kit.arrow([0, 0, 0], [0, 0.8, 0], 0xf472b6, 0.18, 0.1);
    decorative(vxArrow);
    decorative(vyArrow);

    const values = initialValues(lesson, sim);
    function update(time, state, delta, controls, ctx) {
      const cur = state.displayParams || state.params || values;
      const v0 = clamp(num(cur[0], 20), 5, 40);
      const ang = clamp(num(cur[1], 45), 15, 75) * Math.PI / 180;
      const g = 9.81;
      const tFlight = (2 * v0 * Math.sin(ang)) / g;
      const range = (v0 * v0 * Math.sin(2 * ang)) / g;
      const scale = 5.8 / 163.0;

      barrel.rotation.z = ang - Math.PI / 2;

      const posAttr = arcGeo.attributes.position;
      for (let i = 0; i <= 32; i++) {
        const u = i / 32;
        const tt = u * tFlight;
        const x = -2.9 + v0 * Math.cos(ang) * tt * scale;
        const y = -1.35 + (v0 * Math.sin(ang) * tt - 0.5 * g * tt * tt) * scale;
        posAttr.setXYZ(i, x, y, 0);
      }
      posAttr.needsUpdate = true;

      const uNow = fract(ctx.motionTime * 0.38);
      const tNow = uNow * tFlight;
      const px = -2.9 + v0 * Math.cos(ang) * tNow * scale;
      const py = -1.35 + (v0 * Math.sin(ang) * tNow - 0.5 * g * tNow * tNow) * scale;
      projectile.position.set(px, py, 0);

      const vx = v0 * Math.cos(ang) / 36;
      const vy = (v0 * Math.sin(ang) - g * tNow) / 36;
      setArrow(THREE, vxArrow, [px, py, 0.25], [px + vx * 1.1, py, 0.25]);
      setArrow(THREE, vyArrow, [px, py, 0.25], [px, py + vy * 1.1, 0.25]);

      ctx.finish(physicsLayout());
    }

    return kit.api(update, [
      { key: 'launcher', point: () => launcher.localToWorld(new THREE.Vector3(0.2, 0.25, 0)) },
      { key: 'trajectory', point: () => new THREE.Vector3(0, 0.55, 0) },
      { key: 'projectile', point: () => projectile.localToWorld(new THREE.Vector3(0, 0, 0)) }
    ]);
  }

  function srBuildInclineScene(THREE, lesson, sim) {
    const kit = srEarthSceneKit(THREE, lesson, sim, { accent: '#fbbf24', rimColor: 0x38bdf8, warmColor: 0xf97316 });
    kit.grid(9, 10, -1.75);

    const ramp = kit.part('ramp', new THREE.Group());
    const rampGroup = new THREE.Group();
    rampGroup.position.set(-2.4, -1.5, 0);
    ramp.add(rampGroup);
    const board = kit.box(5.6, 0.18, 1.8, 0x334155);
    board.position.set(2.8, 0, 0);
    rampGroup.add(board);

    const block = kit.part('block', new THREE.Group());
    const box = kit.box(0.74, 0.52, 0.74, 0xf59e0b, 'block', 0.45, 0.15);
    block.add(box);
    rampGroup.add(block);

    const weightArrow = kit.arrow([0, 0, 0], [0, -1, 0], 0xf43f5e, 0.2, 0.12);
    const normalArrow = kit.arrow([0, 0, 0], [0, 1, 0], 0x38bdf8, 0.2, 0.12);
    const frictionArrow = kit.arrow([0, 0, 0], [-1, 0, 0], 0x34d399, 0.2, 0.12);
    decorative(weightArrow);
    decorative(normalArrow);
    decorative(frictionArrow);

    const values = initialValues(lesson, sim);
    function update(time, state, delta, controls, ctx) {
      const cur = state.displayParams || state.params || values;
      const deg = clamp(num(cur[0], 30), 10, 60);
      const rad = deg * Math.PI / 180;
      const mu = clamp(num(cur[1], 0.15), 0, 0.6);
      const net = Math.max(0, Math.sin(rad) - mu * Math.cos(rad));

      rampGroup.rotation.z = -rad;
      const slideU = net > 0.005 ? fract(ctx.motionTime * (0.18 + net * 0.45)) : 0.18;
      const dist = mix(1.0, 4.9, slideU);
      block.position.set(dist, 0.35, 0);

      const worldBlock = new THREE.Vector3();
      block.getWorldPosition(worldBlock);
      setArrow(THREE, weightArrow, [worldBlock.x, worldBlock.y, worldBlock.z + 0.4], [worldBlock.x, worldBlock.y - 1.05, worldBlock.z + 0.4]);
      const nx = Math.sin(rad) * Math.cos(rad) * 1.05;
      const ny = Math.cos(rad) * Math.cos(rad) * 1.05;
      setArrow(THREE, normalArrow, [worldBlock.x, worldBlock.y, worldBlock.z + 0.4], [worldBlock.x + nx, worldBlock.y + ny, worldBlock.z + 0.4]);
      const fx = -Math.cos(rad) * (0.3 + mu * 1.1);
      const fy = Math.sin(rad) * (0.3 + mu * 1.1);
      setArrow(THREE, frictionArrow, [worldBlock.x, worldBlock.y, worldBlock.z + 0.4], [worldBlock.x + fx, worldBlock.y + fy, worldBlock.z + 0.4]);

      ctx.finish(physicsLayout());
    }

    return kit.api(update, [
      { key: 'ramp', point: () => rampGroup.localToWorld(new THREE.Vector3(2.8, 0, 0)) },
      { key: 'block', point: () => block.localToWorld(new THREE.Vector3(0, 0.3, 0)) }
    ]);
  }

  function srBuildCircularScene(THREE, lesson, sim) {
    const kit = srEarthSceneKit(THREE, lesson, sim, { accent: '#38bdf8', rimColor: 0x22d3ee, warmColor: 0xfbbf24 });
    kit.grid(9, 10, -1.65);

    const orbit = kit.part('orbit', new THREE.Group());
    const ring = kit.torus(2.0, 0.04, 0x38bdf8, 'orbit', 0.75, 0x0284c7);
    ring.rotation.x = Math.PI / 2;
    orbit.add(ring);
    const pivot = kit.cylinder(0.14, 0.18, 0.5, 0x94a3b8);
    orbit.add(pivot);

    const tether = kit.line([[0, 0, 0], [2, 0, 0]], 0xa5f3fc, 0.85);
    decorative(tether);

    const mass = kit.part('mass', new THREE.Group());
    const bob = kit.sphere(0.28, 0xfbbf24, 'mass', 0xd97706, 0.45, 24);
    mass.add(bob);

    const velArrow = kit.arrow([0, 0, 0], [0, 0, 1], 0x34d399, 0.22, 0.13);
    const cenArrow = kit.arrow([0, 0, 0], [-1, 0, 0], 0xf43f5e, 0.22, 0.13);
    decorative(velArrow);
    decorative(cenArrow);

    const values = initialValues(lesson, sim);
    function update(time, state, delta, controls, ctx) {
      const cur = state.displayParams || state.params || values;
      const r = mix(1.0, 2.8, normalized(lesson, cur, 0));
      const w = clamp(num(cur[1], 2.5), 0.5, 6);
      const angle = ctx.motionTime * w * 0.65;

      ring.scale.setScalar(r / 2.0);
      const mx = Math.cos(angle) * r;
      const mz = Math.sin(angle) * r;
      mass.position.set(mx, 0, mz);

      const pos = tether.geometry.attributes.position;
      pos.setXYZ(1, mx, 0, mz);
      pos.needsUpdate = true;

      const vLen = 0.5 + (w * r) / 14;
      const tx = -Math.sin(angle) * vLen;
      const tz = Math.cos(angle) * vLen;
      setArrow(THREE, velArrow, [mx, 0.28, mz], [mx + tx, 0.28, mz + tz]);

      const fcLen = clamp(0.45 + (w * w * r) / 35, 0.4, 1.8);
      setArrow(THREE, cenArrow, [mx, 0, mz], [mx - Math.cos(angle) * fcLen, 0, mz - Math.sin(angle) * fcLen]);

      ctx.finish(physicsLayout());
    }

    return kit.api(update, [
      { key: 'orbit', point: () => new THREE.Vector3(0, 0, 0) },
      { key: 'mass', point: () => mass.localToWorld(new THREE.Vector3(0, 0.3, 0)) }
    ]);
  }

  function srBuildCollisionScene(THREE, lesson, sim) {
    const kit = srEarthSceneKit(THREE, lesson, sim, { accent: '#34d399', rimColor: 0x38bdf8, warmColor: 0xf59e0b });
    const track = kit.box(7.2, 0.22, 1.4, 0x1e293b);
    track.position.set(0, -1.0, 0);
    decorative(track);

    const cart1 = kit.part('cart1', new THREE.Group());
    const mesh1 = kit.box(0.9, 0.62, 0.78, 0x38bdf8, 'cart1', 0.35, 0.25);
    cart1.add(mesh1);

    const cart2 = kit.part('cart2', new THREE.Group());
    const mesh2 = kit.box(0.9, 0.62, 0.78, 0xfbbf24, 'cart2', 0.35, 0.25);
    cart2.add(mesh2);

    const spark = kit.glow(0xffffff, 1.4, 0);
    spark.position.set(0, -0.5, 0.5);
    decorative(spark);

    const values = initialValues(lesson, sim);
    function update(time, state, delta, controls, ctx) {
      const cur = state.displayParams || state.params || values;
      const m1 = clamp(num(cur[0], 2), 1, 8);
      const e = clamp(num(cur[1], 1), 0, 1);
      const m2 = 2;
      const v1 = 4;
      const v1p = ((m1 - e * m2) / (m1 + m2)) * v1;
      const v2p = (((1 + e) * m1) / (m1 + m2)) * v1;

      const s1 = 0.75 + (m1 / 8) * 0.55;
      mesh1.scale.set(s1, 0.8 + s1 * 0.25, 1);

      const u = fract(ctx.motionTime * 0.3);
      const hitT = 0.42;
      let x1, x2;
      if (u < hitT) {
        const k = u / hitT;
        x1 = mix(-2.7, -0.55, k);
        x2 = 0.45;
        spark.material.opacity = 0;
      } else {
        const dt = (u - hitT) / (1 - hitT);
        x1 = -0.55 + v1p * 0.42 * dt;
        x2 = 0.45 + v2p * 0.42 * dt;
        spark.material.opacity = Math.max(0, 1 - dt * 5) * 0.85;
      }
      cart1.position.set(clamp(x1, -3.1, 3.1), -0.56, 0);
      cart2.position.set(clamp(x2, -3.1, 3.1), -0.56, 0);
      ctx.finish(physicsLayout());
    }

    return kit.api(update, [
      { key: 'cart1', point: () => cart1.localToWorld(new THREE.Vector3(0, 0.4, 0)) },
      { key: 'cart2', point: () => cart2.localToWorld(new THREE.Vector3(0, 0.4, 0)) }
    ]);
  }

  function srBuildHydrostaticScene(THREE, lesson, sim) {
    const kit = srEarthSceneKit(THREE, lesson, sim, { accent: '#38bdf8', rimColor: 0x22d3ee, warmColor: 0x34d399 });
    const vessels = kit.part('vessels', new THREE.Group());
    const glassMat = new THREE.MeshPhysicalMaterial({ color: 0x93c5fd, transparent: true, opacity: 0.24, roughness: 0.15, side: THREE.DoubleSide });
    const leftWall = kit.mesh(new THREE.CylinderGeometry(0.65, 0.65, 3.2, 24, 1, true), glassMat, 'vessels');
    leftWall.position.set(-1.35, 0, 0);
    const rightWall = kit.mesh(new THREE.CylinderGeometry(0.42, 0.42, 3.2, 24, 1, true), glassMat, 'vessels');
    rightWall.position.set(1.35, 0, 0);
    const bridgeWall = kit.mesh(new THREE.CylinderGeometry(0.28, 0.28, 2.7, 16, 1, true), glassMat, 'vessels');
    bridgeWall.rotation.z = Math.PI / 2;
    bridgeWall.position.set(0, -1.35, 0);
    vessels.add(leftWall, rightWall, bridgeWall);

    const liqMat = kit.standard(0x0ea5e9, 0.2, 0.1, 0x0284c7, 0.4);
    liqMat.transparent = true;
    liqMat.opacity = 0.76;
    const leftLiq = kit.mesh(new THREE.CylinderGeometry(0.61, 0.61, 2.3, 24), liqMat, 'vessels');
    leftLiq.position.set(-1.35, -0.45, 0);
    const rightLiq = kit.mesh(new THREE.CylinderGeometry(0.38, 0.38, 2.3, 24), liqMat, 'vessels');
    rightLiq.position.set(1.35, -0.45, 0);
    const botLiq = kit.mesh(new THREE.CylinderGeometry(0.24, 0.24, 2.7, 16), liqMat, 'vessels');
    botLiq.rotation.z = Math.PI / 2;
    botLiq.position.set(0, -1.35, 0);
    vessels.add(leftLiq, rightLiq, botLiq);

    const probe = kit.part('probe', new THREE.Group());
    const sensor = kit.sphere(0.18, 0xfbbf24, 'probe', 0xf59e0b, 0.55, 18);
    const stem = kit.cylinder(0.03, 0.03, 2.6, 0x94a3b8);
    stem.position.y = 1.3;
    probe.add(sensor, stem);

    const values = initialValues(lesson, sim);
    function update(time, state, delta, controls, ctx) {
      const cur = state.displayParams || state.params || values;
      const hNorm = normalized(lesson, cur, 0);
      const rhoNorm = normalized(lesson, cur, 1);

      const liqColor = new THREE.Color(0x0ea5e9).lerp(new THREE.Color(0x34d399), rhoNorm);
      liqMat.color.copy(liqColor);
      liqMat.emissive.copy(liqColor);

      const wave = Math.sin(ctx.motionTime * 1.4) * 0.04;
      leftLiq.scale.y = 1 + wave * 0.03;
      rightLiq.scale.y = 1 - wave * 0.03;
      probe.position.set(-1.35, mix(0.55, -1.25, hNorm), 0);
      sensor.scale.setScalar(1 + hNorm * 0.28);

      ctx.finish(physicsLayout());
    }

    return kit.api(update, [
      { key: 'vessels', point: () => new THREE.Vector3(1.35, 0.2, 0) },
      { key: 'probe', point: () => probe.localToWorld(new THREE.Vector3(0, 0, 0)) }
    ]);
  }

  function srBuildSpringScene(THREE, lesson, sim) {
    const kit = srEarthSceneKit(THREE, lesson, sim, { accent: '#38bdf8', rimColor: 0x38bdf8, warmColor: 0xa78bfa });
    const mount = kit.box(2.2, 0.2, 1.2, 0x475569);
    mount.position.set(0, 2.1, 0);
    decorative(mount);

    const spring = kit.part('spring', new THREE.Group());
    const coilPts = [];
    const segs = 90;
    for (let i = 0; i <= segs; i++) {
      const u = i / segs;
      const a = u * Math.PI * 2 * 9;
      coilPts.push(new THREE.Vector3(Math.cos(a) * 0.34, -u * 2.2, Math.sin(a) * 0.34));
    }
    const coilMat = kit.standard(0x7dd3fc, 0.3, 0.5, 0x0284c7, 0.35);
    const coilMesh = kit.mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(coilPts), 80, 0.045, 6, false), coilMat, 'spring');
    coilMesh.position.set(0, 2.0, 0);
    spring.add(coilMesh);

    const mass = kit.part('mass', new THREE.Group());
    const block = kit.box(0.95, 0.72, 0.95, 0xf59e0b, 'mass', 0.38, 0.2);
    mass.add(block);
    const forceArrow = kit.arrow([0.75, 0, 0], [0.75, 0.8, 0], 0x34d399, 0.2, 0.12);
    decorative(forceArrow);

    const eqLine = kit.line([[-1.6, -0.35, 0], [1.6, -0.35, 0]], 0x94a3b8, 0.55, '', true);
    decorative(eqLine);

    const values = initialValues(lesson, sim);
    function update(time, state, delta, controls, ctx) {
      const cur = state.displayParams || state.params || values;
      const k = clamp(num(cur[0], 40), 10, 120);
      const m = clamp(num(cur[1], 1), 0.2, 4);
      const w = Math.sqrt(k / m);
      const staticDrop = clamp((m * 9.81) / k, 0.05, 1.4) * 0.55;
      const disp = Math.cos(ctx.motionTime * w * 0.45) * 0.68;
      const len = clamp(1.9 + staticDrop + disp, 0.85, 3.3);

      coilMesh.scale.y = len / 2.2;
      const massY = 2.0 - len - 0.36;
      mass.position.set(0, massY, 0);
      eqLine.position.y = -(staticDrop * 0.35);
      setArrow(THREE, forceArrow, [0.75, massY, 0], [0.75, massY - disp * 1.1, 0]);

      ctx.finish(physicsLayout());
    }

    return kit.api(update, [
      { key: 'spring', point: () => new THREE.Vector3(0, 1.1, 0) },
      { key: 'mass', point: () => mass.localToWorld(new THREE.Vector3(0, 0, 0)) }
    ]);
  }

  function srBuildPendulumScene(THREE, lesson, sim) {
    const kit = srEarthSceneKit(THREE, lesson, sim, { accent: '#a78bfa', rimColor: 0x38bdf8, warmColor: 0xfbbf24 });
    const stand = kit.box(2.4, 0.16, 1.0, 0x475569);
    stand.position.set(0, 2.1, 0);
    decorative(stand);

    const pivot = kit.part('pivot', new THREE.Group());
    pivot.position.set(0, 2.02, 0);
    const arm = kit.cylinder(0.032, 0.032, 2.6, 0x94a3b8, 'pivot');
    arm.position.y = -1.3;
    pivot.add(arm);

    const bob = kit.part('bob', new THREE.Group());
    const sphere = kit.sphere(0.32, 0xa78bfa, 'bob', 0x7c3aed, 0.42, 24);
    bob.add(sphere);
    pivot.add(bob);

    const values = initialValues(lesson, sim);
    function update(time, state, delta, controls, ctx) {
      const cur = state.displayParams || state.params || values;
      const len = clamp(num(cur[0], 1.5), 0.4, 4);
      const ampDeg = clamp(num(cur[1], 12), 4, 24);
      const omega = Math.sqrt(9.81 / len);
      const visualLen = mix(1.4, 3.2, normalized(lesson, cur, 0));

      arm.scale.y = visualLen / 2.6;
      arm.position.y = -visualLen * 0.5;
      bob.position.y = -visualLen;

      const angle = (ampDeg * Math.PI / 180) * 1.6 * Math.cos(ctx.motionTime * omega * 0.85);
      pivot.rotation.z = angle;

      ctx.finish(physicsLayout());
    }

    return kit.api(update, [
      { key: 'pivot', point: () => new THREE.Vector3(0, 1.7, 0) },
      { key: 'bob', point: () => bob.localToWorld(new THREE.Vector3(0, 0, 0)) }
    ]);
  }

  function srBuildInterferenceScene(THREE, lesson, sim) {
    const kit = srEarthSceneKit(THREE, lesson, sim, { accent: '#38bdf8', rimColor: 0x22d3ee, warmColor: 0x34d399 });

    const surfaceGroup = kit.part('surface', new THREE.Group());
    const segX = 48;
    const segZ = 36;
    const surfGeo = new THREE.PlaneGeometry(5.6, 4.2, segX, segZ);
    surfGeo.rotateX(-Math.PI / 2);
    const surfMat = new THREE.MeshStandardMaterial({
      color: 0x0ea5e9,
      emissive: 0x0369a1,
      emissiveIntensity: 0.42,
      roughness: 0.22,
      metalness: 0.35,
      wireframe: false,
      side: THREE.DoubleSide
    });
    const surfMesh = kit.mesh(surfGeo, surfMat, 'surface');
    surfaceGroup.add(surfMesh);

    const sources = kit.part('sources', new THREE.Group());
    const s1 = kit.sphere(0.16, 0xfbbf24, 'sources', 0xf59e0b, 0.8, 16);
    const s2 = kit.sphere(0.16, 0xfbbf24, 'sources', 0xf59e0b, 0.8, 16);
    sources.add(s1, s2);

    const pos = surfGeo.attributes.position;
    const baseXZ = [];
    for (let i = 0; i < pos.count; i++) {
      baseXZ.push([pos.getX(i), pos.getZ(i)]);
    }

    const values = initialValues(lesson, sim);
    function update(time, state, delta, controls, ctx) {
      const cur = state.displayParams || state.params || values;
      const f = clamp(num(cur[0], 3), 1, 8);
      const dNorm = normalized(lesson, cur, 1);
      const sep = mix(0.65, 2.0, dNorm);

      s1.position.set(-sep, 0.16, 0);
      s2.position.set(sep, 0.16, 0);

      const k = f * 2.2;
      const w = f * 3.2;
      for (let i = 0; i < pos.count; i++) {
        const x = baseXZ[i][0];
        const z = baseXZ[i][1];
        const r1 = Math.hypot(x + sep, z);
        const r2 = Math.hypot(x - sep, z);
        const y1 = Math.sin(k * r1 - w * ctx.motionTime) / (1 + r1 * 0.45);
        const y2 = Math.sin(k * r2 - w * ctx.motionTime) / (1 + r2 * 0.45);
        pos.setY(i, (y1 + y2) * 0.32);
      }
      pos.needsUpdate = true;
      surfGeo.computeVertexNormals();
      ctx.finish(physicsLayout());
    }

    return kit.api(update, [
      { key: 'sources', point: () => s1.localToWorld(new THREE.Vector3(0, 0.25, 0)) },
      { key: 'surface', point: () => new THREE.Vector3(1.2, 0.25, 1.0) }
    ]);
  }

  function srBuildDopplerScene(THREE, lesson, sim) {
    const kit = srEarthSceneKit(THREE, lesson, sim, { accent: '#38bdf8', rimColor: 0x38bdf8, warmColor: 0xf43f5e });
    kit.grid(10, 12, -1.2);

    const emitter = kit.part('emitter', new THREE.Group());
    const core = kit.sphere(0.28, 0xfbbf24, 'emitter', 0xf59e0b, 0.7, 20);
    emitter.add(core);

    const wavefronts = kit.part('wavefronts', new THREE.Group());
    const rings = [];
    for (let i = 0; i < 8; i++) {
      const ring = kit.torus(1, 0.025, 0x38bdf8, 'wavefronts', 0.75, 0x0284c7);
      ring.rotation.x = Math.PI / 2;
      wavefronts.add(ring);
      rings.push(ring);
    }

    const values = initialValues(lesson, sim);
    function update(time, state, delta, controls, ctx) {
      const cur = state.displayParams || state.params || values;
      const fNorm = normalized(lesson, cur, 0);
      const vsNorm = normalized(lesson, cur, 1);

      const srcX = Math.sin(ctx.motionTime * (0.4 + vsNorm * 0.8)) * (0.4 + vsNorm * 1.4);
      const dir = Math.cos(ctx.motionTime * (0.4 + vsNorm * 0.8));
      emitter.position.set(srcX, 0, 0);

      const rate = 0.28 + fNorm * 0.45;
      for (let i = 0; i < rings.length; i++) {
        const age = fract(ctx.motionTime * rate + i / rings.length);
        const emitX = srcX - dir * age * vsNorm * 1.5;
        rings[i].position.set(emitX, 0, 0);
        rings[i].scale.setScalar(0.2 + age * 2.8);
        rings[i].material.opacity = (1 - age) * 0.85;
      }

      ctx.finish(physicsLayout());
    }

    return kit.api(update, [
      { key: 'emitter', point: () => emitter.localToWorld(new THREE.Vector3(0, 0.25, 0)) },
      { key: 'wavefronts', point: () => new THREE.Vector3(1.5, 0.1, 0.8) }
    ]);
  }

  function srBuildIdealGasScene(THREE, lesson, sim) {
    const kit = srEarthSceneKit(THREE, lesson, sim, { accent: '#fb923c', rimColor: 0x38bdf8, warmColor: 0xf97316 });

    const chamber = kit.part('chamber', new THREE.Group());
    const wallMat = new THREE.MeshPhysicalMaterial({ color: 0x7dd3fc, transparent: true, opacity: 0.18, roughness: 0.1, side: THREE.DoubleSide });
    const box = kit.mesh(new THREE.BoxGeometry(3.8, 3.2, 2.4), wallMat, 'chamber');
    chamber.add(box);
    const piston = kit.box(3.75, 0.18, 2.35, 0x64748b, 'chamber', 0.35, 0.5);
    chamber.add(piston);

    const molecules = kit.part('molecules', new THREE.Group());
    const molCount = 34;
    const molGeo = new THREE.SphereGeometry(0.1, 10, 8);
    const molMat = kit.standard(0x38bdf8, 0.2, 0.1, 0x38bdf8, 0.65);
    const molData = [];
    for (let i = 0; i < molCount; i++) {
      const m = new THREE.Mesh(molGeo, molMat);
      molecules.add(m);
      molData.push({
        mesh: m,
        px: (rand(i, 11) - 0.5) * 3.0,
        py: (rand(i, 12) - 0.5) * 2.0,
        pz: (rand(i, 13) - 0.5) * 1.8,
        vx: (rand(i, 14) - 0.5) * 2.2,
        vy: (rand(i, 15) - 0.5) * 2.2,
        vz: (rand(i, 16) - 0.5) * 2.2
      });
    }

    const coolCol = new THREE.Color(0x38bdf8);
    const hotCol = new THREE.Color(0xf97316);
    const values = initialValues(lesson, sim);
    function update(time, state, delta, controls, ctx) {
      const cur = state.displayParams || state.params || values;
      const tNorm = normalized(lesson, cur, 0);
      const vNorm = normalized(lesson, cur, 1);

      const topY = mix(-0.15, 1.35, vNorm);
      piston.position.y = topY;
      molMat.color.copy(coolCol).lerp(hotCol, tNorm);
      molMat.emissive.copy(molMat.color);

      const speedScale = ctx.reducedMotion ? 0 : (0.6 + tNorm * 1.8) * Math.min(0.04, (delta || 16) * 0.001);
      for (let i = 0; i < molData.length; i++) {
        const d = molData[i];
        d.px += d.vx * speedScale;
        d.py += d.vy * speedScale;
        d.pz += d.vz * speedScale;
        if (d.px > 1.7 || d.px < -1.7) { d.vx *= -1; d.px = clamp(d.px, -1.7, 1.7); }
        if (d.py > topY - 0.2 || d.py < -1.45) { d.vy *= -1; d.py = clamp(d.py, -1.45, topY - 0.2); }
        if (d.pz > 1.0 || d.pz < -1.0) { d.vz *= -1; d.pz = clamp(d.pz, -1.0, 1.0); }
        d.mesh.position.set(d.px, d.py, d.pz);
      }

      ctx.finish(physicsLayout());
    }

    return kit.api(update, [
      { key: 'chamber', point: () => piston.localToWorld(new THREE.Vector3(0, 0.2, 0)) },
      { key: 'molecules', point: () => new THREE.Vector3(-0.6, -0.4, 0.4) }
    ]);
  }

  function srBuildRefractionScene(THREE, lesson, sim) {
    const kit = srEarthSceneKit(THREE, lesson, sim, { accent: '#38bdf8', rimColor: 0x38bdf8, warmColor: 0x34d399 });

    const medium = kit.part('medium', new THREE.Group());
    const glassMat = new THREE.MeshPhysicalMaterial({ color: 0x0ea5e9, transparent: true, opacity: 0.34, roughness: 0.1, side: THREE.DoubleSide });
    const block = kit.mesh(new THREE.BoxGeometry(5.2, 1.8, 2.2), glassMat, 'medium');
    block.position.set(0, -0.92, 0);
    medium.add(block);
    const normalLine = kit.line([[0, -1.9, 0], [0, 1.9, 0]], 0x94a3b8, 0.65, '', true);
    decorative(normalLine);

    const rays = kit.part('rays', new THREE.Group());
    const incRay = kit.line([[-2, -1.8, 0], [0, 0, 0]], 0xfbbf24, 0.95, 'rays');
    const refRay = kit.line([[0, 0, 0], [2, 1.8, 0]], 0x34d399, 0.95, 'rays');
    const reflRay = kit.line([[0, 0, 0], [2, -1.8, 0]], 0xf43f5e, 0.7, 'rays');
    rays.add(incRay, refRay, reflRay);

    const values = initialValues(lesson, sim);
    function update(time, state, delta, controls, ctx) {
      const cur = state.displayParams || state.params || values;
      const iRad = clamp(num(cur[0], 35), 5, 80) * Math.PI / 180;
      const n1 = clamp(num(cur[1], 1.5), 1.05, 2.0);
      const len = 2.4;

      const ix = -Math.sin(iRad) * len;
      const iy = -Math.cos(iRad) * len;
      const incPos = incRay.geometry.attributes.position;
      incPos.setXYZ(0, ix, iy, 0);
      incPos.needsUpdate = true;

      const reflPos = reflRay.geometry.attributes.position;
      reflPos.setXYZ(1, Math.sin(iRad) * len, -Math.cos(iRad) * len, 0);
      reflPos.needsUpdate = true;

      const sinR = n1 * Math.sin(iRad);
      if (sinR >= 1) {
        refRay.visible = false;
        reflRay.material.opacity = 1.0;
      } else {
        refRay.visible = true;
        reflRay.material.opacity = 0.25 + 0.55 * Math.pow(1 - Math.cos(iRad), 3);
        const rRad = Math.asin(sinR);
        const refPos = refRay.geometry.attributes.position;
        refPos.setXYZ(1, Math.sin(rRad) * len, Math.cos(rRad) * len, 0);
        refPos.needsUpdate = true;
      }
      ctx.finish(physicsLayout());
    }

    return kit.api(update, [
      { key: 'medium', point: () => new THREE.Vector3(-1.4, -0.9, 0.5) },
      { key: 'rays', point: () => new THREE.Vector3(0.7, 0.6, 0) }
    ]);
  }

  function srBuildCoulombScene(THREE, lesson, sim) {
    const kit = srEarthSceneKit(THREE, lesson, sim, { accent: '#38bdf8', rimColor: 0x38bdf8, warmColor: 0xf43f5e });

    const charges = kit.part('charges', new THREE.Group());
    const q1Mesh = kit.sphere(0.36, 0xf43f5e, 'charges', 0xe11d48, 0.7, 24);
    const q2Mesh = kit.sphere(0.30, 0x38bdf8, 'charges', 0x0284c7, 0.7, 24);
    charges.add(q1Mesh, q2Mesh);

    const field = kit.part('field', new THREE.Group());
    const fieldLines = [];
    for (let i = 0; i < 6; i++) {
      const a = (i / 6) * TAU;
      const curveObj = kit.curve([
        [-1.4, 0, 0],
        [-0.7, Math.cos(a) * 0.9, Math.sin(a) * 0.9],
        [0, Math.cos(a) * 1.15, Math.sin(a) * 1.15],
        [0.7, Math.cos(a) * 0.9, Math.sin(a) * 0.9],
        [1.4, 0, 0]
      ], 0x7dd3fc, 0.02, 0.58, 'field');
      field.add(curveObj);
      fieldLines.push(curveObj);
    }

    const forceA = kit.arrow([0, 0, 0], [1, 0, 0], 0xfbbf24, 0.22, 0.13);
    const forceB = kit.arrow([0, 0, 0], [-1, 0, 0], 0xfbbf24, 0.22, 0.13);
    decorative(forceA);
    decorative(forceB);

    const values = initialValues(lesson, sim);
    function update(time, state, delta, controls, ctx) {
      const cur = state.displayParams || state.params || values;
      const qNorm = normalized(lesson, cur, 0);
      const rNorm = normalized(lesson, cur, 1);
      const halfDist = mix(0.85, 2.3, rNorm);

      q1Mesh.position.set(-halfDist, 0, 0);
      q2Mesh.position.set(halfDist, 0, 0);
      q1Mesh.scale.setScalar(0.85 + qNorm * 0.55);

      field.scale.x = halfDist / 1.4;
      field.scale.y = 0.8 + qNorm * 0.4;
      field.scale.z = 0.8 + qNorm * 0.4;
      field.rotation.x = ctx.motionTime * 0.25;

      const fLen = clamp((0.5 + qNorm) / Math.pow(0.5 + rNorm, 1.5), 0.35, 1.45);
      setArrow(THREE, forceA, [-halfDist, 0.48, 0], [-halfDist + fLen, 0.48, 0]);
      setArrow(THREE, forceB, [halfDist, 0.48, 0], [halfDist - fLen, 0.48, 0]);

      ctx.finish(physicsLayout());
    }

    return kit.api(update, [
      { key: 'charges', point: () => q1Mesh.localToWorld(new THREE.Vector3(0, 0.3, 0)) },
      { key: 'field', point: () => new THREE.Vector3(0, 1.15, 0) }
    ]);
  }

  function srBuildFaradayScene(THREE, lesson, sim) {
    const kit = srEarthSceneKit(THREE, lesson, sim, { accent: '#fbbf24', rimColor: 0x38bdf8, warmColor: 0xf59e0b });

    const magnet = kit.part('magnet', new THREE.Group());
    magnet.position.set(-1.85, 0, 0);
    const north = kit.box(0.55, 1.0, 0.65, 0xef4444, 'magnet');
    north.position.y = 0.5;
    const south = kit.box(0.55, 1.0, 0.65, 0x3b82f6, 'magnet');
    south.position.y = -0.5;
    magnet.add(north, south);

    const coil = kit.part('coil', new THREE.Group());
    coil.position.set(0.3, 0, 0);
    for (let i = -4; i <= 4; i++) {
      const loop = kit.torus(0.95, 0.055, 0xf59e0b, 'coil', 0.92, 0xb45309);
      loop.position.x = i * 0.16;
      loop.rotation.y = Math.PI / 2;
      coil.add(loop);
    }

    const lamp = kit.part('lamp', new THREE.Group());
    lamp.position.set(2.35, 0.3, 0);
    const bulbMat = kit.standard(0xfef08a, 0.2, 0.1, 0xfbbf24, 0.5);
    const bulb = kit.mesh(new THREE.SphereGeometry(0.42, 24, 18), bulbMat, 'lamp');
    const socket = kit.cylinder(0.24, 0.24, 0.4, 0x64748b, 'lamp');
    socket.position.y = -0.45;
    const bulbGlow = kit.glow(0xfbbf24, 1.8, 0.4);
    lamp.add(bulb, socket, bulbGlow);

    const wireTop = kit.line([[0.9, 0.95, 0], [2.35, 0.95, 0], [2.35, 0.65, 0]], 0x94a3b8, 0.8);
    const wireBot = kit.line([[0.9, -0.95, 0], [2.35, -0.95, 0], [2.35, -0.35, 0]], 0x94a3b8, 0.8);
    decorative(wireTop);
    decorative(wireBot);

    const values = initialValues(lesson, sim);
    function update(time, state, delta, controls, ctx) {
      const cur = state.displayParams || state.params || values;
      const wNorm = normalized(lesson, cur, 0);
      const nNorm = normalized(lesson, cur, 1);
      const omega = mix(2, 12, wNorm);

      magnet.rotation.z = ctx.motionTime * omega * 0.55;
      const eInst = Math.abs(Math.sin(magnet.rotation.z)) * (0.25 + wNorm * 0.55) * (0.4 + nNorm * 0.6);
      bulbMat.emissiveIntensity = 0.25 + eInst * 1.9;
      bulbGlow.material.opacity = 0.15 + eInst * 0.72;
      bulbGlow.scale.setScalar(1.3 + eInst * 1.2);

      ctx.finish(physicsLayout());
    }

    return kit.api(update, [
      { key: 'magnet', point: () => magnet.localToWorld(new THREE.Vector3(0, 0.9, 0)) },
      { key: 'coil', point: () => coil.localToWorld(new THREE.Vector3(0, 0.95, 0)) },
      { key: 'lamp', point: () => lamp.localToWorld(new THREE.Vector3(0, 0.4, 0)) }
    ]);
  }

  function srBuildPhotoelectricScene(THREE, lesson, sim) {
    const kit = srEarthSceneKit(THREE, lesson, sim, { accent: '#a78bfa', rimColor: 0x38bdf8, warmColor: 0x34d399 });

    const cathode = kit.part('cathode', new THREE.Group());
    const plate = kit.box(0.28, 2.8, 1.8, 0x64748b, 'cathode', 0.35, 0.75);
    plate.position.set(-1.3, 0, 0);
    cathode.add(plate);
    const anode = kit.box(0.2, 2.4, 1.6, 0x94a3b8, 'cathode', 0.4, 0.65);
    anode.position.set(2.3, 0, 0);
    cathode.add(anode);

    const photons = kit.part('photons', new THREE.Group());
    const photonMat = kit.standard(0x8b5cf6, 0.2, 0.1, 0x8b5cf6, 1.2);
    const photonList = [];
    for (let i = 0; i < 10; i++) {
      const pMesh = kit.mesh(new THREE.SphereGeometry(0.11, 12, 10), photonMat, 'photons');
      photons.add(pMesh);
      photonList.push(pMesh);
    }

    const electrons = kit.part('electrons', new THREE.Group());
    const eMat = kit.standard(0x38bdf8, 0.2, 0.1, 0x38bdf8, 1.0);
    const eList = [];
    for (let i = 0; i < 12; i++) {
      const eMesh = kit.mesh(new THREE.SphereGeometry(0.08, 10, 8), eMat, 'electrons');
      electrons.add(eMesh);
      eList.push(eMesh);
    }

    const values = initialValues(lesson, sim);
    function update(time, state, delta, controls, ctx) {
      const cur = state.displayParams || state.params || values;
      const lambda = clamp(num(cur[0], 300), 180, 700);
      const workFunc = clamp(num(cur[1], 2.3), 1.8, 5.0);
      const eps = 1240 / lambda;
      const kMax = Math.max(0, eps - workFunc);

      // Map wavelength to visible/UV color
      const hue = clamp((lambda - 200) / 500, 0, 1);
      const pColor = new THREE.Color().setHSL(0.76 * (1 - hue), 0.9, 0.6);
      photonMat.color.copy(pColor);
      photonMat.emissive.copy(pColor);

      for (let i = 0; i < photonList.length; i++) {
        const u = fract(ctx.motionTime * 0.65 + i / photonList.length);
        const px = mix(-3.2, -1.4, u);
        const py = mix(1.6, -0.6 + (i % 4) * 0.42, u);
        photonList[i].position.set(px, py, ((i % 3) - 1) * 0.4);
      }

      electrons.visible = kMax > 0.01;
      if (electrons.visible) {
        const eSpeed = 0.4 + Math.sqrt(kMax) * 0.65;
        for (let i = 0; i < eList.length; i++) {
          const u = fract(ctx.motionTime * eSpeed + i / eList.length);
          const ex = mix(-1.1, 2.15, u);
          const ey = ((i % 5) - 2) * 0.42 + Math.sin(u * 4 + i) * 0.08;
          eList[i].position.set(ex, ey, ((i % 3) - 1) * 0.35);
        }
      }

      ctx.finish(physicsLayout());
    }

    return kit.api(update, [
      { key: 'photons', point: () => new THREE.Vector3(-2.3, 0.9, 0) },
      { key: 'cathode', point: () => plate.localToWorld(new THREE.Vector3(0, 1.2, 0)) },
      { key: 'electrons', point: () => new THREE.Vector3(0.6, 0.2, 0) }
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
