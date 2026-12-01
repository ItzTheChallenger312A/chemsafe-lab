(function (global) {
  'use strict';

function srBuildTokamakScene(THREE, lesson, sim){
  const scene = new THREE.Scene();
  scene.background = new THREE.Color(0x02030a);
  scene.fog = new THREE.FogExp2(0x02030a, .009);
  const camera = new THREE.PerspectiveCamera(37, 1, .1, 140);
  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: false, powerPreference: 'high-performance' });
  renderer.setPixelRatio(Math.min(1.75, window.devicePixelRatio || 1));
  renderer.outputEncoding = THREE.sRGBEncoding;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.22;

  const envFaces = [];
  for (let face = 0; face < 6; face++){
    const canvas = document.createElement('canvas');
    canvas.width = canvas.height = 128;
    const ctx = canvas.getContext('2d');
    const gradient = ctx.createLinearGradient(0, 0, 128, 128);
    gradient.addColorStop(0, face === 2 ? '#eef5f8' : '#8d9ba5');
    gradient.addColorStop(.24, '#46545f');
    gradient.addColorStop(.62, '#15212a');
    gradient.addColorStop(1, face % 2 ? '#31414c' : '#0d171e');
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, 128, 128);
    ctx.fillStyle = 'rgba(240,248,255,.72)';
    ctx.fillRect(12, 6, 18, 92);
    ctx.fillStyle = 'rgba(255,221,190,.28)';
    ctx.fillRect(91, 24, 9, 70);
    envFaces.push(canvas);
  }
  const envMap = new THREE.CubeTexture(envFaces);
  envMap.needsUpdate = true;
  envMap.encoding = THREE.sRGBEncoding;
  scene.environment = envMap;

  const root = new THREE.Group();
  scene.add(root);
  const highlighter = srSubjectHighlighter(THREE, scene, root);
  scene.add(camera);
  scene.add(new THREE.HemisphereLight(0xd9edf5, 0x10202a, 1.18));
  const keyLight = new THREE.DirectionalLight(0xf3f8fb, 2.5);
  keyLight.position.set(-5, 9, 7);
  scene.add(keyLight);
  const fillLight = new THREE.DirectionalLight(0x86c9e5, 1.25);
  fillLight.position.set(7, 3, 5);
  scene.add(fillLight);
  const rimLight = new THREE.DirectionalLight(0xffd2aa, 1.7);
  rimLight.position.set(-4, 5, -7);
  scene.add(rimLight);

  const steel = new THREE.MeshPhysicalMaterial({ color: 0x77848d, metalness: .94, roughness: .25, clearcoat: .45, clearcoatRoughness: .22, envMapIntensity: 1.35 });
  const steelDark = new THREE.MeshStandardMaterial({ color: 0x283640, metalness: .9, roughness: .32, envMapIntensity: 1.2 });
  const steelLight = new THREE.MeshPhysicalMaterial({ color: 0xb4c0c7, metalness: .96, roughness: .19, clearcoat: .62, envMapIntensity: 1.55 });
  const steelEdge = new THREE.LineBasicMaterial({ color: 0x071017, transparent: true, opacity: .58 });
  const copper = new THREE.MeshPhysicalMaterial({ color: 0xc28b58, metalness: .91, roughness: .22, clearcoat: .5, envMapIntensity: 1.4 });
  const copperDark = new THREE.MeshStandardMaterial({ color: 0x67462f, metalness: .86, roughness: .3 });
  const vesselMaterial = new THREE.MeshPhysicalMaterial({ color: 0x64727c, metalness: .95, roughness: .23, clearcoat: .5, envMapIntensity: 1.4 });
  const vesselInnerMaterial = new THREE.MeshStandardMaterial({ color: 0x17232b, metalness: .72, roughness: .38, side: THREE.BackSide });
  const blanketMaterial = new THREE.MeshStandardMaterial({ color: 0x87939a, metalness: .88, roughness: .3, envMapIntensity: 1.2 });
  const shieldMaterial = new THREE.MeshStandardMaterial({ color: 0x36434c, metalness: .84, roughness: .38 });
  const pipeMaterial = new THREE.MeshPhysicalMaterial({ color: 0x9eabb3, metalness: .96, roughness: .2, clearcoat: .58, envMapIntensity: 1.45 });
  const cutSteelMaterial = new THREE.MeshPhysicalMaterial({ color: 0x91a0aa, metalness: .9, roughness: .25, transparent: true, opacity: .13, depthWrite: false, side: THREE.DoubleSide, envMapIntensity: 1.2 });
  const cutCopperMaterial = new THREE.MeshPhysicalMaterial({ color: 0xd3a06d, metalness: .87, roughness: .24, transparent: true, opacity: .22, depthWrite: false, envMapIntensity: 1.15 });
  const cryostatMaterial = new THREE.MeshPhysicalMaterial({ color: 0x83919a, metalness: .92, roughness: .25, transparent: true, opacity: .2, depthWrite: false, side: THREE.DoubleSide, envMapIntensity: 1.25 });
  const domeMaterial = new THREE.MeshPhysicalMaterial({ color: 0xa5b2ba, metalness: .94, roughness: .22, transparent: true, opacity: .28, depthWrite: false, side: THREE.DoubleSide, clearcoat: .55, envMapIntensity: 1.4 });
  const divertorMaterial = new THREE.MeshStandardMaterial({ color: 0x48535b, metalness: .9, roughness: .27, emissive: 0x7a2509, emissiveIntensity: .4 });

  const addMesh = (geometry, material, position, parent = root) => {
    const mesh = new THREE.Mesh(geometry, material);
    if (position) mesh.position.set(position[0], position[1], position[2]);
    parent.add(mesh);
    return mesh;
  };
  const addBox = (size, position, material = steel, parent = root) => addMesh(new THREE.BoxGeometry(size[0], size[1], size[2]), material, position, parent);
  const addStrut = (a, b, radius = .055, material = steelDark, parent = root) => {
    const start = new THREE.Vector3(a[0], a[1], a[2]);
    const end = new THREE.Vector3(b[0], b[1], b[2]);
    const direction = end.clone().sub(start);
    const mesh = addMesh(new THREE.CylinderGeometry(radius, radius, direction.length(), 10), material, null, parent);
    mesh.position.copy(start).add(end).multiplyScalar(.5);
    mesh.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), direction.normalize());
    return mesh;
  };
  const addPipe = (points, radius = .065, material = pipeMaterial, parent = root, segments = 72) => {
    const curve = new THREE.CatmullRomCurve3(points.map(point => new THREE.Vector3(point[0], point[1], point[2])));
    return addMesh(new THREE.TubeGeometry(curve, segments, radius, 8, false), material, null, parent);
  };
  const addEdges = (mesh, material = steelEdge, parent = root) => {
    const edges = new THREE.LineSegments(new THREE.EdgesGeometry(mesh.geometry, 26), material);
    edges.position.copy(mesh.position);
    edges.quaternion.copy(mesh.quaternion);
    edges.scale.copy(mesh.scale);
    parent.add(edges);
    return edges;
  };
  const addArcPipe = (radius, y, start, length, tube, material, parent = root) => {
    const points = [];
    for (let i = 0; i <= 96; i++){
      const angle = start + length * i / 96;
      points.push([Math.cos(angle) * radius, y, Math.sin(angle) * radius]);
    }
    return addPipe(points, tube, material, parent, 96);
  };
  const partGroup = (key, parent = root) => {
    const group = new THREE.Group();
    group.userData.partKey = key;
    parent.add(group);
    return group;
  };
  const explodeParts = [];
  const explodeGroup = (group, vector, delay = 0, duration = .32) => {
    const base = group.position.clone();
    const offset = new THREE.Vector3(vector[0], vector[1], vector[2]);
    const guide = group.userData.partKey === 'tfCoils' ? null : new THREE.Line(
      new THREE.BufferGeometry().setFromPoints([base, base.clone().add(offset)]),
      new THREE.LineDashedMaterial({ color: 0x67d8ef, transparent: true, opacity: 0, dashSize: .14, gapSize: .11, depthWrite: false })
    );
    if (guide){
      guide.computeLineDistances();
      guide.visible = false;
      root.add(guide);
    }
    explodeParts.push({ group, base, vector: offset, delay, duration: clamp(duration, .16, .44), guide });
  };

  const glowCanvas = document.createElement('canvas');
  glowCanvas.width = glowCanvas.height = 128;
  const glowCtx = glowCanvas.getContext('2d');
  const glowGradient = glowCtx.createRadialGradient(64, 64, 2, 64, 64, 64);
  glowGradient.addColorStop(0, 'rgba(255,255,255,1)');
  glowGradient.addColorStop(.18, 'rgba(225,250,255,.92)');
  glowGradient.addColorStop(.48, 'rgba(90,205,255,.3)');
  glowGradient.addColorStop(1, 'rgba(20,100,180,0)');
  glowCtx.fillStyle = glowGradient;
  glowCtx.fillRect(0, 0, 128, 128);
  const glowTexture = new THREE.CanvasTexture(glowCanvas);

  const starCount = 1150;
  const starPositions = new Float32Array(starCount * 3);
  const starColors = new Float32Array(starCount * 3);
  const starColor = new THREE.Color();
  for (let i = 0; i < starCount; i++){
    const radius = 34 + srRnd(i + 41) * 44;
    const theta = srRnd(i + 901) * Math.PI * 2;
    const phi = Math.acos(2 * srRnd(i + 1801) - 1);
    starPositions[i * 3] = radius * Math.sin(phi) * Math.cos(theta);
    starPositions[i * 3 + 1] = radius * Math.cos(phi);
    starPositions[i * 3 + 2] = radius * Math.sin(phi) * Math.sin(theta);
    starColor.setHSL(.52 + srRnd(i + 2701) * .18, .35 + srRnd(i + 3601) * .45, .66 + srRnd(i + 4501) * .28);
    starColors[i * 3] = starColor.r;
    starColors[i * 3 + 1] = starColor.g;
    starColors[i * 3 + 2] = starColor.b;
  }
  const starGeometry = new THREE.BufferGeometry();
  starGeometry.setAttribute('position', new THREE.BufferAttribute(starPositions, 3));
  starGeometry.setAttribute('color', new THREE.BufferAttribute(starColors, 3));
  const stars = new THREE.Points(starGeometry, new THREE.PointsMaterial({ size: .16, map: glowTexture, vertexColors: true, transparent: true, opacity: .9, depthWrite: false, blending: THREE.AdditiveBlending, sizeAttenuation: true }));
  stars.frustumCulled = false;
  scene.add(stars);
  const nebulae = [
    { position: [-19, 8, -27], color: 0x255cff, scale: 36, opacity: .13 },
    { position: [23, -4, -31], color: 0xb72dff, scale: 32, opacity: .1 },
    { position: [8, 17, -39], color: 0x00d5ff, scale: 30, opacity: .09 },
    { position: [-25, -9, -34], color: 0xff3d8d, scale: 28, opacity: .07 }
  ].map(item => {
    const sprite = new THREE.Sprite(new THREE.SpriteMaterial({ map: glowTexture, color: item.color, transparent: true, opacity: item.opacity, depthWrite: false, blending: THREE.AdditiveBlending }));
    sprite.position.set(item.position[0], item.position[1], item.position[2]);
    sprite.scale.set(item.scale, item.scale, 1);
    sprite.renderOrder = -5;
    scene.add(sprite);
    return sprite;
  });

  const gridUniforms = { uTime: { value: 0 }, uEnergy: { value: .5 } };
  const gridGeometry = new THREE.PlaneGeometry(36, 36, 120, 120);
  gridGeometry.rotateX(-Math.PI / 2);
  const gridMaterial = new THREE.ShaderMaterial({
    uniforms: gridUniforms,
    transparent: true,
    depthWrite: false,
    side: THREE.DoubleSide,
    blending: THREE.AdditiveBlending,
    extensions: { derivatives: true },
    vertexShader: `
      uniform float uTime;
      uniform float uEnergy;
      varying vec3 vWorld;
      varying float vWave;
      void main(){
        vec3 p = position;
        float r = length(p.xz);
        float wave = sin(r * 1.55 - uTime * .62) * .16;
        wave += sin(p.x * .72 + uTime * .35) * cos(p.z * .64 - uTime * .28) * .08;
        float well = exp(-r * r * .075) * uEnergy * .62;
        p.y += wave * (.32 + uEnergy * .36) - well;
        vWave = wave;
        vec4 world = modelMatrix * vec4(p, 1.0);
        vWorld = world.xyz;
        gl_Position = projectionMatrix * viewMatrix * world;
      }
    `,
    fragmentShader: `
      uniform float uTime;
      uniform float uEnergy;
      varying vec3 vWorld;
      varying float vWave;
      void main(){
        float r = length(vWorld.xz);
        float fade = 1.0 - smoothstep(8.0, 18.0, r);
        vec2 coord = vWorld.xz / .62;
        vec2 cell = abs(fract(coord - .5) - .5) / max(fwidth(coord), vec2(.0001));
        float line = 1.0 - min(min(cell.x, cell.y), 1.0);
        float rings = smoothstep(.93, 1.0, sin(r * 2.2 - uTime * .5) * .5 + .5) * .12;
        vec3 color = mix(vec3(.02, .08, .13), vec3(.08, .55, .72), clamp(.25 + uEnergy * .55 + vWave * .2, 0.0, 1.0));
        float alpha = (line * .26 + rings) * fade * (.55 + uEnergy * .45);
        gl_FragColor = vec4(color, alpha);
      }
    `
  });
  const grid = new THREE.Mesh(gridGeometry, gridMaterial);
  grid.position.y = -3.03;
  scene.add(grid);
  const shadowCanvas = document.createElement('canvas');
  shadowCanvas.width = shadowCanvas.height = 128;
  const shadowCtx = shadowCanvas.getContext('2d');
  const shadowGradient = shadowCtx.createRadialGradient(64, 64, 10, 64, 64, 64);
  shadowGradient.addColorStop(0, 'rgba(0,0,0,.78)');
  shadowGradient.addColorStop(.6, 'rgba(0,0,0,.34)');
  shadowGradient.addColorStop(1, 'rgba(0,0,0,0)');
  shadowCtx.fillStyle = shadowGradient;
  shadowCtx.fillRect(0, 0, 128, 128);
  const shadowTexture = new THREE.CanvasTexture(shadowCanvas);
  const contactShadow = addMesh(new THREE.PlaneGeometry(11, 9), new THREE.MeshBasicMaterial({ map: shadowTexture, transparent: true, opacity: .72, depthWrite: false }), [0, -3.01, 0], scene);
  contactShadow.rotation.x = -Math.PI / 2;

  const baseGroup = partGroup('support');
  const baseRing = addMesh(new THREE.TorusGeometry(3.65, .14, 12, 120), steelDark, [0, -2.7, 0], baseGroup);
  baseRing.rotation.x = Math.PI / 2;
  const baseTop = addMesh(new THREE.TorusGeometry(3.25, .1, 10, 120), steel, [0, -2.35, 0], baseGroup);
  baseTop.rotation.x = Math.PI / 2;
  for (let i = 0; i < 18; i++){
    const angle = i / 18 * Math.PI * 2;
    const radial = new THREE.Vector3(Math.cos(angle), 0, Math.sin(angle));
    addStrut([radial.x * 3.12, -2.28, radial.z * 3.12], [radial.x * 3.62, -2.68, radial.z * 3.62], .07, steelDark, baseGroup);
    if (i % 3 === 0){
      addBox([.44, .22, .44], [radial.x * 3.66, -2.88, radial.z * 3.66], steelDark, baseGroup);
      addStrut([radial.x * 3.35, -2.45, radial.z * 3.35], [radial.x * 4.35, -2.72, radial.z * 4.35], .085, steel, baseGroup);
      addBox([.5, .28, .62], [radial.x * 4.45, -2.76, radial.z * 4.45], steelDark, baseGroup).rotation.y = -angle;
    }
  }
  explodeGroup(baseGroup, [0, -2.6, 0], .58, .26);

  const cryostatGroup = partGroup('cryostat');
  const cutAngle = 1.92;
  const shellStart = Math.PI / 2 + cutAngle * .5;
  const shellLength = Math.PI * 2 - cutAngle;
  const cryostatRadius = 3.22, cryostatBottom = -2.55, cryostatTop = 2.98;
  const shell = addMesh(new THREE.CylinderGeometry(cryostatRadius, cryostatRadius, cryostatTop - cryostatBottom, 96, 1, true, shellStart, shellLength), cryostatMaterial, [0, (cryostatTop + cryostatBottom) * .5, 0], cryostatGroup);
  addEdges(shell, steelEdge, cryostatGroup);
  [cryostatBottom, -.92, 1.1, cryostatTop].forEach(y => addArcPipe(cryostatRadius + .035, y, shellStart, shellLength, .085, steelLight, cryostatGroup));
  for (let i = 0; i <= 30; i++){
    const angle = shellStart + shellLength * i / 30;
    const x = Math.cos(angle) * cryostatRadius, z = Math.sin(angle) * cryostatRadius;
    addBox([.075, cryostatTop - cryostatBottom - .12, .11], [x, (cryostatTop + cryostatBottom) * .5, z], steelDark, cryostatGroup).rotation.y = -angle;
  }
  explodeGroup(cryostatGroup, [-5.2, .15, -2.2], .08, .36);

  const domeGroup = partGroup('cryostat');
  const deckShape = new THREE.Shape();
  deckShape.absarc(0, 0, cryostatRadius, shellStart, shellStart + shellLength, false);
  deckShape.lineTo(Math.cos(shellStart + shellLength) * .7, Math.sin(shellStart + shellLength) * .7);
  deckShape.absarc(0, 0, .7, shellStart + shellLength, shellStart, true);
  deckShape.closePath();
  const deck = addMesh(new THREE.ExtrudeGeometry(deckShape, { depth: .11, bevelEnabled: true, bevelSegments: 2, bevelSize: .025, bevelThickness: .025, curveSegments: 48 }), domeMaterial, [0, cryostatTop, 0], domeGroup);
  deck.rotation.x = Math.PI / 2;
  addArcPipe(cryostatRadius, cryostatTop + .1, shellStart, shellLength, .1, steelLight, domeGroup);
  addArcPipe(.73, cryostatTop + .12, shellStart, shellLength, .085, steelLight, domeGroup);
  for (let i = 0; i <= 24; i++){
    const angle = shellStart + shellLength * i / 24;
    addStrut([Math.cos(angle) * .74, cryostatTop + .13, Math.sin(angle) * .74], [Math.cos(angle) * (cryostatRadius - .06), cryostatTop + .13, Math.sin(angle) * (cryostatRadius - .06)], .037, steelLight, domeGroup);
  }
  for (let i = 0; i < 8; i++){
    const angle = shellStart + shellLength * (i + .5) / 8;
    addStrut([Math.cos(angle) * 1.05, cryostatTop - .42, Math.sin(angle) * 1.05], [Math.cos(angle) * .67, cryostatTop + .02, Math.sin(angle) * .67], .028, steelDark, domeGroup);
  }
  explodeGroup(domeGroup, [0, 5.4, -.8], .02, .4);

  const vesselGroup = partGroup('vacuumVessel');
  const vesselRadius = 2.08, vesselTube = .73;
  const vesselGeometry = new THREE.TorusGeometry(vesselRadius, vesselTube, 36, 180, shellLength);
  vesselGeometry.rotateZ(shellStart);
  vesselGeometry.rotateX(Math.PI / 2);
  addMesh(vesselGeometry, vesselMaterial, [0, -.05, 0], vesselGroup);
  const innerGeometry = new THREE.TorusGeometry(vesselRadius, vesselTube - .065, 28, 160, shellLength);
  innerGeometry.rotateZ(shellStart);
  innerGeometry.rotateX(Math.PI / 2);
  addMesh(innerGeometry, vesselInnerMaterial, [0, -.05, 0], vesselGroup);
  [shellStart, shellStart + shellLength].forEach(angle => {
    const radial = new THREE.Vector3(Math.cos(angle), 0, Math.sin(angle));
    const tangent = new THREE.Vector3(-Math.sin(angle), 0, Math.cos(angle));
    const basis = new THREE.Matrix4().makeBasis(radial, new THREE.Vector3(0, 1, 0), tangent);
    const rim = addMesh(new THREE.TorusGeometry(vesselTube, .038, 10, 80), steelLight, [radial.x * vesselRadius, -.05, radial.z * vesselRadius], vesselGroup);
    rim.quaternion.setFromRotationMatrix(basis);
  });
  explodeGroup(vesselGroup, [4.7, .65, -1.8], .18, .36);

  const solenoidGroup = partGroup('centralSolenoid');
  addMesh(new THREE.CylinderGeometry(.46, .46, 4.62, 64), steel, [0, .59, 0], solenoidGroup);
  addMesh(new THREE.CylinderGeometry(.25, .25, 4.76, 40), new THREE.MeshStandardMaterial({ color: 0x8bd4e5, emissive: 0x174c5b, emissiveIntensity: .45, metalness: .5, roughness: .27 }), [0, .59, 0], solenoidGroup);
  const solenoidPoints = [];
  for (let i = 0; i <= 1200; i++){
    const u = i / 1200, angle = u * Math.PI * 2 * 58;
    solenoidPoints.push(new THREE.Vector3(Math.cos(angle) * .475, -1.63 + u * 4.44, Math.sin(angle) * .475));
  }
  addMesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(solenoidPoints), 1400, .017, 6, false), copper, null, solenoidGroup);
  [-1.35, -.72, -.08, .56, 1.2, 1.84, 2.48, 2.84].forEach(y => {
    const band = addMesh(new THREE.TorusGeometry(.505, .042, 10, 64), steelLight, [0, y, 0], solenoidGroup);
    band.rotation.x = Math.PI / 2;
  });
  [-1, 1].forEach(side => {
    addMesh(new THREE.CylinderGeometry(.56, .56, .13, 48), steelDark, [0, side < 0 ? -1.76 : 3.02, 0], solenoidGroup);
    addMesh(new THREE.CylinderGeometry(.31, .31, .2, 32), steelLight, [0, side < 0 ? -1.89 : 3.14, 0], solenoidGroup);
  });
  explodeGroup(solenoidGroup, [-2.2, 3.4, 1.2], .28, .34);

  function dCoilShape(scale = 1){
    const shape = new THREE.Shape();
    shape.moveTo(-.7 * scale, -1.28 * scale);
    shape.lineTo(.42 * scale, -1.28 * scale);
    shape.quadraticCurveTo(.88 * scale, -1.28 * scale, .98 * scale, -.78 * scale);
    shape.lineTo(1.08 * scale, .72 * scale);
    shape.quadraticCurveTo(1.08 * scale, 1.28 * scale, .42 * scale, 1.28 * scale);
    shape.lineTo(-.7 * scale, 1.28 * scale);
    shape.quadraticCurveTo(-.9 * scale, 1.28 * scale, -.9 * scale, 1.08 * scale);
    shape.lineTo(-.9 * scale, -1.08 * scale);
    shape.quadraticCurveTo(-.9 * scale, -1.28 * scale, -.7 * scale, -1.28 * scale);
    const hole = new THREE.Path();
    hole.moveTo(-.53 * scale, -1.05 * scale);
    hole.lineTo(.35 * scale, -1.05 * scale);
    hole.quadraticCurveTo(.72 * scale, -1.05 * scale, .8 * scale, -.66 * scale);
    hole.lineTo(.88 * scale, .61 * scale);
    hole.quadraticCurveTo(.88 * scale, 1.05 * scale, .35 * scale, 1.05 * scale);
    hole.lineTo(-.53 * scale, 1.05 * scale);
    hole.quadraticCurveTo(-.71 * scale, 1.05 * scale, -.71 * scale, .86 * scale);
    hole.lineTo(-.71 * scale, -.86 * scale);
    hole.quadraticCurveTo(-.71 * scale, -1.05 * scale, -.53 * scale, -1.05 * scale);
    hole.closePath();
    shape.holes.push(hole);
    return shape;
  }
  const coilCaseGeometry = new THREE.ExtrudeGeometry(dCoilShape(1), { depth: .32, bevelEnabled: true, bevelSegments: 3, bevelSize: .045, bevelThickness: .045, curveSegments: 14 });
  coilCaseGeometry.translate(0, 0, -.16);
  const windingGeometry = new THREE.ExtrudeGeometry(dCoilShape(.9), { depth: .35, bevelEnabled: true, bevelSegments: 2, bevelSize: .024, bevelThickness: .024, curveSegments: 12 });
  windingGeometry.translate(0, 0, -.175);
  const coilAssemblies = [];
  for (let i = 0; i < 18; i++){
    const angle = i / 18 * Math.PI * 2;
    const radial = new THREE.Vector3(Math.cos(angle), 0, Math.sin(angle));
    const tangent = new THREE.Vector3(-Math.sin(angle), 0, Math.cos(angle));
    const basis = new THREE.Matrix4().makeBasis(radial, new THREE.Vector3(0, 1, 0), tangent);
    const assembly = partGroup('tfCoils');
    assembly.position.copy(radial).multiplyScalar(2.24);
    assembly.quaternion.setFromRotationMatrix(basis);
    assembly.scale.y = 1.18;
    const cutSide = Math.sin(angle) > -.12;
    const casing = addMesh(coilCaseGeometry, cutSide ? cutSteelMaterial : steelDark, null, assembly);
    if (!cutSide) addEdges(casing, steelEdge, assembly);
    for (let layer = 0; layer < 3; layer++){
      const winding = addMesh(windingGeometry, cutSide ? cutCopperMaterial : (layer === 1 ? copperDark : copper), null, assembly);
      winding.translateZ((layer - 1) * .058);
      winding.scale.setScalar(1 - layer * .028);
    }
    coilAssemblies.push({ group: assembly, radial });
    explodeGroup(assembly, [radial.x * 4.1, (i % 3 - 1) * .18, radial.z * 4.1], .04 + i / 18 * .4, .32);
  }

  const blanketGroup = partGroup('blanket');
  for (let i = 0; i < 18; i++){
    const angle = i / 18 * Math.PI * 2;
    if (Math.abs(Math.atan2(Math.sin(angle - Math.PI / 2), Math.cos(angle - Math.PI / 2))) < .78) continue;
    const radial = new THREE.Vector3(Math.cos(angle), 0, Math.sin(angle));
    const tangent = new THREE.Vector3(-Math.sin(angle), 0, Math.cos(angle));
    const module = new THREE.Group();
    module.position.set(radial.x * 2.83, -.04, radial.z * 2.83);
    module.rotation.y = -angle;
    module.scale.y = 1.45;
    blanketGroup.add(module);
    addBox([.32, 1.34, .62], [0, 0, 0], shieldMaterial, module);
    for (let row = 0; row < 4; row++){
      addBox([.36, .235, .55], [radial.x * .04, -.48 + row * .32, 0], blanketMaterial, module);
      addBox([.375, .022, .57], [radial.x * .045, -.36 + row * .32, 0], copperDark, module);
    }
  }
  explodeGroup(blanketGroup, [3.1, 2.2, -2.7], .36, .34);

  const pfGroup = partGroup('pfCoils');
  [[-1.62, 2.9], [-2.02, 3.08], [1.48, 2.92], [2.42, 3.08]].forEach(([y, radius], index) => {
    const coil = addMesh(new THREE.TorusGeometry(radius, index % 2 ? .06 : .078, 10, 128), index % 2 ? copperDark : copper, [0, y, 0], pfGroup);
    coil.rotation.x = Math.PI / 2;
    const band = addMesh(new THREE.TorusGeometry(radius, .088, 8, 128), steelDark, [0, y, 0], pfGroup);
    band.rotation.x = Math.PI / 2;
    band.scale.z = .72;
  });
  explodeGroup(pfGroup, [0, -2.2, -3.9], .46, .3);

  const divertorGroup = partGroup('divertor');
  for (let i = 0; i < 13; i++){
    const angle = -.95 + i / 12 * 4.15;
    const radial = new THREE.Vector3(Math.cos(angle), 0, Math.sin(angle));
    const target = addBox([.42, .16, .7], [radial.x * 2.05, -1.34, radial.z * 2.05], divertorMaterial, divertorGroup);
    target.rotation.y = -angle;
    target.rotation.z = radial.x * .08;
    addPipe([[radial.x * 2.42, -.92, radial.z * 2.42], [radial.x * 2.18, -1.16, radial.z * 2.18], [radial.x * 1.92, -1.31, radial.z * 1.92]], .045, copperDark, divertorGroup, 24);
  }
  explodeGroup(divertorGroup, [3.6, -2.7, 2.2], .6, .26);

  const coolingGroup = partGroup('cooling');
  addArcPipe(3.05, 2.72, shellStart, shellLength, .09, pipeMaterial, coolingGroup);
  addArcPipe(2.86, 2.57, shellStart, shellLength, .052, copperDark, coolingGroup);
  addArcPipe(3.18, -2.12, shellStart, shellLength, .085, pipeMaterial, coolingGroup);
  for (let i = 0; i < 8; i++){
    const angle = shellStart + shellLength * (i + .35) / 8.4;
    const side = Math.cos(angle);
    addPipe([[Math.cos(angle) * 3.04, 2.72, Math.sin(angle) * 3.04], [side * 3.58, 2.22, Math.sin(angle) * 3.58], [side * 3.62, -.3, Math.sin(angle) * 3.62], [side * 3.42, -2.12, Math.sin(angle) * 3.42]], .072, pipeMaterial, coolingGroup);
    addBox([.34, .42, .3], [side * 3.62, .55, Math.sin(angle) * 3.62], steelDark, coolingGroup).rotation.y = -angle;
  }
  explodeGroup(coolingGroup, [5.6, 2.3, 1.4], .22, .34);

  const portGroup = partGroup('ports');
  const yAxis = new THREE.Vector3(0, 1, 0), zAxis = new THREE.Vector3(0, 0, 1);
  for (let i = 0; i < 15; i++){
    const angle = i / 15 * Math.PI * 2;
    const radial = new THREE.Vector3(Math.cos(angle), 0, Math.sin(angle));
    const port = addMesh(new THREE.CylinderGeometry(.14, .19, .82, 18), steelDark, [radial.x * 3.58, -.42, radial.z * 3.58], portGroup);
    port.quaternion.setFromUnitVectors(yAxis, radial);
    const collar = addMesh(new THREE.TorusGeometry(.22, .045, 8, 36), steelLight, [radial.x * 3.99, -.42, radial.z * 3.99], portGroup);
    collar.quaternion.setFromUnitVectors(zAxis, radial);
    const flange = addBox([.12, .58, .58], [radial.x * 4.05, -.42, radial.z * 4.05], steel, portGroup);
    flange.rotation.y = -angle;
    addBox([.14, .32, .32], [radial.x * 4.16, -.42, radial.z * 4.16], shieldMaterial, portGroup).rotation.y = -angle;
  }
  explodeGroup(portGroup, [-4.9, -.6, 2.8], .42, .32);

  const plasmaGroup = partGroup('plasma');
  plasmaGroup.position.y = -.05;
  const plasmaUniforms = { uTime: { value: 0 }, uHeat: { value: .5 }, uField: { value: .5 }, uEnergy: { value: .5 } };
  const hotUniforms = { uTime: { value: 0 }, uHeat: { value: .6 }, uField: { value: .5 }, uEnergy: { value: .5 } };
  const plasmaMaterial = new THREE.ShaderMaterial({
    uniforms: plasmaUniforms,
    transparent: true,
    depthWrite: false,
    side: THREE.DoubleSide,
    blending: THREE.AdditiveBlending,
    vertexShader: `
      varying vec2 vUv;
      varying vec3 vNormal;
      varying vec3 vView;
      void main(){
        vUv = uv;
        vNormal = normalize(normalMatrix * normal);
        vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
        vView = -mvPosition.xyz;
        gl_Position = projectionMatrix * mvPosition;
      }
    `,
    fragmentShader: `
      uniform float uTime;
      uniform float uHeat;
      uniform float uField;
      uniform float uEnergy;
      varying vec2 vUv;
      varying vec3 vNormal;
      varying vec3 vView;
      void main(){
        float fresnel = pow(1.0 - abs(dot(normalize(vNormal), normalize(vView))), 2.2);
        float bands = .5 + .5 * sin(vUv.x * 92.0 - uTime * 4.2 + vUv.y * 14.0);
        float filament = pow(bands, 9.0);
        float flow = .5 + .5 * sin(vUv.x * 34.0 - uTime * 2.4 - vUv.y * 8.0);
        vec3 cool = vec3(.12, .12, .95);
        vec3 violet = vec3(.66, .14, 1.0);
        vec3 hot = vec3(1.0, .36, .1);
        vec3 color = mix(cool, violet, clamp(uHeat * .85 + uField * .2, 0.0, 1.0));
        color = mix(color, hot, clamp(filament * .72 + uHeat * .18, 0.0, 1.0));
        float pulse = .78 + .22 * sin(uTime * 2.1 + vUv.x * 18.0);
        float alpha = (.13 + fresnel * .52 + filament * .38 + flow * .07) * pulse * (.62 + uEnergy * .6);
        gl_FragColor = vec4(color * (.7 + uEnergy * 1.05), alpha);
      }
    `
  });
  const plasmaHotMaterial = new THREE.ShaderMaterial({
    uniforms: hotUniforms,
    transparent: true,
    depthWrite: false,
    side: THREE.DoubleSide,
    blending: THREE.AdditiveBlending,
    vertexShader: `
      varying vec2 vUv;
      varying vec3 vNormal;
      varying vec3 vView;
      void main(){
        vUv = uv;
        vNormal = normalize(normalMatrix * normal);
        vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
        vView = -mvPosition.xyz;
        gl_Position = projectionMatrix * mvPosition;
      }
    `,
    fragmentShader: `
      uniform float uTime;
      uniform float uHeat;
      uniform float uField;
      uniform float uEnergy;
      varying vec2 vUv;
      varying vec3 vNormal;
      varying vec3 vView;
      void main(){
        float fresnel = pow(1.0 - abs(dot(normalize(vNormal), normalize(vView))), 2.0);
        float bands = .5 + .5 * sin(vUv.x * 128.0 - uTime * 7.2 + vUv.y * 24.0);
        float filament = pow(bands, 12.0);
        vec3 color = mix(vec3(1.0, .12, .02), vec3(1.0, .82, .28), clamp(uHeat * .7 + filament * .6, 0.0, 1.0));
        float pulse = .82 + .18 * sin(uTime * 3.4 - vUv.x * 26.0);
        float alpha = (.1 + fresnel * .32 + filament * .52) * pulse * (.7 + uEnergy * .55);
        gl_FragColor = vec4(color * (1.0 + uEnergy * 1.4), alpha);
      }
    `
  });
  const plasmaGeometry = new THREE.TorusGeometry(2.08, .46, 48, 192);
  plasmaGeometry.rotateX(Math.PI / 2);
  const plasmaTorus = addMesh(plasmaGeometry, plasmaMaterial, [0, 0, 0], plasmaGroup);
  plasmaTorus.renderOrder = 3;
  const hotGeometry = new THREE.TorusGeometry(2.08, .31, 36, 160);
  hotGeometry.rotateX(Math.PI / 2);
  const plasmaHot = addMesh(hotGeometry, plasmaHotMaterial, [0, 0, 0], plasmaGroup);
  plasmaHot.renderOrder = 4;
  const plasmaAura = new THREE.Sprite(new THREE.SpriteMaterial({ map: glowTexture, color: 0x7b35ff, transparent: true, opacity: .12, depthWrite: false, blending: THREE.AdditiveBlending }));
  plasmaAura.scale.set(6.4, 4.2, 1);
  plasmaGroup.add(plasmaAura);
  const plasmaLight = new THREE.PointLight(0xb45cff, 4.2, 9, 2);
  plasmaLight.position.set(0, -.1, 1.4);
  plasmaGroup.add(plasmaLight);
  const glowSprites = [];
  for (let i = 0; i < 7; i++){
    const angle = -.8 + i / 6 * 3.7;
    const glow = new THREE.Sprite(new THREE.SpriteMaterial({ map: glowTexture, color: i % 2 ? 0xff8c62 : 0xa45cff, transparent: true, opacity: .13, depthWrite: false, blending: THREE.AdditiveBlending }));
    glow.position.set(Math.cos(angle) * 2.08, Math.sin(i * 1.7) * .12, Math.sin(angle) * 2.08);
    plasmaGroup.add(glow);
    glowSprites.push(glow);
  }

  const fieldGroup = new THREE.Group();
  plasmaGroup.add(fieldGroup);
  const fieldMaterials = [];
  for (let i = 0; i < 8; i++){
    const points = [];
    const offset = i / 8 * Math.PI * 2;
    for (let j = 0; j <= 180; j++){
      const theta = j / 180 * Math.PI * 2;
      const phi = theta * 3 + offset;
      const radius = 2.62;
      points.push(new THREE.Vector3(Math.cos(theta) * radius, Math.sin(phi) * .76, Math.sin(theta) * radius));
    }
    const material = new THREE.LineBasicMaterial({ color: i % 2 ? 0x48dfff : 0xb168ff, transparent: true, opacity: .1, depthWrite: false, blending: THREE.AdditiveBlending });
    const line = new THREE.Line(new THREE.BufferGeometry().setFromPoints(points), material);
    fieldGroup.add(line);
    fieldMaterials.push(material);
  }
  for (let i = 0; i < 3; i++){
    const points = [];
    const radius = 2.34 + i * .22;
    for (let j = 0; j <= 160; j++){
      const angle = j / 160 * Math.PI * 2;
      points.push(new THREE.Vector3(Math.cos(angle) * radius, -.42 + i * .42, Math.sin(angle) * radius));
    }
    const material = new THREE.LineBasicMaterial({ color: 0x63e6ff, transparent: true, opacity: .08, depthWrite: false, blending: THREE.AdditiveBlending });
    fieldGroup.add(new THREE.LineLoop(new THREE.BufferGeometry().setFromPoints(points), material));
    fieldMaterials.push(material);
  }

  const compactDevice = window.matchMedia('(max-width: 720px)').matches || (navigator.hardwareConcurrency && navigator.hardwareConcurrency <= 4);
  const particleCount = compactDevice ? 6200 : 11200;
  const particlePositions = new Float32Array(particleCount * 3);
  const particleColors = new Float32Array(particleCount * 3);
  const particleAngles = new Float32Array(particleCount);
  const particleTubes = new Float32Array(particleCount);
  const particleRadii = new Float32Array(particleCount);
  const particleSpeeds = new Float32Array(particleCount);
  const particleSeeds = new Float32Array(particleCount);
  const particleSizes = new Float32Array(particleCount);
  const violet = new THREE.Color(0xb46cff), orange = new THREE.Color(0xffa05e), cyan = new THREE.Color(0x63e6ff);
  for (let i = 0; i < particleCount; i++){
    particleAngles[i] = srRnd(i, 911) * Math.PI * 2;
    particleTubes[i] = srRnd(i, 912) * Math.PI * 2;
    particleRadii[i] = .12 + srRnd(i, 913) * .36;
    particleSpeeds[i] = .18 + srRnd(i, 914) * .52;
    particleSeeds[i] = srRnd(i, 915);
    particleSizes[i] = .75 + srRnd(i, 916) * 1.65;
    const color = violet.clone().lerp(srRnd(i, 917) > .82 ? cyan : orange, srRnd(i, 918));
    particleColors.set([color.r, color.g, color.b], i * 3);
  }
  const particleGeometry = new THREE.BufferGeometry();
  particleGeometry.setAttribute('position', new THREE.BufferAttribute(particlePositions, 3));
  particleGeometry.setAttribute('aColor', new THREE.BufferAttribute(particleColors, 3));
  particleGeometry.setAttribute('aAngle', new THREE.BufferAttribute(particleAngles, 1));
  particleGeometry.setAttribute('aTube', new THREE.BufferAttribute(particleTubes, 1));
  particleGeometry.setAttribute('aRadius', new THREE.BufferAttribute(particleRadii, 1));
  particleGeometry.setAttribute('aSpeed', new THREE.BufferAttribute(particleSpeeds, 1));
  particleGeometry.setAttribute('aSeed', new THREE.BufferAttribute(particleSeeds, 1));
  particleGeometry.setAttribute('aSize', new THREE.BufferAttribute(particleSizes, 1));
  const particleUniforms = { uTime: { value: 0 }, uCurrent: { value: .3 }, uField: { value: .5 }, uStability: { value: .95 }, uEnergy: { value: .5 }, uPixelRatio: { value: renderer.getPixelRatio() } };
  const particleMaterial = new THREE.ShaderMaterial({
    uniforms: particleUniforms,
    transparent: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
    vertexShader: `
      uniform float uTime;
      uniform float uCurrent;
      uniform float uField;
      uniform float uStability;
      uniform float uEnergy;
      uniform float uPixelRatio;
      attribute vec3 aColor;
      attribute float aAngle;
      attribute float aTube;
      attribute float aRadius;
      attribute float aSpeed;
      attribute float aSeed;
      attribute float aSize;
      varying vec3 vColor;
      varying float vAlpha;
      void main(){
        float t = uTime * (.32 + aSpeed * .62) * (.65 + uCurrent * .75);
        float theta = aAngle + t * (.42 + aSpeed * .46);
        float phi = aTube + theta * 2.0 + t * .72;
        float instability = (1.0 - uStability) * sin(theta * 9.0 + uTime * 5.2 + aSeed * 6.2831) * (.04 + uEnergy * .055);
        float tube = aRadius * (.82 + .18 * sin(phi * 2.0 + aSeed * 6.2831)) + instability;
        float ring = 2.08 + tube * cos(phi);
        vec3 p = vec3(ring * cos(theta), tube * sin(phi), ring * sin(theta));
        vec4 mvPosition = modelViewMatrix * vec4(p, 1.0);
        gl_Position = projectionMatrix * mvPosition;
        gl_PointSize = clamp(aSize * (.7 + uEnergy * .8) * (86.0 / max(1.0, -mvPosition.z)) * uPixelRatio, 1.0, 15.0);
        vColor = aColor;
        vAlpha = (.38 + .62 * aSeed) * (.65 + uField * .35);
      }
    `,
    fragmentShader: `
      uniform float uEnergy;
      varying vec3 vColor;
      varying float vAlpha;
      void main(){
        float d = length(gl_PointCoord - .5);
        float alpha = smoothstep(.5, .02, d) * vAlpha;
        if (alpha < .01) discard;
        gl_FragColor = vec4(vColor * (.8 + uEnergy * 1.4), alpha);
      }
    `
  });
  const particles = new THREE.Points(particleGeometry, particleMaterial);
  particles.frustumCulled = false;
  particles.renderOrder = 5;
  plasmaGroup.add(particles);
  explodeGroup(plasmaGroup, [0, .55, 3], .5, .32);

  const labelPoint = (group, point) => group.localToWorld(new THREE.Vector3(point[0], point[1], point[2]));
  const labels = () => [
    { key: 'cryostat', point: labelPoint(domeGroup, [-2.35, 2.98, .4]), label: ['Buồng lạnh / Cryostat', 'Cryostat vessel', '低温恒温器', 'クライオスタット', '크라이오스탯', 'Vase cryostatique'] },
    { key: 'vacuumVessel', point: labelPoint(vesselGroup, [-2.2, .42, .72]), label: ['Buồng chân không', 'Vacuum vessel', '真空室', '真空容器', '진공 용기', 'Chambre à vide'] },
    { key: 'tfCoils', point: labelPoint(coilAssemblies[14].group, [.55, 1.12, .12]), label: ['Cuộn từ xoắn D', 'D-shaped TF coils', 'D 形环向场线圈', 'D 形トロイダルコイル', 'D형 토로이달 코일', 'Bobines toroïdales en D'] },
    { key: 'centralSolenoid', point: labelPoint(solenoidGroup, [0, 2.15, .48]), label: ['Solenoid trung tâm', 'Central solenoid', '中心螺线管', '中央ソレノイド', '중앙 솔레노이드', 'Solénoïde central'] },
    { key: 'plasma', point: labelPoint(plasmaGroup, [.7, .18, 2.03]), label: ['Plasma xoắn', 'Confined plasma', '受约束等离子体', '閉じ込めプラズマ', '가둔 플라즈마', 'Plasma confiné'] },
    { key: 'blanket', point: labelPoint(blanketGroup, [-2.72, .45, .35]), label: ['Lớp chắn / Blanket', 'Breeding blanket', '产氚包层', '増殖ブランケット', '증식 블랭킷', 'Couverture tritigène'] },
    { key: 'divertor', point: labelPoint(divertorGroup, [.5, -1.34, 2.05]), label: ['Divertor thải nhiệt', 'Divertor', '偏滤器', 'ダイバーター', '디버터', 'Diverteur'] },
    { key: 'cooling', point: labelPoint(coolingGroup, [2.95, 2.72, .55]), label: ['Hệ thống làm mát', 'Cooling system', '冷却系统', '冷却系', '냉각 계통', 'Système de refroidissement'] }
  ];

  const raycaster = new THREE.Raycaster();
  const pointer = new THREE.Vector2();
  function pick(clientX, clientY){
    const rect = renderer.domElement.getBoundingClientRect();
    pointer.set((clientX - rect.left) / rect.width * 2 - 1, -(clientY - rect.top) / rect.height * 2 + 1);
    raycaster.setFromCamera(pointer, camera);
    const hits = raycaster.intersectObjects(root.children, true);
    for (const hit of hits){
      let object = hit.object, key = '';
      while (object && object !== root){
        if (object.userData.partKey){ key = object.userData.partKey; break; }
        object = object.parent;
      }
      if (!key) continue;
      if (key === 'cryostat' && sim.cutaway && hit.object.material?.opacity < .35) continue;
      return key;
    }
    return '';
  }

  function update(time, state, delta, controls){
    const t = time * .001;
    const values = state.displayParams || state.params;
    const current = clamp(srNum(values[0], 5) / 15, 0, 1);
    const field = clamp(srNum(values[1], 5) / 8, 0, 1);
    const heat = clamp(.4 + current * .36 + field * .24, 0, 1);
    const blend = 1 - Math.exp(-Math.max(0, delta) / 110);
    const explosion = clamp(srNum(state.tokamakExplode, 0), 0, 1);
    const target = clamp(srNum(state.tokamakExplodeTarget, 0), 0, 1);
    if (Math.abs(target - explosion) > .0001) state.tokamakAssemblyDirection = Math.sign(target - explosion);
    const assemblyMoving = !state.tokamakAssemblyPaused && Math.abs(target - explosion) > .0001;
    explodeParts.forEach(part => {
      const local = clamp((explosion - part.delay) / part.duration, 0, 1);
      const eased = local * local * (3 - 2 * local);
      part.group.position.copy(part.base).addScaledVector(part.vector, eased);
      if (part.guide){
        const end = part.base.clone().addScaledVector(part.vector, eased);
        const positions = part.guide.geometry.attributes.position;
        positions.setXYZ(1, end.x, end.y, end.z);
        positions.needsUpdate = true;
        part.guide.computeLineDistances();
        part.guide.visible = assemblyMoving && local > .001 && local < .999;
        part.guide.material.opacity = .24 * Math.sin(local * Math.PI);
      }
    });
    const phase = (t % 20) / 20;
    let stability = .95;
    let pulse = 1;
    if (phase < .16){
      const progress = phase / .16;
      stability = .52 + progress * .4;
      pulse = .72 + progress * .48;
    } else if (phase < .72){
      stability = .94 + Math.sin(t * .7) * .025;
      pulse = .97 + Math.sin(t * .9) * .045;
    } else {
      const progress = (phase - .72) / .28;
      stability = .58 + Math.pow(Math.sin(progress * Math.PI * 3), 2) * .26;
      pulse = 1.04 + Math.sin(progress * Math.PI * 5) * .16;
    }
    const energy = clamp(heat * pulse + (1 - stability) * .18, 0, 1.25);
    plasmaUniforms.uTime.value = t;
    plasmaUniforms.uHeat.value = heat;
    plasmaUniforms.uField.value = field;
    plasmaUniforms.uEnergy.value = energy;
    hotUniforms.uTime.value = t * 1.16;
    hotUniforms.uHeat.value = Math.min(1, heat + .16);
    hotUniforms.uField.value = field;
    hotUniforms.uEnergy.value = energy;
    particleUniforms.uTime.value = t;
    particleUniforms.uCurrent.value = current;
    particleUniforms.uField.value = field;
    particleUniforms.uStability.value = stability;
    particleUniforms.uEnergy.value = energy;
    particleUniforms.uPixelRatio.value = renderer.getPixelRatio();
    gridUniforms.uTime.value = t;
    gridUniforms.uEnergy.value = energy;
    plasmaLight.intensity = 2.4 + heat * 4.2 + Math.max(0, pulse - 1) * 3;
    plasmaLight.color.setHSL(.77 - heat * .07, .82, .6);
    plasmaTorus.rotation.y = t * (.035 + current * .06);
    plasmaHot.rotation.y = -t * (.045 + current * .08);
    fieldGroup.rotation.y = t * (.025 + field * .04);
    fieldMaterials.forEach((material, index) => {
      material.opacity = (.025 + field * .085 + (1 - stability) * .035) * (index > 7 ? .72 : 1);
    });
    plasmaAura.material.opacity = .055 + energy * .11;
    const auraScale = 6.1 + energy * .8 + Math.sin(t * 1.4) * .08;
    plasmaAura.scale.set(auraScale, auraScale * .66, 1);
    stars.rotation.y = t * .002;
    glowSprites.forEach((glow, index) => {
      glow.material.opacity = (.06 + heat * .12 + energy * .035) * (.82 + Math.sin(t * 1.7 + index) * .18);
      const scale = 1.02 + heat * .28 + energy * .16 + Math.sin(t * 1.2 + index) * .04;
      glow.scale.set(scale, scale, 1);
    });
    cryostatMaterial.opacity += ((state.cutaway ? .18 + explosion * .3 : .88) - cryostatMaterial.opacity) * blend;
    domeMaterial.opacity += ((state.cutaway ? .26 + explosion * .32 : .94) - domeMaterial.opacity) * blend;
    cutSteelMaterial.opacity += ((state.cutaway ? .12 + explosion * .22 : .9) - cutSteelMaterial.opacity) * blend;
    cutCopperMaterial.opacity += ((state.cutaway ? .2 + explosion * .24 : .92) - cutCopperMaterial.opacity) * blend;
    divertorMaterial.emissiveIntensity = .25 + heat * .62;
    root.updateMatrixWorld(true);
    highlighter.update();
    const explodeFit = 1 + explosion * (state.componentFocus ? .36 : 1.12);
    const responsiveFit = Math.max(1, .88 / Math.max(.4, camera.aspect)) * explodeFit;
    srSubjectCamera(THREE, camera, controls, 12 * controls.zoom * responsiveFit);
  }

  return { scene, camera, renderer, update, labels, pick, setHighlight: key => highlighter.set(key), dispose: () => srDisposeSubjectScene(scene) };
}
function srBuildReactionScene(THREE, lesson, sim){
  const scene = new THREE.Scene();
  scene.background = new THREE.Color(0x030711);
  const camera = new THREE.PerspectiveCamera(44, 1, .1, 70);
  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: false, powerPreference: 'high-performance' });
  renderer.setPixelRatio(Math.min(2, window.devicePixelRatio || 1));
  renderer.outputEncoding = THREE.sRGBEncoding;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.25;
  const root = new THREE.Group();
  scene.add(root);
  const highlighter = srSubjectHighlighter(THREE, scene, root);
  scene.add(camera);
  const backdropGlow = srSubjectGlowSprite(THREE, 0x164e63, 36, .18);
  backdropGlow.position.set(-11, 7, -38);
  backdropGlow.material.depthTest = false;
  backdropGlow.renderOrder = -10;
  camera.add(backdropGlow);
  const warmBackdrop = srSubjectGlowSprite(THREE, 0x7c2d12, 28, .12);
  warmBackdrop.position.set(12, -7, -40);
  warmBackdrop.material.depthTest = false;
  warmBackdrop.renderOrder = -9;
  camera.add(warmBackdrop);
  scene.add(new THREE.AmbientLight(0x9ac7df, .8));
  const light = new THREE.PointLight(0x6cecff, 2.8, 24);
  light.position.set(3, 4, 5);
  scene.add(light);
  const rimLight = new THREE.DirectionalLight(0xa78bfa, 1.1);
  rimLight.position.set(-4, 2, -5);
  scene.add(rimLight);

  const chamberMaterial = new THREE.MeshBasicMaterial({ color: 0x69cde3, wireframe: true, transparent: true, opacity: .12 });
  const chamber = new THREE.Mesh(new THREE.SphereGeometry(3.05, 24, 18), chamberMaterial);
  root.add(chamber);
  const orbitGroup = new THREE.Group();
  orbitGroup.userData.partKey = 'ring';
  root.add(orbitGroup);
  for (let i = 0; i < 3; i++){
    const ring = new THREE.Mesh(new THREE.TorusGeometry(2.35 + i * .18, .009, 6, 120), new THREE.MeshBasicMaterial({ color: i === 1 ? 0xff9bce : 0x73e8ff, transparent: true, opacity: .22 }));
    ring.rotation.set(Math.PI / 2 + i * .46, i * .5, i * .2);
    orbitGroup.add(ring);
  }

  const nucleusGroup = new THREE.Group();
  nucleusGroup.userData.partKey = 'plasma';
  root.add(nucleusGroup);
  const nucleonGeometry = new THREE.SphereGeometry(.17, 16, 12);
  const protonMaterial = new THREE.MeshStandardMaterial({ color: 0xff7d7d, emissive: 0x5a1414, roughness: .32, metalness: .15 });
  const neutronMaterial = new THREE.MeshStandardMaterial({ color: 0x8edfff, emissive: 0x103a56, roughness: .32, metalness: .15 });
  const nucleons = [];
  for (let i = 0; i < 24; i++){
    const mesh = new THREE.Mesh(nucleonGeometry, i % 2 ? neutronMaterial : protonMaterial);
    const u = i * 2.399963;
    const y = 1 - (i / 23) * 2;
    const radius = Math.sqrt(Math.max(0, 1 - y * y));
    mesh.position.set(Math.cos(u) * radius * .55, y * .55, Math.sin(u) * radius * .55);
    mesh.userData.basePosition = mesh.position.clone();
    nucleusGroup.add(mesh);
    nucleons.push(mesh);
  }
  const reactionGlow = srSubjectGlowSprite(THREE, lesson.kind === 'fusion' ? 0x7dd3fc : 0xffb347, 2.8, .16);
  nucleusGroup.add(reactionGlow);
  const reactionCore = new THREE.Mesh(new THREE.IcosahedronGeometry(.3, 2), new THREE.MeshBasicMaterial({ color: 0xfff7df, transparent: true, opacity: .2, blending: THREE.AdditiveBlending, depthWrite: false }));
  nucleusGroup.add(reactionCore);

  const particleCount = lesson.kind === 'fusion' ? 420 : 560;
  const positions = new Float32Array(particleCount * 3);
  const colors = new Float32Array(particleCount * 3);
  const particlesData = [];
  const cyan = new THREE.Color(0x71eeff);
  const gold = new THREE.Color(0xffd477);
  const violet = new THREE.Color(0xc39bff);
  for (let i = 0; i < particleCount; i++){
    const color = lesson.kind === 'fusion' ? cyan.clone().lerp(gold, srRnd(i, 51)) : gold.clone().lerp(violet, srRnd(i, 51));
    colors.set([color.r, color.g, color.b], i * 3);
    particlesData.push({ angle: srRnd(i, 52) * Math.PI * 2, radius: .7 + srRnd(i, 53) * 2.2, speed: .18 + srRnd(i, 54) * .4, vertical: (srRnd(i, 55) - .5) * 1.8 });
  }
  const particleGeometry = new THREE.BufferGeometry();
  particleGeometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  particleGeometry.setAttribute('color', new THREE.BufferAttribute(colors, 3));
  const particles = new THREE.Points(particleGeometry, new THREE.PointsMaterial({ size: .065, vertexColors: true, transparent: true, opacity: .92, blending: THREE.AdditiveBlending, depthWrite: false }));
  particles.userData.partKey = 'jets';
  root.add(particles);

  const trailCount = Math.min(190, particleCount);
  const trailPositions = new Float32Array(trailCount * 6);
  const trailColors = new Float32Array(trailCount * 6);
  for (let i = 0; i < trailCount; i++){
    trailColors.set(colors.subarray(i * 3, i * 3 + 3), i * 6);
    trailColors.set(colors.subarray(i * 3, i * 3 + 3), i * 6 + 3);
  }
  const trailGeometry = new THREE.BufferGeometry();
  trailGeometry.setAttribute('position', new THREE.BufferAttribute(trailPositions, 3));
  trailGeometry.setAttribute('color', new THREE.BufferAttribute(trailColors, 3));
  const trails = new THREE.LineSegments(trailGeometry, new THREE.LineBasicMaterial({ vertexColors: true, transparent: true, opacity: .34, blending: THREE.AdditiveBlending, depthWrite: false }));
  trails.userData.partKey = 'jets';
  root.add(trails);

  const shockwaves = [];
  for (let i = 0; i < 4; i++){
    const wave = new THREE.Mesh(new THREE.SphereGeometry(1, 28, 20), srSubjectGlowMaterial(THREE, i % 2 ? 0xffb15c : 0x75eaff, .55));
    wave.userData.partKey = 'energy';
    wave.visible = false;
    root.add(wave);
    shockwaves.push(wave);
  }
  const flash = new THREE.PointLight(0xffd69b, 0, 20);
  root.add(flash);
  const energyRings = [];
  for (let i = 0; i < 3; i++){
    const ring = new THREE.Mesh(new THREE.TorusGeometry(1, .012, 6, 128), new THREE.MeshBasicMaterial({ color: i === 1 ? 0xffd477 : 0x71eeff, transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false }));
    ring.userData.partKey = 'energy';
    ring.rotation.x = Math.PI / 2 + i * .34;
    ring.visible = false;
    root.add(ring);
    energyRings.push(ring);
  }
  const incomingNeutron = new THREE.Mesh(new THREE.SphereGeometry(.085, 12, 8), new THREE.MeshBasicMaterial({ color: 0xd9faff, blending: THREE.AdditiveBlending }));
  incomingNeutron.userData.partKey = 'ring';
  incomingNeutron.visible = lesson.kind !== 'fusion';
  root.add(incomingNeutron);
  const neutronTrailGeometry = new THREE.BufferGeometry().setFromPoints([new THREE.Vector3(), new THREE.Vector3()]);
  const neutronTrail = new THREE.Line(neutronTrailGeometry, new THREE.LineBasicMaterial({ color: 0x67e8f9, transparent: true, opacity: .65, blending: THREE.AdditiveBlending, depthWrite: false }));
  neutronTrail.userData.partKey = 'ring';
  neutronTrail.visible = lesson.kind !== 'fusion';
  root.add(neutronTrail);

  const labels = () => [
    { key: 'plasma', point: new THREE.Vector3(0, .5, 0), label: lesson.kind === 'fusion' ? ['Hai hạt nhân nhẹ', 'Two light nuclei', '两个轻原子核', '二つの軽い原子核', '두 가벼운 원자핵', 'Deux noyaux légers'] : ['Hạt nhân kích thích', 'Excited nucleus', '激发态原子核', '励起された原子核', '들뜬 원자핵', 'Noyau excité'] },
    { key: 'ring', point: new THREE.Vector3(-2.2, .2, .4), label: lesson.kind === 'fusion' ? ['Va chạm nhiệt hạch', 'Fusion collision', '聚变碰撞', '融合衝突', '핵융합 충돌', 'Collision de fusion'] : ['Nơtron đến', 'Incoming neutron', '入射中子', '入射中性子', '들어오는 중자', 'Neutron incident'] },
    { key: 'energy', point: new THREE.Vector3(1.7, .7, .6), label: ['Năng lượng giải phóng', 'Released energy', '释放的能量', '放出されるエネルギー', '방출된 에너지', 'Énergie libérée'] },
    { key: 'jets', point: new THREE.Vector3(0, 2.25, 0), label: lesson.kind === 'fusion' ? ['Sản phẩm nhiệt hạch', 'Fusion products', '聚变产物', '融合生成物', '핵융합 생성물', 'Produits de fusion'] : ['Các mảnh phân hạch', 'Fission fragments', '裂变碎片', '核分裂片', '핵분열 조각', 'Fragments de fission'] }
  ];

  function update(time, state, delta, controls){
    const t = time * .001;
    const values = state.displayParams || state.params;
    const energy = srNum(values[0], .65);
    const confinement = srNum(values[1], .65);
    const cycle = srFract(t * (.18 + energy * .22));
    const pulse = Math.pow(Math.max(0, 1 - Math.abs(cycle - .53) * 7), 3);
    root.rotation.y = t * .035;
    orbitGroup.rotation.z = t * .11;
    orbitGroup.rotation.x = Math.sin(t * .17) * .15;
    nucleusGroup.rotation.y = t * .42;
    nucleusGroup.rotation.z = t * .21;
    nucleusGroup.scale.setScalar(lesson.kind === 'fusion' ? 1 - pulse * .18 : 1 + pulse * .12);
    nucleons.forEach((mesh, index) => {
      const base = mesh.userData.basePosition;
      const direction = base.x >= 0 ? 1 : -1;
      mesh.position.copy(base);
      if (lesson.kind !== 'fusion'){
        mesh.position.x += direction * pulse * (.32 + (index % 5) * .07);
        mesh.position.y += Math.sin(index * 2.4) * pulse * .24;
        mesh.position.z += Math.cos(index * 1.7) * pulse * .2;
      } else {
        mesh.position.x += direction * (1 - pulse) * (.62 + (index % 4) * .055);
        mesh.position.y += direction * (1 - pulse) * Math.sin(index * 1.8) * .12;
      }
    });
    reactionGlow.material.opacity = .08 + pulse * (.42 + energy * .25);
    const reactionGlowScale = 2.2 + pulse * 2.4 + energy * .5;
    reactionGlow.scale.set(reactionGlowScale, reactionGlowScale, 1);
    reactionCore.material.opacity = .12 + pulse * .88;
    reactionCore.scale.setScalar(.7 + pulse * 1.8);
    flash.intensity = pulse * (3 + energy * 6);
    chamberMaterial.opacity = state.cutaway ? .035 : .12;
    particlesData.forEach((particle, index) => {
      const angle = particle.angle + t * particle.speed * (.6 + confinement);
      const contraction = lesson.kind === 'fusion' ? .62 + Math.abs(cycle - .5) * .7 : 1;
      const radius = particle.radius * contraction;
      positions[index * 3] = Math.cos(angle) * radius;
      positions[index * 3 + 1] = particle.vertical + Math.sin(angle * 2 + particle.radius) * .12;
      positions[index * 3 + 2] = Math.sin(angle) * radius;
    });
    particleGeometry.attributes.position.needsUpdate = true;
    for (let i = 0; i < trailCount; i++){
      const particle = particlesData[i];
      const angle = particle.angle + t * particle.speed * (.6 + confinement);
      const previousAngle = particle.angle + (t - .055) * particle.speed * (.6 + confinement);
      const contraction = lesson.kind === 'fusion' ? .62 + Math.abs(cycle - .5) * .7 : 1;
      const previousContraction = lesson.kind === 'fusion' ? .62 + Math.abs(srFract((t - .055) * (.18 + energy * .22)) - .5) * .7 : 1;
      const radius = particle.radius * contraction;
      const previousRadius = particle.radius * previousContraction;
      trailPositions[i * 6] = positions[i * 3];
      trailPositions[i * 6 + 1] = positions[i * 3 + 1];
      trailPositions[i * 6 + 2] = positions[i * 3 + 2];
      trailPositions[i * 6 + 3] = Math.cos(previousAngle) * previousRadius;
      trailPositions[i * 6 + 4] = particle.vertical + Math.sin(previousAngle * 2 + particle.radius) * .12;
      trailPositions[i * 6 + 5] = Math.sin(previousAngle) * previousRadius;
    }
    trailGeometry.attributes.position.needsUpdate = true;
    trails.material.opacity = .18 + pulse * .32;
    shockwaves.forEach((wave, index) => {
      const phase = srFract(cycle + index * .23);
      wave.visible = pulse > .035 || phase < .34;
      wave.scale.setScalar(.45 + phase * 4.2);
      wave.material.uniforms.glowOpacity.value = (1 - phase) * pulse * .6;
    });
    energyRings.forEach((ring, index) => {
      const phase = srFract(cycle + index * .27);
      ring.visible = pulse > .025 || phase < .28;
      ring.scale.setScalar(.5 + phase * 3.7);
      ring.material.opacity = (1 - phase) * pulse * .72;
    });
    if (lesson.kind !== 'fusion'){
      const approach = srFract(cycle + .36);
      incomingNeutron.position.set(-3.4 + approach * 3.25, .18 + Math.sin(approach * Math.PI) * .12, .15);
      const trailAttribute = neutronTrailGeometry.attributes.position;
      trailAttribute.setXYZ(0, incomingNeutron.position.x - .65, incomingNeutron.position.y, incomingNeutron.position.z);
      trailAttribute.setXYZ(1, incomingNeutron.position.x, incomingNeutron.position.y, incomingNeutron.position.z);
      trailAttribute.needsUpdate = true;
      neutronTrail.material.opacity = .25 + (1 - approach) * .55;
    }
    root.updateMatrixWorld(true);
    highlighter.update();
    srSubjectCamera(THREE, camera, controls, 8.4 * controls.zoom);
  }

  return {
    scene, camera, renderer, update, labels,
    pick: (clientX, clientY) => srPickSubjectObject(THREE, camera, renderer, root, clientX, clientY),
    setHighlight: key => highlighter.set(key),
    dispose: () => srDisposeSubjectScene(scene)
  };
}

function srBuildChainReactionScene(THREE, lesson, sim){
  const scene = new THREE.Scene();
  scene.background = new THREE.Color(0x020610);
  const camera = new THREE.PerspectiveCamera(44, 1, .1, 70);
  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: false, powerPreference: 'high-performance' });
  renderer.setPixelRatio(Math.min(2, window.devicePixelRatio || 1));
  renderer.outputEncoding = THREE.sRGBEncoding;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.22;
  const root = new THREE.Group();
  scene.add(root);
  const highlighter = srSubjectHighlighter(THREE, scene, root);
  scene.add(camera);
  const backdrop = srSubjectGlowSprite(THREE, 0x164e63, 34, .2);
  backdrop.position.set(-10, 7, -36);
  backdrop.material.depthTest = false;
  backdrop.renderOrder = -10;
  camera.add(backdrop);
  const warmBackdrop = srSubjectGlowSprite(THREE, 0x7c2d12, 26, .11);
  warmBackdrop.position.set(11, -6, -38);
  warmBackdrop.material.depthTest = false;
  warmBackdrop.renderOrder = -9;
  camera.add(warmBackdrop);
  scene.add(new THREE.HemisphereLight(0xb9e8ff, 0x160d20, 1.15));
  const keyLight = new THREE.DirectionalLight(0xd9f6ff, 2.2);
  keyLight.position.set(-4, 6, 5);
  scene.add(keyLight);
  const rimLight = new THREE.DirectionalLight(0x8b5cf6, 1.05);
  rimLight.position.set(5, 1, -5);
  scene.add(rimLight);
  const reactionLight = new THREE.PointLight(0xffb35c, 0, 18, 2);
  root.add(reactionLight);

  const reduced = !!sim.reduced;
  const glowTexture = srSubjectGlowSprite(THREE, 0xffffff, 1, 1).material.map;
  const floorGrid = new THREE.GridHelper(8, 16, 0x2dd4bf, 0x164e63);
  floorGrid.position.y = -2.08;
  floorGrid.material.transparent = true;
  floorGrid.material.opacity = .12;
  floorGrid.material.depthWrite = false;
  root.add(floorGrid);
  const frameGeometry = new THREE.EdgesGeometry(new THREE.BoxGeometry(4.25, 2.85, 2.15));
  const frameMaterial = new THREE.LineBasicMaterial({ color: 0x67e8f9, transparent: true, opacity: .1, depthWrite: false });
  const latticeFrame = new THREE.LineSegments(frameGeometry, frameMaterial);
  root.add(latticeFrame);
  const fuelHit = new THREE.Mesh(
    new THREE.BoxGeometry(3.95, 2.65, 1.95),
    new THREE.MeshBasicMaterial({ transparent: true, opacity: 0, depthWrite: false, colorWrite: false })
  );
  fuelHit.userData.partKey = 'fuel';
  root.add(fuelHit);

  const columns = 4, rows = 3, layers = 2;
  const cells = [];
  const cellMap = new Map();
  for (let z = 0; z < layers; z++){
    for (let y = 0; y < rows; y++){
      for (let x = 0; x < columns; x++){
        const index = cells.length;
        const position = new THREE.Vector3((x - (columns - 1) / 2) * 1.08, (y - (rows - 1) / 2) * 1.02, (z - (layers - 1) / 2) * 1.18);
        const direction = new THREE.Vector3(Math.cos(index * 2.31), Math.sin(index * 1.77) * .55, Math.sin(index * 2.31)).normalize();
        cells.push({ position, direction, phase: srRnd(index, 201), arrival: x / (columns - 1) * .42 + y / (rows - 1) * .34 + z / (layers - 1) * .18, pulse: 0, response: 0 });
        cellMap.set(`${x},${y},${z}`, index);
      }
    }
  }
  const neighbors = cells.map(() => []);
  const linkPositions = [];
  for (let z = 0; z < layers; z++){
    for (let y = 0; y < rows; y++){
      for (let x = 0; x < columns; x++){
        const index = cellMap.get(`${x},${y},${z}`);
        [[x + 1,y,z],[x,y + 1,z],[x,y,z + 1]].forEach(([nx,ny,nz]) => {
          const next = cellMap.get(`${nx},${ny},${nz}`);
          if (next === undefined) return;
          neighbors[index].push(next);
          neighbors[next].push(index);
          const a = cells[index].position, b = cells[next].position;
          linkPositions.push(a.x,a.y,a.z,b.x,b.y,b.z);
        });
      }
    }
  }
  const linkGeometry = new THREE.BufferGeometry();
  linkGeometry.setAttribute('position', new THREE.Float32BufferAttribute(linkPositions, 3));
  const links = new THREE.LineSegments(linkGeometry, new THREE.LineBasicMaterial({ color: 0x4fd1c5, transparent: true, opacity: .2, depthWrite: false }));
  root.add(links);

  const nucleonsPerCell = 12;
  const nucleonGeometry = new THREE.IcosahedronGeometry(.105, 1);
  const protonMaterial = new THREE.MeshStandardMaterial({ color: 0xffffff, emissive: 0x351010, emissiveIntensity: .35, roughness: .3, metalness: .12 });
  const neutronMaterial = new THREE.MeshStandardMaterial({ color: 0xffffff, emissive: 0x0b2c3c, emissiveIntensity: .42, roughness: .28, metalness: .18 });
  const protons = new THREE.InstancedMesh(nucleonGeometry, protonMaterial, cells.length * 4);
  const neutrons = new THREE.InstancedMesh(nucleonGeometry, neutronMaterial, cells.length * 8);
  protons.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
  neutrons.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
  protons.userData.partKey = 'fuel';
  neutrons.userData.partKey = 'fuel';
  root.add(protons, neutrons);
  const nucleonData = [];
  for (let cellIndex = 0; cellIndex < cells.length; cellIndex++){
    for (let i = 0; i < nucleonsPerCell; i++){
      const y = 1 - i / (nucleonsPerCell - 1) * 2;
      const radius = Math.sqrt(Math.max(0, 1 - y * y));
      const angle = i * 2.399963229 + cellIndex * .61;
      nucleonData.push({
        cellIndex,
        offset: new THREE.Vector3(Math.cos(angle) * radius * .17, y * .17, Math.sin(angle) * radius * .17),
        side: i % 2 ? 1 : -1,
        proton: i % 3 === 0
      });
    }
  }
  const dummy = new THREE.Object3D();
  const protonColor = new THREE.Color(0xff7078);
  const neutronColor = new THREE.Color(0x79dcff);
  const hotColor = new THREE.Color(0xffe6a3);
  const workColor = new THREE.Color();

  const haloPositions = new Float32Array(cells.length * 3);
  const haloColors = new Float32Array(cells.length * 3);
  cells.forEach((cell, index) => haloPositions.set([cell.position.x,cell.position.y,cell.position.z], index * 3));
  const haloGeometry = new THREE.BufferGeometry();
  haloGeometry.setAttribute('position', new THREE.BufferAttribute(haloPositions, 3));
  haloGeometry.setAttribute('color', new THREE.BufferAttribute(haloColors, 3));
  const halos = new THREE.Points(haloGeometry, new THREE.PointsMaterial({ size: .82, map: glowTexture, vertexColors: true, transparent: true, opacity: .68, alphaTest: .005, blending: THREE.AdditiveBlending, depthWrite: false }));
  halos.userData.partKey = 'fuel';
  root.add(halos);
  const coreGlow = srSubjectGlowSprite(THREE, 0xffa94d, 3.8, .08);
  coreGlow.userData.ignorePick = true;
  root.add(coreGlow);

  const maxNeutrons = reduced ? 160 : 520;
  const neutronPositions = new Float32Array(maxNeutrons * 3);
  const neutronColors = new Float32Array(maxNeutrons * 3);
  const neutronData = [];
  for (let i = 0; i < maxNeutrons; i++){
    const source = Math.floor(srRnd(i, 211) * cells.length);
    const targets = neighbors[source];
    const target = targets[Math.floor(srRnd(i, 212) * targets.length)];
    neutronData.push({ source, target, phase: srRnd(i, 213), speed: .12 + srRnd(i, 214) * .2, bend: (srRnd(i, 215) - .5) * 1.25, seed: srRnd(i, 216) * Math.PI * 2 });
    neutronPositions.set([cells[source].position.x,cells[source].position.y,cells[source].position.z], i * 3);
  }
  const neutronGeometry = new THREE.BufferGeometry();
  neutronGeometry.setAttribute('position', new THREE.BufferAttribute(neutronPositions, 3).setUsage(THREE.DynamicDrawUsage));
  neutronGeometry.setAttribute('color', new THREE.BufferAttribute(neutronColors, 3).setUsage(THREE.DynamicDrawUsage));
  const neutronGroup = new THREE.Group();
  neutronGroup.userData.partKey = 'neutrons';
  const neutronPoints = new THREE.Points(neutronGeometry, new THREE.PointsMaterial({ size: .085, map: glowTexture, vertexColors: true, transparent: true, opacity: .95, alphaTest: .005, blending: THREE.AdditiveBlending, depthWrite: false }));
  neutronGroup.add(neutronPoints);
  const maxTrails = reduced ? 64 : 190;
  const trailPositions = new Float32Array(maxTrails * 6);
  const trailColors = new Float32Array(maxTrails * 6);
  const trailGeometry = new THREE.BufferGeometry();
  trailGeometry.setAttribute('position', new THREE.BufferAttribute(trailPositions, 3).setUsage(THREE.DynamicDrawUsage));
  trailGeometry.setAttribute('color', new THREE.BufferAttribute(trailColors, 3).setUsage(THREE.DynamicDrawUsage));
  const neutronTrails = new THREE.LineSegments(trailGeometry, new THREE.LineBasicMaterial({ vertexColors: true, transparent: true, opacity: .52, blending: THREE.AdditiveBlending, depthWrite: false }));
  neutronGroup.add(neutronTrails);
  root.add(neutronGroup);
  const neutronTint = new THREE.Color(0x78efff);
  const whiteTint = new THREE.Color(0xf4fdff);

  const maxFragments = reduced ? 100 : 360;
  const fragmentPositions = new Float32Array(maxFragments * 3);
  const fragmentColors = new Float32Array(maxFragments * 3);
  const fragmentData = [];
  for (let i = 0; i < maxFragments; i++){
    const source = Math.floor(srRnd(i, 221) * cells.length);
    const vertical = srRnd(i, 222) * 2 - 1;
    const radial = Math.sqrt(Math.max(0, 1 - vertical * vertical));
    const angle = srRnd(i, 223) * Math.PI * 2;
    fragmentData.push({ source, direction: new THREE.Vector3(Math.cos(angle) * radial, vertical, Math.sin(angle) * radial), phase: srRnd(i, 224), speed: .16 + srRnd(i, 225) * .26 });
    fragmentPositions.set([cells[source].position.x,cells[source].position.y,cells[source].position.z], i * 3);
  }
  const fragmentGeometry = new THREE.BufferGeometry();
  fragmentGeometry.setAttribute('position', new THREE.BufferAttribute(fragmentPositions, 3).setUsage(THREE.DynamicDrawUsage));
  fragmentGeometry.setAttribute('color', new THREE.BufferAttribute(fragmentColors, 3).setUsage(THREE.DynamicDrawUsage));
  const fragments = new THREE.Points(fragmentGeometry, new THREE.PointsMaterial({ size: .07, map: glowTexture, vertexColors: true, transparent: true, opacity: .9, alphaTest: .005, blending: THREE.AdditiveBlending, depthWrite: false }));
  fragments.userData.partKey = 'shockwave';
  root.add(fragments);
  const goldTint = new THREE.Color(0xffc46b);
  const violetTint = new THREE.Color(0xc084fc);

  const shockwaves = [];
  const waveCount = reduced ? 2 : 4;
  for (let i = 0; i < waveCount; i++){
    const wave = new THREE.Mesh(new THREE.SphereGeometry(1, 32, 22), srSubjectGlowMaterial(THREE, i % 2 ? 0xffb15c : 0x75eaff, .5));
    wave.userData.partKey = 'shockwave';
    wave.userData.ignorePick = true;
    wave.visible = false;
    root.add(wave);
    shockwaves.push(wave);
  }
  const energyRings = [];
  for (let i = 0; i < 3; i++){
    const ring = new THREE.Mesh(new THREE.TorusGeometry(1, .012, 6, 128), new THREE.MeshBasicMaterial({ color: i === 1 ? 0xffd477 : 0x71eeff, transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false }));
    ring.userData.partKey = 'shockwave';
    ring.rotation.set(Math.PI / 2 + i * .38, i * .52, i * .31);
    ring.visible = false;
    root.add(ring);
    energyRings.push(ring);
  }

  const pointA = new THREE.Vector3();
  const pointB = new THREE.Vector3();
  function neutronPosition(data, phase, target){
    const a = cells[data.source].position, b = cells[data.target].position;
    const eased = phase * phase * (3 - 2 * phase);
    target.lerpVectors(a, b, eased);
    const arc = Math.sin(phase * Math.PI);
    target.y += arc * data.bend;
    target.z += arc * Math.cos(data.seed) * .42;
    return target;
  }

  function update(time, state, delta, controls){
    const t = Math.max(0, time) * .001;
    const values = state.displayParams || state.params;
    const reproduction = clamp(srNum(values[0], 1.08), .8, 1.4);
    const retainedEnergy = clamp(srNum(values[1], .65), .2, 1);
    const progress = clamp(srNum(state.progress, 0), 0, 1);
    const reduceMotion = !!state.reduced;
    const population = clamp(Math.exp((reproduction - 1) * 2.6), .3, 1.65);
    const parameterPulse = Math.max(0, srNum(state.paramPulse, 0));
    let pulseSum = 0;
    cells.forEach((cell, index) => {
      const ignition = clamp((progress - cell.arrival) / .06, 0, 1);
      const easedIgnition = ignition * ignition * (3 - 2 * ignition);
      const generation = cell.arrival / .94;
      const response = clamp(Math.exp((reproduction - 1) * generation * 3.2), .08, 1.65);
      const phase = srFract(t * (reduceMotion ? .1 : .2) * (.65 + reproduction * .35) + cell.phase);
      const localPulse = Math.pow(Math.max(0, 1 - Math.abs(phase - .5) * 4.6), 3);
      const pulse = localPulse * (.07 + easedIgnition * .93) * response * (.72 + retainedEnergy * .28);
      cell.pulse = pulse;
      cell.response = easedIgnition * response;
      pulseSum += pulse;
      workColor.copy(index % 2 ? neutronTint : goldTint).lerp(whiteTint, Math.min(.7, pulse));
      haloColors[index * 3] = workColor.r * (.18 + cell.response * .62 + pulse * .4);
      haloColors[index * 3 + 1] = workColor.g * (.18 + cell.response * .62 + pulse * .4);
      haloColors[index * 3 + 2] = workColor.b * (.18 + cell.response * .62 + pulse * .4);
    });
    haloGeometry.attributes.color.needsUpdate = true;

    let protonInstance = 0, neutronInstance = 0;
    nucleonData.forEach((data, index) => {
      const cell = cells[data.cellIndex];
      dummy.position.copy(cell.position).add(data.offset).addScaledVector(cell.direction, data.side * cell.pulse * .18);
      dummy.scale.setScalar(1 + cell.pulse * .24);
      dummy.rotation.set(data.cellIndex * .17, index * .11, data.cellIndex * .09);
      dummy.updateMatrix();
      const mesh = data.proton ? protons : neutrons;
      const instanceIndex = data.proton ? protonInstance++ : neutronInstance++;
      mesh.setMatrixAt(instanceIndex, dummy.matrix);
      workColor.copy(data.proton ? protonColor : neutronColor).lerp(hotColor, Math.min(.88, cell.pulse * .95)).multiplyScalar(.42 + cell.response * .48 + cell.pulse * .35);
      mesh.setColorAt(instanceIndex, workColor);
    });
    protons.instanceMatrix.needsUpdate = true;
    neutrons.instanceMatrix.needsUpdate = true;
    if (protons.instanceColor) protons.instanceColor.needsUpdate = true;
    if (neutrons.instanceColor) neutrons.instanceColor.needsUpdate = true;

    const activeNeutrons = Math.max(12, Math.floor(maxNeutrons * clamp(.12 + population * .7, .1, 1) * (.38 + progress * .62)));
    for (let i = 0; i < activeNeutrons; i++){
      const data = neutronData[i];
      const phase = srFract(data.phase + t * data.speed * (.7 + reproduction * .35) * (reduceMotion ? .45 : 1));
      neutronPosition(data, phase, pointA);
      neutronPositions[i * 3] = pointA.x;
      neutronPositions[i * 3 + 1] = pointA.y;
      neutronPositions[i * 3 + 2] = pointA.z;
      const fade = Math.pow(Math.max(0, Math.sin(phase * Math.PI)), .42);
      workColor.copy(i % 5 ? neutronTint : whiteTint).multiplyScalar(fade * (.46 + progress * .42 + parameterPulse * .12));
      neutronColors[i * 3] = workColor.r;
      neutronColors[i * 3 + 1] = workColor.g;
      neutronColors[i * 3 + 2] = workColor.b;
      if (i < maxTrails){
        neutronPosition(data, Math.max(0, phase - .045), pointB);
        trailPositions.set([pointA.x,pointA.y,pointA.z,pointB.x,pointB.y,pointB.z], i * 6);
        trailColors.set([workColor.r * .72,workColor.g * .72,workColor.b * .72,workColor.r * .08,workColor.g * .08,workColor.b * .08], i * 6);
      }
    }
    neutronGeometry.setDrawRange(0, activeNeutrons);
    trailGeometry.setDrawRange(0, Math.min(activeNeutrons, maxTrails) * 2);
    neutronGeometry.attributes.position.needsUpdate = true;
    neutronGeometry.attributes.color.needsUpdate = true;
    trailGeometry.attributes.position.needsUpdate = true;
    trailGeometry.attributes.color.needsUpdate = true;

    const activeFragments = Math.floor(maxFragments * clamp(.12 + population * .62, .1, 1) * (.2 + progress * .8));
    for (let i = 0; i < activeFragments; i++){
      const data = fragmentData[i];
      const cell = cells[data.source];
      const phase = srFract(data.phase + t * data.speed * (.65 + reproduction * .32) * (reduceMotion ? .4 : 1));
      const distance = (.16 + phase * (.72 + population * .38)) * (.25 + cell.pulse * 1.4);
      pointA.copy(cell.position).addScaledVector(data.direction, distance);
      fragmentPositions.set([pointA.x,pointA.y,pointA.z], i * 3);
      const fade = Math.pow(Math.max(0, Math.sin(phase * Math.PI)), .65) * (.12 + cell.pulse * 1.35);
      workColor.copy(i % 4 ? goldTint : violetTint).multiplyScalar(fade);
      fragmentColors[i * 3] = workColor.r;
      fragmentColors[i * 3 + 1] = workColor.g;
      fragmentColors[i * 3 + 2] = workColor.b;
    }
    fragmentGeometry.setDrawRange(0, activeFragments);
    fragmentGeometry.attributes.position.needsUpdate = true;
    fragmentGeometry.attributes.color.needsUpdate = true;

    const averagePulse = pulseSum / cells.length;
    const waveStrength = (.12 + progress * .88) * retainedEnergy * clamp(.42 + population * .42, .4, 1);
    shockwaves.forEach((wave, index) => {
      const phase = srFract(t * (.085 + Math.max(0, reproduction - 1) * .09) * (reduceMotion ? .35 : 1) + index / waveCount);
      wave.visible = progress > .012 && !reduceMotion;
      wave.scale.setScalar(.42 + phase * (3.6 + retainedEnergy * 1.4));
      wave.material.uniforms.glowOpacity.value = Math.pow(1 - phase, 1.7) * waveStrength * (reduceMotion ? .12 : .48);
    });
    energyRings.forEach((ring, index) => {
      const phase = srFract(t * (.1 + Math.max(0, reproduction - 1) * .08) * (reduceMotion ? .4 : 1) + index / 3);
      ring.visible = progress > .012;
      ring.scale.setScalar(.5 + phase * (3.2 + retainedEnergy));
      ring.material.opacity = Math.pow(1 - phase, 1.5) * waveStrength * (reduceMotion ? .08 : .34);
    });
    coreGlow.material.opacity = .035 + averagePulse * (.2 + retainedEnergy * .12) + progress * retainedEnergy * .045 + parameterPulse * .035;
    const glowScale = 3.3 + averagePulse * 2.4 + retainedEnergy * .7;
    coreGlow.scale.set(glowScale, glowScale, 1);
    reactionLight.intensity = averagePulse * (3 + retainedEnergy * 5) + parameterPulse * .8;
    reactionLight.color.setHSL(.055 + retainedEnergy * .035, .88, .62);
    frameMaterial.opacity += ((state.cutaway ? .035 : .1) - frameMaterial.opacity) * (1 - Math.exp(-Math.max(0, delta) / 110));
    floorGrid.material.opacity = state.cutaway ? .055 : .12;
    root.updateMatrixWorld(true);
    highlighter.update();
    const responsiveFit = Math.max(1, .82 / Math.max(.42, camera.aspect));
    const focusFit = state.componentFocus ? .5 : 1;
    srSubjectCamera(THREE, camera, controls, 9.4 * controls.zoom * responsiveFit * focusFit);
  }

  const labels = () => [
    { key: 'fuel', point: new THREE.Vector3(-1.55, 1.22, .55), label: ['Cụm hạt nhân', 'Nucleus lattice', '原子核晶格', '原子核格子', '원자핵 격자', 'Réseau de noyaux'] },
    { key: 'neutrons', point: new THREE.Vector3(1.92, .62, .72), label: ['Nơtron truyền chuyển', 'Propagating neutrons', '传播中的中子', '連鎖を伝える中性子', '반응을 전달하는 중자', 'Neutrons propagateurs'] },
    { key: 'shockwave', point: new THREE.Vector3(.7, -1.62, 1.12), label: ['Sóng năng lượng', 'Energy wave', '能量波', 'エネルギー波', '에너지 파동', 'Onde d’énergie'] }
  ];

  function pick(clientX, clientY){
    const rect = renderer.domElement.getBoundingClientRect();
    if (rect.width < 2 || rect.height < 2) return '';
    const pointer = new THREE.Vector2((clientX - rect.left) / rect.width * 2 - 1, -(clientY - rect.top) / rect.height * 2 + 1);
    const raycaster = new THREE.Raycaster();
    raycaster.params.Points.threshold = .075;
    raycaster.params.Line.threshold = .045;
    raycaster.setFromCamera(pointer, camera);
    const hits = raycaster.intersectObjects(root.children, true);
    let fuelFallback = false;
    for (const hit of hits){
      let object = hit.object;
      if (object === fuelHit) fuelFallback = true;
      while (object && object !== root){
        if (object.userData.ignorePick){ object = null; break; }
        if (object.userData.partKey) return object.userData.partKey;
        object = object.parent;
      }
    }
    return fuelFallback ? 'fuel' : '';
  }

  return {
    scene, camera, renderer, update, labels,
    pick,
    setHighlight: key => highlighter.set(key),
    dispose: () => srDisposeSubjectScene(scene)
  };
}

function srBuildAlphaBetaMagneticScene(THREE, lesson, sim){
  const scene = new THREE.Scene();
  scene.background = new THREE.Color(0x020710);
  scene.fog = new THREE.FogExp2(0x020710, .017);
  const camera = new THREE.PerspectiveCamera(44, 1, .1, 70);
  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: false, powerPreference: 'high-performance' });
  renderer.setPixelRatio(Math.min(2, window.devicePixelRatio || 1));
  renderer.outputEncoding = THREE.sRGBEncoding;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.2;
  const root = new THREE.Group();
  scene.add(root, camera);
  const highlighter = srSubjectHighlighter(THREE, scene, root);
  const reducedMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches || false;
  const gold = new THREE.Color(0xffc766);
  const cyan = new THREE.Color(0x67ddff);
  const blue = new THREE.Color(0x3f8cff);
  const white = new THREE.Color(0xffffff);
  const workColor = new THREE.Color();

  scene.add(new THREE.HemisphereLight(0xd8ecff, 0x07111f, 1.1));
  const keyLight = new THREE.DirectionalLight(0xe9f5ff, 2.1);
  keyLight.position.set(-3, 6, 5);
  scene.add(keyLight);
  const rimLight = new THREE.DirectionalLight(0x7868ff, 1.2);
  rimLight.position.set(5, 1, -4);
  scene.add(rimLight);
  const sourceLight = new THREE.PointLight(0x62dcff, 2.2, 7, 2);
  sourceLight.position.set(-2.8, .3, .6);
  root.add(sourceLight);

  const grid = new THREE.GridHelper(14, 28, 0x16445d, 0x0d293b);
  grid.position.y = -2.28;
  grid.material.transparent = true;
  grid.material.opacity = .17;
  root.add(grid);
  const floorRing = new THREE.Mesh(new THREE.TorusGeometry(3.8, .018, 8, 128), new THREE.MeshBasicMaterial({ color: 0x1d5972, transparent: true, opacity: .3 }));
  floorRing.rotation.x = Math.PI / 2;
  floorRing.position.y = -2.24;
  root.add(floorRing);

  const source = new THREE.Group();
  source.userData.partKey = 'source';
  source.position.set(-3.05, 0, 0);
  root.add(source);
  const sourceMetal = new THREE.MeshStandardMaterial({ color: 0x6d8294, metalness: .82, roughness: .27 });
  const sourceDark = new THREE.MeshStandardMaterial({ color: 0x172b3d, metalness: .65, roughness: .38 });
  const sourceBody = new THREE.Mesh(new THREE.CylinderGeometry(.48, .48, .78, 40), sourceMetal);
  sourceBody.rotation.z = Math.PI / 2;
  source.add(sourceBody);
  const sourceCap = new THREE.Mesh(new THREE.CylinderGeometry(.57, .57, .12, 40), sourceDark);
  sourceCap.rotation.z = Math.PI / 2;
  sourceCap.position.x = -.42;
  source.add(sourceCap);
  const sourceNozzle = new THREE.Mesh(new THREE.CylinderGeometry(.2, .29, .48, 32), sourceMetal);
  sourceNozzle.rotation.z = Math.PI / 2;
  sourceNozzle.position.x = .59;
  source.add(sourceNozzle);
  const aperture = new THREE.Mesh(new THREE.CircleGeometry(.17, 32), new THREE.MeshBasicMaterial({ color: 0x07121e, side: THREE.DoubleSide }));
  aperture.rotation.y = Math.PI / 2;
  aperture.position.x = .835;
  source.add(aperture);
  const sourceRings = [];
  for (let i = 0; i < 3; i++){
    const ring = new THREE.Mesh(new THREE.TorusGeometry(.58 + i * .09, .018, 8, 80), new THREE.MeshBasicMaterial({ color: i === 1 ? 0x7be7ff : 0x3f8cff, transparent: true, opacity: .46, blending: THREE.AdditiveBlending, depthWrite: false }));
    ring.rotation.y = Math.PI / 2;
    ring.position.x = -.15 + i * .15;
    source.add(ring);
    sourceRings.push(ring);
  }
  const sourceGlow = srSubjectGlowSprite(THREE, 0x69dfff, 2.2, .2);
  sourceGlow.position.x = .65;
  sourceGlow.userData.ignorePick = true;
  source.add(sourceGlow);
  const sourceBase = new THREE.Mesh(new THREE.BoxGeometry(.9, .18, 1.15), sourceDark);
  sourceBase.position.set(-.05, -.82, 0);
  source.add(sourceBase);
  const sourceStem = new THREE.Mesh(new THREE.BoxGeometry(.18, .56, .22), sourceMetal);
  sourceStem.position.set(-.05, -.52, 0);
  source.add(sourceStem);
  const sourceHit = new THREE.Mesh(new THREE.BoxGeometry(1.9, 1.8, 1.6), new THREE.MeshBasicMaterial({ transparent: true, opacity: 0, depthWrite: false, colorWrite: false }));
  sourceHit.userData.ignorePick = true;
  source.add(sourceHit);

  const magnet = new THREE.Group();
  magnet.userData.partKey = 'magnet';
  root.add(magnet);
  const fieldMaterial = new THREE.MeshBasicMaterial({ color: 0x245a8d, transparent: true, opacity: .055, side: THREE.DoubleSide, depthWrite: false });
  const fieldVolume = new THREE.Mesh(new THREE.BoxGeometry(5.75, 4.05, 1.75), fieldMaterial);
  fieldVolume.position.set(.12, 0, 0);
  fieldVolume.userData.ignorePick = true;
  magnet.add(fieldVolume);
  const fieldFrameMaterial = new THREE.LineBasicMaterial({ color: 0x4aa6df, transparent: true, opacity: .26 });
  const fieldFrame = new THREE.LineSegments(new THREE.EdgesGeometry(new THREE.BoxGeometry(5.75, 4.05, 1.75)), fieldFrameMaterial);
  fieldFrame.position.copy(fieldVolume.position);
  magnet.add(fieldFrame);
  const arrowMaterials = [];
  for (let ix = 0; ix < 4; ix++){
    for (let iy = 0; iy < 3; iy++){
      const arrow = new THREE.ArrowHelper(new THREE.Vector3(0, 0, 1), new THREE.Vector3(-1.9 + ix * 1.32, -1.2 + iy * 1.2, -.62), .9, 0x56b8ff, .16, .09);
      arrow.line.material.transparent = true;
      arrow.line.material.opacity = .32;
      arrow.cone.material.transparent = true;
      arrow.cone.material.opacity = .5;
      arrowMaterials.push(arrow.line.material, arrow.cone.material);
      magnet.add(arrow);
    }
  }
  const fieldHit = new THREE.Mesh(new THREE.BoxGeometry(5.8, 4.1, 1.8), new THREE.MeshBasicMaterial({ transparent: true, opacity: 0, depthWrite: false, colorWrite: false }));
  fieldHit.position.copy(fieldVolume.position);
  fieldHit.userData.ignorePick = true;
  magnet.add(fieldHit);

  const referenceGeometry = new THREE.BufferGeometry().setFromPoints([new THREE.Vector3(-2.62, 0, -.04), new THREE.Vector3(3.05, 0, -.04)]);
  const reference = new THREE.Line(referenceGeometry, new THREE.LineDashedMaterial({ color: 0x7690a5, transparent: true, opacity: .28, dashSize: .12, gapSize: .1 }));
  reference.computeLineDistances();
  root.add(reference);

  const particles = new THREE.Group();
  particles.userData.partKey = 'particles';
  root.add(particles);
  const pathPointCount = reducedMotion ? 68 : 112;
  const glowTexture = srSubjectGlowSprite(THREE, 0xffffff, 1, 1).material.map;
  function makePath(color){
    const positions = new Float32Array(pathPointCount * 3);
    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3).setUsage(THREE.DynamicDrawUsage));
    const line = new THREE.Line(geometry, new THREE.LineBasicMaterial({ color, transparent: true, opacity: .84, blending: THREE.AdditiveBlending, depthWrite: false }));
    line.frustumCulled = false;
    particles.add(line);
    const points = new THREE.Points(geometry, new THREE.PointsMaterial({ color, size: .055, map: glowTexture, transparent: true, opacity: .52, alphaTest: .004, blending: THREE.AdditiveBlending, depthWrite: false }));
    points.frustumCulled = false;
    particles.add(points);
    return { positions, geometry, line, points };
  }
  const alphaPath = makePath(0xffc766);
  const betaPath = makePath(0x67ddff);
  const movingCount = reducedMotion ? 18 : 38;
  const movingPositionsA = new Float32Array(movingCount * 3);
  const movingPositionsB = new Float32Array(movingCount * 3);
  const movingDataA = [];
  const movingDataB = [];
  for (let i = 0; i < movingCount; i++){
    movingDataA.push({ phase: srRnd(i, 411), speed: .72 + srRnd(i, 412) * .55, z: (srRnd(i, 413) - .5) * .16 });
    movingDataB.push({ phase: srRnd(i, 421), speed: .82 + srRnd(i, 422) * .62, z: (srRnd(i, 423) - .5) * .16 });
  }
  function makeMoving(positions, color, size){
    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3).setUsage(THREE.DynamicDrawUsage));
    const points = new THREE.Points(geometry, new THREE.PointsMaterial({ color, size, map: glowTexture, transparent: true, opacity: .95, alphaTest: .004, blending: THREE.AdditiveBlending, depthWrite: false }));
    points.frustumCulled = false;
    particles.add(points);
    return points;
  }
  const movingAlpha = makeMoving(movingPositionsA, 0xffd98b, .14);
  const movingBeta = makeMoving(movingPositionsB, 0x9beaff, .105);
  const trailCount = movingCount * 2;
  const trailPositions = new Float32Array(trailCount * 6);
  const trailColors = new Float32Array(trailCount * 6);
  const trailGeometry = new THREE.BufferGeometry();
  trailGeometry.setAttribute('position', new THREE.BufferAttribute(trailPositions, 3).setUsage(THREE.DynamicDrawUsage));
  trailGeometry.setAttribute('color', new THREE.BufferAttribute(trailColors, 3).setUsage(THREE.DynamicDrawUsage));
  const trails = new THREE.LineSegments(trailGeometry, new THREE.LineBasicMaterial({ vertexColors: true, transparent: true, opacity: .48, blending: THREE.AdditiveBlending, depthWrite: false }));
  trails.frustumCulled = false;
  particles.add(trails);

  const pointA = new THREE.Vector3();
  const pointB = new THREE.Vector3();
  function pathPosition(radius, angle, sign, z, target){
    target.set(-2.62 + radius * Math.sin(angle), sign * radius * (1 - Math.cos(angle)), z);
    return target;
  }
  function update(time, state, delta, controls){
    const t = Math.max(0, time) * .001;
    const values = state.displayParams || state.params || [];
    const field = srClamp(srNum(values[0], .8), .1, 2);
    const speed = srClamp(srNum(values[1], 6), 1, 20);
    const progress = srClamp(srNum(state.progress, 0), 0, 1);
    const motionScale = state.reduced ? .5 : 1;
    const fieldRatio = field / 2;
    const speedRatio = speed / 6;
    const alphaRadius = srClamp(5.4 * speedRatio / field, .9, 8);
    const betaRadius = srClamp(.68 * speedRatio / field, .16, 2.4);
    const alphaAngle = Math.min(1.4, 5.25 / alphaRadius);
    const betaAngle = 2.5;
    const reveal = .32 + progress * .68;
    const visiblePoints = Math.max(8, Math.round(pathPointCount * reveal));
    const pulse = .5 + .5 * Math.sin(t * 3.2);

    sourceGlow.material.opacity = .13 + pulse * .08;
    sourceGlow.scale.set(2.1 + pulse * .28, 2.1 + pulse * .28, 1);
    sourceLight.intensity = 1.7 + pulse * .7;
    sourceRings.forEach((ring, index) => {
      ring.rotation.x = t * (index % 2 ? -.22 : .18) * motionScale;
      ring.material.opacity = .3 + pulse * .16;
    });
    fieldMaterial.opacity = (state.cutaway ? .018 : .032) + fieldRatio * .038;
    fieldFrameMaterial.opacity = .16 + fieldRatio * .24;
    arrowMaterials.forEach((material, index) => {
      material.opacity = (index % 2 ? .28 : .18) + fieldRatio * (.22 + pulse * .08);
    });

    for (let i = 0; i < pathPointCount; i++){
      const alphaTheta = i / (pathPointCount - 1) * alphaAngle;
      const betaTheta = i / (pathPointCount - 1) * betaAngle;
      pathPosition(alphaRadius, alphaTheta, -1, 0, pointA);
      pathPosition(betaRadius, betaTheta, 1, .025, pointB);
      alphaPath.positions.set([pointA.x, pointA.y, pointA.z], i * 3);
      betaPath.positions.set([pointB.x, pointB.y, pointB.z], i * 3);
    }
    alphaPath.geometry.setDrawRange(0, visiblePoints);
    betaPath.geometry.setDrawRange(0, visiblePoints);
    alphaPath.geometry.attributes.position.needsUpdate = true;
    betaPath.geometry.attributes.position.needsUpdate = true;

    const travelSpeed = (.055 + speed * .014) * motionScale;
    for (let i = 0; i < movingCount; i++){
      const dataA = movingDataA[i];
      const dataB = movingDataB[i];
      const phaseA = srFract(dataA.phase + t * travelSpeed * dataA.speed);
      const phaseB = srFract(dataB.phase + t * travelSpeed * dataB.speed);
      const thetaA = phaseA * alphaAngle;
      const thetaB = phaseB * betaAngle;
      pathPosition(alphaRadius, thetaA, -1, dataA.z, pointA);
      pathPosition(betaRadius, thetaB, 1, dataB.z, pointB);
      movingPositionsA.set([pointA.x, pointA.y, pointA.z], i * 3);
      movingPositionsB.set([pointB.x, pointB.y, pointB.z], i * 3);
      pathPosition(alphaRadius, Math.max(0, thetaA - .045), -1, dataA.z, pointB);
      trailPositions.set([pointA.x, pointA.y, pointA.z, pointB.x, pointB.y, pointB.z], i * 6);
      trailColors.set([gold.r, gold.g, gold.b, gold.r * .05, gold.g * .05, gold.b * .05], i * 6);
      pathPosition(alphaRadius, thetaA, -1, dataA.z, pointA);
      pathPosition(betaRadius, Math.max(0, thetaB - .055), 1, dataB.z, pointB);
      const offset = (movingCount + i) * 6;
      trailPositions.set([pointA.x, pointA.y, pointA.z, pointB.x, pointB.y, pointB.z], offset);
      trailColors.set([cyan.r, cyan.g, cyan.b, cyan.r * .05, cyan.g * .05, cyan.b * .05], offset);
    }
    movingAlpha.geometry.attributes.position.needsUpdate = true;
    movingBeta.geometry.attributes.position.needsUpdate = true;
    trailGeometry.attributes.position.needsUpdate = true;
    trailGeometry.attributes.color.needsUpdate = true;
    movingAlpha.material.opacity = .48 + progress * .45;
    movingBeta.material.opacity = .48 + progress * .45;

    workColor.copy(blue).lerp(cyan, fieldRatio * .55);
    sourceNozzle.material.emissive?.copy(workColor);
    root.updateMatrixWorld(true);
    highlighter.update();
    const aspect = camera.aspect || 1;
    const responsiveFit = aspect < .82 ? 1.48 : aspect < 1.15 ? 1.2 : 1;
    const focusFit = state.componentFocus ? .64 : 1;
    srSubjectCamera(THREE, camera, controls, 10.9 * controls.zoom * responsiveFit * focusFit);
  }

  const labels = () => [
    { key: 'source', point: new THREE.Vector3(-3.18, 1.05, .38), label: ['Nguồn phóng xạ', 'Radioactive source', '放射源', '放射線源', '방사선원', 'Source radioactive'] },
    { key: 'particles', point: new THREE.Vector3(-.15, 1.55, .34), label: ['Tia alpha và beta', 'Alpha and beta paths', 'α 和 β 径迹', 'α・β の経路', '알파·베타 경로', 'Trajectoires alpha et bêta'] },
    { key: 'magnet', point: new THREE.Vector3(2.25, 1.72, .42), label: ['Từ trường', 'Magnetic field', '磁场', '磁場', '자기장', 'Champ magnétique'] }
  ];

  function pick(clientX, clientY){
    const rect = renderer.domElement.getBoundingClientRect();
    if (rect.width < 2 || rect.height < 2) return '';
    const localX = clientX - rect.left, localY = clientY - rect.top;
    let nearestAnchor = '', anchorDistance = 28;
    labels().forEach(label => {
      const point = label.point.clone().project(camera);
      if (!Number.isFinite(point.x) || !Number.isFinite(point.y) || point.z < -1 || point.z > 1) return;
      const distance = Math.hypot((point.x * .5 + .5) * rect.width - localX, (-point.y * .5 + .5) * rect.height - localY);
      if (distance < anchorDistance){ anchorDistance = distance; nearestAnchor = label.key; }
    });
    if (nearestAnchor) return nearestAnchor;
    const pointer = new THREE.Vector2(localX / rect.width * 2 - 1, -localY / rect.height * 2 + 1);
    const raycaster = new THREE.Raycaster();
    raycaster.params.Points.threshold = .14;
    raycaster.params.Line.threshold = .075;
    raycaster.setFromCamera(pointer, camera);
    const hits = raycaster.intersectObjects(root.children, true);
    let sourceFallback = false, fieldFallback = false;
    for (const hit of hits){
      let object = hit.object;
      if (object === sourceHit) sourceFallback = true;
      else if (object === fieldHit) fieldFallback = true;
      while (object && object !== root){
        if (object.userData.ignorePick){ object = null; break; }
        if (object.userData.partKey) return object.userData.partKey;
        object = object.parent;
      }
    }
    return sourceFallback ? 'source' : fieldFallback ? 'magnet' : '';
  }

  return {
    scene, camera, renderer, update, labels,
    pick,
    setHighlight: key => highlighter.set(key),
    dispose: () => srDisposeSubjectScene(scene)
  };
}

function srBuildGammaShieldScene(THREE, lesson, sim){
  const scene = new THREE.Scene();
  scene.background = new THREE.Color(0x020710);
  scene.fog = new THREE.FogExp2(0x020710, .018);
  const camera = new THREE.PerspectiveCamera(44, 1, .1, 70);
  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: false, powerPreference: 'high-performance' });
  renderer.setPixelRatio(Math.min(2, window.devicePixelRatio || 1));
  renderer.outputEncoding = THREE.sRGBEncoding;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.2;
  const root = new THREE.Group();
  scene.add(root, camera);
  const highlighter = srSubjectHighlighter(THREE, scene, root);
  const reducedMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches || false;
  const cyan = new THREE.Color(0x67ddff);
  const violet = new THREE.Color(0xc084fc);
  const amber = new THREE.Color(0xffc766);
  const workColor = new THREE.Color();
  const detectorColor = new THREE.Color(0x5ef2b3);

  scene.add(new THREE.HemisphereLight(0xd8ecff, 0x07111f, 1.1));
  const keyLight = new THREE.DirectionalLight(0xe9f5ff, 2.1);
  keyLight.position.set(-4, 7, 5);
  scene.add(keyLight);
  const rimLight = new THREE.DirectionalLight(0x9c7bff, 1.35);
  rimLight.position.set(5, 2, -5);
  scene.add(rimLight);
  const sourceLight = new THREE.PointLight(0x67ddff, 2.2, 8, 2);
  sourceLight.position.set(-3.2, .1, .55);
  root.add(sourceLight);
  const detectorLight = new THREE.PointLight(0x5ef2b3, 1.6, 6, 2);
  detectorLight.position.set(3.3, .1, .7);
  root.add(detectorLight);

  const grid = new THREE.GridHelper(15, 30, 0x16445d, 0x0d293b);
  grid.position.y = -2.32;
  grid.material.transparent = true;
  grid.material.opacity = .18;
  root.add(grid);
  const floorRing = new THREE.Mesh(new THREE.TorusGeometry(4.25, .018, 8, 128), new THREE.MeshBasicMaterial({ color: 0x1d5972, transparent: true, opacity: .32 }));
  floorRing.rotation.x = Math.PI / 2;
  floorRing.position.y = -2.28;
  root.add(floorRing);
  const railMaterial = new THREE.MeshStandardMaterial({ color: 0x152c3f, metalness: .72, roughness: .4 });
  const rail = new THREE.Mesh(new THREE.BoxGeometry(8.2, .1, .16), railMaterial);
  rail.position.set(0, -1.72, 0);
  root.add(rail);

  const source = new THREE.Group();
  source.userData.partKey = 'source';
  source.position.set(-3.65, 0, 0);
  root.add(source);
  const sourceMetal = new THREE.MeshStandardMaterial({ color: 0x718495, metalness: .82, roughness: .26 });
  const sourceDark = new THREE.MeshStandardMaterial({ color: 0x14283a, metalness: .62, roughness: .4 });
  const sourceBody = new THREE.Mesh(new THREE.CylinderGeometry(.48, .48, .86, 40), sourceMetal);
  sourceBody.rotation.z = Math.PI / 2;
  source.add(sourceBody);
  const sourceCap = new THREE.Mesh(new THREE.CylinderGeometry(.57, .57, .14, 40), sourceDark);
  sourceCap.rotation.z = Math.PI / 2;
  sourceCap.position.x = -.49;
  source.add(sourceCap);
  const sourceNozzle = new THREE.Mesh(new THREE.CylinderGeometry(.19, .29, .46, 32), sourceMetal);
  sourceNozzle.rotation.z = Math.PI / 2;
  sourceNozzle.position.x = .64;
  source.add(sourceNozzle);
  const aperture = new THREE.Mesh(new THREE.CircleGeometry(.17, 32), new THREE.MeshBasicMaterial({ color: 0x07121e, side: THREE.DoubleSide }));
  aperture.rotation.y = Math.PI / 2;
  aperture.position.x = .88;
  source.add(aperture);
  const sourceCoreMaterial = new THREE.MeshStandardMaterial({ color: 0x67ddff, emissive: 0x2ea7d6, emissiveIntensity: 1.7, metalness: .15, roughness: .2 });
  const sourceCore = new THREE.Mesh(new THREE.SphereGeometry(.2, 24, 16), sourceCoreMaterial);
  sourceCore.position.x = .9;
  source.add(sourceCore);
  const sourceRings = [];
  for (let i = 0; i < 3; i++){
    const ring = new THREE.Mesh(new THREE.TorusGeometry(.59 + i * .085, .016, 8, 72), new THREE.MeshBasicMaterial({ color: i === 1 ? 0xb58aff : 0x67ddff, transparent: true, opacity: .42, blending: THREE.AdditiveBlending, depthWrite: false }));
    ring.rotation.y = Math.PI / 2;
    ring.position.x = -.15 + i * .14;
    ring.userData.ignorePick = true;
    source.add(ring);
    sourceRings.push(ring);
  }
  const sourceGlow = srSubjectGlowSprite(THREE, 0x67ddff, 2.2, .18);
  sourceGlow.position.x = .72;
  sourceGlow.userData.ignorePick = true;
  source.add(sourceGlow);
  const sourceBase = new THREE.Mesh(new THREE.BoxGeometry(.95, .16, 1.12), sourceDark);
  sourceBase.position.set(-.05, -.85, 0);
  source.add(sourceBase);
  const sourceStem = new THREE.Mesh(new THREE.BoxGeometry(.18, .58, .22), sourceMetal);
  sourceStem.position.set(-.05, -.55, 0);
  source.add(sourceStem);
  const sourceHit = new THREE.Mesh(new THREE.BoxGeometry(2, 1.85, 1.6), new THREE.MeshBasicMaterial({ transparent: true, opacity: 0, depthWrite: false, colorWrite: false }));
  sourceHit.userData.ignorePick = true;
  source.add(sourceHit);

  const shield = new THREE.Group();
  shield.userData.partKey = 'shield';
  root.add(shield);
  const shieldMaterial = new THREE.MeshStandardMaterial({ color: 0x657583, metalness: .82, roughness: .3 });
  const shieldBody = new THREE.Mesh(new THREE.BoxGeometry(1, 3.15, 2.3), shieldMaterial);
  shield.add(shieldBody);
  const shieldEdges = new THREE.LineSegments(new THREE.EdgesGeometry(new THREE.BoxGeometry(1, 3.15, 2.3)), new THREE.LineBasicMaterial({ color: 0x89d9ed, transparent: true, opacity: .48 }));
  shield.add(shieldEdges);
  const shieldInner = new THREE.Mesh(new THREE.BoxGeometry(1.01, 2.88, 2.05), new THREE.MeshBasicMaterial({ color: 0x263e52, transparent: true, opacity: .14, wireframe: true }));
  shieldInner.visible = !reducedMotion;
  shield.add(shieldInner);
  const shieldStand = new THREE.Mesh(new THREE.BoxGeometry(1.15, .22, 2.6), sourceDark);
  shieldStand.position.y = -1.7;
  shield.add(shieldStand);
  const shieldStem = new THREE.Mesh(new THREE.BoxGeometry(.35, .3, .5), railMaterial);
  shieldStem.position.y = -1.48;
  shield.add(shieldStem);
  const shieldHit = new THREE.Mesh(new THREE.BoxGeometry(1, 3.55, 2.75), new THREE.MeshBasicMaterial({ transparent: true, opacity: 0, depthWrite: false, colorWrite: false }));
  shieldHit.userData.ignorePick = true;
  shield.add(shieldHit);

  const detector = new THREE.Group();
  detector.userData.partKey = 'detector';
  detector.position.set(3.55, 0, 0);
  root.add(detector);
  const detectorMetal = new THREE.MeshStandardMaterial({ color: 0x8ba0ad, metalness: .8, roughness: .28 });
  const detectorDark = new THREE.MeshStandardMaterial({ color: 0x14283a, metalness: .65, roughness: .38 });
  const detectorBody = new THREE.Mesh(new THREE.CylinderGeometry(.58, .58, .92, 40), detectorMetal);
  detectorBody.rotation.z = Math.PI / 2;
  detector.add(detectorBody);
  const detectorCap = new THREE.Mesh(new THREE.CylinderGeometry(.66, .66, .14, 40), detectorDark);
  detectorCap.rotation.z = Math.PI / 2;
  detectorCap.position.x = .5;
  detector.add(detectorCap);
  const sensorMaterial = new THREE.MeshStandardMaterial({ color: 0x5ef2b3, emissive: 0x1ea879, emissiveIntensity: 1.25, metalness: .15, roughness: .24 });
  const sensor = new THREE.Mesh(new THREE.CircleGeometry(.46, 40), sensorMaterial);
  sensor.rotation.y = -Math.PI / 2;
  sensor.position.x = -.47;
  detector.add(sensor);
  const detectorPanel = new THREE.Mesh(new THREE.BoxGeometry(.72, .62, .08), detectorDark);
  detectorPanel.position.set(.04, .38, .55);
  detector.add(detectorPanel);
  const bars = [];
  const barMaterial = new THREE.MeshStandardMaterial({ color: 0x5ef2b3, emissive: 0x28d891, emissiveIntensity: 1.4, metalness: .2, roughness: .26 });
  for (let i = 0; i < 7; i++){
    const bar = new THREE.Mesh(new THREE.BoxGeometry(.065, .42, .035), barMaterial);
    bar.position.set(-.24 + i * .095, .38, .61);
    detector.add(bar);
    bars.push(bar);
  }
  const pulseRings = [];
  for (let i = 0; i < 2; i++){
    const ring = new THREE.Mesh(new THREE.TorusGeometry(.72 + i * .14, .013, 8, 72), new THREE.MeshBasicMaterial({ color: 0x5ef2b3, transparent: true, opacity: .3, blending: THREE.AdditiveBlending, depthWrite: false }));
    ring.rotation.y = Math.PI / 2;
    ring.position.x = -.5 - i * .04;
    ring.userData.ignorePick = true;
    detector.add(ring);
    pulseRings.push(ring);
  }
  const detectorGlow = srSubjectGlowSprite(THREE, 0x5ef2b3, 2.15, .13);
  detectorGlow.position.x = -.35;
  detectorGlow.userData.ignorePick = true;
  detector.add(detectorGlow);
  const detectorBase = new THREE.Mesh(new THREE.BoxGeometry(.95, .16, 1.12), detectorDark);
  detectorBase.position.set(.04, -.85, 0);
  detector.add(detectorBase);
  const detectorStem = new THREE.Mesh(new THREE.BoxGeometry(.18, .58, .22), detectorMetal);
  detectorStem.position.set(.04, -.55, 0);
  detector.add(detectorStem);
  const detectorHit = new THREE.Mesh(new THREE.BoxGeometry(1.9, 2, 1.65), new THREE.MeshBasicMaterial({ transparent: true, opacity: 0, depthWrite: false, colorWrite: false }));
  detectorHit.userData.ignorePick = true;
  detector.add(detectorHit);

  const beamAxisGeometry = new THREE.BufferGeometry().setFromPoints([new THREE.Vector3(-2.76, 0, 0), new THREE.Vector3(3.05, 0, 0)]);
  const beamAxis = new THREE.Line(beamAxisGeometry, new THREE.LineDashedMaterial({ color: 0x8cdfff, transparent: true, opacity: .2, dashSize: .12, gapSize: .1 }));
  beamAxis.computeLineDistances();
  root.add(beamAxis);
  const envelopeMaterial = new THREE.MeshBasicMaterial({ color: 0x67ddff, transparent: true, opacity: .025, side: THREE.DoubleSide, depthWrite: false, blending: THREE.AdditiveBlending });
  const envelope = new THREE.Mesh(new THREE.CylinderGeometry(.62, .2, 5.8, 32, 1, true), envelopeMaterial);
  envelope.rotation.z = Math.PI / 2;
  envelope.position.x = .15;
  envelope.visible = !reducedMotion;
  envelope.userData.ignorePick = true;
  root.add(envelope);

  const pointCount = reducedMotion ? 32 : 68;
  const glowTexture = srSubjectGlowSprite(THREE, 0xffffff, 1, 1).material.map;
  const incidentPositions = new Float32Array(pointCount * 3);
  const transmittedPositions = new Float32Array(pointCount * 3);
  const absorbedPositions = new Float32Array(pointCount * 3);
  const photonData = [];
  for (let i = 0; i < pointCount; i++){
    photonData.push({ phase: srRnd(i, 730), speed: .72 + srRnd(i, 731) * .65, y: (srRnd(i, 732) - .5) * .72, z: (srRnd(i, 733) - .5) * .72, survival: srRnd(i, 734) });
  }
  function makePoints(positions, size, opacity){
    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3).setUsage(THREE.DynamicDrawUsage));
    const points = new THREE.Points(geometry, new THREE.PointsMaterial({ color: 0xffffff, size, map: glowTexture, transparent: true, opacity, alphaTest: .004, blending: THREE.AdditiveBlending, depthWrite: false }));
    points.frustumCulled = false;
    points.userData.ignorePick = true;
    root.add(points);
    return points;
  }
  const incidentPoints = makePoints(incidentPositions, .115, .86);
  const transmittedPoints = makePoints(transmittedPositions, .105, .92);
  const absorbedPoints = makePoints(absorbedPositions, .13, .82);
  absorbedPoints.material.color.copy(amber);
  const point = new THREE.Vector3();

  function update(time, state, delta, controls){
    const t = Math.max(0, time) * .001;
    const values = state.displayParams || state.params || [];
    const energy = srClamp(srNum(values[0], 500), 100, 1500);
    const thickness = srClamp(srNum(values[1], 1.5), 0, 5);
    const progress = srClamp(srNum(state.progress, 0), 0, 1);
    const motionScale = state.reduced ? .45 : 1;
    const energyRatio = energy / 1500;
    const hvl = Math.pow(energy / 500, .75);
    const transmission = Math.exp(-Math.LN2 * thickness / hvl);
    const shieldWidth = .12 + thickness / 5 * 1.18;
    const entry = -shieldWidth * .5, exit = shieldWidth * .5;
    const reveal = .22 + progress * .78;
    const pulse = .5 + .5 * Math.sin(t * 3.4);
    const detectorPulse = .5 + .5 * Math.sin(t * (2.5 + transmission * 5.5));

    workColor.copy(cyan).lerp(violet, energyRatio);
    incidentPoints.material.color.copy(workColor);
    transmittedPoints.material.color.copy(workColor);
    envelopeMaterial.color.copy(workColor);
    envelopeMaterial.opacity = .016 + energyRatio * .02;
    beamAxis.material.color.copy(workColor);
    sourceCoreMaterial.color.copy(workColor);
    sourceCoreMaterial.emissive.copy(workColor).multiplyScalar(.45);
    sourceCoreMaterial.emissiveIntensity = 1.2 + pulse * .8;
    sourceGlow.material.color.copy(workColor);
    sourceGlow.material.opacity = .12 + pulse * .07;
    sourceGlow.scale.set(2.15 + pulse * .3, 2.15 + pulse * .3, 1);
    sourceLight.color.copy(workColor);
    sourceLight.intensity = 1.7 + pulse * .7;
    sourceRings.forEach((ring, index) => {
      ring.visible = !reducedMotion || index === 0;
      ring.rotation.x = t * (index % 2 ? -.2 : .17) * motionScale;
      ring.material.opacity = .28 + pulse * .18;
    });

    shieldBody.scale.x = shieldWidth;
    shieldEdges.scale.x = shieldWidth;
    shieldInner.scale.x = shieldWidth;
    shieldHit.scale.x = Math.max(.18, shieldWidth);
    shieldStand.scale.x = .85 + shieldWidth * .28;
    shieldMaterial.emissive.setRGB(.015, .028, .04);
    shieldMaterial.emissiveIntensity = state.componentFocus ? .8 : .25;

    detectorColor.setRGB(.2 + transmission * .15, .65 + transmission * .35, .48 + transmission * .3);
    sensorMaterial.color.copy(detectorColor);
    sensorMaterial.emissive.copy(detectorColor).multiplyScalar(.35);
    sensorMaterial.emissiveIntensity = .5 + transmission * 1.8;
    barMaterial.color.copy(detectorColor);
    barMaterial.emissive.copy(detectorColor).multiplyScalar(.35);
    barMaterial.emissiveIntensity = .6 + transmission * 1.8;
    bars.forEach((bar, index) => {
      const gate = srClamp(transmission * 7 - index, 0, 1);
      bar.scale.y = .16 + gate * .84;
      bar.position.y = .22 + .21 * bar.scale.y;
    });
    detectorGlow.material.color.copy(detectorColor);
    detectorGlow.material.opacity = .04 + transmission * .2;
    detectorGlow.scale.set(1.8 + detectorPulse * .4, 1.8 + detectorPulse * .4, 1);
    detectorLight.color.copy(detectorColor);
    detectorLight.intensity = .35 + transmission * 2.2;
    pulseRings.forEach((ring, index) => {
      ring.visible = !reducedMotion || index === 0;
      const phase = srFract(t * (.42 + transmission * .7) * motionScale + index * .5);
      ring.scale.setScalar(.85 + phase * .6);
      ring.material.opacity = (1 - phase) * (.06 + transmission * .34);
    });

    const travelSpeed = (.055 + energy * .000075) * motionScale;
    for (let i = 0; i < pointCount; i++){
      const data = photonData[i];
      const phase = srFract(data.phase + t * travelSpeed * data.speed);
      const incidentPhase = phase * 2.2;
      if (incidentPhase <= reveal){
        point.set(-2.76 + incidentPhase * (entry + 2.76), data.y, data.z);
      } else point.set(0, -100, 0);
      incidentPositions.set([point.x, point.y, point.z], i * 3);
      const transmittedPhase = phase * 1.35;
      if (data.survival < transmission && transmittedPhase <= reveal){
        point.set(exit + transmittedPhase * (3.04 - exit), data.y, data.z);
      } else point.set(0, -100, 0);
      transmittedPositions.set([point.x, point.y, point.z], i * 3);
      const flash = srFract(t * .72 * motionScale + data.survival * 3.1);
      if (data.survival >= transmission && flash < .12 && progress > .03){
        point.set(entry + shieldWidth * (.12 + data.survival * .7), data.y * .72, data.z * .72);
      } else point.set(0, -100, 0);
      absorbedPositions.set([point.x, point.y, point.z], i * 3);
    }
    incidentPoints.geometry.attributes.position.needsUpdate = true;
    transmittedPoints.geometry.attributes.position.needsUpdate = true;
    absorbedPoints.geometry.attributes.position.needsUpdate = true;
    incidentPoints.material.opacity = .3 + progress * .6;
    transmittedPoints.material.opacity = .18 + transmission * .78;
    absorbedPoints.material.opacity = .38 + (1 - transmission) * .5;

    root.updateMatrixWorld(true);
    highlighter.update();
    const aspect = camera.aspect || 1;
    const responsiveFit = aspect < .82 ? 1.5 : aspect < 1.15 ? 1.22 : 1;
    const focusFit = state.componentFocus ? .65 : 1;
    srSubjectCamera(THREE, camera, controls, 11.6 * controls.zoom * responsiveFit * focusFit);
  }

  const labels = () => [
    { key: 'source', point: new THREE.Vector3(-3.85, 1.08, .35), label: ['Nguồn gamma', 'Gamma source', 'γ 射线源', 'γ 線源', '감마선원', 'Source gamma'] },
    { key: 'shield', point: new THREE.Vector3(0, 1.92, .35), label: ['Lớp chắn chì', 'Lead shield', '铅屏蔽层', '鉛遮蔽', '납 차폐', 'Écran de plomb'] },
    { key: 'detector', point: new THREE.Vector3(3.62, 1.08, .35), label: ['Đầu dò', 'Detector', '探测器', '検出器', '검출기', 'Détecteur'] }
  ];

  function pick(clientX, clientY){
    const rect = renderer.domElement.getBoundingClientRect();
    if (rect.width < 2 || rect.height < 2) return '';
    const localX = clientX - rect.left, localY = clientY - rect.top;
    let nearestAnchor = '', anchorDistance = 28;
    labels().forEach(label => {
      const projected = label.point.clone().project(camera);
      if (!Number.isFinite(projected.x) || !Number.isFinite(projected.y) || projected.z < -1 || projected.z > 1) return;
      const distance = Math.hypot((projected.x * .5 + .5) * rect.width - localX, (-projected.y * .5 + .5) * rect.height - localY);
      if (distance < anchorDistance){ anchorDistance = distance; nearestAnchor = label.key; }
    });
    if (nearestAnchor) return nearestAnchor;
    const pointer = new THREE.Vector2(localX / rect.width * 2 - 1, -localY / rect.height * 2 + 1);
    const raycaster = new THREE.Raycaster();
    raycaster.params.Points.threshold = .14;
    raycaster.params.Line.threshold = .075;
    raycaster.setFromCamera(pointer, camera);
    const hits = raycaster.intersectObjects(root.children, true);
    let sourceFallback = false, shieldFallback = false, detectorFallback = false;
    for (const hit of hits){
      let object = hit.object;
      if (object === sourceHit) sourceFallback = true;
      else if (object === shieldHit) shieldFallback = true;
      else if (object === detectorHit) detectorFallback = true;
      while (object && object !== root){
        if (object.userData.ignorePick){ object = null; break; }
        if (object.userData.partKey) return object.userData.partKey;
        object = object.parent;
      }
    }
    return sourceFallback ? 'source' : detectorFallback ? 'detector' : shieldFallback ? 'shield' : '';
  }

  return {
    scene, camera, renderer, update, labels, pick,
    setHighlight: key => highlighter.set(key),
    dispose: () => srDisposeSubjectScene(scene)
  };
}

function srBuildIsotopeDatingScene(THREE, lesson, sim){
  const scene = new THREE.Scene();
  scene.background = new THREE.Color(0x020710);
  scene.fog = new THREE.FogExp2(0x020710, .016);
  const camera = new THREE.PerspectiveCamera(44, 1, .1, 70);
  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: false, powerPreference: 'high-performance' });
  renderer.setPixelRatio(Math.min(2, window.devicePixelRatio || 1));
  renderer.outputEncoding = THREE.sRGBEncoding;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.18;
  const root = new THREE.Group();
  scene.add(root, camera);
  const highlighter = srSubjectHighlighter(THREE, scene, root);
  const reducedMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches || false;
  const amber = new THREE.Color(0xffc766);
  const teal = new THREE.Color(0x5eead4);
  const cyan = new THREE.Color(0x67ddff);
  const workColor = new THREE.Color();

  scene.add(new THREE.HemisphereLight(0xd8ecff, 0x07111f, 1.05));
  const keyLight = new THREE.DirectionalLight(0xe9f5ff, 2);
  keyLight.position.set(-4, 7, 5);
  scene.add(keyLight);
  const rimLight = new THREE.DirectionalLight(0x67ddff, 1.2);
  rimLight.position.set(5, 2, -4);
  scene.add(rimLight);
  const sampleLight = new THREE.PointLight(0xffc766, 1.7, 7, 2);
  sampleLight.position.set(-2.05, .25, 1.25);
  root.add(sampleLight);
  const daughterLight = new THREE.PointLight(0x5eead4, 1.2, 6, 2);
  daughterLight.position.set(-1.05, -.45, 1.2);
  root.add(daughterLight);

  const grid = new THREE.GridHelper(15, 30, 0x16445d, 0x0d293b);
  grid.position.y = -2.32;
  grid.material.transparent = true;
  grid.material.opacity = .18;
  root.add(grid);
  const floorRing = new THREE.Mesh(new THREE.TorusGeometry(4.4, .018, 8, 128), new THREE.MeshBasicMaterial({ color: 0x1d5972, transparent: true, opacity: .32 }));
  floorRing.rotation.x = Math.PI / 2;
  floorRing.position.y = -2.28;
  root.add(floorRing);

  const darkMetal = new THREE.MeshStandardMaterial({ color: 0x14283a, metalness: .68, roughness: .38 });
  const steel = new THREE.MeshStandardMaterial({ color: 0x718495, metalness: .82, roughness: .28 });
  const parentMaterial = new THREE.MeshStandardMaterial({ color: 0xffc766, emissive: 0x9a5712, emissiveIntensity: .62, metalness: .18, roughness: .26 });
  const daughterMaterial = new THREE.MeshStandardMaterial({ color: 0x5eead4, emissive: 0x147d72, emissiveIntensity: .58, metalness: .16, roughness: .28 });
  const scannerMaterial = new THREE.MeshStandardMaterial({ color: 0x67ddff, emissive: 0x1687a8, emissiveIntensity: 1.3, metalness: .25, roughness: .24 });

  const sample = new THREE.Group();
  sample.userData.partKey = 'sample';
  sample.position.set(-1.72, -.05, .25);
  root.add(sample);
  const sampleBase = new THREE.Mesh(new THREE.CylinderGeometry(1.48, 1.66, .18, 48), darkMetal);
  sampleBase.position.y = -1.68;
  sample.add(sampleBase);
  const sampleStem = new THREE.Mesh(new THREE.CylinderGeometry(.42, .58, .28, 32), steel);
  sampleStem.position.y = -1.47;
  sample.add(sampleStem);
  const shellMaterial = new THREE.MeshBasicMaterial({ color: 0x8fd8e8, transparent: true, opacity: .1, side: THREE.DoubleSide, depthWrite: false });
  const sampleShell = new THREE.Mesh(new THREE.CylinderGeometry(1.34, 1.34, 2.65, 48, 1, true, .35, Math.PI * 1.72), shellMaterial);
  sampleShell.userData.ignorePick = true;
  sample.add(sampleShell);
  const strataColors = [0x57463a, 0x6b5847, 0x45505a, 0x79634c, 0x3e4750, 0x695440];
  for (let i = 0; i < 6; i++){
    const strata = new THREE.Mesh(new THREE.CylinderGeometry(1.19, 1.19, .055, 40, 1, false, .35, Math.PI * 1.72), new THREE.MeshStandardMaterial({ color: strataColors[i], roughness: .92, metalness: .02, transparent: true, opacity: .34 }));
    strata.position.y = -1.02 + i * .4;
    strata.userData.ignorePick = true;
    sample.add(strata);
  }
  for (const y of [-1.32, 1.32]){
    const rim = new THREE.Mesh(new THREE.TorusGeometry(1.35, .04, 10, 96), steel);
    rim.rotation.x = Math.PI / 2;
    rim.position.y = y;
    rim.userData.ignorePick = true;
    sample.add(rim);
  }
  const sampleHit = new THREE.Mesh(new THREE.CylinderGeometry(1.42, 1.42, 2.8, 24), new THREE.MeshBasicMaterial({ transparent: true, opacity: 0, depthWrite: false, colorWrite: false }));
  sampleHit.userData.ignorePick = true;
  sample.add(sampleHit);

  const nucleusGeometry = new THREE.SphereGeometry(.095, 12, 8);
  const count = reducedMotion ? 56 : 88;
  const nucleusData = [];
  for (let i = 0; i < count; i++){
    const radius = .12 + Math.cbrt(srRnd(i, 841)) * .66;
    const theta = srRnd(i, 842) * Math.PI * 2;
    const phi = Math.acos(2 * srRnd(i, 843) - 1);
    nucleusData.push({
      rank: srRnd(i, 844),
      position: new THREE.Vector3(radius * Math.sin(phi) * Math.cos(theta), radius * Math.cos(phi), radius * Math.sin(phi) * Math.sin(theta)),
      phase: srRnd(i, 845),
      scale: .78 + srRnd(i, 846) * .34
    });
  }
  nucleusData.sort((a, b) => a.rank - b.rank);

  function buildCloud(key, position, material, color){
    const group = new THREE.Group();
    group.userData.partKey = key;
    group.position.copy(position);
    sample.add(group);
    const cloudMaterial = new THREE.MeshBasicMaterial({ color, transparent: true, opacity: .045, side: THREE.DoubleSide, depthWrite: false });
    const shell = new THREE.Mesh(new THREE.SphereGeometry(.88, 28, 18), cloudMaterial);
    shell.userData.ignorePick = true;
    group.add(shell);
    const rings = [];
    for (let i = 0; i < 2; i++){
      const ring = new THREE.Mesh(new THREE.TorusGeometry(.9 + i * .055, .012, 8, 72), new THREE.MeshBasicMaterial({ color, transparent: true, opacity: .24, blending: THREE.AdditiveBlending, depthWrite: false }));
      ring.rotation.set(.5 + i * .8, i * .7, i * .4);
      ring.userData.ignorePick = true;
      group.add(ring);
      rings.push(ring);
    }
    const mesh = new THREE.InstancedMesh(nucleusGeometry, material, count);
    mesh.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
    mesh.frustumCulled = false;
    group.add(mesh);
    const hit = new THREE.Mesh(new THREE.SphereGeometry(.94, 18, 12), new THREE.MeshBasicMaterial({ transparent: true, opacity: 0, depthWrite: false, colorWrite: false }));
    hit.userData.ignorePick = true;
    group.add(hit);
    return { group, shellMaterial: cloudMaterial, rings, mesh, hit };
  }

  const parent = buildCloud('parent', new THREE.Vector3(-.46, .02, .12), parentMaterial, 0xffc766);
  const daughter = buildCloud('daughter', new THREE.Vector3(.46, -.02, .12), daughterMaterial, 0x5eead4);
  const dummy = new THREE.Object3D();

  const scanner = new THREE.Group();
  scanner.userData.ignorePick = true;
  sample.add(scanner);
  for (const x of [-1.48, 1.48]){
    const rail = new THREE.Mesh(new THREE.CylinderGeometry(.035, .035, 2.85, 16), steel);
    rail.position.set(x, 0, -.18);
    scanner.add(rail);
  }
  const bridge = new THREE.Mesh(new THREE.BoxGeometry(3.02, .12, .28), darkMetal);
  bridge.position.set(0, 1.48, -.18);
  scanner.add(bridge);
  const scannerHead = new THREE.Group();
  scanner.add(scannerHead);
  const headBody = new THREE.Mesh(new THREE.BoxGeometry(.58, .18, .5), darkMetal);
  scannerHead.add(headBody);
  const headLens = new THREE.Mesh(new THREE.BoxGeometry(.38, .06, .34), scannerMaterial);
  headLens.position.y = -.12;
  scannerHead.add(headLens);
  const beamMaterial = new THREE.MeshBasicMaterial({ color: 0x67ddff, transparent: true, opacity: .16, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide });
  const scannerBeam = new THREE.Mesh(new THREE.PlaneGeometry(2.5, .055), beamMaterial);
  scannerBeam.rotation.x = -Math.PI / 2;
  scannerHead.add(scannerBeam);
  const scannerLight = new THREE.PointLight(0x67ddff, .8, 2.6, 2);
  scannerLight.position.y = -.2;
  scannerHead.add(scannerLight);

  const clock = new THREE.Group();
  clock.userData.ignorePick = true;
  clock.position.set(-1.72, 2.02, -.72);
  root.add(clock);
  const clockRing = new THREE.Mesh(new THREE.TorusGeometry(.72, .022, 8, 96), new THREE.MeshBasicMaterial({ color: 0x67ddff, transparent: true, opacity: .42 }));
  clock.add(clockRing);
  const tickPositions = [];
  for (let i = 0; i <= 10; i++){
    const angle = i / 10 * Math.PI * 2;
    const inner = i % 2 === 0 ? .59 : .64;
    tickPositions.push(Math.cos(angle) * inner, Math.sin(angle) * inner, .01, Math.cos(angle) * .72, Math.sin(angle) * .72, .01);
  }
  const tickGeometry = new THREE.BufferGeometry();
  tickGeometry.setAttribute('position', new THREE.Float32BufferAttribute(tickPositions, 3));
  clock.add(new THREE.LineSegments(tickGeometry, new THREE.LineBasicMaterial({ color: 0x8bb8c8, transparent: true, opacity: .55 })));
  const clockArcPositions = new Float32Array(65 * 3);
  const clockArcGeometry = new THREE.BufferGeometry();
  clockArcGeometry.setAttribute('position', new THREE.BufferAttribute(clockArcPositions, 3).setUsage(THREE.DynamicDrawUsage));
  const clockArc = new THREE.Line(clockArcGeometry, new THREE.LineBasicMaterial({ color: 0xffc766, transparent: true, opacity: .9, blending: THREE.AdditiveBlending, depthWrite: false }));
  clockArc.frustumCulled = false;
  clock.add(clockArc);
  const clockHand = new THREE.Group();
  const handMesh = new THREE.Mesh(new THREE.BoxGeometry(.035, .55, .035), new THREE.MeshBasicMaterial({ color: 0xffe0a3 }));
  handMesh.position.y = .25;
  clockHand.add(handMesh);
  clock.add(clockHand);
  const clockHub = new THREE.Mesh(new THREE.SphereGeometry(.07, 14, 10), new THREE.MeshBasicMaterial({ color: 0xfef3c7 }));
  clockHub.position.z = .04;
  clock.add(clockHub);

  function makeText(text, x, y, scale = 1){
    const canvas = document.createElement('canvas');
    canvas.width = 256;
    canvas.height = 64;
    const context = canvas.getContext('2d');
    context.clearRect(0, 0, 256, 64);
    context.font = '600 30px "Segoe UI", "Noto Sans CJK SC", sans-serif';
    context.fillStyle = '#b8e6ef';
    context.textAlign = 'center';
    context.textBaseline = 'middle';
    context.fillText(text, 128, 32);
    const texture = new THREE.CanvasTexture(canvas);
    texture.minFilter = THREE.LinearFilter;
    const sprite = new THREE.Sprite(new THREE.SpriteMaterial({ map: texture, transparent: true, opacity: .82, depthWrite: false }));
    sprite.position.set(x, y, .08);
    sprite.scale.set(scale, scale * .25, 1);
    return sprite;
  }
  clock.add(makeText('¹⁴C', 0, -.25, .68));

  const graph = new THREE.Group();
  graph.position.set(2.62, .48, -1.35);
  graph.rotation.y = -.1;
  root.add(graph);
  const panelMaterial = new THREE.MeshBasicMaterial({ color: 0x071a2a, transparent: true, opacity: .74, side: THREE.DoubleSide, depthWrite: false });
  const panel = new THREE.Mesh(new THREE.PlaneGeometry(4.12, 2.72), panelMaterial);
  panel.userData.ignorePick = true;
  graph.add(panel);
  const border = new THREE.LineSegments(new THREE.EdgesGeometry(new THREE.PlaneGeometry(4.12, 2.72)), new THREE.LineBasicMaterial({ color: 0x67ddff, transparent: true, opacity: .34 }));
  graph.add(border);
  const graphGridPositions = [];
  for (let i = 0; i <= 5; i++){
    const x = -1.82 + i / 5 * 3.64, y = -1.08 + i / 5 * 2.16;
    graphGridPositions.push(x, -1.08, .025, x, 1.08, .025, -1.82, y, .025, 1.82, y, .025);
  }
  const graphGridGeometry = new THREE.BufferGeometry();
  graphGridGeometry.setAttribute('position', new THREE.Float32BufferAttribute(graphGridPositions, 3));
  graph.add(new THREE.LineSegments(graphGridGeometry, new THREE.LineBasicMaterial({ color: 0x2c6177, transparent: true, opacity: .28 })));
  const curvePositions = new Float32Array(97 * 3);
  for (let i = 0; i < 97; i++){
    const u = i / 96;
    curvePositions.set([-1.82 + u * 3.64, -1.08 + Math.pow(.5, u * 5) * 2.16, .055], i * 3);
  }
  const curveGeometry = new THREE.BufferGeometry();
  curveGeometry.setAttribute('position', new THREE.BufferAttribute(curvePositions, 3));
  const curve = new THREE.Line(curveGeometry, new THREE.LineBasicMaterial({ color: 0xffc766, transparent: true, opacity: .9, blending: THREE.AdditiveBlending, depthWrite: false }));
  curve.frustumCulled = false;
  graph.add(curve);
  const halfMarkerPositions = [];
  for (let i = 1; i <= 4; i++){
    const x = -1.82 + i / 5 * 3.64;
    halfMarkerPositions.push(x, -1.08, .035, x, 1.08, .035);
  }
  const halfMarkerGeometry = new THREE.BufferGeometry();
  halfMarkerGeometry.setAttribute('position', new THREE.Float32BufferAttribute(halfMarkerPositions, 3));
  const halfMarkers = new THREE.LineSegments(halfMarkerGeometry, new THREE.LineDashedMaterial({ color: 0xffc766, transparent: true, opacity: .2, dashSize: .06, gapSize: .07 }));
  halfMarkers.computeLineDistances();
  graph.add(halfMarkers);
  const measuredMarker = new THREE.Mesh(new THREE.SphereGeometry(.07, 16, 10), new THREE.MeshBasicMaterial({ color: 0xffe0a3 }));
  const correctedMarker = new THREE.Mesh(new THREE.SphereGeometry(.075, 16, 10), new THREE.MeshBasicMaterial({ color: 0xbdfff2 }));
  measuredMarker.position.z = .08;
  correctedMarker.position.z = .09;
  graph.add(measuredMarker, correctedMarker);
  const connectorPositions = new Float32Array(6);
  const connectorGeometry = new THREE.BufferGeometry();
  connectorGeometry.setAttribute('position', new THREE.BufferAttribute(connectorPositions, 3).setUsage(THREE.DynamicDrawUsage));
  const connector = new THREE.Line(connectorGeometry, new THREE.LineBasicMaterial({ color: 0x9ff8e7, transparent: true, opacity: .68, blending: THREE.AdditiveBlending, depthWrite: false }));
  connector.frustumCulled = false;
  graph.add(connector);
  const projectionPositions = new Float32Array(12);
  const projectionGeometry = new THREE.BufferGeometry();
  projectionGeometry.setAttribute('position', new THREE.BufferAttribute(projectionPositions, 3).setUsage(THREE.DynamicDrawUsage));
  const projections = new THREE.LineSegments(projectionGeometry, new THREE.LineBasicMaterial({ color: 0x7fc8d8, transparent: true, opacity: .28 }));
  projections.frustumCulled = false;
  graph.add(projections);
  graph.add(makeText('N/N₀', -1.52, 1.27), makeText('t', 1.62, -1.29), makeText('5T½', 1.48, -.96, .78));

  const glowSprite = srSubjectGlowSprite(THREE, 0xffc766, 2.2, .1);
  const glowTexture = glowSprite.material.map;
  glowSprite.visible = false;
  root.add(glowSprite);
  const eventCount = reducedMotion ? 18 : 34;
  const eventPositions = new Float32Array(eventCount * 3);
  const eventData = [];
  for (let i = 0; i < eventCount; i++){
    const source = nucleusData[Math.floor(srRnd(i, 851) * count)];
    const target = nucleusData[Math.floor(srRnd(i, 852) * count)];
    eventData.push({
      start: source.position.clone().add(parent.group.position).add(sample.position),
      end: target.position.clone().add(daughter.group.position).add(sample.position),
      phase: srRnd(i, 853),
      speed: .65 + srRnd(i, 854) * .55,
      arc: .2 + srRnd(i, 855) * .55
    });
  }
  const eventGeometry = new THREE.BufferGeometry();
  eventGeometry.setAttribute('position', new THREE.BufferAttribute(eventPositions, 3).setUsage(THREE.DynamicDrawUsage));
  const eventMaterial = new THREE.PointsMaterial({ color: 0x9ff8e7, size: .11, map: glowTexture, transparent: true, opacity: .65, alphaTest: .004, blending: THREE.AdditiveBlending, depthWrite: false });
  const eventPoints = new THREE.Points(eventGeometry, eventMaterial);
  eventPoints.frustumCulled = false;
  eventPoints.userData.ignorePick = true;
  root.add(eventPoints);
  const eventPoint = new THREE.Vector3();

  const arcSegments = 9;
  const arcCount = reducedMotion ? 0 : 5;
  const arcPositions = new Float32Array(arcCount * arcSegments * 6);
  const arcColors = new Float32Array(arcCount * arcSegments * 6);
  for (let i = 0; i < arcCount; i++){
    const data = eventData[i];
    for (let j = 0; j < arcSegments; j++){
      const u = j / arcSegments, v = (j + 1) / arcSegments;
      const index = (i * arcSegments + j) * 6;
      eventPoint.lerpVectors(data.start, data.end, u);
      eventPoint.y += Math.sin(u * Math.PI) * data.arc;
      arcPositions.set([eventPoint.x, eventPoint.y, eventPoint.z], index);
      eventPoint.lerpVectors(data.start, data.end, v);
      eventPoint.y += Math.sin(v * Math.PI) * data.arc;
      arcPositions.set([eventPoint.x, eventPoint.y, eventPoint.z], index + 3);
      arcColors.set([amber.r, amber.g, amber.b, teal.r, teal.g, teal.b], index);
    }
  }
  const arcGeometry = new THREE.BufferGeometry();
  arcGeometry.setAttribute('position', new THREE.BufferAttribute(arcPositions, 3));
  arcGeometry.setAttribute('color', new THREE.BufferAttribute(arcColors, 3));
  const arcMaterial = new THREE.LineBasicMaterial({ vertexColors: true, transparent: true, opacity: .12, blending: THREE.AdditiveBlending, depthWrite: false });
  const arcs = new THREE.LineSegments(arcGeometry, arcMaterial);
  arcs.userData.ignorePick = true;
  root.add(arcs);

  function update(time, state, delta, controls){
    const t = Math.max(0, time) * .001;
    const values = state.displayParams || state.params || [];
    const measured = srClamp(srNum(values[0], 75) / 100, .1, 1);
    const correction = srClamp(srNum(values[1], 0) / 1000, -.2, .2);
    const corrected = srClamp(measured + correction, 0, 1);
    const cycles = corrected > 0 ? -Math.log(corrected) / Math.LN2 : 0;
    const measuredCycles = -Math.log(measured) / Math.LN2;
    const progress = srClamp(srNum(state.progress, 0), 0, 1);
    const motionScale = state.reduced ? .45 : 1;
    const pulse = .5 + .5 * Math.sin(t * 2.2 * motionScale);

    parentMaterial.emissiveIntensity = .44 + corrected * .36 + (state.componentFocus ? .4 : 0);
    daughterMaterial.emissiveIntensity = .4 + (1 - corrected) * .42 + (state.componentFocus ? .4 : 0);
    parent.shellMaterial.opacity = state.cutaway ? .012 : .035 + corrected * .016;
    daughter.shellMaterial.opacity = state.cutaway ? .012 : .035 + (1 - corrected) * .016;
    shellMaterial.opacity = state.cutaway ? .035 : .1;
    parent.rings.forEach((ring, index) => {
      ring.visible = !reducedMotion || index === 0;
      ring.rotation.x = .5 + index * .8 + t * (.04 + index * .01) * motionScale;
      ring.material.opacity = .15 + corrected * .16;
    });
    daughter.rings.forEach((ring, index) => {
      ring.visible = !reducedMotion || index === 0;
      ring.rotation.x = .5 + index * .8 - t * (.035 + index * .01) * motionScale;
      ring.material.opacity = .15 + (1 - corrected) * .16;
    });

    for (let i = 0; i < count; i++){
      const data = nucleusData[i];
      const blend = srClamp((data.rank - corrected) * count * 2.6, 0, 1);
      dummy.position.copy(data.position);
      dummy.rotation.set(data.phase * 2, t * .06 * motionScale + data.phase, data.phase);
      dummy.scale.setScalar(Math.max(.001, (1 - blend) * data.scale));
      dummy.updateMatrix();
      parent.mesh.setMatrixAt(i, dummy.matrix);
      dummy.scale.setScalar(Math.max(.001, blend * data.scale * .92));
      dummy.updateMatrix();
      daughter.mesh.setMatrixAt(i, dummy.matrix);
    }
    parent.mesh.instanceMatrix.needsUpdate = true;
    daughter.mesh.instanceMatrix.needsUpdate = true;

    const scannerPhase = .5 + .5 * Math.sin(t * .72 * motionScale);
    scannerHead.position.set(0, -1.12 + scannerPhase * 2.24, .08);
    scannerMaterial.emissiveIntensity = 1.05 + progress * .7 + pulse * .2;
    beamMaterial.opacity = (state.cutaway ? .22 : .13) + progress * .08 + pulse * .025;
    scannerLight.intensity = .55 + progress * .65;
    sampleLight.intensity = 1 + corrected * 1.05;
    daughterLight.intensity = .8 + (1 - corrected) * 1.05;

    const clockAngle = srClamp(cycles / 5, 0, 1) * Math.PI * 2;
    clockHand.rotation.z = -Math.PI / 2 + clockAngle;
    for (let i = 0; i < 65; i++){
      const angle = clockAngle * i / 64;
      clockArcPositions.set([Math.cos(angle) * .72, Math.sin(angle) * .72, .02], i * 3);
    }
    clockArcGeometry.attributes.position.needsUpdate = true;

    const measuredX = -1.82 + srClamp(measuredCycles / 5, 0, 1) * 3.64;
    const measuredY = -1.08 + measured * 2.16;
    const correctedX = -1.82 + srClamp(cycles / 5, 0, 1) * 3.64;
    const correctedY = -1.08 + corrected * 2.16;
    measuredMarker.position.set(measuredX, measuredY, .08);
    correctedMarker.position.set(correctedX, correctedY, .09);
    const markerPulse = 1 + pulse * .16;
    correctedMarker.scale.setScalar(markerPulse);
    connectorPositions.set([measuredX, measuredY, .075, correctedX, correctedY, .075]);
    connectorGeometry.attributes.position.needsUpdate = true;
    projectionPositions.set([measuredX, -1.08, .04, measuredX, measuredY, .04, correctedX, -1.08, .04, correctedX, correctedY, .04]);
    projectionGeometry.attributes.position.needsUpdate = true;
    panelMaterial.opacity = state.cutaway ? .52 : .74;

    const reveal = .08 + progress * .92;
    for (let i = 0; i < eventCount; i++){
      const data = eventData[i];
      const phase = srFract(data.phase + t * (.045 + corrected * .09) * data.speed * motionScale);
      if (phase <= reveal && progress > .01){
        eventPoint.lerpVectors(data.start, data.end, phase);
        eventPoint.y += Math.sin(phase * Math.PI) * data.arc;
        eventPoint.z += Math.sin(phase * Math.PI * 2 + data.phase) * .1;
        eventPositions.set([eventPoint.x, eventPoint.y, eventPoint.z], i * 3);
      } else eventPositions.set([0, -100, 0], i * 3);
    }
    eventGeometry.attributes.position.needsUpdate = true;
    eventMaterial.opacity = .16 + progress * .55;
    arcMaterial.opacity = .035 + progress * .1;

    root.updateMatrixWorld(true);
    highlighter.update();
    const aspect = camera.aspect || 1;
    const responsiveFit = aspect < .82 ? 1.55 : aspect < 1.15 ? 1.28 : 1;
    const focusFit = state.componentFocus ? .64 : 1;
    srSubjectCamera(THREE, camera, controls, 12.4 * controls.zoom * responsiveFit * focusFit);
  }

  const labels = () => [
    { key: 'sample', point: new THREE.Vector3(-2.92, 1.52, .45), label: ['Mẫu vật', 'Sample', '样品', '試料', '시료', 'Échantillon'] },
    { key: 'parent', point: new THREE.Vector3(-2.2, .88, 1.02), label: ['Đồng vị mẹ', 'Parent isotope', '母同位素', '親同位体', '모 동위원소', 'Isotope parent'] },
    { key: 'daughter', point: new THREE.Vector3(-1.08, .38, 1.08), label: ['Đồng vị con', 'Daughter isotope', '子同位素', '娘同位体', '딸 동위원소', 'Isotope fils'] }
  ];

  function pick(clientX, clientY){
    const rect = renderer.domElement.getBoundingClientRect();
    if (rect.width < 2 || rect.height < 2) return '';
    const localX = clientX - rect.left, localY = clientY - rect.top;
    let nearestAnchor = '', anchorDistance = 28;
    labels().forEach(label => {
      const projected = label.point.clone().project(camera);
      if (!Number.isFinite(projected.x) || !Number.isFinite(projected.y) || projected.z < -1 || projected.z > 1) return;
      const distance = Math.hypot((projected.x * .5 + .5) * rect.width - localX, (-projected.y * .5 + .5) * rect.height - localY);
      if (distance < anchorDistance){ anchorDistance = distance; nearestAnchor = label.key; }
    });
    if (nearestAnchor) return nearestAnchor;
    const pointer = new THREE.Vector2(localX / rect.width * 2 - 1, -localY / rect.height * 2 + 1);
    const raycaster = new THREE.Raycaster();
    raycaster.params.Points.threshold = .14;
    raycaster.params.Line.threshold = .075;
    raycaster.setFromCamera(pointer, camera);
    const hits = raycaster.intersectObjects(root.children, true);
    let parentFallback = false, daughterFallback = false, sampleFallback = false;
    for (const hit of hits){
      let object = hit.object;
      if (object === parent.hit) parentFallback = true;
      else if (object === daughter.hit) daughterFallback = true;
      else if (object === sampleHit) sampleFallback = true;
      while (object && object !== root){
        if (object.userData.ignorePick){ object = null; break; }
        if (object.userData.partKey) return object.userData.partKey;
        object = object.parent;
      }
    }
    return parentFallback ? 'parent' : daughterFallback ? 'daughter' : sampleFallback ? 'sample' : '';
  }

  return {
    scene, camera, renderer, update, labels, pick,
    setHighlight: key => highlighter.set(key),
    dispose: () => srDisposeSubjectScene(scene)
  };
}

function srBuildBindingEnergyScene(THREE, lesson, sim){
  const scene = new THREE.Scene();
  scene.background = new THREE.Color(0x020710);
  scene.fog = new THREE.FogExp2(0x020710, .015);
  const camera = new THREE.PerspectiveCamera(44, 1, .1, 70);
  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: false, powerPreference: 'high-performance' });
  renderer.setPixelRatio(Math.min(2, window.devicePixelRatio || 1));
  renderer.outputEncoding = THREE.sRGBEncoding;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.2;
  const root = new THREE.Group();
  scene.add(root, camera);
  const highlighter = srSubjectHighlighter(THREE, scene, root);
  const reducedMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches || false;
  const violet = new THREE.Color(0xb79aff);
  const amber = new THREE.Color(0xffc766);
  const cyan = new THREE.Color(0x67ddff);
  const workColor = new THREE.Color();

  function bindingModel(mass, ratio){
    const A = Math.max(1, srNum(mass, 56));
    const Z = A / (1 + Math.max(.1, srNum(ratio, 1.14)));
    const N = A - Z;
    const total = Math.max(0, 15.75 * A - 17.8 * Math.pow(A, 2 / 3) - .711 * Z * (Z - 1) / Math.pow(A, 1 / 3) - 23.7 * Math.pow(A - 2 * Z, 2) / A);
    return { A, Z, N, total, perNucleon: total / A, defect: total / 931.494 };
  }

  scene.add(new THREE.HemisphereLight(0xd8ecff, 0x07111f, 1.08));
  const keyLight = new THREE.DirectionalLight(0xe9f5ff, 2.1);
  keyLight.position.set(-4, 7, 5);
  scene.add(keyLight);
  const rimLight = new THREE.DirectionalLight(0x9b8cff, 1.35);
  rimLight.position.set(5, 2, -4);
  scene.add(rimLight);
  const nucleusLight = new THREE.PointLight(0xffb15e, 1.8, 7, 2);
  nucleusLight.position.set(-2.2, .4, 1.6);
  root.add(nucleusLight);
  const graphLight = new THREE.PointLight(0x8f7cff, 1.2, 7, 2);
  graphLight.position.set(2.4, 1.4, .5);
  root.add(graphLight);

  const grid = new THREE.GridHelper(15, 30, 0x16445d, 0x0d293b);
  grid.position.y = -2.32;
  grid.material.transparent = true;
  grid.material.opacity = .18;
  root.add(grid);
  const floorRing = new THREE.Mesh(new THREE.TorusGeometry(4.5, .018, 8, 128), new THREE.MeshBasicMaterial({ color: 0x345478, transparent: true, opacity: .34 }));
  floorRing.rotation.x = Math.PI / 2;
  floorRing.position.y = -2.28;
  root.add(floorRing);

  const darkMetal = new THREE.MeshStandardMaterial({ color: 0x14283a, metalness: .7, roughness: .36 });
  const steel = new THREE.MeshStandardMaterial({ color: 0x718495, metalness: .82, roughness: .28 });
  const protonMaterial = new THREE.MeshStandardMaterial({ color: 0xffa66b, emissive: 0x9f351b, emissiveIntensity: .68, metalness: .14, roughness: .24 });
  const neutronMaterial = new THREE.MeshStandardMaterial({ color: 0x69d7ff, emissive: 0x116487, emissiveIntensity: .58, metalness: .16, roughness: .26 });

  function makeText(text, color, scale = 1){
    const canvas = document.createElement('canvas');
    canvas.width = 256;
    canvas.height = 64;
    const context = canvas.getContext('2d');
    context.clearRect(0, 0, 256, 64);
    context.font = '600 30px "Segoe UI", "Noto Sans CJK SC", sans-serif';
    context.fillStyle = color;
    context.textAlign = 'center';
    context.textBaseline = 'middle';
    context.fillText(text, 128, 32);
    const texture = new THREE.CanvasTexture(canvas);
    texture.minFilter = THREE.LinearFilter;
    const sprite = new THREE.Sprite(new THREE.SpriteMaterial({ map: texture, transparent: true, opacity: .86, depthWrite: false }));
    sprite.scale.set(scale, scale * .25, 1);
    return sprite;
  }

  const nucleus = new THREE.Group();
  nucleus.userData.partKey = 'nucleus';
  nucleus.position.set(-2.12, .12, .25);
  root.add(nucleus);
  const nucleusBase = new THREE.Mesh(new THREE.CylinderGeometry(.88, 1.04, .16, 40), darkMetal);
  nucleusBase.position.y = -1.67;
  nucleus.add(nucleusBase);
  const nucleusStem = new THREE.Mesh(new THREE.CylinderGeometry(.13, .2, .38, 24), steel);
  nucleusStem.position.y = -1.43;
  nucleus.add(nucleusStem);
  const nucleusShellMaterial = new THREE.MeshBasicMaterial({ color: 0x9f8cff, transparent: true, opacity: .055, side: THREE.DoubleSide, depthWrite: false });
  const nucleusShell = new THREE.Mesh(new THREE.SphereGeometry(1.5, 36, 24), nucleusShellMaterial);
  nucleusShell.userData.ignorePick = true;
  nucleus.add(nucleusShell);
  const nucleusWire = new THREE.Mesh(new THREE.SphereGeometry(1.505, 24, 16), new THREE.MeshBasicMaterial({ color: 0x8f7cff, transparent: true, opacity: .075, wireframe: true, depthWrite: false }));
  nucleusWire.userData.ignorePick = true;
  nucleus.add(nucleusWire);
  const nucleusRings = [];
  for (let i = 0; i < 3; i++){
    const ring = new THREE.Mesh(new THREE.TorusGeometry(1.55 + i * .045, .012, 8, 96), new THREE.MeshBasicMaterial({ color: i === 1 ? 0x67ddff : 0xb79aff, transparent: true, opacity: .26, blending: THREE.AdditiveBlending, depthWrite: false }));
    ring.rotation.set(.5 + i * .72, i * .68, i * .34);
    ring.userData.ignorePick = true;
    nucleus.add(ring);
    nucleusRings.push(ring);
  }

  const maxNucleons = 238;
  const nucleonGeometry = new THREE.SphereGeometry(reducedMotion ? .125 : .13, reducedMotion ? 10 : 14, reducedMotion ? 7 : 10);
  const nucleonData = [];
  for (let i = 0; i < maxNucleons; i++){
    const radius = Math.cbrt((i + .5) / maxNucleons) * 1.16;
    const theta = i * 2.399963 + srRnd(i, 921) * .2;
    const phi = Math.acos(1 - 2 * (i + .5) / maxNucleons);
    nucleonData.push({
      position: new THREE.Vector3(radius * Math.sin(phi) * Math.cos(theta), radius * Math.cos(phi), radius * Math.sin(phi) * Math.sin(theta)),
      kind: srRnd(i, 922),
      phase: srRnd(i, 923),
      scale: .88 + srRnd(i, 924) * .2
    });
  }
  const protons = new THREE.InstancedMesh(nucleonGeometry, protonMaterial, maxNucleons);
  const neutrons = new THREE.InstancedMesh(nucleonGeometry, neutronMaterial, maxNucleons);
  for (const mesh of [protons, neutrons]){
    mesh.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
    mesh.frustumCulled = false;
    nucleus.add(mesh);
  }
  const nucleusHit = new THREE.Mesh(new THREE.SphereGeometry(1.58, 20, 14), new THREE.MeshBasicMaterial({ transparent: true, opacity: 0, depthWrite: false, colorWrite: false }));
  nucleusHit.userData.ignorePick = true;
  nucleus.add(nucleusHit);
  const protonLabel = makeText('p⁺', '#ffd0a6', .62);
  protonLabel.position.set(-.42, 1.34, .82);
  protonLabel.userData.ignorePick = true;
  nucleus.add(protonLabel);
  const neutronLabel = makeText('n⁰', '#a7e9ff', .62);
  neutronLabel.position.set(.42, 1.34, .82);
  neutronLabel.userData.ignorePick = true;
  nucleus.add(neutronLabel);
  const dummy = new THREE.Object3D();

  const bondPairs = [];
  for (let i = 0; i < maxNucleons; i++){
    for (let j = i + 1; j < maxNucleons; j++){
      bondPairs.push({ a: i, b: j, distance: nucleonData[i].position.distanceToSquared(nucleonData[j].position), phase: srRnd(i * maxNucleons + j, 925) });
    }
  }
  bondPairs.sort((a, b) => a.distance - b.distance);
  bondPairs.length = reducedMotion ? 90 : 180;
  const bondPositions = new Float32Array(bondPairs.length * 6);
  const bondGeometry = new THREE.BufferGeometry();
  bondGeometry.setAttribute('position', new THREE.BufferAttribute(bondPositions, 3).setUsage(THREE.DynamicDrawUsage));
  const bondMaterial = new THREE.LineBasicMaterial({ color: 0xc4b5fd, transparent: true, opacity: .18, blending: THREE.AdditiveBlending, depthWrite: false });
  const bonds = new THREE.LineSegments(bondGeometry, bondMaterial);
  bonds.frustumCulled = false;
  bonds.userData.ignorePick = true;
  nucleus.add(bonds);

  const nucleusGlow = srSubjectGlowSprite(THREE, 0xb79aff, 3.4, .12);
  nucleusGlow.position.z = -.2;
  nucleusGlow.userData.ignorePick = true;
  nucleus.add(nucleusGlow);
  const fieldCount = reducedMotion ? 20 : 42;
  const fieldPositions = new Float32Array(fieldCount * 3);
  const fieldData = [];
  for (let i = 0; i < fieldCount; i++){
    fieldData.push({ radius: 1.7 + srRnd(i, 931) * .8, theta: srRnd(i, 932) * Math.PI * 2, phi: Math.acos(2 * srRnd(i, 933) - 1), phase: srRnd(i, 934), speed: .35 + srRnd(i, 935) * .5 });
  }
  const fieldGeometry = new THREE.BufferGeometry();
  fieldGeometry.setAttribute('position', new THREE.BufferAttribute(fieldPositions, 3).setUsage(THREE.DynamicDrawUsage));
  const fieldMaterial = new THREE.PointsMaterial({ color: 0xb79aff, size: .075, map: nucleusGlow.material.map, transparent: true, opacity: .5, alphaTest: .004, blending: THREE.AdditiveBlending, depthWrite: false });
  const fieldPoints = new THREE.Points(fieldGeometry, fieldMaterial);
  fieldPoints.frustumCulled = false;
  fieldPoints.userData.ignorePick = true;
  nucleus.add(fieldPoints);
  const fieldPoint = new THREE.Vector3();

  const energy = new THREE.Group();
  energy.userData.partKey = 'energy';
  energy.position.set(2.45, .38, -1.28);
  energy.rotation.y = -.1;
  root.add(energy);
  const panelMaterial = new THREE.MeshBasicMaterial({ color: 0x071a2a, transparent: true, opacity: .74, side: THREE.DoubleSide, depthWrite: false });
  const panel = new THREE.Mesh(new THREE.PlaneGeometry(4.35, 2.86), panelMaterial);
  energy.add(panel);
  const border = new THREE.LineSegments(new THREE.EdgesGeometry(new THREE.PlaneGeometry(4.35, 2.86)), new THREE.LineBasicMaterial({ color: 0x9f8cff, transparent: true, opacity: .38 }));
  energy.add(border);
  const graphGridPositions = [];
  for (let i = 0; i <= 5; i++){
    const x = -1.84 + i / 5 * 3.68, y = -1.08 + i / 5 * 2.16;
    graphGridPositions.push(x, -1.08, .025, x, 1.08, .025, -1.84, y, .025, 1.84, y, .025);
  }
  const graphGridGeometry = new THREE.BufferGeometry();
  graphGridGeometry.setAttribute('position', new THREE.Float32BufferAttribute(graphGridPositions, 3));
  energy.add(new THREE.LineSegments(graphGridGeometry, new THREE.LineBasicMaterial({ color: 0x355671, transparent: true, opacity: .32 })));

  function stableRatio(mass){
    return clamp(1 + .008 * Math.pow(mass, 2 / 3), 1, 1.55);
  }
  let peakMass = 56, peakEnergy = -Infinity;
  for (let mass = 12; mass <= 238; mass++){
    const value = bindingModel(mass, stableRatio(mass)).perNucleon;
    if (value > peakEnergy){ peakEnergy = value; peakMass = mass; }
  }
  const curveCount = 121;
  const curvePositions = new Float32Array(curveCount * 3);
  for (let i = 0; i < curveCount; i++){
    const mass = 12 + i / (curveCount - 1) * 226;
    const value = bindingModel(mass, stableRatio(mass)).perNucleon;
    curvePositions.set([-1.84 + i / (curveCount - 1) * 3.68, -1.08 + clamp((value - 5) / 4.5, 0, 1) * 2.16, .06], i * 3);
  }
  const curveGeometry = new THREE.BufferGeometry();
  curveGeometry.setAttribute('position', new THREE.BufferAttribute(curvePositions, 3));
  const curve = new THREE.Line(curveGeometry, new THREE.LineBasicMaterial({ color: 0xb79aff, transparent: true, opacity: .95, blending: THREE.AdditiveBlending, depthWrite: false }));
  curve.frustumCulled = false;
  energy.add(curve);
  const peakX = -1.84 + (peakMass - 12) / 226 * 3.68;
  const peakY = -1.08 + clamp((peakEnergy - 5) / 4.5, 0, 1) * 2.16;
  const peakMarker = new THREE.Mesh(new THREE.SphereGeometry(.075, 16, 10), new THREE.MeshBasicMaterial({ color: 0xffe0a3 }));
  peakMarker.position.set(peakX, peakY, .085);
  energy.add(peakMarker);
  const peakRing = new THREE.Mesh(new THREE.TorusGeometry(.14, .012, 8, 48), new THREE.MeshBasicMaterial({ color: 0xffc766, transparent: true, opacity: .7, blending: THREE.AdditiveBlending, depthWrite: false }));
  peakRing.position.set(peakX, peakY, .08);
  energy.add(peakRing);
  const peakLabel = makeText('Fe', '#ffe0a3', .62);
  peakLabel.position.set(peakX + .04, peakY + .28, .09);
  energy.add(peakLabel);
  const axisEnergy = makeText('BE/A', '#b8e6ef', .72);
  axisEnergy.position.set(-1.55, 1.28, .08);
  energy.add(axisEnergy);
  const axisMass = makeText('A', '#94a3b8', .66);
  axisMass.position.set(1.62, -1.3, .08);
  energy.add(axisMass);
  const currentMarker = new THREE.Mesh(new THREE.SphereGeometry(.085, 18, 12), new THREE.MeshBasicMaterial({ color: 0xf5d0fe }));
  currentMarker.position.z = .1;
  energy.add(currentMarker);
  const projectionPositions = new Float32Array(12);
  const projectionGeometry = new THREE.BufferGeometry();
  projectionGeometry.setAttribute('position', new THREE.BufferAttribute(projectionPositions, 3).setUsage(THREE.DynamicDrawUsage));
  const projections = new THREE.LineSegments(projectionGeometry, new THREE.LineBasicMaterial({ color: 0xf5d0fe, transparent: true, opacity: .46 }));
  projections.frustumCulled = false;
  energy.add(projections);
  const currentGlow = srSubjectGlowSprite(THREE, 0xf5d0fe, 1.1, .22);
  currentGlow.position.z = .04;
  energy.add(currentGlow);

  const defect = new THREE.Group();
  defect.userData.partKey = 'defect';
  defect.position.set(-1.75, -1.36, 1.02);
  defect.scale.setScalar(.78);
  root.add(defect);
  const scaleBase = new THREE.Mesh(new THREE.CylinderGeometry(.48, .62, .14, 32), darkMetal);
  scaleBase.position.y = -.86;
  defect.add(scaleBase);
  const scaleStem = new THREE.Mesh(new THREE.CylinderGeometry(.055, .075, .82, 20), steel);
  scaleStem.position.y = -.38;
  defect.add(scaleStem);
  const scaleBeam = new THREE.Mesh(new THREE.BoxGeometry(2.35, .055, .07), steel);
  scaleBeam.position.y = .08;
  defect.add(scaleBeam);
  const scaleHub = new THREE.Mesh(new THREE.SphereGeometry(.085, 16, 10), new THREE.MeshBasicMaterial({ color: 0xb79aff }));
  scaleHub.position.y = .08;
  defect.add(scaleHub);
  const panMaterial = new THREE.MeshStandardMaterial({ color: 0x263b50, metalness: .76, roughness: .3, side: THREE.DoubleSide });
  const pans = [];
  for (const x of [-1.02, 1.02]){
    const chainPositions = [x, .06, 0, x * .78, -.24, 0, x, .06, 0, x * .78, -.24, .16];
    const chainGeometry = new THREE.BufferGeometry();
    chainGeometry.setAttribute('position', new THREE.Float32BufferAttribute(chainPositions, 3));
    defect.add(new THREE.LineSegments(chainGeometry, new THREE.LineBasicMaterial({ color: 0x91a4b7, transparent: true, opacity: .58 })));
    const pan = new THREE.Mesh(new THREE.CylinderGeometry(.34, .25, .1, 32), panMaterial);
    pan.position.set(x * .78, -.29, .08);
    defect.add(pan);
    pans.push(pan);
  }
  const looseGeometry = new THREE.SphereGeometry(.075, 12, 8);
  for (let i = 0; i < 5; i++){
    const particle = new THREE.Mesh(looseGeometry, i % 2 ? protonMaterial : neutronMaterial);
    particle.position.set(-.79 + Math.cos(i * 2.4) * .13, -.18 + (i % 2) * .06, .1 + Math.sin(i * 2.4) * .1);
    defect.add(particle);
  }
  const boundCore = new THREE.Mesh(new THREE.SphereGeometry(.19, 18, 12), new THREE.MeshStandardMaterial({ color: 0xb79aff, emissive: 0x5736a6, emissiveIntensity: .9, metalness: .2, roughness: .22 }));
  boundCore.position.set(.79, -.14, .1);
  defect.add(boundCore);
  const defectRing = new THREE.Mesh(new THREE.TorusGeometry(.33, .018, 8, 64), new THREE.MeshBasicMaterial({ color: 0xf5d0fe, transparent: true, opacity: .52, blending: THREE.AdditiveBlending, depthWrite: false }));
  defectRing.rotation.x = Math.PI / 2;
  defectRing.position.copy(boundCore.position);
  defect.add(defectRing);
  const defectLabel = makeText('Δm', '#f5d0fe', .58);
  defectLabel.position.set(.78, .42, .08);
  defect.add(defectLabel);
  const gapBarMaterial = new THREE.MeshBasicMaterial({ color: 0xf5d0fe, transparent: true, opacity: .72, blending: THREE.AdditiveBlending, depthWrite: false });
  const gapBar = new THREE.Mesh(new THREE.BoxGeometry(1, .045, .045), gapBarMaterial);
  gapBar.position.set(-.9, -.49, .08);
  defect.add(gapBar);
  const gapTrack = new THREE.Mesh(new THREE.BoxGeometry(1.8, .025, .035), new THREE.MeshBasicMaterial({ color: 0x35516b, transparent: true, opacity: .55 }));
  gapTrack.position.set(0, -.49, .06);
  defect.add(gapTrack);
  const defectHit = new THREE.Mesh(new THREE.BoxGeometry(2.7, 1.55, 1.1), new THREE.MeshBasicMaterial({ transparent: true, opacity: 0, depthWrite: false, colorWrite: false }));
  defectHit.position.y = -.05;
  defectHit.userData.ignorePick = true;
  defect.add(defectHit);

  const transferGlow = srSubjectGlowSprite(THREE, 0xf5d0fe, .55, .7);
  transferGlow.position.set(-.8, -.1, .25);
  transferGlow.userData.ignorePick = true;
  defect.add(transferGlow);
  const transferPoint = new THREE.Vector3();

  function update(time, state, delta, controls){
    const t = Math.max(0, time) * .001;
    const values = state.displayParams || state.params || [];
    const mass = clamp(srNum(values[0], 56), 12, 238);
    const ratio = clamp(srNum(values[1], 1.14), .9, 1.6);
    const model = bindingModel(mass, ratio);
    const count = clamp(Math.round(model.A), 1, maxNucleons);
    const protonFraction = model.Z / model.A;
    const progress = srClamp(srNum(state.progress, 0), 0, 1);
    const motionScale = state.reduced ? .45 : 1;
    const pulse = .5 + .5 * Math.sin(t * 2.3 * motionScale);
    const bindingLevel = clamp(model.perNucleon / 9, 0, 1);
    const defectLevel = clamp(model.defect / 1.8, 0, 1);

    let protonCount = 0, neutronCount = 0;
    for (let i = 0; i < count; i++){
      const data = nucleonData[i];
      const isProton = data.kind < protonFraction;
      const mesh = isProton ? protons : neutrons;
      const slot = isProton ? protonCount++ : neutronCount++;
      dummy.position.copy(data.position);
      dummy.position.x += Math.sin(t * .75 * motionScale + data.phase * 6.28) * .012;
      dummy.position.y += Math.cos(t * .68 * motionScale + data.phase * 6.28) * .012;
      dummy.rotation.set(data.phase * 2, data.phase * 4, data.phase);
      dummy.scale.setScalar(data.scale);
      dummy.updateMatrix();
      mesh.setMatrixAt(slot, dummy.matrix);
    }
    protons.count = protonCount;
    neutrons.count = neutronCount;
    protons.instanceMatrix.needsUpdate = true;
    neutrons.instanceMatrix.needsUpdate = true;

    for (let i = 0; i < bondPairs.length; i++){
      const pair = bondPairs[i];
      const index = i * 6;
      if (Math.max(pair.a, pair.b) < count){
        const a = nucleonData[pair.a].position, b = nucleonData[pair.b].position;
        bondPositions.set([a.x, a.y, a.z, b.x, b.y, b.z], index);
      } else bondPositions.set([0, -100, 0, 0, -100, 0], index);
    }
    bondGeometry.attributes.position.needsUpdate = true;
    bondMaterial.opacity = (state.cutaway ? .07 : .15) + bindingLevel * .12 + pulse * .025;
    protonMaterial.emissiveIntensity = .5 + bindingLevel * .35 + pulse * .1;
    neutronMaterial.emissiveIntensity = .42 + bindingLevel * .28 + pulse * .08;
    nucleusShellMaterial.opacity = state.cutaway ? .018 : .042 + bindingLevel * .028;
    nucleusWire.material.opacity = state.cutaway ? .035 : .065 + bindingLevel * .035;
    nucleusGlow.material.opacity = .06 + bindingLevel * .13 + pulse * .025;
    nucleusGlow.scale.set(3.05 + bindingLevel * .65 + pulse * .12, 3.05 + bindingLevel * .65 + pulse * .12, 1);
    nucleusLight.intensity = .9 + bindingLevel * 1.35;
    nucleusRings.forEach((ring, index) => {
      ring.visible = !reducedMotion || index === 0;
      ring.rotation.x = .5 + index * .72 + t * (.035 + index * .008) * motionScale;
      ring.rotation.y = index * .68 + t * (.025 + index * .006) * motionScale;
      ring.material.opacity = .14 + bindingLevel * .16;
    });
    const clusterScale = .88 + .2 * Math.cbrt(count / maxNucleons) + pulse * .006;
    nucleus.scale.setScalar(clusterScale);
    nucleus.rotation.y = t * .035 * motionScale;

    for (let i = 0; i < fieldCount; i++){
      const data = fieldData[i];
      const angle = data.theta + t * data.speed * motionScale;
      fieldPoint.set(data.radius * Math.sin(data.phi) * Math.cos(angle), data.radius * Math.cos(data.phi), data.radius * Math.sin(data.phi) * Math.sin(angle));
      fieldPositions.set([fieldPoint.x, fieldPoint.y, fieldPoint.z], i * 3);
    }
    fieldGeometry.attributes.position.needsUpdate = true;
    fieldMaterial.opacity = state.cutaway ? .2 : .38 + bindingLevel * .22;

    const currentX = -1.84 + (mass - 12) / 226 * 3.68;
    const currentY = -1.08 + clamp((model.perNucleon - 5) / 4.5, 0, 1) * 2.16;
    currentMarker.position.set(currentX, currentY, .1);
    currentMarker.scale.setScalar(1 + pulse * .16);
    currentGlow.position.set(currentX, currentY, .04);
    currentGlow.material.opacity = .16 + pulse * .1;
    projectionPositions.set([currentX, -1.08, .04, currentX, currentY, .04, -1.84, currentY, .04, currentX, currentY, .04]);
    projectionGeometry.attributes.position.needsUpdate = true;
    peakRing.scale.setScalar(1 + pulse * .14);
    peakRing.material.opacity = .48 + pulse * .28;
    panelMaterial.opacity = state.cutaway ? .5 : .74;
    workColor.copy(violet).lerp(amber, bindingLevel);
    curve.material.color.copy(workColor);

    gapBar.scale.x = Math.max(.025, defectLevel);
    gapBar.position.x = -.9 + .9 * gapBar.scale.x;
    gapBarMaterial.opacity = .5 + defectLevel * .35;
    defectRing.scale.setScalar(1 + pulse * .16);
    defectRing.material.opacity = .34 + defectLevel * .36;
    boundCore.material.emissiveIntensity = .55 + defectLevel * .85 + pulse * .12;
    const transferPhase = srFract(t * (.055 + progress * .11) * motionScale);
    transferPoint.set(-.8 + transferPhase * 1.6, -.08 + Math.sin(transferPhase * Math.PI) * .55, .24 + Math.sin(transferPhase * Math.PI * 2) * .08);
    transferGlow.position.copy(transferPoint);
    transferGlow.material.opacity = progress > .03 ? .38 + defectLevel * .34 : .08;

    root.updateMatrixWorld(true);
    highlighter.update();
    const aspect = camera.aspect || 1;
    const responsiveFit = aspect < .82 ? 1.58 : aspect < 1.15 ? 1.3 : 1;
    const focusFit = state.componentFocus ? .64 : 1;
    srSubjectCamera(THREE, camera, controls, 12.8 * controls.zoom * responsiveFit * focusFit);
  }

  const labels = () => [
    { key: 'nucleus', point: new THREE.Vector3(-2.72, 1.66, .72), label: ['Hạt nhân', 'Nucleus', '原子核', '原子核', '원자핵', 'Noyau'] },
    { key: 'defect', point: new THREE.Vector3(-2.86, -.34, 1.12), label: ['Độ hụt khối', 'Mass defect', '质量亏损', '質量欠損', '질량 결손', 'Défaut de masse'] },
    { key: 'energy', point: new THREE.Vector3(2.96, 1.98, -.72), label: ['Năng lượng liên kết', 'Binding energy', '结合能', '結合エネルギー', '결합 에너지', 'Énergie de liaison'] }
  ];

  function pick(clientX, clientY){
    const rect = renderer.domElement.getBoundingClientRect();
    if (rect.width < 2 || rect.height < 2) return '';
    const localX = clientX - rect.left, localY = clientY - rect.top;
    let nearestAnchor = '', anchorDistance = 28;
    labels().forEach(label => {
      const projected = label.point.clone().project(camera);
      if (!Number.isFinite(projected.x) || !Number.isFinite(projected.y) || projected.z < -1 || projected.z > 1) return;
      const distance = Math.hypot((projected.x * .5 + .5) * rect.width - localX, (-projected.y * .5 + .5) * rect.height - localY);
      if (distance < anchorDistance){ anchorDistance = distance; nearestAnchor = label.key; }
    });
    if (nearestAnchor) return nearestAnchor;
    const pointer = new THREE.Vector2(localX / rect.width * 2 - 1, -localY / rect.height * 2 + 1);
    const raycaster = new THREE.Raycaster();
    raycaster.params.Points.threshold = .14;
    raycaster.params.Line.threshold = .075;
    raycaster.setFromCamera(pointer, camera);
    const hits = raycaster.intersectObjects(root.children, true);
    let nucleusFallback = false, defectFallback = false;
    for (const hit of hits){
      let object = hit.object;
      if (object === nucleusHit) nucleusFallback = true;
      else if (object === defectHit) defectFallback = true;
      while (object && object !== root){
        if (object.userData.ignorePick){ object = null; break; }
        if (object.userData.partKey) return object.userData.partKey;
        object = object.parent;
      }
    }
    return nucleusFallback ? 'nucleus' : defectFallback ? 'defect' : '';
  }

  return {
    scene, camera, renderer, update, labels, pick,
    setHighlight: key => highlighter.set(key),
    dispose: () => srDisposeSubjectScene(scene)
  };
}

function srBuildHalfLifeScene(THREE, lesson, sim){
  const scene = new THREE.Scene();
  scene.background = new THREE.Color(0x020710);
  scene.fog = new THREE.FogExp2(0x020710, .017);
  const camera = new THREE.PerspectiveCamera(44, 1, .1, 70);
  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: false, powerPreference: 'high-performance' });
  renderer.setPixelRatio(Math.min(2, window.devicePixelRatio || 1));
  renderer.outputEncoding = THREE.sRGBEncoding;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.2;
  const root = new THREE.Group();
  scene.add(root, camera);
  const highlighter = srSubjectHighlighter(THREE, scene, root);
  const reducedMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches || false;
  const amber = new THREE.Color(0xffc766);
  const teal = new THREE.Color(0x5eead4);
  const cyan = new THREE.Color(0x67ddff);
  const workColor = new THREE.Color();

  scene.add(new THREE.HemisphereLight(0xd8ecff, 0x07111f, 1.1));
  const keyLight = new THREE.DirectionalLight(0xe9f5ff, 2.1);
  keyLight.position.set(-4, 7, 5);
  scene.add(keyLight);
  const rimLight = new THREE.DirectionalLight(0x67ddff, 1.25);
  rimLight.position.set(5, 2, -4);
  scene.add(rimLight);
  const sampleLight = new THREE.PointLight(0xffc766, 1.8, 7, 2);
  sampleLight.position.set(-2.2, .2, 1);
  root.add(sampleLight);
  const daughterLight = new THREE.PointLight(0x5eead4, 1.35, 6, 2);
  daughterLight.position.set(1.65, -.55, 1.15);
  root.add(daughterLight);

  const grid = new THREE.GridHelper(15, 30, 0x16445d, 0x0d293b);
  grid.position.y = -2.32;
  grid.material.transparent = true;
  grid.material.opacity = .18;
  root.add(grid);
  const floorRing = new THREE.Mesh(new THREE.TorusGeometry(4.35, .018, 8, 128), new THREE.MeshBasicMaterial({ color: 0x1d5972, transparent: true, opacity: .32 }));
  floorRing.rotation.x = Math.PI / 2;
  floorRing.position.y = -2.28;
  root.add(floorRing);

  const darkMetal = new THREE.MeshStandardMaterial({ color: 0x14283a, metalness: .68, roughness: .38 });
  const steel = new THREE.MeshStandardMaterial({ color: 0x718495, metalness: .82, roughness: .28 });
  const parentMaterial = new THREE.MeshStandardMaterial({ color: 0xffc766, emissive: 0x9a5712, emissiveIntensity: .62, metalness: .18, roughness: .26 });
  const daughterMaterial = new THREE.MeshStandardMaterial({ color: 0x5eead4, emissive: 0x147d72, emissiveIntensity: .58, metalness: .16, roughness: .28 });
  const nucleusGeometry = new THREE.SphereGeometry(.115, 14, 10);
  const count = reducedMotion ? 72 : 112;
  const nucleusData = [];
  for (let i = 0; i < count; i++){
    const rank = srRnd(i, 811);
    const radius = .22 + Math.cbrt(srRnd(i, 812)) * 1.02;
    const theta = srRnd(i, 813) * Math.PI * 2;
    const phi = Math.acos(2 * srRnd(i, 814) - 1);
    nucleusData.push({
      rank,
      position: new THREE.Vector3(radius * Math.sin(phi) * Math.cos(theta), radius * Math.cos(phi), radius * Math.sin(phi) * Math.sin(theta)),
      phase: srRnd(i, 815),
      scale: .78 + srRnd(i, 816) * .38
    });
  }
  nucleusData.sort((a, b) => a.rank - b.rank);

  function buildPopulation(key, position, material, color){
    const group = new THREE.Group();
    group.userData.partKey = key;
    group.position.copy(position);
    root.add(group);
    const shellMaterial = new THREE.MeshBasicMaterial({ color, transparent: true, opacity: .045, side: THREE.DoubleSide, depthWrite: false });
    const shell = new THREE.Mesh(new THREE.SphereGeometry(1.48, 36, 24), shellMaterial);
    shell.userData.ignorePick = true;
    group.add(shell);
    const rings = [];
    for (let i = 0; i < 3; i++){
      const ring = new THREE.Mesh(new THREE.TorusGeometry(1.5 + i * .055, .014, 8, 96), new THREE.MeshBasicMaterial({ color, transparent: true, opacity: .24, blending: THREE.AdditiveBlending, depthWrite: false }));
      ring.rotation.set(Math.PI * (.24 + i * .19), i * .7, i * .35);
      ring.userData.ignorePick = true;
      group.add(ring);
      rings.push(ring);
    }
    const mesh = new THREE.InstancedMesh(nucleusGeometry, material, count);
    mesh.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
    mesh.frustumCulled = false;
    group.add(mesh);
    const base = new THREE.Mesh(new THREE.CylinderGeometry(.72, .86, .16, 40), darkMetal);
    base.position.y = -1.68;
    group.add(base);
    const stem = new THREE.Mesh(new THREE.CylinderGeometry(.12, .16, .38, 24), steel);
    stem.position.y = -1.43;
    group.add(stem);
    const hit = new THREE.Mesh(new THREE.SphereGeometry(1.58, 20, 14), new THREE.MeshBasicMaterial({ transparent: true, opacity: 0, depthWrite: false, colorWrite: false }));
    hit.userData.ignorePick = true;
    group.add(hit);
    return { group, shellMaterial, rings, mesh, hit };
  }

  const parent = buildPopulation('parent', new THREE.Vector3(-2.25, -.02, .15), parentMaterial, 0xffc766);
  const daughter = buildPopulation('daughter', new THREE.Vector3(1.55, -.72, .85), daughterMaterial, 0x5eead4);
  const dummy = new THREE.Object3D();

  const decay = new THREE.Group();
  decay.userData.partKey = 'decay';
  root.add(decay);
  const detectorBody = new THREE.Mesh(new THREE.CylinderGeometry(.34, .34, .82, 36), steel);
  detectorBody.rotation.z = Math.PI / 2;
  detectorBody.position.set(-.28, 1.28, -.05);
  decay.add(detectorBody);
  const detectorCap = new THREE.Mesh(new THREE.CylinderGeometry(.4, .4, .12, 36), darkMetal);
  detectorCap.rotation.z = Math.PI / 2;
  detectorCap.position.set(.17, 1.28, -.05);
  decay.add(detectorCap);
  const sensorMaterial = new THREE.MeshStandardMaterial({ color: 0x5eead4, emissive: 0x1ea879, emissiveIntensity: 1.2, metalness: .12, roughness: .22 });
  const sensor = new THREE.Mesh(new THREE.CircleGeometry(.29, 36), sensorMaterial);
  sensor.rotation.y = -Math.PI / 2;
  sensor.position.set(-.71, 1.28, -.05);
  decay.add(sensor);
  const detectorPanel = new THREE.Mesh(new THREE.BoxGeometry(.76, .5, .08), darkMetal);
  detectorPanel.position.set(-.02, 1.28, .34);
  decay.add(detectorPanel);
  const barMaterial = new THREE.MeshStandardMaterial({ color: 0x5eead4, emissive: 0x28d891, emissiveIntensity: 1.25, metalness: .2, roughness: .26 });
  const bars = [];
  for (let i = 0; i < 6; i++){
    const bar = new THREE.Mesh(new THREE.BoxGeometry(.07, .32, .035), barMaterial);
    bar.position.set(-.29 + i * .115, 1.15, .395);
    decay.add(bar);
    bars.push(bar);
  }
  const pulseRings = [];
  for (let i = 0; i < 3; i++){
    const ring = new THREE.Mesh(new THREE.TorusGeometry(.42 + i * .09, .013, 8, 72), new THREE.MeshBasicMaterial({ color: 0x5eead4, transparent: true, opacity: .3, blending: THREE.AdditiveBlending, depthWrite: false }));
    ring.rotation.y = Math.PI / 2;
    ring.position.set(-.75 - i * .035, 1.28, -.05);
    ring.userData.ignorePick = true;
    decay.add(ring);
    pulseRings.push(ring);
  }
  const decayGlow = srSubjectGlowSprite(THREE, 0xffc766, 2.6, .12);
  decayGlow.position.set(-1.25, .15, .4);
  decayGlow.userData.ignorePick = true;
  decay.add(decayGlow);
  const decayHit = new THREE.Mesh(new THREE.BoxGeometry(2.8, 2.7, 2.2), new THREE.MeshBasicMaterial({ transparent: true, opacity: 0, depthWrite: false, colorWrite: false }));
  decayHit.position.set(-.35, .65, .1);
  decayHit.userData.ignorePick = true;
  decay.add(decayHit);

  const glowTexture = decayGlow.material.map;
  const eventCount = reducedMotion ? 30 : 58;
  const eventPositions = new Float32Array(eventCount * 3);
  const eventData = [];
  for (let i = 0; i < eventCount; i++){
    const data = nucleusData[Math.floor(srRnd(i, 821) * count)];
    eventData.push({ start: data.position.clone().add(parent.group.position), end: data.position.clone().multiplyScalar(.82).add(daughter.group.position), phase: srRnd(i, 822), speed: .72 + srRnd(i, 823) * .6, arc: .25 + srRnd(i, 824) * .7 });
  }
  const eventGeometry = new THREE.BufferGeometry();
  eventGeometry.setAttribute('position', new THREE.BufferAttribute(eventPositions, 3).setUsage(THREE.DynamicDrawUsage));
  const eventMaterial = new THREE.PointsMaterial({ color: 0x9ff8e7, size: .12, map: glowTexture, transparent: true, opacity: .7, alphaTest: .004, blending: THREE.AdditiveBlending, depthWrite: false });
  const eventPoints = new THREE.Points(eventGeometry, eventMaterial);
  eventPoints.frustumCulled = false;
  eventPoints.userData.ignorePick = true;
  decay.add(eventPoints);
  const eventPoint = new THREE.Vector3();

  const arcSegments = 10;
  const arcCount = reducedMotion ? 0 : 7;
  const arcPositions = new Float32Array(arcCount * arcSegments * 6);
  const arcColors = new Float32Array(arcCount * arcSegments * 6);
  for (let i = 0; i < arcCount; i++){
    const data = eventData[i];
    for (let j = 0; j < arcSegments; j++){
      const u = j / arcSegments, v = (j + 1) / arcSegments;
      const index = (i * arcSegments + j) * 6;
      eventPoint.lerpVectors(data.start, data.end, u);
      eventPoint.y += Math.sin(u * Math.PI) * data.arc;
      arcPositions.set([eventPoint.x, eventPoint.y, eventPoint.z], index);
      eventPoint.lerpVectors(data.start, data.end, v);
      eventPoint.y += Math.sin(v * Math.PI) * data.arc;
      arcPositions.set([eventPoint.x, eventPoint.y, eventPoint.z], index + 3);
      arcColors.set([amber.r, amber.g, amber.b, teal.r, teal.g, teal.b], index);
    }
  }
  const arcGeometry = new THREE.BufferGeometry();
  arcGeometry.setAttribute('position', new THREE.BufferAttribute(arcPositions, 3));
  arcGeometry.setAttribute('color', new THREE.BufferAttribute(arcColors, 3));
  const arcMaterial = new THREE.LineBasicMaterial({ vertexColors: true, transparent: true, opacity: .12, blending: THREE.AdditiveBlending, depthWrite: false });
  const arcs = new THREE.LineSegments(arcGeometry, arcMaterial);
  arcs.userData.ignorePick = true;
  decay.add(arcs);

  const graph = new THREE.Group();
  graph.position.set(2.85, .63, -1.5);
  graph.rotation.y = -.12;
  root.add(graph);
  const panelMaterial = new THREE.MeshBasicMaterial({ color: 0x071a2a, transparent: true, opacity: .74, side: THREE.DoubleSide, depthWrite: false });
  const panel = new THREE.Mesh(new THREE.PlaneGeometry(4.15, 2.65), panelMaterial);
  panel.userData.ignorePick = true;
  graph.add(panel);
  const border = new THREE.LineSegments(new THREE.EdgesGeometry(new THREE.PlaneGeometry(4.15, 2.65)), new THREE.LineBasicMaterial({ color: 0x67ddff, transparent: true, opacity: .34 }));
  graph.add(border);
  const gridPositions = [];
  for (let i = 0; i <= 4; i++){
    const x = -1.82 + i / 4 * 3.64, y = -1.08 + i / 4 * 2.16;
    gridPositions.push(x, -1.08, .025, x, 1.08, .025, -1.82, y, .025, 1.82, y, .025);
  }
  const graphGridGeometry = new THREE.BufferGeometry();
  graphGridGeometry.setAttribute('position', new THREE.Float32BufferAttribute(gridPositions, 3));
  const graphGrid = new THREE.LineSegments(graphGridGeometry, new THREE.LineBasicMaterial({ color: 0x2c6177, transparent: true, opacity: .28 }));
  graph.add(graphGrid);
  const curveCount = 97;
  const parentCurvePositions = new Float32Array(curveCount * 3);
  const daughterCurvePositions = new Float32Array(curveCount * 3);
  function makeCurve(positions, color){
    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3).setUsage(THREE.DynamicDrawUsage));
    const line = new THREE.Line(geometry, new THREE.LineBasicMaterial({ color, transparent: true, opacity: .92, blending: THREE.AdditiveBlending, depthWrite: false }));
    line.frustumCulled = false;
    graph.add(line);
    return line;
  }
  const parentCurve = makeCurve(parentCurvePositions, 0x5eead4);
  const daughterCurve = makeCurve(daughterCurvePositions, 0xffc766);
  const parentMarker = new THREE.Mesh(new THREE.SphereGeometry(.065, 16, 10), new THREE.MeshBasicMaterial({ color: 0xbdfff2 }));
  const daughterMarker = new THREE.Mesh(new THREE.SphereGeometry(.065, 16, 10), new THREE.MeshBasicMaterial({ color: 0xffe0a3 }));
  parentMarker.position.z = daughterMarker.position.z = .07;
  graph.add(parentMarker, daughterMarker);
  const halfMarkers = [];
  for (let i = 0; i < 4; i++){
    const geometry = new THREE.BufferGeometry().setFromPoints([new THREE.Vector3(0, -1.08, .03), new THREE.Vector3(0, 1.08, .03)]);
    const line = new THREE.Line(geometry, new THREE.LineDashedMaterial({ color: 0xffc766, transparent: true, opacity: .24, dashSize: .06, gapSize: .07 }));
    line.computeLineDistances();
    graph.add(line);
    halfMarkers.push(line);
  }
  const halfLineGeometry = new THREE.BufferGeometry().setFromPoints([new THREE.Vector3(-1.82, 0, .035), new THREE.Vector3(1.82, 0, .035)]);
  const halfLine = new THREE.Line(halfLineGeometry, new THREE.LineDashedMaterial({ color: 0xffc766, transparent: true, opacity: .22, dashSize: .06, gapSize: .07 }));
  halfLine.computeLineDistances();
  graph.add(halfLine);

  function makeGraphText(text, x, y){
    const canvas = document.createElement('canvas');
    canvas.width = 256;
    canvas.height = 64;
    const context = canvas.getContext('2d');
    context.clearRect(0, 0, 256, 64);
    context.font = '600 30px "Segoe UI", "Noto Sans CJK SC", sans-serif';
    context.fillStyle = '#a7dce8';
    context.textAlign = 'center';
    context.textBaseline = 'middle';
    context.fillText(text, 128, 32);
    const texture = new THREE.CanvasTexture(canvas);
    texture.minFilter = THREE.LinearFilter;
    const sprite = new THREE.Sprite(new THREE.SpriteMaterial({ map: texture, transparent: true, opacity: .78, depthWrite: false }));
    sprite.position.set(x, y, .08);
    sprite.scale.set(1.05, .26, 1);
    graph.add(sprite);
  }
  makeGraphText('N/N₀', -1.52, 1.27);
  makeGraphText('t/T½', 1.55, -1.28);

  function update(time, state, delta, controls){
    const t = Math.max(0, time) * .001;
    const values = state.displayParams || state.params || [];
    const halfLife = srClamp(srNum(values[0], 12), 1, 100);
    const observation = srClamp(srNum(values[1], 24), 1, 200);
    const progress = srClamp(srNum(state.progress, 0), 0, 1);
    const ratio = Math.pow(.5, progress * observation / halfLife);
    const cycles = observation / halfLife;
    const activity = srClamp(ratio * 12 / halfLife, 0, 1);
    const motionScale = state.reduced ? .45 : 1;
    const pulse = .5 + .5 * Math.sin(t * 3.1 * motionScale);
    const detectorPulse = .5 + .5 * Math.sin(t * (2.4 + activity * 6.5) * motionScale);

    parentMaterial.emissiveIntensity = .46 + ratio * .34 + (state.componentFocus ? .42 : 0);
    daughterMaterial.emissiveIntensity = .42 + (1 - ratio) * .4 + (state.componentFocus ? .42 : 0);
    parent.shellMaterial.opacity = state.cutaway ? .012 : .04 + ratio * .012;
    daughter.shellMaterial.opacity = state.cutaway ? .012 : .04 + (1 - ratio) * .012;
    parent.rings.forEach((ring, index) => {
      ring.visible = !reducedMotion || index === 0;
      ring.rotation.x = Math.PI * (.24 + index * .19) + t * (.045 + index * .012) * motionScale;
      ring.material.opacity = .16 + ratio * .16;
    });
    daughter.rings.forEach((ring, index) => {
      ring.visible = !reducedMotion || index === 0;
      ring.rotation.x = Math.PI * (.24 + index * .19) - t * (.04 + index * .01) * motionScale;
      ring.material.opacity = .16 + (1 - ratio) * .16;
    });

    for (let i = 0; i < count; i++){
      const data = nucleusData[i];
      const rank = (i + .5) / count;
      const blend = srClamp((rank - ratio) * count * 3, 0, 1);
      const parentScale = Math.max(.001, (1 - blend) * data.scale);
      const daughterScale = Math.max(.001, blend * data.scale * .9);
      dummy.position.copy(data.position);
      dummy.rotation.set(data.phase * 2, t * .08 * motionScale + data.phase, data.phase);
      dummy.scale.setScalar(parentScale);
      dummy.updateMatrix();
      parent.mesh.setMatrixAt(i, dummy.matrix);
      dummy.scale.setScalar(daughterScale);
      dummy.updateMatrix();
      daughter.mesh.setMatrixAt(i, dummy.matrix);
    }
    parent.mesh.instanceMatrix.needsUpdate = true;
    daughter.mesh.instanceMatrix.needsUpdate = true;

    sensorMaterial.emissiveIntensity = .5 + activity * 1.8 + detectorPulse * .2;
    barMaterial.emissiveIntensity = .55 + activity * 1.6;
    bars.forEach((bar, index) => {
      bar.visible = !reducedMotion || index < 4;
      const gate = srClamp(activity * 6 - index, 0, 1);
      bar.scale.y = .18 + gate * .82;
      bar.position.y = 1.02 + .13 * bar.scale.y;
    });
    pulseRings.forEach((ring, index) => {
      ring.visible = !reducedMotion || index === 0;
      const phase = srFract(t * (.34 + activity * .85) * motionScale + index / 3);
      ring.scale.setScalar(.8 + phase * .8);
      ring.material.opacity = (1 - phase) * (.08 + activity * .36);
    });
    workColor.copy(amber).lerp(teal, .5 + .5 * Math.sin(t * .7 * motionScale));
    decayGlow.material.color.copy(workColor);
    decayGlow.material.opacity = .06 + activity * .18 + pulse * .035;
    decayGlow.scale.set(2.3 + pulse * .35, 2.3 + pulse * .35, 1);
    sampleLight.intensity = 1.1 + ratio * 1.1;
    daughterLight.intensity = .8 + (1 - ratio) * 1.2;

    const reveal = .08 + progress * .92;
    for (let i = 0; i < eventCount; i++){
      const data = eventData[i];
      const phase = srFract(data.phase + t * (.06 + activity * .22) * data.speed * motionScale);
      if (phase <= reveal && progress > .01){
        eventPoint.lerpVectors(data.start, data.end, phase);
        eventPoint.y += Math.sin(phase * Math.PI) * data.arc;
        eventPoint.z += Math.sin(phase * Math.PI * 2 + data.phase) * .12;
        eventPositions.set([eventPoint.x, eventPoint.y, eventPoint.z], i * 3);
      } else eventPositions.set([0, -100, 0], i * 3);
    }
    eventGeometry.attributes.position.needsUpdate = true;
    eventMaterial.opacity = .12 + activity * .74;
    arcMaterial.opacity = .045 + activity * .14;

    for (let i = 0; i < curveCount; i++){
      const u = i / (curveCount - 1);
      const value = Math.pow(.5, u * cycles);
      const x = -1.82 + u * 3.64;
      parentCurvePositions.set([x, -1.08 + value * 2.16, .055], i * 3);
      daughterCurvePositions.set([x, -1.08 + (1 - value) * 2.16, .06], i * 3);
    }
    parentCurve.geometry.attributes.position.needsUpdate = true;
    daughterCurve.geometry.attributes.position.needsUpdate = true;
    parentMarker.position.set(-1.82 + progress * 3.64, -1.08 + ratio * 2.16, .08);
    daughterMarker.position.set(-1.82 + progress * 3.64, -1.08 + (1 - ratio) * 2.16, .085);
    halfMarkers.forEach((line, index) => {
      const markerCycle = index + 1;
      line.visible = markerCycle <= cycles + .001;
      line.position.x = -1.82 + markerCycle / cycles * 3.64;
    });
    halfLine.visible = cycles >= .5;
    panelMaterial.opacity = state.cutaway ? .52 : .74;

    root.updateMatrixWorld(true);
    highlighter.update();
    const aspect = camera.aspect || 1;
    const responsiveFit = aspect < .82 ? 1.55 : aspect < 1.15 ? 1.26 : 1;
    const focusFit = state.componentFocus ? .64 : 1;
    srSubjectCamera(THREE, camera, controls, 12.6 * controls.zoom * responsiveFit * focusFit);
  }

  const labels = () => [
    { key: 'parent', point: new THREE.Vector3(-2.25, 1.68, .25), label: ['Hạt nhân mẹ', 'Parent nuclei', '母核', '親核種', '모핵', 'Noyaux parents'] },
    { key: 'decay', point: new THREE.Vector3(-.28, 1.9, .05), label: ['Sự kiện phân rã', 'Decay event', '衰变事件', '崩壊現象', '붕괴 사건', 'Événement de désintégration'] },
    { key: 'daughter', point: new THREE.Vector3(1.55, .62, 1.02), label: ['Hạt nhân con', 'Daughter nuclei', '子核', '娘核種', '딸핵', 'Noyaux fils'] }
  ];

  function pick(clientX, clientY){
    const rect = renderer.domElement.getBoundingClientRect();
    if (rect.width < 2 || rect.height < 2) return '';
    const localX = clientX - rect.left, localY = clientY - rect.top;
    let nearestAnchor = '', anchorDistance = 28;
    labels().forEach(label => {
      const projected = label.point.clone().project(camera);
      if (!Number.isFinite(projected.x) || !Number.isFinite(projected.y) || projected.z < -1 || projected.z > 1) return;
      const distance = Math.hypot((projected.x * .5 + .5) * rect.width - localX, (-projected.y * .5 + .5) * rect.height - localY);
      if (distance < anchorDistance){ anchorDistance = distance; nearestAnchor = label.key; }
    });
    if (nearestAnchor) return nearestAnchor;
    const pointer = new THREE.Vector2(localX / rect.width * 2 - 1, -localY / rect.height * 2 + 1);
    const raycaster = new THREE.Raycaster();
    raycaster.params.Points.threshold = .14;
    raycaster.params.Line.threshold = .075;
    raycaster.setFromCamera(pointer, camera);
    const hits = raycaster.intersectObjects(root.children, true);
    let parentFallback = false, decayFallback = false, daughterFallback = false;
    for (const hit of hits){
      let object = hit.object;
      if (object === parent.hit) parentFallback = true;
      else if (object === decayHit) decayFallback = true;
      else if (object === daughter.hit) daughterFallback = true;
      while (object && object !== root){
        if (object.userData.ignorePick){ object = null; break; }
        if (object.userData.partKey) return object.userData.partKey;
        object = object.parent;
      }
    }
    return parentFallback ? 'parent' : decayFallback ? 'decay' : daughterFallback ? 'daughter' : '';
  }

  return {
    scene, camera, renderer, update, labels, pick,
    setHighlight: key => highlighter.set(key),
    dispose: () => srDisposeSubjectScene(scene)
  };
}

function srBuildNeutronDensityScene(THREE, lesson, sim){
  const scene = new THREE.Scene();
  scene.background = new THREE.Color(0x020710);
  scene.fog = new THREE.FogExp2(0x020710, .018);
  const camera = new THREE.PerspectiveCamera(44, 1, .1, 70);
  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: false, powerPreference: 'high-performance' });
  renderer.setPixelRatio(Math.min(2, window.devicePixelRatio || 1));
  renderer.outputEncoding = THREE.sRGBEncoding;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.18;
  const root = new THREE.Group();
  scene.add(root);
  scene.add(camera);
  const highlighter = srSubjectHighlighter(THREE, scene, root);
  const reducedMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches || false;
  const cyan = new THREE.Color(0x62dcff);
  const green = new THREE.Color(0x4ade80);
  const amber = new THREE.Color(0xffa45c);
  const white = new THREE.Color(0xffffff);
  const workColor = new THREE.Color();
  const densityColor = new THREE.Color();

  scene.add(new THREE.HemisphereLight(0xc9edff, 0x07111f, 1.05));
  const keyLight = new THREE.DirectionalLight(0xe6f6ff, 2);
  keyLight.position.set(-4, 6, 5);
  scene.add(keyLight);
  const rimLight = new THREE.DirectionalLight(0x7c6cff, 1.25);
  rimLight.position.set(5, 2, -5);
  scene.add(rimLight);
  const sourceLight = new THREE.PointLight(0x62dcff, 2.4, 8, 2);
  sourceLight.position.set(-2.75, .2, .4);
  root.add(sourceLight);
  const densityLight = new THREE.PointLight(0x4ade80, 1.8, 7, 2);
  densityLight.position.set(.7, .4, 1.2);
  root.add(densityLight);

  const grid = new THREE.GridHelper(15, 30, 0x16445d, 0x0d293b);
  grid.position.y = -2.35;
  grid.material.transparent = true;
  grid.material.opacity = .18;
  root.add(grid);
  const floorRing = new THREE.Mesh(new THREE.TorusGeometry(3.55, .022, 8, 120), new THREE.MeshBasicMaterial({ color: 0x1f6078, transparent: true, opacity: .35 }));
  floorRing.rotation.x = Math.PI / 2;
  floorRing.position.y = -2.3;
  root.add(floorRing);

  const volumeMaterial = new THREE.LineBasicMaterial({ color: 0x4ab8c9, transparent: true, opacity: .22 });
  const volume = new THREE.LineSegments(new THREE.EdgesGeometry(new THREE.BoxGeometry(6.3, 3.5, 3.5)), volumeMaterial);
  volume.position.set(.05, 0, 0);
  root.add(volume);

  const source = new THREE.Group();
  source.userData.partKey = 'source';
  source.position.set(-2.75, 0, 0);
  root.add(source);
  const sourceMaterial = new THREE.MeshStandardMaterial({ color: 0x62dcff, emissive: 0x16758f, emissiveIntensity: 1.5, metalness: .3, roughness: .26 });
  const sourceCore = new THREE.Mesh(new THREE.IcosahedronGeometry(.4, 2), sourceMaterial);
  source.add(sourceCore);
  const sourceWire = new THREE.Mesh(new THREE.IcosahedronGeometry(.57, 1), new THREE.MeshBasicMaterial({ color: 0xc9f7ff, wireframe: true, transparent: true, opacity: .34 }));
  source.add(sourceWire);
  const sourceRings = [];
  for (let i = 0; i < 3; i++){
    const ring = new THREE.Mesh(new THREE.TorusGeometry(.66 + i * .12, .018, 7, 96), new THREE.MeshBasicMaterial({ color: i === 1 ? 0x4ade80 : 0x62dcff, transparent: true, opacity: .5, blending: THREE.AdditiveBlending, depthWrite: false }));
    ring.rotation.set(.55 + i * .7, i * .85, -.3 + i * .4);
    source.add(ring);
    sourceRings.push(ring);
  }
  const sourceGlow = srSubjectGlowSprite(THREE, 0x62dcff, 2.5, .2);
  sourceGlow.userData.ignorePick = true;
  source.add(sourceGlow);
  const sourceHit = new THREE.Mesh(new THREE.BoxGeometry(1.15, 1.65, 1.65), new THREE.MeshBasicMaterial({ transparent: true, opacity: 0, depthWrite: false, colorWrite: false }));
  sourceHit.userData.ignorePick = true;
  source.add(sourceHit);

  const moderator = new THREE.Group();
  moderator.userData.partKey = 'moderator';
  root.add(moderator);
  const moderatorMaterial = new THREE.MeshStandardMaterial({ color: 0x8bd8c5, emissive: 0x1d6b58, emissiveIntensity: .85, metalness: .12, roughness: .38, transparent: true, opacity: .78 });
  const moderatorCells = [];
  for (let ix = 0; ix < 3; ix++){
    for (let iy = 0; iy < 3; iy++){
      for (let iz = 0; iz < 2; iz++){
        moderatorCells.push(new THREE.Vector3((ix - 1) * .52, (iy - 1) * .68, (iz - .5) * .9));
      }
    }
  }
  const moderatorMesh = new THREE.InstancedMesh(new THREE.IcosahedronGeometry(.17, 1), moderatorMaterial, moderatorCells.length);
  const moderatorDummy = new THREE.Object3D();
  moderatorCells.forEach((position, index) => {
    moderatorDummy.position.copy(position);
    moderatorDummy.scale.setScalar(.86 + srRnd(index, 301) * .28);
    moderatorDummy.rotation.set(index * .21, index * .13, index * .17);
    moderatorDummy.updateMatrix();
    moderatorMesh.setMatrixAt(index, moderatorDummy.matrix);
  });
  moderatorMesh.instanceMatrix.needsUpdate = true;
  moderator.add(moderatorMesh);
  const moderatorFrame = new THREE.LineSegments(new THREE.EdgesGeometry(new THREE.BoxGeometry(1.75, 2.45, 1.65)), new THREE.LineBasicMaterial({ color: 0x71d8bd, transparent: true, opacity: .18 }));
  moderator.add(moderatorFrame);
  const moderatorHit = new THREE.Mesh(new THREE.BoxGeometry(1.85, 2.55, 1.8), new THREE.MeshBasicMaterial({ transparent: true, opacity: 0, depthWrite: false, colorWrite: false }));
  moderatorHit.userData.ignorePick = true;
  moderator.add(moderatorHit);

  const absorber = new THREE.Group();
  absorber.position.set(2.65, 0, 0);
  root.add(absorber);
  const absorberMaterial = new THREE.MeshStandardMaterial({ color: 0x9a5b37, emissive: 0x6f2f12, emissiveIntensity: .7, metalness: .58, roughness: .34, transparent: true, opacity: .88 });
  const absorberTiles = new THREE.InstancedMesh(new THREE.BoxGeometry(.16, .46, .58), absorberMaterial, 15);
  const absorberDummy = new THREE.Object3D();
  for (let iy = 0; iy < 5; iy++){
    for (let iz = 0; iz < 3; iz++){
      const index = iy * 3 + iz;
      absorberDummy.position.set(0, (iy - 2) * .56, (iz - 1) * .68);
      absorberDummy.rotation.set(0, 0, (iz - 1) * .035);
      absorberDummy.updateMatrix();
      absorberTiles.setMatrixAt(index, absorberDummy.matrix);
    }
  }
  absorberTiles.instanceMatrix.needsUpdate = true;
  absorber.add(absorberTiles);
  const absorberFrame = new THREE.LineSegments(new THREE.EdgesGeometry(new THREE.BoxGeometry(.28, 3.15, 2.35)), new THREE.LineBasicMaterial({ color: 0xffa45c, transparent: true, opacity: .38 }));
  absorber.add(absorberFrame);

  const density = new THREE.Group();
  density.userData.partKey = 'density';
  root.add(density);
  const densityMaterial = new THREE.MeshStandardMaterial({ color: 0x4ade80, emissive: 0x1c8b55, emissiveIntensity: 1.05, metalness: .18, roughness: .28, transparent: true, opacity: .76 });
  const barCount = 12;
  const densityBars = new THREE.InstancedMesh(new THREE.BoxGeometry(.16, 1, .16), densityMaterial, barCount);
  const densityDummy = new THREE.Object3D();
  density.add(densityBars);
  const densityBase = new THREE.LineSegments(new THREE.EdgesGeometry(new THREE.BoxGeometry(2.65, .08, 1.9)), new THREE.LineBasicMaterial({ color: 0x4ade80, transparent: true, opacity: .32 }));
  densityBase.position.set(.35, -1.48, 0);
  density.add(densityBase);
  const densityHit = new THREE.Mesh(new THREE.BoxGeometry(2.8, 2.9, 2.15), new THREE.MeshBasicMaterial({ transparent: true, opacity: 0, depthWrite: false, colorWrite: false }));
  densityHit.position.set(.35, -.05, 0);
  densityHit.userData.ignorePick = true;
  density.add(densityHit);

  const glowTexture = srSubjectGlowSprite(THREE, 0xffffff, 1, 1).material.map;
  const neutronCount = reducedMotion ? 210 : 460;
  const neutronPositions = new Float32Array(neutronCount * 3);
  const neutronColors = new Float32Array(neutronCount * 3);
  const neutronData = [];
  for (let i = 0; i < neutronCount; i++){
    neutronData.push({ phase: srRnd(i, 311), speed: .65 + srRnd(i, 312) * .75, y: srRnd(i, 313) * 2 - 1, z: srRnd(i, 314) * 2 - 1, seed: srRnd(i, 315) * Math.PI * 2, capture: srRnd(i, 316) });
  }
  const neutronGeometry = new THREE.BufferGeometry();
  neutronGeometry.setAttribute('position', new THREE.BufferAttribute(neutronPositions, 3).setUsage(THREE.DynamicDrawUsage));
  neutronGeometry.setAttribute('color', new THREE.BufferAttribute(neutronColors, 3).setUsage(THREE.DynamicDrawUsage));
  const neutronMaterial = new THREE.PointsMaterial({ size: .075, map: glowTexture, vertexColors: true, transparent: true, opacity: .9, alphaTest: .004, blending: THREE.AdditiveBlending, depthWrite: false });
  const neutronPoints = new THREE.Points(neutronGeometry, neutronMaterial);
  neutronPoints.userData.partKey = 'density';
  density.add(neutronPoints);
  const trailCount = reducedMotion ? 80 : 170;
  const trailPositions = new Float32Array(trailCount * 6);
  const trailColors = new Float32Array(trailCount * 6);
  const trailGeometry = new THREE.BufferGeometry();
  trailGeometry.setAttribute('position', new THREE.BufferAttribute(trailPositions, 3).setUsage(THREE.DynamicDrawUsage));
  trailGeometry.setAttribute('color', new THREE.BufferAttribute(trailColors, 3).setUsage(THREE.DynamicDrawUsage));
  const trailMaterial = new THREE.LineBasicMaterial({ vertexColors: true, transparent: true, opacity: .34, blending: THREE.AdditiveBlending, depthWrite: false });
  const neutronTrails = new THREE.LineSegments(trailGeometry, trailMaterial);
  neutronTrails.userData.partKey = 'density';
  density.add(neutronTrails);

  const flashCount = reducedMotion ? 28 : 64;
  const flashPositions = new Float32Array(flashCount * 3);
  const flashColors = new Float32Array(flashCount * 3);
  const flashData = [];
  for (let i = 0; i < flashCount; i++){
    flashData.push({ phase: srRnd(i, 321), y: (srRnd(i, 322) * 2 - 1) * 1.35, z: (srRnd(i, 323) * 2 - 1) * 1.05 });
    flashPositions.set([2.48, flashData[i].y, flashData[i].z], i * 3);
  }
  const flashGeometry = new THREE.BufferGeometry();
  flashGeometry.setAttribute('position', new THREE.BufferAttribute(flashPositions, 3).setUsage(THREE.DynamicDrawUsage));
  flashGeometry.setAttribute('color', new THREE.BufferAttribute(flashColors, 3).setUsage(THREE.DynamicDrawUsage));
  const flashMaterial = new THREE.PointsMaterial({ size: .13, map: glowTexture, vertexColors: true, transparent: true, opacity: .8, alphaTest: .004, blending: THREE.AdditiveBlending, depthWrite: false });
  const flashes = new THREE.Points(flashGeometry, flashMaterial);
  flashes.userData.ignorePick = true;
  root.add(flashes);

  function particlePosition(data, phase, target){
    const x = -2.48 + phase * 5.12;
    const spread = .45 + phase * .55;
    target.set(
      x,
      data.y * spread + Math.sin(phase * 8 + data.seed) * (.06 + phase * .16),
      data.z * spread + Math.cos(phase * 7 + data.seed) * (.05 + phase * .14)
    );
    return target;
  }

  const pointA = new THREE.Vector3();
  const pointB = new THREE.Vector3();
  function update(time, state, delta, controls){
    const t = Math.max(0, time) * .001;
    const values = state.displayParams || state.params || [];
    const sourceRate = srClamp(srNum(values[0], 1), .1, 3);
    const absorption = srClamp(srNum(values[1], 1.4), .1, 3);
    const progress = srClamp(srNum(state.progress, 0), 0, 1);
    const equilibrium = sourceRate / (absorption + .3);
    const transient = equilibrium * (.6 + .4 * Math.sin(Math.PI * progress));
    const densityRatio = srClamp(transient / 10, .025, 1);
    const absorptionProbability = srClamp(absorption / (absorption + .3), 0, 1);
    const motionScale = state.reduced ? .5 : 1;
    const pulse = Math.pow(Math.max(0, 1 - Math.abs(srFract(t * (.32 + sourceRate * .22)) - .5) * 3.4), 2);

    sourceMaterial.emissiveIntensity = 1.1 + sourceRate * .55 + pulse * .8;
    sourceGlow.material.opacity = .1 + sourceRate * .035 + pulse * .08;
    const sourceGlowScale = 2.1 + sourceRate * .22 + pulse * .28;
    sourceGlow.scale.set(sourceGlowScale, sourceGlowScale, 1);
    sourceLight.intensity = 1.4 + sourceRate * .8 + pulse * 1.2;
    sourceRings.forEach((ring, index) => {
      ring.rotation.z = -.3 + index * .4 + (index % 2 ? -1 : 1) * t * .16 * motionScale;
      ring.material.opacity = .28 + sourceRate * .09 + pulse * .16;
    });

    moderatorMaterial.emissiveIntensity = .55 + densityRatio * 1.25 + pulse * densityRatio * .35;
    moderatorMaterial.opacity = .62 + densityRatio * .22;
    absorberMaterial.emissiveIntensity = .35 + absorption * .42;
    absorberMaterial.color.copy(amber).lerp(workColor.set(0x7b4a35), .58);
    densityColor.copy(cyan).lerp(green, srClamp(densityRatio * 1.4, 0, 1));
    densityMaterial.color.copy(densityColor);
    densityMaterial.emissive.copy(densityColor).multiplyScalar(.42);
    densityMaterial.emissiveIntensity = .7 + densityRatio * 1.5;
    densityLight.color.copy(densityColor);
    densityLight.intensity = .8 + densityRatio * 2.2;
    volumeMaterial.opacity = .12 + densityRatio * .18;

    for (let i = 0; i < barCount; i++){
      const row = Math.floor(i / 6);
      const column = i % 6;
      const profile = .68 + .32 * Math.sin((column + 1) / 7 * Math.PI) + row * .08;
      const height = .12 + densityRatio * 2.35 * profile;
      densityDummy.position.set(-.72 + column * .43, -1.43 + height * .5, (row - .5) * .78);
      densityDummy.scale.set(1, height, 1);
      densityDummy.rotation.set(0, 0, 0);
      densityDummy.updateMatrix();
      densityBars.setMatrixAt(i, densityDummy.matrix);
    }
    densityBars.instanceMatrix.needsUpdate = true;

    const activeCount = Math.max(30, Math.round(neutronCount * srClamp(.16 + densityRatio * .84, .16, 1)));
    const travelSpeed = (.085 + sourceRate * .052) * motionScale;
    for (let i = 0; i < activeCount; i++){
      const data = neutronData[i];
      const phase = srFract(data.phase + t * travelSpeed * data.speed);
      particlePosition(data, phase, pointA);
      neutronPositions[i * 3] = pointA.x;
      neutronPositions[i * 3 + 1] = pointA.y;
      neutronPositions[i * 3 + 2] = pointA.z;
      const captured = data.capture < absorptionProbability;
      const fade = captured ? srClamp((1 - phase) / .24, 0, 1) : Math.pow(Math.max(0, Math.sin(phase * Math.PI)), .42);
      if (captured && phase > .68) workColor.copy(cyan).lerp(amber, srClamp((phase - .68) / .24, 0, 1));
      else if (phase < .42) workColor.copy(white).lerp(cyan, phase / .42);
      else workColor.copy(cyan).lerp(green, srClamp((phase - .42) / .38, 0, 1));
      workColor.multiplyScalar(fade * (.5 + densityRatio * .5));
      neutronColors[i * 3] = workColor.r;
      neutronColors[i * 3 + 1] = workColor.g;
      neutronColors[i * 3 + 2] = workColor.b;
      if (i < trailCount){
        particlePosition(data, Math.max(0, phase - .028), pointB);
        trailPositions.set([pointA.x,pointA.y,pointA.z,pointB.x,pointB.y,pointB.z], i * 6);
        trailColors.set([workColor.r*.68,workColor.g*.68,workColor.b*.68,workColor.r*.06,workColor.g*.06,workColor.b*.06], i * 6);
      }
    }
    neutronGeometry.setDrawRange(0, activeCount);
    trailGeometry.setDrawRange(0, Math.min(activeCount, trailCount) * 2);
    neutronGeometry.attributes.position.needsUpdate = true;
    neutronGeometry.attributes.color.needsUpdate = true;
    trailGeometry.attributes.position.needsUpdate = true;
    trailGeometry.attributes.color.needsUpdate = true;

    const activeFlashes = Math.max(8, Math.round(flashCount * absorptionProbability));
    for (let i = 0; i < activeFlashes; i++){
      const data = flashData[i];
      const phase = srFract(t * (.24 + absorption * .28) * motionScale + data.phase);
      flashPositions[i * 3] = 2.46 - phase * .18;
      flashPositions[i * 3 + 1] = data.y;
      flashPositions[i * 3 + 2] = data.z;
      const intensity = Math.pow(1 - phase, 2) * (.35 + absorptionProbability * .65);
      flashColors[i * 3] = amber.r * intensity;
      flashColors[i * 3 + 1] = amber.g * intensity;
      flashColors[i * 3 + 2] = amber.b * intensity;
    }
    flashGeometry.setDrawRange(0, activeFlashes);
    flashGeometry.attributes.position.needsUpdate = true;
    flashGeometry.attributes.color.needsUpdate = true;

    root.updateMatrixWorld(true);
    highlighter.update();
    const aspect = camera.aspect || 1;
    const responsiveFit = aspect < .82 ? 1.5 : aspect < 1.15 ? 1.2 : 1;
    const focusFit = state.componentFocus ? .6 : 1;
    srSubjectCamera(THREE, camera, controls, 10.2 * controls.zoom * responsiveFit * focusFit);
  }

  const labels = () => [
    { key: 'source', point: new THREE.Vector3(-2.78, .92, .42), label: ['Nguồn nơtron', 'Neutron source', '中子源', '中性子源', '중자원', 'Source de neutrons'] },
    { key: 'moderator', point: new THREE.Vector3(-.05, 1.38, .38), label: ['Chất làm chậm', 'Moderator', '慢化剂', '減速材', '감속재', 'Modérateur'] },
    { key: 'density', point: new THREE.Vector3(1.72, 1.18, .72), label: ['Mật độ nơtron', 'Neutron density', '中子密度', '中性子密度', '중자 밀도', 'Densité de neutrons'] }
  ];

  function pick(clientX, clientY){
    const rect = renderer.domElement.getBoundingClientRect();
    if (rect.width < 2 || rect.height < 2) return '';
    const pointer = new THREE.Vector2((clientX - rect.left) / rect.width * 2 - 1, -(clientY - rect.top) / rect.height * 2 + 1);
    const raycaster = new THREE.Raycaster();
    raycaster.params.Points.threshold = .09;
    raycaster.params.Line.threshold = .05;
    raycaster.setFromCamera(pointer, camera);
    const hits = raycaster.intersectObjects(root.children, true);
    let fallback = '';
    for (const hit of hits){
      let object = hit.object;
      if (object === sourceHit) fallback = fallback || 'source';
      else if (object === moderatorHit) fallback = fallback || 'moderator';
      else if (object === densityHit) fallback = fallback || 'density';
      while (object && object !== root){
        if (object.userData.ignorePick){ object = null; break; }
        if (object.userData.partKey) return object.userData.partKey;
        object = object.parent;
      }
    }
    return fallback;
  }

  return {
    scene, camera, renderer, update, labels,
    pick,
    setHighlight: key => highlighter.set(key),
    dispose: () => srDisposeSubjectScene(scene)
  };
}

function srBuildCriticalThresholdScene(THREE, lesson, sim){
  const scene = new THREE.Scene();
  scene.background = new THREE.Color(0x020710);
  scene.fog = new THREE.FogExp2(0x020710, .02);
  const camera = new THREE.PerspectiveCamera(44, 1, .1, 70);
  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: false, powerPreference: 'high-performance' });
  renderer.setPixelRatio(Math.min(2, window.devicePixelRatio || 1));
  renderer.outputEncoding = THREE.sRGBEncoding;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.2;
  const root = new THREE.Group();
  scene.add(root);
  scene.add(camera);
  const highlighter = srSubjectHighlighter(THREE, scene, root);
  const reducedMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches || false;
  const cyan = new THREE.Color(0x62dcff);
  const green = new THREE.Color(0x4ade80);
  const amber = new THREE.Color(0xfbbf24);
  const orange = new THREE.Color(0xff8a3d);
  const red = new THREE.Color(0xfb5b53);
  const violet = new THREE.Color(0xb391ff);
  const white = new THREE.Color(0xffffff);
  const stateColor = new THREE.Color();

  scene.add(new THREE.HemisphereLight(0xc9edff, 0x07111f, 1.1));
  const keyLight = new THREE.DirectionalLight(0xe6f6ff, 2.1);
  keyLight.position.set(-4, 6, 5);
  scene.add(keyLight);
  const rimLight = new THREE.DirectionalLight(0x7c6cff, 1.35);
  rimLight.position.set(5, 2, -5);
  scene.add(rimLight);
  const coreLight = new THREE.PointLight(0x4ade80, 2.5, 10, 2);
  root.add(coreLight);

  const grid = new THREE.GridHelper(15, 30, 0x16445d, 0x0d293b);
  grid.position.y = -3.05;
  grid.material.transparent = true;
  grid.material.opacity = .18;
  root.add(grid);
  const floorRing = new THREE.Mesh(new THREE.TorusGeometry(3.05, .022, 8, 120), new THREE.MeshBasicMaterial({ color: 0x1f6078, transparent: true, opacity: .35 }));
  floorRing.rotation.x = Math.PI / 2;
  floorRing.position.y = -2.98;
  root.add(floorRing);

  const critical = new THREE.Group();
  critical.userData.partKey = 'critical';
  root.add(critical);
  const coreMaterial = new THREE.MeshStandardMaterial({ color: 0x4ade80, emissive: 0x146b45, emissiveIntensity: 1.3, metalness: .22, roughness: .32 });
  const core = new THREE.Mesh(new THREE.IcosahedronGeometry(.72, 2), coreMaterial);
  critical.add(core);
  const coreWireMaterial = new THREE.MeshBasicMaterial({ color: 0xbdf5d8, wireframe: true, transparent: true, opacity: .32 });
  const coreWire = new THREE.Mesh(new THREE.IcosahedronGeometry(.94, 1), coreWireMaterial);
  critical.add(coreWire);
  const coreGlow = srSubjectGlowSprite(THREE, 0x4ade80, 2.8, .18);
  coreGlow.userData.ignorePick = true;
  critical.add(coreGlow);
  const thresholdMaterial = new THREE.MeshStandardMaterial({ color: 0x4ade80, emissive: 0x1b9c5f, emissiveIntensity: 1.4, metalness: .35, roughness: .3 });
  const thresholdRing = new THREE.Mesh(new THREE.TorusGeometry(1.28, .035, 10, 120), thresholdMaterial);
  thresholdRing.rotation.x = Math.PI / 2;
  critical.add(thresholdRing);
  const thresholdRingVertical = new THREE.Mesh(new THREE.TorusGeometry(1.28, .012, 8, 120), new THREE.MeshBasicMaterial({ color: 0x9af0c2, transparent: true, opacity: .28 }));
  thresholdRingVertical.rotation.set(.78, .2, .35);
  critical.add(thresholdRingVertical);
  const tickMaterial = new THREE.MeshBasicMaterial({ color: 0x8df0bb, transparent: true, opacity: .68 });
  const ticks = new THREE.InstancedMesh(new THREE.BoxGeometry(.035, .085, .13), tickMaterial, 36);
  const tick = new THREE.Object3D();
  for (let i = 0; i < 36; i++){
    const angle = i / 36 * Math.PI * 2;
    tick.position.set(Math.cos(angle) * 1.39, 0, Math.sin(angle) * 1.39);
    tick.rotation.set(0, -angle, 0);
    tick.updateMatrix();
    ticks.setMatrixAt(i, tick.matrix);
  }
  ticks.instanceMatrix.needsUpdate = true;
  critical.add(ticks);
  const criticalHit = new THREE.Mesh(new THREE.SphereGeometry(.82, 20, 14), new THREE.MeshBasicMaterial({ transparent: true, opacity: 0, depthWrite: false, colorWrite: false }));
  criticalHit.userData.ignorePick = true;
  root.add(criticalHit);

  const neutrons = new THREE.Group();
  neutrons.userData.partKey = 'neutrons';
  root.add(neutrons);
  const neutronCount = reducedMotion ? 120 : 260;
  const neutronPositions = new Float32Array(neutronCount * 3);
  const neutronColors = new Float32Array(neutronCount * 3);
  const neutronData = [];
  for (let i = 0; i < neutronCount; i++){
    neutronData.push({ angle: srRnd(i, 101) * Math.PI * 2, phase: srRnd(i, 102), speed: .12 + srRnd(i, 103) * .26, height: (srRnd(i, 104) - .5) * 1.1, delayed: srRnd(i, 105) < .12 });
  }
  const neutronGeometry = new THREE.BufferGeometry();
  neutronGeometry.setAttribute('position', new THREE.BufferAttribute(neutronPositions, 3));
  neutronGeometry.setAttribute('color', new THREE.BufferAttribute(neutronColors, 3));
  const neutronMaterial = new THREE.PointsMaterial({ size: .06, vertexColors: true, transparent: true, opacity: .88, blending: THREE.AdditiveBlending, depthWrite: false });
  const neutronPoints = new THREE.Points(neutronGeometry, neutronMaterial);
  neutrons.add(neutronPoints);
  const trailCount = reducedMotion ? 55 : 120;
  const trailPositions = new Float32Array(trailCount * 6);
  const trailColors = new Float32Array(trailCount * 6);
  const trailGeometry = new THREE.BufferGeometry();
  trailGeometry.setAttribute('position', new THREE.BufferAttribute(trailPositions, 3));
  trailGeometry.setAttribute('color', new THREE.BufferAttribute(trailColors, 3));
  const trailMaterial = new THREE.LineBasicMaterial({ vertexColors: true, transparent: true, opacity: .32, blending: THREE.AdditiveBlending, depthWrite: false });
  const neutronTrails = new THREE.LineSegments(trailGeometry, trailMaterial);
  neutrons.add(neutronTrails);
  const generationRings = [];
  for (let i = 0; i < 5; i++){
    const material = new THREE.MeshBasicMaterial({ color: i % 2 ? 0x75e8ff : 0x4ade80, transparent: true, opacity: .12, blending: THREE.AdditiveBlending, depthWrite: false });
    const ring = new THREE.Mesh(new THREE.TorusGeometry(.82 + i * .36, .012, 6, 100), material);
    ring.rotation.x = Math.PI / 2;
    ring.position.y = (i - 2) * .16;
    neutrons.add(ring);
    generationRings.push(ring);
  }
  const neutronHit = new THREE.Mesh(new THREE.SphereGeometry(2.12, 24, 16), new THREE.MeshBasicMaterial({ transparent: true, opacity: 0, depthWrite: false, colorWrite: false }));
  neutronHit.userData.ignorePick = true;
  root.add(neutronHit);

  const feedback = new THREE.Group();
  feedback.userData.partKey = 'feedback';
  root.add(feedback);
  const feedbackMaterials = [];
  for (let i = 0; i < 3; i++){
    const material = new THREE.MeshStandardMaterial({ color: 0xb391ff, emissive: 0x5b3bb6, emissiveIntensity: .9, metalness: .28, roughness: .38, transparent: true, opacity: .58 });
    const arc = new THREE.Mesh(new THREE.TorusGeometry(2.35 + i * .22, .026, 8, 110, Math.PI * 1.32), material);
    arc.rotation.set(.5 + i * .55, i * .8, -.4 + i * .7);
    feedback.add(arc);
    feedbackMaterials.push(material);
  }
  const precursorCount = reducedMotion ? 14 : 30;
  const precursorMaterial = new THREE.MeshStandardMaterial({ color: 0xc4b5fd, emissive: 0x7c3aed, emissiveIntensity: 1.25, metalness: .18, roughness: .3 });
  const precursors = new THREE.InstancedMesh(new THREE.SphereGeometry(.055, 10, 8), precursorMaterial, precursorCount);
  feedback.add(precursors);
  const precursor = new THREE.Object3D();
  const feedbackGlow = srSubjectGlowSprite(THREE, 0xb391ff, 4.6, .08);
  feedbackGlow.userData.ignorePick = true;
  feedback.add(feedbackGlow);
  const feedbackHit = new THREE.Mesh(new THREE.TorusGeometry(2.62, .16, 8, 80), new THREE.MeshBasicMaterial({ transparent: true, opacity: 0, depthWrite: false, colorWrite: false }));
  feedbackHit.rotation.x = Math.PI / 2;
  feedbackHit.userData.ignorePick = true;
  root.add(feedbackHit);

  const labels = () => [
    { key: 'neutrons', point: new THREE.Vector3(-1.55, .62, .48), label: ['Quần thể nơtron', 'Neutron population', '中子群体', '中性子集団', '중자 집단', 'Population de neutrons'] },
    { key: 'critical', point: new THREE.Vector3(0, .28, .12), label: ['Ngưỡng tới hạn', 'Critical threshold', '临界阈值', '臨界しきい値', '임계 임계값', 'Seuil critique'] },
    { key: 'feedback', point: new THREE.Vector3(1.92, .52, -.28), label: ['Phản hồi nơtron trễ', 'Delayed-neutron feedback', '缓发中子反馈', '遅発中性子のフィードバック', '지연 중자 피드백', 'Rétroaction des neutrons retardés'] }
  ];

  function update(time, state, delta, controls){
    const t = time * .001;
    const values = state.displayParams || state.params || [];
    const k = srClamp(srNum(values[0], .98), .5, 1.2);
    const beta = srClamp(srNum(values[1], .0065), .001, .02);
    const progress = srClamp(srNum(state.progress, 0), 0, 1);
    const population = Math.exp(5 * (k - 1) * progress);
    const margin = beta - (k - 1);
    const balance = srClamp(1 - Math.abs(k - 1) / .09, 0, 1);
    const cycleSpeed = .16 + Math.abs(k - 1) * 1.6 + beta * 8;
    const cycle = srFract(t * cycleSpeed);
    const pulse = Math.pow(Math.max(0, 1 - Math.abs(cycle - .5) * 2.2), 2);
    const activeRatio = srClamp(population / 2.72, .16, 1);
    const activeCount = Math.max(24, Math.round(neutronCount * activeRatio));
    const delayedShare = srClamp(.04 + beta / .02 * .48, .04, .52);
    const baseColor = k < 1 ? cyan : orange;
    stateColor.copy(baseColor).lerp(green, balance);
    const marginColor = margin > .004 ? green : margin > 0 ? amber : red;

    coreMaterial.color.copy(stateColor);
    coreMaterial.emissive.copy(stateColor).multiplyScalar(.48);
    coreMaterial.emissiveIntensity = .8 + activeRatio * 1.5 + pulse * .45;
    coreWireMaterial.color.copy(stateColor).lerp(white, .35);
    coreGlow.material.color.copy(stateColor);
    coreGlow.material.opacity = .07 + activeRatio * .16 + pulse * .05;
    const glowScale = 2.2 + activeRatio * 1.1 + pulse * .28;
    coreGlow.scale.set(glowScale, glowScale, 1);
    coreLight.color.copy(stateColor);
    coreLight.intensity = 1.2 + activeRatio * 3.2 + pulse * 1.1;
    thresholdMaterial.color.copy(green);
    thresholdMaterial.emissive.copy(green);
    thresholdMaterial.emissiveIntensity = 1 + balance * 1.8 + pulse * .35;
    thresholdRing.scale.setScalar(1 + pulse * .035);
    tickMaterial.color.copy(green).lerp(white, balance * .35);

    for (let i = 0; i < neutronCount; i++){
      const particle = neutronData[i];
      const delayed = particle.delayed || srRnd(i, 106) < delayedShare;
      const speed = particle.speed * (delayed ? .32 : 1) * (.65 + beta * 28);
      const phase = srFract(particle.phase + t * speed);
      const radius = .78 + phase * 1.48;
      const angle = particle.angle + t * (delayed ? .12 : .34) * (.4 + activeRatio);
      neutronPositions[i * 3] = Math.cos(angle) * radius;
      neutronPositions[i * 3 + 1] = particle.height * (.35 + phase * .65) + Math.sin(angle * 2 + particle.phase * 6) * .08;
      neutronPositions[i * 3 + 2] = Math.sin(angle) * radius;
      const color = delayed ? violet : stateColor;
      neutronColors[i * 3] = color.r;
      neutronColors[i * 3 + 1] = color.g;
      neutronColors[i * 3 + 2] = color.b;
      if (i < trailCount){
        const previousPhase = srFract(particle.phase + (t - .07) * speed);
        const previousRadius = .78 + previousPhase * 1.48;
        trailPositions[i * 6] = neutronPositions[i * 3];
        trailPositions[i * 6 + 1] = neutronPositions[i * 3 + 1];
        trailPositions[i * 6 + 2] = neutronPositions[i * 3 + 2];
        trailPositions[i * 6 + 3] = Math.cos(angle) * previousRadius;
        trailPositions[i * 6 + 4] = neutronPositions[i * 3 + 1];
        trailPositions[i * 6 + 5] = Math.sin(angle) * previousRadius;
        trailColors.set(neutronColors.subarray(i * 3, i * 3 + 3), i * 6);
        trailColors.set(neutronColors.subarray(i * 3, i * 3 + 3), i * 6 + 3);
      }
    }
    neutronGeometry.setDrawRange(0, activeCount);
    neutronGeometry.attributes.position.needsUpdate = true;
    neutronGeometry.attributes.color.needsUpdate = true;
    trailGeometry.setDrawRange(0, Math.min(trailCount, activeCount) * 2);
    trailGeometry.attributes.position.needsUpdate = true;
    trailGeometry.attributes.color.needsUpdate = true;
    neutronMaterial.opacity = .42 + activeRatio * .5;
    neutronMaterial.size = .042 + activeRatio * .028;
    trailMaterial.opacity = .12 + activeRatio * .26;
    generationRings.forEach((ring, index) => {
      const phase = srFract(cycle + index * .17);
      const scale = .88 + phase * .22 + activeRatio * .06;
      ring.scale.setScalar(scale);
      ring.material.opacity = (.05 + activeRatio * .14) * (1 - phase * .65);
      ring.material.color.copy(index % 2 ? cyan : stateColor);
    });

    feedbackMaterials.forEach((material, index) => {
      material.color.copy(violet).lerp(marginColor, .28 + index * .08);
      material.emissive.copy(violet).lerp(marginColor, .2);
      material.emissiveIntensity = .55 + beta / .02 * 1.1 + pulse * .25;
      material.opacity = .32 + beta / .02 * .38;
    });
    feedbackGlow.material.color.copy(violet).lerp(marginColor, .25);
    feedbackGlow.material.opacity = .025 + beta / .02 * .07;
    for (let i = 0; i < precursorCount; i++){
      const angle = i / precursorCount * Math.PI * 2 + t * (.08 + beta * 4) * (i % 2 ? 1 : -1);
      const radius = 2.25 + (i % 3) * .18;
      precursor.position.set(Math.cos(angle) * radius, Math.sin(angle * 1.7 + i) * .42, Math.sin(angle) * radius);
      const scale = .45 + beta / .02 * .75;
      precursor.scale.setScalar(scale);
      precursor.updateMatrix();
      precursors.setMatrixAt(i, precursor.matrix);
    }
    precursors.instanceMatrix.needsUpdate = true;

    root.updateMatrixWorld(true);
    highlighter.update();
    const aspect = camera.aspect || 1;
    const responsiveFit = aspect < .82 ? 1.42 : aspect < 1.15 ? 1.16 : 1;
    const focusFit = state.componentFocus ? .58 : 1;
    srSubjectCamera(THREE, camera, controls, 8.9 * controls.zoom * responsiveFit * focusFit);
  }

  function pick(clientX, clientY){
    const rect = renderer.domElement.getBoundingClientRect();
    if (rect.width < 2 || rect.height < 2) return '';
    const pointer = new THREE.Vector2((clientX - rect.left) / rect.width * 2 - 1, -(clientY - rect.top) / rect.height * 2 + 1);
    const raycaster = new THREE.Raycaster();
    raycaster.params.Points.threshold = .08;
    raycaster.params.Line.threshold = .05;
    raycaster.setFromCamera(pointer, camera);
    const hits = raycaster.intersectObjects(root.children, true);
    let fallback = '';
    for (const hit of hits){
      let object = hit.object;
      if (object === criticalHit) fallback = fallback || 'critical';
      else if (object === neutronHit) fallback = fallback || 'neutrons';
      else if (object === feedbackHit) fallback = fallback || 'feedback';
      while (object && object !== root){
        if (object.userData.ignorePick){ object = null; break; }
        if (object.userData.partKey) return object.userData.partKey;
        object = object.parent;
      }
    }
    return fallback;
  }

  return {
    scene, camera, renderer, update, labels,
    pick,
    setHighlight: key => highlighter.set(key),
    dispose: () => srDisposeSubjectScene(scene)
  };
}

function srBuildCoreOverheatScene(THREE, lesson, sim){
  const scene = new THREE.Scene();
  scene.background = new THREE.Color(0x02070d);
  scene.fog = new THREE.FogExp2(0x02070d, .017);
  const camera = new THREE.PerspectiveCamera(42, 1, .1, 80);
  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: false, powerPreference: 'high-performance' });
  renderer.setPixelRatio(Math.min(2, window.devicePixelRatio || 1));
  renderer.outputEncoding = THREE.sRGBEncoding;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.2;
  const root = new THREE.Group();
  scene.add(root, camera);
  const highlighter = srSubjectHighlighter(THREE, scene, root);
  const reducedMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches || false;
  const reactorX = -1.05;
  const coolColor = new THREE.Color(0x56d9ff);
  const warmColor = new THREE.Color(0xffb347);
  const hotColor = new THREE.Color(0xff5a32);
  const safeColor = new THREE.Color(0x4ade80);
  const cautionColor = new THREE.Color(0xfbbf24);
  const dangerColor = new THREE.Color(0xfb5b53);
  const whiteColor = new THREE.Color(0xffffff);

  scene.add(new THREE.HemisphereLight(0xccefff, 0x07111d, 1.12));
  const keyLight = new THREE.DirectionalLight(0xe8f7ff, 2.15);
  keyLight.position.set(-5, 8, 7);
  scene.add(keyLight);
  const rimLight = new THREE.DirectionalLight(0x4d7dff, 1.25);
  rimLight.position.set(6, 4, -6);
  scene.add(rimLight);
  const coreLight = new THREE.PointLight(0xff9f43, 3, 8, 2);
  coreLight.position.set(reactorX, .1, .5);
  root.add(coreLight);
  const coolantLight = new THREE.PointLight(0x36c9ff, 1.5, 8, 2);
  coolantLight.position.set(1.4, -.2, .7);
  root.add(coolantLight);

  const floor = new THREE.Mesh(new THREE.CylinderGeometry(4.15, 4.35, .16, 72), new THREE.MeshStandardMaterial({ color: 0x0a1724, metalness: .66, roughness: .44 }));
  floor.position.y = -2.55;
  root.add(floor);
  const floorRing = new THREE.Mesh(new THREE.TorusGeometry(4.02, .026, 8, 128), new THREE.MeshBasicMaterial({ color: 0x1d6078, transparent: true, opacity: .46 }));
  floorRing.rotation.x = Math.PI / 2;
  floorRing.position.y = -2.44;
  root.add(floorRing);
  const grid = new THREE.GridHelper(18, 36, 0x16455d, 0x0d293b);
  grid.position.y = -2.65;
  grid.material.transparent = true;
  grid.material.opacity = .2;
  root.add(grid);

  const vessel = new THREE.Group();
  vessel.position.x = reactorX;
  root.add(vessel);
  const shellGeometry = new THREE.CylinderGeometry(1.72, 1.82, 4.05, 56, 1, true, .34, Math.PI * 1.43);
  const shellMaterial = new THREE.MeshStandardMaterial({ color: 0x64879b, metalness: .74, roughness: .27, transparent: true, opacity: .15, side: THREE.DoubleSide, depthWrite: false });
  const shell = new THREE.Mesh(shellGeometry, shellMaterial);
  shell.rotation.y = -.14;
  shell.userData.ignorePick = true;
  vessel.add(shell);
  const shellEdges = new THREE.LineSegments(new THREE.EdgesGeometry(shellGeometry, 24), new THREE.LineBasicMaterial({ color: 0xa7d3e2, transparent: true, opacity: .24 }));
  shellEdges.rotation.copy(shell.rotation);
  shellEdges.userData.ignorePick = true;
  vessel.add(shellEdges);
  const flangeMaterial = new THREE.MeshStandardMaterial({ color: 0x7893a3, metalness: .82, roughness: .28 });
  [-2.02, 2.02].forEach(y => {
    const flange = new THREE.Mesh(new THREE.TorusGeometry(1.79, .105, 12, 72), flangeMaterial);
    flange.rotation.x = Math.PI / 2;
    flange.position.y = y;
    flange.userData.ignorePick = true;
    vessel.add(flange);
  });
  const boltGeometry = new THREE.CylinderGeometry(.052, .052, .12, 8);
  const boltMaterial = new THREE.MeshStandardMaterial({ color: 0xc0d4dc, metalness: .88, roughness: .22 });
  const detailInstance = new THREE.Object3D();
  const bolts = new THREE.InstancedMesh(boltGeometry, boltMaterial, 20);
  for (let i = 0; i < 20; i++){
    const angle = i / 20 * Math.PI * 2;
    detailInstance.position.set(Math.cos(angle) * 1.86, 2.08, Math.sin(angle) * 1.86);
    detailInstance.rotation.set(0, 0, 0);
    detailInstance.updateMatrix();
    bolts.setMatrixAt(i, detailInstance.matrix);
  }
  bolts.instanceMatrix.needsUpdate = true;
  bolts.userData.ignorePick = true;
  vessel.add(bolts);
  const ribs = new THREE.InstancedMesh(new THREE.BoxGeometry(.075, 3.75, .1), flangeMaterial, 6);
  for (let i = 0; i < 6; i++){
    const angle = .55 + i / 6 * Math.PI * 1.35;
    detailInstance.position.set(Math.cos(angle) * 1.79, 0, Math.sin(angle) * 1.79);
    detailInstance.rotation.set(0, -angle, 0);
    detailInstance.updateMatrix();
    ribs.setMatrixAt(i, detailInstance.matrix);
  }
  ribs.instanceMatrix.needsUpdate = true;
  ribs.userData.ignorePick = true;
  vessel.add(ribs);

  const core = new THREE.Group();
  core.position.x = reactorX;
  core.userData.partKey = 'core';
  root.add(core);
  const claddingMaterial = new THREE.MeshStandardMaterial({ color: 0x91a9b7, metalness: .8, roughness: .25 });
  const fuelMaterial = new THREE.MeshStandardMaterial({ color: 0xd88732, emissive: 0x7d2708, emissiveIntensity: 1.05, metalness: .2, roughness: .38 });
  const fuelGeometry = new THREE.CylinderGeometry(.098, .098, 2.46, 12);
  const fuelCoreGeometry = new THREE.CylinderGeometry(.066, .066, 2.2, 10);
  const fuelRods = new THREE.InstancedMesh(fuelGeometry, claddingMaterial, 25);
  const fuelCores = new THREE.InstancedMesh(fuelCoreGeometry, fuelMaterial, 25);
  const instance = new THREE.Object3D();
  let fuelIndex = 0;
  for (let row = 0; row < 5; row++){
    for (let column = 0; column < 5; column++){
      instance.position.set((column - 2) * .285, -.02, (row - 2) * .285);
      instance.updateMatrix();
      fuelRods.setMatrixAt(fuelIndex, instance.matrix);
      fuelCores.setMatrixAt(fuelIndex, instance.matrix);
      fuelIndex++;
    }
  }
  fuelRods.instanceMatrix.needsUpdate = true;
  fuelCores.instanceMatrix.needsUpdate = true;
  core.add(fuelRods, fuelCores);
  const supportMaterial = new THREE.MeshStandardMaterial({ color: 0x2b4353, metalness: .74, roughness: .36 });
  [-1.37, 1.37].forEach(y => {
    const plate = new THREE.Mesh(new THREE.CylinderGeometry(1.08, 1.08, .14, 40), supportMaterial);
    plate.position.y = y;
    core.add(plate);
  });
  const coreGlow = srSubjectGlowSprite(THREE, 0xff8c35, 3.9, .15);
  coreGlow.userData.ignorePick = true;
  core.add(coreGlow);
  const coreHit = new THREE.Mesh(new THREE.BoxGeometry(2.25, 2.95, 2.25), new THREE.MeshBasicMaterial({ transparent: true, opacity: 0, depthWrite: false, colorWrite: false }));
  coreHit.userData.partKey = 'core';
  core.add(coreHit);

  const decayCount = reducedMotion ? 34 : 76;
  const decayPositions = new Float32Array(decayCount * 3);
  const decayData = [];
  for (let i = 0; i < decayCount; i++){
    decayData.push({ angle: srRnd(i, 911) * Math.PI * 2, radius: .16 + srRnd(i, 912) * .72, phase: srRnd(i, 913), speed: .035 + srRnd(i, 914) * .055 });
  }
  const decayGeometry = new THREE.BufferGeometry();
  decayGeometry.setAttribute('position', new THREE.BufferAttribute(decayPositions, 3));
  const decayMaterial = new THREE.PointsMaterial({ color: 0xffc46b, size: .052, transparent: true, opacity: .68, blending: THREE.AdditiveBlending, depthWrite: false });
  const decayParticles = new THREE.Points(decayGeometry, decayMaterial);
  decayParticles.userData.ignorePick = true;
  core.add(decayParticles);
  const heatHaloMaterial = new THREE.MeshBasicMaterial({ color: 0xff8a38, transparent: true, opacity: .22, blending: THREE.AdditiveBlending, depthWrite: false });
  const heatHalos = [-1.48, 1.48].map(y => {
    const halo = new THREE.Mesh(new THREE.TorusGeometry(1.03, .026, 8, 96), heatHaloMaterial);
    halo.rotation.x = Math.PI / 2;
    halo.position.y = y;
    halo.userData.ignorePick = true;
    core.add(halo);
    return halo;
  });

  const coolant = new THREE.Group();
  coolant.userData.partKey = 'coolant';
  root.add(coolant);
  const coolantCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(-2.15, 1.14, .62),
    new THREE.Vector3(-2.93, .8, .28),
    new THREE.Vector3(-3.08, -.55, .04),
    new THREE.Vector3(-2.32, -1.62, .02),
    new THREE.Vector3(-.2, -1.83, .02),
    new THREE.Vector3(1.62, -1.48, .02),
    new THREE.Vector3(2.64, -.92, .02),
    new THREE.Vector3(2.72, .62, .02),
    new THREE.Vector3(1.72, 1.27, .24),
    new THREE.Vector3(-.12, 1.5, .5),
    new THREE.Vector3(-2.15, 1.14, .62)
  ], true, 'centripetal');
  const coolantMaterial = new THREE.MeshStandardMaterial({ color: 0x238fc2, emissive: 0x0b4c72, emissiveIntensity: .82, metalness: .34, roughness: .3, transparent: true, opacity: .72 });
  const pipe = new THREE.Mesh(new THREE.TubeGeometry(coolantCurve, 180, .074, 8, true), coolantMaterial);
  coolant.add(pipe);
  const pipeHighlight = new THREE.Mesh(new THREE.TubeGeometry(coolantCurve, 180, .021, 6, true), new THREE.MeshBasicMaterial({ color: 0x85e9ff, transparent: true, opacity: .38, blending: THREE.AdditiveBlending, depthWrite: false }));
  coolant.add(pipeHighlight);
  const flowCount = reducedMotion ? 66 : 138;
  const flowPositions = new Float32Array(flowCount * 3);
  const flowColors = new Float32Array(flowCount * 3);
  for (let i = 0; i < flowCount; i++){
    const mix = Math.pow(.5 + .5 * Math.sin(i / flowCount * Math.PI * 2), 2);
    const color = coolColor.clone().lerp(warmColor, mix * .76);
    flowColors.set([color.r, color.g, color.b], i * 3);
  }
  const flowGeometry = new THREE.BufferGeometry();
  flowGeometry.setAttribute('position', new THREE.BufferAttribute(flowPositions, 3));
  flowGeometry.setAttribute('color', new THREE.BufferAttribute(flowColors, 3));
  const flowMaterial = new THREE.PointsMaterial({ size: .062, vertexColors: true, transparent: true, opacity: .88, blending: THREE.AdditiveBlending, depthWrite: false });
  const flowParticles = new THREE.Points(flowGeometry, flowMaterial);
  flowParticles.userData.ignorePick = true;
  coolant.add(flowParticles);
  const flowPoint = new THREE.Vector3();

  const heat = new THREE.Group();
  heat.position.set(2.72, -.12, .02);
  heat.userData.partKey = 'heat';
  root.add(heat);
  const exchangerMaterial = new THREE.MeshStandardMaterial({ color: 0x5e7d8f, metalness: .78, roughness: .29 });
  const exchanger = new THREE.Mesh(new THREE.CylinderGeometry(.46, .46, 1.55, 32), exchangerMaterial);
  heat.add(exchanger);
  const finMaterial = new THREE.MeshStandardMaterial({ color: 0x8aa5b3, metalness: .76, roughness: .31 });
  const fins = new THREE.InstancedMesh(new THREE.TorusGeometry(.5, .026, 8, 36), finMaterial, 9);
  for (let i = 0; i < 9; i++){
    detailInstance.position.set(0, -.66 + i * .165, 0);
    detailInstance.rotation.set(Math.PI / 2, 0, 0);
    detailInstance.updateMatrix();
    fins.setMatrixAt(i, detailInstance.matrix);
  }
  fins.instanceMatrix.needsUpdate = true;
  heat.add(fins);
  const heatGlow = srSubjectGlowSprite(THREE, 0xff9c52, 2.25, .11);
  heatGlow.position.y = .15;
  heatGlow.userData.ignorePick = true;
  heat.add(heatGlow);
  const plumeCount = reducedMotion ? 22 : 48;
  const plumePositions = new Float32Array(plumeCount * 3);
  const plumeData = [];
  for (let i = 0; i < plumeCount; i++) plumeData.push({ phase: srRnd(i, 921), angle: srRnd(i, 922) * Math.PI * 2, radius: .08 + srRnd(i, 923) * .38, speed: .1 + srRnd(i, 924) * .16 });
  const plumeGeometry = new THREE.BufferGeometry();
  plumeGeometry.setAttribute('position', new THREE.BufferAttribute(plumePositions, 3));
  const plumeMaterial = new THREE.PointsMaterial({ color: 0xd9f4ff, size: .075, transparent: true, opacity: .22, blending: THREE.AdditiveBlending, depthWrite: false });
  const plume = new THREE.Points(plumeGeometry, plumeMaterial);
  plume.userData.ignorePick = true;
  heat.add(plume);

  const gauge = new THREE.Group();
  gauge.position.set(3.72, .12, -.82);
  gauge.rotation.y = -.34;
  root.add(gauge);
  const gaugePanel = new THREE.Mesh(new THREE.BoxGeometry(.64, 2.95, .08), new THREE.MeshStandardMaterial({ color: 0x102838, metalness: .5, roughness: .38, transparent: true, opacity: .78 }));
  gauge.add(gaugePanel);
  const gaugeTrack = new THREE.Mesh(new THREE.BoxGeometry(.17, 2.38, .055), new THREE.MeshBasicMaterial({ color: 0x17394a, transparent: true, opacity: .9 }));
  gaugeTrack.position.z = .07;
  gauge.add(gaugeTrack);
  const gaugeFillMaterial = new THREE.MeshBasicMaterial({ color: 0xffb347, transparent: true, opacity: .88 });
  const gaugeFill = new THREE.Mesh(new THREE.BoxGeometry(.17, 1, .06), gaugeFillMaterial);
  gaugeFill.position.z = .11;
  gauge.add(gaugeFill);
  const gaugeMarkerMaterial = new THREE.MeshBasicMaterial({ color: 0xfff1c7 });
  const gaugeMarker = new THREE.Mesh(new THREE.BoxGeometry(.36, .055, .075), gaugeMarkerMaterial);
  gaugeMarker.position.z = .15;
  gauge.add(gaugeMarker);
  const tickMaterial = new THREE.MeshBasicMaterial({ color: 0x7396a7, transparent: true, opacity: .72 });
  const ticks = new THREE.InstancedMesh(new THREE.BoxGeometry(.2, .018, .04), tickMaterial, 9);
  for (let i = 0; i < 9; i++){
    detailInstance.position.set(.25, -1.12 + i * .28, .08);
    detailInstance.rotation.set(0, 0, 0);
    detailInstance.scale.set(i % 2 ? .6 : 1, 1, 1);
    detailInstance.updateMatrix();
    ticks.setMatrixAt(i, detailInstance.matrix);
  }
  ticks.instanceMatrix.needsUpdate = true;
  gauge.add(ticks);
  const gaugeGlow = srSubjectGlowSprite(THREE, 0xff9c52, 1.6, .08);
  gaugeGlow.position.set(0, 0, -.1);
  gaugeGlow.userData.ignorePick = true;
  gauge.add(gaugeGlow);

  const safetyMaterial = new THREE.MeshStandardMaterial({ color: 0x4ade80, emissive: 0x16a36a, emissiveIntensity: 1.3, metalness: .25, roughness: .32 });
  const safetyRing = new THREE.Mesh(new THREE.TorusGeometry(3.55, .042, 10, 128), safetyMaterial);
  safetyRing.rotation.x = Math.PI / 2;
  safetyRing.position.y = -2.4;
  safetyRing.userData.ignorePick = true;
  root.add(safetyRing);

  const labels = () => [
    { key: 'core', point: new THREE.Vector3(reactorX - .62, .48, 1.02), label: ['Lõi phát nhiệt', 'Heat-producing core', '产热堆芯', '発熱炉心', '발열 노심', 'Cœur générateur de chaleur'] },
    { key: 'coolant', point: new THREE.Vector3(.1, -1.48, 1.04), label: ['Dòng làm mát', 'Coolant flow', '冷却流', '冷却流', '냉각 유량', 'Écoulement caloporteur'] },
    { key: 'heat', point: new THREE.Vector3(2.78, .92, .46), label: ['Nhiệt tỏa ra', 'Rejected heat', '排出的热量', '排出熱', '방출 열', 'Chaleur évacuée'] }
  ];

  function update(time, state, delta, controls){
    const t = time * .001;
    const values = state.displayParams || state.params || [];
    const decay = clamp(srNum(values[0], 7), 2, 15);
    const flow = clamp(srNum(values[1], .8), .2, 1.5);
    const progress = clamp(srNum(state.progress, 0), 0, 1);
    const rise = 850 * decay / (.5 + flow) * (1 - .15 * progress);
    const removal = 100 * flow / (.5 + decay / 10);
    const margin = 100 * (1 - decay / (10 * flow));
    const thermal = clamp((rise - 500) / 5000, 0, 1);
    const activity = clamp(decay / 15, 0, 1);
    const rejected = clamp(removal / 100, 0, 1);
    const pulse = .5 + .5 * Math.sin(t * (1.35 + activity * 1.15));
    const motion = reducedMotion ? .42 : 1;

    fuelMaterial.color.set(0xc77b32).lerp(hotColor, thermal * .72);
    fuelMaterial.emissive.set(0x6d2508).lerp(hotColor, thermal * .7);
    fuelMaterial.emissiveIntensity = .65 + activity * (1.45 + pulse * .36);
    coreLight.color.set(0xffa34d).lerp(hotColor, thermal * .76);
    coreLight.intensity = 1.1 + activity * (3.4 + pulse * 1.25);
    coreGlow.material.color.copy(coreLight.color);
    coreGlow.material.opacity = .06 + activity * (.17 + pulse * .055);
    const glowScale = 3.25 + activity * 1.35 + thermal * .55;
    coreGlow.scale.set(glowScale, glowScale, 1);
    heatHaloMaterial.opacity = .08 + activity * (.18 + pulse * .06);
    heatHalos.forEach((halo, index) => {
      const scale = 1 + pulse * .035 + Math.sin(t * .7 + index) * .012;
      halo.scale.set(scale, scale, 1);
    });

    decayData.forEach((particle, index) => {
      const phase = srFract(particle.phase + t * particle.speed * motion);
      const angle = particle.angle + t * .045 * motion;
      decayPositions[index * 3] = Math.cos(angle) * particle.radius;
      decayPositions[index * 3 + 1] = -1.12 + phase * 2.24;
      decayPositions[index * 3 + 2] = Math.sin(angle) * particle.radius;
    });
    decayGeometry.attributes.position.needsUpdate = true;
    decayMaterial.opacity = .32 + activity * (.34 + pulse * .12);
    decayMaterial.size = .038 + activity * .024;

    for (let i = 0; i < flowCount; i++){
      const phase = srFract(i / flowCount + t * (.025 + flow * .058) * motion);
      coolantCurve.getPointAt(phase, flowPoint);
      flowPositions[i * 3] = flowPoint.x;
      flowPositions[i * 3 + 1] = flowPoint.y;
      flowPositions[i * 3 + 2] = flowPoint.z;
    }
    flowGeometry.attributes.position.needsUpdate = true;
    flowMaterial.opacity = .24 + flow / 1.5 * .66;
    coolantMaterial.emissiveIntensity = .35 + flow * .42;
    coolantLight.intensity = .55 + flow * 1.25;
    pipeHighlight.material.opacity = .12 + flow / 1.5 * .32;

    plumeData.forEach((particle, index) => {
      const phase = srFract(particle.phase + t * particle.speed * motion * (.55 + rejected));
      const spread = particle.radius * (.35 + phase);
      plumePositions[index * 3] = Math.cos(particle.angle + t * .12) * spread;
      plumePositions[index * 3 + 1] = .74 + phase * 2.15;
      plumePositions[index * 3 + 2] = Math.sin(particle.angle + t * .12) * spread;
    });
    plumeGeometry.attributes.position.needsUpdate = true;
    plumeMaterial.opacity = .035 + rejected * (.24 + pulse * .045);
    heatGlow.material.color.set(0xff9c52).lerp(hotColor, thermal * .45);
    heatGlow.material.opacity = .025 + rejected * (.12 + pulse * .035);
    const heatScale = 1.7 + rejected * .85 + thermal * .35;
    heatGlow.scale.set(heatScale, heatScale, 1);

    const gaugeLevel = Math.max(.025, thermal);
    gaugeFill.scale.y = 2.38 * gaugeLevel;
    gaugeFill.position.y = -1.19 + 1.19 * gaugeLevel;
    gaugeFillMaterial.color.copy(coolColor).lerp(hotColor, thermal);
    gaugeMarker.position.y = -1.19 + 2.38 * thermal;
    gaugeMarkerMaterial.color.copy(gaugeFillMaterial.color).lerp(whiteColor, .55);
    gaugeGlow.material.color.copy(gaugeFillMaterial.color);
    gaugeGlow.material.opacity = .035 + thermal * .09;

    const statusColor = margin >= 15 ? safeColor : margin >= 0 ? cautionColor : dangerColor;
    safetyMaterial.color.copy(statusColor);
    safetyMaterial.emissive.copy(statusColor);
    safetyRing.scale.setScalar(1 + pulse * .006);

    root.updateMatrixWorld(true);
    highlighter.update();
    const aspect = camera.aspect || 1;
    const responsiveFit = aspect < .82 ? 1.62 : aspect < 1.15 ? 1.32 : 1;
    const focusFit = state.componentFocus ? .64 : 1;
    srSubjectCamera(THREE, camera, controls, 13.15 * controls.zoom * responsiveFit * focusFit);
  }

  function pick(clientX, clientY){
    const rect = renderer.domElement.getBoundingClientRect();
    if (rect.width < 2 || rect.height < 2) return '';
    const pointer = new THREE.Vector2((clientX - rect.left) / rect.width * 2 - 1, -(clientY - rect.top) / rect.height * 2 + 1);
    const raycaster = new THREE.Raycaster();
    raycaster.params.Points.threshold = .075;
    raycaster.params.Line.threshold = .045;
    raycaster.setFromCamera(pointer, camera);
    const hits = raycaster.intersectObjects(root.children, true);
    for (const hit of hits){
      let object = hit.object;
      while (object && object !== root){
        if (object.userData.ignorePick){ object = null; break; }
        if (object.userData.partKey) return object.userData.partKey;
        object = object.parent;
      }
    }
    return '';
  }

  return {
    scene, camera, renderer, update, labels, pick,
    setHighlight: key => highlighter.set(key),
    dispose: () => srDisposeSubjectScene(scene)
  };
}

function srBuildPassiveSafetyScene(THREE, lesson, sim){
  const scene = new THREE.Scene();
  scene.background = new THREE.Color(0x02080d);
  scene.fog = new THREE.FogExp2(0x02080d, .017);
  const camera = new THREE.PerspectiveCamera(42, 1, .1, 80);
  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: false, powerPreference: 'high-performance' });
  renderer.setPixelRatio(Math.min(2, window.devicePixelRatio || 1));
  renderer.outputEncoding = THREE.sRGBEncoding;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.18;
  const root = new THREE.Group();
  scene.add(root, camera);
  const highlighter = srSubjectHighlighter(THREE, scene, root);
  const reducedMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches || false;
  const coolColor = new THREE.Color(0x58dcff);
  const warmColor = new THREE.Color(0xffa347);
  const hotColor = new THREE.Color(0xff5d36);
  const safeColor = new THREE.Color(0x4ade80);
  const cautionColor = new THREE.Color(0xfbbf24);
  const dangerColor = new THREE.Color(0xfb5b53);
  const whiteColor = new THREE.Color(0xffffff);
  const yAxis = new THREE.Vector3(0, 1, 0);

  scene.add(new THREE.HemisphereLight(0xccefff, 0x07111d, 1.08));
  const keyLight = new THREE.DirectionalLight(0xe8f7ff, 2.05);
  keyLight.position.set(-5, 8, 7);
  scene.add(keyLight);
  const rimLight = new THREE.DirectionalLight(0x4d7dff, 1.18);
  rimLight.position.set(6, 4, -6);
  scene.add(rimLight);
  const heatLight = new THREE.PointLight(0xff9b46, 2.3, 8, 2);
  heatLight.position.set(-1.35, -.15, .65);
  root.add(heatLight);
  const radiatorLight = new THREE.PointLight(0x4ad9ff, 1.35, 7, 2);
  radiatorLight.position.set(1.65, .65, .65);
  root.add(radiatorLight);

  const floor = new THREE.Mesh(new THREE.CylinderGeometry(4.08, 4.26, .16, 72), new THREE.MeshStandardMaterial({ color: 0x0a1724, metalness: .66, roughness: .44 }));
  floor.position.y = -2.5;
  root.add(floor);
  const floorRing = new THREE.Mesh(new THREE.TorusGeometry(3.93, .026, 8, 128), new THREE.MeshBasicMaterial({ color: 0x1d6078, transparent: true, opacity: .46 }));
  floorRing.rotation.x = Math.PI / 2;
  floorRing.position.y = -2.39;
  root.add(floorRing);
  const grid = new THREE.GridHelper(18, 36, 0x16455d, 0x0d293b);
  grid.position.y = -2.6;
  grid.material.transparent = true;
  grid.material.opacity = .2;
  root.add(grid);

  const containment = new THREE.Group();
  containment.userData.partKey = 'containment';
  root.add(containment);
  const containmentMaterial = new THREE.MeshStandardMaterial({ color: 0x64879b, metalness: .38, roughness: .46, transparent: true, opacity: .105, side: THREE.DoubleSide, depthWrite: false });
  const wallGeometry = new THREE.CylinderGeometry(3.26, 3.38, 4.3, 64, 1, true, .25, Math.PI * 1.46);
  const wall = new THREE.Mesh(wallGeometry, containmentMaterial);
  wall.rotation.y = -.12;
  wall.userData.ignorePick = true;
  containment.add(wall);
  const domeGeometry = new THREE.SphereGeometry(3.26, 48, 16, 0, Math.PI * 2, 0, Math.PI / 2);
  const dome = new THREE.Mesh(domeGeometry, containmentMaterial);
  dome.position.y = 2.15;
  dome.scale.y = .38;
  dome.userData.ignorePick = true;
  containment.add(dome);
  const structureMaterial = new THREE.MeshStandardMaterial({ color: 0x6f8d9e, metalness: .72, roughness: .32 });
  const containmentRing = new THREE.Mesh(new THREE.TorusGeometry(3.35, .085, 10, 96), structureMaterial);
  containmentRing.rotation.x = Math.PI / 2;
  containmentRing.position.y = -2.15;
  containment.add(containmentRing);
  const crownRing = new THREE.Mesh(new THREE.TorusGeometry(3.27, .055, 8, 96), structureMaterial);
  crownRing.rotation.x = Math.PI / 2;
  crownRing.position.y = 2.15;
  containment.add(crownRing);
  const sidePanelGeometry = new THREE.BoxGeometry(.18, 3.95, 1.05);
  [-1, 1].forEach(side => {
    const panel = new THREE.Mesh(sidePanelGeometry, structureMaterial);
    panel.position.set(side * 3.28, -.08, -.45);
    containment.add(panel);
  });
  const ribs = new THREE.InstancedMesh(new THREE.BoxGeometry(.065, 4.08, .085), structureMaterial, 10);
  const instance = new THREE.Object3D();
  for (let i = 0; i < 10; i++){
    const angle = .38 + i / 10 * Math.PI * 1.5;
    instance.position.set(Math.cos(angle) * 3.3, -.04, Math.sin(angle) * 3.3);
    instance.rotation.set(0, -angle, 0);
    instance.updateMatrix();
    ribs.setMatrixAt(i, instance.matrix);
  }
  ribs.instanceMatrix.needsUpdate = true;
  containment.add(ribs);
  const containmentEdge = new THREE.LineSegments(new THREE.EdgesGeometry(wallGeometry, 28), new THREE.LineBasicMaterial({ color: 0xb2d8e5, transparent: true, opacity: .2 }));
  containmentEdge.rotation.copy(wall.rotation);
  containmentEdge.userData.ignorePick = true;
  containment.add(containmentEdge);

  const core = new THREE.Group();
  core.position.set(-1.35, -.35, .05);
  core.userData.partKey = 'core';
  root.add(core);
  const vesselMaterial = new THREE.MeshStandardMaterial({ color: 0x7695a7, metalness: .76, roughness: .28, transparent: true, opacity: .18, side: THREE.DoubleSide, depthWrite: false });
  const sourceVessel = new THREE.Mesh(new THREE.CylinderGeometry(1.12, 1.2, 2.65, 48, 1, true), vesselMaterial);
  core.add(sourceVessel);
  const flangeMaterial = new THREE.MeshStandardMaterial({ color: 0x8da8b6, metalness: .82, roughness: .26 });
  [-1.32, 1.32].forEach(y => {
    const flange = new THREE.Mesh(new THREE.TorusGeometry(1.17, .09, 10, 64), flangeMaterial);
    flange.rotation.x = Math.PI / 2;
    flange.position.y = y;
    core.add(flange);
  });
  const heatMaterial = new THREE.MeshStandardMaterial({ color: 0xd77b32, emissive: 0x7d2708, emissiveIntensity: 1.05, metalness: .22, roughness: .38 });
  const heatCore = new THREE.Mesh(new THREE.CylinderGeometry(.58, .64, 2.12, 32), heatMaterial);
  core.add(heatCore);
  const rodMaterial = new THREE.MeshStandardMaterial({ color: 0x9eb3be, metalness: .8, roughness: .24 });
  const sourceRods = new THREE.InstancedMesh(new THREE.CylinderGeometry(.052, .052, 2.2, 10), rodMaterial, 16);
  let rodIndex = 0;
  for (let ring = 0; ring < 2; ring++){
    const count = ring === 0 ? 6 : 10;
    const radius = ring === 0 ? .42 : .78;
    for (let i = 0; i < count; i++){
      const angle = i / count * Math.PI * 2 + ring * .24;
      instance.position.set(Math.cos(angle) * radius, 0, Math.sin(angle) * radius);
      instance.rotation.set(0, 0, 0);
      instance.scale.set(1, 1, 1);
      instance.updateMatrix();
      sourceRods.setMatrixAt(rodIndex++, instance.matrix);
    }
  }
  sourceRods.instanceMatrix.needsUpdate = true;
  core.add(sourceRods);
  const sourceHit = new THREE.Mesh(new THREE.BoxGeometry(2.35, 2.9, 2.35), new THREE.MeshBasicMaterial({ transparent: true, opacity: 0, depthWrite: false, colorWrite: false }));
  core.add(sourceHit);
  const coreGlow = srSubjectGlowSprite(THREE, 0xff8c35, 3.4, .15);
  coreGlow.userData.ignorePick = true;
  core.add(coreGlow);
  const haloMaterial = new THREE.MeshBasicMaterial({ color: 0xff9a45, transparent: true, opacity: .22, blending: THREE.AdditiveBlending, depthWrite: false });
  const halos = [-1.18, 1.18].map(y => {
    const halo = new THREE.Mesh(new THREE.TorusGeometry(.91, .025, 8, 72), haloMaterial);
    halo.rotation.x = Math.PI / 2;
    halo.position.y = y;
    halo.userData.ignorePick = true;
    core.add(halo);
    return halo;
  });
  const heatCount = reducedMotion ? 36 : 78;
  const heatPositions = new Float32Array(heatCount * 3);
  const heatData = [];
  for (let i = 0; i < heatCount; i++) heatData.push({ phase: srRnd(i, 930), angle: srRnd(i, 931) * Math.PI * 2, radius: .12 + srRnd(i, 932) * .56, speed: .045 + srRnd(i, 933) * .08 });
  const heatGeometry = new THREE.BufferGeometry();
  heatGeometry.setAttribute('position', new THREE.BufferAttribute(heatPositions, 3));
  const heatParticleMaterial = new THREE.PointsMaterial({ color: 0xffc46b, size: .052, transparent: true, opacity: .68, blending: THREE.AdditiveBlending, depthWrite: false });
  const heatParticles = new THREE.Points(heatGeometry, heatParticleMaterial);
  heatParticles.userData.ignorePick = true;
  core.add(heatParticles);

  const cooling = new THREE.Group();
  cooling.userData.partKey = 'cooling';
  root.add(cooling);
  const hotCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(-1.35, .98, .05),
    new THREE.Vector3(-1.25, 1.45, .12),
    new THREE.Vector3(-.42, 1.92, .18),
    new THREE.Vector3(.72, 1.86, .18),
    new THREE.Vector3(1.65, 1.34, .15)
  ], false, 'centripetal');
  const coldCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(1.65, -.44, .15),
    new THREE.Vector3(1.34, -1.14, .18),
    new THREE.Vector3(.42, -1.55, .18),
    new THREE.Vector3(-.82, -1.42, .18),
    new THREE.Vector3(-1.35, -1.64, .05)
  ], false, 'centripetal');
  const hotPipeMaterial = new THREE.MeshStandardMaterial({ color: 0xb56b32, emissive: 0x6e2f0b, emissiveIntensity: .78, metalness: .48, roughness: .3 });
  const coldPipeMaterial = new THREE.MeshStandardMaterial({ color: 0x237eaa, emissive: 0x0b4b6b, emissiveIntensity: .72, metalness: .48, roughness: .3 });
  cooling.add(new THREE.Mesh(new THREE.TubeGeometry(hotCurve, 92, .085, 9, false), hotPipeMaterial));
  cooling.add(new THREE.Mesh(new THREE.TubeGeometry(coldCurve, 92, .085, 9, false), coldPipeMaterial));
  const reservoir = new THREE.Group();
  reservoir.position.set(-1.3, 1.7, -.62);
  cooling.add(reservoir);
  const reservoirShell = new THREE.Mesh(new THREE.CylinderGeometry(.52, .56, .82, 32, 1, true), new THREE.MeshStandardMaterial({ color: 0x7c99a8, metalness: .68, roughness: .3, transparent: true, opacity: .3, side: THREE.DoubleSide, depthWrite: false }));
  reservoir.add(reservoirShell);
  const reservoirWater = new THREE.Mesh(new THREE.CylinderGeometry(.44, .46, .58, 28), new THREE.MeshStandardMaterial({ color: 0x3cc9ee, emissive: 0x0b5d7a, emissiveIntensity: .72, metalness: .12, roughness: .22, transparent: true, opacity: .72 }));
  reservoirWater.position.y = -.07;
  reservoir.add(reservoirWater);
  [-.41, .41].forEach(y => {
    const cap = new THREE.Mesh(new THREE.CylinderGeometry(.58, .58, .075, 32), flangeMaterial);
    cap.position.y = y;
    reservoir.add(cap);
  });
  const gravityCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(-1.3, 1.28, -.62),
    new THREE.Vector3(-1.28, 1.08, -.46),
    new THREE.Vector3(-1.35, .95, -.18),
    new THREE.Vector3(-1.35, .91, .05)
  ], false, 'centripetal');
  cooling.add(new THREE.Mesh(new THREE.TubeGeometry(gravityCurve, 42, .047, 7, false), coldPipeMaterial));
  const dropCount = reducedMotion ? 10 : 20;
  const dropPositions = new Float32Array(dropCount * 3);
  const dropGeometry = new THREE.BufferGeometry();
  dropGeometry.setAttribute('position', new THREE.BufferAttribute(dropPositions, 3));
  const dropMaterial = new THREE.PointsMaterial({ color: 0x8eeaff, size: .06, transparent: true, opacity: .82, blending: THREE.AdditiveBlending, depthWrite: false });
  const drops = new THREE.Points(dropGeometry, dropMaterial);
  drops.userData.ignorePick = true;
  cooling.add(drops);

  const flowCount = reducedMotion ? 52 : 112;
  const hotPositions = new Float32Array(flowCount * 3);
  const coldPositions = new Float32Array(flowCount * 3);
  const hotGeometry = new THREE.BufferGeometry();
  const coldGeometry = new THREE.BufferGeometry();
  hotGeometry.setAttribute('position', new THREE.BufferAttribute(hotPositions, 3));
  coldGeometry.setAttribute('position', new THREE.BufferAttribute(coldPositions, 3));
  const hotParticleMaterial = new THREE.PointsMaterial({ color: 0xffad52, size: .065, transparent: true, opacity: .8, blending: THREE.AdditiveBlending, depthWrite: false });
  const coldParticleMaterial = new THREE.PointsMaterial({ color: 0x78e7ff, size: .065, transparent: true, opacity: .8, blending: THREE.AdditiveBlending, depthWrite: false });
  const hotParticles = new THREE.Points(hotGeometry, hotParticleMaterial);
  const coldParticles = new THREE.Points(coldGeometry, coldParticleMaterial);
  hotParticles.userData.ignorePick = true;
  coldParticles.userData.ignorePick = true;
  cooling.add(hotParticles, coldParticles);
  const arrowCount = reducedMotion ? 4 : 7;
  const arrowGeometry = new THREE.ConeGeometry(.075, .23, 7);
  const arrowMaterial = new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: .64 });
  const hotArrows = new THREE.InstancedMesh(arrowGeometry, arrowMaterial, arrowCount);
  const coldArrows = new THREE.InstancedMesh(arrowGeometry, arrowMaterial, arrowCount);
  hotArrows.userData.ignorePick = true;
  coldArrows.userData.ignorePick = true;
  for (let i = 0; i < arrowCount; i++){
    hotArrows.setColorAt(i, warmColor);
    coldArrows.setColorAt(i, coolColor);
  }
  cooling.add(hotArrows, coldArrows);
  const flowPoint = new THREE.Vector3();
  const flowTangent = new THREE.Vector3();
  const arrowQuaternion = new THREE.Quaternion();

  const radiator = new THREE.Group();
  radiator.position.set(1.65, .45, .15);
  cooling.add(radiator);
  const radiatorMaterial = new THREE.MeshStandardMaterial({ color: 0x7295a6, metalness: .76, roughness: .3 });
  const finMaterial = new THREE.MeshStandardMaterial({ color: 0x8eacba, metalness: .74, roughness: .32 });
  const fins = new THREE.InstancedMesh(new THREE.BoxGeometry(.075, 1.72, .72), finMaterial, 11);
  for (let i = 0; i < 11; i++){
    instance.position.set((i - 5) * .095, 0, 0);
    instance.rotation.set(0, 0, 0);
    instance.scale.set(1, 1, 1);
    instance.updateMatrix();
    fins.setMatrixAt(i, instance.matrix);
  }
  fins.instanceMatrix.needsUpdate = true;
  radiator.add(fins);
  [-.9, .9].forEach(y => {
    const rail = new THREE.Mesh(new THREE.BoxGeometry(1.18, .09, .82), radiatorMaterial);
    rail.position.y = y;
    radiator.add(rail);
  });
  const radiatorGlow = srSubjectGlowSprite(THREE, 0x4ad9ff, 2.35, .1);
  radiatorGlow.position.y = .12;
  radiatorGlow.userData.ignorePick = true;
  radiator.add(radiatorGlow);
  const plumeCount = reducedMotion ? 20 : 44;
  const plumePositions = new Float32Array(plumeCount * 3);
  const plumeData = [];
  for (let i = 0; i < plumeCount; i++) plumeData.push({ phase: srRnd(i, 940), angle: srRnd(i, 941) * Math.PI * 2, radius: .08 + srRnd(i, 942) * .43, speed: .09 + srRnd(i, 943) * .14 });
  const plumeGeometry = new THREE.BufferGeometry();
  plumeGeometry.setAttribute('position', new THREE.BufferAttribute(plumePositions, 3));
  const plumeMaterial = new THREE.PointsMaterial({ color: 0xd9f4ff, size: .07, transparent: true, opacity: .22, blending: THREE.AdditiveBlending, depthWrite: false });
  const plume = new THREE.Points(plumeGeometry, plumeMaterial);
  plume.position.set(1.65, 1.35, .15);
  plume.userData.ignorePick = true;
  cooling.add(plume);

  const statusMaterial = new THREE.MeshStandardMaterial({ color: 0xfbbf24, emissive: 0xa66a08, emissiveIntensity: 1.15, metalness: .24, roughness: .32 });
  const statusRing = new THREE.Mesh(new THREE.TorusGeometry(3.6, .04, 9, 128), statusMaterial);
  statusRing.rotation.x = Math.PI / 2;
  statusRing.position.y = -2.36;
  statusRing.userData.ignorePick = true;
  root.add(statusRing);
  const removalTrack = new THREE.Mesh(new THREE.BoxGeometry(2.1, .07, .08), new THREE.MeshBasicMaterial({ color: 0x17394a, transparent: true, opacity: .8 }));
  removalTrack.position.set(-1.35, -2.22, 1.62);
  root.add(removalTrack);
  const removalMaterial = new THREE.MeshBasicMaterial({ color: 0x5cdfff, transparent: true, opacity: .88 });
  const removalBar = new THREE.Mesh(new THREE.BoxGeometry(2.1, .075, .095), removalMaterial);
  removalBar.position.set(-1.35, -2.22, 1.66);
  root.add(removalBar);

  const labels = () => [
    { key: 'core', point: new THREE.Vector3(-1.95, .35, 1.04), label: ['Nhiệt dư', 'Decay heat', '余热', '崩壊熱', '잔열', 'Chaleur de décroissance'] },
    { key: 'cooling', point: new THREE.Vector3(.35, -1.46, 1.08), label: ['Làm mát thụ động', 'Passive cooling', '非能动冷却', '自然冷却', '피동 냉각', 'Refroidissement passif'] },
    { key: 'containment', point: new THREE.Vector3(2.72, 1.68, .62), label: ['Hệ chứa', 'Containment', '安全壳', '格納容器', '격납용기', 'Enceinte de confinement'] }
  ];

  function update(time, state, delta, controls){
    const t = time * .001;
    const values = state.displayParams || state.params || [];
    const load = clamp(srNum(values[0], 1), .2, 2);
    const circulation = clamp(srNum(values[1], .8), .2, 1.5);
    const progress = clamp(srNum(state.progress, 0), 0, 1);
    const removed = 100 * circulation / (.5 + load);
    const peak = 450 * load / (.4 + circulation) * (1 - .2 * progress);
    const safeTime = 30 * (.4 + load) / circulation;
    const removal = clamp(removed / 100, 0, 1);
    const thermal = clamp((peak - 100) / 700, 0, 1);
    const safeScore = clamp(1 - safeTime / 180, 0, 1);
    const activity = clamp(load / 2, 0, 1);
    const pulse = .5 + .5 * Math.sin(t * (1.25 + activity * 1.2));
    const motion = reducedMotion ? .42 : 1;

    heatMaterial.color.set(0xc77b32).lerp(hotColor, thermal * .7);
    heatMaterial.emissive.set(0x6d2508).lerp(hotColor, thermal * .68);
    heatMaterial.emissiveIntensity = .6 + activity * (1.45 + pulse * .34);
    heatLight.color.set(0xffa34d).lerp(hotColor, thermal * .7);
    heatLight.intensity = .9 + activity * (2.8 + pulse * 1.1);
    coreGlow.material.color.copy(heatLight.color);
    coreGlow.material.opacity = .055 + activity * (.17 + pulse * .05);
    const glowScale = 3.05 + activity * .95 + thermal * .45;
    coreGlow.scale.set(glowScale, glowScale, 1);
    haloMaterial.opacity = .07 + activity * (.18 + pulse * .055);
    halos.forEach((halo, index) => {
      const scale = 1 + pulse * .032 + Math.sin(t * .7 + index) * .01;
      halo.scale.set(scale, scale, 1);
    });
    heatData.forEach((particle, index) => {
      const phase = srFract(particle.phase + t * particle.speed * motion * (.55 + activity));
      const angle = particle.angle + t * .04 * motion;
      heatPositions[index * 3] = Math.cos(angle) * particle.radius;
      heatPositions[index * 3 + 1] = -1.06 + phase * 2.12;
      heatPositions[index * 3 + 2] = Math.sin(angle) * particle.radius;
    });
    heatGeometry.attributes.position.needsUpdate = true;
    heatParticleMaterial.opacity = .28 + activity * (.34 + pulse * .1);
    heatParticleMaterial.size = .037 + activity * .023;

    const flowSpeed = (.018 + circulation * .052) * (.72 + removal * .45) * motion;
    for (let i = 0; i < flowCount; i++){
      const phase = srFract(i / flowCount + t * flowSpeed);
      hotCurve.getPointAt(phase, flowPoint);
      hotPositions[i * 3] = flowPoint.x;
      hotPositions[i * 3 + 1] = flowPoint.y;
      hotPositions[i * 3 + 2] = flowPoint.z;
      coldCurve.getPointAt(srFract(i / flowCount + .5 + t * flowSpeed), flowPoint);
      coldPositions[i * 3] = flowPoint.x;
      coldPositions[i * 3 + 1] = flowPoint.y;
      coldPositions[i * 3 + 2] = flowPoint.z;
    }
    hotGeometry.attributes.position.needsUpdate = true;
    coldGeometry.attributes.position.needsUpdate = true;
    hotParticleMaterial.opacity = .28 + circulation / 1.5 * (.5 + pulse * .06);
    coldParticleMaterial.opacity = .28 + circulation / 1.5 * (.5 - pulse * .035);
    hotPipeMaterial.emissiveIntensity = .35 + thermal * .65;
    coldPipeMaterial.emissiveIntensity = .34 + removal * .55;
    for (let i = 0; i < arrowCount; i++){
      const hotPhase = srFract(i / arrowCount + t * flowSpeed * .82);
      hotCurve.getPointAt(hotPhase, flowPoint);
      hotCurve.getTangentAt(hotPhase, flowTangent);
      arrowQuaternion.setFromUnitVectors(yAxis, flowTangent.normalize());
      instance.position.copy(flowPoint);
      instance.quaternion.copy(arrowQuaternion);
      instance.scale.set(1, 1, 1);
      instance.updateMatrix();
      hotArrows.setMatrixAt(i, instance.matrix);
      const coldPhase = srFract(i / arrowCount + .35 + t * flowSpeed * .82);
      coldCurve.getPointAt(coldPhase, flowPoint);
      coldCurve.getTangentAt(coldPhase, flowTangent);
      arrowQuaternion.setFromUnitVectors(yAxis, flowTangent.normalize());
      instance.position.copy(flowPoint);
      instance.quaternion.copy(arrowQuaternion);
      instance.updateMatrix();
      coldArrows.setMatrixAt(i, instance.matrix);
    }
    hotArrows.instanceMatrix.needsUpdate = true;
    coldArrows.instanceMatrix.needsUpdate = true;
    arrowMaterial.opacity = .25 + circulation / 1.5 * .5;

    for (let i = 0; i < dropCount; i++){
      const phase = srFract(i / dropCount + t * (.09 + circulation * .035) * motion);
      gravityCurve.getPointAt(phase, flowPoint);
      dropPositions[i * 3] = flowPoint.x;
      dropPositions[i * 3 + 1] = flowPoint.y;
      dropPositions[i * 3 + 2] = flowPoint.z;
    }
    dropGeometry.attributes.position.needsUpdate = true;
    dropMaterial.opacity = .25 + circulation / 1.5 * .62;
    reservoirWater.scale.y = .88 + circulation / 1.5 * .12 + Math.sin(t * .6) * .008 * motion;

    plumeData.forEach((particle, index) => {
      const phase = srFract(particle.phase + t * particle.speed * motion * (.55 + removal));
      const spread = particle.radius * (.35 + phase);
      plumePositions[index * 3] = Math.cos(particle.angle + t * .1) * spread;
      plumePositions[index * 3 + 1] = phase * 1.9;
      plumePositions[index * 3 + 2] = Math.sin(particle.angle + t * .1) * spread;
    });
    plumeGeometry.attributes.position.needsUpdate = true;
    plumeMaterial.opacity = .025 + removal * (.23 + pulse * .04);
    radiatorGlow.material.opacity = .025 + removal * (.13 + pulse * .035);
    radiatorLight.intensity = .5 + removal * 1.55;

    const statusColor = safeScore >= .62 ? safeColor : safeScore >= .28 ? cautionColor : dangerColor;
    statusMaterial.color.copy(statusColor);
    statusMaterial.emissive.copy(statusColor);
    statusRing.scale.setScalar(1 + pulse * .006);
    removalBar.scale.x = Math.max(.025, removal);
    removalBar.position.x = -1.35 - 1.05 * (1 - removalBar.scale.x);
    removalMaterial.color.copy(coolColor).lerp(safeColor, safeScore * .5);

    root.updateMatrixWorld(true);
    highlighter.update();
    const aspect = camera.aspect || 1;
    const responsiveFit = aspect < .82 ? 1.62 : aspect < 1.15 ? 1.32 : 1;
    const focusFit = state.componentFocus ? .64 : 1;
    srSubjectCamera(THREE, camera, controls, 13.55 * controls.zoom * responsiveFit * focusFit);
  }

  function pick(clientX, clientY){
    const rect = renderer.domElement.getBoundingClientRect();
    if (rect.width < 2 || rect.height < 2) return '';
    const pointer = new THREE.Vector2((clientX - rect.left) / rect.width * 2 - 1, -(clientY - rect.top) / rect.height * 2 + 1);
    const raycaster = new THREE.Raycaster();
    raycaster.params.Points.threshold = .075;
    raycaster.params.Line.threshold = .045;
    raycaster.setFromCamera(pointer, camera);
    const hits = raycaster.intersectObjects(root.children, true);
    for (const hit of hits){
      let object = hit.object;
      while (object && object !== root){
        if (object.userData.ignorePick){ object = null; break; }
        if (object.userData.partKey) return object.userData.partKey;
        object = object.parent;
      }
    }
    return '';
  }

  return {
    scene, camera, renderer, update, labels, pick,
    setHighlight: key => highlighter.set(key),
    dispose: () => srDisposeSubjectScene(scene)
  };
}

function srBuildNeutronModerationScene(THREE, lesson, sim){
  const scene = new THREE.Scene();
  scene.background = new THREE.Color(0x02070d);
  scene.fog = new THREE.FogExp2(0x02070d, .017);
  const camera = new THREE.PerspectiveCamera(42, 1, .1, 80);
  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: false, powerPreference: 'high-performance' });
  renderer.setPixelRatio(Math.min(2, window.devicePixelRatio || 1));
  renderer.outputEncoding = THREE.sRGBEncoding;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.22;
  const root = new THREE.Group();
  scene.add(root, camera);
  const highlighter = srSubjectHighlighter(THREE, scene, root);
  const reducedMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches || false;
  const fastColor = new THREE.Color(0xffc35c);
  const middleColor = new THREE.Color(0xb398ff);
  const thermalColor = new THREE.Color(0x58dcff);
  const whiteColor = new THREE.Color(0xffffff);
  const darkColor = new THREE.Color(0x071522);

  scene.add(new THREE.HemisphereLight(0xccefff, 0x07111d, 1.08));
  const keyLight = new THREE.DirectionalLight(0xe8f7ff, 2.15);
  keyLight.position.set(-5, 8, 7);
  scene.add(keyLight);
  const rimLight = new THREE.DirectionalLight(0x4d7dff, 1.22);
  rimLight.position.set(6, 4, -6);
  scene.add(rimLight);
  const beamLight = new THREE.PointLight(0xffb84d, 2.1, 8, 2);
  beamLight.position.set(-2.8, .25, 1);
  root.add(beamLight);
  const sensorLight = new THREE.PointLight(0x55dfff, 1.8, 7, 2);
  sensorLight.position.set(3.15, .25, .8);
  root.add(sensorLight);

  const floor = new THREE.Mesh(new THREE.CylinderGeometry(4.75, 4.94, .16, 72), new THREE.MeshStandardMaterial({ color: 0x0a1724, metalness: .66, roughness: .44 }));
  floor.position.y = -2.62;
  root.add(floor);
  const floorRing = new THREE.Mesh(new THREE.TorusGeometry(4.58, .026, 8, 128), new THREE.MeshBasicMaterial({ color: 0x1d6078, transparent: true, opacity: .46 }));
  floorRing.rotation.x = Math.PI / 2;
  floorRing.position.y = -2.51;
  root.add(floorRing);
  const grid = new THREE.GridHelper(20, 40, 0x16455d, 0x0d293b);
  grid.position.y = -2.71;
  grid.material.transparent = true;
  grid.material.opacity = .2;
  root.add(grid);

  const metalMaterial = new THREE.MeshStandardMaterial({ color: 0x7895a6, metalness: .82, roughness: .27 });
  const darkMetalMaterial = new THREE.MeshStandardMaterial({ color: 0x2d4858, metalness: .74, roughness: .34 });
  const instance = new THREE.Object3D();

  const source = new THREE.Group();
  source.position.set(-3.82, .25, 0);
  source.userData.partKey = 'fast';
  root.add(source);
  const sourceBody = new THREE.Mesh(new THREE.CylinderGeometry(.55, .62, 1.18, 40), metalMaterial);
  sourceBody.rotation.z = Math.PI / 2;
  source.add(sourceBody);
  const sourceCoreMaterial = new THREE.MeshStandardMaterial({ color: 0xffc35c, emissive: 0xff8b22, emissiveIntensity: 1.4, metalness: .18, roughness: .26 });
  const sourceCore = new THREE.Mesh(new THREE.CylinderGeometry(.31, .35, 1.3, 32), sourceCoreMaterial);
  sourceCore.rotation.z = Math.PI / 2;
  source.add(sourceCore);
  [-.62, -.3, .3, .62].forEach((x, index) => {
    const ring = new THREE.Mesh(new THREE.TorusGeometry(.64, index === 0 || index === 3 ? .085 : .045, 10, 48), index === 0 || index === 3 ? metalMaterial : darkMetalMaterial);
    ring.rotation.y = Math.PI / 2;
    ring.position.x = x;
    source.add(ring);
  });
  const aperture = new THREE.Mesh(new THREE.TorusGeometry(.27, .055, 10, 40), new THREE.MeshBasicMaterial({ color: 0xffe2a3, transparent: true, opacity: .9 }));
  aperture.rotation.y = Math.PI / 2;
  aperture.position.x = .69;
  source.add(aperture);
  const sourceHit = new THREE.Mesh(new THREE.BoxGeometry(1.75, 1.45, 1.45), new THREE.MeshBasicMaterial({ transparent: true, opacity: 0, depthWrite: false, colorWrite: false }));
  source.add(sourceHit);
  const sourceGlow = srSubjectGlowSprite(THREE, 0xffb84d, 2.1, .17);
  sourceGlow.position.x = .5;
  sourceGlow.userData.ignorePick = true;
  source.add(sourceGlow);
  [-.75, .75].forEach(x => {
    const foot = new THREE.Mesh(new THREE.BoxGeometry(.22, 2.33, .18), darkMetalMaterial);
    foot.position.set(x, -1.515, 0);
    source.add(foot);
    const pad = new THREE.Mesh(new THREE.BoxGeometry(.55, .12, .8), darkMetalMaterial);
    pad.position.set(x, -2.73, 0);
    source.add(pad);
  });

  const moderator = new THREE.Group();
  moderator.position.set(0, .25, 0);
  moderator.userData.partKey = 'moderator';
  root.add(moderator);
  const slabGeometry = new THREE.BoxGeometry(4.35, 2.7, 2.55);
  const slabMaterial = new THREE.MeshStandardMaterial({ color: 0x4b9aa9, emissive: 0x0d3543, emissiveIntensity: .45, metalness: .08, roughness: .38, transparent: true, opacity: .045, side: THREE.DoubleSide, depthWrite: false });
  const slab = new THREE.Mesh(slabGeometry, slabMaterial);
  slab.userData.ignorePick = true;
  moderator.add(slab);
  const slabEdges = new THREE.LineSegments(new THREE.EdgesGeometry(slabGeometry), new THREE.LineBasicMaterial({ color: 0x78d8e8, transparent: true, opacity: .44 }));
  moderator.add(slabEdges);
  const cornerGeometry = new THREE.BoxGeometry(.07, 2.75, .07);
  const corners = new THREE.InstancedMesh(cornerGeometry, darkMetalMaterial, 4);
  let cornerIndex = 0;
  [-1, 1].forEach(x => [-1, 1].forEach(z => {
    instance.position.set(x * 2.16, 0, z * 1.26);
    instance.rotation.set(0, 0, 0);
    instance.scale.set(1, 1, 1);
    instance.updateMatrix();
    corners.setMatrixAt(cornerIndex++, instance.matrix);
  }));
  corners.instanceMatrix.needsUpdate = true;
  moderator.add(corners);
  const edgeRailGeometry = new THREE.BoxGeometry(4.4, .055, .055);
  const edgeRails = new THREE.InstancedMesh(edgeRailGeometry, metalMaterial, 4);
  [-1, 1].forEach((side, index) => {
    instance.position.set(0, side * 1.34, index ? -1.27 : 1.27);
    instance.rotation.set(0, 0, 0);
    instance.scale.set(1, 1, 1);
    instance.updateMatrix();
    edgeRails.setMatrixAt(index, instance.matrix);
    instance.position.set(side * 2.17, 0, 0);
    instance.rotation.set(0, 0, 0);
    instance.updateMatrix();
    edgeRails.setMatrixAt(index + 2, instance.matrix);
  });
  edgeRails.instanceMatrix.needsUpdate = true;
  moderator.add(edgeRails);
  const pedestals = new THREE.InstancedMesh(new THREE.BoxGeometry(.16, 1.44, .16), darkMetalMaterial, 4);
  let pedestalIndex = 0;
  [-1, 1].forEach(x => [-1, 1].forEach(z => {
    instance.position.set(x * 2.16, -2.07, z * 1.26);
    instance.rotation.set(0, 0, 0);
    instance.scale.set(1, 1, 1);
    instance.updateMatrix();
    pedestals.setMatrixAt(pedestalIndex++, instance.matrix);
  }));
  pedestals.instanceMatrix.needsUpdate = true;
  moderator.add(pedestals);

  const nucleusCells = [];
  for (let ix = 0; ix < 7; ix++){
    for (let iy = 0; iy < 5; iy++){
      for (let iz = 0; iz < 5; iz++){
        nucleusCells.push(new THREE.Vector3((ix - 3) * .6, (iy - 2) * .5, (iz - 2) * .5));
      }
    }
  }
  const nucleusMaterial = new THREE.MeshStandardMaterial({ color: 0x8bd8c5, emissive: 0x1b675b, emissiveIntensity: .7, metalness: .18, roughness: .32 });
  const nuclei = new THREE.InstancedMesh(new THREE.IcosahedronGeometry(.2, 2), nucleusMaterial, nucleusCells.length);
  const nucleusColors = [new THREE.Color(0x8bd8c5), new THREE.Color(0x70c9dc), new THREE.Color(0x9cbfd3)];
  nucleusCells.forEach((position, index) => {
    instance.position.copy(position);
    instance.rotation.set(srRnd(index, 1201) * Math.PI, srRnd(index, 1202) * Math.PI, srRnd(index, 1203) * Math.PI);
    instance.scale.setScalar(.86 + srRnd(index, 1204) * .28);
    instance.updateMatrix();
    nuclei.setMatrixAt(index, instance.matrix);
    nuclei.setColorAt(index, nucleusColors[index % nucleusColors.length]);
  });
  nuclei.instanceMatrix.needsUpdate = true;
  if (nuclei.instanceColor) nuclei.instanceColor.needsUpdate = true;
  moderator.add(nuclei);
  const latticeLines = new THREE.LineSegments(new THREE.EdgesGeometry(new THREE.BoxGeometry(3.7, 2.25, 2.05)), new THREE.LineBasicMaterial({ color: 0x6ab8ca, transparent: true, opacity: .1 }));
  moderator.add(latticeLines);

  const sensor = new THREE.Group();
  sensor.position.set(3.82, .25, 0);
  sensor.userData.partKey = 'thermal';
  root.add(sensor);
  const sensorShellMaterial = new THREE.MeshStandardMaterial({ color: 0x5689a1, metalness: .48, roughness: .3, transparent: true, opacity: .23, side: THREE.DoubleSide, depthWrite: false });
  const sensorShell = new THREE.Mesh(new THREE.CylinderGeometry(.69, .76, 1.12, 40, 1, true), sensorShellMaterial);
  sensorShell.rotation.z = Math.PI / 2;
  sensor.add(sensorShell);
  const sensorFaceMaterial = new THREE.MeshStandardMaterial({ color: 0x58dcff, emissive: 0x1a88a8, emissiveIntensity: 1.15, metalness: .25, roughness: .24, transparent: true, opacity: .76, side: THREE.DoubleSide });
  const sensorFace = new THREE.Mesh(new THREE.CircleGeometry(.6, 40), sensorFaceMaterial);
  sensorFace.rotation.y = -Math.PI / 2;
  sensorFace.position.x = -.58;
  sensor.add(sensorFace);
  [-.59, .59].forEach(x => {
    const ring = new THREE.Mesh(new THREE.TorusGeometry(.74, .085, 10, 48), metalMaterial);
    ring.rotation.y = Math.PI / 2;
    ring.position.x = x;
    sensor.add(ring);
  });
  const sensorHit = new THREE.Mesh(new THREE.BoxGeometry(1.75, 1.65, 1.65), new THREE.MeshBasicMaterial({ transparent: true, opacity: 0, depthWrite: false, colorWrite: false }));
  sensor.add(sensorHit);
  const sensorGlow = srSubjectGlowSprite(THREE, 0x58dcff, 2.3, .16);
  sensorGlow.position.x = -.35;
  sensorGlow.userData.ignorePick = true;
  sensor.add(sensorGlow);
  [-.7, .7].forEach(x => {
    const foot = new THREE.Mesh(new THREE.BoxGeometry(.22, 2.3, .18), darkMetalMaterial);
    foot.position.set(x, -1.5, 0);
    sensor.add(foot);
    const pad = new THREE.Mesh(new THREE.BoxGeometry(.55, .12, .8), darkMetalMaterial);
    pad.position.set(x, -2.71, 0);
    sensor.add(pad);
  });

  const beamGuideGeometry = new THREE.BufferGeometry().setFromPoints([
    new THREE.Vector3(-3.05, .25, 0), new THREE.Vector3(-2.15, .25, 0),
    new THREE.Vector3(2.15, .25, 0), new THREE.Vector3(3.05, .25, 0)
  ]);
  const beamGuide = new THREE.LineSegments(beamGuideGeometry, new THREE.LineDashedMaterial({ color: 0x8adcef, dashSize: .11, gapSize: .12, transparent: true, opacity: .35 }));
  beamGuide.computeLineDistances();
  beamGuide.userData.ignorePick = true;
  root.add(beamGuide);

  const neutronCount = reducedMotion ? 9 : 18;
  const neutronPositions = new Float32Array(neutronCount * 3);
  const neutronColors = new Float32Array(neutronCount * 3);
  const neutronGeometry = new THREE.BufferGeometry();
  neutronGeometry.setAttribute('position', new THREE.BufferAttribute(neutronPositions, 3));
  neutronGeometry.setAttribute('color', new THREE.BufferAttribute(neutronColors, 3));
  const neutronMaterial = new THREE.PointsMaterial({ size: .12, vertexColors: true, transparent: true, opacity: .96, blending: THREE.AdditiveBlending, depthWrite: false });
  const neutrons = new THREE.Points(neutronGeometry, neutronMaterial);
  neutrons.userData.ignorePick = true;
  root.add(neutrons);
  const neutronData = [];
  for (let i = 0; i < neutronCount; i++){
    neutronData.push({ phase: srRnd(i, 1211), y: (srRnd(i, 1212) - .5) * 1.75, z: (srRnd(i, 1213) - .5) * 1.45, speed: .8 + srRnd(i, 1214) * .45, seed: srRnd(i, 1215) * Math.PI * 2 });
  }
  const trailSegments = reducedMotion ? 3 : 6;
  const trailPositions = new Float32Array(neutronCount * trailSegments * 6);
  const trailColors = new Float32Array(neutronCount * trailSegments * 6);
  const trailGeometry = new THREE.BufferGeometry();
  trailGeometry.setAttribute('position', new THREE.BufferAttribute(trailPositions, 3));
  trailGeometry.setAttribute('color', new THREE.BufferAttribute(trailColors, 3));
  const trailMaterial = new THREE.LineBasicMaterial({ vertexColors: true, transparent: true, opacity: .55, blending: THREE.AdditiveBlending, depthWrite: false });
  const trails = new THREE.LineSegments(trailGeometry, trailMaterial);
  trails.userData.ignorePick = true;
  root.add(trails);

  const collisionMaterial = new THREE.MeshBasicMaterial({ color: 0xffe7ad, transparent: true, opacity: .55, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide });
  const collisionRings = new THREE.InstancedMesh(new THREE.TorusGeometry(.2, .018, 6, 28), collisionMaterial, neutronCount);
  collisionRings.userData.ignorePick = true;
  root.add(collisionRings);
  const collisionData = new Float32Array(neutronCount * 4);

  const chart = new THREE.Group();
  chart.position.set(0, -.95, 1.72);
  root.add(chart);
  const chartBack = new THREE.Mesh(new THREE.BoxGeometry(6.6, .44, .1), new THREE.MeshStandardMaterial({ color: 0x0e2431, metalness: .42, roughness: .42, transparent: true, opacity: .74 }));
  chart.add(chartBack);
  const chartBorder = new THREE.LineSegments(new THREE.EdgesGeometry(new THREE.BoxGeometry(6.64, .48, .12)), new THREE.LineBasicMaterial({ color: 0x5aa9c0, transparent: true, opacity: .44 }));
  chart.add(chartBorder);
  const barGeometry = new THREE.BoxGeometry(.2, 1, .075);
  const barMaterial = new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: .86 });
  const energyBars = new THREE.InstancedMesh(barGeometry, barMaterial, 20);
  energyBars.userData.ignorePick = true;
  chart.add(energyBars);
  const chartBase = new THREE.Mesh(new THREE.BoxGeometry(5.8, .025, .08), new THREE.MeshBasicMaterial({ color: 0x76b6c8, transparent: true, opacity: .55 }));
  chartBase.position.set(0, -.16, .08);
  chart.add(chartBase);

  function textSprite(text, color, width = .72){
    const canvas = document.createElement('canvas');
    canvas.width = 256;
    canvas.height = 128;
    const context = canvas.getContext('2d');
    context.clearRect(0, 0, 256, 128);
    context.font = '600 62px Arial, sans-serif';
    context.textAlign = 'center';
    context.textBaseline = 'middle';
    context.fillStyle = color;
    context.fillText(text, 128, 66);
    const texture = new THREE.CanvasTexture(canvas);
    texture.minFilter = THREE.LinearFilter;
    const material = new THREE.SpriteMaterial({ map: texture, transparent: true, depthWrite: false, depthTest: false });
    const sprite = new THREE.Sprite(material);
    sprite.scale.set(width, width * .5, 1);
    sprite.userData.ignorePick = true;
    return sprite;
  }
  const initialLabel = textSprite('E₀', '#ffd487', .58);
  initialLabel.position.set(-3.14, .12, .12);
  chart.add(initialLabel);
  const finalLabel = textSprite('E₂₀', '#8eeaff', .62);
  finalLabel.position.set(3.14, .12, .12);
  chart.add(finalLabel);
  const xiLabel = textSprite('ξ', '#b9c8d3', .48);
  xiLabel.position.set(0, .13, .12);
  chart.add(xiLabel);

  const labels = () => [
    { key: 'fast', point: new THREE.Vector3(-3.9, 1.08, .76), label: ['Nơtron nhanh', 'Fast neutron', '快中子', '高速中性子', '고속 중자', 'Neutron rapide'] },
    { key: 'moderator', point: new THREE.Vector3(0, 1.94, 1.22), label: ['Vật liệu làm chậm', 'Moderating material', '慢化材料', '減速材料', '감속 물질', 'Matériau modérateur'] },
    { key: 'thermal', point: new THREE.Vector3(3.92, 1.12, .76), label: ['Nơtron nhiệt', 'Thermal neutron', '热中子', '熱中性子', '열 중자', 'Neutron thermique'] }
  ];

  const point = new THREE.Vector3();
  const previousPoint = new THREE.Vector3();
  const color = new THREE.Color();

  function neutronPoint(data, phase, energyLevel, xi, out){
    const x = -3.08 + phase * 6.16;
    const local = clamp((x + 2.12) / 4.24, 0, 1);
    const visualLoss = clamp(20 * xi * local / 18, 0, 1);
    const wobble = (.025 + energyLevel * .14 * (1 - visualLoss)) * (reducedMotion ? .45 : 1);
    out.set(
      x,
      .25 + data.y * (.56 + local * .44) + Math.sin(phase * 34 + data.seed) * wobble,
      data.z * (.58 + local * .42) + Math.cos(phase * 29 + data.seed * 1.3) * wobble
    );
    return visualLoss;
  }

  function update(time, state, delta, controls){
    const t = time * .001;
    const values = state.displayParams || state.params || [];
    const initialEnergy = clamp(srNum(values[0], 2), .001, 10);
    const mass = clamp(Math.round(srNum(values[1], 2)), 2, 12);
    const xi = Math.max(.00001, 1 + (mass - 1) * (mass - 1) / (2 * mass) * Math.log((mass - 1) / (mass + 1)));
    const finalEnergy = initialEnergy * Math.exp(-20 * xi);
    const finalFraction = clamp(finalEnergy / initialEnergy, 0, 1);
    const thermalLog = clamp(Math.log10(Math.max(finalEnergy, 2.5e-8) / 2.5e-8) / 18, 0, 1);
    const finalHeat = 1 - thermalLog;
    const initialHeat = clamp(Math.log10(initialEnergy / 2.5e-8) / 18, 0, 1);
    const energyLevel = clamp(Math.log10(initialEnergy / 2.5e-8) / 18, 0, 1);
    const pulse = .5 + .5 * Math.sin(t * (1.5 + energyLevel * 1.3));
    const motion = reducedMotion ? .38 : 1;
    const nucleusScale = .72 + (mass - 2) / 10 * .48;

    slabMaterial.color.set(0x4b9aa9).lerp(thermalColor, (mass - 2) / 10 * .35);
    nucleusMaterial.emissiveIntensity = .48 + energyLevel * .62 + pulse * .12;
    sourceCoreMaterial.emissiveIntensity = .8 + initialHeat * (1.45 + pulse * .3);
    sourceGlow.material.color.copy(fastColor).lerp(whiteColor, initialHeat * .28);
    sourceGlow.material.opacity = .08 + initialHeat * (.16 + pulse * .04);
    beamLight.intensity = .8 + initialHeat * (2.3 + pulse * .7);
    sensorFaceMaterial.color.copy(fastColor).lerp(thermalColor, finalHeat);
    sensorFaceMaterial.emissive.copy(sensorFaceMaterial.color).multiplyScalar(.55);
    sensorFaceMaterial.emissiveIntensity = .72 + finalHeat * .7 + pulse * .12;
    sensorGlow.material.color.copy(sensorFaceMaterial.color);
    sensorGlow.material.opacity = .07 + finalHeat * (.13 + pulse * .035);
    sensorLight.color.copy(sensorFaceMaterial.color);
    sensorLight.intensity = .6 + finalHeat * 1.8;

    collisionData.fill(0);
    for (let i = 0; i < neutronCount; i++){
      const data = neutronData[i];
      const speed = (.045 + energyLevel * .065 + (1 - finalHeat) * .025) * data.speed * motion;
      const phase = srFract(data.phase + t * speed);
      const loss = neutronPoint(data, phase, energyLevel, xi, point);
      neutronPositions[i * 3] = point.x;
      neutronPositions[i * 3 + 1] = point.y;
      neutronPositions[i * 3 + 2] = point.z;
      color.copy(fastColor).lerp(middleColor, clamp(loss * 1.5, 0, 1)).lerp(thermalColor, clamp((loss - .45) * 1.45, 0, 1));
      neutronColors[i * 3] = color.r;
      neutronColors[i * 3 + 1] = color.g;
      neutronColors[i * 3 + 2] = color.b;

      for (let segment = 0; segment < trailSegments; segment++){
        const phaseA = srFract(phase - segment * .009);
        const phaseB = srFract(phase - (segment + 1) * .009);
        const lossA = neutronPoint(data, phaseA, energyLevel, xi, point);
        neutronPoint(data, phaseB, energyLevel, xi, previousPoint);
        const offset = (i * trailSegments + segment) * 6;
        trailPositions[offset] = point.x;
        trailPositions[offset + 1] = point.y;
        trailPositions[offset + 2] = point.z;
        trailPositions[offset + 3] = previousPoint.x;
        trailPositions[offset + 4] = previousPoint.y;
        trailPositions[offset + 5] = previousPoint.z;
        color.copy(fastColor).lerp(middleColor, clamp(lossA * 1.5, 0, 1)).lerp(thermalColor, clamp((lossA - .45) * 1.45, 0, 1));
        const fade = 1 - segment / (trailSegments + 1);
        trailColors[offset] = color.r * fade;
        trailColors[offset + 1] = color.g * fade;
        trailColors[offset + 2] = color.b * fade;
        trailColors[offset + 3] = color.r * fade * .72;
        trailColors[offset + 4] = color.g * fade * .72;
        trailColors[offset + 5] = color.b * fade * .72;
      }

      const local = clamp((point.x + 2.12) / 4.24, 0, 1);
      if (point.x > -2.12 && point.x < 2.12){
        const collisionStep = Math.floor(local * 20);
        const collisionPhase = srFract(local * 20);
        const ringPhase = (collisionStep + (1 - collisionPhase) * .985) / 19 * 6.16 - 3.08;
        const ringLoss = neutronPoint(data, (ringPhase + 3.08) / 6.16, energyLevel, xi, point);
        const ringPulse = Math.pow(1 - collisionPhase, 1.6);
        collisionData[i * 4] = point.x;
        collisionData[i * 4 + 1] = point.y;
        collisionData[i * 4 + 2] = point.z;
        collisionData[i * 4 + 3] = ringPulse;
        instance.position.set(point.x, point.y, point.z);
        instance.rotation.set(0, 0, 0);
        instance.scale.setScalar(.32 + ringPulse * 1.45);
        instance.updateMatrix();
        collisionRings.setMatrixAt(i, instance.matrix);
        collisionRings.setColorAt(i, color.copy(fastColor).lerp(thermalColor, ringLoss));
      } else {
        instance.position.set(0, 0, 0);
        instance.scale.setScalar(0);
        instance.updateMatrix();
        collisionRings.setMatrixAt(i, instance.matrix);
      }
    }
    neutronGeometry.attributes.position.needsUpdate = true;
    neutronGeometry.attributes.color.needsUpdate = true;
    trailGeometry.attributes.position.needsUpdate = true;
    trailGeometry.attributes.color.needsUpdate = true;
    collisionRings.instanceMatrix.needsUpdate = true;
    if (collisionRings.instanceColor) collisionRings.instanceColor.needsUpdate = true;

    for (let index = 0; index < nucleusCells.length; index++){
      const base = nucleusCells[index];
      let excitation = 0;
      let recoilX = 0;
      let recoilZ = 0;
      for (let hit = 0; hit < neutronCount; hit++){
        const dx = base.x - collisionData[hit * 4];
        const dy = base.y - collisionData[hit * 4 + 1];
        const dz = base.z - collisionData[hit * 4 + 2];
        const distanceSquared = dx * dx + dy * dy + dz * dz;
        const strength = collisionData[hit * 4 + 3];
        if (distanceSquared < .22 && strength > excitation){
          excitation = strength;
          recoilX = dx * .3;
          recoilZ = dz * .3;
        }
      }
      const jitter = Math.sin(t * (.34 + energyLevel * .5) + index * .71) * .008 * motion;
      instance.position.set(base.x + recoilX, base.y + jitter - excitation * .025, base.z + recoilZ);
      instance.rotation.set(srRnd(index, 1201) * Math.PI + t * .012 * motion, srRnd(index, 1202) * Math.PI, srRnd(index, 1203) * Math.PI);
      instance.scale.setScalar(nucleusScale * (.86 + srRnd(index, 1204) * .28) * (1 + excitation * .22));
      instance.updateMatrix();
      nuclei.setMatrixAt(index, instance.matrix);
    }
    nuclei.instanceMatrix.needsUpdate = true;

    const initialLog = Math.max(.001, Math.log10(initialEnergy / 2.5e-8));
    for (let index = 0; index < 20; index++){
      const energy = initialEnergy * Math.exp(-xi * index);
      const normalized = clamp(1 - Math.log10(Math.max(energy, 2.5e-8) / 2.5e-8) / initialLog, 0, 1);
      const height = .025 + normalized * .29;
      instance.position.set(-2.76 + index * .29, -.15 + height * .5, .09);
      instance.rotation.set(0, 0, 0);
      instance.scale.set(1, height, 1);
      instance.updateMatrix();
      energyBars.setMatrixAt(index, instance.matrix);
      energyBars.setColorAt(index, color.copy(fastColor).lerp(thermalColor, normalized));
    }
    energyBars.instanceMatrix.needsUpdate = true;
    if (energyBars.instanceColor) energyBars.instanceColor.needsUpdate = true;

    root.updateMatrixWorld(true);
    highlighter.update();
    const aspect = camera.aspect || 1;
    const responsiveFit = aspect < .82 ? 1.68 : aspect < 1.15 ? 1.38 : 1;
    const focusFit = state.componentFocus ? .64 : 1;
    srSubjectCamera(THREE, camera, controls, 14.3 * controls.zoom * responsiveFit * focusFit);
  }

  function pick(clientX, clientY){
    const rect = renderer.domElement.getBoundingClientRect();
    if (rect.width < 2 || rect.height < 2) return '';
    const pointer = new THREE.Vector2((clientX - rect.left) / rect.width * 2 - 1, -(clientY - rect.top) / rect.height * 2 + 1);
    const raycaster = new THREE.Raycaster();
    raycaster.params.Points.threshold = .08;
    raycaster.params.Line.threshold = .045;
    raycaster.setFromCamera(pointer, camera);
    const hits = raycaster.intersectObjects(root.children, true);
    for (const hit of hits){
      let object = hit.object;
      while (object && object !== root){
        if (object.userData.ignorePick){ object = null; break; }
        if (object.userData.partKey) return object.userData.partKey;
        object = object.parent;
      }
    }
    return '';
  }

  return {
    scene, camera, renderer, update, labels, pick,
    setHighlight: key => highlighter.set(key),
    dispose: () => srDisposeSubjectScene(scene)
  };
}

function srBuildReactorControlScene(THREE, lesson, sim){
  const scene = new THREE.Scene();
  scene.background = new THREE.Color(0x020710);
  scene.fog = new THREE.FogExp2(0x020710, .018);
  const camera = new THREE.PerspectiveCamera(42, 1, .1, 80);
  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: false, powerPreference: 'high-performance' });
  renderer.setPixelRatio(Math.min(2, window.devicePixelRatio || 1));
  renderer.outputEncoding = THREE.sRGBEncoding;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.18;
  const root = new THREE.Group();
  scene.add(root);
  scene.add(camera);
  const highlighter = srSubjectHighlighter(THREE, scene, root);
  const reducedMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches || false;
  const coreCoolColor = new THREE.Color(0x63d9ff);
  const coreHotColor = new THREE.Color(0xff8c35);
  const emissiveCoolColor = new THREE.Color(0x0a405d);
  const emissiveHotColor = new THREE.Color(0xff641f);
  const safeColor = new THREE.Color(0x4ade80);
  const cautionColor = new THREE.Color(0xfbbf24);
  const dangerColor = new THREE.Color(0xfb5b53);

  scene.add(new THREE.HemisphereLight(0xc7edff, 0x07111f, 1.15));
  const keyLight = new THREE.DirectionalLight(0xe5f5ff, 2.2);
  keyLight.position.set(-5, 8, 6);
  scene.add(keyLight);
  const rimLight = new THREE.DirectionalLight(0x5b8cff, 1.4);
  rimLight.position.set(5, 3, -6);
  scene.add(rimLight);
  const coreLight = new THREE.PointLight(0xff9f43, 3, 9, 2);
  coreLight.position.set(0, .1, .4);
  root.add(coreLight);
  const coolantLight = new THREE.PointLight(0x36c9ff, 1.8, 8, 2);
  coolantLight.position.set(2.5, .1, .5);
  root.add(coolantLight);

  const floor = new THREE.Mesh(new THREE.CylinderGeometry(3.65, 3.85, .16, 72), new THREE.MeshStandardMaterial({ color: 0x0a1725, metalness: .65, roughness: .46 }));
  floor.position.y = -2.45;
  root.add(floor);
  const floorRing = new THREE.Mesh(new THREE.TorusGeometry(3.55, .025, 8, 120), new THREE.MeshBasicMaterial({ color: 0x1d5f78, transparent: true, opacity: .48 }));
  floorRing.rotation.x = Math.PI / 2;
  floorRing.position.y = -2.34;
  root.add(floorRing);
  const grid = new THREE.GridHelper(16, 32, 0x16445d, 0x0d293b);
  grid.position.y = -2.55;
  grid.material.transparent = true;
  grid.material.opacity = .22;
  root.add(grid);

  const vessel = new THREE.Group();
  root.add(vessel);
  const shellGeometry = new THREE.CylinderGeometry(1.88, 1.98, 4.45, 56, 1, true, .28, Math.PI * 1.54);
  const shellMaterial = new THREE.MeshStandardMaterial({ color: 0x64879b, metalness: .72, roughness: .28, transparent: true, opacity: .16, side: THREE.DoubleSide, depthWrite: false });
  const shell = new THREE.Mesh(shellGeometry, shellMaterial);
  shell.position.y = .02;
  shell.rotation.y = -.16;
  shell.userData.ignorePick = true;
  vessel.add(shell);
  const shellEdges = new THREE.LineSegments(new THREE.EdgesGeometry(shellGeometry, 24), new THREE.LineBasicMaterial({ color: 0x9ac9dc, transparent: true, opacity: .22 }));
  shellEdges.position.copy(shell.position);
  shellEdges.rotation.copy(shell.rotation);
  shellEdges.userData.ignorePick = true;
  vessel.add(shellEdges);
  const domeGeometry = new THREE.SphereGeometry(1.88, 48, 24, .28, Math.PI * 1.54, 0, Math.PI * .46);
  const dome = new THREE.Mesh(domeGeometry, shellMaterial);
  dome.position.y = 2.23;
  dome.rotation.y = -.16;
  dome.userData.ignorePick = true;
  vessel.add(dome);
  const flangeMaterial = new THREE.MeshStandardMaterial({ color: 0x718b9c, metalness: .8, roughness: .3 });
  [-2.18, 2.18].forEach(y => {
    const flange = new THREE.Mesh(new THREE.TorusGeometry(1.94, .105, 12, 72), flangeMaterial);
    flange.rotation.x = Math.PI / 2;
    flange.position.y = y;
    flange.userData.ignorePick = true;
    vessel.add(flange);
  });
  const boltGeometry = new THREE.CylinderGeometry(.055, .055, .12, 8);
  const boltMaterial = new THREE.MeshStandardMaterial({ color: 0xb9ced8, metalness: .86, roughness: .24 });
  for (let i = 0; i < 20; i++){
    const angle = i / 20 * Math.PI * 2;
    const bolt = new THREE.Mesh(boltGeometry, boltMaterial);
    bolt.position.set(Math.cos(angle) * 2.02, 2.23, Math.sin(angle) * 2.02);
    bolt.userData.ignorePick = true;
    vessel.add(bolt);
  }

  const core = new THREE.Group();
  core.userData.partKey = 'core';
  root.add(core);
  const claddingMaterial = new THREE.MeshStandardMaterial({ color: 0x8da8b6, metalness: .78, roughness: .26 });
  const fuelMaterial = new THREE.MeshStandardMaterial({ color: 0x35b8d8, emissive: 0x0b4e68, emissiveIntensity: 1.1, metalness: .18, roughness: .36 });
  const fuelGeometry = new THREE.CylinderGeometry(.105, .105, 2.42, 12);
  const glowGeometry = new THREE.CylinderGeometry(.071, .071, 2.16, 10);
  const fuelRods = new THREE.InstancedMesh(fuelGeometry, claddingMaterial, 25);
  const fuelCores = new THREE.InstancedMesh(glowGeometry, fuelMaterial, 25);
  const instance = new THREE.Object3D();
  let fuelIndex = 0;
  for (let row = 0; row < 5; row++){
    for (let column = 0; column < 5; column++){
      instance.position.set((column - 2) * .3, -.02, (row - 2) * .3);
      instance.updateMatrix();
      fuelRods.setMatrixAt(fuelIndex, instance.matrix);
      fuelCores.setMatrixAt(fuelIndex, instance.matrix);
      fuelIndex++;
    }
  }
  fuelRods.instanceMatrix.needsUpdate = true;
  fuelCores.instanceMatrix.needsUpdate = true;
  core.add(fuelRods, fuelCores);
  const supportMaterial = new THREE.MeshStandardMaterial({ color: 0x263f50, metalness: .72, roughness: .38 });
  [-1.35, 1.35].forEach(y => {
    const plate = new THREE.Mesh(new THREE.CylinderGeometry(1.22, 1.22, .13, 40), supportMaterial);
    plate.position.y = y;
    core.add(plate);
  });
  for (let i = 0; i < 4; i++){
    const angle = i / 4 * Math.PI * 2 + Math.PI / 4;
    const rail = new THREE.Mesh(new THREE.CylinderGeometry(.035, .035, 2.8, 8), supportMaterial);
    rail.position.set(Math.cos(angle) * 1.17, 0, Math.sin(angle) * 1.17);
    core.add(rail);
  }
  const coreGlow = srSubjectGlowSprite(THREE, 0xffa34d, 3.6, .16);
  coreGlow.userData.ignorePick = true;
  core.add(coreGlow);
  const coreHit = new THREE.Mesh(new THREE.BoxGeometry(2.55, 3.05, 2.55), new THREE.MeshBasicMaterial({ transparent: true, opacity: 0, depthWrite: false, colorWrite: false }));
  coreHit.userData.ignorePick = true;
  root.add(coreHit);

  const neutronCount = reducedMotion ? 34 : 78;
  const neutronPositions = new Float32Array(neutronCount * 3);
  const neutronData = [];
  for (let i = 0; i < neutronCount; i++){
    neutronData.push({ angle: srRnd(i, 71) * Math.PI * 2, radius: .18 + srRnd(i, 72) * .95, y: (srRnd(i, 73) - .5) * 2.15, speed: .22 + srRnd(i, 74) * .7 });
  }
  const neutronGeometry = new THREE.BufferGeometry();
  neutronGeometry.setAttribute('position', new THREE.BufferAttribute(neutronPositions, 3));
  const neutronMaterial = new THREE.PointsMaterial({ color: 0xc9f7ff, size: .045, transparent: true, opacity: .72, blending: THREE.AdditiveBlending, depthWrite: false });
  const neutrons = new THREE.Points(neutronGeometry, neutronMaterial);
  neutrons.userData.ignorePick = true;
  core.add(neutrons);

  const controlDrive = new THREE.Group();
  root.add(controlDrive);
  const driveHousing = new THREE.Mesh(new THREE.CylinderGeometry(.68, .68, .36, 32), new THREE.MeshStandardMaterial({ color: 0x26394a, metalness: .76, roughness: .32 }));
  driveHousing.position.y = 2.63;
  driveHousing.userData.ignorePick = true;
  controlDrive.add(driveHousing);
  const controlRods = new THREE.Group();
  controlRods.userData.partKey = 'rods';
  root.add(controlRods);
  const rodMaterial = new THREE.MeshStandardMaterial({ color: 0xb8c8d2, metalness: .82, roughness: .24 });
  const absorberMaterial = new THREE.MeshStandardMaterial({ color: 0x344155, metalness: .28, roughness: .66, emissive: 0x101827, emissiveIntensity: .5 });
  const handleMaterial = new THREE.MeshStandardMaterial({ color: 0x67d4ec, metalness: .48, roughness: .28, emissive: 0x0b4f64, emissiveIntensity: .7 });
  const rodPositions = [[0, 0], [-.58, 0], [.58, 0], [0, -.58], [0, .58]];
  rodPositions.forEach(([x, z]) => {
    const rod = new THREE.Group();
    const shaft = new THREE.Mesh(new THREE.CylinderGeometry(.062, .062, 2.85, 12), rodMaterial);
    const absorber = new THREE.Mesh(new THREE.CylinderGeometry(.092, .092, 1.45, 12), absorberMaterial);
    absorber.position.y = -.55;
    const handle = new THREE.Mesh(new THREE.BoxGeometry(.26, .13, .2), handleMaterial);
    handle.position.y = 1.5;
    rod.add(shaft, absorber, handle);
    rod.position.x = x;
    rod.position.z = z;
    controlRods.add(rod);
  });

  const coolant = new THREE.Group();
  coolant.userData.partKey = 'coolant';
  root.add(coolant);
  const coolantCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(-1.28, 1.18, .74),
    new THREE.Vector3(-2.03, .84, .45),
    new THREE.Vector3(-2.28, -.42, .18),
    new THREE.Vector3(-1.8, -1.56, .08),
    new THREE.Vector3(0, -1.78, 0),
    new THREE.Vector3(1.78, -1.55, .08),
    new THREE.Vector3(2.58, -.92, .08),
    new THREE.Vector3(2.78, -.35, .08),
    new THREE.Vector3(2.72, .48, .08),
    new THREE.Vector3(2.02, 1.04, .24),
    new THREE.Vector3(1.18, 1.43, .54),
    new THREE.Vector3(0, 1.5, .66),
    new THREE.Vector3(-1.28, 1.18, .74)
  ], true, 'centripetal');
  const coolantMaterial = new THREE.MeshStandardMaterial({ color: 0x238fc2, emissive: 0x0b4c72, emissiveIntensity: .85, metalness: .34, roughness: .3, transparent: true, opacity: .74 });
  const pipe = new THREE.Mesh(new THREE.TubeGeometry(coolantCurve, 180, .072, 8, true), coolantMaterial);
  coolant.add(pipe);
  const pipeHighlight = new THREE.Mesh(new THREE.TubeGeometry(coolantCurve, 180, .022, 6, true), new THREE.MeshBasicMaterial({ color: 0x85e9ff, transparent: true, opacity: .42, blending: THREE.AdditiveBlending, depthWrite: false }));
  coolant.add(pipeHighlight);
  const exchanger = new THREE.Group();
  exchanger.position.set(2.76, -.42, .08);
  coolant.add(exchanger);
  const exchangerBody = new THREE.Mesh(new THREE.CylinderGeometry(.43, .43, 1.46, 32), new THREE.MeshStandardMaterial({ color: 0x557487, metalness: .76, roughness: .3 }));
  exchangerBody.rotation.z = Math.PI / 2;
  exchanger.add(exchangerBody);
  const finMaterial = new THREE.MeshStandardMaterial({ color: 0x7895a5, metalness: .74, roughness: .34 });
  for (let i = 0; i < 8; i++){
    const fin = new THREE.Mesh(new THREE.TorusGeometry(.47, .028, 8, 32), finMaterial);
    fin.rotation.y = Math.PI / 2;
    fin.position.x = -.6 + i * .17;
    exchanger.add(fin);
  }
  const exchangerGlow = srSubjectGlowSprite(THREE, 0xff9c52, 2.1, .12);
  exchangerGlow.userData.ignorePick = true;
  exchanger.add(exchangerGlow);

  const flowCount = reducedMotion ? 72 : 156;
  const flowPositions = new Float32Array(flowCount * 3);
  const flowColors = new Float32Array(flowCount * 3);
  const coldColor = new THREE.Color(0x61dcff);
  const hotColor = new THREE.Color(0xffb15d);
  for (let i = 0; i < flowCount; i++){
    const heat = Math.pow(.5 + .5 * Math.sin(i / flowCount * Math.PI * 2), 2);
    const color = coldColor.clone().lerp(hotColor, heat * .72);
    flowColors.set([color.r, color.g, color.b], i * 3);
  }
  const flowGeometry = new THREE.BufferGeometry();
  flowGeometry.setAttribute('position', new THREE.BufferAttribute(flowPositions, 3));
  flowGeometry.setAttribute('color', new THREE.BufferAttribute(flowColors, 3));
  const flowMaterial = new THREE.PointsMaterial({ size: .065, vertexColors: true, transparent: true, opacity: .92, blending: THREE.AdditiveBlending, depthWrite: false });
  const flowParticles = new THREE.Points(flowGeometry, flowMaterial);
  flowParticles.userData.ignorePick = true;
  coolant.add(flowParticles);
  const flowPoint = new THREE.Vector3();

  const steamCount = reducedMotion ? 18 : 42;
  const steamPositions = new Float32Array(steamCount * 3);
  const steamData = [];
  for (let i = 0; i < steamCount; i++) steamData.push({ phase: srRnd(i, 81), x: (srRnd(i, 82) - .5) * .7, z: (srRnd(i, 83) - .5) * .5, speed: .12 + srRnd(i, 84) * .18 });
  const steamGeometry = new THREE.BufferGeometry();
  steamGeometry.setAttribute('position', new THREE.BufferAttribute(steamPositions, 3));
  const steamMaterial = new THREE.PointsMaterial({ color: 0xc8edf5, size: .07, transparent: true, opacity: .15, blending: THREE.AdditiveBlending, depthWrite: false });
  const steam = new THREE.Points(steamGeometry, steamMaterial);
  steam.userData.ignorePick = true;
  coolant.add(steam);

  const safetyMaterial = new THREE.MeshStandardMaterial({ color: 0x4ade80, emissive: 0x16a36a, emissiveIntensity: 1.5, metalness: .25, roughness: .32 });
  const safetyRing = new THREE.Mesh(new THREE.TorusGeometry(2.52, .045, 10, 128), safetyMaterial);
  safetyRing.rotation.x = Math.PI / 2;
  safetyRing.position.y = -2.29;
  safetyRing.userData.ignorePick = true;
  root.add(safetyRing);
  const safetyLight = new THREE.PointLight(0x4ade80, .8, 7, 2);
  safetyLight.position.set(0, -1.9, 1.5);
  root.add(safetyLight);

  const labels = () => [
    { key: 'core', point: new THREE.Vector3(-.78, .22, .94), label: ['Lõi nhiên liệu', 'Fuel core', '燃料堆芯', '燃料炉心', '연료 노심', 'Cœur combustible'] },
    { key: 'rods', point: new THREE.Vector3(.5, 2.42, .18), label: ['Thanh điều khiển', 'Control rods', '控制棒', '制御棒', '제어봉', 'Barres de contrôle'] },
    { key: 'coolant', point: new THREE.Vector3(2.75, .34, .34), label: ['Mạch làm mát', 'Coolant loop', '冷却回路', '冷却回路', '냉각 회로', 'Circuit de refroidissement'] }
  ];

  function update(time, state, delta, controls){
    const t = time * .001;
    const values = state.displayParams || state.params || [];
    const insertion = srClamp(srNum(values[0], 35), 0, 100) / 100;
    const flow = srClamp(srNum(values[1], 1), .3, 1.5);
    const progress = srClamp(srNum(state.progress, 0), 0, 1);
    const power = srClamp(80 / (1 + insertion * 100 / 18) / (.55 + .45 * flow), 0, 100);
    const temperature = 260 + 1.8 * power / (.6 + .7 * flow) + 15 * insertion;
    const safety = srClamp(100 / (1 + insertion * 100 / 12) * (.8 + .2 * flow), 0, 100);
    const activity = srClamp(power / 58, 0, 1.15) * (.16 + .84 * progress);
    const thermal = srClamp((temperature - 260) / 245, 0, 1);
    const pulse = .5 + .5 * Math.sin(t * (1.6 + activity * 1.8));

    controlRods.position.y = 2.55 - insertion * 2.55;
    fuelMaterial.color.set(0x2aa7c7).lerp(hotColor, thermal * .62);
    fuelMaterial.emissive.copy(emissiveCoolColor).lerp(emissiveHotColor, thermal * .78);
    fuelMaterial.emissiveIntensity = .55 + activity * (1.7 + pulse * .5);
    coreLight.color.copy(coreCoolColor).lerp(coreHotColor, thermal);
    coreLight.intensity = .8 + activity * (4.2 + pulse * 1.5);
    coreGlow.material.color.copy(coreLight.color);
    coreGlow.material.opacity = .045 + activity * (.18 + pulse * .07);
    const glowScale = 2.6 + activity * 1.8 + thermal * .7;
    coreGlow.scale.set(glowScale, glowScale, 1);

    neutronData.forEach((particle, index) => {
      const angle = particle.angle + t * particle.speed * (.45 + activity);
      const radius = particle.radius * (1 - insertion * .12);
      neutronPositions[index * 3] = Math.cos(angle) * radius;
      neutronPositions[index * 3 + 1] = particle.y + Math.sin(t * .72 + particle.angle) * .08;
      neutronPositions[index * 3 + 2] = Math.sin(angle) * radius;
    });
    neutronGeometry.attributes.position.needsUpdate = true;
    neutronMaterial.opacity = .16 + activity * .68;
    neutronMaterial.size = .032 + activity * .025;

    for (let i = 0; i < flowCount; i++){
      const phase = srFract(i / flowCount + t * (.055 + flow * .06) * (reducedMotion ? .55 : 1));
      coolantCurve.getPointAt(phase, flowPoint);
      flowPositions[i * 3] = flowPoint.x;
      flowPositions[i * 3 + 1] = flowPoint.y;
      flowPositions[i * 3 + 2] = flowPoint.z;
    }
    flowGeometry.attributes.position.needsUpdate = true;
    flowMaterial.opacity = .52 + flow / 1.5 * .4;
    coolantMaterial.emissiveIntensity = .45 + flow * .45;
    coolantLight.intensity = .9 + flow * 1.25;
    pipeHighlight.material.opacity = .2 + flow / 1.5 * .34;
    exchangerGlow.material.opacity = .035 + thermal * (.1 + pulse * .035);
    exchangerGlow.scale.set(1.6 + thermal * .9, 1.6 + thermal * .9, 1);

    steamData.forEach((particle, index) => {
      const phase = srFract(particle.phase + t * particle.speed * (reducedMotion ? .35 : 1) * (.45 + thermal));
      steamPositions[index * 3] = 2.76 + particle.x * (.4 + phase) + Math.sin(phase * 8 + index) * .05;
      steamPositions[index * 3 + 1] = .24 + phase * 2.15;
      steamPositions[index * 3 + 2] = .08 + particle.z * (.4 + phase);
    });
    steamGeometry.attributes.position.needsUpdate = true;
    steamMaterial.opacity = .025 + thermal * .24;

    const statusColor = safety >= 58 ? safeColor : safety >= 32 ? cautionColor : dangerColor;
    safetyMaterial.color.copy(statusColor);
    safetyMaterial.emissive.copy(statusColor);
    safetyLight.color.copy(statusColor);
    safetyLight.intensity = .55 + pulse * .22;

    root.updateMatrixWorld(true);
    highlighter.update();
    const aspect = camera.aspect || 1;
    const responsiveFit = aspect < .82 ? 1.48 : aspect < 1.15 ? 1.18 : 1;
    const focusFit = state.componentFocus ? .62 : 1;
    srSubjectCamera(THREE, camera, controls, 11.1 * controls.zoom * responsiveFit * focusFit);
  }

  function pick(clientX, clientY){
    const rect = renderer.domElement.getBoundingClientRect();
    if (rect.width < 2 || rect.height < 2) return '';
    const pointer = new THREE.Vector2((clientX - rect.left) / rect.width * 2 - 1, -(clientY - rect.top) / rect.height * 2 + 1);
    const raycaster = new THREE.Raycaster();
    raycaster.params.Points.threshold = .075;
    raycaster.params.Line.threshold = .045;
    raycaster.setFromCamera(pointer, camera);
    const hits = raycaster.intersectObjects(root.children, true);
    let coreFallback = false;
    for (const hit of hits){
      let object = hit.object;
      if (object === coreHit) coreFallback = true;
      while (object && object !== root){
        if (object.userData.ignorePick){ object = null; break; }
        if (object.userData.partKey) return object.userData.partKey;
        object = object.parent;
      }
    }
    return coreFallback ? 'core' : '';
  }

  return {
    scene, camera, renderer, update, labels,
    pick,
    setHighlight: key => highlighter.set(key),
    dispose: () => srDisposeSubjectScene(scene)
  };
}


  Object.assign(global, { srBuildTokamakScene, srBuildReactionScene, srBuildChainReactionScene, srBuildAlphaBetaMagneticScene, srBuildGammaShieldScene, srBuildIsotopeDatingScene, srBuildBindingEnergyScene, srBuildHalfLifeScene, srBuildNeutronDensityScene, srBuildCriticalThresholdScene, srBuildCoreOverheatScene, srBuildPassiveSafetyScene, srBuildNeutronModerationScene, srBuildReactorControlScene });
})(typeof window !== 'undefined' ? window : this);
