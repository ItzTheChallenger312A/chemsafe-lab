'use strict';

(function(){
  const { TAU, num, clamp, fract, mix, rand } = window.OmniLab.math;

  function normalized(lesson, values, index){
    const param = lesson.params[index];
    const fallback = num(param.value, num(param.min, 0));
    const span = num(param.max, fallback + 1) - num(param.min, 0);
    return clamp((num(values[index], fallback) - num(param.min, 0)) / (span || 1), 0, 1);
  }

  function initialValues(lesson, sim){
    const values = sim.displayParams || sim.params;
    if (Array.isArray(values)) return values;
    return lesson.params.map(param => param.value);
  }

  function decorative(object){
    object.userData.ignorePick = true;
    return object;
  }

  function reparent(object, parent){
    parent.add(object);
    return object;
  }

  function arrow(kit, parent, from, to, color, headLength, headWidth){
    return reparent(kit.arrow(from, to, color, headLength, headWidth), parent);
  }

  function setArrow(THREE, helper, from, to, headLength, headWidth){
    const start = from.isVector3 ? from : new THREE.Vector3(...from);
    const end = to.isVector3 ? to : new THREE.Vector3(...to);
    const direction = end.clone().sub(start);
    helper.position.copy(start);
    helper.setDirection(direction.clone().normalize());
    helper.setLength(Math.max(.01, direction.length()), headLength, headWidth);
  }

  function sceneLayout(){
    return {
      scale: .82,
      position: [-1.85, 0, 0],
      distance: 15.2,
      compactScale: .64,
      compactPosition: [-.2, -.65, 0],
      compactDistance: 14.8,
      narrowScale: .45,
      narrowPosition: [0, 1.2, 0],
      narrowDistance: 16.8,
      hudScale: .53,
      hudPosition: [2.25, .02, -8.4],
      compactHudScale: .5,
      compactHudPosition: [0, 1.55, -8.4],
      narrowHudScale: .76,
      narrowHudPosition: [0, -1.45, -8.4]
    };
  }

  function cubicPoint(THREE, p0, p1, p2, p3, t){
    const u = 1 - t;
    return new THREE.Vector3(
      u * u * u * p0.x + 3 * u * u * t * p1.x + 3 * u * t * t * p2.x + t * t * t * p3.x,
      u * u * u * p0.y + 3 * u * u * t * p1.y + 3 * u * t * t * p2.y + t * t * t * p3.y,
      u * u * u * p0.z + 3 * u * u * t * p1.z + 3 * u * t * t * p2.z + t * t * t * p3.z
    );
  }

  function cubicTangent(THREE, p0, p1, p2, p3, t){
    const u = 1 - t;
    return new THREE.Vector3(
      3 * u * u * (p1.x - p0.x) + 6 * u * t * (p2.x - p1.x) + 3 * t * t * (p3.x - p2.x),
      3 * u * u * (p1.y - p0.y) + 6 * u * t * (p2.y - p1.y) + 3 * t * t * (p3.y - p2.y),
      3 * u * u * (p1.z - p0.z) + 6 * u * t * (p2.z - p1.z) + 3 * t * t * (p3.z - p2.z)
    ).normalize();
  }

  function srBuildMantleConvectionScene(THREE, lesson, sim){
    const kit = srEarthSceneKit(THREE, lesson, sim, { accent: '#fb923c', rimColor: 0x38bdf8, warmColor: 0xff5a1f });
    const values = initialValues(lesson, sim);
    const coldColor = new THREE.Color(0x12354b);
    const hotColor = new THREE.Color(0x5b2418);

    const back = kit.box(7.1, 3.65, .22, 0x321d1b);
    back.position.set(0, -.25, -.74);
    back.material.transparent = true;
    back.material.opacity = .88;
    back.material.emissive.set(0x2a0e08);
    back.material.emissiveIntensity = .35;
    decorative(back);

    for (let i = 0; i < 5; i++){
      const layer = kit.line([[-3.45, -1.65 + i * .68, -.6], [3.45, -1.65 + i * .68, -.6]], 0xf8a16c, .12);
      decorative(layer);
    }

    const lithosphere = kit.part('lithosphere', new THREE.Group());
    const lithoBlocks = [];
    for (let i = 0; i < 8; i++){
      const block = kit.box(.84, .27, .72, i % 2 ? 0x60758a : 0x71869b);
      block.position.set(-3.06 + i * .875, 1.46, .02);
      block.userData.baseX = block.position.x;
      block.material.roughness = .76;
      lithosphere.add(block);
      lithoBlocks.push(block);
    }
    const crustCap = kit.box(7.02, .075, .76, 0x9aa9b8);
    crustCap.position.set(0, 1.63, .02);
    lithosphere.add(crustCap);

    const upwelling = kit.part('upwelling', new THREE.Group());
    const plumeMaterial = kit.standard(0xff7a24, .38, .08, 0xff4d0a, .9);
    const plume = kit.mesh(new THREE.CylinderGeometry(.23, .5, 2.86, 24, 1, true), plumeMaterial);
    plume.position.set(-1.55, -.34, .18);
    upwelling.add(plume);
    const plumeCore = kit.mesh(new THREE.CylinderGeometry(.09, .2, 2.75, 18, 1, true), kit.standard(0xffd27a, .3, .05, 0xff9d2e, 1.1));
    plumeCore.position.set(-1.55, -.32, .24);
    upwelling.add(plumeCore);
    arrow(kit, upwelling, [-1.55, -1.35, .62], [-1.55, 1.12, .62], 0xffb15c, .24, .15);
    const upGlow = kit.glow(0xff6a1a, 1.5, .24);
    upGlow.position.set(-1.55, -.15, .08);
    upwelling.add(upGlow);

    const downwelling = kit.part('downwelling', new THREE.Group());
    const downMaterial = kit.standard(0x38bdf8, .4, .12, 0x0ea5e9, .55);
    const downPlume = kit.mesh(new THREE.CylinderGeometry(.48, .2, 2.86, 24, 1, true), downMaterial);
    downPlume.position.set(1.55, -.34, .18);
    downwelling.add(downPlume);
    arrow(kit, downwelling, [1.55, 1.12, .62], [1.55, -1.35, .62], 0x7dd3fc, .24, .15);
    const downGlow = kit.glow(0x0ea5e9, 1.35, .2);
    downGlow.position.set(1.55, -.1, .08);
    downwelling.add(downGlow);

    const upPathObject = kit.curve([
      [-1.55, -1.72, .58],
      [-1.76, -.72, .58],
      [-1.52, .68, .58],
      [-.72, 1.18, .58],
      [.25, 1.12, .58]
    ], 0xff9a45, .026, .72, 'upwelling');
    upwelling.add(upPathObject);
    const downPathObject = kit.curve([
      [.25, -1.18, .58],
      [1.5, -1.55, .58],
      [1.76, -.55, .58],
      [1.5, .72, .58],
      [.25, 1.12, .58]
    ], 0x67e8f9, .026, .72, 'downwelling');
    downwelling.add(downPathObject);
    const upPath = upPathObject.userData.curve;
    const downPath = downPathObject.userData.curve;

    const topLoop = arrow(kit, kit.root, [-.65, 1.27, .5], [.72, 1.27, .5], 0xfbbf24, .18, .12);
    const bottomLoop = arrow(kit, kit.root, [.75, -1.72, .5], [-.72, -1.72, .5], 0x93c5fd, .18, .12);
    decorative(topLoop);
    decorative(bottomLoop);

    const hotParticles = kit.particles(27, 0xffa24a, .085, .9);
    const coolParticles = kit.particles(27, 0x67e8f9, .08, .86);
    const hotSeeds = Array.from({ length: 27 }, (_, i) => rand(i, 21));
    const coolSeeds = Array.from({ length: 27 }, (_, i) => rand(i, 22));

    const temperatureTrack = kit.box(.12, 2.35, .12, 0x164e63);
    temperatureTrack.position.set(3.18, -.2, -.18);
    decorative(temperatureTrack);
    const temperatureMarker = kit.box(.22, .12, .18, 0xff9a45);
    temperatureMarker.position.set(3.18, -.2, -.05);
    decorative(temperatureMarker);
    const viscosityTrack = kit.box(.12, 2.35, .12, 0x312e81);
    viscosityTrack.position.set(3.43, -.2, -.18);
    decorative(viscosityTrack);
    const viscosityMarker = kit.box(.22, .12, .18, 0xc4b5fd);
    viscosityMarker.position.set(3.43, -.2, -.05);
    decorative(viscosityMarker);

    function update(time, state, delta, controls, ctx){
      const current = state.displayParams || state.params || values;
      const temperature = normalized(lesson, current, 0);
      const viscosity = normalized(lesson, current, 1);
      const flow = (.16 + .58 * temperature) * (1.28 - .72 * viscosity);
      const pulse = ctx.reducedMotion ? 0 : Math.sin(ctx.motionTime * .9);

      back.material.color.copy(coldColor).lerp(hotColor, temperature);
      back.material.emissiveIntensity = .22 + .42 * temperature;
      back.material.roughness = .72 + .2 * viscosity;
      plumeMaterial.emissiveIntensity = .48 + 1.12 * temperature + pulse * .06;
      plume.scale.set(.7 + .58 * temperature, .97 + pulse * .018, .7 + .58 * temperature);
      plumeCore.scale.set(.72 + .46 * temperature, 1, .72 + .46 * temperature);
      downMaterial.emissiveIntensity = .3 + .68 * temperature;
      downPlume.scale.set(.74 + .42 * temperature, 1 - pulse * .012, .74 + .42 * temperature);
      upGlow.material.opacity = .14 + .22 * temperature;
      downGlow.material.opacity = .12 + .2 * temperature;
      temperatureMarker.position.y = mix(-1.28, .88, temperature);
      viscosityMarker.position.y = mix(-1.28, .88, viscosity);
      temperatureTrack.material.emissive.set(0xff6a1a);
      temperatureTrack.material.emissiveIntensity = .12 + .5 * temperature;
      viscosityTrack.material.emissive.set(0x6366f1);
      viscosityTrack.material.emissiveIntensity = .08 + .34 * viscosity;

      lithoBlocks.forEach((block, index) => {
        const drift = ctx.reducedMotion ? 0 : Math.sin(ctx.motionTime * .08 + index * .42) * .022 * (.4 + temperature);
        block.position.x = block.userData.baseX + drift;
      });

      hotSeeds.forEach((seed, index) => {
        const point = upPath.getPointAt(fract(seed + ctx.motionTime * flow * .105));
        hotParticles.positions[index * 3] = point.x;
        hotParticles.positions[index * 3 + 1] = point.y;
        hotParticles.positions[index * 3 + 2] = point.z;
      });
      coolSeeds.forEach((seed, index) => {
        const point = downPath.getPointAt(fract(seed + ctx.motionTime * flow * .105));
        coolParticles.positions[index * 3] = point.x;
        coolParticles.positions[index * 3 + 1] = point.y;
        coolParticles.positions[index * 3 + 2] = point.z;
      });
      hotParticles.geometry.attributes.position.needsUpdate = true;
      coolParticles.geometry.attributes.position.needsUpdate = true;
      hotParticles.object.material.opacity = .58 + .34 * temperature;
      coolParticles.object.material.opacity = .5 + .36 * temperature;

      ctx.finish(sceneLayout());
    }

    const labelSpecs = [
      { key: 'lithosphere', point: () => lithosphere.localToWorld(new THREE.Vector3(-2.45, 1.68, .42)) },
      { key: 'upwelling', point: () => upwelling.localToWorld(new THREE.Vector3(-1.55, .18, .65)) },
      { key: 'downwelling', point: () => downwelling.localToWorld(new THREE.Vector3(1.55, -.18, .65)) }
    ];
    return kit.api(update, labelSpecs);
  }

  function srBuildConvergentPlatesScene(THREE, lesson, sim){
    const kit = srEarthSceneKit(THREE, lesson, sim, { accent: '#fbbf24', rimColor: 0x38bdf8, warmColor: 0xff6a1a });
    const values = initialValues(lesson, sim);
    const speed0 = normalized(lesson, values, 0);
    const dip0 = normalized(lesson, values, 1);

    const mantleBack = kit.box(7.15, 3.75, .2, 0x351b18);
    mantleBack.position.set(0, -.25, -.72);
    mantleBack.material.transparent = true;
    mantleBack.material.opacity = .78;
    mantleBack.material.emissive.set(0x4a1408);
    mantleBack.material.emissiveIntensity = .3;
    decorative(mantleBack);
    for (let i = 0; i < 4; i++){
      decorative(kit.line([[-3.45, -1.55 + i * .72, -.58], [3.45, -1.55 + i * .72, -.58]], 0xfb923c, .1));
    }

    const plates = kit.part('plates', new THREE.Group());
    const leftPlate = kit.box(3.25, .3, 1.05, 0x64748b);
    const rightPlate = kit.box(3.25, .3, 1.05, 0x475569);
    leftPlate.material.roughness = .72;
    rightPlate.material.roughness = .72;
    plates.add(leftPlate, rightPlate);
    const leftTop = kit.box(3.18, .07, 1.08, 0x94a3b8);
    const rightTop = kit.box(3.18, .07, 1.08, 0x7c8da1);
    plates.add(leftTop, rightTop);
    const leftMotion = arrow(kit, plates, [-3.05, 1.02, .35], [-1.72, 1.02, .35], 0xfbbf24, .24, .15);
    const rightMotion = arrow(kit, plates, [3.05, 1.02, .35], [1.72, 1.02, .35], 0xfbbf24, .24, .15);

    const mountain = kit.part('mountain', new THREE.Group());
    const peaks = [];
    const peakCaps = [];
    const peakHeights = [.5, .82, 1.08, .88, .58];
    for (let i = 0; i < 5; i++){
      const height = peakHeights[i];
      const peak = kit.mesh(new THREE.ConeGeometry(.27 + height * .08, height, 5), kit.standard(i % 2 ? 0x78716c : 0x8b8178, .86, .04));
      peak.position.set(.42 + i * .22, .39 + height * .5, -.22 + Math.sin(i * 1.2) * .22);
      peak.rotation.y = i * .7;
      mountain.add(peak);
      peaks.push(peak);
      if (i > 0 && i < 4){
        const cap = kit.mesh(new THREE.ConeGeometry(.09 + height * .035, height * .28, 5), kit.standard(0xe2e8f0, .8, .02));
        cap.position.set(peak.position.x, .39 + height * .86, peak.position.z);
        cap.rotation.y = peak.rotation.y;
        mountain.add(cap);
        peakCaps.push({ index: i, object: cap, baseHeight: height });
      }
    }

    const slab = kit.part('slab', new THREE.Group());
    const slabSegments = [];
    for (let i = 0; i < 9; i++){
      const segment = kit.box(.44, .17, .94, i % 2 ? 0x718096 : 0x64748b);
      segment.material.roughness = .68;
      slab.add(segment);
      slabSegments.push(segment);
    }

    const trench = kit.mesh(new THREE.ConeGeometry(.24, .38, 4), kit.standard(0x07111d, .95, 0));
    trench.rotation.z = Math.PI;
    trench.rotation.y = Math.PI / 4;
    trench.position.set(0, .06, .42);
    decorative(trench);
    const trenchLine = kit.line([[-.28, .26, .56], [0, .04, .56], [.28, .26, .56]], 0xf8b36c, .72);
    decorative(trenchLine);

    const magma = kit.part('magma', new THREE.Group());
    const magmaCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(.9, -1.1, .38),
      new THREE.Vector3(1.05, -.72, .38),
      new THREE.Vector3(1.12, -.2, .38),
      new THREE.Vector3(.98, .38, .38)
    ]);
    const magmaLine = kit.line(magmaCurve.getPoints(24), 0xff7a24, .86, 'magma');
    magma.add(magmaLine);
    const magmaNodes = [];
    for (let i = 0; i < 9; i++){
      const node = kit.mesh(new THREE.SphereGeometry(.075, 12, 8), kit.standard(0xff8a34, .32, .08, 0xff4d0a, .9));
      magma.add(node);
      magmaNodes.push(node);
    }
    const magmaGlow = kit.glow(0xff5a1a, 1.15, .3);
    magmaGlow.position.set(.98, .35, .35);
    magma.add(magmaGlow);
    const magmaParticles = kit.particles(28, 0xffb15c, .07, .86);
    const magmaSeeds = Array.from({ length: 28 }, (_, i) => rand(i, 31));

    let dip = mix(num(lesson.params[1].min, 10), num(lesson.params[1].max, 70), dip0);
    let shift = .08 + .28 * speed0;

    function slabControls(angle, startX){
      const radians = angle * Math.PI / 180;
      const p0 = new THREE.Vector3(startX - .72, .12, .02);
      const p1 = new THREE.Vector3(startX - .14, .12, .02);
      const p2 = new THREE.Vector3(p1.x + Math.cos(radians) * .72, p1.y - Math.sin(radians) * .72, .02);
      const p3 = new THREE.Vector3(p2.x + Math.cos(radians) * 1.72, p2.y - Math.sin(radians) * 1.72, .02);
      return { p0, p1, p2, p3 };
    }

    function update(time, state, delta, controls, ctx){
      const current = state.displayParams || state.params || values;
      const speed = normalized(lesson, current, 0);
      dip = mix(num(lesson.params[1].min, 10), num(lesson.params[1].max, 70), normalized(lesson, current, 1));
      const ambient = ctx.reducedMotion ? 0 : Math.sin(ctx.motionTime * .55) * .035 * (.3 + speed);
      shift = .08 + .28 * speed + ambient;
      leftPlate.position.set(-1.92 + shift, .24, 0);
      rightPlate.position.set(1.94 - shift, .24, 0);
      leftTop.position.set(leftPlate.position.x, .415, 0);
      rightTop.position.set(rightPlate.position.x, .415, 0);
      setArrow(THREE, leftMotion, [-3.02 + shift, 1.02, .35], [-1.55 + shift, 1.02, .35], .24, .15);
      setArrow(THREE, rightMotion, [3.02 - shift, 1.02, .35], [1.55 - shift, 1.02, .35], .24, .15);

      const startX = leftPlate.position.x + 1.625 - .04;
      const slabPath = slabControls(dip, startX);
      slabSegments.forEach((segment, index) => {
        const u = (index + .5) / slabSegments.length;
        const point = cubicPoint(THREE, slabPath.p0, slabPath.p1, slabPath.p2, slabPath.p3, u);
        const tangent = cubicTangent(THREE, slabPath.p0, slabPath.p1, slabPath.p2, slabPath.p3, u);
        segment.position.copy(point);
        segment.rotation.z = Math.atan2(tangent.y, tangent.x);
      });
      trench.position.x = startX + .02;
      trenchLine.position.x = startX;

      peaks.forEach((peak, index) => {
        const height = peakHeights[index] * (.72 + .42 * speed);
        peak.scale.y = height / peakHeights[index];
        peak.position.y = .39 + height * .5;
      });
      peakCaps.forEach(cap => {
        const height = peakHeights[cap.index] * (.72 + .42 * speed);
        cap.object.scale.y = height / cap.baseHeight;
        cap.object.position.y = .39 + height * .86;
      });

      const source = cubicPoint(THREE, slabPath.p0, slabPath.p1, slabPath.p2, slabPath.p3, .62);
      magmaCurve.points[0].set(source.x + .12, source.y + .08, .38);
      magmaCurve.points[1].set(source.x + .38, source.y + .42, .38);
      magmaCurve.points[2].set(1.08, -.22, .38);
      magmaCurve.points[3].set(.96, .4, .38);
      const positions = magmaLine.geometry.attributes.position;
      for (let i = 0; i <= 24; i++){
        const point = magmaCurve.getPoint(i / 24);
        positions.setXYZ(i, point.x, point.y, point.z);
      }
      positions.needsUpdate = true;
      magmaNodes.forEach((node, index) => node.position.copy(magmaCurve.getPoint(index / (magmaNodes.length - 1))));
      magmaGlow.material.opacity = .16 + .22 * speed + (ctx.reducedMotion ? 0 : Math.sin(ctx.motionTime * 1.4) * .035);
      magmaSeeds.forEach((seed, index) => {
        const point = magmaCurve.getPoint(fract(seed + ctx.motionTime * (.08 + .14 * speed)));
        magmaParticles.positions[index * 3] = point.x;
        magmaParticles.positions[index * 3 + 1] = point.y;
        magmaParticles.positions[index * 3 + 2] = point.z + .04;
      });
      magmaParticles.geometry.attributes.position.needsUpdate = true;
      magmaParticles.object.material.opacity = .48 + .42 * speed;

      ctx.finish(sceneLayout());
    }

    const labelSpecs = [
      { key: 'plates', point: () => leftPlate.localToWorld(new THREE.Vector3(-.7, .22, .58)) },
      { key: 'mountain', point: () => mountain.localToWorld(new THREE.Vector3(.9, 1.32, .32)) },
      { key: 'slab', point: () => slabSegments[5].localToWorld(new THREE.Vector3(0, 0, .52)) },
      { key: 'magma', point: () => magma.localToWorld(new THREE.Vector3(.98, -.32, .46)) }
    ];
    return kit.api(update, labelSpecs);
  }

  function srBuildDivergentPlatesScene(THREE, lesson, sim){
    const kit = srEarthSceneKit(THREE, lesson, sim, { accent: '#fb923c', rimColor: 0x38bdf8, warmColor: 0xff4d0a });
    const values = initialValues(lesson, sim);

    const mantleBack = kit.box(7.15, 3.7, .2, 0x351b18);
    mantleBack.position.set(0, -.25, -.7);
    mantleBack.material.transparent = true;
    mantleBack.material.opacity = .76;
    mantleBack.material.emissive.set(0x4a1408);
    mantleBack.material.emissiveIntensity = .28;
    decorative(mantleBack);
    for (let i = 0; i < 4; i++){
      decorative(kit.line([[-3.45, -1.55 + i * .7, -.56], [3.45, -1.55 + i * .7, -.56]], 0xfb923c, .1));
    }

    const plates = kit.part('plates', new THREE.Group());
    const leftPlate = kit.box(3.02, .34, 1.15, 0x64748b);
    const rightPlate = kit.box(3.02, .34, 1.15, 0x475569);
    plates.add(leftPlate, rightPlate);
    const leftTop = kit.box(2.96, .07, 1.18, 0x94a3b8);
    const rightTop = kit.box(2.96, .07, 1.18, 0x7c8da1);
    plates.add(leftTop, rightTop);

    const magma = kit.part('magma', new THREE.Group());
    const conduitMaterial = kit.standard(0xff6a1a, .34, .08, 0xff3d0a, .9);
    const conduit = kit.mesh(new THREE.CylinderGeometry(.18, .29, 2.28, 24, 1, true), conduitMaterial);
    conduit.position.set(0, -.77, 0);
    magma.add(conduit);
    const conduitCore = kit.mesh(new THREE.CylinderGeometry(.07, .13, 2.2, 16, 1, true), kit.standard(0xffe2a1, .28, .04, 0xffa62e, 1.2));
    conduitCore.position.set(0, -.74, .02);
    magma.add(conduitCore);
    const magmaGlow = kit.glow(0xff5a1a, 1.65, .32);
    magmaGlow.position.set(0, .18, .08);
    magma.add(magmaGlow);

    const arrows = kit.part('arrows', new THREE.Group());
    const leftArrow = arrow(kit, arrows, [-.28, 1.18, .35], [-1.65, 1.18, .35], 0xfbbf24, .25, .16);
    const rightArrow = arrow(kit, arrows, [.28, 1.18, .35], [1.65, 1.18, .35], 0xfbbf24, .25, .16);
    arrow(kit, magma, [0, -1.45, .42], [0, .08, .42], 0xff8a34, .22, .14);

    const newCrust = kit.part('new-crust', new THREE.Group());
    const basaltMaterial = kit.standard(0x3f4c5c, .68, .12, 0xff4d0a, .52);
    const basalt = kit.box(.4, .17, 1.16, 0x3f4c5c);
    basalt.material = basaltMaterial;
    basalt.position.set(0, .27, 0);
    newCrust.add(basalt);
    for (let i = 0; i < 8; i++){
      const side = i % 2 ? 1 : -1;
      const peak = kit.mesh(new THREE.ConeGeometry(.14, .26 + (i % 3) * .045, 5), kit.standard(0x596579, .78, .08, 0x7c2d12, .12));
      peak.position.set(side * .23, .43, -.63 + i * .18);
      peak.rotation.y = i * .8;
      newCrust.add(peak);
    }

    const particles = kit.particles(48, 0xffa24a, .075, .88);
    const seeds = Array.from({ length: 48 }, (_, i) => ({
      phase: rand(i, 41),
      side: i % 2 ? 1 : -1,
      lane: rand(i, 42),
      wobble: rand(i, 43)
    }));

    function update(time, state, delta, controls, ctx){
      const current = state.displayParams || state.params || values;
      const rate = normalized(lesson, current, 0);
      const length = normalized(lesson, current, 1);
      const gap = .28 + .58 * rate + (ctx.reducedMotion ? 0 : Math.sin(ctx.motionTime * .7) * .035);
      const depth = .72 + .55 * length;
      const center = 1.6 + gap;
      leftPlate.position.set(-center, .22, 0);
      rightPlate.position.set(center, .22, 0);
      leftTop.position.set(-center, .425, 0);
      rightTop.position.set(center, .425, 0);
      leftPlate.scale.z = depth;
      rightPlate.scale.z = depth;
      leftTop.scale.z = depth;
      rightTop.scale.z = depth;
      newCrust.scale.z = .55 + .75 * length;
      basalt.scale.x = .78 + .48 * rate;
      basalt.scale.z = depth;
      basaltMaterial.emissiveIntensity = .32 + .62 * rate + (ctx.reducedMotion ? 0 : Math.sin(ctx.motionTime * 1.5) * .08);
      conduit.scale.x = conduit.scale.z = .78 + .42 * rate;
      conduitCore.scale.x = conduitCore.scale.z = .8 + .35 * rate;
      conduitMaterial.emissiveIntensity = .62 + .72 * rate;
      magmaGlow.material.opacity = .18 + .24 * rate;
      magmaGlow.scale.set(1.25 + .55 * rate, 1.25 + .55 * rate, 1);
      const arrowLength = 1.05 + .72 * rate;
      setArrow(THREE, leftArrow, [-.28, 1.18, .35], [-.28 - arrowLength, 1.18, .35], .25, .16);
      setArrow(THREE, rightArrow, [.28, 1.18, .35], [.28 + arrowLength, 1.18, .35], .25, .16);

      seeds.forEach((seed, index) => {
        const u = fract(seed.phase + ctx.motionTime * (.07 + .17 * rate));
        let x;
        let y;
        let z;
        if (u < .68){
          const rise = u / .68;
          x = (seed.lane - .5) * .24 * (.7 + rate);
          y = mix(-1.72, .3, rise);
          z = (seed.wobble - .5) * .8 * depth;
        } else {
          const spread = (u - .68) / .32;
          x = seed.side * (.16 + spread * (1.1 + .55 * rate));
          y = .32 + Math.sin(spread * Math.PI) * .12;
          z = (seed.wobble - .5) * .95 * depth;
        }
        particles.positions[index * 3] = x;
        particles.positions[index * 3 + 1] = y;
        particles.positions[index * 3 + 2] = z;
      });
      particles.geometry.attributes.position.needsUpdate = true;
      particles.object.material.opacity = .56 + .36 * rate;

      ctx.finish(sceneLayout());
    }

    const labelSpecs = [
      { key: 'plates', point: () => leftPlate.localToWorld(new THREE.Vector3(-.7, .2, .62)) },
      { key: 'magma', point: () => magma.localToWorld(new THREE.Vector3(0, -.55, .42)) },
      { key: 'arrows', point: () => arrows.localToWorld(new THREE.Vector3(-1.15, 1.22, .42)) },
      { key: 'new-crust', point: () => newCrust.localToWorld(new THREE.Vector3(0, .48, .68)) }
    ];
    return kit.api(update, labelSpecs);
  }

  function srBuildTransformFaultScene(THREE, lesson, sim){
    const kit = srEarthSceneKit(THREE, lesson, sim, { accent: '#fbbf24', rimColor: 0xfb7185, warmColor: 0xff5a1f });
    const values = initialValues(lesson, sim);

    const backdrop = kit.box(7.1, 3.8, .18, 0x101d2b);
    backdrop.position.set(0, 0, -.78);
    backdrop.material.transparent = true;
    backdrop.material.opacity = .82;
    decorative(backdrop);

    const blocks = kit.part('blocks', new THREE.Group());
    const upper = kit.box(6.7, 1.24, 1.42, 0x53657a);
    const lower = kit.box(6.7, 1.24, 1.42, 0x3d4d61);
    upper.position.y = .73;
    lower.position.y = -.73;
    upper.material.roughness = .76;
    lower.material.roughness = .76;
    blocks.add(upper, lower);
    for (let i = 0; i < 8; i++){
      const upperMark = kit.box(.035, .68, .035, 0x9fb0c2);
      const lowerMark = kit.box(.035, .68, .035, 0x8294a8);
      upperMark.position.set(-2.85 + i * .82, 0, .725);
      lowerMark.position.set(-2.85 + i * .82, 0, .725);
      decorative(upperMark);
      decorative(lowerMark);
      upper.add(upperMark);
      lower.add(lowerMark);
    }
    const upperArrow = arrow(kit, blocks, [-2.8, 1.63, .3], [-1.25, 1.63, .3], 0xfbbf24, .24, .15);
    const lowerArrow = arrow(kit, blocks, [2.8, -1.63, .3], [1.25, -1.63, .3], 0xfbbf24, .24, .15);

    const fault = kit.part('fault', new THREE.Group());
    const faultLine = kit.line([[-3.35, 0, .77], [3.35, 0, .77]], 0xfbbf24, .95, 'fault');
    fault.add(faultLine);
    const faultDashes = [];
    for (let i = 0; i < 13; i++){
      const dash = kit.box(.18, .045, .045, 0xfff1b8);
      dash.position.set(-3.05 + i * .5, 0, .8);
      fault.add(dash);
      faultDashes.push(dash);
    }

    const stress = kit.part('stress', new THREE.Group());
    const stressGlow = kit.glow(0xff5a3c, 1, .2);
    stressGlow.position.set(0, 0, .84);
    stressGlow.scale.set(3.2, .8, 1);
    stress.add(stressGlow);
    const strainLines = [];
    for (let row = -1; row <= 1; row++){
      const points = Array.from({ length: 9 }, (_, i) => [-1.55 + i * .3875, row * .25, .81]);
      const strain = kit.line(points, 0xff8a5c, .48);
      stress.add(strain);
      strainLines.push(strain);
    }
    const patches = [];
    for (let i = 0; i < 9; i++){
      const patch = kit.mesh(new THREE.SphereGeometry(.075, 12, 8), kit.standard(0xffb15c, .3, .08, 0xff3d0a, .8));
      stress.add(patch);
      patches.push(patch);
    }
    const particles = kit.particles(36, 0xffd27a, .065, .7);
    const seeds = Array.from({ length: 36 }, (_, i) => ({ phase: rand(i, 51), lane: rand(i, 52), lift: rand(i, 53) }));

    function update(time, state, delta, controls, ctx){
      const current = state.displayParams || state.params || values;
      const rate = normalized(lesson, current, 0);
      const lockedLength = normalized(lesson, current, 1);
      const coupling = normalized(lesson, current, 2);
      const period = clamp(7.4 - 3 * rate + 3.4 * (1 - coupling) + .8 * (1 - lockedLength), 2.8, 12);
      const cycle = ctx.reducedMotion ? .58 : fract(ctx.motionTime / period);
      const release = ctx.reducedMotion ? 0 : Math.exp(-Math.pow((cycle - .94) / .045, 2));
      const load = ctx.reducedMotion ? .62 : .12 + .88 * cycle;
      const strainAmount = clamp(load * (.24 + .76 * coupling) * (.62 + .38 * lockedLength) * (1 - release), 0, 1);
      const slide = ctx.reducedMotion ? 0 : Math.sin(ctx.motionTime * (.1 + .22 * rate)) * (.1 + .28 * rate);
      const pulse = release * .17 * coupling;
      upper.position.x = slide + pulse;
      lower.position.x = -slide - pulse;

      const arrowLength = .95 + .85 * rate;
      setArrow(THREE, upperArrow, [-2.8 + upper.position.x, 1.63, .3], [-2.8 + upper.position.x + arrowLength, 1.63, .3], .24, .15);
      setArrow(THREE, lowerArrow, [2.8 + lower.position.x, -1.63, .3], [2.8 + lower.position.x - arrowLength, -1.63, .3], .24, .15);
      faultLine.material.color.setRGB(mix(.98, 1, strainAmount), mix(.7, .28, strainAmount), mix(.18, .12, strainAmount));
      faultDashes.forEach((dash, index) => {
        dash.position.x = -3.05 + index * .5 + slide * .35;
        dash.material.emissive.set(0xff8a34);
        dash.material.emissiveIntensity = .15 + .8 * strainAmount;
      });

      const patchWidth = 1.15 + 3.55 * lockedLength;
      patches.forEach((patch, index) => {
        const u = index / (patches.length - 1);
        patch.position.set((u - .5) * patchWidth, Math.sin(index * 1.7) * .07, .84);
        patch.scale.setScalar(.65 + 1.05 * strainAmount);
      });
      stressGlow.scale.set(1.3 + patchWidth, .38 + .68 * strainAmount, 1);
      stressGlow.material.opacity = .06 + .36 * strainAmount;
      stressGlow.material.color.setRGB(1, mix(.72, .25, strainAmount), mix(.42, .12, strainAmount));
      strainLines.forEach((line, row) => {
        const positions = line.geometry.attributes.position;
        for (let i = 0; i < positions.count; i++){
          const x = -1.55 + i * .3875;
          const y = (row - 1) * .25 + (i % 2 ? 1 : -1) * strainAmount * .09;
          positions.setXYZ(i, x, y, .81);
        }
        positions.needsUpdate = true;
        line.material.opacity = .22 + .62 * strainAmount;
      });
      seeds.forEach((seed, index) => {
        const u = fract(seed.phase + ctx.motionTime * (.08 + .18 * rate));
        particles.positions[index * 3] = (seed.lane - .5) * patchWidth;
        particles.positions[index * 3 + 1] = (seed.lift - .5) * (.18 + .5 * strainAmount) + Math.sin(u * TAU) * .04;
        particles.positions[index * 3 + 2] = .86 + u * .12;
      });
      particles.geometry.attributes.position.needsUpdate = true;
      particles.object.material.opacity = .08 + .68 * strainAmount;

      ctx.finish(sceneLayout());
    }

    const labelSpecs = [
      { key: 'blocks', point: () => upper.localToWorld(new THREE.Vector3(-1.9, .18, .76)) },
      { key: 'fault', point: () => fault.localToWorld(new THREE.Vector3(2.25, 0, .86)) },
      { key: 'stress', point: () => stress.localToWorld(new THREE.Vector3(0, .22, .9)) }
    ];
    return kit.api(update, labelSpecs);
  }

  function srBuildSeismicWavesScene(THREE, lesson, sim){
    const kit = srEarthSceneKit(THREE, lesson, sim, { accent: '#67e8f9', rimColor: 0xfbbf24, warmColor: 0xff6a1a });
    const values = initialValues(lesson, sim);

    const earth = new THREE.Group();
    earth.position.set(-.45, .5, 0);
    kit.root.add(earth);
    const layerDefs = [
      { inner: 1.64, outer: 1.69, color: 0x64748b, emissive: 0x0f172a, intensity: .08 },
      { inner: .78, outer: 1.64, color: 0xa84d2a, emissive: 0x4a1408, intensity: .2 },
      { inner: .38, outer: .78, color: 0xf97316, emissive: 0xb91f16, intensity: .5 },
      { inner: 0, outer: .38, color: 0xffe6a3, emissive: 0xffa62e, intensity: .85 }
    ];

    layerDefs.forEach((def, index) => {
      const material = kit.standard(def.color, .7, .08, def.emissive, def.intensity);
      material.side = THREE.DoubleSide;
      const shell = kit.mesh(new THREE.SphereGeometry(def.outer, 40, 24, Math.PI, Math.PI * 1.5), material);
      decorative(shell);
      earth.add(shell);
      [Math.PI, Math.PI / 2].forEach(phi => {
        const radial = new THREE.Vector3(-Math.cos(phi), 0, Math.sin(phi));
        const up = new THREE.Vector3(0, 1, 0);
        const normal = radial.clone().cross(up).normalize();
        const geometry = def.inner > 0
          ? new THREE.RingGeometry(def.inner, def.outer, 48, 1, 0, TAU)
          : new THREE.CircleGeometry(def.outer, 48);
        const cap = kit.mesh(geometry, material);
        cap.quaternion.setFromRotationMatrix(new THREE.Matrix4().makeBasis(radial, up, normal));
        cap.position.copy(normal).multiplyScalar(.003 + index * .001);
        decorative(cap);
        earth.add(cap);
      });
    });

    const focus = kit.part('focus', new THREE.Group());
    earth.add(focus);
    const focusSphere = kit.sphere(.085, 0xfff1f2, undefined, 0xfb7185, 1.2, 16);
    focus.add(focusSphere);
    const focusGlow = kit.glow(0xfb7185, .72, .48);
    focus.add(focusGlow);
    const focusRing = kit.torus(.16, .018, 0xfb7185, undefined, .78, 0xfb7185);
    focus.add(focusRing);

    function waveLines(color, key){
      const group = kit.part(key, new THREE.Group());
      earth.add(group);
      const lines = [];
      for (let i = 0; i < 3; i++){
        const geometry = new THREE.BufferGeometry();
        geometry.setAttribute('position', new THREE.BufferAttribute(new Float32Array(96 * 2 * 3), 3));
        geometry.boundingSphere = new THREE.Sphere(new THREE.Vector3(), 6);
        const material = new THREE.LineBasicMaterial({ color, transparent: true, opacity: .78, depthWrite: false, blending: THREE.AdditiveBlending });
        const line = new THREE.LineSegments(geometry, material);
        line.userData.partKey = key;
        group.add(line);
        lines.push(line);
      }
      return { group, lines };
    }

    const pWaves = waveLines(0x67e8f9, 'p-wave');
    const sWaves = waveLines(0xfbbf24, 's-wave');
    let pRadius = 1;
    let sRadius = .7;

    function fillWave(line, radius, source, shear){
      const positions = line.geometry.attributes.position;
      const sourceRadius = Math.hypot(source.x, source.y);
      const tangentAngle = Math.asin(clamp(.785 / sourceRadius, 0, 1));
      let cursor = 0;
      for (let i = 0; i < 96; i++){
        const a0 = i / 96 * TAU;
        const a1 = (i + 1) / 96 * TAU;
        const x0 = source.x + Math.cos(a0) * radius;
        const y0 = source.y + Math.sin(a0) * radius;
        const x1 = source.x + Math.cos(a1) * radius;
        const y1 = source.y + Math.sin(a1) * radius;
        const mx = (x0 + x1) * .5;
        const my = (y0 + y1) * .5;
        const outside = Math.hypot(mx, my) <= 1.635;
        const vx = mx - source.x;
        const vy = my - source.y;
        const along = vx * -source.x + vy * -source.y;
        const angle = Math.abs(Math.atan2(vx * -source.y - vy * -source.x, along));
        // S waves cannot propagate through the liquid outer core.
        const shadow = shear && along > sourceRadius * sourceRadius && angle < tangentAngle;
        const blocked = shear && (Math.hypot(mx, my) < .785 || shadow);
        if (outside && !blocked){
          positions.setXYZ(cursor++, x0, y0, .045);
          positions.setXYZ(cursor++, x1, y1, .045);
        } else {
          positions.setXYZ(cursor++, source.x, source.y, .045);
          positions.setXYZ(cursor++, source.x, source.y, .045);
        }
      }
      positions.needsUpdate = true;
    }

    const seismogram = kit.part('seismogram', new THREE.Group());
    const panel = kit.box(6.4, .88, .12, 0x071722);
    panel.position.set(0, -1.65, .12);
    panel.material.roughness = .82;
    seismogram.add(panel);
    const panelBorder = kit.line([
      [-3.16, -2.04, .2], [3.16, -2.04, .2], [3.16, -1.26, .2], [-3.16, -1.26, .2], [-3.16, -2.04, .2]
    ], 0x38bdf8, .52, 'seismogram');
    seismogram.add(panelBorder);
    const baseline = kit.line([[-3.02, -1.65, .22], [3.02, -1.65, .22]], 0x64748b, .38);
    decorative(baseline);
    seismogram.add(baseline);
    const tracePoints = Array.from({ length: 129 }, (_, i) => [-3 + i * 6 / 128, -1.65, .24]);
    const trace = kit.line(tracePoints, 0x67e8f9, .92, 'seismogram');
    seismogram.add(trace);
    const pMarker = kit.mesh(new THREE.SphereGeometry(.06, 12, 8), kit.standard(0x67e8f9, .3, .1, 0x67e8f9, .8), 'p-wave');
    const sMarker = kit.mesh(new THREE.SphereGeometry(.06, 12, 8), kit.standard(0xfbbf24, .3, .1, 0xfbbf24, .8), 's-wave');
    pMarker.position.set(-1.5, -1.3, .26);
    sMarker.position.set(.1, -1.3, .26);
    seismogram.add(pMarker, sMarker);
    const scan = kit.mesh(new THREE.SphereGeometry(.035, 10, 6), kit.standard(0xe2e8f0, .4, .05, 0xe2e8f0, .6));
    scan.position.set(-3, -1.65, .27);
    decorative(scan);
    seismogram.add(scan);

    function update(time, state, delta, controls, ctx){
      const current = state.displayParams || state.params || values;
      const magnitude = normalized(lesson, current, 0);
      const distance = normalized(lesson, current, 1);
      const source = new THREE.Vector3(-1.05, .55 - .85 * magnitude, .045);
      focus.position.copy(source);
      focusGlow.material.opacity = .32 + .22 * magnitude + (ctx.reducedMotion ? 0 : Math.sin(ctx.motionTime * 2.2) * .06);
      focusRing.scale.setScalar(1 + (ctx.reducedMotion ? 0 : Math.sin(ctx.motionTime * 1.8) * .12));
      const pSpeed = .11 + .05 * magnitude + .02 * distance;
      const sSpeed = .072 + .038 * magnitude + .014 * distance;
      pWaves.lines.forEach((line, index) => {
        const phase = ctx.reducedMotion ? .28 + index * .25 : fract(ctx.motionTime * pSpeed + index / 3);
        const radius = .14 + phase * 2.75;
        fillWave(line, radius, source, false);
        line.material.opacity = .2 + .68 * (1 - phase);
        if (index === 1) pRadius = radius;
      });
      sWaves.lines.forEach((line, index) => {
        const phase = ctx.reducedMotion ? .34 + index * .23 : fract(ctx.motionTime * sSpeed + index / 3);
        const radius = .12 + phase * 2.12;
        fillWave(line, radius, source, true);
        line.material.opacity = .18 + .66 * (1 - phase);
        if (index === 1) sRadius = radius;
      });

      const pArrival = .18 + .26 * distance;
      const sArrival = .48 + .2 * distance;
      const amplitude = .045 + .17 * magnitude * (1 - .32 * distance);
      const positions = trace.geometry.attributes.position;
      for (let i = 0; i < positions.count; i++){
        const u = i / (positions.count - 1);
        const p = Math.exp(-Math.pow((u - pArrival) / .018, 2)) * Math.sin((u - pArrival) * 190);
        const s = .78 * Math.exp(-Math.pow((u - sArrival) / .026, 2)) * Math.sin((u - sArrival) * 150);
        const ambient = ctx.reducedMotion ? 0 : Math.sin(u * 85 + ctx.motionTime * 2.4) * .006 * Math.sin(u * Math.PI);
        positions.setXYZ(i, -3 + u * 6, -1.65 + amplitude * (p + s) + ambient, .24);
      }
      positions.needsUpdate = true;
      pMarker.position.x = -3 + pArrival * 6;
      sMarker.position.x = -3 + sArrival * 6;
      scan.position.x = -3 + (ctx.reducedMotion ? .62 : fract(ctx.motionTime * .12)) * 6;

      ctx.finish(sceneLayout());
    }

    const labelSpecs = [
      { key: 'focus', point: () => focus.localToWorld(new THREE.Vector3(0, 0, .12)) },
      { key: 'p-wave', point: () => {
        const radius = Math.min(pRadius, 1.5);
        return pWaves.group.localToWorld(new THREE.Vector3(focus.position.x + Math.cos(.78) * radius, focus.position.y + Math.sin(.78) * radius, .08));
      } },
      { key: 's-wave', point: () => {
        const radius = Math.min(sRadius, 1.42);
        return sWaves.group.localToWorld(new THREE.Vector3(focus.position.x + Math.cos(-.78) * radius, focus.position.y + Math.sin(-.78) * radius, .08));
      } },
      { key: 'seismogram', point: () => seismogram.localToWorld(new THREE.Vector3(2.55, -1.65, .3)) }
    ];
    return kit.api(update, labelSpecs);
  }

  Object.assign(window, {
    srBuildMantleConvectionScene,
    srBuildConvergentPlatesScene,
    srBuildDivergentPlatesScene,
    srBuildTransformFaultScene,
    srBuildSeismicWavesScene
  });
})();

(function (global) {
  'use strict';

  const { TAU, clamp01, fract, hash } = window.OmniLab.math;
  const EARTH_LAYOUT = {
    scale: .86,
    position: [-1.55, 0, 0],
    distance: 14.2,
    compactScale: .74,
    compactPosition: [-.35, -.22, 0],
    compactDistance: 13.4,
    narrowScale: .56,
    narrowPosition: [0, -1.38, 0],
    narrowDistance: 13.8,
    hudScale: .64,
    hudPosition: [3.5, .03, -8.4],
    compactHudScale: .55,
    compactHudPosition: [0, 2.42, -8.4],
    narrowHudScale: .84,
    narrowHudPosition: [0, 1.55, -8.4]
  };

  function normalized(values, index, lesson, fallback) {
    const param = lesson.params && lesson.params[index];
    const supplied = Number(values[index]);
    const value = Number.isFinite(supplied) ? supplied : Number(param && param.value);
    if (!param) return fallback;
    const min = Number(param.min);
    const max = Number(param.max);
    if (!Number.isFinite(min) || !Number.isFinite(max) || max === min) return fallback;
    return clamp01((value - min) / (max - min));
  }

  function decorate(object) {
    object.userData.ignorePick = true;
    return object;
  }

  function componentGroup(THREE, kit, key) {
    const group = new THREE.Group();
    kit.part(key, group);
    return group;
  }

  function freeGroup(THREE, kit) {
    const group = new THREE.Group();
    kit.root.add(group);
    return group;
  }

  function quadraticPoint(a, b, c, amount, target) {
    const inverse = 1 - amount;
    target.set(
      inverse * inverse * a.x + 2 * inverse * amount * b.x + amount * amount * c.x,
      inverse * inverse * a.y + 2 * inverse * amount * b.y + amount * amount * c.y,
      inverse * inverse * a.z + 2 * inverse * amount * b.z + amount * amount * c.z
    );
    return target;
  }

  function ribbonGeometry(THREE, segments) {
    const geometry = new THREE.BufferGeometry();
    const positions = new Float32Array((segments + 1) * 6);
    const indices = [];
    for (let index = 0; index < segments; index++) {
      const offset = index * 2;
      indices.push(offset, offset + 1, offset + 2, offset + 1, offset + 3, offset + 2);
    }
    geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    geometry.setIndex(indices);
    geometry.boundingSphere = new THREE.Sphere(new THREE.Vector3(), 8);
    return geometry;
  }

  function writeParticles(system, count, callback) {
    for (let index = 0; index < count; index++) callback(index, system.positions, index * 3);
    system.geometry.attributes.position.needsUpdate = true;
  }

  global.srBuildVolcanoViscosityScene = function (THREE, lesson, sim) {
    const kit = srEarthSceneKit(THREE, lesson, sim, { accent: '#fb923c', rimColor: 0xff6b35, warmColor: 0xff3d00 });
    const world = freeGroup(THREE, kit);
    world.position.x = -.25;

    const coneGroup = componentGroup(THREE, kit, 'cone');
    world.add(coneGroup);
    const coneMaterial = kit.standard(0x403a37, .9, .06);
    coneMaterial.side = THREE.DoubleSide;
    const cone = kit.mesh(new THREE.ConeGeometry(1.72, 2.7, 48, 5, true, .62, TAU - 1.24), coneMaterial);
    cone.position.y = -.08;
    coneGroup.add(decorate(cone));

    const cutMaterial = kit.standard(0x6b493b, .94, .02);
    cutMaterial.side = THREE.DoubleSide;
    [.62, .62 + TAU - 1.24].forEach(angle => {
      const geometry = new THREE.BufferGeometry();
      geometry.setAttribute('position', new THREE.Float32BufferAttribute([
        0, 1.35, 0,
        0, -1.35, 0,
        1.72 * Math.sin(angle), -1.35, 1.72 * Math.cos(angle)
      ], 3));
      geometry.setIndex([0, 1, 2]);
      geometry.computeVertexNormals();
      const face = kit.mesh(geometry, cutMaterial);
      face.position.y = -.08;
      coneGroup.add(decorate(face));
    });

    const crater = kit.torus(.23, .075, 0x242220, undefined, 1, 0x7c2d12);
    crater.rotation.x = Math.PI / 2;
    crater.position.y = 1.26;
    coneGroup.add(decorate(crater));
    const vent = kit.cylinder(.2, .24, .08, 0x1c1917, undefined, 24);
    vent.position.y = 1.25;
    coneGroup.add(decorate(vent));

    [.18, .4, .63, .84].forEach((level, layer) => {
      const y = -1.43 + level * 2.7;
      const radius = 1.72 * (1 - level);
      const points = [];
      for (let index = 0; index <= 32; index++) {
        const angle = .64 + (TAU - 1.28) * index / 32;
        points.push([radius * Math.sin(angle), y, radius * Math.cos(angle)]);
      }
      const seam = kit.line(points, layer % 2 ? 0xa78b74 : 0x7c6a5d, .24);
      coneGroup.add(decorate(seam));
    });

    const chamberGroup = componentGroup(THREE, kit, 'chamber');
    world.add(chamberGroup);
    const chamberShell = kit.sphere(.68, 0xff7a32, undefined, 0xff4d16, .35, 28);
    chamberShell.position.set(0, -1.02, .2);
    chamberShell.material.transparent = true;
    chamberShell.material.opacity = .16;
    chamberShell.material.depthWrite = false;
    chamberGroup.add(decorate(chamberShell));
    const chamber = kit.sphere(.5, 0xffb347, undefined, 0xff3d00, 1.15, 28);
    chamber.position.set(0, -1.02, .22);
    chamberGroup.add(decorate(chamber));
    const conduit = kit.curve([[0, -1.02, .22], [.08, -.45, .17], [-.07, .28, .12], [0, 1.22, .06]], 0xff6a24, .105, .96);
    chamberGroup.add(decorate(conduit));
    const conduitCore = kit.curve([[0, -1.02, .25], [.08, -.45, .2], [-.07, .28, .15], [0, 1.22, .09]], 0xffe08a, .038, .95);
    chamberGroup.add(decorate(conduitCore));
    const chamberGlow = kit.glow(0xff6a24, 2.1, .32);
    chamberGlow.position.set(0, -1.02, .3);
    chamberGroup.add(chamberGlow);

    const bubbles = [];
    for (let index = 0; index < 8; index++) {
      const bubble = kit.sphere(.045 + hash(index, 21) * .035, 0xfff2bd, undefined, 0xffc15a, .8, 12);
      bubble.position.set((hash(index, 22) - .5) * .62, -1.02 + (hash(index, 23) - .5) * .45, .25 + (hash(index, 24) - .5) * .25);
      chamberGroup.add(decorate(bubble));
      bubbles.push(bubble);
    }

    const plumeGroup = componentGroup(THREE, kit, 'plume');
    world.add(plumeGroup);
    const puffs = [];
    for (let index = 0; index < 9; index++) {
      const material = kit.standard(index % 3 ? 0x6b7280 : 0x9ca3af, .96, 0, 0x111827, .08);
      material.transparent = true;
      material.opacity = 0;
      material.depthWrite = false;
      const puff = kit.mesh(new THREE.SphereGeometry(.3, 16, 12), material);
      plumeGroup.add(decorate(puff));
      puffs.push(puff);
    }
    const ash = kit.particles(42, 0xb8c2cc, .065, .62);
    plumeGroup.add(ash.object);
    const gas = kit.particles(12, 0xfbbf24, .052, .62);
    plumeGroup.add(gas.object);

    const lavaGroup = componentGroup(THREE, kit, 'lava');
    world.add(lavaGroup);
    const lavaMaterial = kit.standard(0xff5a1f, .36, .08, 0xff2600, 1.2);
    lavaMaterial.side = THREE.DoubleSide;
    const lavaRibbon = kit.mesh(ribbonGeometry(THREE, 36), lavaMaterial);
    lavaGroup.add(decorate(lavaRibbon));
    const lavaBranches = [
      kit.curve([[0, 1.22, .36], [.42, .55, .52], [.95, -.25, .68], [1.35, -.95, .72]], 0xff6b2c, .07, .92),
      kit.curve([[0, 1.2, .4], [-.35, .55, .56], [-.72, -.15, .7], [-1.05, -.72, .74]], 0xff8a3d, .055, .86)
    ];
    lavaBranches.forEach(branch => lavaGroup.add(decorate(branch)));
    const lavaParticles = kit.particles(18, 0xffd166, .055, .9);
    lavaGroup.add(lavaParticles.object);

    function update(time, state, delta, controls, ctx) {
      const values = state.displayParams || state.params || [];
      const viscosity = normalized(values, 0, lesson, .5);
      const gasContent = normalized(values, 1, lesson, .33);
      const progress = clamp01(Number(state.progress) || 0);
      const eruption = clamp01((progress - .08) / .92);
      const motion = ctx.motionTime;
      const fragmentation = clamp01(gasContent * (.3 + .7 * viscosity));
      const plumeHeight = .16 + .5 * fragmentation;
      const flowSpeed = .08 + .28 * (1 - viscosity);
      const runout = clamp01(.28 + .72 * (1 - viscosity) - .12 * gasContent * viscosity);
      const flowWidth = .07 + .2 * viscosity;

      chamber.scale.setScalar(1 + Math.sin(motion * 1.7) * .025 + gasContent * .08);
      chamber.material.emissiveIntensity = .8 + gasContent * .8 + Math.sin(motion * 2.1) * .08;
      conduit.material.emissiveIntensity = .35 + gasContent * .65;
      conduitCore.material.emissiveIntensity = .55 + (1 - viscosity) * .55;
      chamberGlow.material.opacity = .18 + gasContent * .24 + Math.sin(motion * 1.4) * .025;
      bubbles.forEach((bubble, index) => {
        const pulse = .75 + Math.sin(motion * (1.1 + hash(index, 25)) + index) * .22;
        bubble.scale.setScalar(pulse * (.7 + gasContent * .6));
      });

      plumeGroup.visible = eruption > .01;
      puffs.forEach((puff, index) => {
        const phase = fract(hash(index, 31) + motion * (.055 + fragmentation * .11));
        const spread = (.12 + phase * (.5 + fragmentation * .55)) * (.4 + hash(index, 32));
        puff.position.set(
          Math.sin(index * 2.1 + motion * .18) * spread,
          1.3 + phase * plumeHeight * (.35 + .65 * eruption),
          .08 + Math.cos(index * 1.7) * spread * .55
        );
        const scale = (.25 + phase * .8) * (.45 + eruption * .55) * (.65 + fragmentation * .35);
        puff.scale.set(scale * 1.25, scale, scale);
        puff.material.opacity = (1 - phase) * (.1 + fragmentation * .46) * eruption;
      });
      writeParticles(ash, ash.count, (index, positions, offset) => {
        const phase = fract(hash(index, 33) + motion * (.07 + fragmentation * .15));
        const angle = hash(index, 34) * TAU + motion * .12;
        const spread = phase * (.28 + fragmentation * .8);
        positions[offset] = Math.cos(angle) * spread + Math.sin(motion * .3 + index) * .06;
        positions[offset + 1] = 1.28 + phase * plumeHeight * (.35 + .65 * eruption);
        positions[offset + 2] = Math.sin(angle) * spread * .6 + .12;
      });
      writeParticles(gas, gas.count, (index, positions, offset) => {
        const phase = fract(hash(index, 35) + motion * (.1 + gasContent * .16));
        const angle = index * 2.4 + motion * .24;
        const spread = .08 + phase * (.2 + gasContent * .38);
        positions[offset] = Math.cos(angle) * spread;
        positions[offset + 1] = 1.25 + phase * plumeHeight * (.4 + .6 * eruption);
        positions[offset + 2] = .16 + Math.sin(angle) * spread * .65;
      });
      ash.object.material.opacity = .2 + fragmentation * .55;
      gas.object.material.opacity = .15 + gasContent * .6;

      lavaGroup.visible = eruption > .01;
      const ribbonPositions = lavaRibbon.geometry.attributes.position.array;
      const center = new THREE.Vector3();
      const tangent = new THREE.Vector3();
      const normal = new THREE.Vector3();
      for (let index = 0; index <= 36; index++) {
        const sourceU = index / 36;
        const u = Math.min(sourceU, runout);
        center.set(
          u * 2.15 + Math.sin(u * 5.2) * .1,
          1.22 - u * 2.48 + Math.sin(u * 6.4) * .06,
          .42 + u * .34 + Math.sin(u * 4.1) * .05
        );
        tangent.set(2.15, -2.48, .34).normalize();
        normal.set(-tangent.y, tangent.x, 0).normalize();
        const width = flowWidth * (1 - u * .32) * eruption;
        const offset = index * 6;
        ribbonPositions[offset] = center.x + normal.x * width;
        ribbonPositions[offset + 1] = center.y + normal.y * width;
        ribbonPositions[offset + 2] = center.z;
        ribbonPositions[offset + 3] = center.x - normal.x * width;
        ribbonPositions[offset + 4] = center.y - normal.y * width;
        ribbonPositions[offset + 5] = center.z;
      }
      lavaRibbon.geometry.attributes.position.needsUpdate = true;
      lavaMaterial.emissiveIntensity = .65 + (1 - viscosity) * .75 + Math.sin(motion * 2.4) * .08;
      lavaBranches.forEach(branch => {
        const count = branch.geometry.index ? branch.geometry.index.count : branch.geometry.attributes.position.count;
        branch.geometry.setDrawRange(0, Math.floor(count * runout * eruption / 3) * 3);
        branch.material.emissiveIntensity = .25 + (1 - viscosity) * .5;
      });
      writeParticles(lavaParticles, lavaParticles.count, (index, positions, offset) => {
        const u = fract(hash(index, 36) + motion * flowSpeed * (.3 + eruption * .7)) * runout;
        positions[offset] = u * 2.15 + Math.sin(u * 5.2) * .1;
        positions[offset + 1] = 1.22 - u * 2.48 + Math.sin(u * 6.4) * .06;
        positions[offset + 2] = .46 + u * .34 + Math.sin(u * 4.1) * .05;
      });
      lavaParticles.object.material.opacity = .35 + (1 - viscosity) * .55;

      ctx.finish(EARTH_LAYOUT);
    }

    return kit.api(update, [
      { key: 'cone', object: coneGroup, point: new THREE.Vector3(-1.05, .25, .72) },
      { key: 'chamber', object: chamberGroup, point: new THREE.Vector3(0, -1.02, .48) },
      { key: 'plume', object: plumeGroup, point: () => new THREE.Vector3(0, 1.82, .15) },
      { key: 'lava', object: lavaGroup, point: new THREE.Vector3(1.15, -.68, .74) }
    ]);
  };

  global.srBuildGreenhouseBalanceScene = function (THREE, lesson, sim) {
    const kit = srEarthSceneKit(THREE, lesson, sim, { accent: '#fbbf24', rimColor: 0x38bdf8, warmColor: 0xff8a5b });
    const world = freeGroup(THREE, kit);
    const earthRadius = 2.75;
    const earthCenter = new THREE.Vector3(.35, -2.43, 0);

    const sunGroup = componentGroup(THREE, kit, 'sun');
    world.add(sunGroup);
    sunGroup.position.set(-3.02, 1.02, .18);
    const sun = kit.sphere(.46, 0xffd166, undefined, 0xff9f1c, 1.35, 32);
    sunGroup.add(decorate(sun));
    const sunGlow = kit.glow(0xfbbf24, 2.55, .5);
    sunGroup.add(sunGlow);
    const corona = kit.torus(.61, .018, 0xfde68a, undefined, .55, 0xfbbf24);
    sunGroup.add(decorate(corona));

    const earthGroup = componentGroup(THREE, kit, 'earth');
    world.add(earthGroup);
    earthGroup.position.copy(earthCenter);
    earthGroup.scale.z = .68;
    const earthMaterial = kit.standard(0x0b5d86, .5, .18, 0x062f46, .22);
    const earth = kit.mesh(new THREE.SphereGeometry(earthRadius, 56, 28, 0, TAU, 0, Math.PI * .47), earthMaterial);
    earthGroup.add(decorate(earth));
    const landPatches = [
      [-1.45, .25, .62, .36, -.2],
      [-.55, -.55, .52, .31, .35],
      [.55, .55, .72, .38, -.35],
      [1.45, -.15, .48, .3, .25],
      [.05, 1.0, .42, .24, .1]
    ];
    landPatches.forEach(patch => {
      const x = patch[0];
      const z = patch[1];
      const y = Math.sqrt(Math.max(.1, earthRadius * earthRadius - x * x - z * z)) + .025;
      const normal = new THREE.Vector3(x, y, z).normalize();
      const land = kit.sphere(1, 0x3f9f6b, undefined, 0x0f3d2c, .08, 20);
      land.scale.set(patch[2], .07, patch[3]);
      land.position.copy(normal).multiplyScalar(earthRadius + .02);
      land.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), normal);
      land.rotateY(patch[4]);
      earthGroup.add(decorate(land));
    });

    const incomingGroup = componentGroup(THREE, kit, 'incoming');
    world.add(incomingGroup);
    const incomingMaterials = [];
    const reflectedMaterials = [];
    const reflectedArrows = [];
    const reflectedPaths = [];
    const rayTargets = [
      new THREE.Vector3(-1.7, -.72, .65),
      new THREE.Vector3(-.55, -.18, 1.02),
      new THREE.Vector3(.7, -.38, 1.06),
      new THREE.Vector3(1.85, -.88, .62)
    ];
    const sunPosition = new THREE.Vector3(-3.02, 1.02, .18);
    const incomingPaths = [];
    rayTargets.forEach((target, index) => {
      const middle = sunPosition.clone().lerp(target, .52);
      middle.y += .28 + index * .03;
      const color = index % 2 ? 0xfacc15 : 0xfde68a;
      const ray = kit.curve([sunPosition, middle, target], color, .022, .82);
      incomingGroup.add(decorate(ray));
      incomingMaterials.push(ray.material);
      const arrow = kit.arrow(middle, target, color, .18, .11);
      incomingGroup.add(decorate(arrow));
      incomingPaths.push({ a: sunPosition, b: middle, c: target });
      const reflectedEnd = new THREE.Vector3(target.x + .42 + index * .08, 1.75 + index * .08, target.z - .1);
      const reflectedMid = target.clone().lerp(reflectedEnd, .5);
      reflectedMid.x += .18;
      const reflected = kit.curve([target, reflectedMid, reflectedEnd], 0xfef3c7, .017, .4);
      incomingGroup.add(decorate(reflected));
      reflectedMaterials.push(reflected.material);
      reflectedPaths.push({ a: target, b: reflectedMid, c: reflectedEnd });
      const reflectedArrow = kit.arrow(reflectedMid, reflectedEnd, 0xfef3c7, .16, .1);
      incomingGroup.add(decorate(reflectedArrow));
      reflectedArrows.push(reflectedArrow);
    });
    [
      [new THREE.Vector3(-2.35, -.5, .72), new THREE.Vector3(-1.35, .15, .92)],
      [new THREE.Vector3(-1.95, -.92, .55), new THREE.Vector3(-.9, -.18, 1.02)]
    ].forEach(points => {
      const middle = points[0].clone().lerp(points[1], .5);
      middle.y += .12;
      const uv = kit.curve([points[0], middle, points[1]], 0xa78bfa, .026, .78);
      incomingGroup.add(decorate(uv));
      incomingMaterials.push(uv.material);
      const arrow = kit.arrow(middle, points[1], 0xc4b5fd, .17, .1);
      incomingGroup.add(decorate(arrow));
    });

    const ghgGroup = componentGroup(THREE, kit, 'ghg');
    world.add(ghgGroup);
    const atmosphereMaterial = kit.standard(0x67e8f9, .28, .05, 0x0e7490, .2);
    atmosphereMaterial.transparent = true;
    atmosphereMaterial.opacity = .12;
    atmosphereMaterial.depthWrite = false;
    atmosphereMaterial.side = THREE.DoubleSide;
    const atmosphere = kit.mesh(new THREE.SphereGeometry(3.2, 48, 24, 0, TAU, 0, Math.PI * .48), atmosphereMaterial);
    atmosphere.position.set(earthCenter.x, -2.15, 0);
    atmosphere.scale.z = .58;
    ghgGroup.add(decorate(atmosphere));
    const atmosphereRim = kit.torus(3.18, .025, 0x67e8f9, undefined, .35, 0x22d3ee);
    atmosphereRim.rotation.x = Math.PI / 2;
    atmosphereRim.scale.y = .58;
    atmosphereRim.position.set(earthCenter.x, -2.34, 0);
    ghgGroup.add(decorate(atmosphereRim));

    const escapeMaterials = [];
    const absorbedMaterials = [];
    const reemittedMaterials = [];
    const escapePaths = [];
    const trappedPaths = [];
    const infraredOrigins = [
      new THREE.Vector3(-1.25, -.05, .95),
      new THREE.Vector3(.05, .22, 1.18),
      new THREE.Vector3(1.25, -.12, .95)
    ];
    infraredOrigins.forEach((origin, index) => {
      const gasPoint = new THREE.Vector3(origin.x + (index - 1) * .22, .62 + index * .12, 1.02);
      const escapeEnd = new THREE.Vector3(origin.x + .45, 2.05, .72);
      const escapeMid = origin.clone().lerp(escapeEnd, .5);
      escapeMid.x -= .18;
      const escape = kit.curve([origin, escapeMid, escapeEnd], 0xfb7185, .019, .55);
      ghgGroup.add(decorate(escape));
      escapeMaterials.push(escape.material);
      escapePaths.push({ a: origin, b: escapeMid, c: escapeEnd });
      const absorbedMid = origin.clone().lerp(gasPoint, .5);
      absorbedMid.y += .12;
      const absorbed = kit.curve([origin, absorbedMid, gasPoint], 0xf472b6, .022, .6);
      ghgGroup.add(decorate(absorbed));
      absorbedMaterials.push(absorbed.material);
      const returnMid = gasPoint.clone().lerp(origin, .5);
      returnMid.x += .28;
      const reemitted = kit.curve([gasPoint, returnMid, origin], 0xfda4af, .019, .5);
      ghgGroup.add(decorate(reemitted));
      reemittedMaterials.push(reemitted.material);
      trappedPaths.push({ a: origin, b: absorbedMid, c: gasPoint, d: returnMid });
      const sinkArrow = kit.arrow(absorbedMid, gasPoint, 0xf472b6, .15, .09);
      ghgGroup.add(decorate(sinkArrow));
      const returnArrow = kit.arrow(returnMid, origin, 0xfda4af, .15, .09);
      ghgGroup.add(decorate(returnArrow));
    });

    const molecules = [];
    for (let index = 0; index < 14; index++) {
      const molecule = new THREE.Group();
      const core = kit.sphere(.075, index % 2 ? 0xc084fc : 0xf472b6, undefined, 0x7e22ce, .7, 12);
      molecule.add(decorate(core));
      const left = kit.sphere(.036, 0x67e8f9, undefined, 0x0891b2, .4, 10);
      left.position.x = -.085;
      molecule.add(decorate(left));
      const right = kit.sphere(.036, 0x67e8f9, undefined, 0x0891b2, .4, 10);
      right.position.x = .085;
      molecule.add(decorate(right));
      molecule.userData.base = new THREE.Vector3(-1.45 + hash(index, 41) * 3.5, .15 + hash(index, 42) * 1.05, .82 + hash(index, 43) * .35);
      molecule.position.copy(molecule.userData.base);
      ghgGroup.add(molecule);
      molecules.push(molecule);
    }

    const incomingParticles = kit.particles(20, 0xfde68a, .052, .85);
    incomingGroup.add(incomingParticles.object);
    const reflectedParticles = kit.particles(8, 0xfff7d6, .045, .6);
    incomingGroup.add(reflectedParticles.object);
    const outgoingParticles = kit.particles(28, 0xfb7185, .052, .82);
    ghgGroup.add(outgoingParticles.object);

    function update(time, state, delta, controls, ctx) {
      const values = state.displayParams || state.params || [];
      const carbonDioxide = normalized(values, 0, lesson, .22);
      const albedo = normalized(values, 1, lesson, .25);
      const progress = clamp01(Number(state.progress) || 0);
      const reveal = .2 + .8 * progress;
      const motion = ctx.motionTime;

      sun.scale.setScalar(1 + Math.sin(motion * 1.25) * .025);
      sun.material.emissiveIntensity = 1.2 + Math.sin(motion * 1.6) * .08;
      sunGlow.material.opacity = .4 + Math.sin(motion * .9) * .035;
      corona.rotation.z = motion * .08;
      atmosphereMaterial.opacity = .07 + carbonDioxide * .16;
      atmosphereRim.material.opacity = .18 + carbonDioxide * .28;
      earthMaterial.emissiveIntensity = .12 + (1 - albedo) * .24;

      incomingMaterials.forEach(material => {
        material.opacity = (.45 + (1 - albedo) * .45) * reveal;
      });
      reflectedMaterials.forEach(material => {
        material.opacity = (.06 + albedo * .82) * reveal;
      });
      reflectedArrows.forEach(arrow => {
        arrow.line.material.opacity = (.06 + albedo * .82) * reveal;
        arrow.cone.material.opacity = (.08 + albedo * .86) * reveal;
      });
      escapeMaterials.forEach(material => {
        material.opacity = (.16 + (1 - carbonDioxide) * .68) * reveal;
      });
      absorbedMaterials.forEach(material => {
        material.opacity = (.12 + carbonDioxide * .78) * reveal;
      });
      reemittedMaterials.forEach(material => {
        material.opacity = (.08 + carbonDioxide * .72) * reveal;
      });

      const moleculeCount = 4 + Math.round(carbonDioxide * 10);
      molecules.forEach((molecule, index) => {
        molecule.visible = index < moleculeCount;
        const base = molecule.userData.base;
        molecule.position.set(
          base.x + Math.sin(motion * .35 + index * 1.7) * .07,
          base.y + Math.sin(motion * .48 + index) * .06,
          base.z + Math.cos(motion * .3 + index) * .035
        );
        molecule.rotation.z = motion * .12 + index;
      });

      const point = new THREE.Vector3();
      writeParticles(incomingParticles, incomingParticles.count, (index, positions, offset) => {
        const path = incomingPaths[index % incomingPaths.length];
        const u = fract(hash(index, 44) + motion * (.09 + hash(index, 45) * .045));
        quadraticPoint(path.a, path.b, path.c, u, point);
        positions[offset] = point.x;
        positions[offset + 1] = point.y;
        positions[offset + 2] = point.z;
      });
      writeParticles(reflectedParticles, reflectedParticles.count, (index, positions, offset) => {
        const path = reflectedPaths[index % reflectedPaths.length];
        const u = fract(hash(index, 46) + motion * .1);
        quadraticPoint(path.a, path.b, path.c, u, point);
        positions[offset] = point.x;
        positions[offset + 1] = point.y;
        positions[offset + 2] = point.z;
      });
      reflectedParticles.object.material.opacity = (.08 + albedo * .75) * reveal;
      writeParticles(outgoingParticles, outgoingParticles.count, (index, positions, offset) => {
        const route = index % 6;
        const pathIndex = route % 3;
        const u = fract(hash(index, 47) + motion * (.065 + hash(index, 48) * .04));
        if (route < 3) {
          const path = escapePaths[pathIndex];
          quadraticPoint(path.a, path.b, path.c, u, point);
        } else {
          const path = trappedPaths[pathIndex];
          if (u < .5) quadraticPoint(path.a, path.b, path.c, u * 2, point);
          else quadraticPoint(path.c, path.d, path.a, (u - .5) * 2, point);
        }
        positions[offset] = point.x;
        positions[offset + 1] = point.y;
        positions[offset + 2] = point.z;
      });
      incomingParticles.object.material.opacity = (.35 + (1 - albedo) * .55) * reveal;
      outgoingParticles.object.material.opacity = (.35 + carbonDioxide * .5) * reveal;
      incomingParticles.object.visible = progress > .02;
      reflectedParticles.object.visible = progress > .02 && albedo > .01;
      outgoingParticles.object.visible = progress > .02;

      ctx.finish(EARTH_LAYOUT);
    }

    return kit.api(update, [
      { key: 'sun', object: sunGroup, point: new THREE.Vector3(0, 0, .48) },
      { key: 'incoming', object: incomingGroup, point: new THREE.Vector3(-.85, .18, .88) },
      { key: 'earth', object: earthGroup, point: new THREE.Vector3(.1, 2.35, .7) },
      { key: 'ghg', object: ghgGroup, point: new THREE.Vector3(.85, .68, 1.02) }
    ]);
  };

  global.srBuildCarbonCycleScene = function (THREE, lesson, sim) {
    const kit = srEarthSceneKit(THREE, lesson, sim, { accent: '#34d399', rimColor: 0x22d3ee, warmColor: 0xf59e0b });
    const world = freeGroup(THREE, kit);

    const atmosphereGroup = componentGroup(THREE, kit, 'atmosphere');
    world.add(atmosphereGroup);
    const atmosphereMaterial = kit.standard(0x38bdf8, .35, .02, 0x0e7490, .15);
    atmosphereMaterial.transparent = true;
    atmosphereMaterial.opacity = .075;
    atmosphereMaterial.depthWrite = false;
    atmosphereMaterial.side = THREE.DoubleSide;
    const atmosphereDome = kit.mesh(new THREE.SphereGeometry(3.65, 48, 24, 0, TAU, 0, Math.PI * .37), atmosphereMaterial);
    atmosphereDome.position.set(0, -2.58, -.15);
    atmosphereDome.scale.z = .48;
    atmosphereGroup.add(decorate(atmosphereDome));
    const airReservoir = kit.sphere(.2, 0x67e8f9, undefined, 0x0891b2, .8, 20);
    airReservoir.position.set(0, 1.02, .38);
    atmosphereGroup.add(decorate(airReservoir));
    const airRing = kit.torus(.34, .018, 0x67e8f9, undefined, .55, 0x22d3ee);
    airRing.position.copy(airReservoir.position);
    atmosphereGroup.add(decorate(airRing));
    [
      [-2.25, 1.35, .36, .5],
      [1.95, 1.18, .26, .38],
      [.55, 1.52, .18, .28]
    ].forEach(cloud => {
      const puff = kit.sphere(cloud[3], 0xdbeafe, undefined, 0x1e3a5f, .05, 16);
      puff.scale.set(cloud[2] * 2.2, cloud[3] * .55, cloud[3] * .6);
      puff.position.set(cloud[0], cloud[1], -.05);
      puff.material.transparent = true;
      puff.material.opacity = .16;
      puff.material.depthWrite = false;
      atmosphereGroup.add(decorate(puff));
    });

    const biosphereGroup = componentGroup(THREE, kit, 'biosphere');
    world.add(biosphereGroup);
    const land = kit.box(3.8, .76, 1.5, 0x6b4f35, undefined, .94, .02);
    land.position.set(-1.4, -1.24, 0);
    biosphereGroup.add(decorate(land));
    const turf = kit.box(3.82, .12, 1.52, 0x3f7f4d, undefined, .9, .01);
    turf.position.set(-1.4, -.82, 0);
    biosphereGroup.add(decorate(turf));
    const trees = [];
    const treePositions = [
      [-2.85, -.28], [-2.25, .28], [-1.55, -.18], [-.9, .32], [-.25, -.22]
    ];
    treePositions.forEach((position, index) => {
      const tree = new THREE.Group();
      tree.position.set(position[0], -.78, position[1]);
      const trunk = kit.cylinder(.045, .06, .42, 0x785439, undefined, 10);
      trunk.position.y = .21;
      tree.add(decorate(trunk));
      const foliage = kit.mesh(new THREE.ConeGeometry(.24 + hash(index, 51) * .06, .58, 12), kit.standard(index % 2 ? 0x2f9e63 : 0x48b978, .82, .02, 0x0b3d2b, .08));
      foliage.position.y = .58;
      tree.add(decorate(foliage));
      const root = kit.line([[0, .02, 0], [.08, -.28, .04], [-.06, -.62, -.02]], 0x9a7350, .5);
      tree.add(decorate(root));
      biosphereGroup.add(tree);
      trees.push({ tree, foliage, phase: index * 1.3 });
    });

    const oceanGroup = componentGroup(THREE, kit, 'ocean');
    world.add(oceanGroup);
    const waterMaterial = kit.standard(0x087ca5, .28, .18, 0x064e63, .22);
    waterMaterial.transparent = true;
    waterMaterial.opacity = .72;
    waterMaterial.depthWrite = false;
    const water = kit.box(2.8, 1.08, 1.5, 0x087ca5, undefined, .3, .16);
    water.material = waterMaterial;
    water.position.set(1.9, -1.34, 0);
    oceanGroup.add(decorate(water));
    const oceanFloor = kit.box(2.82, .12, 1.52, 0x8a8064, undefined, .95, .02);
    oceanFloor.position.set(1.9, -1.91, 0);
    oceanGroup.add(decorate(oceanFloor));
    const surfaceMaterial = kit.standard(0x38bdf8, .22, .28, 0x0e7490, .25);
    surfaceMaterial.transparent = true;
    surfaceMaterial.opacity = .62;
    surfaceMaterial.side = THREE.DoubleSide;
    const surface = kit.mesh(new THREE.PlaneGeometry(2.78, 1.48), surfaceMaterial);
    surface.rotation.x = -Math.PI / 2;
    surface.position.set(1.9, -.785, 0);
    oceanGroup.add(decorate(surface));
    const waves = [];
    for (let index = 0; index < 3; index++) {
      const points = [];
      for (let step = 0; step <= 18; step++) {
        const x = .52 + step / 18 * 2.76;
        points.push([x, -.765 + Math.sin(step * .7 + index) * .025, -.42 + index * .42]);
      }
      const wave = kit.line(points, 0xa5f3fc, .42);
      oceanGroup.add(decorate(wave));
      waves.push(wave);
    }

    const fossilGroup = componentGroup(THREE, kit, 'fossil');
    world.add(fossilGroup);
    const bedrock = kit.box(6.62, .55, 1.62, 0x352b29, undefined, .98, .02);
    bedrock.position.set(0, -1.94, 0);
    fossilGroup.add(decorate(bedrock));
    const coalSeam = kit.box(2.1, .13, 1.18, 0x111827, undefined, .72, .22);
    coalSeam.position.set(-.45, -1.83, .05);
    fossilGroup.add(decorate(coalSeam));
    for (let index = 0; index < 7; index++) {
      const nodule = kit.sphere(.1 + hash(index, 52) * .08, 0x1f2937, undefined, 0x000000, 0, 12);
      nodule.scale.y = .55;
      nodule.position.set(-2.6 + hash(index, 53) * 5.2, -1.78 + hash(index, 54) * .12, .35 + hash(index, 55) * .35);
      fossilGroup.add(decorate(nodule));
    }
    const factory = new THREE.Group();
    factory.position.set(-2.55, -.79, .34);
    const building = kit.box(.58, .44, .46, 0x64748b, undefined, .7, .22);
    building.position.y = .22;
    factory.add(decorate(building));
    const roof = kit.mesh(new THREE.ConeGeometry(.48, .22, 4), kit.standard(0x475569, .65, .25));
    roof.rotation.y = Math.PI / 4;
    roof.position.y = .55;
    roof.scale.z = .78;
    factory.add(decorate(roof));
    const chimney = kit.cylinder(.075, .1, .82, 0x78716c, undefined, 14);
    chimney.position.set(.16, .72, -.04);
    factory.add(decorate(chimney));
    const furnace = kit.box(.17, .16, .02, 0xff8a3d, undefined, .4, .1);
    furnace.position.set(-.08, .2, .24);
    furnace.material.emissive.set(0xff5a1f);
    furnace.material.emissiveIntensity = .8;
    factory.add(decorate(furnace));
    fossilGroup.add(factory);

    const atmospherePoint = new THREE.Vector3(0, 1.02, .42);
    const biospherePoint = new THREE.Vector3(-1.45, -.24, .52);
    const oceanPoint = new THREE.Vector3(1.85, -1.08, .62);
    const fossilPoint = new THREE.Vector3(-.45, -1.78, .62);
    const stackPoint = new THREE.Vector3(-2.39, .36, .3);
    const landRoutes = [
      { a: atmospherePoint, b: new THREE.Vector3(-.82, .48, .62), c: biospherePoint },
      { a: biospherePoint, b: new THREE.Vector3(-.72, .36, .64), c: atmospherePoint },
      { a: biospherePoint, b: new THREE.Vector3(-1.0, -.92, .64), c: fossilPoint },
      { a: fossilPoint, b: new THREE.Vector3(-1.12, -1.02, .66), c: biospherePoint }
    ];
    const oceanRoutes = [
      { a: atmospherePoint, b: new THREE.Vector3(1.18, .34, .68), c: oceanPoint },
      { a: oceanPoint, b: new THREE.Vector3(1.12, .12, .7), c: atmospherePoint },
      { a: oceanPoint, b: new THREE.Vector3(1.12, -1.55, .68), c: fossilPoint }
    ];
    const emissionRoute = { a: stackPoint, b: new THREE.Vector3(-1.45, 1.18, .58), c: atmospherePoint };
    landRoutes.forEach(route => {
      const path = kit.curve([route.a, route.b, route.c], 0x34d399, .012, .22);
      world.add(decorate(path));
    });
    oceanRoutes.forEach(route => {
      const path = kit.curve([route.a, route.b, route.c], 0x38bdf8, .012, .22);
      world.add(decorate(path));
    });
    const emissionPath = kit.curve([emissionRoute.a, emissionRoute.b, emissionRoute.c], 0xfb923c, .016, .32);
    world.add(decorate(emissionPath));

    const landParticles = kit.particles(30, 0x6ee7b7, .062, .85);
    world.add(landParticles.object);
    const oceanParticles = kit.particles(14, 0x67e8f9, .06, .82);
    world.add(oceanParticles.object);
    const emissionParticles = kit.particles(24, 0xfb923c, .068, .9);
    world.add(emissionParticles.object);

    function update(time, state, delta, controls, ctx) {
      const values = state.displayParams || state.params || [];
      const emissions = normalized(values, 0, lesson, .47);
      const landUptake = normalized(values, 1, lesson, .5);
      const progress = clamp01(Number(state.progress) || 0);
      const motion = ctx.motionTime;
      const reveal = .18 + .82 * progress;
      const point = new THREE.Vector3();

      world.scale.y = .92 + progress * .08;
      atmosphereMaterial.opacity = .05 + emissions * .065 + Math.sin(motion * .45) * .006;
      airReservoir.scale.setScalar(1 + emissions * .35 + Math.sin(motion * 1.2) * .035);
      airRing.rotation.z = motion * .16;
      airRing.material.opacity = .3 + emissions * .35;
      trees.forEach(item => {
        item.tree.rotation.z = Math.sin(motion * 1.05 + item.phase) * .025;
        item.foliage.rotation.y = Math.sin(motion * .7 + item.phase) * .08;
      });
      surfaceMaterial.opacity = .5 + Math.sin(motion * .8) * .06;
      waves.forEach((wave, index) => {
        wave.position.z = Math.sin(motion * .65 + index) * .035;
      });
      furnace.material.emissiveIntensity = .45 + emissions * 1.1 + Math.sin(motion * 2.2) * .08;

      const landCount = 16 + Math.round(landUptake * 14);
      landParticles.geometry.setDrawRange(0, landCount);
      writeParticles(landParticles, landCount, (index, positions, offset) => {
        const route = landRoutes[index % landRoutes.length];
        const speed = (.055 + landUptake * .07) * (.8 + hash(index, 56) * .4);
        const u = fract(hash(index, 57) + motion * speed);
        quadraticPoint(route.a, route.b, route.c, u, point);
        positions[offset] = point.x;
        positions[offset + 1] = point.y;
        positions[offset + 2] = point.z;
      });
      writeParticles(oceanParticles, oceanParticles.count, (index, positions, offset) => {
        const route = oceanRoutes[index % oceanRoutes.length];
        const speed = .04 + emissions * .045 + hash(index, 58) * .018;
        const u = fract(hash(index, 59) + motion * speed);
        quadraticPoint(route.a, route.b, route.c, u, point);
        positions[offset] = point.x;
        positions[offset + 1] = point.y;
        positions[offset + 2] = point.z;
      });
      const emissionCount = 4 + Math.round(emissions * 20);
      emissionParticles.geometry.setDrawRange(0, emissionCount);
      writeParticles(emissionParticles, emissionCount, (index, positions, offset) => {
        const u = fract(hash(index, 60) + motion * (.07 + emissions * .19));
        quadraticPoint(emissionRoute.a, emissionRoute.b, emissionRoute.c, u, point);
        positions[offset] = point.x + Math.sin(u * 8 + index) * .045 * u;
        positions[offset + 1] = point.y;
        positions[offset + 2] = point.z + Math.cos(u * 7 + index) * .04 * u;
      });
      landParticles.object.material.opacity = (.42 + landUptake * .48) * reveal;
      oceanParticles.object.material.opacity = (.38 + emissions * .42) * reveal;
      emissionParticles.object.material.opacity = (.35 + emissions * .6) * reveal;
      emissionPath.material.opacity = (.08 + emissions * .42) * reveal;
      landParticles.object.visible = progress > .02;
      oceanParticles.object.visible = progress > .02;
      emissionParticles.object.visible = progress > .02;

      ctx.finish(EARTH_LAYOUT);
    }

    return kit.api(update, [
      { key: 'atmosphere', object: atmosphereGroup, point: new THREE.Vector3(0, 1.02, .5) },
      { key: 'biosphere', object: biosphereGroup, point: new THREE.Vector3(-1.55, -.2, .55) },
      { key: 'ocean', object: oceanGroup, point: new THREE.Vector3(1.9, -1.05, .72) },
      { key: 'fossil', object: fossilGroup, point: new THREE.Vector3(-.45, -1.82, .72) }
    ]);
  };

  global.srBuildSurfaceCurrentsScene = function (THREE, lesson, sim) {
    const kit = srEarthSceneKit(THREE, lesson, sim, { accent: '#38bdf8', rimColor: 0x2563eb, warmColor: 0xfde68a });
    const globe = freeGroup(THREE, kit);
    const radius = 2.12;
    const oceanMaterial = kit.standard(0x075985, .34, .24, 0x082f49, .28);
    oceanMaterial.transparent = true;
    oceanMaterial.opacity = .94;
    const ocean = kit.mesh(new THREE.SphereGeometry(radius, 56, 36), oceanMaterial);
    ocean.position.y = -.05;
    globe.add(decorate(ocean));
    const globeGlow = kit.glow(0x0ea5e9, 5.8, .23);
    globeGlow.position.z = -.6;
    globe.add(globeGlow);
    const wireMaterial = new THREE.MeshBasicMaterial({ color: 0x67e8f9, wireframe: true, transparent: true, opacity: .075, depthWrite: false });
    const wire = kit.mesh(new THREE.SphereGeometry(radius + .015, 28, 18), wireMaterial);
    wire.position.y = -.05;
    globe.add(decorate(wire));

    const continents = [
      [-1.42, .82, .38, .28, -.4],
      [-1.5, -.55, .3, .48, .2],
      [-.72, 1.35, .44, .2, .1],
      [1.42, .92, .36, .3, .5],
      [1.5, -.72, .42, .26, -.2],
      [.65, -1.5, .36, .18, .3],
      [-.35, -1.62, .28, .16, -.2]
    ];
    continents.forEach((patch, index) => {
      const x = patch[0];
      const y = patch[1] - .05;
      const z = Math.sqrt(Math.max(.05, radius * radius - x * x - y * y));
      const normal = new THREE.Vector3(x, y, z).normalize();
      const land = kit.sphere(1, index % 2 ? 0x4d8f5a : 0x3f7f4d, undefined, 0x123524, .06, 18);
      land.scale.set(patch[2], .055, patch[3]);
      land.position.copy(normal).multiplyScalar(radius + .015);
      land.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), normal);
      land.rotateY(patch[4]);
      globe.add(decorate(land));
    });

    const gyreDefs = [
      { key: 'northwest', x: -.86, y: .65, sign: -1, color: 0x38bdf8 },
      { key: 'northeast', x: .86, y: .65, sign: -1, color: 0x67e8f9 },
      { key: 'southwest', x: -.86, y: -.65, sign: 1, color: 0x2dd4bf },
      { key: 'southeast', x: .86, y: -.65, sign: 1, color: 0x22d3ee }
    ];
    const gyres = gyreDefs.map(definition => {
      const group = componentGroup(THREE, kit, definition.key);
      const y = definition.y - .05;
      const z = Math.sqrt(Math.max(.05, radius * radius - definition.x * definition.x - y * y));
      const normal = new THREE.Vector3(definition.x, y, z).normalize();
      group.position.copy(normal).multiplyScalar(radius + .045);
      group.quaternion.setFromUnitVectors(new THREE.Vector3(0, 0, 1), normal);
      globe.add(group);
      const points = [];
      for (let index = 0; index < 48; index++) {
        const angle = index / 48 * TAU;
        points.push(new THREE.Vector3(Math.cos(angle) * .64, Math.sin(angle) * .44, 0));
      }
      const loop = kit.curve(points, definition.color, .027, .8, undefined, true);
      group.add(decorate(loop));
      [0, Math.PI / 2, Math.PI, Math.PI * 1.5].forEach(angle => {
        const start = new THREE.Vector3(Math.cos(angle) * .64, Math.sin(angle) * .44, .015);
        const tangent = new THREE.Vector3(Math.sin(angle) * .64 * definition.sign, -Math.cos(angle) * .44 * definition.sign, 0).normalize();
        const arrow = kit.arrow(start, start.clone().addScaledVector(tangent, .19), definition.color, .1, .065);
        group.add(decorate(arrow));
      });
      const tracers = kit.particles(16, definition.color, .057, .88);
      group.add(tracers.object);
      return { definition, group, loop, tracers };
    });

    const windArrows = [];
    [
      [-1.35, 1.37, 1.25, .55, 1],
      [.15, 1.48, 1.55, .5, 1],
      [1.35, 1.25, .35, .52, -1],
      [-1.35, -1.25, 1.2, .52, -1],
      [.1, -1.42, 1.5, .55, -1],
      [1.35, -1.18, .4, .5, 1]
    ].forEach(item => {
      const localY = item[1] - .05;
      const surfaceZ = Math.sqrt(Math.max(.05, radius * radius - item[0] * item[0] - localY * localY)) + .12;
      const start = new THREE.Vector3(item[0], item[1], surfaceZ);
      const end = start.clone().add(new THREE.Vector3((item[4] > 0 ? -1 : 1) * item[3], 0, 0));
      const arrow = kit.arrow(start, end, 0xfde68a, .14, .085);
      globe.add(decorate(arrow));
      windArrows.push(arrow);
    });
    const windParticles = kit.particles(12, 0xfef3c7, .038, .5);
    globe.add(windParticles.object);

    function update(time, state, delta, controls, ctx) {
      const values = state.displayParams || state.params || [];
      const windStress = normalized(values, 0, lesson, .21);
      const latitude = normalized(values, 1, lesson, .35);
      const progress = clamp01(Number(state.progress) || 0);
      const motion = ctx.motionTime;
      const speed = .05 + windStress * .19 + latitude * .025;
      const deflection = .05 + latitude * .3;
      const reveal = .25 + .75 * progress;

      globe.rotation.y = Math.sin(motion * .11) * .075;
      globe.rotation.x = -.04 + Math.sin(motion * .08) * .018;
      globe.scale.setScalar(.92 + progress * .08);
      oceanMaterial.emissiveIntensity = .16 + windStress * .22;
      wireMaterial.opacity = .045 + windStress * .045;
      windArrows.forEach((arrow, index) => {
        arrow.line.material.opacity = (.2 + windStress * .6) * reveal;
        arrow.cone.material.opacity = (.25 + windStress * .65) * reveal;
        arrow.setLength(.42 + windStress * .38, .12 + windStress * .04, .075);
        arrow.position.y = Math.sin(motion * .35 + index) * .015;
      });

      gyres.forEach((gyre, gyreIndex) => {
        const selected = state.selectedComponent === gyre.definition.key;
        const pulse = 1 + Math.sin(motion * .8 + gyreIndex) * .012;
        gyre.group.scale.setScalar((.88 + progress * .12) * pulse);
        gyre.loop.material.emissiveIntensity = selected ? 1.25 : .28 + windStress * .42;
        gyre.loop.material.opacity = selected ? .98 : .48 + windStress * .38;
        gyre.tracers.object.material.opacity = selected ? 1 : .58 + windStress * .32;
        writeParticles(gyre.tracers, gyre.tracers.count, (index, positions, offset) => {
          const angle = hash(index, 61 + gyreIndex) * TAU + gyre.definition.sign * motion * speed * (.82 + hash(index, 66) * .36);
          const radial = 1 + deflection * .22 * Math.sin(angle * 2 + latitude * 1.8);
          positions[offset] = Math.cos(angle) * .64 * radial + deflection * .07 * Math.sin(angle + latitude);
          positions[offset + 1] = Math.sin(angle) * .44 * radial;
          positions[offset + 2] = .04 + deflection * .05 * Math.cos(angle * 2);
        });
      });

      writeParticles(windParticles, windParticles.count, (index, positions, offset) => {
        const lane = index % 3;
        const u = fract(hash(index, 67) + motion * (.055 + windStress * .16) * (lane % 2 ? -1 : 1));
        const x = -1.65 + u * 3.3;
        const y = 1.28 - lane * 1.28 + Math.sin(index) * .08;
        const z = Math.sqrt(Math.max(.05, radius * radius - x * x - (y + .05) * (y + .05))) + .09;
        positions[offset] = x;
        positions[offset + 1] = y;
        positions[offset + 2] = z;
      });
      windParticles.object.material.opacity = (.16 + windStress * .5) * reveal;
      windParticles.object.visible = progress > .02;

      ctx.finish(EARTH_LAYOUT);
    }

    return kit.api(update, gyreDefs.map(definition => ({
      key: definition.key,
      object: gyres.find(gyre => gyre.definition.key === definition.key).group,
      point: new THREE.Vector3(0, 0, .08)
    })));
  };

  global.srBuildThermohalineCirculationScene = function (THREE, lesson, sim) {
    const kit = srEarthSceneKit(THREE, lesson, sim, { accent: '#67e8f9', rimColor: 0x2563eb, warmColor: 0xfb923c });
    const world = freeGroup(THREE, kit);

    const leftWall = kit.box(.14, 3.45, 1.65, 0x1e293b, undefined, .68, .32);
    leftWall.position.set(-3.35, -.25, 0);
    world.add(decorate(leftWall));
    const rightWall = leftWall.clone();
    rightWall.position.x = 3.35;
    world.add(decorate(rightWall));
    const floor = kit.box(6.84, .14, 1.65, 0x1e293b, undefined, .68, .32);
    floor.position.set(0, -1.98, 0);
    world.add(decorate(floor));
    const rim = kit.box(6.84, .1, .12, 0x64748b, undefined, .42, .45);
    rim.position.set(0, 1.48, .78);
    world.add(decorate(rim));

    const basinMaterial = kit.standard(0x0c4a6e, .36, .18, 0x082f49, .2);
    basinMaterial.transparent = true;
    basinMaterial.opacity = .34;
    basinMaterial.depthWrite = false;
    const basin = kit.box(6.55, 3.25, 1.5, 0x0c4a6e, undefined, .36, .18);
    basin.material = basinMaterial;
    basin.position.set(0, -.25, 0);
    world.add(decorate(basin));

    const warmLayerMaterial = kit.standard(0xf97316, .4, .08, 0xc2410c, .18);
    warmLayerMaterial.transparent = true;
    warmLayerMaterial.opacity = .13;
    warmLayerMaterial.depthWrite = false;
    const warmLayer = kit.box(6.48, .82, 1.42, 0xf97316, undefined, .4, .08);
    warmLayer.material = warmLayerMaterial;
    warmLayer.position.set(0, 1.02, 0);
    world.add(decorate(warmLayer));
    const coldLayerMaterial = kit.standard(0x1d4ed8, .38, .16, 0x1e3a8a, .24);
    coldLayerMaterial.transparent = true;
    coldLayerMaterial.opacity = .2;
    coldLayerMaterial.depthWrite = false;
    const coldLayer = kit.box(6.48, 1.82, 1.42, 0x1d4ed8, undefined, .38, .16);
    coldLayer.material = coldLayerMaterial;
    coldLayer.position.set(0, -.78, 0);
    world.add(decorate(coldLayer));
    const thermocline = kit.line([[-3.2, .56, .77], [3.2, .56, .77]], 0x93c5fd, .36, undefined, true);
    world.add(decorate(thermocline));

    const warmGroup = componentGroup(THREE, kit, 'warm');
    world.add(warmGroup);
    const warmPoints = [
      new THREE.Vector3(-2.95, .92, .84),
      new THREE.Vector3(-1.55, 1.14, .86),
      new THREE.Vector3(.15, 1.08, .88),
      new THREE.Vector3(1.65, .98, .87),
      new THREE.Vector3(2.72, .78, .84)
    ];
    const warmCurve = kit.curve(warmPoints, 0xfb923c, .048, .92);
    warmGroup.add(decorate(warmCurve));
    [.18, .48, .78].forEach(amount => {
      const start = warmCurve.userData.curve.getPoint(amount);
      const end = warmCurve.userData.curve.getPoint(Math.min(1, amount + .08));
      const arrow = kit.arrow(start, end, 0xfdba74, .17, .1);
      warmGroup.add(decorate(arrow));
    });
    const warmParticles = kit.particles(20, 0xffc47a, .06, .92);
    warmGroup.add(warmParticles.object);

    const coldGroup = componentGroup(THREE, kit, 'cold');
    world.add(coldGroup);
    const coldPoints = [
      new THREE.Vector3(2.55, -.28, .84),
      new THREE.Vector3(2.18, -1.18, .86),
      new THREE.Vector3(.75, -1.48, .88),
      new THREE.Vector3(-1.05, -1.4, .88),
      new THREE.Vector3(-2.55, -1.0, .86),
      new THREE.Vector3(-2.88, -.18, .84),
      new THREE.Vector3(-2.62, .72, .84)
    ];
    const coldCurve = kit.curve(coldPoints, 0x60a5fa, .052, .9);
    coldGroup.add(decorate(coldCurve));
    [.12, .38, .64, .86].forEach(amount => {
      const start = coldCurve.userData.curve.getPoint(amount);
      const end = coldCurve.userData.curve.getPoint(Math.min(1, amount + .07));
      const arrow = kit.arrow(start, end, 0x93c5fd, .17, .1);
      coldGroup.add(decorate(arrow));
    });
    const coldParticles = kit.particles(28, 0x93c5fd, .058, .9);
    coldGroup.add(coldParticles.object);

    const downwellingGroup = componentGroup(THREE, kit, 'downwelling');
    world.add(downwellingGroup);
    const columnMaterial = kit.standard(0x2563eb, .28, .18, 0x1d4ed8, .3);
    columnMaterial.transparent = true;
    columnMaterial.opacity = .16;
    columnMaterial.depthWrite = false;
    columnMaterial.side = THREE.DoubleSide;
    const densityColumn = kit.mesh(new THREE.CylinderGeometry(.28, .5, 2.35, 24, 1, true), columnMaterial);
    densityColumn.position.set(2.48, -.25, .55);
    downwellingGroup.add(decorate(densityColumn));
    const downCurve = kit.curve([[2.72, .8, .88], [2.58, .15, .9], [2.46, -.65, .9], [2.3, -1.38, .88]], 0x38bdf8, .055, .92);
    downwellingGroup.add(decorate(downCurve));
    [.18, .48, .78].forEach(amount => {
      const start = downCurve.userData.curve.getPoint(amount);
      const end = downCurve.userData.curve.getPoint(Math.min(1, amount + .1));
      const arrow = kit.arrow(start, end, 0x7dd3fc, .18, .11);
      downwellingGroup.add(decorate(arrow));
    });
    const downParticles = kit.particles(16, 0x67e8f9, .064, .92);
    downwellingGroup.add(downParticles.object);
    const saltParticles = kit.particles(12, 0xe0f2fe, .038, .72);
    downwellingGroup.add(saltParticles.object);

    function update(time, state, delta, controls, ctx) {
      const values = state.displayParams || state.params || [];
      const temperature = normalized(values, 0, lesson, .4);
      const salinity = normalized(values, 1, lesson, .2);
      const progress = clamp01(Number(state.progress) || 0);
      const motion = ctx.motionTime;
      const densityDrive = clamp01(temperature * .6 + salinity * .4);
      const speed = .035 + densityDrive * .16;
      const reveal = .22 + .78 * progress;

      warmLayer.scale.y = .78 + temperature * .44;
      warmLayerMaterial.opacity = .08 + temperature * .13;
      coldLayerMaterial.opacity = .12 + densityDrive * .16;
      warmCurve.material.emissiveIntensity = .25 + temperature * .7 + Math.sin(motion * 1.1) * .04;
      coldCurve.material.emissiveIntensity = .2 + densityDrive * .62;
      downCurve.material.emissiveIntensity = .24 + densityDrive * .75;
      densityColumn.scale.x = .62 + densityDrive * .62;
      densityColumn.scale.z = .62 + densityDrive * .62;
      columnMaterial.opacity = .07 + densityDrive * .24;

      const point = new THREE.Vector3();
      writeParticles(warmParticles, warmParticles.count, (index, positions, offset) => {
        const u = fract(hash(index, 71) + motion * speed * (1.05 + temperature * .35) * (.85 + hash(index, 72) * .3));
        warmCurve.userData.curve.getPoint(u, point);
        positions[offset] = point.x;
        positions[offset + 1] = point.y + Math.sin(index * 2.1 + motion) * .018;
        positions[offset + 2] = point.z;
      });
      writeParticles(coldParticles, coldParticles.count, (index, positions, offset) => {
        const u = fract(hash(index, 73) + motion * speed * (.82 + hash(index, 74) * .32));
        coldCurve.userData.curve.getPoint(u, point);
        positions[offset] = point.x;
        positions[offset + 1] = point.y + Math.cos(index * 1.7 + motion * .7) * .02;
        positions[offset + 2] = point.z;
      });
      writeParticles(downParticles, downParticles.count, (index, positions, offset) => {
        const u = fract(hash(index, 75) + motion * speed * (1.1 + densityDrive * .45));
        downCurve.userData.curve.getPoint(u, point);
        positions[offset] = point.x + Math.sin(index * 1.9) * .045;
        positions[offset + 1] = point.y;
        positions[offset + 2] = point.z + Math.cos(index) * .025;
      });
      writeParticles(saltParticles, saltParticles.count, (index, positions, offset) => {
        const u = fract(hash(index, 76) + motion * (.035 + salinity * .12));
        positions[offset] = 2.18 + hash(index, 77) * .58 + Math.sin(motion * .4 + index) * .035;
        positions[offset + 1] = .85 - u * 2.25;
        positions[offset + 2] = .92 + hash(index, 78) * .12;
      });
      warmParticles.object.material.opacity = (.35 + temperature * .58) * reveal;
      coldParticles.object.material.opacity = (.32 + densityDrive * .6) * reveal;
      downParticles.object.material.opacity = (.28 + densityDrive * .66) * reveal;
      saltParticles.object.material.opacity = (.08 + salinity * .68) * reveal;
      saltParticles.object.visible = salinity > .01 && progress > .02;
      warmParticles.object.visible = progress > .02;
      coldParticles.object.visible = progress > .02;
      downParticles.object.visible = progress > .02;

      ctx.finish(EARTH_LAYOUT);
    }

    return kit.api(update, [
      { key: 'warm', object: warmGroup, point: new THREE.Vector3(-.2, 1.08, .92) },
      { key: 'cold', object: coldGroup, point: new THREE.Vector3(-.4, -1.4, .94) },
      { key: 'downwelling', object: downwellingGroup, point: new THREE.Vector3(2.48, -.25, .96) }
    ]);
  };
})(typeof window !== 'undefined' ? window : this);

(function(){
  'use strict';

  const { clamp, fract, hash, smoothstep } = window.OmniLab.math;

  function valuesFor(lesson, state){
    const source = state && (state.displayParams || state.params) || [];
    return (lesson.params || []).map((param, index) => Number.isFinite(source[index])
      ? source[index]
      : Number.isFinite(param.value) ? param.value : param.min);
  }

  function normalizedParam(lesson, values, index){
    const param = lesson.params && lesson.params[index];
    if(!param || !Number.isFinite(param.min) || !Number.isFinite(param.max) || param.max <= param.min) return 0;
    return clamp((values[index] - param.min) / (param.max - param.min), 0, 1);
  }

  function metricValue(lesson, values, index, fallback){
    const metric = lesson.metrics && lesson.metrics[index];
    if(metric && typeof metric.calc === 'function'){
      const value = metric.calc(null, values);
      if(Number.isFinite(value)) return value;
    }
    return fallback;
  }

  function writeLine(line, points){
    const attribute = line.geometry.attributes.position;
    for(let index = 0; index < points.length; index++){
      const point = points[index];
      attribute.setXYZ(index, point[0], point[1], point[2]);
    }
    attribute.needsUpdate = true;
    line.geometry.computeBoundingSphere();
  }

  function setArrowOpacity(arrow, opacity){
    arrow.line.material.opacity = opacity;
    arrow.cone.material.opacity = opacity;
  }

  function responsiveLayout(){
    return {
      scale: .9,
      position: [-1.75, 0, 0],
      distance: 14.4,
      hudScale: .66,
      hudPosition: [3.55, .02, -8.4],
      compactScale: .72,
      compactPosition: [-.55, -.15, 0],
      compactDistance: 13.8,
      compactHudScale: .55,
      compactHudPosition: [0, 2.45, -8.4],
      narrowScale: .46,
      narrowPosition: [0, 1.55, 0],
      narrowDistance: 14.6,
      narrowHudScale: .9,
      narrowHudPosition: [0, -1.35, -8.4]
    };
  }

  function raySphereDistance(origin, direction, center, radius){
    const offset = origin.clone().sub(center);
    const projection = offset.dot(direction);
    const constant = offset.lengthSq() - radius * radius;
    const discriminant = projection * projection - constant;
    if(discriminant < 0) return -1;
    const distance = -projection - Math.sqrt(discriminant);
    return distance > 0 ? distance : -1;
  }

  function srBuildENSOScene(THREE, lesson, sim){
    const kit = srEarthSceneKit(THREE, lesson, sim, {accent:'#38bdf8', rimColor:'#22d3ee', warmColor:'#fb923c'});
    const finishLayout = responsiveLayout();
    const anomalyGroup = kit.part('anomaly', new THREE.Group());
    const tradesGroup = kit.part('trades', new THREE.Group());
    const thermoclineGroup = kit.part('thermocline', new THREE.Group());

    const basin = kit.box(7.1, 1.5, 1.35, 0x062f3f);
    basin.position.set(0, -.65, 0);
    basin.material.transparent = true;
    basin.material.opacity = .92;
    anomalyGroup.add(basin);

    const frontGeometry = new THREE.PlaneGeometry(7, 1.42, 32, 1);
    frontGeometry.setAttribute('color', new THREE.BufferAttribute(new Float32Array(frontGeometry.attributes.position.count * 3), 3));
    const frontMaterial = new THREE.MeshBasicMaterial({vertexColors:true, transparent:true, opacity:.9, side:THREE.DoubleSide});
    const front = kit.mesh(frontGeometry, frontMaterial);
    front.position.set(0, -.65, .681);
    front.userData.ignorePick = true;
    anomalyGroup.add(front);

    const surfaceGeometry = new THREE.PlaneGeometry(7, 1.24, 32, 1);
    surfaceGeometry.setAttribute('color', new THREE.BufferAttribute(new Float32Array(surfaceGeometry.attributes.position.count * 3), 3));
    const surfaceMaterial = new THREE.MeshBasicMaterial({vertexColors:true, transparent:true, opacity:.86, side:THREE.DoubleSide});
    const surface = kit.mesh(surfaceGeometry, surfaceMaterial);
    surface.rotation.x = -Math.PI / 2;
    surface.position.set(0, .112, 0);
    surface.userData.ignorePick = true;
    anomalyGroup.add(surface);

    const floor = kit.line([[-3.5,-1.43,.7],[-2.4,-1.5,.7],[-.8,-1.46,.7],[1,-1.52,.7],[2.5,-1.45,.7],[3.5,-1.4,.7]], 0x1e7490, .8);
    floor.userData.ignorePick = true;
    anomalyGroup.add(floor);

    const thermoclineLines = [];
    for(let index = 0; index < 3; index++){
      const points = [];
      for(let column = 0; column <= 28; column++) points.push([-3.45 + column / 28 * 6.9, -.4, .72 - index * .7]);
      const line = kit.line(points, 0xfbbf24, .82);
      line.userData.ignorePick = true;
      thermoclineGroup.add(line);
      thermoclineLines.push(line);
    }

    const warmPositions = new Float32Array(29 * 2 * 3);
    const warmIndices = [];
    for(let index = 0; index < 28; index++){
      const start = index * 2;
      warmIndices.push(start, start + 1, start + 2, start + 1, start + 3, start + 2);
    }
    const warmGeometry = new THREE.BufferGeometry();
    warmGeometry.setAttribute('position', new THREE.BufferAttribute(warmPositions, 3).setUsage(THREE.DynamicDrawUsage));
    warmGeometry.setIndex(warmIndices);
    const warmLayer = kit.mesh(warmGeometry, new THREE.MeshBasicMaterial({color:0xff9f43, transparent:true, opacity:.24, side:THREE.DoubleSide, depthWrite:false}));
    warmLayer.position.z = .69;
    warmLayer.userData.ignorePick = true;
    anomalyGroup.add(warmLayer);

    const tradeArrows = [];
    for(let index = 0; index < 5; index++){
      const arrow = kit.arrow([3, .48 + index * .17, .28], [1.6, .48 + index * .17, .28], 0xfde68a, .18, .11);
      arrow.userData.ignorePick = true;
      tradesGroup.add(arrow);
      tradeArrows.push(arrow);
    }

    const warmParticles = kit.particles(42, 0xffb15c, .065, .8);
    warmParticles.geometry.attributes.position.setUsage(THREE.DynamicDrawUsage);
    const rainParticles = kit.particles(24, 0x67e8f9, .05, .8);
    rainParticles.geometry.attributes.position.setUsage(THREE.DynamicDrawUsage);

    const cloudGroup = new THREE.Group();
    cloudGroup.userData.ignorePick = true;
    kit.root.add(cloudGroup);
    for(let index = 0; index < 6; index++){
      const puff = kit.sphere(.34 + hash(index, 12) * .16, 0xdbeafe);
      puff.position.set((index - 2.5) * .28, (hash(index, 13) - .5) * .18, (hash(index, 14) - .5) * .18);
      puff.scale.set(1.25, .62, .8);
      puff.material.transparent = true;
      puff.material.opacity = .5;
      puff.material.depthWrite = false;
      puff.userData.ignorePick = true;
      cloudGroup.add(puff);
    }

    const convectionArrows = [];
    for(let index = 0; index < 3; index++){
      const arrow = kit.arrow([(index - 1) * .34, .2, .45], [(index - 1) * .34, 1.05, .45], 0xfb923c, .14, .09);
      arrow.userData.ignorePick = true;
      kit.root.add(arrow);
      convectionArrows.push(arrow);
    }
    const rainGlow = kit.glow(0xfb923c, 1.15, .12);
    const coldColor = new THREE.Color(0x0e7490);
    const mildColor = new THREE.Color(0x22d3ee);
    const warmColor = new THREE.Color(0xfb923c);
    const workColor = new THREE.Color();
    let rainCenter = .5;

    function thermoclineY(amount, depthNorm, tilt){
      const base = -.08 - .72 * depthNorm;
      return clamp(base - tilt * (amount - .5) * .62 - .07 * Math.sin(amount * Math.PI), -1.28, -.06);
    }

    function updateGradient(geometry, anomaly){
      const positions = geometry.attributes.position;
      const colors = geometry.attributes.color;
      for(let index = 0; index < positions.count; index++){
        const amount = clamp((positions.getX(index) + 3.5) / 7, 0, 1);
        const vertical = clamp((positions.getY(index) + .72) / 1.44, 0, 1);
        const heat = clamp(.74 - .5 * amount + anomaly * (.12 + .72 * amount) - .14 * vertical, 0, 1);
        if(heat < .55) workColor.copy(coldColor).lerp(mildColor, heat / .55);
        else workColor.copy(mildColor).lerp(warmColor, (heat - .55) / .45);
        colors.setXYZ(index, workColor.r, workColor.g, workColor.b);
      }
      colors.needsUpdate = true;
    }

    function update(time, state, delta, controls, ctx){
      const values = valuesFor(lesson, state);
      const anomaly = normalizedParam(lesson, values, 0) * 2 - 1;
      const wind = normalizedParam(lesson, values, 1) * 2 - 1;
      const windStrength = normalizedParam(lesson, values, 1);
      const depth = metricValue(lesson, values, 1, 150);
      const depthNorm = clamp((depth - 70) / 160, 0, 1);
      const rainfall = metricValue(lesson, values, 2, 0);
      const rainStrength = clamp((rainfall + 12) / 32, 0, 1);
      const motion = ctx.motionTime;
      const pulse = .5 + .5 * Math.sin(motion * 1.25);

      updateGradient(frontGeometry, anomaly);
      updateGradient(surfaceGeometry, anomaly);

      const warmAttribute = warmGeometry.attributes.position;
      for(let column = 0; column <= 28; column++){
        const amount = column / 28;
        const x = -3.45 + amount * 6.9;
        const lower = thermoclineY(amount, depthNorm, wind) + .018;
        warmAttribute.setXYZ(column * 2, x, .1, 0);
        warmAttribute.setXYZ(column * 2 + 1, x, lower, 0);
      }
      warmAttribute.needsUpdate = true;
      warmGeometry.computeBoundingSphere();
      warmLayer.material.opacity = .12 + .22 * Math.max(0, anomaly) + .05 * pulse;

      thermoclineLines.forEach((line, layer) => {
        const points = [];
        for(let column = 0; column <= 28; column++){
          const amount = column / 28;
          points.push([-3.45 + amount * 6.9, thermoclineY(amount, depthNorm, wind), .72 - layer * .7]);
        }
        writeLine(line, points);
      });

      tradeArrows.forEach((arrow, index) => {
        const length = .45 + 1.55 * windStrength;
        const y = .48 + index * .17;
        arrow.position.set(3, y, .28);
        arrow.setDirection(new THREE.Vector3(-1, 0, 0));
        arrow.setLength(length, .18, .11);
        setArrowOpacity(arrow, .35 + .6 * windStrength);
      });

      const flowDirection = wind <= 0 ? 1 : -1;
      const flowSpeed = .022 + .05 * Math.abs(wind);
      for(let index = 0; index < warmParticles.count; index++){
        const phase = fract(hash(index, 21) + motion * flowSpeed);
        const x = flowDirection > 0 ? -3.3 + phase * 6.6 : 3.3 - phase * 6.6;
        const lower = thermoclineY(clamp((x + 3.45) / 6.9, 0, 1), depthNorm, wind);
        const offset = index * 3;
        warmParticles.positions[offset] = x;
        warmParticles.positions[offset + 1] = lower + (.1 - lower) * (.22 + .62 * hash(index, 22));
        warmParticles.positions[offset + 2] = -.42 + hash(index, 23) * .92;
      }
      warmParticles.geometry.attributes.position.needsUpdate = true;
      warmParticles.object.material.opacity = .28 + .55 * Math.abs(anomaly);

      rainCenter = .25 + 1.35 * anomaly;
      cloudGroup.position.set(rainCenter, 1.48 + .045 * Math.sin(motion * .7), 0);
      cloudGroup.scale.setScalar(.72 + .28 * rainStrength);
      cloudGroup.children.forEach(puff => { puff.material.opacity = .12 + .46 * rainStrength; });
      rainGlow.position.set(rainCenter, 1.25, -.15);
      rainGlow.material.opacity = .04 + .16 * rainStrength;

      for(let index = 0; index < rainParticles.count; index++){
        const phase = fract(hash(index, 31) + motion * (.07 + .16 * rainStrength));
        const offset = index * 3;
        rainParticles.positions[offset] = rainCenter + (hash(index, 32) - .5) * 1.65;
        rainParticles.positions[offset + 1] = 1.08 - phase * .96;
        rainParticles.positions[offset + 2] = .15 + (hash(index, 33) - .5) * .7;
      }
      rainParticles.geometry.attributes.position.needsUpdate = true;
      rainParticles.object.material.opacity = .08 + .76 * rainStrength;

      convectionArrows.forEach((arrow, index) => {
        const x = rainCenter + (index - 1) * .34;
        arrow.position.set(x, .2, .45);
        arrow.setDirection(new THREE.Vector3(0, 1, 0));
        arrow.setLength(.55 + .42 * rainStrength, .14, .09);
        setArrowOpacity(arrow, .06 + .38 * rainStrength);
      });

      ctx.finish(finishLayout);
    }

    const labelSpecs = [
      {key:'anomaly', object:anomalyGroup, point:new THREE.Vector3(-.4, .18, .74)},
      {key:'trades', object:tradesGroup, point:new THREE.Vector3(2.15, .95, .32)},
      {key:'thermocline', object:thermoclineGroup, point:new THREE.Vector3(.15, -.48, .76)}
    ];
    return kit.api(update, labelSpecs);
  }

  function srBuildOzoneUVScene(THREE, lesson, sim){
    const kit = srEarthSceneKit(THREE, lesson, sim, {accent:'#a78bfa', rimColor:'#38bdf8', warmColor:'#fbbf24'});
    const finishLayout = responsiveLayout();
    const earthGroup = kit.part('earth', new THREE.Group());
    const ozoneGroup = kit.part('ozone', new THREE.Group());
    const uvGroup = kit.part('uv', new THREE.Group());
    earthGroup.position.set(-.35, -.08, 0);
    ozoneGroup.position.copy(earthGroup.position);

    const globe = kit.sphere(1.48, 0x0b4a6f);
    globe.material.emissive = new THREE.Color(0x083344);
    globe.material.emissiveIntensity = .32;
    earthGroup.add(globe);

    const continents = [
      [-.52,.58,1.28,.48,.28,.1],
      [.42,.34,1.35,.34,.44,.09],
      [.68,-.42,1.28,.25,.36,.08],
      [-.72,-.45,1.15,.32,.2,.08]
    ];
    continents.forEach((item, index) => {
      const patch = kit.sphere(.5, index % 2 ? 0x15803d : 0x22c55e);
      patch.position.set(item[0], item[1], item[2]);
      patch.scale.set(item[3], item[4], item[5]);
      patch.material.roughness = .8;
      patch.userData.ignorePick = true;
      earthGroup.add(patch);
    });

    for(let index = 0; index < 3; index++){
      const latitude = (index - 1) * .48;
      const radius = Math.sqrt(1.49 * 1.49 - latitude * latitude);
      const points = [];
      for(let step = 0; step <= 36; step++){
        const angle = step / 36 * Math.PI * 2;
        points.push([Math.cos(angle) * radius, latitude, Math.sin(angle) * radius]);
      }
      const line = kit.line(points, 0x67e8f9, .16, null, true);
      line.userData.ignorePick = true;
      earthGroup.add(line);
    }

    const atmosphere = kit.sphere(1.72, 0x38bdf8);
    atmosphere.material.transparent = true;
    atmosphere.material.opacity = .075;
    atmosphere.material.depthWrite = false;
    atmosphere.material.side = THREE.DoubleSide;
    atmosphere.userData.ignorePick = true;
    ozoneGroup.add(atmosphere);

    const ozoneShell = kit.sphere(1.88, 0xa78bfa);
    ozoneShell.material.transparent = true;
    ozoneShell.material.opacity = .18;
    ozoneShell.material.depthWrite = false;
    ozoneShell.material.side = THREE.DoubleSide;
    ozoneShell.userData.ignorePick = true;
    ozoneGroup.add(ozoneShell);

    const ozoneDots = kit.particles(30, 0xc4b5fd, .065, .65);
    for(let index = 0; index < ozoneDots.count; index++){
      const angle = hash(index, 41) * Math.PI * 2;
      const vertical = hash(index, 42) * 2 - 1;
      const radius = Math.sqrt(1 - vertical * vertical);
      const offset = index * 3;
      ozoneDots.positions[offset] = Math.cos(angle) * radius * 1.88;
      ozoneDots.positions[offset + 1] = vertical * 1.88;
      ozoneDots.positions[offset + 2] = Math.sin(angle) * radius * 1.88;
    }
    ozoneDots.geometry.attributes.position.needsUpdate = true;
    ozoneGroup.add(ozoneDots.object);

    const ozoneRing = kit.torus(1.88, .012, 0xa78bfa, null, .34, 0xa78bfa);
    ozoneRing.rotation.x = Math.PI / 2;
    ozoneRing.userData.ignorePick = true;
    ozoneGroup.add(ozoneRing);

    const groundNormal = new THREE.Vector3(Math.SQRT1_2, Math.SQRT1_2, 0);
    const groundPatch = kit.mesh(new THREE.CircleGeometry(.3, 32), kit.standard(0xfbbf24, .45, .08, 0xfbbf24, .8));
    groundPatch.position.copy(groundNormal).multiplyScalar(1.492);
    groundPatch.quaternion.setFromUnitVectors(new THREE.Vector3(0, 0, 1), groundNormal);
    groundPatch.material.transparent = true;
    groundPatch.material.opacity = .4;
    groundPatch.material.depthWrite = false;
    groundPatch.userData.ignorePick = true;
    earthGroup.add(groundPatch);

    const rayColors = [0x67e8f9, 0xfbbf24, 0xc084fc];
    const rayLines = [];
    const rayParticles = [];
    const rayGlows = [];
    for(let type = 0; type < 3; type++){
      const incoming = kit.line([[0,0,0],[0,0,0]], rayColors[type], .8);
      const outgoing = kit.line([[0,0,0],[0,0,0]], rayColors[type], .5);
      incoming.userData.ignorePick = true;
      outgoing.userData.ignorePick = true;
      uvGroup.add(incoming, outgoing);
      rayLines.push([incoming, outgoing]);
      const particles = kit.particles(18, rayColors[type], type === 1 ? .052 : .058, .9);
      particles.geometry.attributes.position.setUsage(THREE.DynamicDrawUsage);
      uvGroup.add(particles.object);
      rayParticles.push(particles);
      const glow = kit.glow(0xc084fc, type === 2 ? .42 : .3, .15);
      glow.userData.ignorePick = true;
      uvGroup.add(glow);
      rayGlows.push(glow);
    }

    const sunGlow = kit.glow(0xfef3c7, .85, .32);
    sunGlow.position.set(2.3, 1.88, .05);
    const uvLabelPoint = new THREE.Vector3(2.3, 1.6, .1);

    function update(time, state, delta, controls, ctx){
      const values = valuesFor(lesson, state);
      const columnNorm = normalizedParam(lesson, values, 0);
      const zenithNorm = normalizedParam(lesson, values, 1);
      const zenith = zenithNorm * 75 * Math.PI / 180;
      const uvIndex = metricValue(lesson, values, 0, 0);
      const uvbTransmission = clamp(metricValue(lesson, values, 1, 100) / 100, 0, 1);
      const uvStrength = clamp(uvIndex / 12, 0, 1);
      const motion = ctx.motionTime;
      const pulse = .5 + .5 * Math.sin(motion * 1.15);
      const transmissions = [
        clamp(.94 - .18 * columnNorm - .12 * zenithNorm, .55, .95),
        uvbTransmission,
        clamp(.06 * (1 - columnNorm) + .012 * zenithNorm, .004, .06)
      ];

      globe.rotation.y = motion * .025;
      ozoneDots.object.rotation.y = motion * .012;
      ozoneShell.material.opacity = .1 + .22 * columnNorm + .025 * pulse;
      ozoneDots.object.material.opacity = .22 + .52 * columnNorm;
      groundPatch.material.opacity = .12 + .66 * uvStrength;
      groundPatch.material.emissiveIntensity = .3 + 1.5 * uvStrength;

      const center = earthGroup.position.clone();
      const surfacePoint = center.clone().addScaledVector(groundNormal, 1.49);
      const direction = new THREE.Vector3(-Math.sin(zenith), -Math.cos(zenith), 0);
      const rayLength = .95 + 1.35 * zenithNorm;
      const origin = surfacePoint.clone().addScaledVector(direction, -rayLength);
      const groundDistance = origin.distanceTo(surfacePoint);
      const outerDistance = raySphereDistance(origin, direction, center, 1.88);
      const innerDistance = raySphereDistance(origin, direction, center, 1.72);
      const safeOuter = outerDistance > 0 ? outerDistance : groundDistance * .45;
      const safeInner = innerDistance > 0 ? innerDistance : groundDistance * .68;
      const perpendicular = new THREE.Vector3(-direction.y, direction.x, 0);
      const absorptionPoint = origin.clone().addScaledVector(direction, (safeOuter + safeInner) * .5);

      uvLabelPoint.copy(origin).lerp(absorptionPoint, .45);
      for(let type = 0; type < 3; type++){
        const transmission = transmissions[type];
        const outerPoint = origin.clone().addScaledVector(direction, safeOuter);
        const innerPoint = origin.clone().addScaledVector(direction, safeInner);
        writeLine(rayLines[type][0], [origin.toArray(), outerPoint.toArray()]);
        writeLine(rayLines[type][1], [innerPoint.toArray(), surfacePoint.toArray()]);
        rayLines[type][0].material.opacity = .62 + .25 * pulse;
        rayLines[type][1].material.opacity = .04 + .88 * transmission;
        rayGlows[type].position.copy(absorptionPoint);
        rayGlows[type].material.opacity = (.06 + .24 * columnNorm) * (type === 0 ? .45 : type === 1 ? .8 + .2 * (1 - transmission) : 1);
        const limit = safeInner + (groundDistance - safeInner) * transmission;
        const particles = rayParticles[type];
        for(let index = 0; index < particles.count; index++){
          const phase = fract(hash(index, 51 + type) + motion * (.2 + .08 * zenithNorm));
          const distance = phase * groundDistance;
          const offset = index * 3;
          if(distance > limit){
            particles.positions[offset] = 100;
            particles.positions[offset + 1] = 100;
            particles.positions[offset + 2] = 100;
            continue;
          }
          const spread = (hash(index, 61 + type) - .5) * .24;
          const depth = (hash(index, 71 + type) - .5) * .32;
          particles.positions[offset] = origin.x + direction.x * distance + perpendicular.x * spread;
          particles.positions[offset + 1] = origin.y + direction.y * distance + perpendicular.y * spread;
          particles.positions[offset + 2] = origin.z + depth;
        }
        particles.geometry.attributes.position.needsUpdate = true;
        particles.object.material.opacity = .62 + .3 * pulse;
      }

      ctx.finish(finishLayout);
    }

    const labelSpecs = [
      {key:'earth', object:earthGroup, point:new THREE.Vector3(-.85, -.72, 1.05)},
      {key:'ozone', object:ozoneGroup, point:new THREE.Vector3(1.35, 1.02, .55)},
      {key:'uv', object:uvGroup, point:() => uvGroup.localToWorld(uvLabelPoint.clone())}
    ];
    return kit.api(update, labelSpecs);
  }

  function srBuildWaterCycleScene(THREE, lesson, sim){
    const kit = srEarthSceneKit(THREE, lesson, sim, {accent:'#22d3ee', rimColor:'#38bdf8', warmColor:'#fbbf24'});
    const finishLayout = responsiveLayout();
    const oceanGroup = kit.part('ocean', new THREE.Group());
    const evaporationGroup = kit.part('evaporation', new THREE.Group());
    const cloudGroup = kit.part('cloud', new THREE.Group());
    const runoffGroup = kit.part('runoff', new THREE.Group());
    const terrainGroup = new THREE.Group();
    terrainGroup.userData.ignorePick = true;
    kit.root.add(terrainGroup);

    const profile = [[-3.6,-.65],[-3,-.35],[-2.4,.25],[-1.8,.6],[-1.2,.45],[-.55,-.15],[.2,-.4],[1.15,-.55]];

    function terrainHeight(x){
      for(let index = 0; index < profile.length - 1; index++){
        const left = profile[index];
        const right = profile[index + 1];
        if(x >= left[0] && x <= right[0]){
          const amount = (x - left[0]) / (right[0] - left[0]);
          return left[1] + (right[1] - left[1]) * amount;
        }
      }
      return x < profile[0][0] ? profile[0][1] : profile[profile.length - 1][1];
    }

    const landShape = new THREE.Shape();
    landShape.moveTo(profile[0][0], -1.65);
    profile.forEach(point => landShape.lineTo(point[0], point[1]));
    landShape.lineTo(1.15, -1.65);
    landShape.closePath();
    const land = kit.mesh(new THREE.ExtrudeGeometry(landShape, {depth:.78, bevelEnabled:false, steps:1}), kit.standard(0x475569, .86, .04));
    land.position.z = -.39;
    land.userData.ignorePick = true;
    terrainGroup.add(land);

    const soilShape = new THREE.Shape();
    soilShape.moveTo(-3.55, -1.6);
    soilShape.lineTo(-3.55, -.72);
    soilShape.lineTo(1.1, -.62);
    soilShape.lineTo(1.1, -1.6);
    soilShape.closePath();
    const soil = kit.mesh(new THREE.ExtrudeGeometry(soilShape, {depth:.8, bevelEnabled:false, steps:1}), kit.standard(0x713f12, .92, .02));
    soil.position.z = -.4;
    soil.userData.ignorePick = true;
    terrainGroup.add(soil);

    const surfaceLine = kit.curve(profile.map(point => [point[0], point[1] + .015, .41]), 0x4ade80, .035, .85);
    surfaceLine.userData.ignorePick = true;
    terrainGroup.add(surfaceLine);

    const mountain = kit.mesh(new THREE.ConeGeometry(.36, .62, 6), kit.standard(0x334155, .9, .02));
    mountain.position.set(-2.03, .72, 0);
    mountain.userData.ignorePick = true;
    terrainGroup.add(mountain);
    const snowCap = kit.mesh(new THREE.ConeGeometry(.2, .35, 6), kit.standard(0xe0f2fe, .65, .04, 0xbae6fd, .18));
    snowCap.position.set(-2.03, .91, 0);
    snowCap.userData.ignorePick = true;
    terrainGroup.add(snowCap);

    const ocean = kit.box(2.65, 1.16, .95, 0x0e7490);
    ocean.position.set(2.275, -1.04, 0);
    ocean.material.emissive = new THREE.Color(0x083344);
    ocean.material.emissiveIntensity = .28;
    oceanGroup.add(ocean);
    const oceanSurface = kit.box(2.65, .045, .96, 0x22d3ee);
    oceanSurface.position.set(2.275, -.447, 0);
    oceanSurface.material.transparent = true;
    oceanSurface.material.opacity = .72;
    oceanSurface.userData.ignorePick = true;
    oceanGroup.add(oceanSurface);

    for(let index = 0; index < 3; index++){
      const points = [];
      for(let step = 0; step <= 18; step++){
        const x = 1.05 + step / 18 * 2.4;
        points.push([x, -.415 + Math.sin(step * .75 + index) * .018, -.28 + index * .28]);
      }
      const wave = kit.curve(points, 0x67e8f9, .014, .42);
      wave.userData.ignorePick = true;
      oceanGroup.add(wave);
    }

    const vaporArrows = [];
    for(let index = 0; index < 2; index++){
      const arrow = kit.arrow([2.65 - index * .7, -.28, .12], [2.15 - index * .7, .62, .12], 0xa5f3fc, .16, .1);
      arrow.userData.ignorePick = true;
      evaporationGroup.add(arrow);
      vaporArrows.push(arrow);
    }

    const evaporationParticles = kit.particles(30, 0xa5f3fc, .055, .8);
    evaporationParticles.geometry.attributes.position.setUsage(THREE.DynamicDrawUsage);
    const precipitationParticles = kit.particles(36, 0x38bdf8, .05, .8);
    precipitationParticles.geometry.attributes.position.setUsage(THREE.DynamicDrawUsage);
    const runoffParticles = kit.particles(18, 0x67e8f9, .05, .8);
    runoffParticles.geometry.attributes.position.setUsage(THREE.DynamicDrawUsage);

    cloudGroup.position.set(-.15, 1.18, 0);
    for(let index = 0; index < 7; index++){
      const puff = kit.sphere(.32 + hash(index, 81) * .16, 0xe2e8f0);
      puff.position.set((index - 3) * .25, (hash(index, 82) - .5) * .18, (hash(index, 83) - .5) * .22);
      puff.scale.set(1.2, .68, .85);
      puff.material.transparent = true;
      puff.material.opacity = .7;
      puff.material.depthWrite = false;
      puff.userData.ignorePick = true;
      cloudGroup.add(puff);
    }

    const river = kit.curve([[-1.55,.5,.47],[-1.05,.23,.47],[-.45,-.23,.47],[.28,-.41,.47],[1.28,-.49,.47]], 0x67e8f9, .045, .8);
    river.userData.ignorePick = true;
    runoffGroup.add(river);

    const groundwater = kit.curve([[-1.25,-1.23,.12],[-.45,-1.34,.12],[.35,-1.27,.12],[1.25,-1.1,.12]], 0xa78bfa, .025, .4);
    groundwater.userData.ignorePick = true;
    runoffGroup.add(groundwater);

    const infiltrationArrows = [];
    [-2.5,-1.85,-1.2,-.55].forEach(x => {
      const top = terrainHeight(x);
      const arrow = kit.arrow([x, top - .04, .46], [x, top - .46, .46], 0xa78bfa, .12, .08);
      arrow.userData.ignorePick = true;
      runoffGroup.add(arrow);
      infiltrationArrows.push(arrow);
    });

    const sunGlow = kit.glow(0xfef3c7, .62, .28);
    sunGlow.position.set(-2.75, 1.65, -.2);

    function update(time, state, delta, controls, ctx){
      const values = valuesFor(lesson, state);
      const rainNorm = normalizedParam(lesson, values, 0);
      const temperature = values[1];
      const snow = temperature <= .5;
      const evaporation = metricValue(lesson, values, 0, 0);
      const runoff = metricValue(lesson, values, 1, 0);
      const soilMoisture = metricValue(lesson, values, 2, 50);
      const evaporationNorm = clamp(evaporation / 12, 0, 1);
      const runoffNorm = clamp(runoff / 12, 0, 1);
      const moistureNorm = clamp(soilMoisture / 100, 0, 1);
      const motion = ctx.motionTime;
      const pulse = .5 + .5 * Math.sin(motion * .85);
      const cold = clamp((2 - temperature) / 7, 0, 1);

      snowCap.visible = snow;
      snowCap.scale.set(1, .55 + .45 * cold, 1);
      oceanSurface.position.y = -.447 + Math.sin(motion * .7) * .012;
      oceanSurface.material.opacity = .58 + .16 * pulse;

      vaporArrows.forEach((arrow, index) => {
        arrow.position.set(2.65 - index * .7, -.28, .12);
        arrow.setDirection(new THREE.Vector3(-.28, .96, 0).normalize());
        arrow.setLength(.5 + .55 * evaporationNorm, .16, .1);
        setArrowOpacity(arrow, .12 + .58 * evaporationNorm);
      });

      for(let index = 0; index < evaporationParticles.count; index++){
        const phase = fract(hash(index, 91) + motion * (.035 + .09 * evaporationNorm));
        const offset = index * 3;
        evaporationParticles.positions[offset] = 1.2 + hash(index, 92) * 2 - phase * .72 + Math.sin(motion * .6 + index) * .035;
        evaporationParticles.positions[offset + 1] = -.41 + phase * 1.42;
        evaporationParticles.positions[offset + 2] = -.3 + hash(index, 93) * .65;
      }
      evaporationParticles.geometry.attributes.position.needsUpdate = true;
      evaporationParticles.object.material.opacity = .1 + .72 * evaporationNorm;

      cloudGroup.position.set(-.15, 1.18 + .055 * Math.sin(motion * .48), 0);
      cloudGroup.scale.setScalar(.72 + .28 * rainNorm);
      cloudGroup.children.forEach(puff => { puff.material.opacity = .22 + .58 * rainNorm; });

      precipitationParticles.object.material.color.setHex(snow ? 0xe0f2fe : 0x38bdf8);
      precipitationParticles.object.material.size = snow ? .072 : .048;
      precipitationParticles.object.material.opacity = .08 + .76 * rainNorm;
      for(let index = 0; index < precipitationParticles.count; index++){
        const phase = fract(hash(index, 101) + motion * (snow ? .025 + .06 * rainNorm : .065 + .18 * rainNorm));
        const x = -.55 + (hash(index, 102) - .5) * 2.25;
        const ground = x < 1.15 ? terrainHeight(x) : -.42;
        const offset = index * 3;
        precipitationParticles.positions[offset] = x + (snow ? Math.sin(motion * .9 + index) * .07 : phase * .08);
        precipitationParticles.positions[offset + 1] = .96 - phase * (.96 - ground);
        precipitationParticles.positions[offset + 2] = -.22 + hash(index, 103) * .72;
      }
      precipitationParticles.geometry.attributes.position.needsUpdate = true;

      river.material.opacity = .16 + .72 * runoffNorm;
      for(let index = 0; index < runoffParticles.count; index++){
        const phase = fract(hash(index, 111) + motion * (.025 + .09 * runoffNorm));
        const point = river.userData.curve.getPointAt(phase);
        const offset = index * 3;
        runoffParticles.positions[offset] = point.x;
        runoffParticles.positions[offset + 1] = point.y + .018;
        runoffParticles.positions[offset + 2] = point.z + (hash(index, 112) - .5) * .08;
      }
      runoffParticles.geometry.attributes.position.needsUpdate = true;
      runoffParticles.object.material.opacity = .12 + .76 * runoffNorm;

      infiltrationArrows.forEach((arrow, index) => {
        setArrowOpacity(arrow, .08 + .5 * rainNorm * (.35 + .65 * moistureNorm) + .06 * pulse);
      });

      ctx.finish(finishLayout);
    }

    const labelSpecs = [
      {key:'ocean', object:oceanGroup, point:new THREE.Vector3(2.35, -.82, .52)},
      {key:'evaporation', object:evaporationGroup, point:new THREE.Vector3(2.35, .38, .25)},
      {key:'cloud', object:cloudGroup, point:new THREE.Vector3(-.15, 1.48, .2)},
      {key:'runoff', object:runoffGroup, point:new THREE.Vector3(-.35, -.28, .55)}
    ];
    return kit.api(update, labelSpecs);
  }

  function srBuildMagneticFieldScene(THREE, lesson, sim){
    const kit = srEarthSceneKit(THREE, lesson, sim, {accent:'#22d3ee', rimColor:'#38bdf8', warmColor:'#fb923c'});
    const finishLayout = responsiveLayout();
    const planetGroup = new THREE.Group();
    planetGroup.position.set(.45, 0, 0);
    planetGroup.rotation.z = -.1;
    kit.root.add(planetGroup);
    const outerCoreGroup = kit.part('outerCore', new THREE.Group());
    const fieldGroup = kit.part('field', new THREE.Group());
    const solarGroup = kit.part('solar-wind', new THREE.Group());
    planetGroup.add(outerCoreGroup, fieldGroup);

    const surfaceGeometry = new THREE.SphereGeometry(1.28, 40, 24, Math.PI * .75, Math.PI * 1.5);
    const surface = kit.mesh(surfaceGeometry, kit.standard(0x0e7490, .46, .18, 0x083344, .28));
    surface.material.side = THREE.DoubleSide;
    surface.userData.ignorePick = true;
    planetGroup.add(surface);

    const cutAzimuths = [Math.PI * .25, Math.PI * .75];
    function addHalfDisk(radius, color, azimuth, offset, emissive, intensity){
      const disk = kit.mesh(new THREE.CircleGeometry(radius, 40, -Math.PI / 2, Math.PI), kit.standard(color, .58, .12, emissive, intensity));
      disk.rotation.y = -azimuth;
      const normal = new THREE.Vector3(-Math.sin(azimuth), 0, Math.cos(azimuth));
      disk.position.copy(normal).multiplyScalar(azimuth < Math.PI / 2 ? offset : -offset);
      disk.material.side = THREE.DoubleSide;
      disk.userData.ignorePick = true;
      return disk;
    }

    cutAzimuths.forEach(azimuth => {
      const mantle = addHalfDisk(1.28, 0x7c2d12, azimuth, .002, 0x431407, .08);
      planetGroup.add(mantle);
      const outer = addHalfDisk(.78, 0xf97316, azimuth, .008, 0xea580c, .8);
      outerCoreGroup.add(outer);
      const inner = addHalfDisk(.38, 0xfde68a, azimuth, .014, 0xf59e0b, .9);
      outerCoreGroup.add(inner);
      const rimPoints = [];
      for(let step = 0; step <= 24; step++){
        const theta = step / 24 * Math.PI;
        rimPoints.push([1.28 * Math.sin(theta) * Math.cos(azimuth), 1.28 * Math.cos(theta), 1.28 * Math.sin(theta) * Math.sin(azimuth)]);
      }
      const rim = kit.curve(rimPoints, 0x67e8f9, .016, .72);
      rim.userData.ignorePick = true;
      planetGroup.add(rim);
    });

    const outerCore = kit.sphere(.78, 0xf97316);
    outerCore.material.emissive = new THREE.Color(0xea580c);
    outerCore.material.emissiveIntensity = 1;
    outerCoreGroup.add(outerCore);
    const innerCore = kit.sphere(.38, 0xfde68a);
    innerCore.material.emissive = new THREE.Color(0xf59e0b);
    innerCore.material.emissiveIntensity = .9;
    outerCoreGroup.add(innerCore);
    const coreGlow = kit.glow(0xfb923c, 1.55, .24);
    outerCoreGroup.add(coreGlow);

    const fieldLoops = [];
    const loopRadii = [2.05, 2.75, 3.4];
    const loopAzimuths = [Math.PI / 6, Math.PI * 5 / 6, Math.PI * 3 / 2];
    loopRadii.forEach((radius, radiusIndex) => {
      loopAzimuths.forEach((azimuth, azimuthIndex) => {
        const points = [];
        for(let step = 0; step <= 28; step++){
          const theta = .16 + step / 28 * (Math.PI - .32);
          const distance = radius * Math.sin(theta) * Math.sin(theta);
          points.push([distance * Math.sin(theta) * Math.cos(azimuth), distance * Math.cos(theta), distance * Math.sin(theta) * Math.sin(azimuth) * .55]);
        }
        const loop = kit.curve(points, (radiusIndex + azimuthIndex) % 2 ? 0x22d3ee : 0x60a5fa, .018, .55, 'field');
        loop.userData.ignorePick = true;
        fieldGroup.add(loop);
        fieldLoops.push(loop);
      });
    });

    const magnetosphere = kit.sphere(2.02, 0x164e63);
    magnetosphere.material.transparent = true;
    magnetosphere.material.opacity = .035;
    magnetosphere.material.depthWrite = false;
    magnetosphere.material.side = THREE.DoubleSide;
    magnetosphere.scale.z = .9;
    magnetosphere.userData.ignorePick = true;
    fieldGroup.add(magnetosphere);

    const compass = new THREE.Group();
    fieldGroup.add(compass);
    const compassRing = kit.torus(.22, .012, 0x67e8f9, null, .75, 0x67e8f9);
    compassRing.userData.ignorePick = true;
    compass.add(compassRing);
    const northNeedle = kit.arrow([0,0,.025], [0,.18,0], 0xfb7185, .09, .055);
    const southNeedle = kit.arrow([0,0,.025], [0,-.18,0], 0x60a5fa, .09, .055);
    northNeedle.userData.ignorePick = true;
    southNeedle.userData.ignorePick = true;
    compass.add(northNeedle, southNeedle);

    const windArrows = [];
    [-1.35, 0, 1.35].forEach(y => {
      const arrow = kit.arrow([-3.65, y, 0], [-2.5, y, 0], 0xfde68a, .18, .11);
      arrow.userData.ignorePick = true;
      solarGroup.add(arrow);
      windArrows.push(arrow);
    });
    const windParticles = kit.particles(36, 0xfde68a, .055, .85);
    const windParticlesRose = kit.particles(18, 0xfb7185, .05, .75);
    windParticles.geometry.attributes.position.setUsage(THREE.DynamicDrawUsage);
    windParticlesRose.geometry.attributes.position.setUsage(THREE.DynamicDrawUsage);
    solarGroup.add(windParticles.object, windParticlesRose.object);

    function updateWind(system, salt, motion, momentNorm){
      for(let index = 0; index < system.count; index++){
        const phase = fract(hash(index, salt) + motion * (.045 + .025 * momentNorm));
        const x = -3.75 + phase * 7.25;
        const baseY = (hash(index, salt + 1) - .5) * 1.8;
        const baseZ = (hash(index, salt + 2) - .5) * 1.35;
        const shield = smoothstep(-2.2, -1.15, x) * (1 - smoothstep(1.45, 3, x));
        const sign = baseY < 0 ? -1 : 1;
        const deflection = (1.2 + .12 * Math.abs(baseY)) * shield * (.85 + .3 * momentNorm);
        const offset = index * 3;
        system.positions[offset] = x;
        system.positions[offset + 1] = clamp(baseY + sign * deflection, -2.22, 2.22);
        system.positions[offset + 2] = clamp(baseZ + (index % 2 ? 1 : -1) * .34 * shield, -1.5, 1.5);
      }
      system.geometry.attributes.position.needsUpdate = true;
    }

    function update(time, state, delta, controls, ctx){
      const values = valuesFor(lesson, state);
      const momentNorm = normalizedParam(lesson, values, 0);
      const latitude = values[1] * Math.PI / 180;
      const fieldStrength = metricValue(lesson, values, 0, 31000);
      const inclination = metricValue(lesson, values, 1, 0) * Math.PI / 180;
      const strengthNorm = clamp(fieldStrength / 46500, 0, 1);
      const motion = ctx.motionTime;
      const pulse = .5 + .5 * Math.sin(motion * 1.05);

      planetGroup.rotation.y = Math.sin(motion * .08) * .08;
      outerCore.material.emissiveIntensity = .75 + .55 * momentNorm + .18 * pulse;
      innerCore.material.emissiveIntensity = .7 + .35 * momentNorm;
      coreGlow.material.opacity = .15 + .13 * momentNorm + .04 * pulse;
      coreGlow.scale.setScalar(1.35 + .28 * momentNorm + .04 * pulse);

      fieldGroup.scale.setScalar(.94 + .1 * momentNorm);
      fieldLoops.forEach((loop, index) => {
        loop.material.opacity = .2 + .42 * strengthNorm + .07 * pulse + (index % 3) * .025;
      });

      const theta = Math.PI / 2 - latitude;
      const azimuth = Math.PI / 4;
      const compassPoint = new THREE.Vector3(1.3 * Math.sin(theta) * Math.cos(azimuth), 1.3 * Math.cos(theta), 1.3 * Math.sin(theta) * Math.sin(azimuth));
      const normal = compassPoint.clone().normalize();
      compass.position.copy(compassPoint).addScaledVector(normal, .18);
      compass.quaternion.setFromUnitVectors(new THREE.Vector3(0, 0, 1), normal);
      const northDirection = new THREE.Vector3(0, Math.cos(inclination), -Math.sin(inclination)).normalize();
      const southDirection = northDirection.clone().negate();
      northNeedle.setDirection(northDirection);
      southNeedle.setDirection(southDirection);
      northNeedle.setLength(.18, .09, .055);
      southNeedle.setLength(.18, .09, .055);

      updateWind(windParticles, 121, motion, momentNorm);
      updateWind(windParticlesRose, 141, motion, momentNorm);
      windParticles.object.material.opacity = .65 + .2 * pulse;
      windParticlesRose.object.material.opacity = .55 + .18 * pulse;
      windArrows.forEach((arrow, index) => {
        arrow.position.set(-3.65, (index - 1) * 1.35, 0);
        arrow.setDirection(new THREE.Vector3(1, 0, 0));
        arrow.setLength(1.15, .18, .11);
        setArrowOpacity(arrow, .38 + .25 * pulse);
      });

      ctx.finish(finishLayout);
    }

    const labelSpecs = [
      {key:'outerCore', object:outerCoreGroup, point:new THREE.Vector3(.1, .05, .72)},
      {key:'field', object:fieldGroup, point:new THREE.Vector3(-.15, 1.82, .2)},
      {key:'solar-wind', object:solarGroup, point:new THREE.Vector3(-3.05, 1.55, .15)}
    ];
    return kit.api(update, labelSpecs);
  }

  window.srBuildENSOScene = srBuildENSOScene;
  window.srBuildOzoneUVScene = srBuildOzoneUVScene;
  window.srBuildWaterCycleScene = srBuildWaterCycleScene;
  window.srBuildMagneticFieldScene = srBuildMagneticFieldScene;
})();

function buildEarthLesson3DScene(THREE, lesson, sim){
  switch (lesson.id){
    case 'mantle-convection': return srBuildMantleConvectionScene(THREE, lesson, sim);
    case 'convergent-plates': return srBuildConvergentPlatesScene(THREE, lesson, sim);
    case 'divergent-plates': return srBuildDivergentPlatesScene(THREE, lesson, sim);
    case 'transform-fault': return srBuildTransformFaultScene(THREE, lesson, sim);
    case 'seismic-waves': return srBuildSeismicWavesScene(THREE, lesson, sim);
    case 'volcano-viscosity': return srBuildVolcanoViscosityScene(THREE, lesson, sim);
    case 'greenhouse-balance': return srBuildGreenhouseBalanceScene(THREE, lesson, sim);
    case 'carbon-cycle': return srBuildCarbonCycleScene(THREE, lesson, sim);
    case 'surface-currents': return srBuildSurfaceCurrentsScene(THREE, lesson, sim);
    case 'thermohaline-circulation': return srBuildThermohalineCirculationScene(THREE, lesson, sim);
    case 'enso': return srBuildENSOScene(THREE, lesson, sim);
    case 'ozone-uv': return srBuildOzoneUVScene(THREE, lesson, sim);
    case 'water-cycle': return srBuildWaterCycleScene(THREE, lesson, sim);
    case 'magnetic-field': return srBuildMagneticFieldScene(THREE, lesson, sim);
    default: throw new Error('Unsupported Earth 3D lesson');
  }
}

function srBuildEarthLayersScene(THREE, lesson, sim){
  const scene = new THREE.Scene();
  scene.background = new THREE.Color(0x020811);
  const camera = new THREE.PerspectiveCamera(42, 1, .1, 80);
  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: false, powerPreference: 'high-performance' });
  renderer.setPixelRatio(Math.min(2, window.devicePixelRatio || 1));
  renderer.outputEncoding = THREE.sRGBEncoding;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.18;
  scene.add(camera);
  scene.add(new THREE.AmbientLight(0x9fc7df, .72));
  const keyLight = new THREE.DirectionalLight(0xe8f6ff, 2.1);
  keyLight.position.set(-5, 7, 6);
  scene.add(keyLight);
  const warmLight = new THREE.PointLight(0xff5a24, 2.4, 9, 2);
  scene.add(warmLight);

  const backdrop = srSubjectGlowSprite(THREE, 0x164e63, 34, .2);
  backdrop.position.set(-11, 7, -38);
  backdrop.material.depthTest = false;
  backdrop.renderOrder = -10;
  camera.add(backdrop);
  const warmBackdrop = srSubjectGlowSprite(THREE, 0x7c2d12, 26, .12);
  warmBackdrop.position.set(12, -7, -40);
  warmBackdrop.material.depthTest = false;
  warmBackdrop.renderOrder = -9;
  camera.add(warmBackdrop);

  const starCount = 280;
  const starPositions = new Float32Array(starCount * 3);
  for (let i = 0; i < starCount; i++){
    const radius = 20 + srRnd(i, 801) * 18;
    const angle = srRnd(i, 802) * Math.PI * 2;
    const y = (srRnd(i, 803) - .5) * 24;
    starPositions[i * 3] = Math.cos(angle) * radius;
    starPositions[i * 3 + 1] = y;
    starPositions[i * 3 + 2] = Math.sin(angle) * radius;
  }
  const starGeometry = new THREE.BufferGeometry();
  starGeometry.setAttribute('position', new THREE.BufferAttribute(starPositions, 3));
  scene.add(new THREE.Points(starGeometry, new THREE.PointsMaterial({ color: 0xb9d8ee, size: .045, transparent: true, opacity: .56, depthWrite: false })));

  const root = new THREE.Group();
  scene.add(root);
  const earthRadius = 2.6;
  const layerDefs = [
    { inner: 2.47, outer: 2.6, color: 0x8d715c, capInner: 0x6f5748, capOuter: 0xb08b6c, emissive: 0x21150e },
    { inner: 1.38, outer: 2.47, color: 0xc65320, capInner: 0x7f2d18, capOuter: 0xf08442, emissive: 0x5b1708 },
    { inner: .72, outer: 1.38, color: 0xff3d24, capInner: 0xb91f16, capOuter: 0xff6247, emissive: 0xa81d08 },
    { inner: .001, outer: .72, color: 0xffefb0, capInner: 0xffb52e, capOuter: 0xfffbe8, emissive: 0xffb52e }
  ];
  let cut = clamp(srNum(sim.earthCut, .25), .125, .5);
  let mode = sim.earthMode || 'structure';
  let selected = Number.isInteger(sim.earthLayer) ? sim.earthLayer : -1;
  let hovered = -1;
  const layerGroups = [];
  const pickMeshes = [];
  const layerMaterials = [];

  function cutAngle(){
    return cut * Math.PI * 2;
  }
  function phiBounds(){
    const angle = cutAngle();
    const start = Math.PI / 2 + angle / 2;
    return [start, start + Math.PI * 2 - angle];
  }
  function wedgeGeometry(radius, segments = 72){
    const start = phiBounds()[0];
    return new THREE.SphereGeometry(radius, segments, Math.max(32, Math.round(segments * .66)), start, Math.PI * 2 - cutAngle());
  }
  function capGeometry(inner, outer){
    return new THREE.RingGeometry(Math.max(.001, inner), outer, 56, 1, -Math.PI / 2, Math.PI);
  }
  function paintCapGeometry(geometry, def){
    const position = geometry.attributes.position;
    const colors = new Float32Array(position.count * 3);
    const innerColor = new THREE.Color(def.capInner);
    const outerColor = new THREE.Color(def.capOuter);
    const span = Math.max(.001, def.outer - def.inner);
    for (let i = 0; i < position.count; i++){
      const radius = Math.hypot(position.getX(i), position.getY(i));
      const mix = clamp((radius - def.inner) / span, 0, 1);
      const color = innerColor.clone().lerp(outerColor, mix);
      colors[i * 3] = color.r; colors[i * 3 + 1] = color.g; colors[i * 3 + 2] = color.b;
    }
    geometry.setAttribute('color', new THREE.BufferAttribute(colors, 3));
  }
  function orientCap(mesh, phi){
    const radial = new THREE.Vector3(-Math.cos(phi), 0, Math.sin(phi));
    const up = new THREE.Vector3(0, 1, 0);
    const normal = radial.clone().cross(up).normalize();
    const basis = new THREE.Matrix4().makeBasis(radial, up, normal);
    mesh.quaternion.setFromRotationMatrix(basis);
  }
  function replaceGeometry(mesh, geometry){
    mesh.geometry.dispose();
    mesh.geometry = geometry;
  }

  layerDefs.forEach((def, index) => {
    const group = new THREE.Group();
    const material = new THREE.MeshStandardMaterial({
      color: def.color,
      emissive: def.emissive,
      emissiveIntensity: index === 3 ? 1.25 : index === 2 ? .72 : .18,
      roughness: index < 2 ? .82 : .38,
      metalness: index === 2 ? .28 : .08,
      side: THREE.DoubleSide
    });
    const shell = new THREE.Mesh(wedgeGeometry(def.outer), material);
    shell.userData.layer = index;
    group.add(shell);
    pickMeshes.push(shell);
    const capMaterial = material.clone();
    capMaterial.color.set(0xffffff);
    capMaterial.vertexColors = true;
    const caps = phiBounds().map(phi => {
      const geometry = capGeometry(def.inner, def.outer);
      paintCapGeometry(geometry, def);
      const cap = new THREE.Mesh(geometry, capMaterial);
      cap.userData.layer = index;
      orientCap(cap, phi);
      group.add(cap);
      pickMeshes.push(cap);
      return cap;
    });
    layerGroups.push({ group, shell, caps, material, capMaterial, def });
    layerMaterials.push(material, capMaterial);
    root.add(group);
  });

  function makeLandTexture(){
    const canvas = document.createElement('canvas');
    canvas.width = 1024; canvas.height = 512;
    const ctx = canvas.getContext('2d');
    const shapes = [
      [[.08,.23],[.16,.13],[.25,.16],[.29,.27],[.24,.36],[.2,.43],[.16,.36],[.11,.34]],
      [[.25,.43],[.31,.47],[.34,.58],[.31,.72],[.27,.84],[.24,.7],[.22,.56]],
      [[.46,.2],[.5,.15],[.56,.18],[.59,.25],[.55,.31],[.49,.29]],
      [[.48,.32],[.58,.3],[.63,.4],[.6,.55],[.55,.68],[.5,.58],[.47,.45]],
      [[.59,.18],[.68,.13],[.79,.17],[.88,.25],[.84,.36],[.75,.39],[.68,.33],[.62,.28]],
      [[.78,.61],[.85,.58],[.9,.66],[.87,.75],[.8,.73]],
      [[.34,.08],[.39,.06],[.42,.12],[.38,.18],[.34,.15]]
    ];
    shapes.forEach((points, index) => {
      ctx.beginPath();
      points.forEach((point, i) => {
        const x = point[0] * canvas.width, y = point[1] * canvas.height;
        if (!i) ctx.moveTo(x, y); else ctx.lineTo(x, y);
      });
      ctx.closePath();
      ctx.fillStyle = index % 2 ? 'rgba(111,132,83,.9)' : 'rgba(91,116,72,.92)';
      ctx.fill();
      ctx.strokeStyle = 'rgba(181,166,116,.34)';
      ctx.lineWidth = 4;
      ctx.stroke();
    });
    const texture = new THREE.CanvasTexture(canvas);
    texture.wrapS = THREE.RepeatWrapping;
    texture.encoding = THREE.sRGBEncoding;
    return texture;
  }
  function makeCloudTexture(){
    const canvas = document.createElement('canvas');
    canvas.width = 1024; canvas.height = 512;
    const ctx = canvas.getContext('2d');
    for (let i = 0; i < 54; i++){
      const x = srRnd(i, 811) * canvas.width;
      const y = 70 + srRnd(i, 812) * 372;
      const rx = 28 + srRnd(i, 813) * 92;
      const ry = 4 + srRnd(i, 814) * 13;
      ctx.save();
      ctx.translate(x, y);
      ctx.rotate((srRnd(i, 815) - .5) * .35);
      const gradient = ctx.createRadialGradient(0, 0, 0, 0, 0, rx);
      gradient.addColorStop(0, 'rgba(255,255,255,.42)');
      gradient.addColorStop(.55, 'rgba(235,248,255,.2)');
      gradient.addColorStop(1, 'rgba(255,255,255,0)');
      ctx.scale(1, ry / rx);
      ctx.fillStyle = gradient;
      ctx.beginPath(); ctx.arc(0, 0, rx, 0, Math.PI * 2); ctx.fill();
      ctx.restore();
    }
    const texture = new THREE.CanvasTexture(canvas);
    texture.wrapS = THREE.RepeatWrapping;
    texture.encoding = THREE.sRGBEncoding;
    return texture;
  }

  const oceanMaterial = new THREE.MeshPhysicalMaterial({ color: 0x0b5378, roughness: .36, metalness: .16, clearcoat: .45, clearcoatRoughness: .28, transparent: true, opacity: .9, side: THREE.DoubleSide });
  const ocean = new THREE.Mesh(wedgeGeometry(2.606), oceanMaterial);
  ocean.userData.layer = 0;
  layerGroups[0].group.add(ocean);
  pickMeshes.push(ocean);
  const landTexture = makeLandTexture();
  const landMaterial = new THREE.MeshStandardMaterial({ map: landTexture, color: 0x9bb78a, roughness: .9, transparent: true, opacity: .32, depthWrite: false, side: THREE.DoubleSide });
  const land = new THREE.Mesh(wedgeGeometry(2.614), landMaterial);
  land.userData.layer = 0;
  layerGroups[0].group.add(land);
  pickMeshes.push(land);
  const cloudTexture = makeCloudTexture();
  const cloudMaterial = new THREE.MeshStandardMaterial({ map: cloudTexture, color: 0xe8f7ff, transparent: true, opacity: .26, depthWrite: false, roughness: 1, side: THREE.DoubleSide });
  const clouds = new THREE.Mesh(wedgeGeometry(2.65), cloudMaterial);
  root.add(clouds);
  const atmosphereMaterial = srSubjectGlowMaterial(THREE, 0x49bfff, .72);
  const atmosphere = new THREE.Mesh(wedgeGeometry(2.73), atmosphereMaterial);
  root.add(atmosphere);
  const innerGlow = srSubjectGlowSprite(THREE, 0xff6a24, 2.9, .2);
  root.add(innerGlow);

  const convectionCount = 96;
  const convectionPositions = new Float32Array(convectionCount * 3);
  const convectionColors = new Float32Array(convectionCount * 3);
  const convectionData = [];
  const hot = new THREE.Color(0xffa24a);
  const cool = new THREE.Color(0x63e6ff);
  for (let i = 0; i < convectionCount; i++){
    convectionData.push({ phase: srRnd(i, 821) * Math.PI * 2, lane: srRnd(i, 822) * Math.PI * 2, speed: .12 + srRnd(i, 823) * .16 });
    const color = (i % 2 ? hot : cool).clone();
    convectionColors.set([color.r, color.g, color.b], i * 3);
  }
  const convectionGeometry = new THREE.BufferGeometry();
  convectionGeometry.setAttribute('position', new THREE.BufferAttribute(convectionPositions, 3));
  convectionGeometry.setAttribute('color', new THREE.BufferAttribute(convectionColors, 3));
  const convection = new THREE.Points(convectionGeometry, new THREE.PointsMaterial({ size: .055, vertexColors: true, transparent: true, opacity: .82, blending: THREE.AdditiveBlending, depthWrite: false }));
  root.add(convection);

  const fieldGroup = new THREE.Group();
  fieldGroup.rotation.z = -.19;
  root.add(fieldGroup);
  const fieldMaterials = [];
  [1.45, 1.9, 2.45, 3.1, 3.85].forEach((length, ring) => {
    for (let lane = 0; lane < 8; lane++){
      const phi = lane / 8 * Math.PI * 2 + ring * .13;
      const points = [];
      for (let i = 0; i <= 72; i++){
        const theta = i / 72 * Math.PI;
        const radius = length * Math.pow(Math.sin(theta), 2);
        points.push(new THREE.Vector3(
          radius * Math.sin(theta) * Math.cos(phi),
          radius * Math.cos(theta),
          radius * Math.sin(theta) * Math.sin(phi)
        ));
      }
      const material = new THREE.LineBasicMaterial({ color: lane % 2 ? 0x7dd3fc : 0xa78bfa, transparent: true, opacity: .16, blending: THREE.AdditiveBlending, depthWrite: false });
      fieldMaterials.push(material);
      fieldGroup.add(new THREE.Line(new THREE.BufferGeometry().setFromPoints(points), material));
    }
  });

  const solarCount = 84;
  const solarPositions = new Float32Array(solarCount * 3);
  const solarData = [];
  for (let i = 0; i < solarCount; i++) solarData.push({ phase: srRnd(i, 831), y: (srRnd(i, 832) - .5) * 7.4, z: (srRnd(i, 833) - .5) * 6.2, speed: .1 + srRnd(i, 834) * .11 });
  const solarGeometry = new THREE.BufferGeometry();
  solarGeometry.setAttribute('position', new THREE.BufferAttribute(solarPositions, 3));
  const solarWind = new THREE.Points(solarGeometry, new THREE.PointsMaterial({ color: 0x93c5fd, size: .05, transparent: true, opacity: .72, blending: THREE.AdditiveBlending, depthWrite: false }));
  root.add(solarWind);

  const waveSource = new THREE.Vector3(-1.72, 1.18, .82);
  const waveGroup = new THREE.Group();
  root.add(waveGroup);
  const pWaves = [];
  const sWaves = [];
  for (let i = 0; i < 3; i++){
    const pWave = new THREE.Mesh(new THREE.SphereGeometry(1, 36, 24), srSubjectGlowMaterial(THREE, 0x67e8f9, .52));
    pWave.position.copy(waveSource);
    waveGroup.add(pWave);
    pWaves.push(pWave);
    const sMaterial = new THREE.ShaderMaterial({
      uniforms: { waveColor: { value: new THREE.Color(0xfbbf24) }, waveOpacity: { value: .5 } },
      vertexShader: 'varying vec3 vWorld; varying vec3 vNormal; varying vec3 vView; void main(){ vWorld=(modelMatrix*vec4(position,1.0)).xyz; vNormal=normalize(normalMatrix*normal); vec4 mv=modelViewMatrix*vec4(position,1.0); vView=-mv.xyz; gl_Position=projectionMatrix*mv; }',
      fragmentShader: 'uniform vec3 waveColor; uniform float waveOpacity; varying vec3 vWorld; varying vec3 vNormal; varying vec3 vView; void main(){ if(length(vWorld)<1.38) discard; float rim=pow(1.0-abs(dot(normalize(vNormal),normalize(vView))),2.0); gl_FragColor=vec4(waveColor*(1.0+rim),waveOpacity*(0.18+rim*0.72)); }',
      transparent: true,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      side: THREE.DoubleSide
    });
    const sWave = new THREE.Mesh(new THREE.SphereGeometry(1, 36, 24), sMaterial);
    sWave.position.copy(waveSource);
    waveGroup.add(sWave);
    sWaves.push(sWave);
  }

  const drillGroup = new THREE.Group();
  root.add(drillGroup);
  const drillLineMaterial = new THREE.LineDashedMaterial({ color: 0xfde68a, transparent: true, opacity: .68, dashSize: .09, gapSize: .07 });
  const drillLine = new THREE.Line(new THREE.BufferGeometry().setFromPoints([new THREE.Vector3(), new THREE.Vector3()]), drillLineMaterial);
  drillGroup.add(drillLine);
  const drillMarker = new THREE.Group();
  const drillCore = new THREE.Mesh(new THREE.SphereGeometry(.085, 16, 12), new THREE.MeshBasicMaterial({ color: 0xfff7d6 }));
  const drillBit = new THREE.Mesh(new THREE.ConeGeometry(.095, .28, 16), new THREE.MeshStandardMaterial({ color: 0xfbbf24, emissive: 0x7c2d12, emissiveIntensity: .8, metalness: .72, roughness: .26 }));
  drillBit.position.y = -.16;
  drillMarker.add(drillCore, drillBit);
  drillGroup.add(drillMarker);
  const drillGlow = srSubjectGlowSprite(THREE, 0xfbbf24, .72, .44);
  drillMarker.add(drillGlow);

  function rebuildCut(){
    layerGroups.forEach(layer => {
      replaceGeometry(layer.shell, wedgeGeometry(layer.def.outer));
      const bounds = phiBounds();
      layer.caps.forEach((cap, index) => {
        const geometry = capGeometry(layer.def.inner, layer.def.outer);
        paintCapGeometry(geometry, layer.def);
        replaceGeometry(cap, geometry);
        orientCap(cap, bounds[index]);
      });
    });
    replaceGeometry(ocean, wedgeGeometry(2.606));
    replaceGeometry(land, wedgeGeometry(2.614));
    replaceGeometry(clouds, wedgeGeometry(2.65));
    replaceGeometry(atmosphere, wedgeGeometry(2.73));
    const phi = phiBounds()[0];
    const radial = new THREE.Vector3(-Math.cos(phi), 0, Math.sin(phi));
    const surface = radial.clone().multiplyScalar(earthRadius);
    drillLine.geometry.dispose();
    drillLine.geometry = new THREE.BufferGeometry().setFromPoints([surface, new THREE.Vector3()]);
    drillLine.computeLineDistances();
    drillGroup.userData.radial = radial;
  }
  rebuildCut();

  function cutFacePoint(radius, y){
    const phi = phiBounds()[1];
    const horizontal = Math.sqrt(Math.max(0, radius * radius - y * y));
    return new THREE.Vector3(-Math.cos(phi) * horizontal, y, Math.sin(phi) * horizontal);
  }

  const labels = () => {
    if (mode === 'seismic') return [
      { key: 'energy', point: waveSource.clone(), label: ['Nguồn địa chấn', 'Earthquake source', '震源', '震源', '진원', 'Source sismique'] },
      { key: 'plasma', point: new THREE.Vector3(-2.4, -.4, .3), label: ['Sóng P xuyên lõi', 'P waves cross the core', 'P 波穿过地核', 'P 波は核を通過', 'P파는 핵을 통과', 'Ondes P traversant le noyau'] },
      { key: 'ring', point: new THREE.Vector3(1.4, .5, .6), label: ['Sóng S bị chặn', 'S waves are blocked', 'S 波被阻挡', 'S 波は遮断される', 'S파는 차단됨', 'Ondes S bloquées'] }
    ];
    if (mode === 'magnetic') return [
      { key: 'field', point: new THREE.Vector3(3.4, 1.4, .2), label: ['Đường cảm từ', 'Magnetic field lines', '磁力线', '磁力線', '자기력선', 'Lignes de champ'] },
      { key: 'outerCore', point: new THREE.Vector3(.8, -.5, .4), label: ['Lõi ngoài lỏng', 'Liquid outer core', '液态外核', '液体外核', '액체 외핵', 'Noyau externe liquide'] },
      { key: 'energy', point: new THREE.Vector3(-4.5, 1.8, .4), label: ['Gió Mặt Trời', 'Solar wind', '太阳风', '太陽風', '태양풍', 'Vent solaire'] }
    ];
    return [
      { key: 'crust', point: new THREE.Vector3(-2.15, 1.25, .35), label: ['Vỏ Trái Đất', 'Earth’s crust', '地壳', '地殻', '지각', 'Croûte terrestre'] },
      { key: 'mantle', point: new THREE.Vector3(-1.65, -.85, .4), label: ['Manti', 'Mantle', '地幔', 'マントル', '맨틀', 'Manteau'] },
      { key: 'outerCore', point: cutFacePoint(1.02, -.42), label: ['Lõi ngoài', 'Outer core', '外核', '外核', '외핵', 'Noyau externe'] },
      { key: 'innerCore', point: cutFacePoint(.43, .08), label: ['Lõi trong', 'Inner core', '内核', '内核', '내핵', 'Noyau interne'] }
    ];
  };

  function update(time, state, delta, controls){
    const t = time * .001;
    const values = state.displayParams || state.params;
    const depth = clamp(srNum(values[0], 100), 0, 6371);
    const gradient = clamp(srNum(values[1], 25), 10, 40);
    const blend = 1 - Math.exp(-Math.max(0, delta) / 120);
    cloudTexture.offset.x = t * .006;
    cloudMaterial.opacity += ((mode === 'structure' ? .26 : .16) - cloudMaterial.opacity) * blend;
    landMaterial.opacity += ((mode === 'structure' ? .32 : .22) - landMaterial.opacity) * blend;
    atmosphereMaterial.uniforms.glowOpacity.value = .58 + Math.sin(t * .45) * .06;
    innerGlow.material.opacity = (mode === 'magnetic' ? .26 : .15) + Math.sin(t * 1.2) * .025;
    layerGroups.forEach((layer, index) => {
      const active = index === selected || index === hovered;
      const targetX = index === selected ? .2 : 0;
      layer.group.position.x += (targetX - layer.group.position.x) * blend;
      const targetScale = index === selected ? 1.025 : 1;
      const scale = layer.group.scale.x + (targetScale - layer.group.scale.x) * blend;
      layer.group.scale.setScalar(scale);
      const baseGlow = index === 3 ? 1.25 : index === 2 ? .72 : .18;
      const targetGlow = baseGlow + (active ? .48 : 0) + (index === 2 ? gradient / 160 : 0);
      layer.material.emissiveIntensity += (targetGlow - layer.material.emissiveIntensity) * blend;
      layer.capMaterial.emissiveIntensity += (targetGlow - layer.capMaterial.emissiveIntensity) * blend;
    });
    convection.visible = mode === 'structure';
    convectionData.forEach((particle, index) => {
      const phase = particle.phase + t * particle.speed * (.65 + gradient / 40);
      const radius = 1.87 + Math.cos(phase) * .43;
      convectionPositions[index * 3] = Math.cos(particle.lane) * radius + Math.cos(phase) * .12;
      convectionPositions[index * 3 + 1] = Math.sin(phase) * 1.32;
      convectionPositions[index * 3 + 2] = Math.sin(particle.lane) * radius + Math.sin(phase) * .12;
    });
    convectionGeometry.attributes.position.needsUpdate = true;
    fieldGroup.visible = mode !== 'seismic';
    fieldMaterials.forEach((material, index) => {
      const target = mode === 'magnetic' ? .46 + (index % 3) * .06 : .1 + (index % 3) * .018;
      material.opacity += (target - material.opacity) * blend;
    });
    fieldGroup.rotation.y = t * .018;
    solarWind.visible = mode === 'magnetic';
    solarData.forEach((particle, index) => {
      const phase = srFract(particle.phase + t * particle.speed);
      let x = -8.5 + phase * 14;
      let y = particle.y, z = particle.z;
      const radial = Math.hypot(y, z);
      if (x > -4.2 && x < 3.8 && radial < 3.4){
        const deflection = Math.sin((x + 4.2) / 8 * Math.PI) * (3.4 - radial);
        y += y / Math.max(.2, radial) * deflection;
        z += z / Math.max(.2, radial) * deflection;
      }
      solarPositions[index * 3] = x;
      solarPositions[index * 3 + 1] = y;
      solarPositions[index * 3 + 2] = z;
    });
    solarGeometry.attributes.position.needsUpdate = true;
    waveGroup.visible = mode === 'seismic';
    pWaves.forEach((wave, index) => {
      const phase = srFract(t * .16 + index / 3);
      wave.scale.setScalar(.15 + phase * 5.8);
      wave.material.uniforms.glowOpacity.value = (1 - phase) * .55;
    });
    sWaves.forEach((wave, index) => {
      const phase = srFract(t * .12 + index / 3);
      wave.scale.setScalar(.15 + phase * 4.6);
      wave.material.uniforms.waveOpacity.value = (1 - phase) * .56;
    });
    const radial = drillGroup.userData.radial || new THREE.Vector3(1, 0, 0);
    const markerRadius = earthRadius * (1 - depth / 6371);
    drillMarker.position.copy(radial).multiplyScalar(markerRadius);
    drillBit.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), radial.clone().negate());
    drillMarker.scale.setScalar(1 + Math.sin(t * 2.4) * .08);
    srSubjectCamera(THREE, camera, controls, 9.2 * controls.zoom);
  }

  function setMode(next){
    mode = ['structure', 'seismic', 'magnetic'].includes(next) ? next : 'structure';
  }
  function setCut(next){
    cut = clamp(srNum(next, cut), .125, .5);
    rebuildCut();
  }
  function setSelected(index){
    selected = clamp(Math.round(srNum(index, -1)), -1, 3);
  }
  function setHovered(index){
    hovered = clamp(Math.round(srNum(index, -1)), -1, 3);
  }
  function pick(clientX, clientY){
    const rect = renderer.domElement.getBoundingClientRect();
    if (!rect.width || !rect.height) return -1;
    const pointer = new THREE.Vector2((clientX - rect.left) / rect.width * 2 - 1, -(clientY - rect.top) / rect.height * 2 + 1);
    const raycaster = new THREE.Raycaster();
    raycaster.setFromCamera(pointer, camera);
    const hit = raycaster.intersectObjects(pickMeshes, false)[0];
    return hit ? hit.object.userData.layer : -1;
  }

  setMode(mode);
  return { scene, camera, renderer, update, labels, setMode, setCut, setSelected, setHovered, pick, dispose: () => srDisposeSubjectScene(scene) };
}


Object.assign(window, {
  buildEarthLesson3DScene,
  srBuildEarthLayersScene
});
