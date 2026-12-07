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

  function bioLayout(overrides = {}) {
    return Object.assign({
      hideHud: true,
      scale: 1.02,
      position: [0, -0.05, 0],
      distance: 11.4,
      compactScale: 0.88,
      compactPosition: [0, -0.05, 0],
      compactDistance: 11.8,
      narrowScale: 0.72,
      narrowPosition: [0, 0.08, 0],
      narrowDistance: 12.6
    }, overrides);
  }

  function makeBean(THREE, kit, radius, bodyLen, material, key) {
    const g = new THREE.Group();
    const mid = kit.mesh(new THREE.CylinderGeometry(radius, radius, bodyLen, 16), material, key);
    const top = kit.mesh(new THREE.SphereGeometry(radius, 16, 12), material, key);
    top.position.y = bodyLen * 0.5;
    const bot = kit.mesh(new THREE.SphereGeometry(radius, 16, 12), material, key);
    bot.position.y = -bodyLen * 0.5;
    g.add(mid, top, bot);
    return g;
  }

  function makeChromatidX(THREE, kit, color, armLen, key) {
    const g = new THREE.Group();
    const mat = kit.standard(color, 0.35, 0.12, color, 0.3);
    const armA = kit.mesh(new THREE.CylinderGeometry(0.065, 0.065, armLen, 10), mat, key);
    armA.rotation.z = 0.28;
    const armB = kit.mesh(new THREE.CylinderGeometry(0.065, 0.065, armLen, 10), mat, key);
    armB.rotation.z = -0.28;
    const centromere = kit.sphere(0.11, 0xfef08a, key, 0xf59e0b, 0.65, 12);
    g.add(armA, armB, centromere);
    return g;
  }

  // 1. Eukaryotic Cell Structure (Cutaway Organelle Diorama)
  function srBuildCellStructureScene(THREE, lesson, sim) {
    const kit = srEarthSceneKit(THREE, lesson, sim, { accent: '#34d399', rimColor: 0x34d399, warmColor: 0x38bdf8 });

    const membrane = kit.part('membrane', new THREE.Group());
    const outerMat = new THREE.MeshPhysicalMaterial({ color: 0x10b981, transparent: true, opacity: 0.25, roughness: 0.2, side: THREE.DoubleSide });
    const cellShell = kit.mesh(new THREE.SphereGeometry(2.25, 32, 24, 0, Math.PI * 1.4), outerMat, 'membrane');
    const rimTorus = kit.torus(2.25, 0.04, 0x34d399, 'membrane', 0.6, 0x059669);
    rimTorus.rotation.y = Math.PI * 0.35;
    membrane.add(cellShell, rimTorus);

    const nucleus = kit.part('nucleus', new THREE.Group());
    const nucMat = new THREE.MeshPhysicalMaterial({ color: 0x818cf8, transparent: true, opacity: 0.45, roughness: 0.28, side: THREE.DoubleSide });
    const nucShell = kit.mesh(new THREE.SphereGeometry(0.76, 26, 20, 0, Math.PI * 1.55), nucMat, 'nucleus');
    const nucleolus = kit.sphere(0.27, 0xfbbf24, 'nucleus', 0xd97706, 0.68, 16);
    nucleus.add(nucShell, nucleolus);

    const er = kit.part('er', new THREE.Group());
    for (let i = 0; i < 3; i++) {
      const sheet = kit.torus(0.95 + i * 0.2, 0.065, 0x38bdf8, 'er', 0.85, 0x0284c7);
      sheet.rotation.set(Math.PI / 2.2, 0.3 * i, Math.PI * 0.7);
      sheet.position.x = -0.35 - i * 0.08;
      er.add(sheet);
      for (let r = 0; r < 5; r++) {
        const rib = kit.sphere(0.04, 0xfbbf24, 'er', 0xf59e0b, 0.5, 8);
        const a = r * 0.9 - 1.5;
        rib.position.set(sheet.position.x + Math.cos(a) * (0.95 + i * 0.2), Math.sin(a) * 0.25, Math.sin(a) * 0.7);
        er.add(rib);
      }
    }

    const golgi = kit.part('golgi', new THREE.Group());
    golgi.position.set(1.25, 0.3, 0.2);
    for (let i = 0; i < 4; i++) {
      const sac = kit.mesh(new THREE.TorusGeometry(0.42 - i * 0.04, 0.055, 8, 22, Math.PI * 0.95), kit.standard(0xa78bfa, 0.35, 0.15, 0x7c3aed, 0.45), 'golgi');
      sac.position.set(i * 0.11, (i - 1.5) * 0.08, 0);
      sac.rotation.z = -0.5;
      golgi.add(sac);
    }
    const vesicles = [];
    for (let i = 0; i < 5; i++) {
      const v = kit.sphere(0.085, 0xf472b6, 'golgi', 0xdb2777, 0.6, 10);
      golgi.add(v);
      vesicles.push(v);
    }

    const mitochondria = kit.part('mitochondria', new THREE.Group());
    const mitoMat = kit.standard(0xf97316, 0.32, 0.12, 0xea580c, 0.48);
    const mitoList = [];
    [[1.15, -0.85, 0.45], [-1.35, -0.78, 0.55], [0.55, 1.35, -0.45]].forEach(([x, y, z], i) => {
      const m = makeBean(THREE, kit, 0.2, 0.42, mitoMat, 'mitochondria');
      m.position.set(x, y, z);
      m.rotation.set(i * 0.7, i * 0.5, 0.8);
      const crest = kit.torus(0.14, 0.03, 0xfef08a, 'mitochondria', 0.9, 0xfbbf24);
      crest.rotation.x = Math.PI / 2;
      m.add(crest);
      mitochondria.add(m);
      mitoList.push(m);
    });

    const atpPts = kit.particles(28, 0xfef08a, 0.085, 0.88);
    const values = initialValues(lesson, sim);
    function update(time, state, delta, controls, ctx) {
      const cur = state.displayParams || state.params || values;
      const zoomNorm = normalized(lesson, cur, 0);
      const actNorm = normalized(lesson, cur, 1);
      const secNorm = normalized(lesson, cur, 2);

      outerMat.opacity = state.cutaway ? 0.1 : 0.26;
      kit.root.rotation.y = ctx.motionTime * 0.14;
      nucleus.scale.setScalar(0.95 + zoomNorm * 0.14);

      mitoList.forEach((m, i) => {
        m.scale.setScalar(0.92 + Math.sin(ctx.motionTime * (1.2 + actNorm) + i) * 0.08);
      });

      const vActive = Math.max(2, Math.round(secNorm * vesicles.length));
      vesicles.forEach((v, i) => {
        v.visible = i < vActive;
        const u = fract(ctx.motionTime * (0.35 + secNorm * 0.6) + i / vesicles.length);
        v.position.set(mix(0.3, 0.9, u), Math.sin(u * 3 + i) * 0.35, Math.cos(u * 2 + i) * 0.22);
      });

      for (let i = 0; i < atpPts.count; i++) {
        const ang = ctx.motionTime * (0.5 + actNorm) + i * 0.8;
        const rad = 0.85 + (i % 4) * 0.28;
        atpPts.positions[i * 3] = Math.cos(ang) * rad;
        atpPts.positions[i * 3 + 1] = Math.sin(ang * 1.3 + i) * 0.85;
        atpPts.positions[i * 3 + 2] = Math.sin(ang) * rad;
      }
      atpPts.geometry.attributes.position.needsUpdate = true;

      ctx.finish(bioLayout());
    }

    return kit.api(update, [
      { key: 'nucleus', point: () => nucleus.localToWorld(new THREE.Vector3(0, 0.72, 0)) },
      { key: 'er', point: () => new THREE.Vector3(-1.1, 0.2, 0.4) },
      { key: 'golgi', point: () => golgi.localToWorld(new THREE.Vector3(0.2, 0.35, 0)) },
      { key: 'mitochondria', point: () => mitoList[0].localToWorld(new THREE.Vector3(0, 0.25, 0)) },
      { key: 'membrane', point: () => new THREE.Vector3(-1.75, -1.0, 0.4) }
    ]);
  }

  // 2. Membrane Fluid Mosaic & Plant Cell Plasmolysis
  function srBuildOsmosisScene(THREE, lesson, sim) {
    const kit = srEarthSceneKit(THREE, lesson, sim, { accent: '#38bdf8', rimColor: 0x34d399, warmColor: 0xfbbf24 });

    const bilayer = kit.part('bilayer', new THREE.Group());
    bilayer.position.set(-0.95, 0, 0);
    const headMat = kit.standard(0x34d399, 0.35, 0.15, 0x059669, 0.25);
    const tailMat = kit.standard(0x94a3b8, 0.6, 0.05);
    for (let x = -1.75; x <= 1.75; x += 0.35) {
      if (Math.abs(x) < 0.48) continue;
      for (let z = -0.75; z <= 0.75; z += 0.38) {
        const hTop = kit.mesh(new THREE.SphereGeometry(0.11, 10, 8), headMat, 'bilayer');
        hTop.position.set(x, 0.52, z);
        const hBot = kit.mesh(new THREE.SphereGeometry(0.11, 10, 8), headMat, 'bilayer');
        hBot.position.set(x, -0.52, z);
        const tail = kit.mesh(new THREE.CylinderGeometry(0.032, 0.032, 0.88, 6), tailMat, 'bilayer');
        tail.position.set(x, 0, z);
        bilayer.add(hTop, hBot, tail);
      }
    }

    const channel = kit.part('channel', new THREE.Group());
    channel.position.set(-0.95, 0, 0);
    const pore = kit.mesh(new THREE.CylinderGeometry(0.42, 0.42, 1.38, 22, 1, true), kit.standard(0x818cf8, 0.28, 0.2, 0x4f46e5, 0.45), 'channel');
    pore.material.side = THREE.DoubleSide;
    channel.add(pore);

    const glycoprotein = kit.part('glycoprotein', new THREE.Group());
    glycoprotein.position.set(-2.25, 0.55, 0.25);
    const protStem = kit.cylinder(0.14, 0.14, 0.9, 0xf472b6, 'glycoprotein', 12);
    protStem.position.y = -0.35;
    glycoprotein.add(protStem);
    for (let i = 0; i < 4; i++) {
      const hex = kit.sphere(0.085, 0xfbbf24, 'glycoprotein', 0xd97706, 0.5, 10);
      hex.position.set(i * 0.06, 0.18 + i * 0.14, 0);
      glycoprotein.add(hex);
    }

    const plantcell = kit.part('plantcell', new THREE.Group());
    plantcell.position.set(2.05, 0, 0);
    const cellWall = kit.box(1.55, 2.05, 1.3, 0x10b981, 'plantcell', 0.4, 0.1);
    cellWall.material.transparent = true;
    cellWall.material.opacity = 0.28;
    const protoplast = kit.sphere(0.62, 0x38bdf8, 'plantcell', 0x0284c7, 0.4, 20);
    protoplast.scale.set(1.0, 1.35, 0.88);
    plantcell.add(cellWall, protoplast);

    const waterPts = kit.particles(28, 0x38bdf8, 0.11, 0.92);
    const solutePts = kit.particles(18, 0xfbbf24, 0.125, 0.9);
    const values = initialValues(lesson, sim);
    function update(time, state, delta, controls, ctx) {
      const cur = state.displayParams || state.params || values;
      const cOut = clamp(num(cur[0], 0.9), 0.1, 2.0);
      const aqua = clamp(num(cur[1], 1.0), 0.4, 1.6);
      const cIn = clamp(num(cur[2], 0.9), 0.5, 1.2);
      const diff = cOut - cIn;
      const fluxDir = Math.abs(diff) < 0.04 ? 0 : Math.sign(diff);
      const speed = (0.2 + Math.abs(diff) * 0.85) * aqua;

      pore.scale.set(0.85 + aqua * 0.2, 1, 0.85 + aqua * 0.2);

      const shrink = clamp(1 - diff * 0.42, 0.55, 1.12);
      protoplast.scale.set(shrink, 1.35 * shrink, 0.88 * shrink);

      for (let i = 0; i < waterPts.count; i++) {
        const phase = fract(ctx.motionTime * speed * (fluxDir || 0.18) + i / waterPts.count);
        const y = fluxDir === 0 ? Math.sin(ctx.motionTime * 1.4 + i) * 1.15 : mix(-1.75 * fluxDir, 1.75 * fluxDir, phase);
        const funnel = Math.abs(y) < 0.78 ? 0.22 : 1.35;
        waterPts.positions[i * 3] = -0.95 + Math.cos(i * 2.4 + ctx.motionTime) * funnel;
        waterPts.positions[i * 3 + 1] = y;
        waterPts.positions[i * 3 + 2] = Math.sin(i * 2.4 + ctx.motionTime) * funnel * 0.5;
      }
      waterPts.geometry.attributes.position.needsUpdate = true;

      const solVisible = Math.max(4, Math.round((cOut / 2.0) * solutePts.count));
      for (let i = 0; i < solutePts.count; i++) {
        solutePts.positions[i * 3] = -0.95 + (rand(i, 41) - 0.5) * 3.1;
        solutePts.positions[i * 3 + 1] = i < solVisible ? 1.0 + rand(i, 42) * 0.85 : 99;
        solutePts.positions[i * 3 + 2] = (rand(i, 43) - 0.5) * 1.2;
      }
      solutePts.geometry.attributes.position.needsUpdate = true;

      ctx.finish(bioLayout());
    }

    return kit.api(update, [
      { key: 'bilayer', point: () => new THREE.Vector3(-1.5, -0.5, 0.3) },
      { key: 'channel', point: () => channel.localToWorld(new THREE.Vector3(0, 0.65, 0)) },
      { key: 'glycoprotein', point: () => glycoprotein.localToWorld(new THREE.Vector3(0, 0.45, 0)) },
      { key: 'plantcell', point: () => plantcell.localToWorld(new THREE.Vector3(0, 0.9, 0)) }
    ]);
  }

  // 3. Enzyme Activity (Induced Fit + Activity Bell Curve)
  function srBuildEnzymeScene(THREE, lesson, sim) {
    const kit = srEarthSceneKit(THREE, lesson, sim, { accent: '#34d399', rimColor: 0x34d399, warmColor: 0xf43f5e });

    const enzyme = kit.part('enzyme', new THREE.Group());
    enzyme.position.set(-0.85, -0.25, 0);
    const enzMat = kit.standard(0x10b981, 0.32, 0.15, 0x047857, 0.38);
    const body = kit.mesh(new THREE.TorusGeometry(1.05, 0.44, 18, 36, Math.PI * 1.55), enzMat, 'enzyme');
    body.rotation.z = Math.PI * 0.22;
    enzyme.add(body);

    const substrate = kit.part('substrate', new THREE.Group());
    const subMesh = kit.mesh(new THREE.DodecahedronGeometry(0.45, 0), kit.standard(0xfbbf24, 0.3, 0.15, 0xd97706, 0.52), 'substrate');
    substrate.add(subMesh);

    const products = kit.part('products', new THREE.Group());
    const prodA = kit.sphere(0.28, 0x38bdf8, 'products', 0x0284c7, 0.55, 16);
    const prodB = kit.sphere(0.28, 0xf472b6, 'products', 0xdb2777, 0.55, 16);
    products.add(prodA, prodB);

    const curveGroup = kit.part('curve', new THREE.Group());
    curveGroup.position.set(0, 1.35, -0.35);
    const curvePts = [];
    for (let i = 0; i <= 28; i++) {
      const u = i / 28;
      const x = mix(-2.2, 2.2, u);
      const y = Math.exp(-Math.pow((u - 0.5) / 0.24, 2)) * 0.85;
      curvePts.push([x, y, 0]);
    }
    const bellLine = kit.curve(curvePts, 0x38bdf8, 0.035, 0.82, 'curve');
    const actDot = kit.sphere(0.13, 0xfef08a, 'curve', 0xfbbf24, 0.9, 14);
    curveGroup.add(bellLine, actDot);

    const healthyCol = new THREE.Color(0x10b981);
    const denatCol = new THREE.Color(0xef4444);
    const values = initialValues(lesson, sim);
    function update(time, state, delta, controls, ctx) {
      const cur = state.displayParams || state.params || values;
      const temp = clamp(num(cur[0], 37), 10, 75);
      const ph = clamp(num(cur[1], 7.0), 2, 11);
      const subNorm = normalized(lesson, cur, 2);

      const tFactor = temp <= 40 ? Math.exp(-Math.pow((temp - 38) / 17, 2)) : Math.exp(-Math.pow((temp - 40) / 10, 2));
      const pFactor = Math.exp(-Math.pow((ph - 7.0) / 2.2, 2));
      const sFactor = ((10 + subNorm * 90) / (35 + subNorm * 90)) * 1.2;
      const activity = tFactor * pFactor * sFactor;
      const denat = temp > 45 || Math.abs(ph - 7) > 2.5 ? clamp(1 - tFactor * pFactor, 0, 1) : 0;

      enzMat.color.copy(healthyCol).lerp(denatCol, denat);
      enzMat.emissive.copy(enzMat.color);
      body.scale.set(1 + denat * 0.34, 1 - denat * 0.26, 1);
      body.rotation.z = Math.PI * 0.22 + denat * 0.45;

      const uT = (temp - 10) / 65;
      actDot.position.set(mix(-2.2, 2.2, uT), clamp(activity, 0.05, 1) * 0.85, 0.08);

      const u = fract(ctx.motionTime * (0.18 + activity * 0.72));
      if (u < 0.46 || denat > 0.65) {
        subMesh.visible = true;
        prodA.visible = false;
        prodB.visible = false;
        subMesh.position.set(mix(1.7, -0.45 + denat * 1.0, u / 0.46), denat > 0.65 ? Math.sin(ctx.motionTime * 3) * 0.22 - 0.25 : -0.25, 0);
      } else {
        subMesh.visible = false;
        prodA.visible = true;
        prodB.visible = true;
        const out = (u - 0.46) / 0.54;
        prodA.position.set(mix(-0.45, 2.1, out), -0.25 + out * 0.95, 0.22);
        prodB.position.set(mix(-0.45, 2.1, out), -0.25 - out * 0.95, -0.22);
      }

      ctx.finish(bioLayout());
    }

    return kit.api(update, [
      { key: 'enzyme', point: () => enzyme.localToWorld(new THREE.Vector3(-0.3, 0.7, 0)) },
      { key: 'substrate', point: () => subMesh.visible ? subMesh.localToWorld(new THREE.Vector3(0, 0.35, 0)) : new THREE.Vector3(0.4, -0.25, 0) },
      { key: 'products', point: () => new THREE.Vector3(1.5, -0.25, 0) },
      { key: 'curve', point: () => curveGroup.localToWorld(new THREE.Vector3(0, 0.85, 0)) }
    ]);
  }

  // 4. Photosynthesis in Chloroplast
  function srBuildPhotosynthesisScene(THREE, lesson, sim) {
    const kit = srEarthSceneKit(THREE, lesson, sim, { accent: '#34d399', rimColor: 0x34d399, warmColor: 0xfbbf24 });

    const stroma = kit.part('stroma', new THREE.Group());
    const outerMat = new THREE.MeshPhysicalMaterial({ color: 0x059669, transparent: true, opacity: 0.26, side: THREE.DoubleSide });
    const outerShell = kit.mesh(new THREE.SphereGeometry(2.3, 30, 20, 0, Math.PI * 1.48), outerMat, 'stroma');
    outerShell.scale.set(1.38, 0.8, 0.95);
    const calvinRing = kit.torus(0.68, 0.055, 0x38bdf8, 'stroma', 0.85, 0x0284c7);
    calvinRing.position.set(1.35, -0.1, 0.25);
    stroma.add(outerShell, calvinRing);

    const thylakoid = kit.part('thylakoid', new THREE.Group());
    [-1.4, -0.55].forEach((xPos) => {
      for (let disc = 0; disc < 5; disc++) {
        const d = kit.cylinder(0.4, 0.4, 0.13, 0x10b981, 'thylakoid', 22);
        d.position.set(xPos, -0.52 + disc * 0.2, 0.1);
        thylakoid.add(d);
      }
    });
    const lamella = kit.box(0.85, 0.06, 0.2, 0x34d399, 'thylakoid');
    lamella.position.set(-0.98, -0.12, 0.1);
    thylakoid.add(lamella);

    const photons = kit.part('photons', new THREE.Group());
    const photonPts = kit.particles(18, 0xfef08a, 0.13, 0.95);
    const o2Pts = kit.particles(20, 0x38bdf8, 0.11, 0.92);
    photons.add(photonPts.object, o2Pts.object);

    const glucose = kit.part('glucose', new THREE.Group());
    glucose.position.set(1.35, 0.72, 0.25);
    const hexRing = kit.mesh(new THREE.CylinderGeometry(0.32, 0.32, 0.12, 6), kit.standard(0xa7f3d0, 0.25, 0.15, 0x34d399, 0.65), 'glucose');
    hexRing.rotation.x = Math.PI / 3;
    glucose.add(hexRing);

    const values = initialValues(lesson, sim);
    function update(time, state, delta, controls, ctx) {
      const cur = state.displayParams || state.params || values;
      const lightNorm = normalized(lesson, cur, 0);
      const co2Norm = normalized(lesson, cur, 1);
      const tLeaf = clamp(num(cur[2], 28), 10, 48);
      const tf = Math.exp(-Math.pow((tLeaf - 28) / 16, 2));
      const rate = 0.22 + Math.min(lightNorm, co2Norm * 1.05) * 0.95 * tf;

      outerMat.opacity = state.cutaway ? 0.1 : 0.26;
      calvinRing.rotation.z = -ctx.motionTime * (0.4 + rate * 1.6);
      hexRing.rotation.y = ctx.motionTime * 0.7;
      hexRing.scale.setScalar(0.7 + rate * 0.5);

      for (let i = 0; i < photonPts.count; i++) {
        const u = fract(ctx.motionTime * (0.4 + lightNorm * 0.85) + i / photonPts.count);
        photonPts.positions[i * 3] = mix(-2.7, -0.95 + (i % 2) * 0.55, u);
        photonPts.positions[i * 3 + 1] = mix(2.1, -0.1, u);
        photonPts.positions[i * 3 + 2] = ((i % 3) - 1) * 0.25;
      }
      photonPts.geometry.attributes.position.needsUpdate = true;

      for (let i = 0; i < o2Pts.count; i++) {
        const u = fract(ctx.motionTime * rate + i / o2Pts.count);
        o2Pts.positions[i * 3] = -0.95 + ((i % 3) - 1) * 0.35;
        o2Pts.positions[i * 3 + 1] = mix(-0.1, 2.2, u);
        o2Pts.positions[i * 3 + 2] = Math.sin(u * 5 + i) * 0.28;
      }
      o2Pts.geometry.attributes.position.needsUpdate = true;
      ctx.finish(bioLayout());
    }

    return kit.api(update, [
      { key: 'thylakoid', point: () => new THREE.Vector3(-1.0, -0.1, 0.3) },
      { key: 'photons', point: () => new THREE.Vector3(-1.5, 1.35, 0) },
      { key: 'stroma', point: () => calvinRing.localToWorld(new THREE.Vector3(0, -0.5, 0)) },
      { key: 'glucose', point: () => glucose.localToWorld(new THREE.Vector3(0, 0.28, 0)) }
    ]);
  }

  // 5. Cellular Respiration & ATP Synthase
  function srBuildRespirationScene(THREE, lesson, sim) {
    const kit = srEarthSceneKit(THREE, lesson, sim, { accent: '#fb923c', rimColor: 0xfbbf24, warmColor: 0x38bdf8 });

    const cristae = kit.part('cristae', new THREE.Group());
    const outerMat = new THREE.MeshPhysicalMaterial({ color: 0xea580c, transparent: true, opacity: 0.25, side: THREE.DoubleSide });
    const outer = kit.mesh(new THREE.SphereGeometry(2.2, 28, 20, 0, Math.PI * 1.48), outerMat, 'cristae');
    outer.scale.set(1.42, 0.74, 0.92);
    const innerPts = [];
    for (let i = 0; i <= 44; i++) {
      const u = i / 44;
      innerPts.push([mix(-2.15, 2.15, u), Math.sin(u * Math.PI * 9) * 0.62, 0]);
    }
    const innerFold = kit.curve(innerPts, 0xf97316, 0.08, 0.9, 'cristae');
    cristae.add(outer, innerFold);

    const glycolysis = kit.part('glycolysis', new THREE.Group());
    glycolysis.position.set(-1.35, 0, 0.3);
    const krebsRing = kit.torus(0.56, 0.055, 0x38bdf8, 'glycolysis', 0.88, 0x0284c7);
    glycolysis.add(krebsRing);

    const synthase = kit.part('synthase', new THREE.Group());
    synthase.position.set(1.35, 0, 0.35);
    const stalk = kit.cylinder(0.14, 0.18, 0.55, 0xfbbf24, 'synthase', 14);
    const rotor = kit.torus(0.46, 0.08, 0xfef08a, 'synthase', 0.95, 0xf59e0b);
    rotor.position.y = 0.28;
    synthase.add(stalk, rotor);

    const atp = kit.part('atp', new THREE.Group());
    const atpPts = kit.particles(26, 0xfef08a, 0.125, 0.95);
    atp.add(atpPts.object);

    const values = initialValues(lesson, sim);
    function update(time, state, delta, controls, ctx) {
      const cur = state.displayParams || state.params || values;
      const gluc = normalized(lesson, cur, 0);
      const oxy = normalized(lesson, cur, 1);
      const demand = normalized(lesson, cur, 2);
      const yieldRate = (0.2 + Math.min(gluc, oxy) * 0.9) * (0.65 + demand * 0.45);

      outerMat.opacity = state.cutaway ? 0.09 : 0.25;
      krebsRing.rotation.z = ctx.motionTime * (0.6 + gluc * 1.4);
      rotor.rotation.z = ctx.motionTime * (1.2 + yieldRate * 3.2);

      for (let i = 0; i < atpPts.count; i++) {
        const u = fract(ctx.motionTime * yieldRate * 0.8 + i / atpPts.count);
        const a = i * 1.7 + ctx.motionTime * 0.6;
        atpPts.positions[i * 3] = mix(1.35, 1.35 + Math.cos(a) * 1.35, u);
        atpPts.positions[i * 3 + 1] = mix(0.28, 1.55 * Math.sin(a * 0.7 + 0.5), u);
        atpPts.positions[i * 3 + 2] = 0.35 + Math.sin(u * 4) * 0.38;
      }
      atpPts.geometry.attributes.position.needsUpdate = true;

      ctx.finish(bioLayout());
    }

    return kit.api(update, [
      { key: 'glycolysis', point: () => glycolysis.localToWorld(new THREE.Vector3(0, 0.55, 0)) },
      { key: 'cristae', point: () => new THREE.Vector3(0, -0.55, 0.2) },
      { key: 'synthase', point: () => synthase.localToWorld(new THREE.Vector3(0, 0.55, 0)) },
      { key: 'atp', point: () => new THREE.Vector3(1.85, 1.25, 0.35) }
    ]);
  }

  // 6. Mitosis Division (Spindle Fibers + X-Chromosomes + Cleavage)
  function srBuildMitosisScene(THREE, lesson, sim) {
    const kit = srEarthSceneKit(THREE, lesson, sim, { accent: '#a78bfa', rimColor: 0x38bdf8, warmColor: 0x34d399 });

    const membrane = kit.part('membrane', new THREE.Group());
    const cellMat = new THREE.MeshPhysicalMaterial({ color: 0x34d399, transparent: true, opacity: 0.22, side: THREE.DoubleSide });
    const cellA = kit.mesh(new THREE.SphereGeometry(1.75, 24, 18), cellMat, 'membrane');
    const cellB = kit.mesh(new THREE.SphereGeometry(1.75, 24, 18), cellMat, 'membrane');
    membrane.add(cellA, cellB);

    const centrosomes = kit.part('centrosomes', new THREE.Group());
    const poleL = kit.sphere(0.18, 0xfbbf24, 'centrosomes', 0xf59e0b, 0.75, 14);
    const poleR = kit.sphere(0.18, 0xfbbf24, 'centrosomes', 0xf59e0b, 0.75, 14);
    centrosomes.add(poleL, poleR);

    const spindle = kit.part('spindle', new THREE.Group());
    const fibers = [];
    for (let i = 0; i < 6; i++) {
      const lLine = kit.line([[-1.6, 0, 0], [0, 0, 0]], 0x7dd3fc, 0.55, 'spindle');
      const rLine = kit.line([[1.6, 0, 0], [0, 0, 0]], 0x7dd3fc, 0.55, 'spindle');
      spindle.add(lLine, rLine);
      fibers.push({ lLine, rLine });
    }

    const chromosomes = kit.part('chromosomes', new THREE.Group());
    const pairs = [];
    for (let i = 0; i < 6; i++) {
      const y = (i - 2.5) * 0.42;
      const col = i % 2 ? 0xa78bfa : 0x38bdf8;
      const cL = kit.box(0.32, 0.11, 0.13, col, 'chromosomes');
      const cR = kit.box(0.32, 0.11, 0.13, col, 'chromosomes');
      cL.position.set(0, y, (i % 2 - 0.5) * 0.25);
      cR.position.set(0, y, (i % 2 - 0.5) * 0.25);
      chromosomes.add(cL, cR);
      pairs.push({ cL, cR, y, z: (i % 2 - 0.5) * 0.25 });
    }

    const values = initialValues(lesson, sim);
    function update(time, state, delta, controls, ctx) {
      const cur = state.displayParams || state.params || values;
      const phase = clamp(num(cur[0], 45), 0, 100) / 100;
      const nstCount = clamp(Math.round(num(cur[1], 6) / 2), 2, 6);

      cellMat.opacity = state.cutaway ? 0.1 : 0.24;
      const sep = phase < 0.35 ? 0 : clamp((phase - 0.35) / 0.48, 0, 1);
      const pinch = clamp((phase - 0.65) / 0.35, 0, 1);

      cellA.position.x = -pinch * 1.48;
      cellB.position.x = pinch * 1.48;
      cellA.scale.setScalar(1 - pinch * 0.22);
      cellB.scale.setScalar(1 - pinch * 0.22);

      const pxL = -1.6 - pinch * 0.45;
      const pxR = 1.6 + pinch * 0.45;
      poleL.position.set(pxL, 0, 0);
      poleR.position.set(pxR, 0, 0);

      for (let i = 0; i < pairs.length; i++) {
        const show = i < nstCount;
        pairs[i].cL.visible = show;
        pairs[i].cR.visible = show;
        fibers[i].lLine.visible = show;
        fibers[i].rLine.visible = show;
        if (!show) continue;
        const pull = sep * 1.42;
        const xL = -0.14 - pull;
        const xR = 0.14 + pull;
        pairs[i].cL.position.set(xL, pairs[i].y, pairs[i].z);
        pairs[i].cR.position.set(xR, pairs[i].y, pairs[i].z);
        const posL = fibers[i].lLine.geometry.attributes.position;
        posL.setXYZ(0, pxL, 0, 0);
        posL.setXYZ(1, xL, pairs[i].y, pairs[i].z);
        posL.needsUpdate = true;
        const posR = fibers[i].rLine.geometry.attributes.position;
        posR.setXYZ(0, pxR, 0, 0);
        posR.setXYZ(1, xR, pairs[i].y, pairs[i].z);
        posR.needsUpdate = true;
      }

      ctx.finish(bioLayout());
    }

    return kit.api(update, [
      { key: 'chromosomes', point: () => new THREE.Vector3(0, 0.35, 0.2) },
      { key: 'centrosomes', point: () => poleL.localToWorld(new THREE.Vector3(0, 0.22, 0)) },
      { key: 'spindle', point: () => new THREE.Vector3(-0.75, 0.95, 0) },
      { key: 'membrane', point: () => cellA.localToWorld(new THREE.Vector3(-0.8, -1.25, 0)) }
    ]);
  }

  // 7. Meiosis Gametes & Crossing-Over
  function srBuildMeiosisScene(THREE, lesson, sim) {
    const kit = srEarthSceneKit(THREE, lesson, sim, { accent: '#f472b6', rimColor: 0x38bdf8, warmColor: 0xa78bfa });

    const tetrad = kit.part('tetrad', new THREE.Group());
    tetrad.position.set(-1.55, 0, 0);
    const chrA = makeChromatidX(THREE, kit, 0x38bdf8, 1.5, 'tetrad');
    chrA.position.x = -0.25;
    const chrB = makeChromatidX(THREE, kit, 0xf472b6, 1.5, 'tetrad');
    chrB.position.x = 0.25;
    tetrad.add(chrA, chrB);

    const chiasma = kit.part('chiasma', new THREE.Group());
    chiasma.position.set(-1.55, -0.56, 0);
    const tipA = kit.box(0.24, 0.38, 0.2, 0xf472b6, 'chiasma');
    tipA.position.x = -0.25;
    const tipB = kit.box(0.24, 0.38, 0.2, 0x38bdf8, 'chiasma');
    tipB.position.x = 0.25;
    chiasma.add(tipA, tipB);

    const spindle = kit.part('spindle', new THREE.Group());
    const flowArrow = kit.arrow([-0.65, 0, 0], [0.45, 0, 0], 0x34d399, 0.24, 0.14);
    spindle.add(flowArrow);

    const gametes = kit.part('gametes', new THREE.Group());
    gametes.position.set(1.55, 0, 0);
    const offsets = [[0, 1.05], [1.05, 0], [0, -1.05], [-1.05, 0]];
    const gameteCells = offsets.map(([x, y], i) => {
      const g = kit.mesh(new THREE.SphereGeometry(0.46, 18, 14), new THREE.MeshPhysicalMaterial({ color: i % 2 ? 0x38bdf8 : 0xf472b6, transparent: true, opacity: 0.45, side: THREE.DoubleSide }), 'gametes');
      g.position.set(x, y, 0);
      const mini = kit.box(0.14, 0.36, 0.1, i === 1 || i === 2 ? 0xa78bfa : i % 2 ? 0x38bdf8 : 0xf472b6, 'gametes');
      g.add(mini);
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
      chiasma.rotation.y = tetrad.rotation.y;
      gameteCells.forEach((g, idx) => {
        g.scale.setScalar(0.92 + Math.sin(ctx.motionTime * 1.4 + idx) * 0.08);
      });
      ctx.finish(bioLayout());
    }

    return kit.api(update, [
      { key: 'tetrad', point: () => tetrad.localToWorld(new THREE.Vector3(0, 0.75, 0)) },
      { key: 'chiasma', point: () => chiasma.localToWorld(new THREE.Vector3(0, -0.15, 0.2)) },
      { key: 'spindle', point: () => new THREE.Vector3(-0.1, 0.2, 0) },
      { key: 'gametes', point: () => gametes.localToWorld(new THREE.Vector3(0, 1.05, 0)) }
    ]);
  }

  // 8. DNA Double Helix & Semiconservative Replication (Leading + Lagging Okazaki)
  function srBuildDnaReplicationScene(THREE, lesson, sim) {
    const kit = srEarthSceneKit(THREE, lesson, sim, { accent: '#2dd4bf', rimColor: 0x38bdf8, warmColor: 0xfbbf24 });

    const helix = kit.part('helix', new THREE.Group());
    const s1Pts = [];
    const s2Pts = [];
    for (let i = 0; i <= 22; i++) {
      const u = i / 22;
      const x = mix(-3.1, -0.25, u);
      const a = u * TAU * 1.4;
      s1Pts.push([x, Math.cos(a) * 0.68, Math.sin(a) * 0.68]);
      s2Pts.push([x, Math.cos(a + Math.PI) * 0.68, Math.sin(a + Math.PI) * 0.68]);
    }
    helix.add(kit.curve(s1Pts, 0x2dd4bf, 0.055, 0.94, 'helix'));
    helix.add(kit.curve(s2Pts, 0x38bdf8, 0.055, 0.94, 'helix'));

    const gcRungs = [];
    const atRungs = [];
    for (let i = 0; i < 10; i++) {
      const u = (i + 0.5) / 10;
      const x = mix(-3.0, -0.35, u);
      const a = u * TAU * 1.4;
      const isGC = i % 2 === 0;
      const rung = kit.line([
        [x, Math.cos(a) * 0.65, Math.sin(a) * 0.65],
        [x, Math.cos(a + Math.PI) * 0.65, Math.sin(a + Math.PI) * 0.65]
      ], isGC ? 0x34d399 : 0xfbbf24, 0.92, 'helix');
      helix.add(rung);
      (isGC ? gcRungs : atRungs).push(rung);
    }

    const helicase = kit.part('helicase', new THREE.Group());
    const ring = kit.torus(0.58, 0.14, 0xfbbf24, 'helicase', 0.94, 0xd97706);
    ring.rotation.y = Math.PI / 2;
    ring.position.set(-0.2, 0, 0);
    helicase.add(ring);

    const leading = kit.part('leading', new THREE.Group());
    const leadPol = kit.sphere(0.32, 0x34d399, 'leading', 0x059669, 0.55, 16);
    leadPol.position.set(1.2, 0.85, 0);
    leading.add(leadPol);

    const lagging = kit.part('lagging', new THREE.Group());
    const okaList = [];
    for (let i = 0; i < 3; i++) {
      const seg = kit.box(0.55, 0.12, 0.12, 0xf472b6, 'lagging');
      seg.position.set(0.75 + i * 0.85, -0.58 - i * 0.25, 0.08);
      seg.rotation.z = -0.3;
      lagging.add(seg);
      okaList.push(seg);
    }

    const daughter = kit.part('daughter', new THREE.Group());
    daughter.add(
      kit.curve([[-0.2, 0.25, 0], [1.4, 0.98, 0.15], [3.0, 1.38, -0.1]], 0x2dd4bf, 0.05, 0.92, 'daughter'),
      kit.curve([[0.25, 0.15, 0.08], [1.5, 0.76, -0.1], [3.0, 1.12, 0.1]], 0x34d399, 0.045, 0.92, 'daughter'),
      kit.curve([[-0.2, -0.25, 0], [1.4, -0.98, -0.15], [3.0, -1.38, 0.1]], 0x38bdf8, 0.05, 0.92, 'daughter')
    );

    const freeNucs = kit.particles(16, 0xfef08a, 0.11, 0.9);
    const values = initialValues(lesson, sim);
    function update(time, state, delta, controls, ctx) {
      const cur = state.displayParams || state.params || values;
      const rate = clamp(num(cur[0], 1.0), 0.4, 2.0);
      const gcRatio = clamp(num(cur[1], 50), 20, 80) / 100;
      const pool = normalized(lesson, cur, 2);

      ring.rotation.x = ctx.motionTime * rate * 1.8;
      ring.position.x = -0.2 + Math.sin(ctx.motionTime * rate) * 0.12;
      helix.rotation.x = ctx.motionTime * 0.35 * rate;
      leadPol.position.x = mix(0.35, 2.25, fract(ctx.motionTime * 0.28 * rate));
      leadPol.position.y = mix(0.45, 1.15, fract(ctx.motionTime * 0.28 * rate));

      gcRungs.forEach((r, idx) => { r.material.opacity = gcRatio > idx * 0.15 ? 0.95 : 0.45; });
      const activeOka = Math.max(1, Math.round(1 + pool * 2));
      okaList.forEach((o, i) => { o.visible = i < activeOka; });

      for (let i = 0; i < freeNucs.count; i++) {
        const u = fract(ctx.motionTime * (0.3 + pool * 0.4) + i / freeNucs.count);
        freeNucs.positions[i * 3] = mix(2.8, 0.6 + (i % 3) * 0.7, u);
        freeNucs.positions[i * 3 + 1] = (i % 2 ? 1 : -1) * mix(1.9, 0.7, u);
        freeNucs.positions[i * 3 + 2] = Math.sin(i * 1.5 + u * 3) * 0.4;
      }
      freeNucs.geometry.attributes.position.needsUpdate = true;

      ctx.finish(bioLayout());
    }

    return kit.api(update, [
      { key: 'helix', point: () => new THREE.Vector3(-1.8, 0.72, 0) },
      { key: 'helicase', point: () => ring.localToWorld(new THREE.Vector3(0, 0.58, 0)) },
      { key: 'leading', point: () => leadPol.localToWorld(new THREE.Vector3(0, 0.35, 0)) },
      { key: 'lagging', point: () => okaList[1].localToWorld(new THREE.Vector3(0, -0.2, 0)) },
      { key: 'daughter', point: () => new THREE.Vector3(2.4, 1.25, 0) }
    ]);
  }

  // 9. Transcription: DNA -> mRNA
  function srBuildTranscriptionScene(THREE, lesson, sim) {
    const kit = srEarthSceneKit(THREE, lesson, sim, { accent: '#38bdf8', rimColor: 0x34d399, warmColor: 0xf472b6 });

    const dnaFork = kit.part('dnaFork', new THREE.Group());
    const template = kit.curve([[-3.2, 0.28, 0], [-1.2, 0.55, 0], [0, 0.92, 0], [1.2, 0.55, 0], [3.2, 0.28, 0]], 0x38bdf8, 0.055, 0.88, 'dnaFork');
    const coding = kit.curve([[-3.2, -0.28, 0], [-1.2, -0.55, 0], [0, -0.92, 0], [1.2, -0.55, 0], [3.2, -0.28, 0]], 0x2dd4bf, 0.055, 0.88, 'dnaFork');
    dnaFork.add(template, coding);

    const pairs = kit.part('pairs', new THREE.Group());
    for (let i = -3; i <= 3; i++) {
      const tick = kit.box(0.08, 0.28, 0.08, i % 2 ? 0xfbbf24 : 0xf472b6, 'pairs');
      tick.position.set(i * 0.3, -0.05, 0.15);
      pairs.add(tick);
    }

    const polymerase = kit.part('polymerase', new THREE.Group());
    const polMesh = kit.mesh(new THREE.SphereGeometry(0.76, 22, 18), new THREE.MeshPhysicalMaterial({ color: 0xa78bfa, transparent: true, opacity: 0.65, side: THREE.DoubleSide }), 'polymerase');
    polymerase.add(polMesh);

    const mrna = kit.part('mrna', new THREE.Group());
    const rnaLine = kit.curve([[0, -0.15, 0.25], [0.9, -1.0, 0.4], [2.0, -1.42, 0.18], [3.0, -1.5, -0.15]], 0xf472b6, 0.065, 0.95, 'mrna');
    mrna.add(rnaLine);

    const values = initialValues(lesson, sim);
    function update(time, state, delta, controls, ctx) {
      const cur = state.displayParams || state.params || values;
      const rate = clamp(num(cur[0], 1.0), 0.4, 2.0);
      const exonNorm = normalized(lesson, cur, 2);

      polymerase.position.x = Math.sin(ctx.motionTime * 0.45 * rate) * 0.6;
      pairs.position.x = polymerase.position.x * 0.4;
      mrna.position.x = polymerase.position.x;
      mrna.scale.setScalar(0.8 + exonNorm * 0.28);

      ctx.finish(bioLayout());
    }

    return kit.api(update, [
      { key: 'dnaFork', point: () => new THREE.Vector3(-1.9, 0.45, 0) },
      { key: 'polymerase', point: () => polymerase.localToWorld(new THREE.Vector3(0, 0.75, 0)) },
      { key: 'pairs', point: () => pairs.localToWorld(new THREE.Vector3(0, -0.3, 0.15)) },
      { key: 'mrna', point: () => mrna.localToWorld(new THREE.Vector3(1.8, -1.35, 0.2)) }
    ]);
  }

  // 10. Translation at Ribosome
  function srBuildTranslationScene(THREE, lesson, sim) {
    const kit = srEarthSceneKit(THREE, lesson, sim, { accent: '#f472b6', rimColor: 0x38bdf8, warmColor: 0xfbbf24 });

    const mrnaTrack = kit.part('mrnaTrack', new THREE.Group());
    const mrnaRibbon = kit.box(6.4, 0.16, 0.55, 0xf472b6, 'mrnaTrack');
    mrnaRibbon.position.set(0, -0.28, 0);
    mrnaTrack.add(mrnaRibbon);
    for (let i = -5; i <= 5; i++) {
      const codon = kit.box(0.32, 0.12, 0.32, i % 3 === 0 ? 0xfbbf24 : i % 3 === 1 ? 0x38bdf8 : 0x34d399, 'mrnaTrack');
      codon.position.set(i * 0.52, -0.14, 0);
      mrnaTrack.add(codon);
    }

    const ribosome = kit.part('ribosome', new THREE.Group());
    const largeSub = kit.sphere(0.84, 0x38bdf8, 'ribosome', 0x0284c7, 0.35, 22);
    largeSub.scale.set(1.25, 0.92, 0.95);
    largeSub.position.y = 0.42;
    const smallSub = kit.sphere(0.6, 0x818cf8, 'ribosome', 0x4f46e5, 0.35, 20);
    smallSub.scale.set(1.15, 0.62, 0.9);
    smallSub.position.y = -0.62;
    ribosome.add(largeSub, smallSub);

    const trna = kit.part('trna', new THREE.Group());
    const trnaStem = kit.cylinder(0.1, 0.16, 0.72, 0x34d399, 'trna', 10);
    const aaCargo = kit.sphere(0.18, 0xfbbf24, 'trna', 0xf59e0b, 0.6, 12);
    aaCargo.position.y = 0.44;
    trna.add(trnaStem, aaCargo);

    const polypeptide = kit.part('polypeptide', new THREE.Group());
    const beads = [];
    for (let i = 0; i < 14; i++) {
      const bead = kit.sphere(0.145, i % 3 === 0 ? 0xfbbf24 : i % 3 === 1 ? 0x34d399 : 0xf472b6, 'polypeptide', 0, 0, 12);
      bead.position.set(Math.sin(i * 0.7) * 0.32, 0.96 + i * 0.17, Math.cos(i * 0.7) * 0.24);
      polypeptide.add(bead);
      beads.push(bead);
    }

    const values = initialValues(lesson, sim);
    function update(time, state, delta, controls, ctx) {
      const cur = state.displayParams || state.params || values;
      const rate = clamp(num(cur[0], 1.0), 0.4, 2.0);
      const trnaPool = normalized(lesson, cur, 1);
      const u = fract(ctx.motionTime * 0.16 * rate);
      const slideX = mix(-1.85, 1.85, u);

      ribosome.position.x = slideX;
      polypeptide.position.x = slideX;
      trna.position.set(slideX + mix(1.4, 0.25, fract(u * 6)), mix(0.85, 0.05, fract(u * 6)), 0.35);

      const visibleCount = Math.max(2, Math.round(2 + u * 12 * (0.3 + trnaPool * 0.7)));
      beads.forEach((b, i) => { b.visible = i < visibleCount; });

      ctx.finish(bioLayout());
    }

    return kit.api(update, [
      { key: 'mrnaTrack', point: () => new THREE.Vector3(-2.1, -0.25, 0) },
      { key: 'ribosome', point: () => ribosome.localToWorld(new THREE.Vector3(0, 0.25, 0)) },
      { key: 'trna', point: () => trna.localToWorld(new THREE.Vector3(0, 0.45, 0)) },
      { key: 'polypeptide', point: () => polypeptide.localToWorld(new THREE.Vector3(0, 1.85, 0)) }
    ]);
  }

  // 11. Operon Lac Regulation
  function srBuildOperonScene(THREE, lesson, sim) {
    const kit = srEarthSceneKit(THREE, lesson, sim, { accent: '#fbbf24', rimColor: 0x34d399, warmColor: 0xf43f5e });

    const dnaTrack = kit.box(6.8, 0.2, 0.55, 0x334155);
    dnaTrack.position.set(0, -0.4, 0);
    decorative(dnaTrack);

    const regulatory = kit.part('regulatory', new THREE.Group());
    const iBlock = kit.box(0.85, 0.34, 0.65, 0x94a3b8, 'regulatory');
    iBlock.position.set(-2.9, -0.28, 0);
    const repressor = kit.sphere(0.42, 0xf43f5e, 'regulatory', 0xe11d48, 0.48, 20);
    const inducer = kit.sphere(0.18, 0x34d399, 'regulatory', 0x10b981, 0.7, 12);
    inducer.position.set(0.35, -0.1, 0.35);
    repressor.add(inducer);
    regulatory.add(iBlock, repressor);

    const operator = kit.part('operator', new THREE.Group());
    const pBlock = kit.box(0.9, 0.34, 0.65, 0x38bdf8, 'operator');
    pBlock.position.set(-1.75, -0.28, 0);
    const oBlock = kit.box(0.9, 0.34, 0.65, 0xf59e0b, 'operator');
    oBlock.position.set(-0.7, -0.28, 0);
    operator.add(pBlock, oBlock);

    const genes = kit.part('genes', new THREE.Group());
    const zBlock = kit.box(1.1, 0.36, 0.68, 0x34d399, 'genes');
    zBlock.position.set(0.5, -0.28, 0);
    const yBlock = kit.box(1.0, 0.36, 0.68, 0x2dd4bf, 'genes');
    yBlock.position.set(1.7, -0.28, 0);
    const aBlock = kit.box(0.9, 0.36, 0.68, 0x818cf8, 'genes');
    aBlock.position.set(2.8, -0.28, 0);
    const rnaPol = kit.sphere(0.46, 0x34d399, 'genes', 0x10b981, 0.62, 18);
    genes.add(zBlock, yBlock, aBlock, rnaPol);

    const enzymes = kit.part('enzymes', new THREE.Group());
    const enzList = [];
    for (let i = 0; i < 5; i++) {
      const e = kit.sphere(0.2, 0xfbbf24, 'enzymes', 0xf59e0b, 0.55, 12);
      e.position.set(0.4 + i * 0.6, 1.1 + (i % 2) * 0.35, (i % 2 - 0.5) * 0.4);
      enzymes.add(e);
      enzList.push(e);
    }

    const values = initialValues(lesson, sim);
    function update(time, state, delta, controls, ctx) {
      const cur = state.displayParams || state.params || values;
      const lac = clamp(num(cur[0], 65), 0, 100);
      const rep = clamp(num(cur[1], 70), 20, 100);
      const gluc = clamp(num(cur[2], 15), 0, 100);
      const active = lac > 25;

      repressor.position.set(active ? -1.1 : -0.7, active ? 1.1 : 0.22, 0);
      repressor.scale.setScalar(0.75 + (rep / 100) * 0.38);
      inducer.visible = active;

      rnaPol.visible = active;
      const eff = active ? clamp((lac / 100) * (1 - 0.5 * (gluc / 100)), 0.1, 1) : 0;
      if (active) {
        rnaPol.position.set(mix(-1.8, 3.0, fract(ctx.motionTime * (0.2 + eff * 0.55))), 0.38, 0);
      }
      const enzCount = active ? Math.max(1, Math.round(eff * enzList.length)) : 0;
      enzList.forEach((e, i) => {
        e.visible = i < enzCount;
        e.position.y = 1.05 + Math.sin(ctx.motionTime * 1.8 + i) * 0.16;
      });

      ctx.finish(bioLayout());
    }

    return kit.api(update, [
      { key: 'regulatory', point: () => repressor.localToWorld(new THREE.Vector3(0, 0.45, 0)) },
      { key: 'operator', point: () => oBlock.localToWorld(new THREE.Vector3(0, -0.25, 0)) },
      { key: 'genes', point: () => yBlock.localToWorld(new THREE.Vector3(0, -0.25, 0)) },
      { key: 'enzymes', point: () => new THREE.Vector3(1.6, 1.35, 0) }
    ]);
  }

  // 12. Cardiac Cycle & Double Circulation (+ Live 3D ECG)
  function srBuildCirculationScene(THREE, lesson, sim) {
    const kit = srEarthSceneKit(THREE, lesson, sim, { accent: '#f43f5e', rimColor: 0x38bdf8, warmColor: 0xef4444 });

    const heart = kit.part('heart', new THREE.Group());
    heart.position.set(-0.45, 0, 0);
    const leftSide = kit.sphere(0.66, 0xef4444, 'heart', 0xdc2626, 0.48, 22);
    leftSide.position.set(0.32, 0, 0);
    const rightSide = kit.sphere(0.62, 0x3b82f6, 'heart', 0x2563eb, 0.48, 22);
    rightSide.position.set(-0.32, 0, 0);
    heart.add(leftSide, rightSide);

    const pulmonary = kit.part('pulmonary', new THREE.Group());
    const lungCurve = kit.curve([[-0.75, 0.35, 0], [-1.75, 1.55, 0.2], [-0.45, 2.05, 0], [0.85, 1.55, -0.2], [-0.15, 0.35, 0]], 0x38bdf8, 0.065, 0.65, 'pulmonary');
    const lungBed = kit.sphere(0.38, 0xf472b6, 'pulmonary', 0xdb2777, 0.35, 16);
    lungBed.scale.set(1.6, 0.65, 0.8);
    lungBed.position.set(-0.45, 2.0, 0);
    pulmonary.add(lungCurve, lungBed);

    const systemic = kit.part('systemic', new THREE.Group());
    const bodyCurve = kit.curve([[-0.15, -0.35, 0], [1.25, -1.38, 0.25], [-0.45, -2.05, 0], [-2.05, -1.38, -0.25], [-0.75, -0.35, 0]], 0xf43f5e, 0.065, 0.65, 'systemic');
    systemic.add(bodyCurve);

    const ecg = kit.part('ecg', new THREE.Group());
    ecg.position.set(2.25, 0, 0);
    const ecgFrame = kit.box(1.55, 1.4, 0.14, 0x0f1f33, 'ecg');
    const ecgPts = new Float32Array(32 * 3);
    const ecgGeo = new THREE.BufferGeometry();
    ecgGeo.setAttribute('position', new THREE.BufferAttribute(ecgPts, 3));
    const ecgLine = new THREE.Line(ecgGeo, new THREE.LineBasicMaterial({ color: 0x34d399 }));
    ecgLine.position.z = 0.09;
    ecg.add(ecgFrame, ecgLine);

    const redCells = kit.particles(20, 0xf87171, 0.12, 0.95);
    const blueCells = kit.particles(20, 0x60a5fa, 0.12, 0.95);
    const values = initialValues(lesson, sim);
    function update(time, state, delta, controls, ctx) {
      const cur = state.displayParams || state.params || values;
      const bpm = clamp(num(cur[0], 75), 50, 160);
      const svNorm = normalized(lesson, cur, 2);
      const freq = bpm / 60;
      const beat = 1 + Math.pow(Math.max(0, Math.sin(ctx.motionTime * freq * Math.PI)), 4) * (0.14 + svNorm * 0.12);
      heart.scale.setScalar(beat);

      for (let i = 0; i < 20; i++) {
        const ptB = lungCurve.userData.curve.getPointAt(fract(ctx.motionTime * freq * 0.28 + i / 20));
        blueCells.positions[i * 3] = ptB.x;
        blueCells.positions[i * 3 + 1] = ptB.y;
        blueCells.positions[i * 3 + 2] = ptB.z;

        const ptR = bodyCurve.userData.curve.getPointAt(fract(ctx.motionTime * freq * 0.28 + i / 20));
        redCells.positions[i * 3] = ptR.x;
        redCells.positions[i * 3 + 1] = ptR.y;
        redCells.positions[i * 3 + 2] = ptR.z;
      }
      blueCells.geometry.attributes.position.needsUpdate = true;
      redCells.geometry.attributes.position.needsUpdate = true;

      for (let i = 0; i < 32; i++) {
        const u = i / 31;
        const ph = fract(u + ctx.motionTime * freq * 0.6);
        const qrs = Math.exp(-Math.pow((ph - 0.5) / 0.04, 2)) * 0.52 - Math.exp(-Math.pow((ph - 0.56) / 0.03, 2)) * 0.2 + Math.exp(-Math.pow((ph - 0.72) / 0.08, 2)) * 0.16;
        ecgPts[i * 3] = (u - 0.5) * 1.3;
        ecgPts[i * 3 + 1] = qrs - 0.1;
        ecgPts[i * 3 + 2] = 0;
      }
      ecgGeo.attributes.position.needsUpdate = true;

      ctx.finish(bioLayout());
    }

    return kit.api(update, [
      { key: 'heart', point: () => heart.localToWorld(new THREE.Vector3(0, 0.35, 0)) },
      { key: 'pulmonary', point: () => lungBed.localToWorld(new THREE.Vector3(0, 0.35, 0)) },
      { key: 'systemic', point: () => new THREE.Vector3(-0.45, -1.95, 0) },
      { key: 'ecg', point: () => ecg.localToWorld(new THREE.Vector3(0, 0.65, 0)) }
    ]);
  }

  // 13. Lung Ventilation & Magnified Alveolar Gas Exchange
  function srBuildLungScene(THREE, lesson, sim) {
    const kit = srEarthSceneKit(THREE, lesson, sim, { accent: '#38bdf8', rimColor: 0x34d399, warmColor: 0xf472b6 });

    const airways = kit.part('airways', new THREE.Group());
    airways.position.set(-0.95, 0, 0);
    const trachea = kit.cylinder(0.2, 0.2, 1.4, 0x94a3b8, 'airways');
    trachea.position.y = 1.35;
    airways.add(trachea);
    for (let i = 0; i < 5; i++) {
      const cart = kit.torus(0.22, 0.03, 0xe2e8f0, 'airways', 0.85);
      cart.rotation.x = Math.PI / 2;
      cart.position.y = 0.85 + i * 0.24;
      airways.add(cart);
    }

    const lungs = kit.part('lungs', new THREE.Group());
    lungs.position.set(-0.95, 0, 0);
    const lobeMat = new THREE.MeshPhysicalMaterial({ color: 0xf472b6, transparent: true, opacity: 0.45, side: THREE.DoubleSide });
    const lobeL = kit.mesh(new THREE.SphereGeometry(0.92, 22, 18), lobeMat, 'lungs');
    lobeL.scale.set(0.84, 1.24, 0.78);
    lobeL.position.set(-0.92, 0.05, 0);
    const lobeR = kit.mesh(new THREE.SphereGeometry(0.92, 22, 18), lobeMat, 'lungs');
    lobeR.scale.set(0.84, 1.24, 0.78);
    lobeR.position.set(0.92, 0.05, 0);
    lungs.add(lobeL, lobeR);

    const diaphragm = kit.part('diaphragm', new THREE.Group());
    const dome = kit.mesh(new THREE.CylinderGeometry(1.95, 2.05, 0.2, 28), kit.standard(0xef4444, 0.48, 0.08, 0xb91c1c, 0.25), 'diaphragm');
    dome.position.set(-0.95, -1.42, 0);
    diaphragm.add(dome);

    const alveoli = kit.part('alveoli', new THREE.Group());
    alveoli.position.set(1.85, 0.05, 0);
    const sacMat = new THREE.MeshPhysicalMaterial({ color: 0xfbbf24, transparent: true, opacity: 0.28, side: THREE.DoubleSide });
    const alvSac = kit.mesh(new THREE.SphereGeometry(0.95, 24, 18, 0, Math.PI * 1.45), sacMat, 'alveoli');
    const capRing = kit.torus(1.06, 0.14, 0xf43f5e, 'alveoli', 0.85, 0xe11d48);
    alveoli.add(alvSac, capRing);

    const o2Pts = kit.particles(20, 0x38bdf8, 0.11, 0.94);
    const values = initialValues(lesson, sim);
    function update(time, state, delta, controls, ctx) {
      const cur = state.displayParams || state.params || values;
      const rate = clamp(num(cur[0], 16), 10, 32) / 16;
      const depth = normalized(lesson, cur, 1);
      const fio2 = normalized(lesson, cur, 2);

      lobeMat.opacity = state.cutaway ? 0.2 : 0.48;
      const breath = 0.5 + 0.5 * Math.sin(ctx.motionTime * rate * 1.8);
      const inflate = 1 + breath * (0.08 + depth * 0.18);
      lobeL.scale.set(0.84 * inflate, 1.24 * inflate, 0.78 * inflate);
      lobeR.scale.set(0.84 * inflate, 1.24 * inflate, 0.78 * inflate);
      dome.position.y = -1.32 - breath * (0.12 + depth * 0.25);

      const oActive = Math.max(8, Math.round(8 + fio2 * 12));
      for (let i = 0; i < o2Pts.count; i++) {
        if (i >= oActive) { o2Pts.positions[i * 3 + 1] = 99; continue; }
        const u = fract(ctx.motionTime * rate * 0.55 + i / oActive);
        o2Pts.positions[i * 3] = 1.85 + Math.cos(i * 1.9 + u * 2) * mix(0.2, 0.95, u);
        o2Pts.positions[i * 3 + 1] = 0.05 + Math.sin(i * 2.1 + u * 2) * mix(0.2, 0.95, u);
        o2Pts.positions[i * 3 + 2] = Math.sin(i + u * 4) * 0.35;
      }
      o2Pts.geometry.attributes.position.needsUpdate = true;

      ctx.finish(bioLayout());
    }

    return kit.api(update, [
      { key: 'airways', point: () => new THREE.Vector3(-0.95, 1.75, 0) },
      { key: 'lungs', point: () => new THREE.Vector3(-1.85, 0.2, 0.3) },
      { key: 'diaphragm', point: () => dome.localToWorld(new THREE.Vector3(0, 0.12, 0)) },
      { key: 'alveoli', point: () => alveoli.localToWorld(new THREE.Vector3(0, 0.95, 0)) }
    ]);
  }

  // 14. Reflex Arc & Magnified Chemical Synapse
  function srBuildReflexScene(THREE, lesson, sim) {
    const kit = srEarthSceneKit(THREE, lesson, sim, { accent: '#fbbf24', rimColor: 0x38bdf8, warmColor: 0x34d399 });

    const receptor = kit.part('receptor', new THREE.Group());
    const skinPad = kit.box(0.75, 0.42, 0.65, 0xfbbf24, 'receptor');
    skinPad.position.set(-2.75, -0.95, 0);
    const sensoryCurve = kit.curve([[-2.75, -0.95, 0], [-1.5, 0.15, 0.2], [-0.35, 1.15, 0]], 0x38bdf8, 0.055, 0.88, 'receptor');
    receptor.add(skinPad, sensoryCurve);

    const spinal = kit.part('spinal', new THREE.Group());
    spinal.position.set(-0.35, 1.15, 0);
    const whiteMatter = kit.cylinder(0.78, 0.78, 0.35, 0xe2e8f0, 'spinal', 24);
    whiteMatter.rotation.x = Math.PI / 2;
    whiteMatter.scale.set(1.2, 0.85, 1);
    const grayH = kit.box(0.85, 0.55, 0.4, 0xa78bfa, 'spinal');
    spinal.add(whiteMatter, grayH);

    const effector = kit.part('effector', new THREE.Group());
    const motorCurve = kit.curve([[-0.35, 1.15, 0], [0.85, 0.15, -0.2], [2.05, -0.95, 0]], 0x34d399, 0.055, 0.88, 'effector');
    const muscle = makeBean(THREE, kit, 0.28, 0.72, kit.standard(0xf43f5e, 0.4, 0.1, 0xe11d48, 0.4), 'effector');
    muscle.rotation.z = Math.PI / 2;
    muscle.position.set(2.05, -0.95, 0);
    effector.add(motorCurve, muscle);

    const impulse = kit.sphere(0.18, 0xfef08a, 'receptor', 0xfbbf24, 1.2, 14);
    kit.root.add(impulse);

    const synapse = kit.part('synapse', new THREE.Group());
    synapse.position.set(2.1, 1.1, 0);
    const preKnob = kit.sphere(0.45, 0x38bdf8, 'synapse', 0x0284c7, 0.4, 16);
    preKnob.position.y = 0.45;
    const postMem = kit.box(1.1, 0.22, 0.6, 0xa78bfa, 'synapse');
    postMem.position.y = -0.35;
    const cleftVesicles = [];
    for (let i = 0; i < 6; i++) {
      const nt = kit.sphere(0.065, 0xfef08a, 'synapse', 0xfbbf24, 0.9, 8);
      synapse.add(nt);
      cleftVesicles.push(nt);
    }
    synapse.add(preKnob, postMem);

    const values = initialValues(lesson, sim);
    function update(time, state, delta, controls, ctx) {
      const cur = state.displayParams || state.params || values;
      const stim = clamp(num(cur[0], 70), 10, 100);
      const trans = normalized(lesson, cur, 1);
      const myelin = normalized(lesson, cur, 2);

      const speed = 0.28 + myelin * 0.65;
      impulse.visible = stim >= 20;
      if (impulse.visible) {
        const u = fract(ctx.motionTime * speed);
        const pt = u < 0.5 ? sensoryCurve.userData.curve.getPointAt(u * 2) : motorCurve.userData.curve.getPointAt((u - 0.5) * 2);
        impulse.position.copy(pt);
        muscle.scale.setScalar(u > 0.88 ? 1.18 : 1.0);
      } else {
        muscle.scale.setScalar(1.0);
      }

      const activeNt = stim >= 20 ? Math.max(2, Math.round(2 + trans * 4)) : 0;
      cleftVesicles.forEach((nt, i) => {
        nt.visible = i < activeNt;
        if (!nt.visible) return;
        const u = fract(ctx.motionTime * 0.9 + i / cleftVesicles.length);
        nt.position.set((i - 2.5) * 0.14, mix(0.18, -0.25, u), 0.12);
      });

      ctx.finish(bioLayout());
    }

    return kit.api(update, [
      { key: 'receptor', point: () => skinPad.localToWorld(new THREE.Vector3(0, 0.25, 0)) },
      { key: 'spinal', point: () => spinal.localToWorld(new THREE.Vector3(0, 0.65, 0)) },
      { key: 'synapse', point: () => synapse.localToWorld(new THREE.Vector3(0, 0.5, 0)) },
      { key: 'effector', point: () => muscle.localToWorld(new THREE.Vector3(0, 0.35, 0)) }
    ]);
  }

  // 15. Mendelian Genetics & Multi-Gen Natural Selection
  function srBuildGeneticsSelectionScene(THREE, lesson, sim) {
    const kit = srEarthSceneKit(THREE, lesson, sim, { accent: '#34d399', rimColor: 0x38bdf8, warmColor: 0xfbbf24 });

    const population = kit.part('population', new THREE.Group());
    const spheres = [];
    const domMat = kit.standard(0x34d399, 0.35, 0.15, 0x059669, 0.42);
    const hetMat = kit.standard(0x38bdf8, 0.35, 0.15, 0x0284c7, 0.42);
    const recMat = kit.standard(0xfbbf24, 0.35, 0.15, 0xd97706, 0.42);
    for (let r = 0; r < 5; r++) {
      for (let c = 0; c < 5; c++) {
        const m = kit.mesh(new THREE.SphereGeometry(0.22, 14, 12), domMat, 'population');
        m.position.set((c - 2) * 0.66 - 1.1, (r - 2) * 0.64 + 0.15, 0);
        population.add(m);
        spheres.push(m);
      }
    }

    const predator = kit.part('predator', new THREE.Group());
    const selPlane = kit.box(3.3, 0.12, 0.9, 0xf43f5e, 'predator');
    selPlane.position.set(-1.1, -1.6, 0);
    predator.add(selPlane);

    const alleles = kit.part('alleles', new THREE.Group());
    alleles.position.set(1.9, -0.35, 0);
    const barAA = kit.box(0.42, 2.1, 0.42, 0x34d399, 'alleles');
    barAA.position.x = -0.58;
    const barAa = kit.box(0.42, 2.1, 0.42, 0x38bdf8, 'alleles');
    const baraa = kit.box(0.42, 2.1, 0.42, 0xfbbf24, 'alleles');
    baraa.position.x = 0.58;
    alleles.add(barAA, barAa, baraa);

    const trend = kit.part('trend', new THREE.Group());
    trend.position.set(1.9, -1.5, 0);
    const trendPts = new Float32Array(16 * 3);
    const trendGeo = new THREE.BufferGeometry();
    trendGeo.setAttribute('position', new THREE.BufferAttribute(trendPts, 3));
    const trendLine = new THREE.Line(trendGeo, new THREE.LineBasicMaterial({ color: 0x34d399 }));
    trend.add(trendLine);

    const values = initialValues(lesson, sim);
    function update(time, state, delta, controls, ctx) {
      const cur = state.displayParams || state.params || values;
      let p = clamp(num(cur[0], 0.5), 0.1, 0.9);
      const s = clamp(num(cur[1], 0.3), 0, 0.8);
      const gens = clamp(Math.round(num(cur[2], 4)), 1, 15);

      for (let i = 0; i < 16; i++) {
        const gFrac = i / 15;
        let pg = clamp(num(cur[0], 0.5), 0.1, 0.9);
        const targetG = Math.round(gFrac * gens);
        for (let step = 0; step < targetG; step++) {
          const qg = 1 - pg;
          pg = (pg * pg + pg * qg) / Math.max(0.05, 1 - s * qg * qg);
        }
        trendPts[i * 3] = (gFrac - 0.5) * 1.9;
        trendPts[i * 3 + 1] = pg * 0.9;
        trendPts[i * 3 + 2] = 0;
        if (i === 15) p = pg;
      }
      trendGeo.attributes.position.needsUpdate = true;

      const q = 1 - p;
      const fAA = p * p;
      const fAa = 2 * p * q;
      const faa = q * q;

      const nAA = Math.round(fAA * 25);
      const nAa = Math.round(fAa * 25);
      spheres.forEach((sp, i) => {
        sp.material = i < nAA ? domMat : i < nAA + nAa ? hetMat : recMat;
        sp.position.z = Math.sin(ctx.motionTime * 1.5 + i * 0.5) * 0.08;
      });

      selPlane.scale.z = 0.6 + s * 0.9;
      barAA.scale.y = Math.max(0.05, fAA);
      barAA.position.y = 1.05 * barAA.scale.y;
      barAa.scale.y = Math.max(0.05, fAa);
      barAa.position.y = 1.05 * barAa.scale.y;
      baraa.scale.y = Math.max(0.05, faa);
      baraa.position.y = 1.05 * baraa.scale.y;

      ctx.finish(bioLayout());
    }

    return kit.api(update, [
      { key: 'population', point: () => new THREE.Vector3(-1.1, 1.55, 0) },
      { key: 'predator', point: () => selPlane.localToWorld(new THREE.Vector3(0, 0.12, 0)) },
      { key: 'alleles', point: () => alleles.localToWorld(new THREE.Vector3(0, 1.45, 0)) },
      { key: 'trend', point: () => trend.localToWorld(new THREE.Vector3(0, 0.75, 0)) }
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
