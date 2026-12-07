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

  function bioLayout() {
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

  function srBuildCellStructureScene(THREE, lesson, sim) {
    const kit = srEarthSceneKit(THREE, lesson, sim, { accent: '#34d399', rimColor: 0x34d399, warmColor: 0x38bdf8 });

    const membrane = kit.part('membrane', new THREE.Group());
    const outerMat = new THREE.MeshPhysicalMaterial({ color: 0x10b981, transparent: true, opacity: 0.28, roughness: 0.25, side: THREE.DoubleSide });
    const cellShell = kit.mesh(new THREE.SphereGeometry(2.1, 32, 24, 0, Math.PI * 1.45), outerMat, 'membrane');
    membrane.add(cellShell);

    const nucleus = kit.part('nucleus', new THREE.Group());
    const nucShell = kit.sphere(0.75, 0x818cf8, 'nucleus', 0x6366f1, 0.45, 24);
    const nucleolus = kit.sphere(0.28, 0xfbbf24, 'nucleus', 0xd97706, 0.65, 16);
    nucleus.add(nucShell, nucleolus);
    const erRing = kit.torus(1.05, 0.07, 0x38bdf8, 'nucleus', 0.75, 0x0284c7);
    erRing.rotation.x = Math.PI / 2.4;
    nucleus.add(erRing);

    const mitochondria = kit.part('mitochondria', new THREE.Group());
    const mitoPositions = [[1.35, -0.45, 0.4], [-1.25, -0.65, 0.65], [1.1, 0.85, -0.5]];
    const mitoList = [];
    mitoPositions.forEach(([x, y, z], i) => {
      const m = kit.mesh(new THREE.CapsuleGeometry ? new THREE.CapsuleGeometry(0.18, 0.42, 6, 12) : new THREE.CylinderGeometry(0.18, 0.18, 0.62, 12), kit.standard(0xf97316, 0.35, 0.1, 0xea580c, 0.5), 'mitochondria');
      m.position.set(x, y, z);
      m.rotation.set(i * 0.8, i * 0.5, 0.6);
      mitochondria.add(m);
      mitoList.push(m);
    });

    const atpPts = kit.particles(24, 0xfef08a, 0.08, 0.85);
    const values = initialValues(lesson, sim);
    function update(time, state, delta, controls, ctx) {
      const cur = state.displayParams || state.params || values;
      const zoomNorm = normalized(lesson, cur, 0);
      const actNorm = normalized(lesson, cur, 1);

      kit.root.rotation.y = ctx.motionTime * 0.14;
      nucShell.scale.setScalar(0.95 + zoomNorm * 0.12);
      mitoList.forEach((m, i) => {
        m.scale.setScalar(0.9 + Math.sin(ctx.motionTime * (1.2 + actNorm) + i) * 0.08);
      });
      for (let i = 0; i < atpPts.count; i++) {
        const ang = ctx.motionTime * (0.5 + actNorm) + i * 0.8;
        const rad = 0.9 + (i % 4) * 0.25;
        atpPts.positions[i * 3] = Math.cos(ang) * rad;
        atpPts.positions[i * 3 + 1] = Math.sin(ang * 1.3 + i) * 0.8;
        atpPts.positions[i * 3 + 2] = Math.sin(ang) * rad;
      }
      atpPts.geometry.attributes.position.needsUpdate = true;
      ctx.finish(bioLayout());
    }

    return kit.api(update, [
      { key: 'nucleus', point: () => nucleus.localToWorld(new THREE.Vector3(0, 0.75, 0)) },
      { key: 'mitochondria', point: () => mitoList[0].localToWorld(new THREE.Vector3(0, 0.2, 0)) },
      { key: 'membrane', point: () => new THREE.Vector3(-1.8, 0.8, 0.3) }
    ]);
  }

  function srBuildOsmosisScene(THREE, lesson, sim) {
    const kit = srEarthSceneKit(THREE, lesson, sim, { accent: '#38bdf8', rimColor: 0x34d399, warmColor: 0xfbbf24 });

    const bilayer = kit.part('bilayer', new THREE.Group());
    const headMat = kit.standard(0x34d399, 0.35, 0.15, 0x059669, 0.25);
    const tailMat = kit.standard(0x94a3b8, 0.6, 0.05);
    for (let x = -2.4; x <= 2.4; x += 0.34) {
      if (Math.abs(x) < 0.48) continue;
      for (let z = -0.8; z <= 0.8; z += 0.4) {
        const hTop = kit.mesh(new THREE.SphereGeometry(0.11, 10, 8), headMat, 'bilayer');
        hTop.position.set(x, 0.52, z);
        const hBot = kit.mesh(new THREE.SphereGeometry(0.11, 10, 8), headMat, 'bilayer');
        hBot.position.set(x, -0.52, z);
        const tail = kit.mesh(new THREE.CylinderGeometry(0.03, 0.03, 0.88, 6), tailMat, 'bilayer');
        tail.position.set(x, 0, z);
        bilayer.add(hTop, hBot, tail);
      }
    }

    const channel = kit.part('channel', new THREE.Group());
    const pore = kit.mesh(new THREE.CylinderGeometry(0.42, 0.42, 1.35, 20, 1, true), kit.standard(0x818cf8, 0.3, 0.2, 0x4f46e5, 0.45), 'channel');
    pore.material.side = THREE.DoubleSide;
    channel.add(pore);

    const waterPts = kit.particles(28, 0x38bdf8, 0.11, 0.92);
    const solutePts = kit.particles(16, 0xfbbf24, 0.13, 0.88);
    const values = initialValues(lesson, sim);
    function update(time, state, delta, controls, ctx) {
      const cur = state.displayParams || state.params || values;
      const conc = clamp(num(cur[0], 0.9), 0.1, 2.0);
      const fluxDir = conc > 0.9 ? 1 : conc < 0.9 ? -1 : 0;
      const speed = 0.25 + Math.abs(conc - 0.9) * 0.9;

      for (let i = 0; i < waterPts.count; i++) {
        const phase = fract(ctx.motionTime * speed * (fluxDir || 0.2) + i / waterPts.count);
        const y = fluxDir === 0 ? Math.sin(ctx.motionTime * 1.4 + i) * 1.2 : mix(-1.8 * fluxDir, 1.8 * fluxDir, phase);
        const funnel = Math.abs(y) < 0.8 ? 0.2 : 1.5;
        waterPts.positions[i * 3] = Math.cos(i * 2.4 + ctx.motionTime) * funnel;
        waterPts.positions[i * 3 + 1] = y;
        waterPts.positions[i * 3 + 2] = Math.sin(i * 2.4 + ctx.motionTime) * funnel * 0.5;
      }
      waterPts.geometry.attributes.position.needsUpdate = true;

      const solVisible = Math.max(4, Math.round((conc / 2.0) * solutePts.count));
      for (let i = 0; i < solutePts.count; i++) {
        solutePts.positions[i * 3] = (rand(i, 41) - 0.5) * 4.4;
        solutePts.positions[i * 3 + 1] = i < solVisible ? 1.05 + rand(i, 42) * 0.95 : 99;
        solutePts.positions[i * 3 + 2] = (rand(i, 43) - 0.5) * 1.4;
      }
      solutePts.geometry.attributes.position.needsUpdate = true;

      ctx.finish(bioLayout());
    }

    return kit.api(update, [
      { key: 'bilayer', point: () => new THREE.Vector3(-1.6, 0.55, 0) },
      { key: 'channel', point: () => new THREE.Vector3(0, 0.55, 0) }
    ]);
  }

  function srBuildEnzymeScene(THREE, lesson, sim) {
    const kit = srEarthSceneKit(THREE, lesson, sim, { accent: '#34d399', rimColor: 0x34d399, warmColor: 0xf43f5e });

    const enzyme = kit.part('enzyme', new THREE.Group());
    const enzMat = kit.standard(0x10b981, 0.35, 0.15, 0x047857, 0.35);
    const body = kit.mesh(new THREE.TorusGeometry(1.1, 0.48, 18, 36, Math.PI * 1.55), enzMat, 'enzyme');
    body.rotation.z = Math.PI * 0.22;
    enzyme.add(body);

    const substrate = kit.part('substrate', new THREE.Group());
    const subMesh = kit.mesh(new THREE.DodecahedronGeometry(0.46, 0), kit.standard(0xfbbf24, 0.3, 0.15, 0xd97706, 0.5), 'substrate');
    const prodA = kit.sphere(0.28, 0x38bdf8, 'substrate', 0x0284c7, 0.5, 16);
    const prodB = kit.sphere(0.28, 0xf472b6, 'substrate', 0xdb2777, 0.5, 16);
    substrate.add(subMesh, prodA, prodB);

    const healthyCol = new THREE.Color(0x10b981);
    const denatCol = new THREE.Color(0xef4444);
    const values = initialValues(lesson, sim);
    function update(time, state, delta, controls, ctx) {
      const cur = state.displayParams || state.params || values;
      const temp = clamp(num(cur[0], 37), 10, 75);
      const ph = clamp(num(cur[1], 7.0), 2, 11);
      const tFactor = temp <= 40 ? Math.exp(-Math.pow((temp - 38) / 17, 2)) : Math.exp(-Math.pow((temp - 40) / 10, 2));
      const pFactor = Math.exp(-Math.pow((ph - 7.0) / 2.2, 2));
      const activity = tFactor * pFactor;
      const denat = temp > 45 || Math.abs(ph - 7) > 2.5 ? clamp(1 - activity, 0, 1) : 0;

      enzMat.color.copy(healthyCol).lerp(denatCol, denat);
      enzMat.emissive.copy(enzMat.color);
      body.scale.set(1 + denat * 0.32, 1 - denat * 0.25, 1);
      body.rotation.z = Math.PI * 0.22 + denat * 0.45;

      const u = fract(ctx.motionTime * (0.2 + activity * 0.75));
      if (u < 0.45 || denat > 0.65) {
        subMesh.visible = true;
        prodA.visible = false;
        prodB.visible = false;
        const approach = denat > 0.65 ? Math.sin(ctx.motionTime * 2) * 0.25 : 0;
        subMesh.position.set(mix(2.6, 0.35 + denat * 1.1, u / 0.45), approach, 0);
      } else {
        subMesh.visible = false;
        prodA.visible = true;
        prodB.visible = true;
        const out = (u - 0.45) / 0.55;
        prodA.position.set(mix(0.35, 2.5, out), out * 1.1, 0.2);
        prodB.position.set(mix(0.35, 2.5, out), -out * 1.1, -0.2);
      }

      ctx.finish(bioLayout());
    }

    return kit.api(update, [
      { key: 'enzyme', point: () => new THREE.Vector3(-0.6, 0.7, 0) },
      { key: 'substrate', point: () => new THREE.Vector3(1.4, 0.2, 0) }
    ]);
  }

  function srBuildPhotosynthesisScene(THREE, lesson, sim) {
    const kit = srEarthSceneKit(THREE, lesson, sim, { accent: '#34d399', rimColor: 0x34d399, warmColor: 0xfbbf24 });

    const stroma = kit.part('stroma', new THREE.Group());
    const outerShell = kit.mesh(new THREE.SphereGeometry(2.2, 28, 20, 0, Math.PI * 1.5), new THREE.MeshPhysicalMaterial({ color: 0x059669, transparent: true, opacity: 0.28, side: THREE.DoubleSide }), 'stroma');
    outerShell.scale.set(1.35, 0.78, 0.95);
    stroma.add(outerShell);

    const thylakoid = kit.part('thylakoid', new THREE.Group());
    for (let stack = -1; stack <= 1; stack++) {
      for (let disc = 0; disc < 4; disc++) {
        const d = kit.cylinder(0.38, 0.38, 0.14, 0x10b981, 'thylakoid', 20);
        d.position.set(stack * 1.05 - 0.4, -0.45 + disc * 0.22, (stack % 2) * 0.25);
        thylakoid.add(d);
      }
    }

    const photonPts = kit.particles(18, 0xfef08a, 0.12, 0.95);
    const o2Pts = kit.particles(20, 0x38bdf8, 0.11, 0.9);
    const values = initialValues(lesson, sim);
    function update(time, state, delta, controls, ctx) {
      const cur = state.displayParams || state.params || values;
      const lightNorm = normalized(lesson, cur, 0);
      const co2Norm = normalized(lesson, cur, 1);
      const rate = 0.25 + Math.min(lightNorm, co2Norm * 1.05) * 0.95;

      for (let i = 0; i < photonPts.count; i++) {
        const u = fract(ctx.motionTime * (0.4 + lightNorm * 0.8) + i / photonPts.count);
        photonPts.positions[i * 3] = mix(-2.8, -0.4 + (i % 3) * 0.6, u);
        photonPts.positions[i * 3 + 1] = mix(2.2, -0.1, u);
        photonPts.positions[i * 3 + 2] = ((i % 3) - 1) * 0.35;
      }
      photonPts.geometry.attributes.position.needsUpdate = true;

      for (let i = 0; i < o2Pts.count; i++) {
        const u = fract(ctx.motionTime * rate + i / o2Pts.count);
        o2Pts.positions[i * 3] = -0.3 + ((i % 4) - 1.5) * 0.5;
        o2Pts.positions[i * 3 + 1] = mix(0.0, 2.3, u);
        o2Pts.positions[i * 3 + 2] = Math.sin(u * 5 + i) * 0.3;
      }
      o2Pts.geometry.attributes.position.needsUpdate = true;
      ctx.finish(bioLayout());
    }

    return kit.api(update, [
      { key: 'thylakoid', point: () => new THREE.Vector3(-0.4, 0.1, 0.3) },
      { key: 'stroma', point: () => new THREE.Vector3(1.5, 0.35, 0) }
    ]);
  }

  function srBuildRespirationScene(THREE, lesson, sim) {
    const kit = srEarthSceneKit(THREE, lesson, sim, { accent: '#fb923c', rimColor: 0xfbbf24, warmColor: 0x38bdf8 });

    const cristae = kit.part('cristae', new THREE.Group());
    const outer = kit.mesh(new THREE.SphereGeometry(2.1, 28, 20, 0, Math.PI * 1.5), new THREE.MeshPhysicalMaterial({ color: 0xea580c, transparent: true, opacity: 0.25, side: THREE.DoubleSide }), 'cristae');
    outer.scale.set(1.4, 0.72, 0.9);
    cristae.add(outer);

    const innerPts = [];
    for (let i = 0; i <= 40; i++) {
      const u = i / 40;
      const x = mix(-2.1, 2.1, u);
      const y = Math.sin(u * Math.PI * 9) * 0.65;
      innerPts.push([x, y, 0]);
    }
    const innerFold = kit.curve(innerPts, 0xf97316, 0.08, 0.88, 'cristae');
    cristae.add(innerFold);

    const atp = kit.part('atp', new THREE.Group());
    const rotor = kit.torus(0.45, 0.08, 0xfef08a, 'atp', 0.95, 0xfbbf24);
    rotor.position.set(1.2, 0, 0.45);
    atp.add(rotor);

    const atpPts = kit.particles(24, 0xfef08a, 0.12, 0.95);
    const values = initialValues(lesson, sim);
    function update(time, state, delta, controls, ctx) {
      const cur = state.displayParams || state.params || values;
      const gluc = normalized(lesson, cur, 0);
      const oxy = normalized(lesson, cur, 1);
      const yieldRate = 0.2 + Math.min(gluc, oxy) * 0.95;

      rotor.rotation.z = ctx.motionTime * (1.2 + yieldRate * 3.0);
      for (let i = 0; i < atpPts.count; i++) {
        const u = fract(ctx.motionTime * yieldRate * 0.8 + i / atpPts.count);
        const a = i * 1.7 + ctx.motionTime * 0.6;
        atpPts.positions[i * 3] = mix(1.2, 1.2 + Math.cos(a) * 1.4, u);
        atpPts.positions[i * 3 + 1] = mix(0, 1.6 * Math.sin(a * 0.7 + 0.5), u);
        atpPts.positions[i * 3 + 2] = 0.45 + Math.sin(u * 4) * 0.4;
      }
      atpPts.geometry.attributes.position.needsUpdate = true;
      ctx.finish(bioLayout());
    }

    return kit.api(update, [
      { key: 'cristae', point: () => new THREE.Vector3(-0.8, 0.35, 0) },
      { key: 'atp', point: () => rotor.localToWorld(new THREE.Vector3(0, 0.45, 0)) }
    ]);
  }

  function srBuildMitosisScene(THREE, lesson, sim) {
    const kit = srEarthSceneKit(THREE, lesson, sim, { accent: '#a78bfa', rimColor: 0x38bdf8, warmColor: 0x34d399 });

    const spindle = kit.part('spindle', new THREE.Group());
    const cellA = kit.mesh(new THREE.SphereGeometry(1.7, 24, 18), new THREE.MeshPhysicalMaterial({ color: 0x34d399, transparent: true, opacity: 0.2, side: THREE.DoubleSide }), 'spindle');
    const cellB = kit.mesh(new THREE.SphereGeometry(1.7, 24, 18), new THREE.MeshPhysicalMaterial({ color: 0x34d399, transparent: true, opacity: 0.2, side: THREE.DoubleSide }), 'spindle');
    spindle.add(cellA, cellB);

    const poleL = kit.sphere(0.16, 0xfbbf24, 'spindle', 0xf59e0b, 0.7, 14);
    const poleR = kit.sphere(0.16, 0xfbbf24, 'spindle', 0xf59e0b, 0.7, 14);
    spindle.add(poleL, poleR);

    const chromosomes = kit.part('chromosomes', new THREE.Group());
    const pairs = [];
    for (let i = 0; i < 6; i++) {
      const y = (i - 2.5) * 0.42;
      const cL = kit.box(0.32, 0.12, 0.14, i % 2 ? 0xa78bfa : 0x38bdf8, 'chromosomes');
      const cR = kit.box(0.32, 0.12, 0.14, i % 2 ? 0xa78bfa : 0x38bdf8, 'chromosomes');
      cL.position.set(0, y, (i % 2 - 0.5) * 0.3);
      cR.position.set(0, y, (i % 2 - 0.5) * 0.3);
      chromosomes.add(cL, cR);
      pairs.push({ cL, cR, y });
    }

    const values = initialValues(lesson, sim);
    function update(time, state, delta, controls, ctx) {
      const cur = state.displayParams || state.params || values;
      const phase = clamp(num(cur[0], 45), 0, 100) / 100;
      const nstCount = clamp(Math.round(num(cur[1], 6) / 2), 2, 6);

      const sep = phase < 0.35 ? 0 : clamp((phase - 0.35) / 0.5, 0, 1);
      const pinch = clamp((phase - 0.65) / 0.35, 0, 1);

      cellA.position.x = -pinch * 1.45;
      cellB.position.x = pinch * 1.45;
      cellA.scale.setScalar(1 - pinch * 0.25);
      cellB.scale.setScalar(1 - pinch * 0.25);

      poleL.position.set(-1.5 - pinch * 0.5, 0, 0);
      poleR.position.set(1.5 + pinch * 0.5, 0, 0);

      for (let i = 0; i < pairs.length; i++) {
        const show = i < nstCount;
        pairs[i].cL.visible = show;
        pairs[i].cR.visible = show;
        const pull = sep * 1.45;
        pairs[i].cL.position.x = -0.14 - pull;
        pairs[i].cR.position.x = 0.14 + pull;
      }

      ctx.finish(bioLayout());
    }

    return kit.api(update, [
      { key: 'chromosomes', point: () => new THREE.Vector3(0, 0.45, 0) },
      { key: 'spindle', point: () => poleL.localToWorld(new THREE.Vector3(0, 0.2, 0)) }
    ]);
  }

  function srBuildMeiosisScene(THREE, lesson, sim) {
    const kit = srEarthSceneKit(THREE, lesson, sim, { accent: '#f472b6', rimColor: 0x38bdf8, warmColor: 0xa78bfa });

    const tetrad = kit.part('tetrad', new THREE.Group());
    tetrad.position.set(-1.35, 0, 0);
    const chrA = kit.box(0.24, 1.4, 0.22, 0x38bdf8, 'tetrad');
    chrA.position.x = -0.22;
    const chrB = kit.box(0.24, 1.4, 0.22, 0xf472b6, 'tetrad');
    chrB.position.x = 0.22;
    const tipA = kit.box(0.26, 0.38, 0.24, 0xf472b6, 'tetrad');
    tipA.position.set(-0.22, -0.52, 0);
    const tipB = kit.box(0.26, 0.38, 0.24, 0x38bdf8, 'tetrad');
    tipB.position.set(0.22, -0.52, 0);
    tetrad.add(chrA, chrB, tipA, tipB);

    const gametes = kit.part('gametes', new THREE.Group());
    gametes.position.set(1.45, 0, 0);
    const cellOffsets = [[0, 0.95], [0.95, 0], [0, -0.95], [-0.95, 0]];
    const gameteCells = cellOffsets.map(([x, y], i) => {
      const g = kit.sphere(0.45, i % 2 ? 0x38bdf8 : 0xf472b6, 'gametes', i % 2 ? 0x0284c7 : 0xdb2777, 0.38, 18);
      g.position.set(x, y, 0);
      gametes.add(g);
      return g;
    });

    const values = initialValues(lesson, sim);
    function update(time, state, delta, controls, ctx) {
      const cur = state.displayParams || state.params || values;
      const crossNorm = normalized(lesson, cur, 0);
      tipA.visible = crossNorm > 0.08;
      tipB.visible = crossNorm > 0.08;
      tipA.scale.y = 0.4 + crossNorm * 0.8;
      tipB.scale.y = 0.4 + crossNorm * 0.8;

      tetrad.rotation.y = Math.sin(ctx.motionTime * 0.5) * 0.35;
      gameteCells.forEach((g, idx) => {
        g.scale.setScalar(0.92 + Math.sin(ctx.motionTime * 1.4 + idx) * 0.08);
      });
      ctx.finish(bioLayout());
    }

    return kit.api(update, [
      { key: 'tetrad', point: () => tetrad.localToWorld(new THREE.Vector3(0, 0.65, 0)) },
      { key: 'gametes', point: () => gametes.localToWorld(new THREE.Vector3(0, 1.0, 0)) }
    ]);
  }

  function srBuildDnaReplicationScene(THREE, lesson, sim) {
    const kit = srEarthSceneKit(THREE, lesson, sim, { accent: '#2dd4bf', rimColor: 0x38bdf8, warmColor: 0xfbbf24 });

    const helix = kit.part('helix', new THREE.Group());
    const s1Pts = [];
    const s2Pts = [];
    for (let i = 0; i <= 18; i++) {
      const u = i / 18;
      const x = mix(-3.1, -0.1, u);
      const a = u * TAU * 1.25;
      s1Pts.push([x, Math.cos(a) * 0.65, Math.sin(a) * 0.65]);
      s2Pts.push([x, Math.cos(a + Math.PI) * 0.65, Math.sin(a + Math.PI) * 0.65]);
    }
    helix.add(kit.curve(s1Pts, 0x2dd4bf, 0.055, 0.92, 'helix'));
    helix.add(kit.curve(s2Pts, 0x38bdf8, 0.055, 0.92, 'helix'));

    for (let i = 0; i < 8; i++) {
      const u = (i + 0.5) / 8;
      const x = mix(-3.0, -0.2, u);
      const a = u * TAU * 1.25;
      const rung = kit.line([
        [x, Math.cos(a) * 0.62, Math.sin(a) * 0.62],
        [x, Math.cos(a + Math.PI) * 0.62, Math.sin(a + Math.PI) * 0.62]
      ], i % 2 ? 0xfbbf24 : 0x34d399, 0.9, 'helix');
      helix.add(rung);
    }

    const helicase = kit.part('helicase', new THREE.Group());
    const ring = kit.torus(0.56, 0.14, 0xfbbf24, 'helicase', 0.92, 0xd97706);
    ring.rotation.y = Math.PI / 2;
    ring.position.set(-0.05, 0, 0);
    helicase.add(ring);

    const daughter = kit.part('daughter', new THREE.Group());
    const topBranch = kit.curve([[-0.05, 0.25, 0], [1.4, 0.95, 0.2], [2.9, 1.35, -0.1]], 0x2dd4bf, 0.05, 0.92, 'daughter');
    const topNew = kit.curve([[0.25, 0.15, 0.1], [1.5, 0.72, -0.15], [2.9, 1.08, 0.15]], 0xf472b6, 0.045, 0.92, 'daughter');
    const botBranch = kit.curve([[-0.05, -0.25, 0], [1.4, -0.95, -0.2], [2.9, -1.35, 0.1]], 0x38bdf8, 0.05, 0.92, 'daughter');
    const botNew = kit.curve([[0.25, -0.15, -0.1], [1.5, -0.72, 0.15], [2.9, -1.08, -0.15]], 0xfbbf24, 0.045, 0.92, 'daughter');
    daughter.add(topBranch, topNew, botBranch, botNew);

    const values = initialValues(lesson, sim);
    function update(time, state, delta, controls, ctx) {
      const cur = state.displayParams || state.params || values;
      const rate = clamp(num(cur[0], 1.0), 0.4, 2.0);
      ring.rotation.x = ctx.motionTime * rate * 1.8;
      ring.position.x = -0.05 + Math.sin(ctx.motionTime * rate) * 0.12;
      helix.rotation.x = ctx.motionTime * 0.35 * rate;
      ctx.finish(bioLayout());
    }

    return kit.api(update, [
      { key: 'helix', point: () => new THREE.Vector3(-1.7, 0.65, 0) },
      { key: 'helicase', point: () => ring.localToWorld(new THREE.Vector3(0, 0.55, 0)) },
      { key: 'daughter', point: () => new THREE.Vector3(1.8, 1.15, 0) }
    ]);
  }

  function srBuildTranscriptionScene(THREE, lesson, sim) {
    const kit = srEarthSceneKit(THREE, lesson, sim, { accent: '#38bdf8', rimColor: 0x34d399, warmColor: 0xf472b6 });

    const template = kit.curve([[-3.2, 0.3, 0], [-1.2, 0.45, 0], [0, 0.85, 0], [1.2, 0.45, 0], [3.2, 0.3, 0]], 0x38bdf8, 0.055, 0.85);
    const coding = kit.curve([[-3.2, -0.3, 0], [-1.2, -0.45, 0], [0, -0.85, 0], [1.2, -0.45, 0], [3.2, -0.3, 0]], 0x2dd4bf, 0.055, 0.85);
    decorative(template);
    decorative(coding);

    const polymerase = kit.part('polymerase', new THREE.Group());
    const polMesh = kit.sphere(0.68, 0xa78bfa, 'polymerase', 0x6d28d9, 0.45, 22);
    polMesh.material.transparent = true;
    polMesh.material.opacity = 0.72;
    polymerase.add(polMesh);

    const mrna = kit.part('mrna', new THREE.Group());
    const rnaLine = kit.curve([[0, -0.1, 0.25], [0.8, -0.9, 0.45], [1.8, -1.35, 0.2], [2.8, -1.5, -0.2]], 0xf472b6, 0.06, 0.95, 'mrna');
    mrna.add(rnaLine);

    const values = initialValues(lesson, sim);
    function update(time, state, delta, controls, ctx) {
      const cur = state.displayParams || state.params || values;
      const rate = clamp(num(cur[0], 1.0), 0.4, 2.0);
      polymerase.position.x = Math.sin(ctx.motionTime * 0.45 * rate) * 0.55;
      mrna.position.x = polymerase.position.x;
      mrna.scale.y = 0.85 + Math.sin(ctx.motionTime * rate * 1.4) * 0.1;
      ctx.finish(bioLayout());
    }

    return kit.api(update, [
      { key: 'polymerase', point: () => polymerase.localToWorld(new THREE.Vector3(0, 0.65, 0)) },
      { key: 'mrna', point: () => mrna.localToWorld(new THREE.Vector3(1.5, -1.25, 0.2)) }
    ]);
  }

  function srBuildTranslationScene(THREE, lesson, sim) {
    const kit = srEarthSceneKit(THREE, lesson, sim, { accent: '#f472b6', rimColor: 0x38bdf8, warmColor: 0xfbbf24 });

    const mrnaRibbon = kit.box(6.4, 0.14, 0.5, 0xf472b6);
    mrnaRibbon.position.set(0, -0.25, 0);
    decorative(mrnaRibbon);

    const ribosome = kit.part('ribosome', new THREE.Group());
    const largeSub = kit.sphere(0.82, 0x38bdf8, 'ribosome', 0x0284c7, 0.35, 22);
    largeSub.scale.set(1.25, 0.95, 0.95);
    largeSub.position.y = 0.38;
    const smallSub = kit.sphere(0.58, 0x818cf8, 'ribosome', 0x4f46e5, 0.35, 20);
    smallSub.scale.set(1.15, 0.65, 0.9);
    smallSub.position.y = -0.62;
    ribosome.add(largeSub, smallSub);

    const polypeptide = kit.part('polypeptide', new THREE.Group());
    const beads = [];
    for (let i = 0; i < 12; i++) {
      const bead = kit.sphere(0.14, i % 3 === 0 ? 0xfbbf24 : i % 3 === 1 ? 0x34d399 : 0xf472b6, 'polypeptide', 0x000000, 0, 12);
      bead.position.set(Math.sin(i * 0.65) * 0.28, 0.95 + i * 0.18, Math.cos(i * 0.65) * 0.22);
      polypeptide.add(bead);
      beads.push(bead);
    }

    const values = initialValues(lesson, sim);
    function update(time, state, delta, controls, ctx) {
      const cur = state.displayParams || state.params || values;
      const rate = clamp(num(cur[0], 1.0), 0.4, 2.0);
      const trnaPool = normalized(lesson, cur, 1);
      const slideX = mix(-1.8, 1.8, fract(ctx.motionTime * 0.16 * rate));

      ribosome.position.x = slideX;
      polypeptide.position.x = slideX;
      const visibleCount = Math.max(2, Math.round(2 + (fract(ctx.motionTime * 0.16 * rate)) * 10 * (0.3 + trnaPool * 0.7)));
      beads.forEach((b, i) => { b.visible = i < visibleCount; });

      ctx.finish(bioLayout());
    }

    return kit.api(update, [
      { key: 'ribosome', point: () => ribosome.localToWorld(new THREE.Vector3(0, 0.2, 0)) },
      { key: 'polypeptide', point: () => polypeptide.localToWorld(new THREE.Vector3(0, 1.8, 0)) }
    ]);
  }

  function srBuildOperonScene(THREE, lesson, sim) {
    const kit = srEarthSceneKit(THREE, lesson, sim, { accent: '#fbbf24', rimColor: 0x34d399, warmColor: 0xf43f5e });

    const dnaTrack = kit.box(6.6, 0.22, 0.55, 0x334155);
    dnaTrack.position.set(0, -0.35, 0);
    decorative(dnaTrack);

    const operator = kit.part('operator', new THREE.Group());
    const pBlock = kit.box(1.0, 0.34, 0.65, 0x38bdf8, 'operator');
    pBlock.position.set(-2.1, -0.25, 0);
    const oBlock = kit.box(0.95, 0.34, 0.65, 0xf59e0b, 'operator');
    oBlock.position.set(-0.9, -0.25, 0);
    const repressor = kit.sphere(0.42, 0xf43f5e, 'operator', 0xe11d48, 0.45, 20);
    operator.add(pBlock, oBlock, repressor);

    const genes = kit.part('genes', new THREE.Group());
    const zBlock = kit.box(1.15, 0.36, 0.68, 0x34d399, 'genes');
    zBlock.position.set(0.5, -0.25, 0);
    const yBlock = kit.box(1.05, 0.36, 0.68, 0x2dd4bf, 'genes');
    yBlock.position.set(1.75, -0.25, 0);
    const aBlock = kit.box(0.95, 0.36, 0.68, 0x818cf8, 'genes');
    aBlock.position.set(2.9, -0.25, 0);
    genes.add(zBlock, yBlock, aBlock);

    const rnaPol = kit.sphere(0.45, 0x34d399, 'genes', 0x10b981, 0.6, 18);
    genes.add(rnaPol);

    const values = initialValues(lesson, sim);
    function update(time, state, delta, controls, ctx) {
      const cur = state.displayParams || state.params || values;
      const lac = clamp(num(cur[0], 65), 0, 100);
      const rep = clamp(num(cur[1], 70), 20, 100);
      const active = lac > 25;

      repressor.position.set(active ? -1.1 : -0.9, active ? 1.25 : 0.25, 0);
      repressor.scale.setScalar(0.75 + (rep / 100) * 0.4);

      rnaPol.visible = active;
      if (active) {
        const u = fract(ctx.motionTime * (0.25 + (lac / 100) * 0.5));
        rnaPol.position.set(mix(-2.1, 3.1, u), 0.38, 0);
      }

      ctx.finish(bioLayout());
    }

    return kit.api(update, [
      { key: 'operator', point: () => oBlock.localToWorld(new THREE.Vector3(0, 0.45, 0)) },
      { key: 'genes', point: () => yBlock.localToWorld(new THREE.Vector3(0, 0.4, 0)) }
    ]);
  }

  function srBuildCirculationScene(THREE, lesson, sim) {
    const kit = srEarthSceneKit(THREE, lesson, sim, { accent: '#f43f5e', rimColor: 0x38bdf8, warmColor: 0xef4444 });

    const heart = kit.part('heart', new THREE.Group());
    const leftSide = kit.sphere(0.65, 0xef4444, 'heart', 0xdc2626, 0.45, 22);
    leftSide.position.set(0.32, 0, 0);
    const rightSide = kit.sphere(0.62, 0x3b82f6, 'heart', 0x2563eb, 0.45, 22);
    rightSide.position.set(-0.32, 0, 0);
    heart.add(leftSide, rightSide);

    const loops = kit.part('loops', new THREE.Group());
    const lungCurve = kit.curve([[-0.35, 0.3, 0], [-1.3, 1.5, 0.2], [0, 2.0, 0], [1.3, 1.5, -0.2], [0.35, 0.3, 0]], 0x38bdf8, 0.06, 0.6, 'loops');
    const bodyCurve = kit.curve([[0.35, -0.3, 0], [1.8, -1.35, 0.25], [0, -2.0, 0], [-1.8, -1.35, -0.25], [-0.35, -0.3, 0]], 0xf43f5e, 0.06, 0.6, 'loops');
    loops.add(lungCurve, bodyCurve);

    const redCells = kit.particles(20, 0xf87171, 0.12, 0.95);
    const blueCells = kit.particles(20, 0x60a5fa, 0.12, 0.95);
    const values = initialValues(lesson, sim);
    function update(time, state, delta, controls, ctx) {
      const cur = state.displayParams || state.params || values;
      const bpm = clamp(num(cur[0], 75), 50, 160);
      const freq = bpm / 60;
      const beat = 1 + Math.pow(Math.max(0, Math.sin(ctx.motionTime * freq * Math.PI)), 4) * 0.18;
      heart.scale.setScalar(beat);

      const lungPath = lungCurve.userData.curve;
      const bodyPath = bodyCurve.userData.curve;
      for (let i = 0; i < 20; i++) {
        const ptB = lungPath.getPointAt(fract(ctx.motionTime * freq * 0.28 + i / 20));
        blueCells.positions[i * 3] = ptB.x;
        blueCells.positions[i * 3 + 1] = ptB.y;
        blueCells.positions[i * 3 + 2] = ptB.z;

        const ptR = bodyPath.getPointAt(fract(ctx.motionTime * freq * 0.28 + i / 20));
        redCells.positions[i * 3] = ptR.x;
        redCells.positions[i * 3 + 1] = ptR.y;
        redCells.positions[i * 3 + 2] = ptR.z;
      }
      blueCells.geometry.attributes.position.needsUpdate = true;
      redCells.geometry.attributes.position.needsUpdate = true;
      ctx.finish(bioLayout());
    }

    return kit.api(update, [
      { key: 'heart', point: () => new THREE.Vector3(0, 0.35, 0) },
      { key: 'loops', point: () => new THREE.Vector3(1.5, -1.1, 0) }
    ]);
  }

  function srBuildLungScene(THREE, lesson, sim) {
    const kit = srEarthSceneKit(THREE, lesson, sim, { accent: '#38bdf8', rimColor: 0x34d399, warmColor: 0xf472b6 });

    const alveoli = kit.part('alveoli', new THREE.Group());
    const trachea = kit.cylinder(0.22, 0.22, 1.5, 0x94a3b8, 'alveoli');
    trachea.position.y = 1.4;
    const lobeL = kit.sphere(0.95, 0xf472b6, 'alveoli', 0xdb2777, 0.32, 22);
    lobeL.scale.set(0.85, 1.25, 0.78);
    lobeL.position.set(-0.98, 0.1, 0);
    const lobeR = kit.sphere(0.95, 0xf472b6, 'alveoli', 0xdb2777, 0.32, 22);
    lobeR.scale.set(0.85, 1.25, 0.78);
    lobeR.position.set(0.98, 0.1, 0);
    alveoli.add(trachea, lobeL, lobeR);

    const diaphragm = kit.part('diaphragm', new THREE.Group());
    const dome = kit.mesh(new THREE.CylinderGeometry(2.1, 2.2, 0.22, 28), kit.standard(0xef4444, 0.5, 0.08, 0xb91c1c, 0.25), 'diaphragm');
    dome.position.set(0, -1.45, 0);
    diaphragm.add(dome);

    const o2Pts = kit.particles(20, 0x38bdf8, 0.11, 0.92);
    const values = initialValues(lesson, sim);
    function update(time, state, delta, controls, ctx) {
      const cur = state.displayParams || state.params || values;
      const rate = clamp(num(cur[0], 16), 10, 32) / 16;
      const depth = normalized(lesson, cur, 1);

      const breath = (0.5 + 0.5 * Math.sin(ctx.motionTime * rate * 1.8));
      const inflate = 1 + breath * (0.08 + depth * 0.18);
      lobeL.scale.set(0.85 * inflate, 1.25 * inflate, 0.78 * inflate);
      lobeR.scale.set(0.85 * inflate, 1.25 * inflate, 0.78 * inflate);
      dome.position.y = -1.35 - breath * (0.12 + depth * 0.25);

      for (let i = 0; i < o2Pts.count; i++) {
        const u = fract(ctx.motionTime * rate * 0.55 + i / o2Pts.count);
        o2Pts.positions[i * 3] = (i % 2 ? 1 : -1) * mix(0, 0.95, u);
        o2Pts.positions[i * 3 + 1] = mix(2.0, 0.1, u);
        o2Pts.positions[i * 3 + 2] = Math.sin(i * 1.4) * 0.35;
      }
      o2Pts.geometry.attributes.position.needsUpdate = true;
      ctx.finish(bioLayout());
    }

    return kit.api(update, [
      { key: 'alveoli', point: () => lobeR.localToWorld(new THREE.Vector3(0.4, 0.5, 0)) },
      { key: 'diaphragm', point: () => dome.localToWorld(new THREE.Vector3(0, 0.15, 0)) }
    ]);
  }

  function srBuildReflexScene(THREE, lesson, sim) {
    const kit = srEarthSceneKit(THREE, lesson, sim, { accent: '#fbbf24', rimColor: 0x38bdf8, warmColor: 0x34d399 });

    const pathway = kit.part('pathway', new THREE.Group());
    const sensoryCurve = kit.curve([[-2.9, -0.8, 0], [-1.5, 0.2, 0.2], [0, 1.15, 0]], 0x38bdf8, 0.055, 0.85, 'pathway');
    const motorCurve = kit.curve([[0, 1.15, 0], [1.5, 0.2, -0.2], [2.9, -0.8, 0]], 0x34d399, 0.055, 0.85, 'pathway');
    const receptor = kit.sphere(0.3, 0xfbbf24, 'pathway', 0xf59e0b, 0.6, 16);
    receptor.position.set(-2.9, -0.8, 0);
    const muscle = kit.box(0.8, 0.45, 0.5, 0xf43f5e, 'pathway');
    muscle.position.set(2.9, -0.8, 0);
    pathway.add(sensoryCurve, motorCurve, receptor, muscle);

    const synapse = kit.part('synapse', new THREE.Group());
    const cnsNode = kit.sphere(0.52, 0xa78bfa, 'synapse', 0x7c3aed, 0.5, 20);
    cnsNode.position.set(0, 1.15, 0);
    synapse.add(cnsNode);

    const impulse = kit.sphere(0.18, 0xfef08a, 'pathway', 0xfbbf24, 1.2, 14);
    pathway.add(impulse);

    const values = initialValues(lesson, sim);
    function update(time, state, delta, controls, ctx) {
      const cur = state.displayParams || state.params || values;
      const stim = clamp(num(cur[0], 70), 10, 100);
      const trans = normalized(lesson, cur, 1);

      impulse.visible = stim >= 20;
      if (impulse.visible) {
        const u = fract(ctx.motionTime * (0.4 + trans * 0.55));
        const pt = u < 0.5
          ? sensoryCurve.userData.curve.getPointAt(u * 2)
          : motorCurve.userData.curve.getPointAt((u - 0.5) * 2);
        impulse.position.copy(pt);
        muscle.scale.setScalar(u > 0.88 ? 1.18 : 1.0);
      } else {
        muscle.scale.setScalar(1.0);
      }

      ctx.finish(bioLayout());
    }

    return kit.api(update, [
      { key: 'pathway', point: () => new THREE.Vector3(-1.8, -0.1, 0) },
      { key: 'synapse', point: () => cnsNode.localToWorld(new THREE.Vector3(0, 0.55, 0)) }
    ]);
  }

  function srBuildGeneticsSelectionScene(THREE, lesson, sim) {
    const kit = srEarthSceneKit(THREE, lesson, sim, { accent: '#34d399', rimColor: 0x38bdf8, warmColor: 0xfbbf24 });

    const population = kit.part('population', new THREE.Group());
    const spheres = [];
    const domMat = kit.standard(0x34d399, 0.35, 0.15, 0x059669, 0.4);
    const hetMat = kit.standard(0x38bdf8, 0.35, 0.15, 0x0284c7, 0.4);
    const recMat = kit.standard(0xfbbf24, 0.35, 0.15, 0xd97706, 0.4);
    for (let r = 0; r < 5; r++) {
      for (let c = 0; c < 5; c++) {
        const m = kit.mesh(new THREE.SphereGeometry(0.22, 14, 12), domMat, 'population');
        m.position.set((c - 2) * 0.72 - 0.85, (r - 2) * 0.72, 0);
        population.add(m);
        spheres.push(m);
      }
    }

    const alleles = kit.part('alleles', new THREE.Group());
    alleles.position.set(2.35, -1.2, 0);
    const barAA = kit.box(0.45, 2.4, 0.45, 0x34d399, 'alleles');
    barAA.position.x = -0.6;
    const barAa = kit.box(0.45, 2.4, 0.45, 0x38bdf8, 'alleles');
    barAa.position.x = 0;
    const baraa = kit.box(0.45, 2.4, 0.45, 0xfbbf24, 'alleles');
    baraa.position.x = 0.6;
    alleles.add(barAA, barAa, baraa);

    const values = initialValues(lesson, sim);
    function update(time, state, delta, controls, ctx) {
      const cur = state.displayParams || state.params || values;
      const p0 = clamp(num(cur[0], 0.5), 0.1, 0.9);
      const q0 = 1 - p0;
      const s = clamp(num(cur[1], 0.3), 0, 0.8);
      const wBar = 1 - s * q0 * q0;
      const p1 = (p0 * p0 + p0 * q0) / wBar;
      const q1 = 1 - p1;

      const fAA = p1 * p1;
      const fAa = 2 * p1 * q1;
      const faa = q1 * q1;

      const nAA = Math.round(fAA * 25);
      const nAa = Math.round(fAa * 25);
      spheres.forEach((sp, i) => {
        sp.material = i < nAA ? domMat : i < nAA + nAa ? hetMat : recMat;
        sp.position.z = Math.sin(ctx.motionTime * 1.5 + i * 0.5) * 0.08;
      });

      barAA.scale.y = Math.max(0.05, fAA);
      barAA.position.y = 1.2 * barAA.scale.y;
      barAa.scale.y = Math.max(0.05, fAa);
      barAa.position.y = 1.2 * barAa.scale.y;
      baraa.scale.y = Math.max(0.05, faa);
      baraa.position.y = 1.2 * baraa.scale.y;

      ctx.finish(bioLayout());
    }

    return kit.api(update, [
      { key: 'population', point: () => new THREE.Vector3(-0.85, 1.5, 0) },
      { key: 'alleles', point: () => alleles.localToWorld(new THREE.Vector3(0, 1.6, 0)) }
    ]);
  }

  function buildBiologyLesson3DScene(THREE, lesson, sim) {
    switch (lesson.id) {
      case 'cell-structure': return srBuildCellStructureScene(THREE, lesson, sim);
      case 'membrane-osmosis': return srBuildOsmosisScene(THREE, lesson, sim);
      case 'enzyme-activity': return srBuildEnzymeScene(THREE, lesson, sim);
      case 'photosynthesis-light': return srBuildPhotosynthesisScene(THREE, lesson, sim);
      case 'cellular-respiration': return srBuildRespirationScene(THREE, lesson, sim);
      case 'mitosis-division': return srBuildMitosisScene(THREE, lesson, sim);
      case 'meiosis-gametes': return srBuildMeiosisScene(THREE, lesson, sim);
      case 'dna-structure-replication': return srBuildDnaReplicationScene(THREE, lesson, sim);
      case 'transcription-rna': return srBuildTranscriptionScene(THREE, lesson, sim);
      case 'translation-ribosome': return srBuildTranslationScene(THREE, lesson, sim);
      case 'operon-lac': return srBuildOperonScene(THREE, lesson, sim);
      case 'cardiac-circulation': return srBuildCirculationScene(THREE, lesson, sim);
      case 'lung-gas-exchange': return srBuildLungScene(THREE, lesson, sim);
      case 'reflex-arc-synapse': return srBuildReflexScene(THREE, lesson, sim);
      case 'mendel-natural-selection': return srBuildGeneticsSelectionScene(THREE, lesson, sim);
      default: throw new Error(`Unsupported Biology 3D lesson: ${lesson.id}`);
    }
  }

  window.buildBiologyLesson3DScene = buildBiologyLesson3DScene;
})();
