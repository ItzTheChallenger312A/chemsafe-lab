'use strict';

(function (global) {
  // Coordinates mapped from Blender (X_three = X_b, Y_three = Z_b, Z_three = -Y_b)
  const HUB_POINT = { x: 0, y: 1.75, z: -1.0, yaw: 0, pitch: 0 };

  const ROOM_PATHS = {
    home: {
      label: 'Hallway trung tâm',
      waypoints: [
        { x: 0, y: 1.66, z: 4.45, yaw: 0, pitch: 0.005 }
      ]
    },
    chemistry: {
      label: 'Phòng Hóa học (Bên trái)',
      waypoints: [
        { x: 0, y: 1.75, z: -1.0, yaw: Math.PI / 2, pitch: -0.04 },
        { x: -5.4, y: 1.80, z: -1.35, yaw: Math.PI / 2 + 0.14, pitch: -0.10 }
      ]
    },
    earth: {
      label: 'Phòng mô phỏng (Bên phải)',
      waypoints: [
        { x: 0, y: 1.75, z: -1.0, yaw: -Math.PI / 2, pitch: -0.02 },
        { x: 4.15, y: 1.75, z: -0.95, yaw: -Math.PI / 2 - 0.14, pitch: -0.02 },
        { x: 4.95, y: 1.84, z: 0.20, yaw: -Math.PI / 2, pitch: -0.04 }
      ]
    },
    astronomy: {
      label: 'Đài quan sát (Tầng trên)',
      waypoints: [
        { x: -1.85, y: 1.85, z: -7.5, yaw: 0, pitch: 0.28 },
        { x: -1.85, y: 6.22, z: -16.1, yaw: -0.15, pitch: -0.02 },
        { x: -0.15, y: 6.20, z: -17.05, yaw: -0.05, pitch: -0.025 }
      ]
    },
    nuclear: {
      label: 'Buồng Hạt nhân (Tầng hầm)',
      waypoints: [
        { x: 1.85, y: 1.75, z: -7.5, yaw: 0, pitch: -0.32 },
        { x: 1.85, y: -2.75, z: -16.2, yaw: 0.25, pitch: -0.03 },
        { x: 0, y: -2.62, z: -19.2, yaw: 0, pitch: -0.02 },
        { x: -0.35, y: -2.38, z: -22.25, yaw: -0.07, pitch: 0.02 }
      ]
    }
  };

  const WALK_SPEED = 3.6;   // meters per second (natural brisk indoor walk)
  const SPRING_STIFFNESS = 14.0;
  const SPRING_DAMPING = 7.6;

  function shortestAngleDiff(from, to) {
    let d = ((to - from + Math.PI) % (Math.PI * 2)) - Math.PI;
    if (d < -Math.PI) d += Math.PI * 2;
    return d;
  }

  let renderer = null;
  let scene = null;
  let camera = null;
  let initialized = false;
  let webglReady = false;
  let lastFrameTime = 0;
  let backdropDirty = true;

  const camState = {
    x: 0,
    y: 1.66,
    z: 4.45,
    yaw: 0,
    yawVel: 0,
    lockedTravelYaw: null,
    pitch: 0.005,
    roll: 0,
    stepDist: 0,
    queue: [],
    currentRoom: 'home',
    onArrived: null,
    mouseX: 0,
    mouseY: 0
  };

  const animRefs = {
    astroGroup: null,
    astroGalaxy: null,
    sun: null,
    sunCorona: null,
    solarGroup: null,
    planets: [],
    earthMoon: null,
    bhDisk: null,
    bhPhotonHalo: null,
    globe: null,
    earthHoloGroup: null,
    earthHoloSub: null,
    physicsHoloSub: null,
    biologyHoloSub: null,
    holoMode: 'earth',
    holoTransition: 1,
    earthHoloGlobe: null,
    earthWireCage: null,
    earthMagGroup: null,
    earthBaseDisc: null,
    earthBeamCone: null,
    earthSeismicRings: [],
    physicsWaveBeadsE: [],
    physicsWaveBeadsB: [],
    physicsWaveCurveE: null,
    physicsWaveCurveB: null,
    physicsElectrons: [],
    physicsHoloRings: [],
    physicsGyroGroup: null,
    physicsPrismGroup: null,
    biologyDnaGroup: null,
    biologyPolymeraseRing: null,
    biologyNucleotides: [],
    biologyBioRings: [],
    biologyCellAura: null,
    tokamak: null,
    nucTurbine: null,
    nucControlRods: null,
    nucControlRodBaseY: -1.55,
    nucCoreLight: null,
    chemLiquid: null,
    chemStirBar: null,
    flameInner: null,
    flameOuter: null,
    chemGlowLight: null,
    bunsenLight: null,
    bubbleSystem: null,
    doors: []
  };

  function makeCanvasTex(THREE, w, h, drawFn) {
    const c = document.createElement('canvas');
    c.width = w;
    c.height = h;
    const ctx = c.getContext('2d');
    if (ctx) drawFn(ctx, w, h);
    const tex = new THREE.CanvasTexture(c);
    if (THREE.SRGBColorSpace) tex.colorSpace = THREE.SRGBColorSpace;
    tex.needsUpdate = true;
    return tex;
  }

  function buildLabEnvironment(THREE, targetRenderer) {
    if (!THREE.PMREMGenerator) return null;
    const pmrem = new THREE.PMREMGenerator(targetRenderer);
    pmrem.compileEquirectangularShader();
    const envScene = new THREE.Scene();

    // Overhead crisp white rectangular light panels (cast clean rectangular reflections on floor, glass, and steel)
    const envSkyTex = makeCanvasTex(THREE, 512, 256, (ctx, w, h) => {
      const g = ctx.createLinearGradient(0, 0, 0, h);
      g.addColorStop(0, '#1c2229');
      g.addColorStop(0.24, '#2a333d');
      g.addColorStop(0.45, '#7e8c99');
      g.addColorStop(0.52, '#5c6b78');
      g.addColorStop(0.72, '#163d52');
      g.addColorStop(1, '#0d2636');
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, w, h);

      // Elongated soft rectangular ceiling troffers (no circular point glare on floor)
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(w * 0.22, h * 0.08, w * 0.16, h * 0.12);
      ctx.fillRect(w * 0.62, h * 0.08, w * 0.16, h * 0.12);
      ctx.fillStyle = 'rgba(241, 248, 255, 0.92)';
      ctx.fillRect(w * 0.41, h * 0.04, w * 0.18, h * 0.16);
      ctx.fillStyle = 'rgba(218, 232, 244, 0.45)';
      ctx.fillRect(w * 0.04, h * 0.36, w * 0.14, h * 0.16);
      ctx.fillRect(w * 0.82, h * 0.36, w * 0.14, h * 0.16);
    });
    const envSphere = new THREE.Mesh(
      new THREE.SphereGeometry(14, 16, 12),
      new THREE.MeshBasicMaterial({ map: envSkyTex, side: THREE.BackSide })
    );
    envScene.add(envSphere);

    const rt = pmrem.fromScene(envScene, 0.04);
    pmrem.dispose();
    return rt.texture;
  }

  function setupLights(THREE, targetScene) {
    const hemi = new THREE.HemisphereLight(0xf4f8fc, 0x1e3848, 1.32);
    targetScene.add(hemi);

    // Subtle directional architectural fill so cinderblock normal maps & door bevels read crisply without floor point hotspots
    const hallDir = new THREE.DirectionalLight(0xf8fbff, 0.82);
    hallDir.position.set(1.2, 8.0, 4.5);
    hallDir.target.position.set(0.0, 0.5, -4.0);
    targetScene.add(hallDir);
    targetScene.add(hallDir.target);

    const hallFill = new THREE.DirectionalLight(0xeef5fc, 0.44);
    hallFill.position.set(-1.5, 6.0, 3.0);
    hallFill.target.position.set(0.0, 1.2, -5.0);
    targetScene.add(hallFill);
    targetScene.add(hallFill.target);

    // Chemistry workbench directional key light
    const chemKey = new THREE.DirectionalLight(0xf6faff, 1.25);
    chemKey.position.set(-7.5, 4.3, 1.2);
    chemKey.target.position.set(-9.2, 0.9, -1.0);
    targetScene.add(chemKey);
    targetScene.add(chemKey.target);

    // Local luminous glow from Main Reaction Beaker onto speckled granite benchtop
    const beakerGlow = new THREE.PointLight(0x22d3ee, 2.6, 4.2, 1.6);
    beakerGlow.position.set(-7.67, 1.32, -0.42);
    targetScene.add(beakerGlow);
    animRefs.chemGlowLight = beakerGlow;

    // Local luminous Cherenkov blue glow inside cutaway Reactor Core
    const nucCoreLight = new THREE.PointLight(0x0ea5e9, 5.8, 10.5, 1.5);
    nucCoreLight.position.set(0.35, -1.95, -30.2);
    targetScene.add(nucCoreLight);
    animRefs.nucCoreLight = nucCoreLight;

    const lights = [
      // Stairwell upper bright landing & warm-white basement stairwell visibility
      { pos: [-1.85, 7.6, -15.0], color: 0xffffff, intensity: 7.5, dist: 15, decay: 1.2 },
      { pos: [1.85, -1.1, -14.2], color: 0xfff5e4, intensity: 5.5, dist: 13, decay: 1.3 },
      // Chemistry lab interior neutral crisp white lighting
      { pos: [-9.8, 4.25, -1.8], color: 0xf5f9fd, intensity: 5.8, dist: 18, decay: 1.4 },
      { pos: [-13.2, 4.25, 1.2], color: 0xf1f6fb, intensity: 5.4, dist: 18, decay: 1.4 },
      // Earth / Simulation lab interior: crisp neutral light near desk/chair + cyan accent over hologram well
      { pos: [8.0, 4.1, -4.6], color: 0xf4f8fc, intensity: 5.6, dist: 16, decay: 1.3 },
      { pos: [10.6, 3.6, 0.2], color: 0xbef0fc, intensity: 5.4, dist: 18, decay: 1.3 },
      // Observatory & Nuclear bay lights (high ceiling placement for crisp industrial highlights)
      { pos: [0.45, 6.2, -24.0], color: 0xffc46b, intensity: 9.5, dist: 15, decay: 1.3 },
      { pos: [0, -0.5, -19.0], color: 0xf8fafc, intensity: 4.8, dist: 16, decay: 1.4 },
      { pos: [0.35, 1.85, -29.2], color: 0xedf4fa, intensity: 8.8, dist: 28, decay: 1.3 }
    ];

    lights.forEach((cfg) => {
      const pt = new THREE.PointLight(cfg.color, cfg.intensity, cfg.dist, cfg.decay ?? 1.3);
      pt.position.set(cfg.pos[0], cfg.pos[1], cfg.pos[2]);
      targetScene.add(pt);
    });
  }

  function updateHudStatus() {
    const moving = camState.queue.length > 0;
    global.dispatchEvent(new CustomEvent('omnilab:roomchange', { detail: { room: camState.currentRoom, moving } }));
  }

  function finishArrival() {
    document.body.classList.remove('is-walking');
    updateHudStatus();
    if (typeof camState.onArrived === 'function') {
      const cb = camState.onArrived;
      camState.onArrived = null;
      cb();
    }
  }

  function stepWalkQueue(stepDt) {
    if (camState.queue.length === 0) {
      camState.yawVel = 0;
      camState.roll += (0 - camState.roll) * (1 - Math.exp(-8 * stepDt));
      return false;
    }

    let isMoving = false;
    let remaining = Math.min(0.28, Math.max(0.001, stepDt));
    while (remaining > 0.0001 && camState.queue.length > 0) {
      const slice = Math.min(0.035, remaining);
      remaining -= slice;
      isMoving = true;
      const target = camState.queue[0];
      const dx = target.x - camState.x;
      const dy = target.y - camState.y;
      const dz = target.z - camState.z;
      const dist = Math.hypot(dx, dy, dz);

      let desiredYaw = target.yaw;
      if (target.autoFace) {
        if (dist > 0.55) {
          desiredYaw = Math.atan2(-dx, -dz);
          camState.lockedTravelYaw = desiredYaw;
        } else if (camState.lockedTravelYaw !== null) {
          desiredYaw = camState.lockedTravelYaw;
        }
      } else {
        camState.lockedTravelYaw = null;
      }

      const yawDiff = shortestAngleDiff(camState.yaw, desiredYaw);
      const pitchDiff = target.pitch - camState.pitch;

      const yawAccel = yawDiff * SPRING_STIFFNESS - camState.yawVel * SPRING_DAMPING;
      camState.yawVel += yawAccel * slice;
      camState.yaw += camState.yawVel * slice;

      const targetRoll = Math.max(-0.024, Math.min(0.024, camState.yawVel * 0.012));
      camState.roll += (targetRoll - camState.roll) * (1 - Math.exp(-8 * slice));

      const turnBrake = Math.max(0.25, Math.cos(Math.min(Math.PI * 0.48, Math.abs(yawDiff) * 0.75)));
      const glideSpeed = document.body.classList.contains('home-observing') ? WALK_SPEED : WALK_SPEED * 4;
      const maxMove = glideSpeed * turnBrake * slice;
      if (dist > 0.001) {
        const moveRatio = Math.min(1, maxMove / dist);
        camState.x += dx * moveRatio;
        camState.y += dy * moveRatio;
        camState.z += dz * moveRatio;
        camState.stepDist += dist * moveRatio;
      }

      camState.pitch += pitchDiff * (1 - Math.exp(-5.0 * slice));

      const isFinalStop = camState.queue.length === 1 && !target.autoFace;
      const distThreshold = isFinalStop ? 0.08 : 0.45;
      const yawSettled = !isFinalStop || (Math.abs(yawDiff) < 0.02 && Math.abs(camState.yawVel) < 0.06);

      if (dist <= distThreshold && yawSettled) {
        camState.lockedTravelYaw = null;
        if (isFinalStop) {
          camState.x = target.x;
          camState.y = target.y;
          camState.z = target.z;
          camState.yaw = desiredYaw;
          camState.yawVel = 0;
          camState.pitch = target.pitch;
        }
        camState.queue.shift();
        if (camState.queue.length === 0) {
          camState.yawVel = 0;
          finishArrival();
          break;
        }
      }
    }
    return isMoving;
  }

  function stepCamera(timeSec, dt, walkDt = dt) {
    const isMoving = stepWalkQueue(walkDt);

    if (camera) {
      // Natural human footstep bobbing while walking vs subtle idle breathing (zero bob in reduced motion)
      const reduceMotion = document.body.classList.contains('reduce-motion');
      const walkBobY = isMoving ? Math.sin(camState.stepDist * 3.8) * 0.038 : (reduceMotion ? 0 : Math.sin(timeSec * 1.2) * 0.008);
      const walkSwayX = isMoving ? Math.cos(camState.stepDist * 1.9) * 0.012 : 0;

      camera.position.set(camState.x + walkSwayX, camState.y + walkBobY, camState.z);
      camera.rotation.order = 'YXZ';
      camera.rotation.y = camState.yaw - camState.mouseX * 0.06;
      camera.rotation.x = camState.pitch - camState.mouseY * 0.04;
      camera.rotation.z = camState.roll;
    }

    // Proximity-triggered pneumatic sliding doors
    if (animRefs.doors && animRefs.doors.length) {
      const doorLerp = 1 - Math.exp(-5.4 * dt);
      for (let i = 0; i < animRefs.doors.length; i++) {
        const d = animRefs.doors[i];
        const dx = camState.x - d.tx;
        const dy = camState.y - d.ty;
        const dz = camState.z - d.tz;
        const distSq = dx * dx + dy * dy + dz * dz;
        const shouldOpen = distSq < 22.5 || (camState.currentRoom === d.room && distSq < 42.25);
        const target = shouldOpen ? 1 : 0;
        d.open += (target - d.open) * doorLerp;
        if (Math.abs(d.open - target) < 0.001) d.open = target;
        // Smooth ease-out pneumatic curve
        const t = d.open;
        const eased = 1 - Math.pow(1 - t, 2.2);
        if (d.axis === 'z') {
          if (d.leafA) d.leafA.position.z = d.baseA + eased * d.travelA;
          if (d.leafB) d.leafB.position.z = d.baseB + eased * d.travelB;
        } else {
          if (d.leafA) d.leafA.position.x = d.baseA + eased * d.travelA;
          if (d.leafB) d.leafB.position.x = d.baseB + eased * d.travelB;
        }
      }
    }

    // Simulation Room 3D Hologram Suite (Earth / Physics / Biology, culled outside right wing)
    const inEarthRoom = camState.x > 2.2 || camState.currentRoom === 'earth';
    if (animRefs.earthHoloGroup) {
      animRefs.earthHoloGroup.visible = inEarthRoom;
    }
    if (inEarthRoom) {
      const mode = animRefs.holoMode || 'earth';
      const reduceMotion = document.body.classList.contains('reduce-motion');
      animRefs.holoTransition = reduceMotion ? 1 : Math.min(1, (animRefs.holoTransition || 0) + dt * 3.8);
      const easeScale = reduceMotion ? 1 : (0.72 + 0.28 * (1 - Math.pow(1 - animRefs.holoTransition, 3)));

      if (animRefs.earthBaseDisc) animRefs.earthBaseDisc.rotation.z = timeSec * 0.25;

      if (animRefs.earthHoloSub) {
        animRefs.earthHoloSub.visible = mode === 'earth';
        if (mode === 'earth') animRefs.earthHoloSub.scale.setScalar(easeScale);
      }
      if (animRefs.physicsHoloSub) {
        animRefs.physicsHoloSub.visible = mode === 'physics';
        if (mode === 'physics') animRefs.physicsHoloSub.scale.setScalar(easeScale);
      }
      if (animRefs.biologyHoloSub) {
        animRefs.biologyHoloSub.visible = mode === 'biology';
        if (mode === 'biology') animRefs.biologyHoloSub.scale.setScalar(easeScale);
      }

      if (mode === 'earth') {
        if (animRefs.earthHoloGlobe) {
          animRefs.earthHoloGlobe.rotation.y = Math.sin(timeSec * 0.36) * 0.52;
        }
        if (animRefs.earthWireCage) animRefs.earthWireCage.rotation.y = timeSec * 0.22;
        if (animRefs.earthMagGroup) animRefs.earthMagGroup.rotation.y = -timeSec * 0.18;
        if (animRefs.earthSeismicRings.length) {
          for (let i = 0; i < animRefs.earthSeismicRings.length; i++) {
            const rObj = animRefs.earthSeismicRings[i];
            const phase = (timeSec * 0.42 + i * 0.5) % 1;
            const sc = 0.25 + phase * 1.15;
            rObj.scale.setScalar(sc);
            rObj.material.opacity = (1 - phase) * 0.72;
          }
        }
      } else if (mode === 'physics') {
        if (animRefs.physicsGyroGroup) {
          animRefs.physicsGyroGroup.rotation.y = timeSec * 0.42;
        }
        animRefs.physicsHoloRings.forEach((ring, idx) => {
          ring.rotation.x += dt * (0.55 + idx * 0.22);
          ring.rotation.y += dt * (0.38 - idx * 0.16);
        });
        animRefs.physicsElectrons.forEach((el, idx) => {
          const ang = timeSec * (1.8 + idx * 0.45) + idx * 2.1;
          const r = 0.64 + idx * 0.22;
          const tiltX = idx === 0 ? 0.45 : idx === 1 ? -0.62 : 0.18;
          const tiltZ = idx === 0 ? 0.25 : idx === 1 ? 0.42 : -0.78;
          const lx = Math.cos(ang) * r;
          const ly = Math.sin(ang) * r * Math.cos(tiltX);
          const lz = Math.sin(ang) * r * Math.sin(tiltX) + Math.cos(ang) * r * Math.sin(tiltZ) * 0.25;
          el.position.set(lx, ly, lz);
        });
        if (animRefs.physicsPrismGroup) {
          animRefs.physicsPrismGroup.rotation.y = Math.sin(timeSec * 0.65) * 0.24 - 0.2;
          animRefs.physicsPrismGroup.position.y = Math.sin(timeSec * 1.1) * 0.04;
        }
        const count = animRefs.physicsWaveBeadsE.length;
        const posE = animRefs.physicsWaveCurveE?.geometry?.attributes?.position;
        const posB = animRefs.physicsWaveCurveB?.geometry?.attributes?.position;
        for (let i = 0; i < count; i++) {
          const u = count > 1 ? i / (count - 1) : 0.5;
          const z = -1.15 + u * 2.3;
          const phase = u * Math.PI * 3.4 - timeSec * 3.8;
          const amp = Math.sin(u * Math.PI) * 0.44 + 0.05;
          const eVal = Math.sin(phase) * amp;
          const bVal = Math.sin(phase) * amp;
          const eBead = animRefs.physicsWaveBeadsE[i];
          const bBead = animRefs.physicsWaveBeadsB[i];
          if (eBead) eBead.position.set(0, eVal, z);
          if (bBead) bBead.position.set(bVal, 0, z);
          if (posE) posE.setXYZ(i, 0, eVal, z);
          if (posB) posB.setXYZ(i, bVal, 0, z);
        }
        if (posE) posE.needsUpdate = true;
        if (posB) posB.needsUpdate = true;
      } else if (mode === 'biology') {
        if (animRefs.biologyDnaGroup) {
          animRefs.biologyDnaGroup.rotation.y = timeSec * 0.46;
        }
        if (animRefs.biologyPolymeraseRing) {
          animRefs.biologyPolymeraseRing.position.y = Math.sin(timeSec * 0.72) * 0.56;
          animRefs.biologyPolymeraseRing.rotation.y = timeSec * 1.1;
        }
        if (animRefs.biologyCellAura) {
          animRefs.biologyCellAura.rotation.y = -timeSec * 0.14;
          const pulse = 1 + Math.sin(timeSec * 1.3) * 0.035;
          animRefs.biologyCellAura.scale.setScalar(pulse);
        }
        animRefs.biologyNucleotides.forEach((nuc, idx) => {
          const ang = timeSec * 0.52 + idx * ((Math.PI * 2) / 3);
          const rad = 0.96;
          nuc.position.set(
            Math.cos(ang) * rad,
            Math.sin(timeSec * 0.9 + idx * 2.1) * 0.24,
            Math.sin(ang) * rad
          );
          nuc.rotation.y = -ang + timeSec * 0.7;
          nuc.rotation.z = Math.sin(timeSec * 0.6 + idx) * 0.25;
        });
        animRefs.biologyBioRings.forEach((ring, idx) => {
          ring.rotation.z = timeSec * (idx % 2 === 0 ? 0.32 : -0.26);
        });
      }
    }

    // Nuclear SMR Power Plant animations (culled when outside Basement Nuclear zone)
    const inNucRoom = camState.y < -0.9 || camState.currentRoom === 'nuclear';
    if (inNucRoom) {
      if (animRefs.nucTurbine) animRefs.nucTurbine.rotation.x = timeSec * 5.2;
      if (animRefs.nucControlRods) {
        animRefs.nucControlRods.position.y = animRefs.nucControlRodBaseY + Math.sin(timeSec * 0.55) * 0.14;
      }
      if (animRefs.nucCoreLight) {
        animRefs.nucCoreLight.intensity = 5.8 + Math.sin(timeSec * 2.4) * 0.8;
      }
      if (animRefs.tokamak) animRefs.tokamak.rotation.y = timeSec * 0.75;
    }

    // Observatory Milky Way, Gargantua Black Hole & Tilted Solar System animations (culled when outside Observatory)
    const inAstroRoom = camState.y > 3.2 || camState.currentRoom === 'astronomy';
    if (animRefs.astroGroup) {
      animRefs.astroGroup.visible = inAstroRoom;
    }
    if (inAstroRoom) {
      if (animRefs.sun) animRefs.sun.rotation.y = timeSec * 0.35;
      if (animRefs.astroGalaxy) animRefs.astroGalaxy.rotation.z = timeSec * 0.14;
      if (animRefs.sunCorona && camera) animRefs.sunCorona.quaternion.copy(camera.quaternion);
      if (animRefs.bhPhotonHalo && camera) animRefs.bhPhotonHalo.quaternion.copy(camera.quaternion);
      if (animRefs.bhDisk) animRefs.bhDisk.rotation.z = timeSec * 0.55;

      const list = animRefs.planets;
      for (let i = 0; i < list.length; i++) {
        const p = list[i];
        const ang = p.phase + timeSec * p.speed;
        const px = (p.cx || 0) + Math.cos(ang) * p.a;
        const pz = -Math.sin(ang) * p.b;
        p.mesh.position.set(px, p.yOffset || 0, pz);
        p.mesh.rotation.y = timeSec * p.spin;
        if (p.isEarth && animRefs.earthMoon) {
          const am = timeSec * 2.9;
          animRefs.earthMoon.position.set(px + Math.cos(am) * 0.17, (p.yOffset || 0) + Math.sin(am) * 0.03, pz - Math.sin(am) * 0.17);
        }
      }
    }

    const inChemRoom = camState.x < -2.2 || camState.currentRoom === 'chemistry';

    if (inChemRoom) {
      // 1. Magnetic stir bar spinning rapidly flat on beaker floor around world Y axis
      if (animRefs.chemStirBar && global.THREE) {
        if (!animRefs.worldUp) animRefs.worldUp = new global.THREE.Vector3(0, 1, 0);
        animRefs.chemStirBar.rotateOnWorldAxis(animRefs.worldUp, dt * 14.0);
      }

      // 2. Subtle liquid vortex pulse & beaker glow breathing
      if (animRefs.chemLiquid) {
        const wave = 1 + Math.sin(timeSec * 4.5) * 0.015;
        animRefs.chemLiquid.scale.set(1, wave, 1);
      }
      if (animRefs.chemGlowLight) {
        animRefs.chemGlowLight.intensity = 3.8 + Math.sin(timeSec * 5.2) * 0.4;
      }

      // 3. Flickering Bunsen burner flame
      if (animRefs.flameInner && animRefs.flameOuter) {
        const flick = 1 + Math.sin(timeSec * 20.0) * 0.07;
        animRefs.flameInner.scale.set(1, flick, 1);
        animRefs.flameOuter.scale.set(1, flick * 1.03, 1);
      }
    }

    // 4. Update rising 3D bubbles ONLY when near/inside Chemistry Lab (cull otherwise)
    if (animRefs.bubbleSystem) {
      const { mesh, particles, dummy } = animRefs.bubbleSystem;
      mesh.visible = inChemRoom;
      if (inChemRoom) {
        const activeCount = mesh.count;
        for (let i = 0; i < activeCount; i++) {
          const p = particles[i];
          p.progress += p.speed * dt;
          if (p.progress >= 1) {
            p.progress -= 1;
            p.angle = Math.random() * Math.PI * 2;
            p.radius = p.maxRadius * (0.18 + Math.random() * 0.75);
          }
          const swirl = p.swirlSpeed ? timeSec * p.swirlSpeed + p.angle : p.angle;
          const r = p.radius * (p.taperTop ? (1 - p.progress * 0.45) : 1);
          dummy.position.set(
            p.cx + Math.cos(swirl) * r,
            p.yMin + p.progress * p.height,
            p.cz + Math.sin(swirl) * r
          );
          dummy.scale.setScalar(p.size * (0.7 + p.progress * 0.45));
          dummy.updateMatrix();
          mesh.setMatrixAt(i, dummy.matrix);
        }
        mesh.instanceMatrix.needsUpdate = true;
      }
    }
  }

  function createAstroCelestialSuite(THREE, targetScene) {
    const astroGroup = new THREE.Group();
    astroGroup.name = 'Astro_CelestialSuite';
    astroGroup.visible = false;
    targetScene.add(astroGroup);
    animRefs.astroGroup = astroGroup;

    // 1. Milky Way Panoramic Sky Dome (2048x1024 for pinpoint sharp stars + galactic core)
    const skyTex = makeCanvasTex(THREE, 2048, 1024, (ctx, w, h) => {
      const bg = ctx.createLinearGradient(0, 0, 0, h);
      bg.addColorStop(0, '#02040a');
      bg.addColorStop(0.55, '#060c1c');
      bg.addColorStop(1, '#030710');
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, w, h);

      // Diagonal Milky Way galactic lane sweeping behind telescope and toward Black Hole
      ctx.save();
      ctx.translate(w * 0.50, h * 0.44);
      ctx.rotate(-0.48);
      const neb = ctx.createRadialGradient(0, 0, 20, 0, 0, 640);
      neb.addColorStop(0, 'rgba(255, 224, 185, 0.52)');
      neb.addColorStop(0.26, 'rgba(232, 168, 198, 0.32)');
      neb.addColorStop(0.55, 'rgba(84, 146, 232, 0.18)');
      neb.addColorStop(1, 'rgba(3, 7, 16, 0)');
      ctx.scale(1.68, 0.34);
      ctx.fillStyle = neb;
      ctx.beginPath();
      ctx.arc(0, 0, 640, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();

      // Cosmic dust clouds along band
      let seed = 1337;
      const rand = () => {
        seed = (seed * 16807) % 2147483647;
        return (seed - 1) / 2147483646;
      };
      for (let i = 0; i < 65; i++) {
        const t = (rand() - 0.5) * 0.58;
        const bx = w * (0.50 + t);
        const by = h * (0.44 - t * 0.94) + (rand() - 0.5) * 120;
        const r = 42 + rand() * 96;
        const g = ctx.createRadialGradient(bx, by, 4, bx, by, r);
        const warm = rand() > 0.42;
        g.addColorStop(0, warm ? 'rgba(249, 178, 132, 0.15)' : 'rgba(96, 165, 250, 0.15)');
        g.addColorStop(1, 'rgba(0,0,0,0)');
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.arc(bx, by, r, 0, Math.PI * 2);
        ctx.fill();
      }
      // Dark interstellar dust rift along galactic core spine
      for (let i = 0; i < 36; i++) {
        const t = (rand() - 0.5) * 0.50;
        const rx = w * (0.50 + t);
        const ry = h * (0.44 - t * 0.94) + (rand() - 0.5) * 32;
        const r = 24 + rand() * 48;
        const g = ctx.createRadialGradient(rx, ry, 2, rx, ry, r);
        g.addColorStop(0, 'rgba(2, 5, 12, 0.52)');
        g.addColorStop(1, 'rgba(2, 5, 12, 0)');
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.arc(rx, ry, r, 0, Math.PI * 2);
        ctx.fill();
      }

      // Pinpoint crisp starfield (fine sub-pixel dots + clustered stars inside Milky Way)
      const starColors = ['#ffffff', '#dbeafe', '#fde68a', '#bae6fd', '#fed7aa'];
      for (let i = 0; i < 2400; i++) {
        const inBand = i < 1100;
        let x, y;
        if (inBand) {
          const t = (rand() - 0.5) * 0.65;
          x = w * (0.50 + t);
          y = h * (0.44 - t * 0.94) + (rand() + rand() - 1) * 140;
        } else {
          x = rand() * w;
          y = rand() * h;
        }
        ctx.globalAlpha = 0.45 + rand() * 0.55;
        ctx.fillStyle = starColors[i % starColors.length];
        if (rand() < 0.025) {
          ctx.fillRect(x - 1, y - 1, 2.2, 2.2);
        } else {
          const s = 0.8 + rand() * 0.7;
          ctx.fillRect(x, y, s, s);
        }
      }
      ctx.globalAlpha = 1;
    });
    const skyDome = new THREE.Mesh(
      new THREE.SphereGeometry(16.5, 32, 18, 0, Math.PI * 2, 0, Math.PI * 0.62),
      new THREE.MeshBasicMaterial({ map: skyTex, side: THREE.BackSide, fog: false, depthWrite: false })
    );
    skyDome.position.set(0, 4.2, -23.8);
    skyDome.rotation.y = Math.PI * 0.5;
    astroGroup.add(skyDome);

    // 2. Gargantua Black Hole (angled accretion disk opening gracefully toward viewer)
    const bhGroup = new THREE.Group();
    bhGroup.position.set(6.2, 10.6, -31.2);
    astroGroup.add(bhGroup);

    const bhCore = new THREE.Mesh(
      new THREE.SphereGeometry(0.76, 24, 16),
      new THREE.MeshBasicMaterial({ color: 0x000000, fog: false })
    );
    bhGroup.add(bhCore);

    const photonTex = makeCanvasTex(THREE, 256, 256, (ctx, w, h) => {
      const cx = w / 2;
      const cy = h / 2;
      const g = ctx.createRadialGradient(cx, cy, w * 0.14, cx, cy, w * 0.44);
      g.addColorStop(0, 'rgba(0, 0, 0, 0)');
      g.addColorStop(0.32, 'rgba(255, 195, 95, 0.28)');
      g.addColorStop(0.40, 'rgba(255, 238, 192, 0.92)');
      g.addColorStop(0.48, 'rgba(249, 115, 22, 0.58)');
      g.addColorStop(0.72, 'rgba(180, 65, 18, 0.14)');
      g.addColorStop(1, 'rgba(0, 0, 0, 0)');
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, w, h);
    });
    const bhHalo = new THREE.Mesh(
      new THREE.CircleGeometry(2.1, 48),
      new THREE.MeshBasicMaterial({ map: photonTex, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, fog: false })
    );
    bhGroup.add(bhHalo);
    animRefs.bhPhotonHalo = bhHalo;

    const accTex = makeCanvasTex(THREE, 256, 256, (ctx, w, h) => {
      const cx = w / 2;
      const cy = h / 2;
      const baseGrad = ctx.createRadialGradient(cx, cy, w * 0.14, cx, cy, w * 0.46);
      baseGrad.addColorStop(0, 'rgba(0, 0, 0, 0)');
      baseGrad.addColorStop(0.18, 'rgba(255, 245, 214, 0.95)');
      baseGrad.addColorStop(0.36, 'rgba(251, 146, 60, 0.85)');
      baseGrad.addColorStop(0.68, 'rgba(194, 65, 12, 0.38)');
      baseGrad.addColorStop(1, 'rgba(0, 0, 0, 0)');
      ctx.fillStyle = baseGrad;
      ctx.fillRect(0, 0, w, h);

      ctx.strokeStyle = 'rgba(255, 228, 175, 0.30)';
      for (let i = 0; i < 20; i++) {
        const r = w * (0.18 + i * 0.013);
        ctx.lineWidth = 1.2;
        ctx.beginPath();
        ctx.arc(cx, cy, r, i * 0.7, i * 0.7 + Math.PI * 1.35);
        ctx.stroke();
      }
    });
    const diskTilt = new THREE.Group();
    // Open accretion disk ~32 deg past the upward sightline so the swirling ellipse displays clearly
    diskTilt.rotation.set(0.84, -0.20, -0.32);
    bhGroup.add(diskTilt);

    const bhDisk = new THREE.Mesh(
      new THREE.RingGeometry(0.84, 3.05, 64, 2),
      new THREE.MeshBasicMaterial({
        map: accTex,
        transparent: true,
        side: THREE.DoubleSide,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
        fog: false
      })
    );
    bhDisk.rotation.x = Math.PI / 2;
    diskTilt.add(bhDisk);
    animRefs.bhDisk = bhDisk;

    // 3. Holographic Galaxy Dish & Projection Cone on Pedestal Well
    const PX = 0.45;
    const PY = 4.78;
    const PZ = -24.0;

    const galaxyTex = makeCanvasTex(THREE, 512, 512, (ctx, w, h) => {
      const cx = w / 2;
      const cy = h / 2;
      const core = ctx.createRadialGradient(cx, cy, 2, cx, cy, w * 0.48);
      core.addColorStop(0, 'rgba(224, 247, 255, 0.96)');
      core.addColorStop(0.18, 'rgba(125, 211, 252, 0.72)');
      core.addColorStop(0.48, 'rgba(56, 189, 248, 0.30)');
      core.addColorStop(0.82, 'rgba(99, 102, 241, 0.10)');
      core.addColorStop(1, 'rgba(0, 0, 0, 0)');
      ctx.fillStyle = core;
      ctx.fillRect(0, 0, w, h);

      // Logarithmic spiral arms
      for (let arm = 0; arm < 3; arm++) {
        const offset = (arm * Math.PI * 2) / 3;
        for (let s = 0; s < 140; s++) {
          const t = s / 140;
          const r = 14 + t * (w * 0.42);
          const a = offset + t * 4.4;
          const px = cx + Math.cos(a) * r;
          const py = cy + Math.sin(a) * r;
          const rad = (1 - t * 0.5) * 14;
          const g = ctx.createRadialGradient(px, py, 0.5, px, py, rad);
          g.addColorStop(0, `rgba(186, 230, 253, ${(0.24 * (1 - t)).toFixed(3)})`);
          g.addColorStop(1, 'rgba(0, 0, 0, 0)');
          ctx.fillStyle = g;
          ctx.beginPath();
          ctx.arc(px, py, rad, 0, Math.PI * 2);
          ctx.fill();
        }
      }
    });
    const galaxyDisc = new THREE.Mesh(
      new THREE.CircleGeometry(1.88, 48),
      new THREE.MeshBasicMaterial({
        map: galaxyTex,
        transparent: true,
        opacity: 0.92,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
        fog: false
      })
    );
    galaxyDisc.position.set(PX, PY, PZ);
    galaxyDisc.rotation.x = -Math.PI / 2;
    astroGroup.add(galaxyDisc);
    animRefs.astroGalaxy = galaxyDisc;

    const beamTex = makeCanvasTex(THREE, 64, 128, (ctx, w, h) => {
      const g = ctx.createLinearGradient(0, h, 0, 0);
      g.addColorStop(0, 'rgba(56, 189, 248, 0.34)');
      g.addColorStop(0.55, 'rgba(56, 189, 248, 0.08)');
      g.addColorStop(1, 'rgba(56, 189, 248, 0)');
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, w, h);
    });
    const holoBeam = new THREE.Mesh(
      new THREE.CylinderGeometry(2.30, 1.85, 1.35, 36, 1, true),
      new THREE.MeshBasicMaterial({
        map: beamTex,
        transparent: true,
        side: THREE.DoubleSide,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
        fog: false
      })
    );
    holoBeam.position.set(PX, PY + 0.67, PZ);
    astroGroup.add(holoBeam);

    // 4. Tilted 3D Solar System hovering cleanly above Hologram Pedestal
    const SOLAR_Y = 6.08;
    const solarGroup = new THREE.Group();
    solarGroup.position.set(PX, SOLAR_Y, PZ);
    // Tilt forward ~23 deg toward viewer + slight galactic roll so orbits open cleanly in 3D space
    solarGroup.rotation.set(0.40, -0.22, -0.14);
    astroGroup.add(solarGroup);
    animRefs.solarGroup = solarGroup;

    // Fiery granulation Sun + world-space additive corona billboard
    const sunTex = makeCanvasTex(THREE, 256, 128, (ctx, w, h) => {
      ctx.fillStyle = '#f59e0b';
      ctx.fillRect(0, 0, w, h);
      let s = 42;
      const rnd = () => ((s = (s * 48271) % 2147483647) - 1) / 2147483646;
      for (let i = 0; i < 240; i++) {
        const x = rnd() * w;
        const y = rnd() * h;
        const r = 4 + rnd() * 14;
        const g = ctx.createRadialGradient(x, y, 0, x, y, r);
        const bright = rnd() > 0.32;
        g.addColorStop(0, bright ? 'rgba(254, 249, 195, 0.85)' : 'rgba(194, 65, 12, 0.55)');
        g.addColorStop(1, 'rgba(245, 158, 11, 0)');
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.arc(x, y, r, 0, Math.PI * 2);
        ctx.fill();
      }
    });
    const sunMesh = new THREE.Mesh(
      new THREE.SphereGeometry(0.40, 24, 18),
      new THREE.MeshBasicMaterial({ map: sunTex, fog: false })
    );
    solarGroup.add(sunMesh);
    animRefs.sun = sunMesh;

    const coronaTex = makeCanvasTex(THREE, 256, 256, (ctx, w, h) => {
      const g = ctx.createRadialGradient(w / 2, h / 2, w * 0.14, w / 2, h / 2, w * 0.44);
      g.addColorStop(0, 'rgba(255, 244, 190, 0.92)');
      g.addColorStop(0.28, 'rgba(251, 146, 60, 0.48)');
      g.addColorStop(0.62, 'rgba(234, 88, 12, 0.12)');
      g.addColorStop(1, 'rgba(0, 0, 0, 0)');
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, w, h);
    });
    const sunCorona = new THREE.Mesh(
      new THREE.CircleGeometry(0.78, 36),
      new THREE.MeshBasicMaterial({
        map: coronaTex,
        transparent: true,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
        fog: false
      })
    );
    sunCorona.position.set(PX, SOLAR_Y, PZ);
    astroGroup.add(sunCorona);
    animRefs.sunCorona = sunCorona;

    function makePlanetMat(drawFn, rough) {
      const tex = makeCanvasTex(THREE, 256, 128, drawFn);
      return new THREE.MeshStandardMaterial({ map: tex, roughness: rough || 0.72, metalness: 0.04 });
    }

    const planetDefs = [
      {
        name: 'Mercury', a: 0.62, b: 0.62, cx: 0, size: 0.042, speed: 0.62, spin: 0.4, phase: 2.35,
        mat: makePlanetMat((ctx, w, h) => {
          ctx.fillStyle = '#9ca3af';
          ctx.fillRect(0, 0, w, h);
          ctx.fillStyle = '#6b7280';
          for (let i = 0; i < 40; i++) ctx.fillRect((i * 37) % w, (i * 23) % h, 8, 5);
        }, 0.88)
      },
      {
        name: 'Venus', a: 0.84, b: 0.84, cx: 0, size: 0.068, speed: 0.45, spin: -0.2, phase: 3.4,
        mat: makePlanetMat((ctx, w, h) => {
          const g = ctx.createLinearGradient(0, 0, 0, h);
          g.addColorStop(0, '#fde68a');
          g.addColorStop(0.5, '#d97706');
          g.addColorStop(1, '#fcd34d');
          ctx.fillStyle = g;
          ctx.fillRect(0, 0, w, h);
        }, 0.65)
      },
      {
        name: 'Earth', a: 1.15, b: 0.99, cx: 0.08, size: 0.088, speed: 0.32, spin: 1.2, phase: 2.25, isEarth: true, orbitColor: 0x38bdf8,
        mat: makePlanetMat((ctx, w, h) => {
          ctx.fillStyle = '#1d4ed8';
          ctx.fillRect(0, 0, w, h);
          ctx.fillStyle = '#15803d';
          ctx.beginPath();
          ctx.ellipse(w * 0.35, h * 0.46, 36, 22, 0.3, 0, Math.PI * 2);
          ctx.ellipse(w * 0.72, h * 0.54, 42, 26, -0.2, 0, Math.PI * 2);
          ctx.fill();
          ctx.fillStyle = 'rgba(255, 255, 255, 0.55)';
          ctx.fillRect(0, 0, w, 12);
          ctx.fillRect(0, h - 12, w, 12);
          ctx.fillRect(w * 0.15, h * 0.34, 55, 7);
          ctx.fillRect(w * 0.55, h * 0.66, 60, 7);
        }, 0.55)
      },
      {
        name: 'Mars', a: 1.42, b: 1.42, cx: 0, size: 0.064, speed: 0.24, spin: 1.0, phase: 1.45,
        mat: makePlanetMat((ctx, w, h) => {
          ctx.fillStyle = '#c2410c';
          ctx.fillRect(0, 0, w, h);
          ctx.fillStyle = '#7c2d12';
          ctx.fillRect(w * 0.2, h * 0.35, 64, 24);
          ctx.fillRect(w * 0.62, h * 0.55, 48, 20);
          ctx.fillStyle = '#f8fafc';
          ctx.fillRect(0, 0, w, 8);
        }, 0.85)
      },
      {
        name: 'Jupiter', a: 1.84, b: 1.84, cx: 0, size: 0.21, speed: 0.14, spin: 1.5, phase: -0.35,
        mat: makePlanetMat((ctx, w, h) => {
          const bands = ['#f3e5d0', '#c27a4d', '#e8d0b3', '#9f5534', '#f1e1c8', '#b86c43', '#dfc3a2'];
          bands.forEach((c, idx) => {
            ctx.fillStyle = c;
            ctx.fillRect(0, (idx * h) / bands.length, w, h / bands.length + 2);
          });
          ctx.fillStyle = '#b91c1c';
          ctx.beginPath();
          ctx.ellipse(w * 0.62, h * 0.62, 18, 10, 0, 0, Math.PI * 2);
          ctx.fill();
        }, 0.62)
      },
      {
        name: 'Saturn', a: 2.34, b: 2.34, cx: 0, size: 0.165, speed: 0.095, spin: 1.3, phase: -0.78, hasRings: true,
        mat: makePlanetMat((ctx, w, h) => {
          const bands = ['#fef3c7', '#d4a373', '#fde68a', '#c9935b', '#fef08a', '#d6b07c'];
          bands.forEach((c, idx) => {
            ctx.fillStyle = c;
            ctx.fillRect(0, (idx * h) / bands.length, w, h / bands.length + 2);
          });
        }, 0.65)
      },
      {
        name: 'Uranus', a: 2.70, b: 2.70, cx: 0, size: 0.095, speed: 0.07, spin: 1.0, phase: 0.42,
        mat: makePlanetMat((ctx, w, h) => {
          const g = ctx.createLinearGradient(0, 0, 0, h);
          g.addColorStop(0, '#a5f3fc');
          g.addColorStop(0.5, '#67e8f9');
          g.addColorStop(1, '#a5f3fc');
          ctx.fillStyle = g;
          ctx.fillRect(0, 0, w, h);
        }, 0.58)
      },
      {
        name: 'Neptune', a: 2.98, b: 2.98, cx: 0, size: 0.092, speed: 0.05, spin: 1.1, phase: -1.18,
        mat: makePlanetMat((ctx, w, h) => {
          const g = ctx.createLinearGradient(0, 0, 0, h);
          g.addColorStop(0, '#3b82f6');
          g.addColorStop(0.5, '#1d4ed8');
          g.addColorStop(1, '#2563eb');
          ctx.fillStyle = g;
          ctx.fillRect(0, 0, w, h);
          ctx.fillStyle = 'rgba(255,255,255,0.45)';
          ctx.fillRect(w * 0.2, h * 0.38, 44, 6);
        }, 0.58)
      }
    ];

    const saturnRingTex = makeCanvasTex(THREE, 256, 256, (ctx, w, h) => {
      const cx = w / 2;
      const cy = h / 2;
      const g = ctx.createRadialGradient(cx, cy, w * 0.24, cx, cy, w * 0.5);
      g.addColorStop(0, 'rgba(0, 0, 0, 0)');
      g.addColorStop(0.18, 'rgba(214, 184, 138, 0.55)');
      g.addColorStop(0.46, 'rgba(247, 232, 198, 0.92)');
      g.addColorStop(0.55, 'rgba(40, 35, 30, 0.18)'); // Cassini division
      g.addColorStop(0.62, 'rgba(232, 208, 166, 0.80)');
      g.addColorStop(0.92, 'rgba(195, 165, 120, 0.35)');
      g.addColorStop(1, 'rgba(0, 0, 0, 0)');
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, w, h);
    });

    animRefs.planets = [];
    const sphereGeoCache = new THREE.SphereGeometry(1, 20, 14);
    planetDefs.forEach((pd) => {
      // Delicate glowing orbit ring
      const ringGeo = new THREE.TorusGeometry(pd.a, pd.isEarth ? 0.0065 : 0.0045, 6, 96);
      const ringMat = new THREE.MeshBasicMaterial({
        color: pd.orbitColor || 0xbae6fd,
        transparent: true,
        opacity: pd.isEarth ? 0.58 : 0.34,
        fog: false
      });
      const orbitRing = new THREE.Mesh(ringGeo, ringMat);
      orbitRing.rotation.x = Math.PI / 2;
      if (pd.b !== pd.a) {
        orbitRing.scale.set(1, pd.b / pd.a, 1);
      }
      orbitRing.position.set(pd.cx, 0, 0);
      solarGroup.add(orbitRing);

      // Planet mesh (or group for Saturn + rings)
      const pHolder = new THREE.Group();
      const sphere = new THREE.Mesh(sphereGeoCache, pd.mat);
      sphere.scale.setScalar(pd.size);
      pHolder.add(sphere);

      if (pd.hasRings) {
        const satRing = new THREE.Mesh(
          new THREE.RingGeometry(pd.size * 1.32, pd.size * 2.48, 48),
          new THREE.MeshBasicMaterial({
            map: saturnRingTex,
            transparent: true,
            side: THREE.DoubleSide,
            depthWrite: false
          })
        );
        satRing.rotation.x = Math.PI / 2 - 0.18;
        satRing.rotation.y = 0.14;
        pHolder.add(satRing);
      }
      solarGroup.add(pHolder);
      animRefs.planets.push({
        mesh: pHolder,
        a: pd.a,
        b: pd.b,
        cx: pd.cx,
        speed: pd.speed,
        spin: pd.spin,
        phase: pd.phase,
        isEarth: Boolean(pd.isEarth)
      });
    });

    // Earth's Moon orbiting Earth inside solarGroup
    const moonMesh = new THREE.Mesh(
      sphereGeoCache,
      new THREE.MeshStandardMaterial({ color: 0xd1d5db, roughness: 0.9 })
    );
    moonMesh.scale.setScalar(0.025);
    solarGroup.add(moonMesh);
    animRefs.earthMoon = moonMesh;
  }

  function createEarthHoloSuite(THREE, targetScene, root) {
    const holoGroup = new THREE.Group();
    holoGroup.name = 'Earth_HologramSuite';
    holoGroup.visible = false;
    targetScene.add(holoGroup);
    animRefs.earthHoloGroup = holoGroup;

    const getAnchor = (name, fallback) => {
      const obj = root ? root.getObjectByName(name) : null;
      if (!obj) return fallback;
      const v = new THREE.Vector3();
      obj.getWorldPosition(v);
      return v;
    };

    const wellPos = getAnchor('Earth_HoloWell', new THREE.Vector3(10.6, 0.765, 0.2));
    const tecPos  = getAnchor('Earth_TectonicAnchor', new THREE.Vector3(11.4, 0.92, 3.55));

    // 1. Glowing Hologram Emitter Radar Grid Disc & Projection Cone Beam
    const gridTex = makeCanvasTex(THREE, 512, 512, (ctx, w, h) => {
      const cx = w / 2;
      const cy = h / 2;
      const g = ctx.createRadialGradient(cx, cy, 4, cx, cy, w * 0.48);
      g.addColorStop(0, 'rgba(186, 230, 253, 0.85)');
      g.addColorStop(0.32, 'rgba(34, 211, 238, 0.45)');
      g.addColorStop(0.75, 'rgba(14, 165, 233, 0.16)');
      g.addColorStop(1, 'rgba(0, 0, 0, 0)');
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, w, h);

      ctx.strokeStyle = 'rgba(125, 211, 252, 0.55)';
      ctx.lineWidth = 2;
      for (const r of [0.16, 0.28, 0.40, 0.46]) {
        ctx.beginPath();
        ctx.arc(cx, cy, w * r, 0, Math.PI * 2);
        ctx.stroke();
      }
      ctx.strokeStyle = 'rgba(165, 243, 252, 0.35)';
      for (let i = 0; i < 8; i++) {
        const a = (i * Math.PI) / 4;
        ctx.beginPath();
        ctx.moveTo(cx + Math.cos(a) * 18, cy + Math.sin(a) * 18);
        ctx.lineTo(cx + Math.cos(a) * w * 0.46, cy + Math.sin(a) * w * 0.46);
        ctx.stroke();
      }
    });
    const baseMat = new THREE.MeshBasicMaterial({ map: gridTex, transparent: true, opacity: 0.92, blending: THREE.AdditiveBlending, depthWrite: false, fog: false });
    const baseDisc = new THREE.Mesh(
      new THREE.CircleGeometry(1.64, 48),
      baseMat
    );
    baseDisc.position.set(wellPos.x, wellPos.y + 0.02, wellPos.z);
    baseDisc.rotation.x = -Math.PI / 2;
    holoGroup.add(baseDisc);
    animRefs.earthBaseDisc = baseDisc;

    const beamTex = makeCanvasTex(THREE, 64, 128, (ctx, w, h) => {
      const g = ctx.createLinearGradient(0, h, 0, 0);
      g.addColorStop(0, 'rgba(34, 211, 238, 0.32)');
      g.addColorStop(0.55, 'rgba(45, 212, 191, 0.10)');
      g.addColorStop(1, 'rgba(56, 189, 248, 0)');
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, w, h);
    });
    const beamMat = new THREE.MeshBasicMaterial({ map: beamTex, transparent: true, side: THREE.DoubleSide, blending: THREE.AdditiveBlending, depthWrite: false, fog: false });
    const beamCone = new THREE.Mesh(
      new THREE.CylinderGeometry(1.36, 1.62, 1.32, 36, 1, true),
      beamMat
    );
    beamCone.position.set(wellPos.x, wellPos.y + 0.66, wellPos.z);
    holoGroup.add(beamCone);
    animRefs.earthBeamCone = beamCone;

    const earthSub = new THREE.Group();
    earthSub.position.set(wellPos.x, wellPos.y + 1.24, wellPos.z);
    holoGroup.add(earthSub);
    animRefs.earthHoloSub = earthSub;

    // 2. Floating 90-Degree Cutaway 3D Hologram Earth Globe (4 Interior Layers + Continents)
    const GLOBE_Y = wellPos.y + 1.24;
    const GLOBE_R = 0.84;
    const globeGroup = new THREE.Group();
    earthSub.add(globeGroup);
    animRefs.earthHoloGlobe = globeGroup;

    const surfTex = makeCanvasTex(THREE, 512, 256, (ctx, w, h) => {
      ctx.fillStyle = '#082f49';
      ctx.fillRect(0, 0, w, h);
      // Continents in luminous holographic emerald-teal
      ctx.fillStyle = '#14b8a6';
      const shapes = [
        [0.18, 0.36, 48, 34, 0.3], [0.28, 0.64, 30, 44, -0.2],
        [0.52, 0.34, 44, 24, 0.1], [0.54, 0.56, 36, 40, 0.15],
        [0.72, 0.38, 66, 36, -0.15], [0.80, 0.68, 34, 22, 0.25]
      ];
      shapes.forEach(([ux, uy, rx, ry, rot]) => {
        ctx.beginPath();
        ctx.ellipse(w * ux, h * uy, rx, ry, rot, 0, Math.PI * 2);
        ctx.fill();
      });
      // Polar caps & holo grid lines
      ctx.fillStyle = 'rgba(224, 242, 254, 0.72)';
      ctx.fillRect(0, 0, w, 14);
      ctx.fillRect(0, h - 14, w, 14);
      ctx.strokeStyle = 'rgba(125, 211, 252, 0.26)';
      ctx.lineWidth = 1;
      for (let i = 1; i < 6; i++) {
        ctx.beginPath(); ctx.moveTo(0, (i * h) / 6); ctx.lineTo(w, (i * h) / 6); ctx.stroke();
      }
      for (let i = 1; i < 12; i++) {
        ctx.beginPath(); ctx.moveTo((i * w) / 12, 0); ctx.lineTo((i * w) / 12, h); ctx.stroke();
      }
    });

    // 270-degree outer shell leaving 90-deg wedge open toward -X (camera)
    const outerShell = new THREE.Mesh(
      new THREE.SphereGeometry(GLOBE_R, 32, 20, Math.PI * 0.25, Math.PI * 1.50),
      new THREE.MeshStandardMaterial({
        map: surfTex,
        emissiveMap: surfTex,
        emissive: new THREE.Color(0x5eead4),
        emissiveIntensity: 0.62,
        roughness: 0.35,
        metalness: 0.12
      })
    );
    globeGroup.add(outerShell);

    // 4-Layer Geological Interior Wedge Texture
    const crossTex = makeCanvasTex(THREE, 512, 512, (ctx, w, h) => {
      const cx = w / 2;
      const cy = h / 2;
      const layers = [
        [0.50, '#38bdf8'],
        [0.47, '#b91c1c'],
        [0.40, '#ea580c'],
        [0.26, '#f97316'],
        [0.13, '#fef08a']
      ];
      layers.forEach(([rNorm, col]) => {
        ctx.fillStyle = col;
        ctx.beginPath();
        ctx.arc(cx, cy, w * rNorm, 0, Math.PI * 2);
        ctx.fill();
      });
    });
    const crossGeo = new THREE.CircleGeometry(GLOBE_R, 32, -Math.PI / 2, Math.PI);
    const crossMat = new THREE.MeshBasicMaterial({ map: crossTex, side: THREE.DoubleSide, fog: false });
    [Math.PI * 0.75, Math.PI * 1.25].forEach((ry) => {
      const cap = new THREE.Mesh(crossGeo, crossMat);
      cap.rotation.y = ry;
      globeGroup.add(cap);
    });

    // Glowing Inner Core sphere protruding cleanly inside the cutaway cavity
    const innerCore = new THREE.Mesh(
      new THREE.SphereGeometry(0.19, 18, 12),
      new THREE.MeshBasicMaterial({ color: 0xfef08a, fog: false })
    );
    globeGroup.add(innerCore);

    // 3. Rotating Holographic Wireframe Cage + Dipole Magnetosphere Rings
    const wireCage = new THREE.Mesh(
      new THREE.SphereGeometry(GLOBE_R + 0.08, 18, 10),
      new THREE.MeshBasicMaterial({
        color: 0x38bdf8,
        wireframe: true,
        transparent: true,
        opacity: 0.18,
        blending: THREE.AdditiveBlending,
        fog: false
      })
    );
    earthSub.add(wireCage);
    animRefs.earthWireCage = wireCage;

    const magGroup = new THREE.Group();
    magGroup.rotation.set(0.32, 0.25, 0.18);
    earthSub.add(magGroup);
    animRefs.earthMagGroup = magGroup;

    [
      { r: 1.20, rx: Math.PI / 2, rz: 0, col: 0x2dd4bf, op: 0.45 },
      { r: 1.34, rx: 0.35, rz: 0.45, col: 0x38bdf8, op: 0.34 },
      { r: 1.46, rx: -0.45, rz: -0.55, col: 0x7dd3fc, op: 0.28 }
    ].forEach((cfg) => {
      const ring = new THREE.Mesh(
        new THREE.TorusGeometry(cfg.r, 0.007, 6, 72),
        new THREE.MeshBasicMaterial({ color: cfg.col, transparent: true, opacity: cfg.op, blending: THREE.AdditiveBlending, fog: false })
      );
      ring.rotation.set(cfg.rx, 0, cfg.rz);
      magGroup.add(ring);
    });

    // 4. Concentric Seismic Wave Ripples expanding over Tectonic Volcano Holotable
    animRefs.earthSeismicRings = [];
    for (let i = 0; i < 2; i++) {
      const sRing = new THREE.Mesh(
        new THREE.RingGeometry(0.42, 0.49, 40),
        new THREE.MeshBasicMaterial({
          color: 0x38bdf8,
          transparent: true,
          opacity: 0.6,
          side: THREE.DoubleSide,
          blending: THREE.AdditiveBlending,
          depthWrite: false,
          fog: false
        })
      );
      sRing.position.set(tecPos.x - wellPos.x, tecPos.y + 0.03 - GLOBE_Y, tecPos.z - wellPos.z);
      sRing.rotation.x = -Math.PI / 2;
      earthSub.add(sRing);
      animRefs.earthSeismicRings.push(sRing);
    }

    // 5. Physics Hologram Suite (Electromagnetic Orthogonal Wave Ribbons + Bohr Gyroscope + Optics Prism Spectrum)
    const physicsSub = new THREE.Group();
    physicsSub.position.set(wellPos.x, GLOBE_Y, wellPos.z);
    physicsSub.visible = false;
    holoGroup.add(physicsSub);
    animRefs.physicsHoloSub = physicsSub;

    const gyroGroup = new THREE.Group();
    physicsSub.add(gyroGroup);
    animRefs.physicsGyroGroup = gyroGroup;

    const physCore = new THREE.Mesh(
      new THREE.IcosahedronGeometry(0.22, 1),
      new THREE.MeshBasicMaterial({ color: 0x60a5fa, wireframe: true, transparent: true, opacity: 0.78, blending: THREE.AdditiveBlending, fog: false })
    );
    const physInner = new THREE.Mesh(
      new THREE.SphereGeometry(0.11, 16, 12),
      new THREE.MeshBasicMaterial({ color: 0xfef08a, transparent: true, opacity: 0.95, fog: false })
    );
    gyroGroup.add(physCore, physInner);

    animRefs.physicsHoloRings = [];
    animRefs.physicsElectrons = [];
    const elGeo = new THREE.SphereGeometry(0.042, 10, 8);
    [
      { r: 0.64, col: 0x38bdf8, rx: 0.45, rz: 0.25 },
      { r: 0.86, col: 0x818cf8, rx: -0.62, rz: 0.42 },
      { r: 1.08, col: 0xfbbf24, rx: 0.18, rz: -0.78 }
    ].forEach((cfg) => {
      const rMesh = new THREE.Mesh(
        new THREE.TorusGeometry(cfg.r, 0.011, 8, 64),
        new THREE.MeshBasicMaterial({ color: cfg.col, transparent: true, opacity: 0.72, blending: THREE.AdditiveBlending, fog: false })
      );
      rMesh.rotation.set(cfg.rx, 0, cfg.rz);
      gyroGroup.add(rMesh);
      animRefs.physicsHoloRings.push(rMesh);

      const eOrb = new THREE.Mesh(
        elGeo,
        new THREE.MeshBasicMaterial({ color: cfg.col, transparent: true, opacity: 0.95, blending: THREE.AdditiveBlending, fog: false })
      );
      gyroGroup.add(eOrb);
      animRefs.physicsElectrons.push(eOrb);
    });

    // Orthogonal Electromagnetic Wave (along Z axis so viewer on -X sees full E/B waveforms)
    const waveAxis = new THREE.Mesh(
      new THREE.CylinderGeometry(0.008, 0.008, 2.38, 8),
      new THREE.MeshBasicMaterial({ color: 0x93c5fd, transparent: true, opacity: 0.48, blending: THREE.AdditiveBlending, fog: false })
    );
    waveAxis.rotation.x = Math.PI / 2;
    physicsSub.add(waveAxis);

    animRefs.physicsWaveBeadsE = [];
    animRefs.physicsWaveBeadsB = [];
    const waveCount = 28;
    const beadGeo = new THREE.SphereGeometry(0.028, 10, 8);
    const eMat = new THREE.MeshBasicMaterial({ color: 0x38bdf8, transparent: true, opacity: 0.92, blending: THREE.AdditiveBlending, fog: false });
    const bMat = new THREE.MeshBasicMaterial({ color: 0xf59e0b, transparent: true, opacity: 0.88, blending: THREE.AdditiveBlending, fog: false });
    const eLinePos = new Float32Array(waveCount * 3);
    const bLinePos = new Float32Array(waveCount * 3);
    for (let i = 0; i < waveCount; i++) {
      const z = -1.15 + (i / (waveCount - 1)) * 2.3;
      const eBead = new THREE.Mesh(beadGeo, eMat);
      eBead.position.set(0, 0, z);
      const bBead = new THREE.Mesh(beadGeo, bMat);
      bBead.position.set(0, 0, z);
      physicsSub.add(eBead, bBead);
      animRefs.physicsWaveBeadsE.push(eBead);
      animRefs.physicsWaveBeadsB.push(bBead);
      eLinePos[i * 3 + 2] = z;
      bLinePos[i * 3 + 2] = z;
    }
    const eCurveGeo = new THREE.BufferGeometry();
    eCurveGeo.setAttribute('position', new THREE.BufferAttribute(eLinePos, 3));
    const eCurveLine = new THREE.Line(eCurveGeo, new THREE.LineBasicMaterial({ color: 0x7dd3fc, transparent: true, opacity: 0.9 }));
    const bCurveGeo = new THREE.BufferGeometry();
    bCurveGeo.setAttribute('position', new THREE.BufferAttribute(bLinePos, 3));
    const bCurveLine = new THREE.Line(bCurveGeo, new THREE.LineBasicMaterial({ color: 0xfbbf24, transparent: true, opacity: 0.85 }));
    physicsSub.add(eCurveLine, bCurveLine);
    animRefs.physicsWaveCurveE = eCurveLine;
    animRefs.physicsWaveCurveB = bCurveLine;

    // Floating Optical Refraction Prism + Rainbow Dispersion Rays
    const prismGroup = new THREE.Group();
    prismGroup.position.set(0, -0.52, 0);
    const prismMesh = new THREE.Mesh(
      new THREE.CylinderGeometry(0.24, 0.24, 0.34, 3),
      new THREE.MeshBasicMaterial({ color: 0x7dd3fc, wireframe: true, transparent: true, opacity: 0.72, blending: THREE.AdditiveBlending, fog: false })
    );
    prismMesh.rotation.z = Math.PI / 2;
    const whiteRay = new THREE.Line(
      new THREE.BufferGeometry().setFromPoints([new THREE.Vector3(0, 0.08, -0.82), new THREE.Vector3(0, 0.02, -0.14)]),
      new THREE.LineBasicMaterial({ color: 0xf8fafc, transparent: true, opacity: 0.9 })
    );
    prismGroup.add(prismMesh, whiteRay);
    [0xef4444, 0xfbbf24, 0x34d399, 0x60a5fa].forEach((col, idx) => {
      const dy = 0.14 - idx * 0.11;
      const specRay = new THREE.Line(
        new THREE.BufferGeometry().setFromPoints([new THREE.Vector3(0, 0.01, 0.12), new THREE.Vector3(0, dy, 0.88)]),
        new THREE.LineBasicMaterial({ color: col, transparent: true, opacity: 0.85 })
      );
      prismGroup.add(specRay);
    });
    physicsSub.add(prismGroup);
    animRefs.physicsPrismGroup = prismGroup;

    // 6. Biology Hologram Suite (3D Double Helix DNA + A=T / G≡C H-Bonds + Polymerase Collar + Cell Aura + Nucleotides)
    const biologySub = new THREE.Group();
    biologySub.position.set(wellPos.x, GLOBE_Y, wellPos.z);
    biologySub.visible = false;
    holoGroup.add(biologySub);
    animRefs.biologyHoloSub = biologySub;

    const dnaGroup = new THREE.Group();
    dnaGroup.rotation.z = 0.24;
    biologySub.add(dnaGroup);
    animRefs.biologyDnaGroup = dnaGroup;

    const strandPtsA = [];
    const strandPtsB = [];
    const rungCount = 16;
    const dnaHeight = 1.72;
    const dnaRadius = 0.36;
    const turns = 1.8;
    const nodeGeo = new THREE.SphereGeometry(0.036, 10, 8);
    const bondGeo = new THREE.SphereGeometry(0.019, 8, 6);
    const atMatA = new THREE.MeshBasicMaterial({ color: 0x38bdf8, transparent: true, opacity: 0.92, blending: THREE.AdditiveBlending, fog: false });
    const atMatT = new THREE.MeshBasicMaterial({ color: 0xfbbf24, transparent: true, opacity: 0.92, blending: THREE.AdditiveBlending, fog: false });
    const gcMatG = new THREE.MeshBasicMaterial({ color: 0x34d399, transparent: true, opacity: 0.92, blending: THREE.AdditiveBlending, fog: false });
    const gcMatC = new THREE.MeshBasicMaterial({ color: 0xf472b6, transparent: true, opacity: 0.92, blending: THREE.AdditiveBlending, fog: false });

    for (let i = 0; i <= 32; i++) {
      const u = i / 32;
      const y = (u - 0.5) * dnaHeight;
      const a = u * Math.PI * 2 * turns;
      strandPtsA.push(new THREE.Vector3(Math.cos(a) * dnaRadius, y, Math.sin(a) * dnaRadius));
      strandPtsB.push(new THREE.Vector3(Math.cos(a + Math.PI) * dnaRadius, y, Math.sin(a + Math.PI) * dnaRadius));
    }
    const backboneMatA = new THREE.MeshBasicMaterial({ color: 0x2dd4bf, transparent: true, opacity: 0.88, blending: THREE.AdditiveBlending, fog: false });
    const backboneMatB = new THREE.MeshBasicMaterial({ color: 0x34d399, transparent: true, opacity: 0.88, blending: THREE.AdditiveBlending, fog: false });
    dnaGroup.add(
      new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(strandPtsA), 56, 0.023, 6, false), backboneMatA),
      new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(strandPtsB), 56, 0.023, 6, false), backboneMatB)
    );

    const hBondMat = new THREE.MeshBasicMaterial({ color: 0xe0f2fe, transparent: true, opacity: 0.92, blending: THREE.AdditiveBlending, fog: false });
    for (let i = 0; i < rungCount; i++) {
      const u = (i + 0.5) / rungCount;
      const y = (u - 0.5) * dnaHeight;
      const a = u * Math.PI * 2 * turns;
      const pA = new THREE.Vector3(Math.cos(a) * dnaRadius, y, Math.sin(a) * dnaRadius);
      const pB = new THREE.Vector3(Math.cos(a + Math.PI) * dnaRadius, y, Math.sin(a + Math.PI) * dnaRadius);
      const mid = pA.clone().lerp(pB, 0.5);
      const isGC = i % 2 === 0;
      const halfGeo = new THREE.CylinderGeometry(0.015, 0.015, dnaRadius * 0.86, 6);

      const segA = new THREE.Mesh(halfGeo, isGC ? gcMatG : atMatA);
      segA.position.copy(pA).lerp(mid, 0.45);
      segA.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), mid.clone().sub(pA).normalize());

      const segB = new THREE.Mesh(halfGeo, isGC ? gcMatC : atMatT);
      segB.position.copy(pB).lerp(mid, 0.45);
      segB.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), mid.clone().sub(pB).normalize());

      const phosA = new THREE.Mesh(nodeGeo, backboneMatA);
      phosA.position.copy(pA);
      const phosB = new THREE.Mesh(nodeGeo, backboneMatB);
      phosB.position.copy(pB);

      dnaGroup.add(segA, segB, phosA, phosB);
      const hCount = isGC ? 3 : 2;
      const dir = pB.clone().sub(pA).normalize();
      for (let hb = 0; hb < hCount; hb++) {
        const offset = (hb - (hCount - 1) / 2) * 0.055;
        const hBond = new THREE.Mesh(bondGeo, hBondMat);
        hBond.position.copy(mid).addScaledVector(dir, offset);
        dnaGroup.add(hBond);
      }
    }

    // Polymerase / Helicase collar gliding along the helix
    const polRing = new THREE.Mesh(
      new THREE.TorusGeometry(0.45, 0.025, 8, 36),
      new THREE.MeshBasicMaterial({ color: 0xfbbf24, transparent: true, opacity: 0.78, blending: THREE.AdditiveBlending, fog: false })
    );
    polRing.rotation.x = Math.PI / 2;
    dnaGroup.add(polRing);
    animRefs.biologyPolymeraseRing = polRing;

    // Translucent Eukaryotic Cell Membrane Aura around the helix
    const cellAura = new THREE.Mesh(
      new THREE.IcosahedronGeometry(1.04, 1),
      new THREE.MeshBasicMaterial({ color: 0x34d399, wireframe: true, transparent: true, opacity: 0.14, blending: THREE.AdditiveBlending, fog: false })
    );
    biologySub.add(cellAura);
    animRefs.biologyCellAura = cellAura;

    // Orbiting Nucleic Acid / Nucleotide Units (Phosphate + Pentose + Base)
    animRefs.biologyNucleotides = [];
    const nucColors = [0x34d399, 0x38bdf8, 0xf472b6];
    for (let i = 0; i < 3; i++) {
      const nuc = new THREE.Group();
      const pentose = new THREE.Mesh(
        new THREE.CylinderGeometry(0.11, 0.11, 0.035, 5),
        new THREE.MeshBasicMaterial({ color: 0x5eead4, wireframe: true, transparent: true, opacity: 0.85, blending: THREE.AdditiveBlending, fog: false })
      );
      pentose.rotation.x = Math.PI / 2;
      const phosphate = new THREE.Mesh(
        new THREE.SphereGeometry(0.055, 10, 8),
        new THREE.MeshBasicMaterial({ color: 0xfbbf24, transparent: true, opacity: 0.95, blending: THREE.AdditiveBlending, fog: false })
      );
      phosphate.position.set(-0.16, 0.08, 0);
      const basePlate = new THREE.Mesh(
        new THREE.CylinderGeometry(0.085, 0.085, 0.025, 6),
        new THREE.MeshBasicMaterial({ color: nucColors[i], transparent: true, opacity: 0.82, blending: THREE.AdditiveBlending, fog: false })
      );
      basePlate.position.set(0.16, -0.04, 0);
      basePlate.rotation.x = Math.PI / 2;
      nuc.add(pentose, phosphate, basePlate);
      biologySub.add(nuc);
      animRefs.biologyNucleotides.push(nuc);
    }

    animRefs.biologyBioRings = [];
    [0.98, 1.24].forEach((rad, idx) => {
      const bioRing = new THREE.Mesh(
        new THREE.TorusGeometry(rad, 0.008, 6, 64),
        new THREE.MeshBasicMaterial({ color: idx ? 0x38bdf8 : 0x34d399, transparent: true, opacity: 0.36, blending: THREE.AdditiveBlending, fog: false })
      );
      bioRing.rotation.set(Math.PI / 2 - 0.22 + idx * 0.44, 0.18, 0);
      biologySub.add(bioRing);
      animRefs.biologyBioRings.push(bioRing);
    });
  }

  function createBubbleSystem(THREE, root) {
    const vesselTargets = [];
    const getPos = (name, fallback) => {
      const obj = root.getObjectByName(name);
      if (!obj) return fallback;
      const v = new THREE.Vector3();
      obj.getWorldPosition(v);
      return v;
    };

    // Optimized low-end particle budget: 26 lightweight bubbles total
    const mainPos = getPos('Chem_MainBeaker_Liquid', new THREE.Vector3(-7.67, 1.16, -0.42));
    vesselTargets.push({ cx: mainPos.x, cz: mainPos.z, yMin: mainPos.y - 0.11, height: 0.23, maxRadius: 0.13, count: 16, speed: 0.55, swirlSpeed: 3.4, size: 0.009, taperTop: false });

    const rbfPos = getPos('Chem_RoundFlask_Liq', new THREE.Vector3(-8.50, 1.31, -0.42));
    vesselTargets.push({ cx: rbfPos.x, cz: rbfPos.z, yMin: rbfPos.y - 0.08, height: 0.17, maxRadius: 0.08, count: 6, speed: 0.72, swirlSpeed: 0.6, size: 0.007, taperTop: true });

    const erl1 = getPos('Chem_ErlenLiq_1', new THREE.Vector3(-7.85, 0.93, -1.48));
    vesselTargets.push({ cx: erl1.x, cz: erl1.z, yMin: erl1.y + 0.01, height: 0.10, maxRadius: 0.075, count: 2, speed: 0.35, swirlSpeed: 0.3, size: 0.006, taperTop: true });

    const erl2 = getPos('Chem_ErlenLiq_2', new THREE.Vector3(-8.25, 0.93, -1.42));
    vesselTargets.push({ cx: erl2.x, cz: erl2.z, yMin: erl2.y + 0.01, height: 0.10, maxRadius: 0.075, count: 2, speed: 0.30, swirlSpeed: 0.25, size: 0.006, taperTop: true });

    const particles = [];
    vesselTargets.forEach((vt) => {
      for (let i = 0; i < vt.count; i++) {
        particles.push({
          cx: vt.cx,
          cz: vt.cz,
          yMin: vt.yMin,
          height: vt.height,
          maxRadius: vt.maxRadius,
          speed: vt.speed * (0.75 + Math.random() * 0.6),
          swirlSpeed: vt.swirlSpeed,
          size: vt.size * (0.75 + Math.random() * 0.5),
          taperTop: vt.taperTop,
          progress: Math.random(),
          angle: Math.random() * Math.PI * 2,
          radius: vt.maxRadius * (0.18 + Math.random() * 0.75)
        });
      }
    });

    // Low-poly 5x4 sphere (lightweight 3D bubble)
    const geo = new THREE.SphereGeometry(1, 5, 4);
    const mat = new THREE.MeshBasicMaterial({
      color: 0xe0f7ff,
      transparent: true,
      opacity: 0.8
    });
    const instMesh = new THREE.InstancedMesh(geo, mat, particles.length);
    instMesh.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
    instMesh.frustumCulled = false;
    instMesh.visible = false;
    scene.add(instMesh);
    animRefs.bubbleSystem = { mesh: instMesh, particles, dummy: new THREE.Object3D() };
  }

  function init() {
    if (initialized) return;
    initialized = true;

    // Skip heavy WebGL background context under automated test runners so lesson WebGL canvases never hit Chromium context limits
    if (navigator.webdriver) return;

    const activateWebGLFallback = () => {
      document.body.classList.add('display-focus-mode', 'webgl-fallback');
      global.OmniLabProgress?.refreshUI?.();
    };

    const canvas = document.getElementById('labBackdrop3d');
    if (!canvas || !global.THREE || !global.OmniLabGLB) {
      activateWebGLFallback();
      return;
    }

    const THREE = global.THREE;
    try {
      renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, preserveDrawingBuffer: true, powerPreference: 'high-performance' });
    } catch (_) {
      activateWebGLFallback();
      return;
    }

    webglReady = true;
    // Cap pixel ratio to 1.25 for crisp visuals without stalling low-end GPUs
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.25));
    renderer.setSize(window.innerWidth, window.innerHeight, false);
    if (renderer.toneMapping !== undefined) {
      renderer.toneMapping = THREE.ACESFilmicToneMapping;
      renderer.toneMappingExposure = 1.12;
    }

    scene = new THREE.Scene();
    scene.background = new THREE.Color(0x09131d);
    scene.fog = new THREE.FogExp2(0x09131d, 0.0075);
    const envTex = buildLabEnvironment(THREE, renderer);
    if (envTex) {
      scene.environment = envTex;
      scene.environmentIntensity = 0.85;
    }

    camera = new THREE.PerspectiveCamera(56, window.innerWidth / window.innerHeight, 0.1, 95);
    setupLights(THREE, scene);
    createAstroCelestialSuite(THREE, scene);

    const maxAniso = renderer.capabilities?.getMaxAnisotropy?.() || 4;
    global.OmniLabGLB.loadFromEmbeddedOrUrl('assets/models/lab-cross.glb', THREE, maxAniso)
      .then((root) => {
        scene.add(root);
        createEarthHoloSuite(THREE, scene, root);
        animRefs.tokamak = root.getObjectByName('Nuc_TokamakRing');
        animRefs.nucTurbine = root.getObjectByName('Nuc_TurbineRotor');
        animRefs.nucControlRods = root.getObjectByName('Nuc_ControlRods');
        if (animRefs.nucControlRods) {
          animRefs.nucControlRodBaseY = animRefs.nucControlRods.position.y;
        }
        animRefs.chemLiquid = root.getObjectByName('Chem_MainBeaker_Liquid');
        animRefs.chemStirBar = root.getObjectByName('Chem_MainBeaker_StirBar');
        animRefs.flameInner = root.getObjectByName('Chem_Bunsen_FlameInner');
        animRefs.flameOuter = root.getObjectByName('Chem_Bunsen_FlameOuter');
        const doorDefs = [
          { room: 'chemistry', tx: -3.50, ty: 1.75, tz: -1.00, axis: 'z', a: 'Door_Chem_LeafL', b: 'Door_Chem_LeafR', travelA: 1.54, travelB: -1.54 },
          { room: 'earth',     tx:  3.50, ty: 1.75, tz: -1.00, axis: 'z', a: 'Door_Earth_LeafL', b: 'Door_Earth_LeafR', travelA: 1.54, travelB: -1.54 },
          { room: 'astronomy', tx: -1.85, ty: 6.20, tz: -16.00, axis: 'x', a: 'Door_Astro_Leaf1', b: 'Door_Astro_Leaf2', travelA: 2.82, travelB: 1.42 },
          { room: 'nuclear',   tx:  0.00, ty: -2.60, tz: -22.00, axis: 'x', a: 'Door_Nuc_LeafL', b: 'Door_Nuc_LeafR', travelA: -1.52, travelB: 1.52 }
        ];
        animRefs.doors = doorDefs.map((def) => {
          const leafA = root.getObjectByName(def.a);
          const leafB = root.getObjectByName(def.b);
          return {
            room: def.room,
            tx: def.tx,
            ty: def.ty,
            tz: def.tz,
            axis: def.axis,
            leafA,
            leafB,
            baseA: leafA ? leafA.position[def.axis] : 0,
            baseB: leafB ? leafB.position[def.axis] : 0,
            travelA: def.travelA,
            travelB: def.travelB,
            open: 0
          };
        }).filter((d) => d.leafA || d.leafB);
        createBubbleSystem(THREE, root);
        applyHologramTheme(animRefs.holoMode || 'earth');
        syncCameraAndDoorsImmediate();
      })
      .catch(() => {});

    window.addEventListener('resize', () => {
      if (!renderer || !camera) return;
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight, false);
      backdropDirty = true;
    });

    window.addEventListener('mousemove', (e) => {
      camState.mouseX = (e.clientX / window.innerWidth - 0.5) * 2;
      camState.mouseY = (e.clientY / window.innerHeight - 0.5) * 2;
    });

    const start = performance.now();
    lastFrameTime = start;
    let slowFrames = 0;
    let degraded = false;
    backdropDirty = true;

    function loop(now) {
      const rawDt = (now - lastFrameTime) * 0.001;
      const dt = Math.min(0.05, Math.max(0.001, rawDt));
      lastFrameTime = now;

      // Adaptive performance downgrade for very low-end devices
      if (!degraded && rawDt > 0.045) {
        slowFrames++;
        if (slowFrames > 3) {
          degraded = true;
          renderer.setPixelRatio(0.8);
          if (animRefs.bubbleSystem) {
            animRefs.bubbleSystem.mesh.count = Math.min(12, animRefs.bubbleSystem.particles.length);
          }
        }
      } else if (!degraded && slowFrames > 0) {
        slowFrames = Math.max(0, slowFrames - 1);
      }

      const t = (now - start) * 0.001;
      const hasActiveSubjectPage = !!document.querySelector('[data-subject-page]:not([hidden])');
      const inLessonStage = document.body.classList.contains('in-subject')
        && !document.body.classList.contains('is-walking')
        && hasActiveSubjectPage;
      const inFocusMode = document.body.classList.contains('display-focus-mode');
      const inStaticWorkspace = !document.getElementById('labApp')?.hidden
        || !document.getElementById('lessonSelectScreen')?.hidden;
      const shouldRender = !inLessonStage && !inFocusMode && (!inStaticWorkspace || camState.queue.length > 0 || backdropDirty);
      // Pause continuous background 3D rendering inside static overlays and active 3D lesson canvases
      let renderMs = 0;
      if (shouldRender) {
        const renderStart = performance.now();
        stepCamera(t, dt, rawDt);
        renderer.render(scene, camera);
        renderMs = performance.now() - renderStart;
        backdropDirty = false;
        if (!degraded && renderMs > 35) {
          slowFrames++;
          if (slowFrames >= 3) {
            degraded = true;
            renderer.setPixelRatio(0.8);
            if (animRefs.bubbleSystem) {
              animRefs.bubbleSystem.mesh.count = Math.min(12, animRefs.bubbleSystem.particles.length);
            }
          }
        }
      }
      if (renderMs > 28) {
        // Yield main/compositor thread between slow frames so clicks and UI stay responsive
        const idleOnHome = degraded && camState.queue.length === 0 && !document.body.classList.contains('home-observing');
        const cooldown = idleOnHome ? Math.min(750, Math.round(renderMs * 2.5)) : Math.min(220, Math.round(renderMs * 1.4));
        setTimeout(() => requestAnimationFrame(loop), cooldown);
      } else {
        requestAnimationFrame(loop);
      }
    }
    requestAnimationFrame(loop);
  }

  function syncCameraAndDoorsImmediate() {
    backdropDirty = true;
    if (camera) {
      camera.position.set(camState.x, camState.y, camState.z);
      camera.rotation.order = 'YXZ';
      camera.rotation.y = camState.yaw;
      camera.rotation.x = camState.pitch;
      camera.rotation.z = 0;
    }
    if (animRefs.doors && animRefs.doors.length) {
      for (let i = 0; i < animRefs.doors.length; i++) {
        const d = animRefs.doors[i];
        const dx = camState.x - d.tx;
        const dy = camState.y - d.ty;
        const dz = camState.z - d.tz;
        const distSq = dx * dx + dy * dy + dz * dz;
        const shouldOpen = distSq < 22.5 || (camState.currentRoom === d.room && distSq < 42.25);
        d.open = shouldOpen ? 1 : 0;
        if (d.axis === 'z') {
          if (d.leafA) d.leafA.position.z = d.baseA + d.open * d.travelA;
          if (d.leafB) d.leafB.position.z = d.baseB + d.open * d.travelB;
        } else {
          if (d.leafA) d.leafA.position.x = d.baseA + d.open * d.travelA;
          if (d.leafB) d.leafB.position.x = d.baseB + d.open * d.travelB;
        }
      }
    }
    if (animRefs.earthHoloGroup) {
      animRefs.earthHoloGroup.visible = camState.x > 2.2 || camState.currentRoom === 'earth';
    }
    if (animRefs.astroGroup) {
      animRefs.astroGroup.visible = camState.y > 3.2 || camState.currentRoom === 'astronomy';
    }
  }

  function focusRoom(roomId, onArrived) {
    const normalizedRoom = roomId === 'simulation' ? 'earth' : roomId;
    const key = ROOM_PATHS[normalizedRoom] ? normalizedRoom : 'home';
    camState.onArrived = typeof onArrived === 'function' ? onArrived : null;
    backdropDirty = true;

    const inObserveMode = document.body.classList.contains('home-observing');

    // Walking transitions run only inside Observe mode; all direct workspace openings and reduced-motion states snap cleanly
    if (
      !webglReady
      || navigator.webdriver
      || !inObserveMode
      || document.body.classList.contains('display-focus-mode')
      || document.body.classList.contains('reduce-motion')
    ) {
      camState.currentRoom = key;
      const wps = ROOM_PATHS[key].waypoints;
      const last = wps[wps.length - 1];
      camState.x = last.x;
      camState.y = last.y;
      camState.z = last.z;
      camState.yaw = last.yaw;
      camState.yawVel = 0;
      camState.pitch = last.pitch;
      camState.roll = 0;
      camState.lockedTravelYaw = null;
      camState.queue = [];
      syncCameraAndDoorsImmediate();
      finishArrival();
      return;
    }

    if (key === camState.currentRoom && camState.queue.length === 0) {
      finishArrival();
      return;
    }

    const prevRoom = camState.currentRoom;
    camState.currentRoom = key;
    const queue = [];

    const isSideRoom = (r) => r === 'chemistry' || r === 'earth';
    const isStairRoom = (r) => r === 'astronomy' || r === 'nuclear';

    // Exit path from previous room without redundant detour back to main hall
    if (prevRoom === 'astronomy') {
      queue.push({ x: -1.85, y: 6.25, z: -16.2, yaw: Math.PI, pitch: -0.15, autoFace: true });
      queue.push({ x: -1.85, y: 1.85, z: -7.2, yaw: Math.PI, pitch: 0, autoFace: true });
    } else if (prevRoom === 'nuclear') {
      queue.push({ x: 0, y: -2.75, z: -19.0, yaw: Math.PI, pitch: 0, autoFace: true });
      queue.push({ x: 1.85, y: -2.75, z: -16.2, yaw: Math.PI, pitch: 0.15, autoFace: true });
      queue.push({ x: 1.85, y: 1.75, z: -7.2, yaw: Math.PI, pitch: 0, autoFace: true });
    } else if (prevRoom === 'chemistry') {
      if (key === 'home') {
        queue.push({ ...HUB_POINT, autoFace: true });
      } else if (key === 'earth') {
        queue.push({ x: 0, y: 1.75, z: -1.0, yaw: -Math.PI / 2, pitch: -0.02, autoFace: true });
      } else {
        queue.push({ x: -1.5, y: 1.75, z: -1.5, yaw: 0, pitch: 0, autoFace: true });
      }
    } else if (prevRoom === 'earth') {
      queue.push({ x: 4.15, y: 1.75, z: -0.95, yaw: Math.PI / 2, pitch: -0.02, autoFace: true });
      if (key === 'home') {
        queue.push({ ...HUB_POINT, autoFace: true });
      } else if (key === 'chemistry') {
        queue.push({ x: 0, y: 1.75, z: -1.0, yaw: Math.PI / 2, pitch: -0.04, autoFace: true });
      } else {
        queue.push({ x: 1.5, y: 1.75, z: -1.5, yaw: 0, pitch: 0, autoFace: true });
      }
    }

    if (key === 'home') {
      if (isStairRoom(prevRoom)) {
        queue.push({ ...HUB_POINT, autoFace: true });
      }
      // Walk forward to origin, then turn around to face the hallway
      queue.push({ x: 0, y: 1.66, z: 4.45, yaw: Math.PI, pitch: 0.005, autoFace: true });
      queue.push({ x: 0, y: 1.66, z: 4.45, yaw: 0, pitch: 0.005, autoFace: false });
    } else if (isSideRoom(key)) {
      const wps = ROOM_PATHS[key].waypoints;
      // Walk forward down the main hall before turning into side wings when starting from home
      if (prevRoom === 'home') {
        queue.push({ ...HUB_POINT, autoFace: true });
      }
      if (isStairRoom(prevRoom)) {
        queue.push({ x: key === 'chemistry' ? -1.4 : 1.4, y: 1.75, z: -1.35, yaw: 0, pitch: 0, autoFace: true });
      }
      for (let i = 1; i < wps.length; i++) {
        queue.push({ ...wps[i], autoFace: i < wps.length - 1 });
      }
    } else {
      ROOM_PATHS[key].waypoints.forEach((wp) => queue.push({ ...wp }));
    }
    camState.queue = queue;

    if (typeof onArrived === 'function' || (document.body.classList.contains('home-observing') && camState.queue.length > 0)) {
      document.body.classList.add('is-walking');
    } else {
      document.body.classList.remove('is-walking');
    }
    updateHudStatus();
  }

  function skipWalk() {
    if (!camState.queue.length && !document.body.classList.contains('is-walking')) return;
    const wps = ROOM_PATHS[camState.currentRoom]?.waypoints;
    const fallback = wps?.[wps.length - 1];
    const last = camState.queue[camState.queue.length - 1] || fallback;
    if (last) {
      camState.x = last.x;
      camState.y = last.y;
      camState.z = last.z;
      camState.yaw = last.yaw;
      camState.pitch = last.pitch;
    }
    camState.yawVel = 0;
    camState.roll = 0;
    camState.lockedTravelYaw = null;
    camState.queue = [];
    syncCameraAndDoorsImmediate();
    finishArrival();
  }

  function applyHologramTheme(mode) {
    const colors = { earth: 0x2dd4bf, physics: 0x60a5fa, biology: 0x34d399 };
    const hex = colors[mode] || colors.earth;
    if (animRefs.earthBaseDisc?.material) animRefs.earthBaseDisc.material.color.setHex(hex);
    if (animRefs.earthBeamCone?.material) animRefs.earthBeamCone.material.color.setHex(hex);
    if (animRefs.earthHoloSub) animRefs.earthHoloSub.visible = mode === 'earth';
    if (animRefs.physicsHoloSub) animRefs.physicsHoloSub.visible = mode === 'physics';
    if (animRefs.biologyHoloSub) animRefs.biologyHoloSub.visible = mode === 'biology';
  }

  function setChemistryLiquidColor(hex) {
    if (!animRefs.chemLiquid || !animRefs.chemLiquid.material || !global.THREE) return;
    try {
      animRefs.chemLiquid.material.color.set(hex);
      animRefs.chemLiquid.material.emissive.set(hex);
      if (animRefs.chemGlowLight) animRefs.chemGlowLight.color.set(hex);
    } catch (_) {}
  }

  function setHologramMode(mode) {
    const next = ['earth', 'physics', 'biology'].includes(mode) ? mode : 'earth';
    backdropDirty = true;
    if (animRefs.holoMode !== next) {
      animRefs.holoMode = next;
      animRefs.holoTransition = document.body.classList.contains('reduce-motion') ? 1 : 0.05;
      applyHologramTheme(next);
      global.dispatchEvent(new CustomEvent('omnilab:holochange', { detail: { mode: next } }));
    }
  }

  global.OmniLabBackdrop = {
    init,
    focusRoom,
    skipWalk,
    setChemistryLiquidColor,
    setHologramMode,
    getHologramMode: () => animRefs.holoMode || 'earth',
    getCurrentRoom: () => camState.currentRoom
  };
})(window);
