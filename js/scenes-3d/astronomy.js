(function (global) {
  'use strict';

function srBuildProtonProtonScene(THREE, lesson, sim){
  const scene = new THREE.Scene();
  scene.background = new THREE.Color(0x02050d);
  const camera = new THREE.PerspectiveCamera(42, 1, .1, 90);
  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: false, powerPreference: 'high-performance' });
  renderer.setPixelRatio(Math.min(2, window.devicePixelRatio || 1));
  renderer.outputEncoding = THREE.sRGBEncoding;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.22;
  const root = new THREE.Group();
  root.position.x = -.65;
  scene.add(root, camera);
  const highlighter = srSubjectHighlighter(THREE, scene, root);
  const reducedMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches || false;
  const starCenter = new THREE.Vector3(-1.15, 0, 0);
  const chainX = 0;
  const protonColor = new THREE.Color(0xff715c);
  const neutronColor = new THREE.Color(0x68d8ff);
  const heliumColor = new THREE.Color(0xffe28a);
  const photonColor = new THREE.Color(0xffbf55);
  const neutrinoColor = new THREE.Color(0x7be7ff);
  const whiteColor = new THREE.Color(0xfff7dc);
  const orangeColor = new THREE.Color(0xff7b2e);
  const dummy = new THREE.Object3D();
  const point = new THREE.Vector3();
  const direction = new THREE.Vector3();
  const color = new THREE.Color();
  const smooth = value => {
    const t = clamp(value, 0, 1);
    return t * t * (3 - 2 * t);
  };

  scene.add(new THREE.HemisphereLight(0xcfe7ff, 0x160813, .92));
  const keyLight = new THREE.DirectionalLight(0xffe4c4, 1.6);
  keyLight.position.set(-5, 8, 7);
  scene.add(keyLight);
  const rimLight = new THREE.DirectionalLight(0x6a8dff, 1.15);
  rimLight.position.set(7, 3, -6);
  scene.add(rimLight);
  const coreLight = new THREE.PointLight(0xffa53d, 3.4, 10, 2);
  coreLight.position.copy(starCenter);
  root.add(coreLight);

  const nebulaWarm = srSubjectGlowSprite(THREE, 0x8f2f1f, 30, .12);
  nebulaWarm.position.set(-15, 8, -42);
  nebulaWarm.material.depthTest = false;
  nebulaWarm.renderOrder = -10;
  camera.add(nebulaWarm);
  const nebulaBlue = srSubjectGlowSprite(THREE, 0x214d8e, 36, .12);
  nebulaBlue.position.set(16, -7, -46);
  nebulaBlue.material.depthTest = false;
  nebulaBlue.renderOrder = -9;
  camera.add(nebulaBlue);

  const starCount = 760;
  const starPositions = new Float32Array(starCount * 3);
  const starColors = new Float32Array(starCount * 3);
  for (let i = 0; i < starCount; i++){
    const radius = 25 + srRnd(i, 81) * 30;
    const angle = srRnd(i, 82) * Math.PI * 2;
    const vertical = Math.acos(2 * srRnd(i, 83) - 1);
    starPositions[i * 3] = Math.sin(vertical) * Math.cos(angle) * radius;
    starPositions[i * 3 + 1] = Math.cos(vertical) * radius;
    starPositions[i * 3 + 2] = Math.sin(vertical) * Math.sin(angle) * radius;
    color.set(i % 7 === 0 ? 0xffd6ad : i % 3 === 0 ? 0x9fc9ff : 0xd9e8ff);
    starColors[i * 3] = color.r;
    starColors[i * 3 + 1] = color.g;
    starColors[i * 3 + 2] = color.b;
  }
  const backgroundGeometry = new THREE.BufferGeometry();
  backgroundGeometry.setAttribute('position', new THREE.BufferAttribute(starPositions, 3));
  backgroundGeometry.setAttribute('color', new THREE.BufferAttribute(starColors, 3));
  const backgroundMaterial = new THREE.PointsMaterial({ size: .055, vertexColors: true, transparent: true, opacity: .68, depthWrite: false });
  scene.add(new THREE.Points(backgroundGeometry, backgroundMaterial));

  const starGroup = new THREE.Group();
  starGroup.position.copy(starCenter);
  root.add(starGroup);
  const corona = srSubjectGlowSprite(THREE, 0xff7a24, 8.8, .22);
  corona.position.copy(starCenter);
  corona.userData.ignorePick = true;
  root.add(corona);
  const innerCorona = srSubjectGlowSprite(THREE, 0xffc65b, 5.9, .25);
  innerCorona.position.copy(starCenter);
  innerCorona.userData.ignorePick = true;
  root.add(innerCorona);

  const surfaceMaterial = new THREE.ShaderMaterial({
    uniforms: { stellarTime: { value: 0 }, stellarHeat: { value: .5 } },
    vertexShader: 'varying vec3 vLocal; varying vec3 vNormal; varying vec3 vView; void main(){ vLocal=position; vNormal=normalize(normalMatrix*normal); vec4 mv=modelViewMatrix*vec4(position,1.0); vView=-mv.xyz; gl_Position=projectionMatrix*mv; }',
    fragmentShader: 'uniform float stellarTime; uniform float stellarHeat; varying vec3 vLocal; varying vec3 vNormal; varying vec3 vView; float hash31(vec3 p){ p=fract(p*0.1031); p+=dot(p,p.yzx+33.33); return fract((p.x+p.y)*p.z); } float noise3(vec3 p){ vec3 i=floor(p); vec3 f=fract(p); f=f*f*(3.0-2.0*f); return mix(mix(mix(hash31(i),hash31(i+vec3(1,0,0)),f.x),mix(hash31(i+vec3(0,1,0)),hash31(i+vec3(1,1,0)),f.x),f.y),mix(mix(hash31(i+vec3(0,0,1)),hash31(i+vec3(1,0,1)),f.x),mix(hash31(i+vec3(0,1,1)),hash31(i+vec3(1,1,1)),f.x),f.y),f.z); } float fbm(vec3 p){ float v=0.0; float a=0.5; for(int i=0;i<3;i++){ v+=a*noise3(p); p=p*2.07+vec3(4.1,2.7,6.3); a*=0.5; } return v; } void main(){ float cells=fbm(vLocal*5.2+vec3(stellarTime*0.035,0.0,stellarTime*0.02)); float fine=noise3(vLocal*15.0-vec3(0.0,stellarTime*0.055,0.0)); float rim=pow(1.0-abs(dot(normalize(vNormal),normalize(vView))),2.1); float flare=pow(max(0.0,sin(cells*18.0+fine*8.0-stellarTime*0.42)),10.0); vec3 deep=vec3(0.62,0.075,0.012); vec3 warm=vec3(1.0,0.29,0.035); vec3 gold=vec3(1.0,0.69,0.16); vec3 hot=vec3(1.0,0.95,0.66); vec3 c=mix(deep,warm,clamp(cells*1.45,0.0,1.0)); c=mix(c,gold,clamp(fine*0.85+flare*0.35,0.0,1.0)); c=mix(c,hot,stellarHeat*0.2+rim*0.16); float alpha=0.12+rim*0.26+cells*0.08+flare*0.08; gl_FragColor=vec4(c*(0.9+flare*0.45+stellarHeat*0.15),alpha); }',
    transparent: true,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
    side: THREE.FrontSide
  });
  const surface = new THREE.Mesh(new THREE.SphereGeometry(2.45, 64, 40), surfaceMaterial);
  surface.userData.ignorePick = true;
  surface.renderOrder = 4;
  starGroup.add(surface);
  const shellWire = new THREE.Mesh(new THREE.SphereGeometry(2.47, 32, 20), new THREE.MeshBasicMaterial({ color: 0xffad55, wireframe: true, transparent: true, opacity: .035, depthWrite: false }));
  shellWire.userData.ignorePick = true;
  starGroup.add(shellWire);
  const zoneMaterial = new THREE.MeshBasicMaterial({ color: 0xffb15c, wireframe: true, transparent: true, opacity: .075, depthWrite: false });
  const radiativeZone = new THREE.Mesh(new THREE.SphereGeometry(1.62, 24, 16), zoneMaterial);
  radiativeZone.userData.ignorePick = true;
  starGroup.add(radiativeZone);
  const convectiveZone = new THREE.Mesh(new THREE.SphereGeometry(2.08, 28, 18), zoneMaterial.clone());
  convectiveZone.material.opacity = .045;
  convectiveZone.userData.ignorePick = true;
  starGroup.add(convectiveZone);

  const flareCount = reducedMotion ? 5 : 11;
  for (let i = 0; i < flareCount; i++){
    const angle = i / flareCount * Math.PI * 2 + srRnd(i, 84) * .35;
    const vertical = (srRnd(i, 85) - .5) * 1.5;
    const radius = 2.48;
    const flare = srSubjectGlowSprite(THREE, i % 3 === 0 ? 0xffd083 : 0xff6a2c, .48 + srRnd(i, 86) * .42, .22);
    flare.position.set(Math.cos(angle) * Math.sqrt(1 - vertical * vertical) * radius, vertical * radius, Math.sin(angle) * Math.sqrt(1 - vertical * vertical) * radius);
    flare.userData.ignorePick = true;
    starGroup.add(flare);
  }

  const coreGroup = new THREE.Group();
  coreGroup.position.copy(starCenter);
  coreGroup.userData.partKey = 'core';
  root.add(coreGroup);
  const coreMaterial = new THREE.ShaderMaterial({
    uniforms: { coreTime: { value: 0 }, coreHeat: { value: .5 }, coreFlash: { value: 0 } },
    vertexShader: 'varying vec3 vLocal; varying vec3 vNormal; varying vec3 vView; void main(){ vLocal=position; vNormal=normalize(normalMatrix*normal); vec4 mv=modelViewMatrix*vec4(position,1.0); vView=-mv.xyz; gl_Position=projectionMatrix*mv; }',
    fragmentShader: 'uniform float coreTime; uniform float coreHeat; uniform float coreFlash; varying vec3 vLocal; varying vec3 vNormal; varying vec3 vView; void main(){ float n=sin(vLocal.x*19.0+coreTime)*sin(vLocal.y*17.0-coreTime*1.3)*sin(vLocal.z*21.0+coreTime*0.7); float rim=pow(1.0-abs(dot(normalize(vNormal),normalize(vView))),1.6); vec3 orange=vec3(1.0,0.25,0.025); vec3 gold=vec3(1.0,0.72,0.18); vec3 white=vec3(1.0,0.98,0.82); vec3 c=mix(orange,gold,clamp(0.46+n*0.18+coreHeat*0.24,0.0,1.0)); c=mix(c,white,clamp(rim*0.34+coreFlash*0.55,0.0,0.9)); gl_FragColor=vec4(c*(1.0+coreFlash*0.4),0.94); }',
    transparent: true,
    depthWrite: false
  });
  const core = new THREE.Mesh(new THREE.SphereGeometry(.9, 48, 32), coreMaterial);
  core.renderOrder = 2;
  coreGroup.add(core);
  const coreGlow = new THREE.Mesh(new THREE.SphereGeometry(1.04, 40, 28), srSubjectGlowMaterial(THREE, 0xffa33d, .68));
  coreGlow.renderOrder = 3;
  coreGroup.add(coreGlow);
  const coreHit = new THREE.Mesh(new THREE.SphereGeometry(.98, 20, 14), new THREE.MeshBasicMaterial({ transparent: true, opacity: 0, depthWrite: false, colorWrite: false }));
  coreGroup.add(coreHit);
  const coreRings = [];
  for (let i = 0; i < 3; i++){
    const ring = new THREE.Mesh(new THREE.TorusGeometry(1.12 + i * .12, .012, 6, 72), new THREE.MeshBasicMaterial({ color: i === 1 ? 0xffe6a1 : 0xff8b38, transparent: true, opacity: .34, blending: THREE.AdditiveBlending, depthWrite: false }));
    ring.rotation.set(Math.PI * (.22 + i * .19), i * .7, i * .45);
    coreGroup.add(ring);
    coreRings.push(ring);
  }
  const collisionFlash = srSubjectGlowSprite(THREE, 0xfff1bd, 2.3, 0);
  collisionFlash.position.copy(starCenter);
  collisionFlash.userData.ignorePick = true;
  root.add(collisionFlash);

  const protonCount = reducedMotion ? 30 : 64;
  const protonMaterial = new THREE.MeshStandardMaterial({ color: 0xff725f, emissive: 0xb7281c, emissiveIntensity: .95, metalness: .12, roughness: .3 });
  const protonCloud = new THREE.InstancedMesh(new THREE.SphereGeometry(.085, 12, 8), protonMaterial, protonCount);
  protonCloud.userData.partKey = 'hydrogen';
  protonCloud.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
  root.add(protonCloud);
  const protonData = [];
  for (let i = 0; i < protonCount; i++){
    const angle = srRnd(i, 91) * Math.PI * 2;
    const vertical = (srRnd(i, 92) - .5) * 1.65;
    const radius = 1.02 + Math.pow(srRnd(i, 93), .65) * 1.12;
    protonData.push({ angle, vertical, radius, speed: .65 + srRnd(i, 94) * .7, seed: srRnd(i, 95) * Math.PI * 2 });
  }
  const hydrogenHit = new THREE.Mesh(new THREE.BoxGeometry(1.35, 1.35, 1.2), new THREE.MeshBasicMaterial({ transparent: true, opacity: 0, depthWrite: false, colorWrite: false }));
  hydrogenHit.position.copy(starCenter).add(new THREE.Vector3(-1.18, 1.05, .62));
  hydrogenHit.userData.partKey = 'hydrogen';
  root.add(hydrogenHit);

  const heroProtons = [];
  for (let i = 0; i < 4; i++){
    const group = new THREE.Group();
    group.userData.partKey = 'hydrogen';
    const material = new THREE.MeshStandardMaterial({ color: 0xff8068, emissive: 0xd53b24, emissiveIntensity: 1.25, metalness: .08, roughness: .25 });
    const sphere = new THREE.Mesh(new THREE.SphereGeometry(.13, 18, 12), material);
    group.add(sphere);
    const glow = srSubjectGlowSprite(THREE, 0xff8a55, .72, .36);
    glow.userData.ignorePick = true;
    group.add(glow);
    root.add(group);
    heroProtons.push({ group, material, glow, angle: i / 4 * Math.PI * 2 + .35, lift: (i - 1.5) * .22 });
  }

  const guideMaterial = new THREE.LineDashedMaterial({ color: 0xffc16b, dashSize: .09, gapSize: .12, transparent: true, opacity: .26, depthWrite: false });
  const guidePoints = [];
  for (let i = 0; i <= 96; i++){
    const angle = i / 96 * Math.PI * 2;
    guidePoints.push(new THREE.Vector3(starCenter.x + Math.cos(angle) * 2.88, 0, Math.sin(angle) * 2.88));
  }
  const orbitGuide = new THREE.Line(new THREE.BufferGeometry().setFromPoints(guidePoints), guideMaterial);
  orbitGuide.computeLineDistances();
  orbitGuide.userData.ignorePick = true;
  root.add(orbitGuide);

  const particleCanvas = document.createElement('canvas');
  particleCanvas.width = particleCanvas.height = 64;
  const particleContext = particleCanvas.getContext('2d');
  const particleGradient = particleContext.createRadialGradient(32, 32, 0, 32, 32, 32);
  particleGradient.addColorStop(0, 'rgba(255,255,255,1)');
  particleGradient.addColorStop(.18, 'rgba(255,255,255,.9)');
  particleGradient.addColorStop(.48, 'rgba(255,255,255,.22)');
  particleGradient.addColorStop(1, 'rgba(255,255,255,0)');
  particleContext.fillStyle = particleGradient;
  particleContext.fillRect(0, 0, 64, 64);
  const particleTexture = new THREE.CanvasTexture(particleCanvas);
  particleTexture.minFilter = THREE.LinearFilter;
  const photonCount = reducedMotion ? 22 : 58;
  const neutrinoCount = reducedMotion ? 8 : 20;
  const energyCount = photonCount + neutrinoCount;
  const energyPositions = new Float32Array(energyCount * 3);
  const energyColors = new Float32Array(energyCount * 3);
  const energyGeometry = new THREE.BufferGeometry();
  energyGeometry.setAttribute('position', new THREE.BufferAttribute(energyPositions, 3));
  energyGeometry.setAttribute('color', new THREE.BufferAttribute(energyColors, 3));
  const energyMaterial = new THREE.PointsMaterial({ size: .18, map: particleTexture, vertexColors: true, transparent: true, opacity: .95, blending: THREE.AdditiveBlending, depthWrite: false });
  const energyParticles = new THREE.Points(energyGeometry, energyMaterial);
  energyParticles.userData.ignorePick = true;
  root.add(energyParticles);
  const energyData = [];
  for (let i = 0; i < energyCount; i++){
    const angle = srRnd(i, 101) * Math.PI * 2;
    const vertical = (srRnd(i, 102) - .5) * 1.8;
    direction.set(Math.cos(angle) * Math.sqrt(Math.max(.02, 1 - vertical * vertical)), vertical, Math.sin(angle) * Math.sqrt(Math.max(.02, 1 - vertical * vertical))).normalize();
    const isNeutrino = i >= photonCount;
    energyData.push({ direction: direction.clone(), phase: srRnd(i, 103), speed: isNeutrino ? .15 + srRnd(i, 104) * .11 : .045 + srRnd(i, 105) * .065, neutrino: isNeutrino });
    color.copy(isNeutrino ? neutrinoColor : photonColor);
    energyColors[i * 3] = color.r;
    energyColors[i * 3 + 1] = color.g;
    energyColors[i * 3 + 2] = color.b;
  }

  const rayPositions = [];
  for (let i = 0; i < 12; i++){
    const angle = i / 12 * Math.PI * 2;
    const vertical = (srRnd(i, 111) - .5) * 1.2;
    direction.set(Math.cos(angle), vertical, Math.sin(angle)).normalize();
    rayPositions.push(starCenter.x + direction.x * .9, direction.y * .9, direction.z * .9);
    rayPositions.push(starCenter.x + direction.x * 3.35, direction.y * 3.35, direction.z * 3.35);
  }
  const rayGeometry = new THREE.BufferGeometry();
  rayGeometry.setAttribute('position', new THREE.Float32BufferAttribute(rayPositions, 3));
  const rays = new THREE.LineSegments(rayGeometry, new THREE.LineBasicMaterial({ color: 0xffbd66, transparent: true, opacity: .075, blending: THREE.AdditiveBlending, depthWrite: false }));
  rays.userData.ignorePick = true;
  root.add(rays);

  function plaque(text, width, accent = '#ffc46b', subtext = ''){
    const canvas = document.createElement('canvas');
    canvas.width = 768;
    canvas.height = 192;
    const context = canvas.getContext('2d');
    const gradient = context.createLinearGradient(0, 0, canvas.width, 0);
    gradient.addColorStop(0, 'rgba(11,17,31,.9)');
    gradient.addColorStop(1, 'rgba(25,18,29,.78)');
    context.fillStyle = gradient;
    context.beginPath();
    context.roundRect(8, 8, 752, 176, 28);
    context.fill();
    context.strokeStyle = accent;
    context.globalAlpha = .42;
    context.lineWidth = 3;
    context.stroke();
    context.globalAlpha = 1;
    context.textAlign = 'center';
    context.textBaseline = 'middle';
    context.fillStyle = accent;
    context.font = text.length > 18 ? '600 47px Arial, sans-serif' : '600 56px Arial, sans-serif';
    context.fillText(text, 384, subtext ? 76 : 98);
    if (subtext){
      context.fillStyle = 'rgba(205,220,238,.78)';
      context.font = '400 28px Arial, sans-serif';
      context.fillText(subtext, 384, 137);
    }
    const texture = new THREE.CanvasTexture(canvas);
    texture.minFilter = THREE.LinearFilter;
    texture.encoding = THREE.sRGBEncoding;
    const material = new THREE.SpriteMaterial({ map: texture, transparent: true, opacity: .9, depthWrite: false, depthTest: false });
    const sprite = new THREE.Sprite(material);
    sprite.scale.set(width, width * .25, 1);
    sprite.renderOrder = 6;
    sprite.userData.ignorePick = true;
    return sprite;
  }

  const chainGroup = new THREE.Group();
  chainGroup.position.set(2.8, .02, -8.2);
  camera.add(chainGroup);
  const chainHighlighter = srSubjectHighlighter(THREE, scene, chainGroup);
  const chainLineGeometry = new THREE.BufferGeometry().setFromPoints([
    new THREE.Vector3(chainX, 1.05, 0), new THREE.Vector3(chainX, -1.05, 0)
  ]);
  const chainLine = new THREE.Line(chainLineGeometry, new THREE.LineDashedMaterial({ color: 0xffbd69, dashSize: .08, gapSize: .1, transparent: true, opacity: .45, depthWrite: false }));
  chainLine.computeLineDistances();
  chainLine.userData.ignorePick = true;
  chainGroup.add(chainLine);

  function makeNucleus(protons, neutrons, size, partKey = ''){
    const group = new THREE.Group();
    if (partKey) group.userData.partKey = partKey;
    const protonMaterial = new THREE.MeshStandardMaterial({ color: 0xff735e, emissive: 0xa9271d, emissiveIntensity: .85, metalness: .1, roughness: .3 });
    const neutronMaterial = new THREE.MeshStandardMaterial({ color: 0x76d9f4, emissive: 0x1d6f91, emissiveIntensity: .72, metalness: .12, roughness: .32 });
    const positions = [
      [-1, 1, 1], [1, -1, 1], [1, 1, -1], [-1, -1, -1],
      [1, 0, 0], [-1, 0, 0], [0, 1, 0], [0, -1, 0]
    ];
    for (let i = 0; i < protons + neutrons; i++){
      const sphere = new THREE.Mesh(new THREE.SphereGeometry(size, 18, 12), i < protons ? protonMaterial : neutronMaterial);
      const p = positions[i];
      sphere.position.set(p[0] * size * .72, p[1] * size * .72, p[2] * size * .72);
      group.add(sphere);
    }
    return group;
  }

  const stages = [
    { y: 1.05, protons: 1, neutrons: 1, equation: 'p + p → D', accent: '#ff9c72', scale: .115 },
    { y: 0, protons: 2, neutrons: 1, equation: 'D + p → ³He', accent: '#ffd084', scale: .12 },
    { y: -1.05, protons: 2, neutrons: 2, equation: '³He + ³He → ⁴He', accent: '#fff0ad', scale: .125 }
  ];
  const stageGroups = [];
  stages.forEach((stage, index) => {
    const node = makeNucleus(stage.protons, stage.neutrons, stage.scale, index === 2 ? 'helium' : '');
    node.position.set(chainX, stage.y, .05);
    chainGroup.add(node);
    const halo = srSubjectGlowSprite(THREE, index === 2 ? 0xffdf88 : 0xff9859, index === 2 ? 1.55 : 1.15, .2);
    halo.position.copy(node.position);
    halo.userData.ignorePick = true;
    chainGroup.add(halo);
    const label = plaque(stage.equation, 1.45, stage.accent);
    label.position.set(chainX + .95, stage.y, .85);
    chainGroup.add(label);
    if (index === 2){
      const hit = new THREE.Mesh(new THREE.SphereGeometry(.55, 18, 12), new THREE.MeshBasicMaterial({ transparent: true, opacity: 0, depthWrite: false, colorWrite: false }));
      hit.position.copy(node.position);
      node.add(hit);
    }
    stageGroups.push({ node, halo, label });
  });
  const chainPulsePositions = new Float32Array(9 * 3);
  const chainPulseGeometry = new THREE.BufferGeometry();
  chainPulseGeometry.setAttribute('position', new THREE.BufferAttribute(chainPulsePositions, 3));
  const chainPulses = new THREE.Points(chainPulseGeometry, new THREE.PointsMaterial({ color: 0xffd58c, size: .13, map: particleTexture, transparent: true, opacity: .85, blending: THREE.AdditiveBlending, depthWrite: false }));
  chainPulses.userData.ignorePick = true;
  chainGroup.add(chainPulses);
  const netPlaque = plaque('4p → ⁴He + energy', 2.65, '#ffe6a3');
  netPlaque.position.set(starCenter.x, -2.88, .9);
  root.add(netPlaque);
  const gammaTag = plaque('γ  photon', .92, '#ffd27c');
  gammaTag.position.set(starCenter.x + 1.45, 2.02, 1.1);
  root.add(gammaTag);
  const neutrinoTag = plaque('ν  neutrino', 1.08, '#83e6ff');
  neutrinoTag.position.set(starCenter.x + 1.55, -2.02, 1.1);
  root.add(neutrinoTag);

  const labels = () => {
    const heliumPoint = new THREE.Vector3(chainX, -1.72, .72);
    chainGroup.localToWorld(heliumPoint);
    return [
      { key: 'hydrogen', point: new THREE.Vector3(starCenter.x - 1.25 + root.position.x, 1.28, .95), label: ['Hạt nhân hydro', 'Hydrogen nuclei', '氢核', '水素核', '수소핵', 'Noyaux d’hydrogène'] },
      { key: 'core', point: new THREE.Vector3(starCenter.x + root.position.x, .18, 1.02), label: ['Lõi sao', 'Stellar core', '恒星核心', '恒星コア', '항성 핵심', 'Cœur stellaire'] },
      { key: 'helium', point: heliumPoint, label: ['Helium và năng lượng', 'Helium and energy', '氦与能量', 'ヘリウムとエネルギー', '헬륨과 에너지', 'Hélium et énergie'] }
    ];
  };

  function update(time, state, delta, controls){
    const t = time * .001;
    const values = state.displayParams || state.params || [];
    const mass = clamp(srNum(values[0], 1), .5, 3);
    const temperature = clamp(srNum(values[1], 15), 8, 50);
    const rate = Math.pow(temperature / 15, 4) * Math.pow(mass, 3.5);
    const activity = clamp(Math.log10(rate + 1) / Math.log10(6001), .035, 1);
    const heat = clamp((temperature - 8) / 42, 0, 1);
    const progress = clamp(srNum(state.progress, 0), 0, 1);
    const fuelFraction = clamp(1 - progress * Math.pow(mass, 2.5) * Math.pow(15 / temperature, 2), 0, 1);
    const motion = reducedMotion ? .42 : 1;
    const cycleSpeed = .12 + activity * .32;
    const cycle = (t * cycleSpeed) % 1;
    const collisionPhase = cycle > .42 && cycle < .68 ? 1 - Math.abs((cycle - .55) / .13) : 0;
    const pulse = .5 + .5 * Math.sin(t * (1.2 + activity * 2.2));

    surfaceMaterial.uniforms.stellarTime.value = t * motion;
    surfaceMaterial.uniforms.stellarHeat.value = heat;
    coreMaterial.uniforms.coreTime.value = t * motion;
    coreMaterial.uniforms.coreHeat.value = heat;
    coreMaterial.uniforms.coreFlash.value = collisionPhase;
    corona.material.opacity = .13 + activity * .13 + pulse * .025;
    corona.material.color.copy(orangeColor).lerp(whiteColor, heat * .16);
    innerCorona.material.opacity = .16 + activity * .16 + collisionPhase * .08;
    coreLight.intensity = 2.1 + activity * 2.8 + collisionPhase * 2.2;
    coreLight.color.copy(orangeColor).lerp(whiteColor, heat * .35);
    core.scale.setScalar(1 + collisionPhase * .1 + pulse * .018);
    coreGlow.scale.setScalar(1 + collisionPhase * .16);
    collisionFlash.material.opacity = collisionPhase * .72;
    collisionFlash.scale.setScalar(1.4 + collisionPhase * 2.6);
    coreRings.forEach((ring, index) => {
      ring.rotation.z += delta * .00006 * motion * (index % 2 ? -1 : 1) * (1 + activity);
      ring.rotation.y += delta * .00004 * motion;
      ring.material.opacity = .2 + activity * .22 + collisionPhase * .16;
    });
    radiativeZone.rotation.y = t * .012 * motion;
    convectiveZone.rotation.y = -t * .018 * motion;
    shellWire.rotation.y = t * .008 * motion;
    orbitGuide.rotation.y = t * .008 * motion;

    for (let i = 0; i < protonCount; i++){
      const data = protonData[i];
      const angle = data.angle + t * (.08 + activity * .23) * data.speed * motion;
      const radius = data.radius * (1 + Math.sin(t * .45 + data.seed) * .025 * motion);
      const wobble = Math.sin(t * (.5 + activity) + data.seed) * .09 * motion;
      dummy.position.set(
        starCenter.x + Math.cos(angle) * radius,
        data.vertical * radius + wobble,
        Math.sin(angle) * radius
      );
      dummy.rotation.set(0, angle, 0);
      dummy.scale.setScalar(.82 + .2 * Math.sin(t * 1.1 + data.seed));
      dummy.updateMatrix();
      protonCloud.setMatrixAt(i, dummy.matrix);
    }
    protonCloud.instanceMatrix.needsUpdate = true;
    protonMaterial.emissiveIntensity = .68 + activity * .75 + pulse * .12;

    heroProtons.forEach((hero, index) => {
      const local = (cycle + index * .17) % 1;
      const converge = local < .5 ? smooth(local * 2) : 1 - smooth((local - .5) * 2);
      const radius = .18 + (1 - converge) * 1.48;
      const angle = hero.angle + t * (.18 + activity * .35) * motion;
      hero.group.position.set(
        starCenter.x + Math.cos(angle) * radius,
        hero.lift * (.4 + (1 - converge) * 1.5) + Math.sin(angle * 1.7) * .12 * (1 - converge),
        Math.sin(angle) * radius
      );
      const scale = .72 + converge * .5 + collisionPhase * .18;
      hero.group.scale.setScalar(scale);
      hero.material.emissiveIntensity = .9 + converge * 1.1;
      hero.glow.material.opacity = .18 + converge * .4;
    });

    for (let i = 0; i < energyCount; i++){
      const data = energyData[i];
      const speed = data.speed * (.72 + activity * 1.1) * motion;
      const phase = (data.phase + t * speed) % 1;
      const distance = .75 + phase * (data.neutrino ? 4.7 : 3.6);
      energyPositions[i * 3] = starCenter.x + data.direction.x * distance;
      energyPositions[i * 3 + 1] = data.direction.y * distance;
      energyPositions[i * 3 + 2] = data.direction.z * distance;
    }
    energyGeometry.attributes.position.needsUpdate = true;
    energyMaterial.opacity = .58 + activity * .36;

    stageGroups.forEach((stage, index) => {
      const local = (cycle + index * .26) % 1;
      const flash = Math.pow(Math.max(0, 1 - Math.abs(local - .48) / .2), 2);
      stage.node.scale.setScalar(1 + flash * .14);
      stage.halo.material.opacity = .1 + activity * .13 + flash * .28 + (index === 2 ? (1 - fuelFraction) * .12 : 0);
      stage.halo.scale.setScalar((index === 2 ? 1.55 : 1.15) * (1 + flash * .25));
      stage.label.material.opacity = .68 + flash * .3;
    });
    for (let i = 0; i < 9; i++){
      const phase = (t * (.18 + activity * .36) * motion + i / 9) % 1;
      chainPulsePositions[i * 3] = chainX;
      chainPulsePositions[i * 3 + 1] = 1.05 - phase * 2.1;
      chainPulsePositions[i * 3 + 2] = .08;
    }
    chainPulseGeometry.attributes.position.needsUpdate = true;
    rays.material.opacity = .035 + activity * .065;
    gammaTag.material.opacity = .48 + activity * .34;
    neutrinoTag.material.opacity = .52 + activity * .32;

    const aspect = camera.aspect || 1;
    const responsiveFit = aspect < .82 ? 1.55 : aspect < 1.35 ? 1.28 : aspect < 1.6 ? 1.08 : 1;
    const focusFit = state.componentFocus ? .68 : 1;
    srSubjectCamera(THREE, camera, controls, 12.8 * controls.zoom * responsiveFit * focusFit);
    chainGroup.position.set(Math.max(1.65, aspect * 3.15 - 1.95), .02, -8.2);
    camera.updateMatrixWorld(true);
    root.updateMatrixWorld(true);
    highlighter.update();
    chainHighlighter.update();
  }

  function pick(clientX, clientY){
    const rect = renderer.domElement.getBoundingClientRect();
    if (rect.width < 2 || rect.height < 2) return '';
    const pointer = new THREE.Vector2((clientX - rect.left) / rect.width * 2 - 1, -(clientY - rect.top) / rect.height * 2 + 1);
    const raycaster = new THREE.Raycaster();
    raycaster.params.Points.threshold = .08;
    raycaster.params.Line.threshold = .04;
    raycaster.setFromCamera(pointer, camera);
    const hits = raycaster.intersectObjects([...root.children, chainGroup], true);
    for (const hit of hits){
      let object = hit.object;
      while (object && object !== root){
        if (object.userData.partKey) return object.userData.partKey;
        object = object.parent;
      }
    }
    return '';
  }

  return {
    scene, camera, renderer, update, labels, pick,
    setHighlight: key => {
      highlighter.set(key);
      chainHighlighter.set(key);
    },
    dispose: () => srDisposeSubjectScene(scene)
  };
}

function srBuildRedDwarfScene(THREE, lesson, sim){
  const scene = new THREE.Scene();
  scene.background = new THREE.Color(0x03050b);
  const camera = new THREE.PerspectiveCamera(42, 1, .1, 90);
  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: false, powerPreference: 'high-performance' });
  renderer.setPixelRatio(Math.min(2, window.devicePixelRatio || 1));
  renderer.outputEncoding = THREE.sRGBEncoding;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.16;
  const root = new THREE.Group();
  root.position.x = -.55;
  scene.add(root, camera);
  const highlighter = srSubjectHighlighter(THREE, scene, root);
  const reducedMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches || false;
  const starCenter = new THREE.Vector3(-1, 0, 0);
  const dummy = new THREE.Object3D();
  const color = new THREE.Color();
  let focusBlend = 0;

  scene.add(new THREE.HemisphereLight(0xffd6c2, 0x170b1c, .78));
  const keyLight = new THREE.DirectionalLight(0xffc39b, 1.45);
  keyLight.position.set(-5, 7, 8);
  scene.add(keyLight);
  const rimLight = new THREE.DirectionalLight(0x6f8dff, .9);
  rimLight.position.set(6, 2, -6);
  scene.add(rimLight);
  const starLight = new THREE.PointLight(0xff5b2e, 1.8, 9, 2);
  starLight.position.copy(starCenter);
  root.add(starLight);

  const nebulaRed = srSubjectGlowSprite(THREE, 0x6f1d25, 30, .1);
  nebulaRed.position.set(-16, 9, -44);
  nebulaRed.material.depthTest = false;
  nebulaRed.renderOrder = -10;
  camera.add(nebulaRed);
  const nebulaBlue = srSubjectGlowSprite(THREE, 0x243d78, 34, .1);
  nebulaBlue.position.set(17, -8, -46);
  nebulaBlue.material.depthTest = false;
  nebulaBlue.renderOrder = -9;
  camera.add(nebulaBlue);

  const starCount = reducedMotion ? 320 : 560;
  const starPositions = new Float32Array(starCount * 3);
  const starColors = new Float32Array(starCount * 3);
  for (let i = 0; i < starCount; i++){
    const radius = 24 + srRnd(i, 301) * 31;
    const angle = srRnd(i, 302) * Math.PI * 2;
    const vertical = Math.acos(2 * srRnd(i, 303) - 1);
    starPositions[i * 3] = Math.sin(vertical) * Math.cos(angle) * radius;
    starPositions[i * 3 + 1] = Math.cos(vertical) * radius;
    starPositions[i * 3 + 2] = Math.sin(vertical) * Math.sin(angle) * radius;
    color.set(i % 6 === 0 ? 0xffc0a2 : i % 3 === 0 ? 0x9fbaff : 0xd9e5ff);
    starColors[i * 3] = color.r;
    starColors[i * 3 + 1] = color.g;
    starColors[i * 3 + 2] = color.b;
  }
  const backgroundGeometry = new THREE.BufferGeometry();
  backgroundGeometry.setAttribute('position', new THREE.BufferAttribute(starPositions, 3));
  backgroundGeometry.setAttribute('color', new THREE.BufferAttribute(starColors, 3));
  scene.add(new THREE.Points(backgroundGeometry, new THREE.PointsMaterial({ size: .052, vertexColors: true, transparent: true, opacity: .64, depthWrite: false })));

  const starGroup = new THREE.Group();
  starGroup.position.copy(starCenter);
  root.add(starGroup);
  const corona = srSubjectGlowSprite(THREE, 0xff432c, 6.4, .16);
  corona.position.copy(starCenter);
  corona.userData.ignorePick = true;
  root.add(corona);
  const innerCorona = srSubjectGlowSprite(THREE, 0xff8a45, 4.7, .18);
  innerCorona.position.copy(starCenter);
  innerCorona.userData.ignorePick = true;
  root.add(innerCorona);

  const surfaceMaterial = new THREE.ShaderMaterial({
    uniforms: { stellarTime: { value: 0 }, stellarMass: { value: .3 }, stellarFlare: { value: 0 } },
    vertexShader: 'varying vec3 vLocal; varying vec3 vNormal; varying vec3 vView; void main(){ vLocal=position; vNormal=normalize(normalMatrix*normal); vec4 mv=modelViewMatrix*vec4(position,1.0); vView=-mv.xyz; gl_Position=projectionMatrix*mv; }',
    fragmentShader: 'uniform float stellarTime; uniform float stellarMass; uniform float stellarFlare; varying vec3 vLocal; varying vec3 vNormal; varying vec3 vView; float hash31(vec3 p){ p=fract(p*0.1031); p+=dot(p,p.yzx+33.33); return fract((p.x+p.y)*p.z); } float noise3(vec3 p){ vec3 i=floor(p); vec3 f=fract(p); f=f*f*(3.0-2.0*f); return mix(mix(mix(hash31(i),hash31(i+vec3(1,0,0)),f.x),mix(hash31(i+vec3(0,1,0)),hash31(i+vec3(1,1,0)),f.x),f.y),mix(mix(hash31(i+vec3(0,0,1)),hash31(i+vec3(1,0,1)),f.x),mix(hash31(i+vec3(0,1,1)),hash31(i+vec3(1,1,1)),f.x),f.y),f.z); } float fbm(vec3 p){ float v=0.0; float a=0.5; for(int i=0;i<4;i++){ v+=a*noise3(p); p=p*2.03+vec3(3.7,5.1,2.9); a*=0.5; } return v; } void main(){ float cells=fbm(vLocal*7.0+vec3(stellarTime*0.025,0.0,0.0)); float fine=fbm(vLocal*19.0-vec3(0.0,stellarTime*0.035,0.0)); float spots=smoothstep(0.69,0.84,fbm(vLocal*4.2+vec3(7.0,2.0,stellarTime*0.008))); float rim=pow(1.0-abs(dot(normalize(vNormal),normalize(vView))),2.0); vec3 deep=vec3(0.28,0.025,0.018); vec3 red=vec3(0.78,0.09,0.035); vec3 orange=vec3(1.0,0.28,0.08); vec3 c=mix(deep,red,clamp(cells*1.5,0.0,1.0)); c=mix(c,orange,clamp(fine*0.5+stellarMass*0.22+stellarFlare*0.35,0.0,0.8)); c*=1.0-spots*0.68; c+=vec3(1.0,0.22,0.06)*rim*0.25; float alpha=0.34+rim*0.22+cells*0.12; gl_FragColor=vec4(c*(0.95+stellarFlare*0.35),alpha); }',
    transparent: true,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
    side: THREE.DoubleSide
  });
  const surface = new THREE.Mesh(new THREE.SphereGeometry(1.85, 52, 34), surfaceMaterial);
  surface.userData.partKey = 'envelope';
  surface.renderOrder = 4;
  starGroup.add(surface);
  const surfaceWire = new THREE.Mesh(new THREE.SphereGeometry(1.87, 26, 18), new THREE.MeshBasicMaterial({ color: 0xff7448, wireframe: true, transparent: true, opacity: .035, depthWrite: false }));
  surfaceWire.userData.partKey = 'envelope';
  starGroup.add(surfaceWire);

  const coreMaterial = new THREE.ShaderMaterial({
    uniforms: { coreTime: { value: 0 }, corePulse: { value: 0 } },
    vertexShader: 'varying vec3 vLocal; varying vec3 vNormal; varying vec3 vView; void main(){ vLocal=position; vNormal=normalize(normalMatrix*normal); vec4 mv=modelViewMatrix*vec4(position,1.0); vView=-mv.xyz; gl_Position=projectionMatrix*mv; }',
    fragmentShader: 'uniform float coreTime; uniform float corePulse; varying vec3 vLocal; varying vec3 vNormal; varying vec3 vView; void main(){ float n=sin(vLocal.x*24.0+coreTime)*sin(vLocal.y*21.0-coreTime*0.7)*sin(vLocal.z*23.0+coreTime*0.5); float rim=pow(1.0-abs(dot(normalize(vNormal),normalize(vView))),1.5); vec3 c=mix(vec3(1.0,0.18,0.025),vec3(1.0,0.68,0.18),clamp(0.52+n*0.16+rim*0.25+corePulse*0.18,0.0,1.0)); gl_FragColor=vec4(c,0.96); }',
    transparent: true,
    depthWrite: false
  });
  const core = new THREE.Mesh(new THREE.SphereGeometry(.58, 38, 26), coreMaterial);
  core.userData.partKey = 'core';
  core.renderOrder = 2;
  starGroup.add(core);
  const coreGlow = new THREE.Mesh(new THREE.SphereGeometry(.76, 32, 22), srSubjectGlowMaterial(THREE, 0xff6a2c, .58));
  coreGlow.userData.ignorePick = true;
  coreGlow.renderOrder = 3;
  starGroup.add(coreGlow);

  const loopCurves = [];
  const loopLines = [];
  const loopCount = reducedMotion ? 8 : 12;
  for (let i = 0; i < loopCount; i++){
    const angle = i / loopCount * Math.PI * 2;
    const radial = new THREE.Vector3(Math.cos(angle), 0, Math.sin(angle));
    const lift = (srRnd(i, 311) - .5) * .35;
    const points = [
      radial.clone().multiplyScalar(.42).add(new THREE.Vector3(0, -.48, 0)),
      radial.clone().multiplyScalar(1.05).add(new THREE.Vector3(0, -1.12 - lift, 0)),
      radial.clone().multiplyScalar(1.62).add(new THREE.Vector3(0, -.28, 0)),
      radial.clone().multiplyScalar(1.72).add(new THREE.Vector3(0, .66, 0)),
      radial.clone().multiplyScalar(1.26).add(new THREE.Vector3(0, 1.3 + lift, 0)),
      radial.clone().multiplyScalar(.52).add(new THREE.Vector3(0, .52, 0))
    ];
    const curve = new THREE.CatmullRomCurve3(points, true, 'catmullrom', .45);
    const samples = curve.getPoints(54);
    const colors = new Float32Array(samples.length * 3);
    samples.forEach((p, index) => {
      const radius = p.length();
      color.set(radius > 1.35 ? 0xff4c2c : 0xffb15c).lerp(new THREE.Color(0x7d2735), clamp((1.35 - radius) / 1.1, 0, .55));
      colors[index * 3] = color.r;
      colors[index * 3 + 1] = color.g;
      colors[index * 3 + 2] = color.b;
    });
    const geometry = new THREE.BufferGeometry().setFromPoints(samples);
    geometry.setAttribute('color', new THREE.BufferAttribute(colors, 3));
    const line = new THREE.Line(geometry, new THREE.LineBasicMaterial({ vertexColors: true, transparent: true, opacity: .4, blending: THREE.AdditiveBlending, depthWrite: false }));
    line.userData.partKey = 'envelope';
    starGroup.add(line);
    loopCurves.push(curve);
    loopLines.push(line);
  }

  const particleCanvas = document.createElement('canvas');
  particleCanvas.width = particleCanvas.height = 64;
  const particleContext = particleCanvas.getContext('2d');
  const particleGradient = particleContext.createRadialGradient(32, 32, 0, 32, 32, 32);
  particleGradient.addColorStop(0, 'rgba(255,255,255,1)');
  particleGradient.addColorStop(.2, 'rgba(255,255,255,.9)');
  particleGradient.addColorStop(.5, 'rgba(255,255,255,.2)');
  particleGradient.addColorStop(1, 'rgba(255,255,255,0)');
  particleContext.fillStyle = particleGradient;
  particleContext.fillRect(0, 0, 64, 64);
  const particleTexture = new THREE.CanvasTexture(particleCanvas);
  particleTexture.minFilter = THREE.LinearFilter;
  const convectionCount = loopCount * 2;
  const convectionPositions = new Float32Array(convectionCount * 3);
  const convectionColors = new Float32Array(convectionCount * 3);
  const convectionGeometry = new THREE.BufferGeometry();
  convectionGeometry.setAttribute('position', new THREE.BufferAttribute(convectionPositions, 3));
  convectionGeometry.setAttribute('color', new THREE.BufferAttribute(convectionColors, 3));
  for (let i = 0; i < convectionCount; i++){
    color.set(i % 2 ? 0x6fd7ff : 0xffb05c);
    convectionColors[i * 3] = color.r;
    convectionColors[i * 3 + 1] = color.g;
    convectionColors[i * 3 + 2] = color.b;
  }
  const convectionParticles = new THREE.Points(convectionGeometry, new THREE.PointsMaterial({ size: .15, map: particleTexture, vertexColors: true, transparent: true, opacity: .9, blending: THREE.AdditiveBlending, depthWrite: false }));
  convectionParticles.userData.partKey = 'envelope';
  starGroup.add(convectionParticles);

  const hydrogenCount = reducedMotion ? 24 : 42;
  const hydrogenMaterial = new THREE.MeshStandardMaterial({ color: 0xffc2a1, emissive: 0xb64228, emissiveIntensity: .72, metalness: .05, roughness: .38 });
  const hydrogenCloud = new THREE.InstancedMesh(new THREE.SphereGeometry(.048, 10, 7), hydrogenMaterial, hydrogenCount);
  hydrogenCloud.userData.partKey = 'core';
  hydrogenCloud.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
  starGroup.add(hydrogenCloud);
  const hydrogenData = [];
  for (let i = 0; i < hydrogenCount; i++){
    hydrogenData.push({ angle: srRnd(i, 321) * Math.PI * 2, vertical: (srRnd(i, 322) - .5) * 1.7, radius: .35 + srRnd(i, 323) * 1.05, speed: .3 + srRnd(i, 324) * .55 });
  }

  const flares = [];
  for (let i = 0; i < 3; i++){
    const angle = srRnd(i, 331) * Math.PI * 2;
    const radial = new THREE.Vector3(Math.cos(angle), .25 + srRnd(i, 332) * .55, Math.sin(angle)).normalize();
    const tangent = new THREE.Vector3(-radial.z, 0, radial.x).normalize();
    const points = [];
    for (let j = 0; j <= 20; j++){
      const p = j / 20;
      points.push(radial.clone().multiplyScalar(1.72 + Math.sin(p * Math.PI) * (.42 + i * .08)).add(tangent.clone().multiplyScalar((p - .5) * .34)));
    }
    const material = new THREE.LineBasicMaterial({ color: i === 1 ? 0xffb15c : 0xff5a35, transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false });
    const line = new THREE.Line(new THREE.BufferGeometry().setFromPoints(points), material);
    line.userData.partKey = 'envelope';
    starGroup.add(line);
    flares.push({ line, phase: srRnd(i, 333) });
  }

  const habitableBand = new THREE.Mesh(new THREE.RingGeometry(.88, 1, 72), new THREE.MeshBasicMaterial({ color: 0x54d7b0, transparent: true, opacity: .075, side: THREE.DoubleSide, blending: THREE.AdditiveBlending, depthWrite: false }));
  habitableBand.rotation.x = -Math.PI / 2;
  habitableBand.position.copy(starCenter);
  habitableBand.userData.partKey = 'evolution';
  root.add(habitableBand);
  const habitableRing = new THREE.Mesh(new THREE.TorusGeometry(1, .008, 5, 96), new THREE.MeshBasicMaterial({ color: 0x78e6c2, transparent: true, opacity: .38, blending: THREE.AdditiveBlending, depthWrite: false }));
  habitableRing.rotation.x = -Math.PI / 2;
  habitableRing.position.copy(starCenter);
  habitableRing.userData.partKey = 'evolution';
  root.add(habitableRing);
  const planet = new THREE.Group();
  planet.userData.partKey = 'evolution';
  const planetMesh = new THREE.Mesh(new THREE.SphereGeometry(.15, 24, 16), new THREE.MeshStandardMaterial({ color: 0x4b9fd8, emissive: 0x123e69, emissiveIntensity: .5, metalness: .08, roughness: .48 }));
  planet.add(planetMesh);
  const planetGlow = srSubjectGlowSprite(THREE, 0x62c9ff, .72, .34);
  planetGlow.userData.ignorePick = true;
  planet.add(planetGlow);
  const planetHit = new THREE.Mesh(new THREE.SphereGeometry(.28, 12, 9), new THREE.MeshBasicMaterial({ transparent: true, opacity: 0, depthWrite: false, colorWrite: false }));
  planet.add(planetHit);
  root.add(planet);

  function plaque(text, width, accent = '#ffad73'){
    const canvas = document.createElement('canvas');
    canvas.width = 1024;
    canvas.height = 192;
    const context = canvas.getContext('2d');
    const gradient = context.createLinearGradient(0, 0, canvas.width, 0);
    gradient.addColorStop(0, 'rgba(14,14,25,.92)');
    gradient.addColorStop(1, 'rgba(34,17,24,.84)');
    context.fillStyle = gradient;
    context.beginPath();
    context.roundRect(8, 8, 1008, 176, 28);
    context.fill();
    context.strokeStyle = accent;
    context.globalAlpha = .4;
    context.lineWidth = 3;
    context.stroke();
    context.globalAlpha = 1;
    context.textAlign = 'center';
    context.textBaseline = 'middle';
    context.fillStyle = accent;
    context.font = '600 54px Arial, sans-serif';
    context.fillText(text, 512, 98);
    const texture = new THREE.CanvasTexture(canvas);
    texture.minFilter = THREE.LinearFilter;
    texture.encoding = THREE.sRGBEncoding;
    const sprite = new THREE.Sprite(new THREE.SpriteMaterial({ map: texture, transparent: true, opacity: .9, depthWrite: false, depthTest: false }));
    sprite.scale.set(width, width * .1875, 1);
    sprite.renderOrder = 6;
    sprite.userData.ignorePick = true;
    return sprite;
  }

  const gaugeGroup = new THREE.Group();
  gaugeGroup.position.set(2.9, .02, -8.2);
  camera.add(gaugeGroup);
  const gaugeHighlighter = srSubjectHighlighter(THREE, scene, gaugeGroup);
  const gaugeSegments = [];
  const segmentCount = 30;
  for (let i = 0; i < segmentCount; i++){
    const angle = i / segmentCount * Math.PI * 2;
    const material = new THREE.MeshBasicMaterial({ color: i < 24 ? 0xff8a4c : 0x74384a, transparent: true, opacity: .62, depthWrite: false });
    const segment = new THREE.Mesh(new THREE.BoxGeometry(.045, .15, .025), material);
    segment.position.set(Math.cos(angle) * .82, Math.sin(angle) * .82, .02);
    segment.rotation.z = angle - Math.PI / 2;
    segment.userData.ignorePick = true;
    gaugeGroup.add(segment);
    gaugeSegments.push(material);
  }
  const gaugeRing = new THREE.Mesh(new THREE.TorusGeometry(.82, .012, 6, 80), new THREE.MeshBasicMaterial({ color: 0xffb071, transparent: true, opacity: .28, depthWrite: false }));
  gaugeRing.userData.ignorePick = true;
  gaugeGroup.add(gaugeRing);
  const pointer = new THREE.Group();
  const pointerBar = new THREE.Mesh(new THREE.BoxGeometry(.035, .6, .03), new THREE.MeshBasicMaterial({ color: 0xffe0a3, transparent: true, opacity: .9, depthWrite: false }));
  pointerBar.position.y = .3;
  pointerBar.userData.ignorePick = true;
  pointer.add(pointerBar);
  pointer.rotation.z = -Math.PI / 2;
  gaugeGroup.add(pointer);
  const gaugeCore = new THREE.Mesh(new THREE.SphereGeometry(.2, 24, 16), new THREE.MeshStandardMaterial({ color: 0xff7845, emissive: 0xc53b20, emissiveIntensity: 1.15, metalness: .08, roughness: .3 }));
  gaugeCore.userData.ignorePick = true;
  gaugeGroup.add(gaugeCore);
  const gaugeGlow = srSubjectGlowSprite(THREE, 0xff7b3e, .95, .28);
  gaugeGlow.userData.ignorePick = true;
  gaugeGroup.add(gaugeGlow);
  const miniOrbit = new THREE.Mesh(new THREE.TorusGeometry(.42, .009, 5, 48), new THREE.MeshBasicMaterial({ color: 0x74d9c2, transparent: true, opacity: .4, depthWrite: false }));
  miniOrbit.rotation.x = .5;
  miniOrbit.userData.ignorePick = true;
  gaugeGroup.add(miniOrbit);
  const miniPlanet = new THREE.Mesh(new THREE.SphereGeometry(.055, 12, 8), new THREE.MeshBasicMaterial({ color: 0x8ce8ff }));
  miniPlanet.userData.ignorePick = true;
  gaugeGroup.add(miniPlanet);
  const gaugeHit = new THREE.Mesh(new THREE.CircleGeometry(1.05, 40), new THREE.MeshBasicMaterial({ transparent: true, opacity: 0, depthWrite: false, colorWrite: false, side: THREE.DoubleSide }));
  gaugeHit.position.z = .08;
  gaugeHit.userData.partKey = 'evolution';
  gaugeGroup.add(gaugeHit);
  const fusionPlaque = plaque('H → He', 1.05);
  fusionPlaque.position.set(0, 1.35, .08);
  gaugeGroup.add(fusionPlaque);
  const lifetimePlaque = plaque('t ≫ 10 Ga', 1.35, '#ffe0a3');
  lifetimePlaque.position.set(0, -1.28, .08);
  gaugeGroup.add(lifetimePlaque);
  const massPlaque = plaque('M ↓   t ↑', 1.08);
  massPlaque.position.set(0, -.98, .08);
  gaugeGroup.add(massPlaque);

  const labels = () => {
    const corePoint = new THREE.Vector3(0, 0, .62);
    const envelopePoint = new THREE.Vector3(1.35, .72, .55);
    const evolutionPoint = new THREE.Vector3(0, .08, .18);
    starGroup.localToWorld(corePoint);
    starGroup.localToWorld(envelopePoint);
    gaugeGroup.localToWorld(evolutionPoint);
    return [
      { key: 'core', point: corePoint, label: ['Lõi nhiệt hạch', 'Fusion core', '热核核心', '融合コア', '융합 핵심부', 'Cœur de fusion'] },
      { key: 'envelope', point: envelopePoint, label: ['Lớp vỏ đối lưu', 'Convective envelope', '对流包层', '対流層', '대류 외피', 'Enveloppe convective'] },
      { key: 'evolution', point: evolutionPoint, label: ['Tiến hóa chậm', 'Slow evolution', '缓慢演化', '緩やかな進化', '느린 진화', 'Évolution lente'] }
    ];
  };

  function update(time, state, delta, controls){
    const t = time * .001;
    const values = state.displayParams || state.params || [];
    const mass = clamp(srNum(values[0], .2), .08, .6);
    const metallicity = clamp(srNum(values[1], 2), .1, 4);
    const massNorm = (mass - .08) / .52;
    const metalNorm = (metallicity - .1) / 3.9;
    const luminosity = .02 * mass * mass / (1 + .1 * (metallicity - 2));
    const hzDistance = Math.sqrt(Math.max(0, luminosity));
    const motion = reducedMotion ? .4 : 1;
    const pulse = .5 + .5 * Math.sin(t * (.7 + massNorm * .5) * motion);
    const flareWave = Math.pow(Math.max(0, Math.sin(t * .42 * motion + 1.2)), 18) * (.35 + metalNorm * .4);
    const fuel = clamp(1 - srNum(state.progress, 0) * (.035 + massNorm * .025), .88, 1);

    surfaceMaterial.uniforms.stellarTime.value = t * motion;
    surfaceMaterial.uniforms.stellarMass.value = massNorm;
    surfaceMaterial.uniforms.stellarFlare.value = flareWave;
    coreMaterial.uniforms.coreTime.value = t * motion;
    coreMaterial.uniforms.corePulse.value = pulse;
    starGroup.scale.setScalar(.9 + massNorm * .16);
    core.scale.setScalar(1 + pulse * .035);
    coreGlow.scale.setScalar(1 + pulse * .06);
    starLight.intensity = 1.05 + massNorm * 1.2 + flareWave * .8;
    corona.material.opacity = .1 + massNorm * .09 + flareWave * .08;
    innerCorona.material.opacity = .12 + massNorm * .1 + pulse * .025;
    surfaceWire.rotation.y = t * .006 * motion;

    const convectionSpeed = .028 + massNorm * .065;
    for (let i = 0; i < convectionCount; i++){
      const curve = loopCurves[Math.floor(i / 2)];
      const phase = (t * convectionSpeed * motion + i * .137 + Math.floor(i / 2) * .083) % 1;
      const p = curve.getPointAt(phase);
      convectionPositions[i * 3] = p.x;
      convectionPositions[i * 3 + 1] = p.y;
      convectionPositions[i * 3 + 2] = p.z;
    }
    convectionGeometry.attributes.position.needsUpdate = true;
    loopLines.forEach((line, index) => {
      line.material.opacity = .26 + metalNorm * .16 + pulse * .06 + (index % 3 === 0 ? .06 : 0);
    });

    for (let i = 0; i < hydrogenCount; i++){
      const data = hydrogenData[i];
      const angle = data.angle + t * .035 * data.speed * motion;
      const radius = data.radius * (1 + Math.sin(t * .18 + data.angle) * .018 * motion);
      dummy.position.set(Math.cos(angle) * radius, data.vertical * radius, Math.sin(angle) * radius);
      dummy.rotation.set(0, angle, 0);
      dummy.scale.setScalar(.8 + pulse * .18);
      dummy.updateMatrix();
      hydrogenCloud.setMatrixAt(i, dummy.matrix);
    }
    hydrogenCloud.instanceMatrix.needsUpdate = true;
    hydrogenMaterial.emissiveIntensity = .55 + massNorm * .4 + pulse * .12;

    flares.forEach((flare, index) => {
      const phase = (t * (.035 + index * .008) * motion + flare.phase) % 1;
      const strength = phase < .16 ? Math.pow(Math.sin(phase / .16 * Math.PI), 6) : 0;
      flare.line.material.opacity = strength * (.35 + metalNorm * .45 + flareWave * .25);
      flare.line.scale.setScalar(1 + strength * .04);
    });

    const orbitRadius = 2.55 + clamp(hzDistance * 12, 0, 1.25);
    habitableBand.scale.setScalar(orbitRadius);
    habitableRing.scale.setScalar(orbitRadius);
    habitableBand.material.opacity = .045 + massNorm * .045;
    habitableRing.material.opacity = .24 + massNorm * .22;
    const orbitAngle = t * (.035 + massNorm * .055) * motion;
    planet.position.set(starCenter.x + Math.cos(orbitAngle) * orbitRadius, Math.sin(orbitAngle * .7) * .22, Math.sin(orbitAngle) * orbitRadius);
    planetMesh.rotation.y = t * .12 * motion;

    const activeSegments = Math.round(20 + fuel * 10);
    gaugeSegments.forEach((material, index) => {
      const active = index < activeSegments;
      material.opacity = active ? .55 + pulse * .12 : .1;
      material.color.set(active ? (index < activeSegments - 4 ? 0xff7845 : 0xffc072) : 0x51303d);
    });
    pointer.rotation.z = -Math.PI / 2 + srNum(state.progress, 0) * .12;
    gaugeCore.scale.setScalar(1 + pulse * .06);
    gaugeGlow.material.opacity = .2 + pulse * .08;
    const miniAngle = t * .18 * motion;
    miniPlanet.position.set(Math.cos(miniAngle) * .42, Math.sin(miniAngle) * .21, Math.sin(miniAngle) * .36);
    fusionPlaque.material.opacity = .82 + pulse * .1;
    lifetimePlaque.material.opacity = .86 + fuel * .08;

    const aspect = camera.aspect || 1;
    const responsiveFit = aspect < .82 ? 1.5 : aspect < 1.35 ? 1.24 : aspect < 1.6 ? 1.06 : 1;
    const baseScale = aspect < .82 ? .62 : aspect < 1.25 ? .74 : aspect < 1.6 ? .9 : 1;
    const baseX = Math.max(1.22, aspect * 2.75 - 1.85);
    const focusTarget = state.componentFocus ? 1 : 0;
    focusBlend += (focusTarget - focusBlend) * (1 - Math.exp(-Math.max(0, delta) / 140));
    root.position.x = aspect < .82 ? -.1 : -.55;
    gaugeGroup.scale.setScalar(baseScale * (1 + focusBlend * .18));
    gaugeGroup.position.set(baseX * (1 - focusBlend), .02 + focusBlend * .04, -8.2);
    srSubjectCamera(THREE, camera, controls, 13.4 * controls.zoom * responsiveFit * (state.componentFocus ? .84 : 1));
    camera.updateMatrixWorld(true);
    root.updateMatrixWorld(true);
    highlighter.update();
    gaugeHighlighter.update();
  }

  function pick(clientX, clientY){
    const rect = renderer.domElement.getBoundingClientRect();
    if (rect.width < 2 || rect.height < 2) return '';
    const pointerVector = new THREE.Vector2((clientX - rect.left) / rect.width * 2 - 1, -(clientY - rect.top) / rect.height * 2 + 1);
    const raycaster = new THREE.Raycaster();
    raycaster.params.Points.threshold = .08;
    raycaster.params.Line.threshold = .045;
    raycaster.setFromCamera(pointerVector, camera);
    const hits = raycaster.intersectObjects([...root.children, gaugeGroup], true);
    let picked = '';
    for (const hit of hits){
      let object = hit.object;
      while (object && object !== root){
        if (object.userData.partKey){
          if (object.userData.partKey === 'core') return 'core';
          if (!picked) picked = object.userData.partKey;
        }
        object = object.parent;
      }
    }
    return picked;
  }

  return {
    scene, camera, renderer, update, labels, pick,
    setHighlight: key => {
      highlighter.set(key);
      gaugeHighlighter.set(key);
    },
    dispose: () => srDisposeSubjectScene(scene)
  };
}

function srBuildSunLifeScene(THREE, lesson, sim){
  const scene = new THREE.Scene();
  scene.background = new THREE.Color(0x02040b);
  const camera = new THREE.PerspectiveCamera(42, 1, .1, 100);
  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: false, powerPreference: 'high-performance' });
  renderer.setPixelRatio(Math.min(2, window.devicePixelRatio || 1));
  renderer.outputEncoding = THREE.sRGBEncoding;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.18;
  const root = new THREE.Group();
  root.position.x = -.58;
  scene.add(root, camera);
  const highlighter = srSubjectHighlighter(THREE, scene, root);
  const reducedMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches || false;
  const starCenter = new THREE.Vector3(-.72, 0, 0);
  const dummy = new THREE.Object3D();
  const color = new THREE.Color();
  let focusBlend = 0;
  let markerY = 1.2;
  let plaqueLanguage = '';

  scene.add(new THREE.HemisphereLight(0xffedcf, 0x101831, .82));
  const keyLight = new THREE.DirectionalLight(0xffd19a, 1.5);
  keyLight.position.set(-5, 7, 9);
  scene.add(keyLight);
  const rimLight = new THREE.DirectionalLight(0x76a7ff, 1.05);
  rimLight.position.set(6, 1, -7);
  scene.add(rimLight);
  const starLight = new THREE.PointLight(0xffb13b, 2.1, 14, 2);
  starLight.position.copy(starCenter);
  root.add(starLight);

  const nebulaWarm = srSubjectGlowSprite(THREE, 0x713117, 34, .11);
  nebulaWarm.position.set(-18, 10, -48);
  nebulaWarm.material.depthTest = false;
  nebulaWarm.renderOrder = -10;
  camera.add(nebulaWarm);
  const nebulaCool = srSubjectGlowSprite(THREE, 0x243f79, 38, .1);
  nebulaCool.position.set(18, -9, -50);
  nebulaCool.material.depthTest = false;
  nebulaCool.renderOrder = -9;
  camera.add(nebulaCool);

  const starCount = reducedMotion ? 300 : 540;
  const starPositions = new Float32Array(starCount * 3);
  const starColors = new Float32Array(starCount * 3);
  for (let i = 0; i < starCount; i++){
    const radius = 26 + srRnd(i, 401) * 34;
    const angle = srRnd(i, 402) * Math.PI * 2;
    const vertical = Math.acos(2 * srRnd(i, 403) - 1);
    starPositions[i * 3] = Math.sin(vertical) * Math.cos(angle) * radius;
    starPositions[i * 3 + 1] = Math.cos(vertical) * radius;
    starPositions[i * 3 + 2] = Math.sin(vertical) * Math.sin(angle) * radius;
    color.set(i % 7 === 0 ? 0xffc38f : i % 3 === 0 ? 0x9db8ff : 0xe4ecff);
    starColors[i * 3] = color.r;
    starColors[i * 3 + 1] = color.g;
    starColors[i * 3 + 2] = color.b;
  }
  const backgroundGeometry = new THREE.BufferGeometry();
  backgroundGeometry.setAttribute('position', new THREE.BufferAttribute(starPositions, 3));
  backgroundGeometry.setAttribute('color', new THREE.BufferAttribute(starColors, 3));
  scene.add(new THREE.Points(backgroundGeometry, new THREE.PointsMaterial({ size: .055, vertexColors: true, transparent: true, opacity: .62, depthWrite: false })));

  const starGroup = new THREE.Group();
  starGroup.position.copy(starCenter);
  root.add(starGroup);
  const corona = srSubjectGlowSprite(THREE, 0xff8b2c, 6.2, .17);
  corona.position.copy(starCenter);
  corona.userData.ignorePick = true;
  root.add(corona);
  const innerCorona = srSubjectGlowSprite(THREE, 0xffd56b, 4.3, .2);
  innerCorona.position.copy(starCenter);
  innerCorona.userData.ignorePick = true;
  root.add(innerCorona);

  const surfaceMaterial = new THREE.ShaderMaterial({
    uniforms: { stellarTime: { value: 0 }, stellarGiant: { value: 0 }, stellarDwarf: { value: 0 }, stellarActivity: { value: .5 } },
    vertexShader: 'varying vec3 vLocal; varying vec3 vNormal; varying vec3 vView; void main(){ vLocal=position; vNormal=normalize(normalMatrix*normal); vec4 mv=modelViewMatrix*vec4(position,1.0); vView=-mv.xyz; gl_Position=projectionMatrix*mv; }',
    fragmentShader: 'uniform float stellarTime; uniform float stellarGiant; uniform float stellarDwarf; uniform float stellarActivity; varying vec3 vLocal; varying vec3 vNormal; varying vec3 vView; float hash31(vec3 p){ p=fract(p*0.1031); p+=dot(p,p.yzx+33.33); return fract((p.x+p.y)*p.z); } float noise3(vec3 p){ vec3 i=floor(p); vec3 f=fract(p); f=f*f*(3.0-2.0*f); return mix(mix(mix(hash31(i),hash31(i+vec3(1,0,0)),f.x),mix(hash31(i+vec3(0,1,0)),hash31(i+vec3(1,1,0)),f.x),f.y),mix(mix(hash31(i+vec3(0,0,1)),hash31(i+vec3(1,0,1)),f.x),mix(hash31(i+vec3(0,1,1)),hash31(i+vec3(1,1,1)),f.x),f.y),f.z); } float fbm(vec3 p){ float v=0.0; float a=0.5; for(int i=0;i<4;i++){ v+=a*noise3(p); p=p*2.04+vec3(4.1,2.7,5.3); a*=0.5; } return v; } void main(){ if(vLocal.z>0.16 && vLocal.x>-0.30) discard; float cells=fbm(vLocal*8.5+vec3(stellarTime*0.018,0.0,0.0)); float fine=fbm(vLocal*23.0-vec3(0.0,stellarTime*0.026,0.0)); float spots=smoothstep(0.70,0.86,fbm(vLocal*4.8+vec3(8.0,3.0,stellarTime*0.006))); float rim=pow(1.0-abs(dot(normalize(vNormal),normalize(vView))),2.2); vec3 gold=vec3(1.0,0.62,0.16); vec3 hot=vec3(1.0,0.88,0.48); vec3 red=vec3(0.72,0.075,0.025); vec3 c=mix(gold,hot,clamp(cells*0.8+stellarActivity*0.25,0.0,1.0)); c=mix(c,red,stellarGiant*0.88); c=mix(c,vec3(0.72,0.88,1.0),stellarDwarf); c*=0.82+fine*0.42; c*=1.0-spots*(0.5-stellarDwarf*0.35); c+=vec3(1.0,0.38,0.08)*rim*(0.24+stellarGiant*0.2); gl_FragColor=vec4(c,1.0); }',
    side: THREE.DoubleSide
  });
  const surface = new THREE.Mesh(new THREE.SphereGeometry(1, 56, 38), surfaceMaterial);
  surface.userData.partKey = 'envelope';
  starGroup.add(surface);
  const surfaceWire = new THREE.Mesh(new THREE.SphereGeometry(1.006, 30, 20), new THREE.MeshBasicMaterial({ color: 0xffd17b, wireframe: true, transparent: true, opacity: .045, depthWrite: false }));
  surfaceWire.userData.partKey = 'envelope';
  starGroup.add(surfaceWire);

  const radiativeMaterial = new THREE.ShaderMaterial({
    uniforms: { radiativeTime: { value: 0 }, radiativeStrength: { value: 1 } },
    vertexShader: 'varying vec3 vLocal; varying vec3 vNormal; varying vec3 vView; void main(){ vLocal=position; vNormal=normalize(normalMatrix*normal); vec4 mv=modelViewMatrix*vec4(position,1.0); vView=-mv.xyz; gl_Position=projectionMatrix*mv; }',
    fragmentShader: 'uniform float radiativeTime; uniform float radiativeStrength; varying vec3 vLocal; varying vec3 vNormal; varying vec3 vView; void main(){ if(vLocal.z>0.08 && vLocal.x>-0.16) discard; float bands=sin(vLocal.y*28.0+sin(vLocal.x*15.0+radiativeTime*0.22)*2.2+radiativeTime*0.35); float veins=sin(vLocal.x*34.0-vLocal.z*21.0+radiativeTime*0.18); float rim=pow(1.0-abs(dot(normalize(vNormal),normalize(vView))),1.4); float glow=clamp(0.32+bands*0.12+veins*0.08+rim*0.38,0.0,1.0); vec3 c=mix(vec3(0.95,0.20,0.035),vec3(1.0,0.72,0.22),glow); gl_FragColor=vec4(c,(0.20+glow*0.42)*radiativeStrength); }',
    transparent: true,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
    side: THREE.DoubleSide
  });
  const radiativeZone = new THREE.Mesh(new THREE.SphereGeometry(.7, 44, 30), radiativeMaterial);
  radiativeZone.userData.partKey = 'shell';
  radiativeZone.renderOrder = 2;
  starGroup.add(radiativeZone);
  const radiativeWire = new THREE.Mesh(new THREE.SphereGeometry(.706, 24, 16), new THREE.MeshBasicMaterial({ color: 0xffb347, wireframe: true, transparent: true, opacity: .08, depthWrite: false }));
  radiativeWire.userData.partKey = 'shell';
  starGroup.add(radiativeWire);

  const coreMaterial = new THREE.ShaderMaterial({
    uniforms: { coreTime: { value: 0 }, corePulse: { value: 0 }, coreStage: { value: 0 } },
    vertexShader: 'varying vec3 vLocal; varying vec3 vNormal; varying vec3 vView; void main(){ vLocal=position; vNormal=normalize(normalMatrix*normal); vec4 mv=modelViewMatrix*vec4(position,1.0); vView=-mv.xyz; gl_Position=projectionMatrix*mv; }',
    fragmentShader: 'uniform float coreTime; uniform float corePulse; uniform float coreStage; varying vec3 vLocal; varying vec3 vNormal; varying vec3 vView; void main(){ float n=sin(vLocal.x*31.0+coreTime)*sin(vLocal.y*27.0-coreTime*0.8)*sin(vLocal.z*29.0+coreTime*0.6); float rim=pow(1.0-abs(dot(normalize(vNormal),normalize(vView))),1.3); vec3 c=mix(vec3(1.0,0.24,0.025),vec3(1.0,0.86,0.36),clamp(0.5+n*0.18+rim*0.25+corePulse*0.12,0.0,1.0)); c=mix(c,vec3(0.72,0.88,1.0),coreStage); gl_FragColor=vec4(c*(1.0+corePulse*0.16),0.98); }',
    transparent: true,
    depthWrite: false
  });
  const core = new THREE.Mesh(new THREE.SphereGeometry(.265, 36, 24), coreMaterial);
  core.userData.partKey = 'core';
  core.renderOrder = 3;
  starGroup.add(core);
  const coreGlow = new THREE.Mesh(new THREE.SphereGeometry(.36, 30, 20), srSubjectGlowMaterial(THREE, 0xff7b21, .66));
  coreGlow.userData.ignorePick = true;
  coreGlow.renderOrder = 4;
  starGroup.add(coreGlow);

  const particleCanvas = document.createElement('canvas');
  particleCanvas.width = particleCanvas.height = 64;
  const particleContext = particleCanvas.getContext('2d');
  const particleGradient = particleContext.createRadialGradient(32, 32, 0, 32, 32, 32);
  particleGradient.addColorStop(0, 'rgba(255,255,255,1)');
  particleGradient.addColorStop(.2, 'rgba(255,255,255,.9)');
  particleGradient.addColorStop(.5, 'rgba(255,255,255,.2)');
  particleGradient.addColorStop(1, 'rgba(255,255,255,0)');
  particleContext.fillStyle = particleGradient;
  particleContext.fillRect(0, 0, 64, 64);
  const particleTexture = new THREE.CanvasTexture(particleCanvas);
  particleTexture.minFilter = THREE.LinearFilter;

  const photonCount = reducedMotion ? 18 : 34;
  const photonPositions = new Float32Array(photonCount * 3);
  const photonColors = new Float32Array(photonCount * 3);
  const photonGeometry = new THREE.BufferGeometry();
  photonGeometry.setAttribute('position', new THREE.BufferAttribute(photonPositions, 3));
  photonGeometry.setAttribute('color', new THREE.BufferAttribute(photonColors, 3));
  const photonData = [];
  for (let i = 0; i < photonCount; i++){
    photonData.push({ angle: srRnd(i, 411) * Math.PI * 2, vertical: (srRnd(i, 412) - .5) * 1.3, phase: srRnd(i, 413), speed: .06 + srRnd(i, 414) * .08 });
  }
  const photons = new THREE.Points(photonGeometry, new THREE.PointsMaterial({ size: .075, map: particleTexture, vertexColors: true, transparent: true, opacity: .9, blending: THREE.AdditiveBlending, depthWrite: false }));
  photons.userData.partKey = 'shell';
  starGroup.add(photons);

  const loopCurves = [];
  const loopLines = [];
  const loopCount = reducedMotion ? 7 : 11;
  for (let i = 0; i < loopCount; i++){
    const angle = i / loopCount * Math.PI * 2;
    const radial = new THREE.Vector3(Math.cos(angle), 0, Math.sin(angle));
    const lift = (srRnd(i, 421) - .5) * .16;
    const curve = new THREE.CatmullRomCurve3([
      radial.clone().multiplyScalar(.62).add(new THREE.Vector3(0, -.38, 0)),
      radial.clone().multiplyScalar(.88).add(new THREE.Vector3(0, -.72 - lift, 0)),
      radial.clone().multiplyScalar(.98).add(new THREE.Vector3(0, -.2, 0)),
      radial.clone().multiplyScalar(.97).add(new THREE.Vector3(0, .48, 0)),
      radial.clone().multiplyScalar(.78).add(new THREE.Vector3(0, .76 + lift, 0)),
      radial.clone().multiplyScalar(.61).add(new THREE.Vector3(0, .36, 0))
    ], true, 'catmullrom', .45);
    const line = new THREE.Line(new THREE.BufferGeometry().setFromPoints(curve.getPoints(42)), new THREE.LineBasicMaterial({ color: i % 3 === 0 ? 0xffe6a3 : 0xff7a32, transparent: true, opacity: .3, blending: THREE.AdditiveBlending, depthWrite: false }));
    line.userData.partKey = 'envelope';
    starGroup.add(line);
    loopCurves.push(curve);
    loopLines.push(line);
  }
  const convectionCount = loopCount * 2;
  const convectionPositions = new Float32Array(convectionCount * 3);
  const convectionColors = new Float32Array(convectionCount * 3);
  const convectionGeometry = new THREE.BufferGeometry();
  convectionGeometry.setAttribute('position', new THREE.BufferAttribute(convectionPositions, 3));
  convectionGeometry.setAttribute('color', new THREE.BufferAttribute(convectionColors, 3));
  for (let i = 0; i < convectionCount; i++){
    color.set(i % 2 ? 0x78d9ff : 0xffd27a);
    convectionColors[i * 3] = color.r;
    convectionColors[i * 3 + 1] = color.g;
    convectionColors[i * 3 + 2] = color.b;
  }
  const convectionParticles = new THREE.Points(convectionGeometry, new THREE.PointsMaterial({ size: .06, map: particleTexture, vertexColors: true, transparent: true, opacity: .9, blending: THREE.AdditiveBlending, depthWrite: false }));
  convectionParticles.userData.partKey = 'envelope';
  starGroup.add(convectionParticles);

  const fuelCount = reducedMotion ? 18 : 30;
  const fuelMaterial = new THREE.MeshStandardMaterial({ color: 0xffe1a3, emissive: 0xd76b16, emissiveIntensity: .8, metalness: .04, roughness: .34 });
  const fuelCloud = new THREE.InstancedMesh(new THREE.SphereGeometry(.032, 9, 6), fuelMaterial, fuelCount);
  fuelCloud.userData.partKey = 'core';
  fuelCloud.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
  starGroup.add(fuelCloud);
  const fuelData = [];
  for (let i = 0; i < fuelCount; i++){
    fuelData.push({ angle: srRnd(i, 431) * Math.PI * 2, vertical: (srRnd(i, 432) - .5) * 1.5, radius: .12 + srRnd(i, 433) * .34, speed: .4 + srRnd(i, 434) * .8 });
  }

  const ejectaGroup = new THREE.Group();
  ejectaGroup.position.copy(starCenter);
  root.add(ejectaGroup);
  const ejectaRings = [];
  for (let i = 0; i < 3; i++){
    const material = new THREE.MeshBasicMaterial({ color: i === 1 ? 0x67e8f9 : i === 2 ? 0xa78bfa : 0xfb923c, transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false });
    const ring = new THREE.Mesh(new THREE.TorusGeometry(1, .012 + i * .004, 6, 96), material);
    ring.rotation.set(.55 + i * .42, .2 + i * .7, i * .8);
    ring.userData.partKey = 'envelope';
    ejectaGroup.add(ring);
    ejectaRings.push(ring);
  }
  const ejectaCount = reducedMotion ? 90 : 170;
  const ejectaPositions = new Float32Array(ejectaCount * 3);
  const ejectaColors = new Float32Array(ejectaCount * 3);
  for (let i = 0; i < ejectaCount; i++){
    const angle = srRnd(i, 441) * Math.PI * 2;
    const vertical = (srRnd(i, 442) - .5) * .7;
    const radius = 1.05 + srRnd(i, 443) * .85;
    ejectaPositions[i * 3] = Math.cos(angle) * radius;
    ejectaPositions[i * 3 + 1] = vertical * radius;
    ejectaPositions[i * 3 + 2] = Math.sin(angle) * radius;
    color.set(i % 3 === 0 ? 0x67e8f9 : i % 2 ? 0xfb923c : 0xa78bfa);
    ejectaColors[i * 3] = color.r;
    ejectaColors[i * 3 + 1] = color.g;
    ejectaColors[i * 3 + 2] = color.b;
  }
  const ejectaGeometry = new THREE.BufferGeometry();
  ejectaGeometry.setAttribute('position', new THREE.BufferAttribute(ejectaPositions, 3));
  ejectaGeometry.setAttribute('color', new THREE.BufferAttribute(ejectaColors, 3));
  const ejectaPoints = new THREE.Points(ejectaGeometry, new THREE.PointsMaterial({ size: .055, map: particleTexture, vertexColors: true, transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false }));
  ejectaPoints.userData.partKey = 'envelope';
  ejectaGroup.add(ejectaPoints);

  function plaque(text, width, accent = '#ffd58a'){
    const canvas = document.createElement('canvas');
    canvas.width = 1024;
    canvas.height = 192;
    const texture = new THREE.CanvasTexture(canvas);
    texture.minFilter = THREE.LinearFilter;
    texture.encoding = THREE.sRGBEncoding;
    const sprite = new THREE.Sprite(new THREE.SpriteMaterial({ map: texture, transparent: true, opacity: .9, depthWrite: false, depthTest: false }));
    sprite.scale.set(width, width * .1875, 1);
    sprite.renderOrder = 8;
    sprite.userData.ignorePick = true;
    sprite.userData.setText = value => {
      const context = canvas.getContext('2d');
      const gradient = context.createLinearGradient(0, 0, canvas.width, 0);
      gradient.addColorStop(0, 'rgba(10,13,25,.94)');
      gradient.addColorStop(1, 'rgba(35,23,20,.88)');
      context.fillStyle = gradient;
      context.beginPath();
      context.roundRect(8, 8, 1008, 176, 28);
      context.fill();
      context.strokeStyle = accent;
      context.globalAlpha = .38;
      context.lineWidth = 3;
      context.stroke();
      context.globalAlpha = 1;
      context.textAlign = 'center';
      context.textBaseline = 'middle';
      context.fillStyle = accent;
      context.font = '600 52px Arial, "Noto Sans CJK SC", "Yu Gothic", sans-serif';
      context.fillText(value, 512, 98);
      texture.needsUpdate = true;
    };
    sprite.userData.setText(text);
    return sprite;
  }

  const timelineGroup = new THREE.Group();
  timelineGroup.position.set(3.05, .02, -8.4);
  camera.add(timelineGroup);
  const timelineHighlighter = srSubjectHighlighter(THREE, scene, timelineGroup);
  const stageNames = [
    ['Tiền sao', 'Protostar', '原恒星', '原始星', '원시별', 'Proto-étoile'],
    ['Dải chính', 'Main sequence', '主序星', '主系列星', '주계열성', 'Séquence principale'],
    ['Khổng lồ đỏ', 'Red giant', '红巨星', '赤色巨星', '적색거성', 'Géante rouge'],
    ['Tinh vân hành tinh', 'Planetary nebula', '行星状星云', '惑星状星雲', '행성상 성운', 'Nébuleuse planétaire'],
    ['Lùn trắng', 'White dwarf', '白矮星', '白色矮星', '백색왜성', 'Naine blanche']
  ];
  const languageIndex = { vi: 0, en: 1, zh: 2, ja: 3, ko: 4, fr: 5 };
  const stageColors = [0xff8a4c, 0xffd45e, 0xef5b3c, 0x67e8f9, 0xdbeafe];
  const stageNodes = [];
  const stagePlaques = [];
  const stageLine = new THREE.Mesh(new THREE.BoxGeometry(.018, 2.55, .02), new THREE.MeshBasicMaterial({ color: 0x6b7280, transparent: true, opacity: .36, depthWrite: false }));
  stageLine.position.set(-.9, 0, .01);
  stageLine.userData.ignorePick = true;
  timelineGroup.add(stageLine);
  for (let i = 0; i < 5; i++){
    const y = 1.2 - i * .6;
    const material = new THREE.MeshStandardMaterial({ color: stageColors[i], emissive: stageColors[i], emissiveIntensity: .5, metalness: .08, roughness: .3 });
    const node = new THREE.Mesh(new THREE.SphereGeometry(.072, 16, 10), material);
    node.position.set(-.9, y, .04);
    node.userData.ignorePick = true;
    timelineGroup.add(node);
    stageNodes.push(node);
    const label = plaque(stageNames[i][1], 1.7, i === 4 ? '#dbeafe' : i === 3 ? '#67e8f9' : '#ffd58a');
    label.position.set(.12, y, .06);
    timelineGroup.add(label);
    stagePlaques.push(label);
  }
  const stageMarker = new THREE.Mesh(new THREE.TorusGeometry(.13, .014, 6, 36), new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: .92, depthWrite: false }));
  stageMarker.position.set(-.9, 1.2, .08);
  stageMarker.userData.ignorePick = true;
  timelineGroup.add(stageMarker);
  const fusionPlaque = plaque('H → He', 1.15, '#ffe3a3');
  fusionPlaque.position.set(-.2, 1.72, .05);
  timelineGroup.add(fusionPlaque);
  const lifetimePlaque = plaque('t ∝ M⁻²·⁵', 1.5, '#9fd8ff');
  lifetimePlaque.position.set(-.12, -1.67, .05);
  timelineGroup.add(lifetimePlaque);
  const timelineHit = new THREE.Mesh(new THREE.PlaneGeometry(2.85, 3.7), new THREE.MeshBasicMaterial({ transparent: true, opacity: 0, depthWrite: false, colorWrite: false, side: THREE.DoubleSide }));
  timelineHit.position.z = .02;
  timelineHit.userData.partKey = 'envelope';
  timelineGroup.add(timelineHit);

  const labels = () => {
    const corePoint = new THREE.Vector3(0, 0, .31);
    const shellPoint = new THREE.Vector3(.5, .34, .43);
    const envelopePoint = new THREE.Vector3(-.92, .15, .5);
    starGroup.localToWorld(corePoint);
    starGroup.localToWorld(shellPoint);
    starGroup.localToWorld(envelopePoint);
    return [
      { key: 'core', point: corePoint, label: ['Lõi Mặt Trời', 'Solar core', '太阳核心', '太陽の核', '태양 핵심부', 'Cœur solaire'] },
      { key: 'shell', point: shellPoint, label: ['Vùng bức xạ', 'Radiative zone', '辐射区', '放射層', '복사 구간', 'Zone radiative'] },
      { key: 'envelope', point: envelopePoint, label: ['Đối lưu và quang quyển', 'Convection and photosphere', '对流层与光球', '対流層と光球', '대류층과 광구', 'Convection et photosphère'] }
    ];
  };

  function update(time, state, delta, controls){
    const t = time * .001;
    const values = state.displayParams || state.params || [];
    const mass = clamp(srNum(values[0], 1), .8, 1.2);
    const metallicity = clamp(srNum(values[1], 2), .5, 4);
    const massNorm = (mass - .8) / .4;
    const metalNorm = (metallicity - .5) / 3.5;
    const luminosity = Math.pow(mass, 3.5) * (1 - .1 * (metallicity - 2));
    const activity = clamp((luminosity - .45) / 3.1, 0, 1);
    const progress = clamp(srNum(state.progress, 0), 0, 1);
    const motion = reducedMotion ? .4 : 1;
    let stage = 0;
    let radius = 1.8;
    let giant = 0;
    let dwarf = 0;
    let envelopeStrength = 1;
    if (progress < .18){
      stage = 0;
      radius = 1.02 + progress / .18 * .78;
      giant = .55 - progress / .18 * .3;
    } else if (progress < .62){
      stage = 1;
      radius = 1.82 + massNorm * .2 + activity * .12 + Math.sin(progress * 28) * .012;
    } else if (progress < .84){
      stage = 2;
      const q = (progress - .62) / .22;
      radius = 1.95 + q * 1.18;
      giant = q;
      envelopeStrength = 1 - q * .22;
    } else if (progress < .94){
      stage = 3;
      const q = (progress - .84) / .1;
      radius = 3.13 - q * 2.36;
      giant = 1 - q;
      envelopeStrength = 1 - q;
    } else {
      stage = 4;
      radius = .77 - (progress - .94) / .06 * .2;
      dwarf = 1;
      envelopeStrength = .16;
    }
    const pulse = .5 + .5 * Math.sin(t * (.85 + activity * .7) * motion);
    const surfaceScale = radius * (.96 + massNorm * .04);
    starGroup.scale.setScalar(surfaceScale);
    surfaceMaterial.uniforms.stellarTime.value = t * motion;
    surfaceMaterial.uniforms.stellarGiant.value = giant;
    surfaceMaterial.uniforms.stellarDwarf.value = dwarf;
    surfaceMaterial.uniforms.stellarActivity.value = activity;
    radiativeMaterial.uniforms.radiativeTime.value = t * motion;
    radiativeMaterial.uniforms.radiativeStrength.value = (stage < 3 ? 1 : .28) * (1 - dwarf * .7);
    coreMaterial.uniforms.coreTime.value = t * motion;
    coreMaterial.uniforms.corePulse.value = pulse;
    coreMaterial.uniforms.coreStage.value = dwarf;
    core.scale.setScalar(1 + pulse * .045 + (stage === 2 ? .22 : 0));
    coreGlow.scale.setScalar(1 + pulse * .07 + (stage === 2 ? .3 : 0));
    starLight.intensity = (1.2 + activity * 1.8 + pulse * .18) * (stage === 4 ? .55 : 1);
    starLight.color.set(dwarf ? 0x9fd8ff : giant > .45 ? 0xff5b32 : 0xffb13b);
    corona.material.color.set(dwarf ? 0x9fd8ff : giant > .45 ? 0xff4d2e : 0xff8b2c);
    innerCorona.material.color.set(dwarf ? 0xdbeafe : giant > .45 ? 0xff9a55 : 0xffd56b);
    corona.scale.setScalar(radius * 2.65);
    innerCorona.scale.setScalar(radius * 1.95);
    corona.material.opacity = (stage === 4 ? .08 : .12 + activity * .08 + pulse * .025) * (stage === 3 ? .65 : 1);
    innerCorona.material.opacity = (stage === 4 ? .13 : .14 + activity * .08 + pulse * .03) * (stage === 3 ? .55 : 1);
    surfaceWire.rotation.y = t * .008 * motion;
    surfaceWire.material.opacity = stage === 4 ? .02 : .035 + activity * .025;
    radiativeWire.rotation.y = -t * .012 * motion;
    radiativeWire.material.opacity = .04 + activity * .055;

    for (let i = 0; i < photonCount; i++){
      const data = photonData[i];
      const phase = (data.phase + t * data.speed * motion) % 1;
      const radial = .29 + phase * .4;
      photonPositions[i * 3] = Math.cos(data.angle) * radial;
      photonPositions[i * 3 + 1] = data.vertical * radial;
      photonPositions[i * 3 + 2] = Math.sin(data.angle) * radial;
      const brightness = (.25 + (1 - phase) * .75) * (stage < 3 ? 1 : .25);
      photonColors[i * 3] = brightness;
      photonColors[i * 3 + 1] = brightness * .62;
      photonColors[i * 3 + 2] = brightness * .18;
    }
    photonGeometry.attributes.position.needsUpdate = true;
    photonGeometry.attributes.color.needsUpdate = true;
    photons.material.opacity = .35 + activity * .55;

    for (let i = 0; i < convectionCount; i++){
      const curve = loopCurves[Math.floor(i / 2)];
      const phase = (t * (.045 + activity * .035) * motion + i * .119 + Math.floor(i / 2) * .071) % 1;
      const point = curve.getPointAt(phase);
      convectionPositions[i * 3] = point.x;
      convectionPositions[i * 3 + 1] = point.y;
      convectionPositions[i * 3 + 2] = point.z;
    }
    convectionGeometry.attributes.position.needsUpdate = true;
    convectionParticles.material.opacity = .18 + envelopeStrength * .68;
    loopLines.forEach((line, index) => {
      line.material.opacity = (.08 + envelopeStrength * (.22 + (index % 3 === 0 ? .08 : 0))) * (dwarf ? .25 : 1);
    });

    for (let i = 0; i < fuelCount; i++){
      const data = fuelData[i];
      const angle = data.angle + t * .06 * data.speed * motion;
      const radial = data.radius * (1 + Math.sin(t * .3 + data.angle) * .025 * motion);
      dummy.position.set(Math.cos(angle) * radial, data.vertical * radial, Math.sin(angle) * radial);
      dummy.rotation.set(0, angle, 0);
      dummy.scale.setScalar((.75 + pulse * .22) * (stage === 4 ? .25 : 1));
      dummy.updateMatrix();
      fuelCloud.setMatrixAt(i, dummy.matrix);
    }
    fuelCloud.instanceMatrix.needsUpdate = true;
    fuelMaterial.emissiveIntensity = .5 + activity * .65 + pulse * .16;

    const ejectaPhase = clamp((progress - .82) / .15, 0, 1);
    const ejectaOpacity = progress < .82 ? 0 : progress < .94 ? Math.sin(ejectaPhase * Math.PI) * .65 + .12 : .2;
    ejectaGroup.scale.setScalar(radius * (1.05 + ejectaPhase * .45));
    ejectaGroup.rotation.y = t * .025 * motion;
    ejectaGroup.rotation.z = Math.sin(t * .04 * motion) * .08;
    ejectaRings.forEach((ring, index) => {
      ring.material.opacity = ejectaOpacity * (.48 - index * .08);
      ring.scale.setScalar(1 + ejectaPhase * (.25 + index * .12));
      ring.rotation.z += delta * .000025 * (index + 1) * motion;
    });
    ejectaPoints.material.opacity = ejectaOpacity * .7;

    const targetMarkerY = 1.2 - stage * .6;
    markerY += (targetMarkerY - markerY) * (1 - Math.exp(-Math.max(0, delta) / 170));
    stageMarker.position.y = markerY;
    stageNodes.forEach((node, index) => {
      const active = index === stage;
      node.material.emissiveIntensity = active ? 1.15 + pulse * .2 : .25;
      node.scale.setScalar(active ? 1.35 + pulse * .08 : .82);
    });
    stagePlaques.forEach((label, index) => {
      label.material.opacity = index === stage ? .98 : .34;
      label.scale.setScalar(index === stage ? 1.04 : .96);
    });
    const language = state.language || 'vi';
    if (language !== plaqueLanguage){
      plaqueLanguage = language;
      const lang = languageIndex[language] ?? 0;
      stagePlaques.forEach((label, index) => label.userData.setText(stageNames[index][lang]));
    }
    fusionPlaque.material.opacity = .76 + pulse * .12;
    lifetimePlaque.material.opacity = .88;

    const aspect = camera.aspect || 1;
    const responsiveFit = aspect < .82 ? 1.5 : aspect < 1.35 ? 1.24 : aspect < 1.6 ? 1.06 : 1;
    const timelineScale = aspect < .82 ? .52 : aspect < 1.25 ? .64 : aspect < 1.6 ? .82 : .94;
    const timelineX = Math.max(1.35, aspect * 2.75 - 1.72);
    const focusTarget = state.componentFocus ? 1 : 0;
    focusBlend += (focusTarget - focusBlend) * (1 - Math.exp(-Math.max(0, delta) / 140));
    root.position.x = aspect < .82 ? -.08 : -.58;
    timelineGroup.scale.setScalar(timelineScale * (1 + focusBlend * .12));
    timelineGroup.position.set(timelineX * (1 - focusBlend * .82), .02 + focusBlend * .03, -8.4);
    srSubjectCamera(THREE, camera, controls, 14.2 * controls.zoom * responsiveFit * (state.componentFocus ? .86 : 1));
    camera.updateMatrixWorld(true);
    root.updateMatrixWorld(true);
    highlighter.update();
    timelineHighlighter.update();
  }

  function pick(clientX, clientY){
    const rect = renderer.domElement.getBoundingClientRect();
    if (rect.width < 2 || rect.height < 2) return '';
    const pointerVector = new THREE.Vector2((clientX - rect.left) / rect.width * 2 - 1, -(clientY - rect.top) / rect.height * 2 + 1);
    const raycaster = new THREE.Raycaster();
    raycaster.params.Points.threshold = .08;
    raycaster.params.Line.threshold = .045;
    raycaster.setFromCamera(pointerVector, camera);
    const hits = raycaster.intersectObjects([...root.children, timelineGroup], true);
    let picked = '';
    for (const hit of hits){
      let object = hit.object;
      while (object && object !== root){
        if (object.userData.partKey){
          if (object.userData.partKey === 'core') return 'core';
          if (!picked) picked = object.userData.partKey;
        }
        object = object.parent;
      }
    }
    return picked;
  }

  return {
    scene, camera, renderer, update, labels, pick,
    setHighlight: key => {
      highlighter.set(key);
      timelineHighlighter.set(key);
    },
    dispose: () => srDisposeSubjectScene(scene)
  };
}

function srBuildSupergiantLifeScene(THREE, lesson, sim){
  const scene = new THREE.Scene();
  scene.background = new THREE.Color(0x02030a);
  const camera = new THREE.PerspectiveCamera(42, 1, .1, 110);
  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: false, powerPreference: 'high-performance' });
  renderer.setPixelRatio(Math.min(2, window.devicePixelRatio || 1));
  renderer.outputEncoding = THREE.sRGBEncoding;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.2;
  const root = new THREE.Group();
  root.position.x = -.58;
  scene.add(root, camera);
  const highlighter = srSubjectHighlighter(THREE, scene, root);
  const reducedMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches || false;
  const starCenter = new THREE.Vector3(-.72, 0, 0);
  const dummy = new THREE.Object3D();
  const color = new THREE.Color();
  let focusBlend = 0;
  let markerY = 1.2;
  let plaqueLanguage = '';

  scene.add(new THREE.HemisphereLight(0xd9e7ff, 0x210a18, .72));
  const keyLight = new THREE.DirectionalLight(0xffc49a, 1.35);
  keyLight.position.set(-5, 7, 9);
  scene.add(keyLight);
  const rimLight = new THREE.DirectionalLight(0x6d8dff, 1.05);
  rimLight.position.set(6, 2, -7);
  scene.add(rimLight);
  const starLight = new THREE.PointLight(0xff7a35, 2.3, 16, 2);
  starLight.position.copy(starCenter);
  root.add(starLight);

  const nebulaWarm = srSubjectGlowSprite(THREE, 0x7c241d, 36, .12);
  nebulaWarm.position.set(-18, 11, -50);
  nebulaWarm.material.depthTest = false;
  nebulaWarm.renderOrder = -10;
  camera.add(nebulaWarm);
  const nebulaCool = srSubjectGlowSprite(THREE, 0x293d83, 38, .1);
  nebulaCool.position.set(18, -10, -52);
  nebulaCool.material.depthTest = false;
  nebulaCool.renderOrder = -9;
  camera.add(nebulaCool);

  const starCount = reducedMotion ? 300 : 560;
  const starPositions = new Float32Array(starCount * 3);
  const starColors = new Float32Array(starCount * 3);
  for (let i = 0; i < starCount; i++){
    const radius = 27 + srRnd(i, 501) * 35;
    const angle = srRnd(i, 502) * Math.PI * 2;
    const vertical = Math.acos(2 * srRnd(i, 503) - 1);
    starPositions[i * 3] = Math.sin(vertical) * Math.cos(angle) * radius;
    starPositions[i * 3 + 1] = Math.cos(vertical) * radius;
    starPositions[i * 3 + 2] = Math.sin(vertical) * Math.sin(angle) * radius;
    color.set(i % 8 === 0 ? 0xffb27d : i % 3 === 0 ? 0x9db8ff : 0xe4ecff);
    starColors[i * 3] = color.r;
    starColors[i * 3 + 1] = color.g;
    starColors[i * 3 + 2] = color.b;
  }
  const backgroundGeometry = new THREE.BufferGeometry();
  backgroundGeometry.setAttribute('position', new THREE.BufferAttribute(starPositions, 3));
  backgroundGeometry.setAttribute('color', new THREE.BufferAttribute(starColors, 3));
  scene.add(new THREE.Points(backgroundGeometry, new THREE.PointsMaterial({ size: .055, vertexColors: true, transparent: true, opacity: .62, depthWrite: false })));

  const starGroup = new THREE.Group();
  starGroup.position.copy(starCenter);
  root.add(starGroup);
  const corona = srSubjectGlowSprite(THREE, 0xff7438, 7.4, .16);
  corona.position.copy(starCenter);
  corona.userData.ignorePick = true;
  root.add(corona);
  const innerCorona = srSubjectGlowSprite(THREE, 0xffc06a, 5.3, .2);
  innerCorona.position.copy(starCenter);
  innerCorona.userData.ignorePick = true;
  root.add(innerCorona);

  const surfaceMaterial = new THREE.ShaderMaterial({
    uniforms: { stellarTime: { value: 0 }, stellarGiant: { value: 0 }, stellarActivity: { value: .6 }, stellarCutaway: { value: .35 }, stellarOpacity: { value: 1 } },
    vertexShader: 'varying vec3 vLocal; varying vec3 vNormal; varying vec3 vView; void main(){ vLocal=position; vNormal=normalize(normalMatrix*normal); vec4 mv=modelViewMatrix*vec4(position,1.0); vView=-mv.xyz; gl_Position=projectionMatrix*mv; }',
    fragmentShader: 'uniform float stellarTime; uniform float stellarGiant; uniform float stellarActivity; uniform float stellarCutaway; uniform float stellarOpacity; varying vec3 vLocal; varying vec3 vNormal; varying vec3 vView; float hash31(vec3 p){ p=fract(p*0.1031); p+=dot(p,p.yzx+33.33); return fract((p.x+p.y)*p.z); } float noise3(vec3 p){ vec3 i=floor(p); vec3 f=fract(p); f=f*f*(3.0-2.0*f); return mix(mix(mix(hash31(i),hash31(i+vec3(1,0,0)),f.x),mix(hash31(i+vec3(0,1,0)),hash31(i+vec3(1,1,0)),f.x),f.y),mix(mix(hash31(i+vec3(0,0,1)),hash31(i+vec3(1,0,1)),f.x),mix(hash31(i+vec3(0,1,1)),hash31(i+vec3(1,1,1)),f.x),f.y),f.z); } float fbm(vec3 p){ float v=0.0; float a=0.5; for(int i=0;i<4;i++){ v+=a*noise3(p); p=p*2.03+vec3(4.1,2.7,5.3); a*=0.5; } return v; } void main(){ if(vLocal.x>mix(1.0,-0.30,stellarCutaway)) discard; float cells=fbm(vLocal*7.8+vec3(stellarTime*0.022,0.0,0.0)); float fine=fbm(vLocal*22.0-vec3(0.0,stellarTime*0.03,0.0)); float spots=smoothstep(0.72,0.87,fbm(vLocal*4.6+vec3(8.0,3.0,stellarTime*0.006))); float rim=pow(1.0-abs(dot(normalize(vNormal),normalize(vView))),2.1); vec3 blue=vec3(0.16,0.52,1.0); vec3 white=vec3(0.82,0.94,1.0); vec3 red=vec3(0.74,0.065,0.018); vec3 c=mix(blue,white,clamp(cells*0.72+stellarActivity*0.34,0.0,1.0)); c=mix(c,red,stellarGiant*0.9); c*=0.84+fine*0.4; c*=1.0-spots*0.42; c+=mix(vec3(0.2,0.55,1.0),vec3(1.0,0.28,0.05),stellarGiant)*rim*0.28; gl_FragColor=vec4(c,stellarOpacity); }',
    transparent: true,
    depthWrite: false,
    side: THREE.DoubleSide
  });
  const surface = new THREE.Mesh(new THREE.SphereGeometry(1, 56, 38), surfaceMaterial);
  surface.userData.partKey = 'envelope';
  surface.renderOrder = 6;
  starGroup.add(surface);
  const surfaceWire = new THREE.Mesh(new THREE.SphereGeometry(1.006, 30, 20), new THREE.MeshBasicMaterial({ color: 0x9fd8ff, wireframe: true, transparent: true, opacity: .04, depthWrite: false }));
  surfaceWire.userData.partKey = 'envelope';
  starGroup.add(surfaceWire);

  const shellColors = [0xff7a18, 0xffd166, 0xff4d6d, 0xc084fc, 0x60a5fa, 0xf0fdfa];
  const shellRadii = [.22, .34, .47, .6, .73, .85];
  const shellMeshes = [];
  for (let i = 0; i < shellRadii.length; i++){
    const material = new THREE.MeshStandardMaterial({ color: shellColors[i], emissive: shellColors[i], emissiveIntensity: .5, metalness: .04, roughness: .52, transparent: true, opacity: .12, depthWrite: false, side: THREE.DoubleSide });
    const mesh = new THREE.Mesh(new THREE.SphereGeometry(shellRadii[i], 36, 24), material);
    mesh.userData.partKey = 'shells';
    mesh.renderOrder = 2;
    starGroup.add(mesh);
    shellMeshes.push(mesh);
    const wire = new THREE.Mesh(new THREE.SphereGeometry(shellRadii[i] * 1.004, 22, 14), new THREE.MeshBasicMaterial({ color: shellColors[i], wireframe: true, transparent: true, opacity: .12, depthWrite: false }));
    wire.userData.partKey = 'shells';
    wire.renderOrder = 3;
    starGroup.add(wire);
  }

  const coreMaterial = new THREE.ShaderMaterial({
    uniforms: { coreTime: { value: 0 }, corePulse: { value: 0 }, coreCollapse: { value: 0 } },
    vertexShader: 'varying vec3 vLocal; varying vec3 vNormal; varying vec3 vView; void main(){ vLocal=position; vNormal=normalize(normalMatrix*normal); vec4 mv=modelViewMatrix*vec4(position,1.0); vView=-mv.xyz; gl_Position=projectionMatrix*mv; }',
    fragmentShader: 'uniform float coreTime; uniform float corePulse; uniform float coreCollapse; varying vec3 vLocal; varying vec3 vNormal; varying vec3 vView; void main(){ float n=sin(vLocal.x*38.0+coreTime)*sin(vLocal.y*34.0-coreTime*0.8)*sin(vLocal.z*36.0+coreTime*0.6); float rim=pow(1.0-abs(dot(normalize(vNormal),normalize(vView))),1.4); vec3 c=mix(vec3(1.0,0.32,0.04),vec3(1.0,0.94,0.7),clamp(0.5+n*0.18+rim*0.24+corePulse*0.16,0.0,1.0)); c=mix(c,vec3(0.92,0.97,1.0),coreCollapse*0.72); gl_FragColor=vec4(c*(1.0+corePulse*0.18),0.98); }',
    transparent: true,
    depthWrite: false
  });
  const core = new THREE.Mesh(new THREE.SphereGeometry(.145, 32, 22), coreMaterial);
  core.userData.partKey = 'core';
  core.renderOrder = 4;
  starGroup.add(core);
  const coreGlow = new THREE.Mesh(new THREE.SphereGeometry(.22, 26, 18), srSubjectGlowMaterial(THREE, 0xffb15c, .55));
  coreGlow.userData.ignorePick = true;
  coreGlow.renderOrder = 5;
  starGroup.add(coreGlow);

  const particleCanvas = document.createElement('canvas');
  particleCanvas.width = particleCanvas.height = 64;
  const particleContext = particleCanvas.getContext('2d');
  const particleGradient = particleContext.createRadialGradient(32, 32, 0, 32, 32, 32);
  particleGradient.addColorStop(0, 'rgba(255,255,255,1)');
  particleGradient.addColorStop(.2, 'rgba(255,255,255,.9)');
  particleGradient.addColorStop(.5, 'rgba(255,255,255,.2)');
  particleGradient.addColorStop(1, 'rgba(255,255,255,0)');
  particleContext.fillStyle = particleGradient;
  particleContext.fillRect(0, 0, 64, 64);
  const particleTexture = new THREE.CanvasTexture(particleCanvas);
  particleTexture.minFilter = THREE.LinearFilter;

  const shellParticleCount = reducedMotion ? 30 : 60;
  const shellParticleMaterial = new THREE.MeshStandardMaterial({ color: 0xffffff, emissive: 0xff8a3d, emissiveIntensity: .75, metalness: .02, roughness: .3 });
  const shellParticles = new THREE.InstancedMesh(new THREE.SphereGeometry(.019, 8, 6), shellParticleMaterial, shellParticleCount);
  shellParticles.userData.partKey = 'shells';
  shellParticles.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
  shellParticles.frustumCulled = false;
  starGroup.add(shellParticles);
  const shellParticleData = [];
  for (let i = 0; i < shellParticleCount; i++){
    const layer = i % shellRadii.length;
    shellParticleData.push({ angle: srRnd(i, 511) * Math.PI * 2, phase: srRnd(i, 512) * Math.PI * 2, radius: shellRadii[layer] * (.84 + srRnd(i, 513) * .14), speed: .22 + layer * .07 + srRnd(i, 514) * .16 });
    shellParticles.setColorAt(i, new THREE.Color(shellColors[layer]));
  }

  const windCount = reducedMotion ? 60 : 120;
  const windPositions = new Float32Array(windCount * 3);
  const windColors = new Float32Array(windCount * 3);
  const windGeometry = new THREE.BufferGeometry();
  windGeometry.setAttribute('position', new THREE.BufferAttribute(windPositions, 3));
  windGeometry.setAttribute('color', new THREE.BufferAttribute(windColors, 3));
  const windData = [];
  for (let i = 0; i < windCount; i++){
    const angle = srRnd(i, 521) * Math.PI * 2;
    const vertical = Math.acos(2 * srRnd(i, 522) - 1);
    const dir = new THREE.Vector3(Math.sin(vertical) * Math.cos(angle), Math.cos(vertical), Math.sin(vertical) * Math.sin(angle));
    const tangent = new THREE.Vector3(-dir.z, .2, dir.x).normalize();
    windData.push({ dir, tangent, phase: srRnd(i, 523) });
    color.set(i % 4 === 0 ? 0xffe0a3 : i % 2 ? 0xff7448 : 0xc084fc);
    windColors[i * 3] = color.r;
    windColors[i * 3 + 1] = color.g;
    windColors[i * 3 + 2] = color.b;
  }
  const wind = new THREE.Points(windGeometry, new THREE.PointsMaterial({ size: .055, map: particleTexture, vertexColors: true, transparent: true, opacity: .35, blending: THREE.AdditiveBlending, depthWrite: false }));
  wind.userData.partKey = 'envelope';
  wind.frustumCulled = false;
  root.add(wind);

  const ejectaGroup = new THREE.Group();
  ejectaGroup.position.copy(starCenter);
  root.add(ejectaGroup);
  const ejectaCount = reducedMotion ? 120 : 240;
  const ejectaPositions = new Float32Array(ejectaCount * 3);
  const ejectaColors = new Float32Array(ejectaCount * 3);
  for (let i = 0; i < ejectaCount; i++){
    const angle = srRnd(i, 531) * Math.PI * 2;
    const vertical = Math.acos(2 * srRnd(i, 532) - 1);
    const radial = .7 + srRnd(i, 533) * .5;
    ejectaPositions[i * 3] = Math.sin(vertical) * Math.cos(angle) * radial;
    ejectaPositions[i * 3 + 1] = Math.cos(vertical) * radial * .78;
    ejectaPositions[i * 3 + 2] = Math.sin(vertical) * Math.sin(angle) * radial;
    color.set(i % 5 === 0 ? 0x93c5fd : i % 3 === 0 ? 0xc084fc : i % 2 ? 0xff8a4c : 0xfff1a8);
    ejectaColors[i * 3] = color.r;
    ejectaColors[i * 3 + 1] = color.g;
    ejectaColors[i * 3 + 2] = color.b;
  }
  const ejectaGeometry = new THREE.BufferGeometry();
  ejectaGeometry.setAttribute('position', new THREE.BufferAttribute(ejectaPositions, 3));
  ejectaGeometry.setAttribute('color', new THREE.BufferAttribute(ejectaColors, 3));
  const ejectaPoints = new THREE.Points(ejectaGeometry, new THREE.PointsMaterial({ size: .075, map: particleTexture, vertexColors: true, transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false }));
  ejectaPoints.userData.partKey = 'envelope';
  ejectaPoints.frustumCulled = false;
  ejectaGroup.add(ejectaPoints);
  const shockRings = [];
  for (let i = 0; i < 3; i++){
    const ring = new THREE.Mesh(new THREE.TorusGeometry(1, .012 + i * .004, 6, 96), new THREE.MeshBasicMaterial({ color: i === 1 ? 0xc084fc : i === 2 ? 0x93c5fd : 0xfff1a8, transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false }));
    ring.rotation.set(.6 + i * .48, .25 + i * .62, i * .8);
    ring.userData.partKey = 'envelope';
    ejectaGroup.add(ring);
    shockRings.push(ring);
  }
  const flash = srSubjectGlowSprite(THREE, 0xfff1c7, 2, 0);
  flash.position.copy(starCenter);
  flash.userData.ignorePick = true;
  root.add(flash);

  const remnantGroup = new THREE.Group();
  remnantGroup.position.copy(starCenter);
  remnantGroup.visible = false;
  root.add(remnantGroup);
  const neutronGroup = new THREE.Group();
  remnantGroup.add(neutronGroup);
  const neutronStar = new THREE.Mesh(new THREE.SphereGeometry(.28, 32, 22), new THREE.MeshStandardMaterial({ color: 0xdbeafe, emissive: 0x60a5fa, emissiveIntensity: 1.8, metalness: .05, roughness: .28 }));
  neutronStar.userData.partKey = 'core';
  neutronGroup.add(neutronStar);
  const neutronGlow = new THREE.Mesh(new THREE.SphereGeometry(.4, 26, 18), srSubjectGlowMaterial(THREE, 0x60a5fa, .72));
  neutronGlow.userData.ignorePick = true;
  neutronGroup.add(neutronGlow);
  for (let i = 0; i < 3; i++){
    const field = new THREE.Mesh(new THREE.TorusGeometry(.52 + i * .08, .007, 5, 72), new THREE.MeshBasicMaterial({ color: i === 1 ? 0xc084fc : 0x60a5fa, transparent: true, opacity: .32, blending: THREE.AdditiveBlending, depthWrite: false }));
    field.rotation.set(Math.PI * .5, i * .7, i * .45);
    field.userData.partKey = 'core';
    neutronGroup.add(field);
  }
  const neutronBeams = [];
  for (let i = 0; i < 2; i++){
    const beam = new THREE.Mesh(new THREE.ConeGeometry(.2, 1.9, 20, 1, true), new THREE.MeshBasicMaterial({ color: 0x93c5fd, transparent: true, opacity: .2, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide }));
    beam.position.y = i ? -.95 : .95;
    beam.rotation.z = i ? Math.PI : 0;
    beam.userData.ignorePick = true;
    neutronGroup.add(beam);
    neutronBeams.push(beam);
  }

  const blackHoleGroup = new THREE.Group();
  remnantGroup.add(blackHoleGroup);
  const eventHorizon = new THREE.Mesh(new THREE.SphereGeometry(.36, 36, 24), new THREE.MeshBasicMaterial({ color: 0x000000 }));
  eventHorizon.userData.partKey = 'core';
  blackHoleGroup.add(eventHorizon);
  const photonRing = new THREE.Mesh(new THREE.TorusGeometry(.47, .018, 6, 80), new THREE.MeshBasicMaterial({ color: 0xffd28a, transparent: true, opacity: .88, blending: THREE.AdditiveBlending, depthWrite: false }));
  photonRing.rotation.x = Math.PI * .5 + .18;
  photonRing.userData.partKey = 'core';
  blackHoleGroup.add(photonRing);
  const accretionMaterial = srSubjectDiskMaterial(THREE);
  const accretionDisk = new THREE.Mesh(new THREE.RingGeometry(.52, 1.45, 80), accretionMaterial);
  accretionDisk.rotation.x = -Math.PI * .5 + .22;
  accretionDisk.userData.partKey = 'core';
  blackHoleGroup.add(accretionDisk);
  const blackHoleGlow = srSubjectGlowSprite(THREE, 0xff7a35, 2.3, .3);
  blackHoleGlow.userData.ignorePick = true;
  blackHoleGroup.add(blackHoleGlow);
  const remnantGlow = srSubjectGlowSprite(THREE, 0x60a5fa, 2.8, .24);
  remnantGlow.position.copy(starCenter);
  remnantGlow.userData.ignorePick = true;
  root.add(remnantGlow);
  let envelopeAnchorGroup = starGroup;

  function plaque(text, width, accent = '#ffd58a'){
    const canvas = document.createElement('canvas');
    canvas.width = 1024;
    canvas.height = 192;
    const texture = new THREE.CanvasTexture(canvas);
    texture.minFilter = THREE.LinearFilter;
    texture.encoding = THREE.sRGBEncoding;
    const sprite = new THREE.Sprite(new THREE.SpriteMaterial({ map: texture, transparent: true, opacity: .9, depthWrite: false, depthTest: false }));
    sprite.scale.set(width, width * .1875, 1);
    sprite.renderOrder = 8;
    sprite.userData.ignorePick = true;
    sprite.userData.setText = value => {
      const context = canvas.getContext('2d');
      const gradient = context.createLinearGradient(0, 0, canvas.width, 0);
      gradient.addColorStop(0, 'rgba(10,13,25,.94)');
      gradient.addColorStop(1, 'rgba(35,20,24,.88)');
      context.fillStyle = gradient;
      context.beginPath();
      context.roundRect(8, 8, 1008, 176, 28);
      context.fill();
      context.strokeStyle = accent;
      context.globalAlpha = .38;
      context.lineWidth = 3;
      context.stroke();
      context.globalAlpha = 1;
      context.textAlign = 'center';
      context.textBaseline = 'middle';
      context.fillStyle = accent;
      context.font = '600 50px Arial, "Noto Sans CJK SC", "Yu Gothic", sans-serif';
      context.fillText(value, 512, 98);
      texture.needsUpdate = true;
    };
    sprite.userData.setText(text);
    return sprite;
  }

  const timelineGroup = new THREE.Group();
  timelineGroup.position.set(3.05, .02, -8.4);
  camera.add(timelineGroup);
  const timelineHighlighter = srSubjectHighlighter(THREE, scene, timelineGroup);
  const stageNames = [
    ['Dải chính', 'Main sequence', '主序星', '主系列星', '주계열성', 'Séquence principale'],
    ['Siêu khổng lồ đỏ', 'Red supergiant', '红超巨星', '赤色超巨星', '적색 초거성', 'Supergéante rouge'],
    ['Đốt các lớp nặng', 'Advanced burning', '重元素燃烧', '重元素燃焼', '중원소 연소', 'Combustion avancée'],
    ['Siêu tân tinh', 'Supernova', '超新星', '超新星', '초신성', 'Supernova'],
    ['Tàn tích', 'Remnant', '遗迹', '残骸', '잔해', 'Reliquat']
  ];
  const languageIndex = { vi: 0, en: 1, zh: 2, ja: 3, ko: 4, fr: 5 };
  const stageColors = [0x76d7ff, 0xff5b3c, 0xc084fc, 0xfff1a8, 0x93c5fd];
  const stageNodes = [];
  const stagePlaques = [];
  const stageLine = new THREE.Mesh(new THREE.BoxGeometry(.018, 2.55, .02), new THREE.MeshBasicMaterial({ color: 0x6b7280, transparent: true, opacity: .36, depthWrite: false }));
  stageLine.position.set(-.9, 0, .01);
  stageLine.userData.ignorePick = true;
  timelineGroup.add(stageLine);
  for (let i = 0; i < 5; i++){
    const y = 1.2 - i * .6;
    const material = new THREE.MeshStandardMaterial({ color: stageColors[i], emissive: stageColors[i], emissiveIntensity: .5, metalness: .08, roughness: .3 });
    const node = new THREE.Mesh(new THREE.SphereGeometry(.072, 16, 10), material);
    node.position.set(-.9, y, .04);
    node.userData.ignorePick = true;
    timelineGroup.add(node);
    stageNodes.push(node);
    const label = plaque(stageNames[i][1], 1.82, i === 3 ? '#fff1a8' : i === 4 ? '#93c5fd' : '#ffd58a');
    label.position.set(.15, y, .06);
    timelineGroup.add(label);
    stagePlaques.push(label);
  }
  const stageMarker = new THREE.Mesh(new THREE.TorusGeometry(.13, .014, 6, 36), new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: .92, depthWrite: false }));
  stageMarker.position.set(-.9, 1.2, .08);
  stageMarker.userData.ignorePick = true;
  timelineGroup.add(stageMarker);
  const luminosityPlaque = plaque('L ∝ M³', 1.18, '#9fd8ff');
  luminosityPlaque.position.set(-.18, 1.72, .05);
  timelineGroup.add(luminosityPlaque);
  const burningPlaque = plaque('H → He → C → … → Fe', 2.15, '#e9d5ff');
  burningPlaque.position.set(.05, -1.66, .05);
  timelineGroup.add(burningPlaque);
  const timelineHit = new THREE.Mesh(new THREE.PlaneGeometry(3.05, 3.7), new THREE.MeshBasicMaterial({ transparent: true, opacity: 0, depthWrite: false, colorWrite: false, side: THREE.DoubleSide }));
  timelineHit.position.z = .02;
  timelineHit.userData.partKey = 'envelope';
  timelineGroup.add(timelineHit);

  const labels = () => {
    const corePoint = new THREE.Vector3(0, 0, .28);
    const shellPoint = new THREE.Vector3(.43, .24, .5);
    const envelopePoint = new THREE.Vector3(-.88, .12, .48);
    starGroup.localToWorld(corePoint);
    starGroup.localToWorld(shellPoint);
    envelopeAnchorGroup.localToWorld(envelopePoint);
    return [
      { key: 'core', point: corePoint, label: ['Lõi nhiệt hạch', 'Fusion core', '热核核心', '融合コア', '융합 핵심부', 'Cœur de fusion'] },
      { key: 'shells', point: shellPoint, label: ['Các lớp nhiệt hạch', 'Fusion shells', '聚变壳层', '融合シェル', '융합 껍질', 'Couches de fusion'] },
      { key: 'envelope', point: envelopePoint, label: ['Vỏ sao mở rộng', 'Expanded envelope', '膨胀的星包层', '膨張した外皮', '팽창한 항성 외피', 'Enveloppe dilatée'] }
    ];
  };

  function update(time, state, delta, controls){
    const t = time * .001;
    const values = state.displayParams || state.params || [];
    const mass = clamp(srNum(values[0], 20), 8, 40);
    const massLoss = clamp(srNum(values[1], 3), 1, 15);
    const massNorm = (mass - 8) / 32;
    const lossNorm = (massLoss - 1) / 14;
    const luminosity = Math.pow(mass / 20, 3) * Math.pow(3 / massLoss, .2);
    const activity = clamp((luminosity - .2) / 2.2, 0, 1);
    const progress = clamp(srNum(state.progress, 0), 0, 1);
    const motion = reducedMotion ? .4 : 1;
    let stage = 0;
    let radius = 1.8;
    let giant = 0;
    let collapse = 0;
    if (progress < .24){
      stage = 0;
      radius = 1.62 + massNorm * .28 + Math.sin(progress * 32) * .014;
    } else if (progress < .5){
      stage = 1;
      const q = (progress - .24) / .26;
      radius = 1.9 + q * 1.25;
      giant = q;
    } else if (progress < .75){
      stage = 2;
      const q = (progress - .5) / .25;
      radius = 3.15 + Math.sin(q * Math.PI) * .12;
      giant = 1;
    } else if (progress < .87){
      stage = 3;
      const q = (progress - .75) / .12;
      radius = q < .35 ? 3.1 * (1 - q / .35) + .34 * q / .35 : .34;
      giant = 1 - q;
      collapse = q;
    } else {
      stage = 4;
      radius = .34;
      giant = 0;
      collapse = 1;
    }
    const pulse = .5 + .5 * Math.sin(t * (.8 + activity * .8) * motion);
    const surfaceScale = radius * (.97 + massNorm * .03);
    starGroup.scale.setScalar(surfaceScale);
    surface.visible = progress < .805;
    surfaceMaterial.uniforms.stellarTime.value = t * motion;
    surfaceMaterial.uniforms.stellarGiant.value = giant;
    surfaceMaterial.uniforms.stellarActivity.value = activity;
    surfaceMaterial.uniforms.stellarCutaway.value = stage < 1 ? 0 : stage === 1 ? .62 : .98;
    surfaceMaterial.uniforms.stellarOpacity.value = 1 - clamp((progress - .79) / .015, 0, 1);
    shellMeshes.forEach((mesh, index) => {
      const inner = index < 2;
      mesh.material.opacity = (inner ? .12 + activity * .1 : .06) + (stage === 2 ? .28 : stage === 3 ? .18 * (1 - collapse) : 0);
      mesh.material.emissiveIntensity = .45 + pulse * .18 + (stage === 2 ? .35 : 0);
      mesh.rotation.y = t * (.006 + index * .002) * motion * (index % 2 ? -1 : 1);
    });
    coreMaterial.uniforms.coreTime.value = t * motion;
    coreMaterial.uniforms.corePulse.value = pulse;
    coreMaterial.uniforms.coreCollapse.value = collapse;
    core.scale.setScalar((1 + pulse * .055) * (1 - collapse * .28));
    coreGlow.scale.setScalar(1 + pulse * .08 + collapse * .35);
    coreGlow.material.uniforms.glowOpacity.value = .48 + pulse * .16 + collapse * .2;
    starLight.intensity = (1.1 + activity * 2.2 + pulse * .22) * (stage === 4 ? .3 : 1);
    starLight.color.set(stage === 0 ? 0x8fcfff : giant > .4 ? 0xff4f32 : 0xff9a46);
    corona.material.color.set(stage === 0 ? 0x5bbcff : giant > .4 ? 0xff4d2e : 0xff8b3d);
    innerCorona.material.color.set(stage === 0 ? 0xbde7ff : giant > .4 ? 0xffa05d : 0xffd28a);
    corona.scale.setScalar(radius * 2.75);
    innerCorona.scale.setScalar(radius * 2.02);
    corona.material.opacity = (.1 + activity * .08 + pulse * .025) * (progress > .79 ? 1 - clamp((progress - .79) / .05, 0, 1) : 1);
    innerCorona.material.opacity = (.13 + activity * .08 + pulse * .03) * (progress > .79 ? 1 - clamp((progress - .79) / .05, 0, 1) : 1);
    surfaceWire.rotation.y = t * .007 * motion;
    surfaceWire.material.opacity = .025 + activity * .03;

    for (let i = 0; i < shellParticleCount; i++){
      const data = shellParticleData[i];
      const angle = data.angle + t * data.speed * motion;
      dummy.position.set(Math.cos(angle) * data.radius, Math.sin(angle * .73 + data.phase) * data.radius * .48, Math.sin(angle) * data.radius);
      dummy.rotation.set(angle, angle * .7, 0);
      dummy.scale.setScalar((.7 + pulse * .25) * (stage >= 3 ? Math.max(.15, 1 - collapse) : 1));
      dummy.updateMatrix();
      shellParticles.setMatrixAt(i, dummy.matrix);
    }
    shellParticles.instanceMatrix.needsUpdate = true;
    if (shellParticles.instanceColor) shellParticles.instanceColor.needsUpdate = true;
    shellParticleMaterial.emissiveIntensity = .7 + pulse * .28;

    for (let i = 0; i < windCount; i++){
      const data = windData[i];
      const phase = (data.phase + t * (.045 + lossNorm * .07) * motion) % 1;
      const radial = radius * (.92 + phase * (1.05 + lossNorm * .6));
      windPositions[i * 3] = data.dir.x * radial + data.tangent.x * Math.sin(phase * 8 + data.phase * 9) * .05;
      windPositions[i * 3 + 1] = data.dir.y * radial + Math.sin(phase * 5 + data.phase * 12) * .04;
      windPositions[i * 3 + 2] = data.dir.z * radial + data.tangent.z * Math.sin(phase * 8 + data.phase * 9) * .05;
    }
    windGeometry.attributes.position.needsUpdate = true;
    wind.material.opacity = (progress < .8 ? .16 + lossNorm * .42 : .04) * (stage === 0 ? .55 : 1);

    const burst = clamp((progress - .78) / .09, 0, 1);
    const remnantPhase = clamp((progress - .87) / .13, 0, 1);
    envelopeAnchorGroup = progress >= .78 ? ejectaGroup : starGroup;
    const burstRadius = .25 + burst * 4.4 + remnantPhase * 1.8;
    ejectaGroup.scale.setScalar(burstRadius);
    ejectaGroup.rotation.y = t * .035 * motion;
    ejectaGroup.rotation.z = Math.sin(t * .03 * motion) * .06;
    ejectaPoints.material.opacity = progress < .78 ? 0 : burst < 1 ? Math.sin(burst * Math.PI) * .86 + .08 : .26 * (1 - remnantPhase * .45);
    shockRings.forEach((ring, index) => {
      const q = clamp(burst * 1.25 - index * .08, 0, 1);
      ring.scale.setScalar(.2 + q * 4.8);
      ring.material.opacity = burst > 0 && burst < 1 ? Math.sin(q * Math.PI) * (.42 - index * .06) : 0;
      ring.rotation.z += delta * .00003 * (index + 1) * motion;
    });
    flash.material.opacity = burst > 0 && burst < 1 ? Math.sin(burst * Math.PI) * .8 : 0;
    flash.scale.setScalar(2 + burst * 10);

    const blackHole = mass - lossNorm * 2 >= 24;
    remnantGroup.visible = progress >= .87;
    remnantGlow.visible = progress >= .87;
    neutronGroup.visible = !blackHole;
    blackHoleGroup.visible = blackHole;
    neutronGroup.rotation.y = t * .55 * motion;
    neutronBeams.forEach((beam, index) => {
      beam.material.opacity = .16 + pulse * .12;
      beam.rotation.y = t * .18 * (index ? -1 : 1) * motion;
    });
    blackHoleGroup.rotation.y = t * .09 * motion;
    accretionMaterial.uniforms.uTime.value = t * motion;
    accretionMaterial.uniforms.uActivity.value = .7 + pulse * .2;
    remnantGlow.material.opacity = .22 + pulse * .12;

    const targetMarkerY = 1.2 - stage * .6;
    markerY += (targetMarkerY - markerY) * (1 - Math.exp(-Math.max(0, delta) / 170));
    stageMarker.position.y = markerY;
    stageNodes.forEach((node, index) => {
      const active = index === stage;
      node.material.emissiveIntensity = active ? 1.15 + pulse * .2 : .25;
      node.scale.setScalar(active ? 1.35 + pulse * .08 : .82);
    });
    stagePlaques.forEach((label, index) => {
      label.material.opacity = index === stage ? .98 : .34;
      label.scale.setScalar(index === stage ? 1.04 : .96);
    });
    const language = state.language || 'vi';
    if (language !== plaqueLanguage){
      plaqueLanguage = language;
      const lang = languageIndex[language] ?? 0;
      stagePlaques.forEach((label, index) => label.userData.setText(stageNames[index][lang]));
    }
    luminosityPlaque.material.opacity = .8 + pulse * .1;
    burningPlaque.material.opacity = .84;

    const aspect = camera.aspect || 1;
    const responsiveFit = aspect < .82 ? 1.52 : aspect < 1.35 ? 1.25 : aspect < 1.6 ? 1.06 : 1;
    const timelineScale = aspect < .82 ? .52 : aspect < 1.25 ? .64 : aspect < 1.6 ? .82 : .94;
    const timelineX = Math.max(1.35, aspect * 2.75 - 1.72);
    const focusTarget = state.componentFocus ? 1 : 0;
    focusBlend += (focusTarget - focusBlend) * (1 - Math.exp(-Math.max(0, delta) / 140));
    root.position.x = aspect < .82 ? -.08 : -.58;
    timelineGroup.scale.setScalar(timelineScale * (1 + focusBlend * .12));
    timelineGroup.position.set(timelineX * (1 - focusBlend * .82), .02 + focusBlend * .03, -8.4);
    srSubjectCamera(THREE, camera, controls, 14.8 * controls.zoom * responsiveFit * (state.componentFocus ? .86 : 1));
    camera.updateMatrixWorld(true);
    root.updateMatrixWorld(true);
    highlighter.update();
    timelineHighlighter.update();
  }

  function pick(clientX, clientY){
    const rect = renderer.domElement.getBoundingClientRect();
    if (rect.width < 2 || rect.height < 2) return '';
    const pointerVector = new THREE.Vector2((clientX - rect.left) / rect.width * 2 - 1, -(clientY - rect.top) / rect.height * 2 + 1);
    const raycaster = new THREE.Raycaster();
    raycaster.params.Points.threshold = .08;
    raycaster.params.Line.threshold = .045;
    raycaster.setFromCamera(pointerVector, camera);
    const hits = raycaster.intersectObjects([...root.children, timelineGroup], true);
    let picked = '';
    for (const hit of hits){
      let object = hit.object;
      while (object && object !== root){
        if (object.userData.partKey){
          if (object.userData.partKey === 'core') return 'core';
          if (!picked) picked = object.userData.partKey;
        }
        object = object.parent;
      }
    }
    return picked;
  }

  return {
    scene, camera, renderer, update, labels, pick,
    setHighlight: key => {
      highlighter.set(key);
      timelineHighlighter.set(key);
    },
    dispose: () => srDisposeSubjectScene(scene)
  };
}

function srBuildCnoCycleScene(THREE, lesson, sim){
  const scene = new THREE.Scene();
  scene.background = new THREE.Color(0x02050d);
  const camera = new THREE.PerspectiveCamera(42, 1, .1, 90);
  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: false, powerPreference: 'high-performance' });
  renderer.setPixelRatio(Math.min(2, window.devicePixelRatio || 1));
  renderer.outputEncoding = THREE.sRGBEncoding;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.22;
  const root = new THREE.Group();
  root.position.x = -.65;
  scene.add(root, camera);
  const highlighter = srSubjectHighlighter(THREE, scene, root);
  const reducedMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches || false;
  const starCenter = new THREE.Vector3(-1.15, 0, 0);
  const dummy = new THREE.Object3D();
  const point = new THREE.Vector3();
  const direction = new THREE.Vector3();
  const color = new THREE.Color();
  const smooth = value => {
    const t = clamp(value, 0, 1);
    return t * t * (3 - 2 * t);
  };
  let focusBlend = 0;

  scene.add(new THREE.HemisphereLight(0xcfe7ff, 0x160813, .92));
  const keyLight = new THREE.DirectionalLight(0xffe4c4, 1.6);
  keyLight.position.set(-5, 8, 7);
  scene.add(keyLight);
  const rimLight = new THREE.DirectionalLight(0x6a8dff, 1.15);
  rimLight.position.set(7, 3, -6);
  scene.add(rimLight);
  const coreLight = new THREE.PointLight(0xffa53d, 3.4, 10, 2);
  coreLight.position.copy(starCenter);
  root.add(coreLight);

  const nebulaWarm = srSubjectGlowSprite(THREE, 0x8f2f1f, 30, .12);
  nebulaWarm.position.set(-15, 8, -42);
  nebulaWarm.material.depthTest = false;
  nebulaWarm.renderOrder = -10;
  camera.add(nebulaWarm);
  const nebulaBlue = srSubjectGlowSprite(THREE, 0x214d8e, 36, .12);
  nebulaBlue.position.set(16, -7, -46);
  nebulaBlue.material.depthTest = false;
  nebulaBlue.renderOrder = -9;
  camera.add(nebulaBlue);

  const starCount = reducedMotion ? 360 : 620;
  const starPositions = new Float32Array(starCount * 3);
  const starColors = new Float32Array(starCount * 3);
  for (let i = 0; i < starCount; i++){
    const radius = 25 + srRnd(i, 201) * 30;
    const angle = srRnd(i, 202) * Math.PI * 2;
    const vertical = Math.acos(2 * srRnd(i, 203) - 1);
    starPositions[i * 3] = Math.sin(vertical) * Math.cos(angle) * radius;
    starPositions[i * 3 + 1] = Math.cos(vertical) * radius;
    starPositions[i * 3 + 2] = Math.sin(vertical) * Math.sin(angle) * radius;
    color.set(i % 7 === 0 ? 0xffd6ad : i % 3 === 0 ? 0x9fc9ff : 0xd9e8ff);
    starColors[i * 3] = color.r;
    starColors[i * 3 + 1] = color.g;
    starColors[i * 3 + 2] = color.b;
  }
  const backgroundGeometry = new THREE.BufferGeometry();
  backgroundGeometry.setAttribute('position', new THREE.BufferAttribute(starPositions, 3));
  backgroundGeometry.setAttribute('color', new THREE.BufferAttribute(starColors, 3));
  const backgroundMaterial = new THREE.PointsMaterial({ size: .055, vertexColors: true, transparent: true, opacity: .68, depthWrite: false });
  scene.add(new THREE.Points(backgroundGeometry, backgroundMaterial));

  const starGroup = new THREE.Group();
  starGroup.position.copy(starCenter);
  root.add(starGroup);
  const corona = srSubjectGlowSprite(THREE, 0xff7a24, 8.2, .22);
  corona.position.copy(starCenter);
  corona.userData.ignorePick = true;
  root.add(corona);
  const innerCorona = srSubjectGlowSprite(THREE, 0xffc65b, 5.6, .25);
  innerCorona.position.copy(starCenter);
  innerCorona.userData.ignorePick = true;
  root.add(innerCorona);
  const surfaceMaterial = new THREE.ShaderMaterial({
    uniforms: { stellarTime: { value: 0 }, stellarHeat: { value: .5 } },
    vertexShader: 'varying vec3 vLocal; varying vec3 vNormal; varying vec3 vView; void main(){ vLocal=position; vNormal=normalize(normalMatrix*normal); vec4 mv=modelViewMatrix*vec4(position,1.0); vView=-mv.xyz; gl_Position=projectionMatrix*mv; }',
    fragmentShader: 'uniform float stellarTime; uniform float stellarHeat; varying vec3 vLocal; varying vec3 vNormal; varying vec3 vView; float hash31(vec3 p){ p=fract(p*0.1031); p+=dot(p,p.yzx+33.33); return fract((p.x+p.y)*p.z); } float noise3(vec3 p){ vec3 i=floor(p); vec3 f=fract(p); f=f*f*(3.0-2.0*f); return mix(mix(mix(hash31(i),hash31(i+vec3(1,0,0)),f.x),mix(hash31(i+vec3(1,1,0)),hash31(i+vec3(1,1,1)),f.x),f.y),mix(mix(hash31(i+vec3(0,0,1)),hash31(i+vec3(1,0,1)),f.x),mix(hash31(i+vec3(0,1,1)),hash31(i+vec3(1,1,1)),f.x),f.y),f.z); } float fbm(vec3 p){ float v=0.0; float a=0.5; for(int i=0;i<4;i++){ v+=a*noise3(p); p=p*2.07+vec3(4.1,2.7,6.3); a*=0.5; } return v; } void main(){ float cells=fbm(vLocal*5.2+vec3(stellarTime*0.035,0.0,stellarTime*0.02)); float fine=fbm(vLocal*15.0-vec3(0.0,stellarTime*0.055,0.0)); float rim=pow(1.0-abs(dot(normalize(vNormal),normalize(vView))),2.1); float flare=pow(max(0.0,sin(cells*18.0+fine*8.0-stellarTime*0.42)),10.0); vec3 deep=vec3(0.62,0.075,0.012); vec3 warm=vec3(1.0,0.29,0.035); vec3 gold=vec3(1.0,0.69,0.16); vec3 hot=vec3(1.0,0.95,0.66); vec3 c=mix(deep,warm,clamp(cells*1.45,0.0,1.0)); c=mix(c,gold,clamp(fine*0.85+flare*0.35,0.0,1.0)); c=mix(c,hot,stellarHeat*0.2+rim*0.16); float alpha=0.12+rim*0.26+cells*0.08+flare*0.08; gl_FragColor=vec4(c*(0.9+flare*0.45+stellarHeat*0.15),alpha); }',
    transparent: true,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
    side: THREE.DoubleSide
  });
  const surface = new THREE.Mesh(new THREE.SphereGeometry(2.2, 56, 36), surfaceMaterial);
  surface.userData.ignorePick = true;
  surface.renderOrder = 4;
  starGroup.add(surface);
  const shellWire = new THREE.Mesh(new THREE.SphereGeometry(2.22, 28, 18), new THREE.MeshBasicMaterial({ color: 0xffad55, wireframe: true, transparent: true, opacity: .035, depthWrite: false }));
  shellWire.userData.ignorePick = true;
  starGroup.add(shellWire);

  const coreGroup = new THREE.Group();
  coreGroup.position.copy(starCenter);
  root.add(coreGroup);
  const coreMaterial = new THREE.ShaderMaterial({
    uniforms: { coreTime: { value: 0 }, coreHeat: { value: .5 }, coreFlash: { value: 0 } },
    vertexShader: 'varying vec3 vLocal; varying vec3 vNormal; varying vec3 vView; void main(){ vLocal=position; vNormal=normalize(normalMatrix*normal); vec4 mv=modelViewMatrix*vec4(position,1.0); vView=-mv.xyz; gl_Position=projectionMatrix*mv; }',
    fragmentShader: 'uniform float coreTime; uniform float coreHeat; uniform float coreFlash; varying vec3 vLocal; varying vec3 vNormal; varying vec3 vView; void main(){ float n=sin(vLocal.x*19.0+coreTime)*sin(vLocal.y*17.0-coreTime*1.3)*sin(vLocal.z*21.0+coreTime*0.7); float rim=pow(1.0-abs(dot(normalize(vNormal),normalize(vView))),1.6); vec3 orange=vec3(1.0,0.25,0.025); vec3 gold=vec3(1.0,0.72,0.18); vec3 white=vec3(1.0,0.98,0.82); vec3 c=mix(orange,gold,clamp(0.46+n*0.18+coreHeat*0.24,0.0,1.0)); c=mix(c,white,clamp(rim*0.34+coreFlash*0.55,0.0,0.9)); gl_FragColor=vec4(c*(1.0+coreFlash*0.4),0.94); }',
    transparent: true,
    depthWrite: false
  });
  const core = new THREE.Mesh(new THREE.SphereGeometry(.82, 44, 30), coreMaterial);
  core.renderOrder = 2;
  coreGroup.add(core);
  const coreGlow = new THREE.Mesh(new THREE.SphereGeometry(.98, 36, 24), srSubjectGlowMaterial(THREE, 0xffa33d, .68));
  coreGlow.renderOrder = 3;
  coreGroup.add(coreGlow);
  const coreRings = [];
  for (let i = 0; i < 3; i++){
    const ring = new THREE.Mesh(new THREE.TorusGeometry(1.02 + i * .11, .011, 6, 64), new THREE.MeshBasicMaterial({ color: i === 1 ? 0xffe6a1 : 0xff8b38, transparent: true, opacity: .34, blending: THREE.AdditiveBlending, depthWrite: false }));
    ring.rotation.set(Math.PI * (.22 + i * .19), i * .7, i * .45);
    coreGroup.add(ring);
    coreRings.push(ring);
  }

  const protonCount = reducedMotion ? 28 : 52;
  const protonMaterial = new THREE.MeshStandardMaterial({ color: 0xff725f, emissive: 0xb7281c, emissiveIntensity: .95, metalness: .12, roughness: .3 });
  const protonCloud = new THREE.InstancedMesh(new THREE.SphereGeometry(.075, 12, 8), protonMaterial, protonCount);
  protonCloud.userData.partKey = 'captures';
  protonCloud.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
  root.add(protonCloud);
  const protonData = [];
  for (let i = 0; i < protonCount; i++){
    protonData.push({
      angle: srRnd(i, 211) * Math.PI * 2,
      vertical: (srRnd(i, 212) - .5) * 1.5,
      radius: .72 + Math.pow(srRnd(i, 213), .65) * .92,
      speed: .65 + srRnd(i, 214) * .7,
      seed: srRnd(i, 215) * Math.PI * 2
    });
  }

  const particleCanvas = document.createElement('canvas');
  particleCanvas.width = particleCanvas.height = 64;
  const particleContext = particleCanvas.getContext('2d');
  const particleGradient = particleContext.createRadialGradient(32, 32, 0, 32, 32, 32);
  particleGradient.addColorStop(0, 'rgba(255,255,255,1)');
  particleGradient.addColorStop(.18, 'rgba(255,255,255,.9)');
  particleGradient.addColorStop(.48, 'rgba(255,255,255,.22)');
  particleGradient.addColorStop(1, 'rgba(255,255,255,0)');
  particleContext.fillStyle = particleGradient;
  particleContext.fillRect(0, 0, 64, 64);
  const particleTexture = new THREE.CanvasTexture(particleCanvas);
  particleTexture.minFilter = THREE.LinearFilter;
  const energyCount = reducedMotion ? 20 : 44;
  const energyPositions = new Float32Array(energyCount * 3);
  const energyColors = new Float32Array(energyCount * 3);
  const energyGeometry = new THREE.BufferGeometry();
  energyGeometry.setAttribute('position', new THREE.BufferAttribute(energyPositions, 3));
  energyGeometry.setAttribute('color', new THREE.BufferAttribute(energyColors, 3));
  const energyMaterial = new THREE.PointsMaterial({ size: .17, map: particleTexture, vertexColors: true, transparent: true, opacity: .95, blending: THREE.AdditiveBlending, depthWrite: false });
  const energyParticles = new THREE.Points(energyGeometry, energyMaterial);
  energyParticles.userData.ignorePick = true;
  root.add(energyParticles);
  const energyData = [];
  for (let i = 0; i < energyCount; i++){
    const angle = srRnd(i, 221) * Math.PI * 2;
    const vertical = (srRnd(i, 222) - .5) * 1.8;
    direction.set(Math.cos(angle) * Math.sqrt(Math.max(.02, 1 - vertical * vertical)), vertical, Math.sin(angle) * Math.sqrt(Math.max(.02, 1 - vertical * vertical))).normalize();
    energyData.push({ direction: direction.clone(), phase: srRnd(i, 223), speed: .045 + srRnd(i, 224) * .065 });
    color.set(i % 5 === 0 ? 0x7be7ff : 0xffbf55);
    energyColors[i * 3] = color.r;
    energyColors[i * 3 + 1] = color.g;
    energyColors[i * 3 + 2] = color.b;
  }

  function plaque(text, width, accent = '#ffc46b'){
    const canvas = document.createElement('canvas');
    canvas.width = 1024;
    canvas.height = 192;
    const context = canvas.getContext('2d');
    const gradient = context.createLinearGradient(0, 0, canvas.width, 0);
    gradient.addColorStop(0, 'rgba(11,17,31,.92)');
    gradient.addColorStop(1, 'rgba(25,18,29,.82)');
    context.fillStyle = gradient;
    context.beginPath();
    context.roundRect(8, 8, 1008, 176, 28);
    context.fill();
    context.strokeStyle = accent;
    context.globalAlpha = .42;
    context.lineWidth = 3;
    context.stroke();
    context.globalAlpha = 1;
    context.textAlign = 'center';
    context.textBaseline = 'middle';
    context.fillStyle = accent;
    context.font = text.length > 20 ? '600 39px Arial, sans-serif' : '600 52px Arial, sans-serif';
    context.fillText(text, 512, 98);
    const texture = new THREE.CanvasTexture(canvas);
    texture.minFilter = THREE.LinearFilter;
    texture.encoding = THREE.sRGBEncoding;
    const material = new THREE.SpriteMaterial({ map: texture, transparent: true, opacity: .9, depthWrite: false, depthTest: false });
    const sprite = new THREE.Sprite(material);
    sprite.scale.set(width, width * .1875, 1);
    sprite.renderOrder = 6;
    sprite.userData.ignorePick = true;
    return sprite;
  }

  const cycleGroup = new THREE.Group();
  cycleGroup.position.set(2.7, .02, -8.2);
  camera.add(cycleGroup);
  const cycleHighlighter = srSubjectHighlighter(THREE, scene, cycleGroup);
  const cycleTitle = plaque('CNO', .82, '#ffd68b');
  cycleTitle.position.set(0, 2.18, .1);
  cycleGroup.add(cycleTitle);
  const cyclePoints = [];
  for (let i = 0; i <= 128; i++){
    const angle = Math.PI / 2 - i / 128 * Math.PI * 2;
    cyclePoints.push(new THREE.Vector3(Math.cos(angle) * .92, Math.sin(angle) * 1.18, .02));
  }
  const cycleLine = new THREE.Line(new THREE.BufferGeometry().setFromPoints(cyclePoints), new THREE.LineDashedMaterial({ color: 0xffc16b, dashSize: .07, gapSize: .09, transparent: true, opacity: .32, depthWrite: false }));
  cycleLine.computeLineDistances();
  cycleLine.userData.ignorePick = true;
  cycleGroup.add(cycleLine);
  const arrowMaterial = new THREE.MeshBasicMaterial({ color: 0xffc16b, transparent: true, opacity: .48, depthWrite: false });
  for (let i = 0; i < 6; i++){
    const angle = Math.PI / 2 - (i + .5) / 6 * Math.PI * 2;
    const arrow = new THREE.Mesh(new THREE.ConeGeometry(.05, .15, 8), arrowMaterial);
    arrow.position.set(Math.cos(angle) * .92, Math.sin(angle) * 1.18, .04);
    arrow.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), new THREE.Vector3(Math.sin(angle), -Math.cos(angle), 0).normalize());
    arrow.userData.ignorePick = true;
    cycleGroup.add(arrow);
  }

  const nucleonGeometry = new THREE.SphereGeometry(.073, 12, 8);
  const nucleonPositions = [
    [-1, 1, 1], [1, -1, 1], [1, 1, -1], [-1, -1, -1],
    [1, 0, 0], [-1, 0, 0], [0, 1, 0], [0, -1, 0],
    [0, 0, 1], [0, 0, -1], [1, 1, 0], [-1, -1, 0],
    [1, 0, 1], [-1, 0, -1], [0, 1, 1], [0, -1, -1]
  ];
  function makeNucleus(protons, neutrons, partKey = ''){
    const group = new THREE.Group();
    if (partKey) group.userData.partKey = partKey;
    const protonMat = new THREE.MeshStandardMaterial({ color: 0xff735e, emissive: 0xa9271d, emissiveIntensity: .85, metalness: .1, roughness: .3 });
    const neutronMat = new THREE.MeshStandardMaterial({ color: 0x76d9f4, emissive: 0x1d6f91, emissiveIntensity: .72, metalness: .12, roughness: .32 });
    const protonMesh = new THREE.InstancedMesh(nucleonGeometry, protonMat, protons);
    const neutronMesh = new THREE.InstancedMesh(nucleonGeometry, neutronMat, neutrons);
    for (let i = 0; i < protons + neutrons; i++){
      const p = nucleonPositions[i];
      dummy.position.set(p[0] * .052, p[1] * .052, p[2] * .052);
      dummy.rotation.set(0, 0, 0);
      dummy.scale.setScalar(1);
      dummy.updateMatrix();
      if (i < protons) protonMesh.setMatrixAt(i, dummy.matrix);
      else neutronMesh.setMatrixAt(i - protons, dummy.matrix);
    }
    group.add(protonMesh, neutronMesh);
    return { group, protonMat, neutronMat };
  }

  const stages = [
    { isotope: '¹²C', protons: 6, neutrons: 6, equation: '¹²C + p → ¹³N + γ', accent: '#ff9c72' },
    { isotope: '¹³N', protons: 7, neutrons: 6, equation: '¹³N → ¹³C + e⁺ + ν', accent: '#ffd084' },
    { isotope: '¹³C', protons: 6, neutrons: 7, equation: '¹³C + p → ¹⁴N + γ', accent: '#ffe6a3' },
    { isotope: '¹⁴N', protons: 7, neutrons: 7, equation: '¹⁴N + p → ¹⁵O + γ', accent: '#ffba72' },
    { isotope: '¹⁵O', protons: 8, neutrons: 7, equation: '¹⁵O → ¹⁵N + e⁺ + ν', accent: '#ffd084' },
    { isotope: '¹⁵N', protons: 7, neutrons: 8, equation: '¹⁵N + p → ¹²C + ⁴He', accent: '#fff0ad' }
  ];
  const equationPositions = [[0, 1.7], [1.4, .94], [1.4, -.94], [0, -1.72], [-1.4, -.94], [-1.4, .94]];
  const nodeRecords = [];
  stages.forEach((stage, index) => {
    const angle = Math.PI / 2 - index / 6 * Math.PI * 2;
    const position = new THREE.Vector3(Math.cos(angle) * .92, Math.sin(angle) * 1.18, .12);
    const nucleus = makeNucleus(stage.protons, stage.neutrons, index === 0 ? 'catalyst' : '');
    nucleus.group.position.copy(position);
    cycleGroup.add(nucleus.group);
    const halo = srSubjectGlowSprite(THREE, index === 0 ? 0xff9b62 : 0xffc46b, .78, .18);
    halo.position.copy(position);
    halo.userData.ignorePick = true;
    cycleGroup.add(halo);
    const isotope = plaque(stage.isotope, .54, stage.accent);
    isotope.position.copy(position).add(new THREE.Vector3(0, .23, .18));
    cycleGroup.add(isotope);
    const equation = plaque(stage.equation, 1.34, stage.accent);
    equation.position.set(equationPositions[index][0], equationPositions[index][1], .05);
    cycleGroup.add(equation);
    if (index === 0){
      const hit = new THREE.Mesh(new THREE.SphereGeometry(.34, 16, 12), new THREE.MeshBasicMaterial({ transparent: true, opacity: 0, depthWrite: false, colorWrite: false }));
      hit.position.copy(position);
      nucleus.group.add(hit);
    }
    nodeRecords.push({ ...nucleus, position, halo, isotope, equation });
  });

  const helium = makeNucleus(2, 2, 'helium');
  helium.group.position.set(0, .28, .34);
  cycleGroup.add(helium.group);
  const heliumHalo = srSubjectGlowSprite(THREE, 0xffe28a, 1.28, .3);
  heliumHalo.position.copy(helium.group.position);
  heliumHalo.userData.ignorePick = true;
  cycleGroup.add(heliumHalo);
  const heliumHit = new THREE.Mesh(new THREE.SphereGeometry(.38, 16, 12), new THREE.MeshBasicMaterial({ transparent: true, opacity: 0, depthWrite: false, colorWrite: false }));
  helium.group.add(heliumHit);
  const netPlaque = plaque('4p → ⁴He + 2e⁺ + 2ν + energy', 2.15, '#ffe6a3');
  netPlaque.position.set(0, -.34, .42);
  cycleGroup.add(netPlaque);

  const captureProton = new THREE.Group();
  captureProton.userData.partKey = 'captures';
  const captureMaterial = new THREE.MeshStandardMaterial({ color: 0xff8068, emissive: 0xd53b24, emissiveIntensity: 1.25, metalness: .08, roughness: .25 });
  captureProton.add(new THREE.Mesh(new THREE.SphereGeometry(.095, 16, 12), captureMaterial));
  const captureGlow = srSubjectGlowSprite(THREE, 0xff8a55, .62, .38);
  captureGlow.userData.ignorePick = true;
  captureProton.add(captureGlow);
  const captureHit = new THREE.Mesh(new THREE.SphereGeometry(.26, 14, 10), new THREE.MeshBasicMaterial({ transparent: true, opacity: 0, depthWrite: false, colorWrite: false }));
  captureProton.add(captureHit);
  cycleGroup.add(captureProton);
  const positron = srSubjectGlowSprite(THREE, 0xff7bd8, .42, 0);
  const neutrino = srSubjectGlowSprite(THREE, 0x7be7ff, .38, 0);
  positron.userData.ignorePick = true;
  neutrino.userData.ignorePick = true;
  cycleGroup.add(positron, neutrino);

  const pulseCount = reducedMotion ? 8 : 14;
  const pulsePositions = new Float32Array(pulseCount * 3);
  const pulseGeometry = new THREE.BufferGeometry();
  pulseGeometry.setAttribute('position', new THREE.BufferAttribute(pulsePositions, 3));
  const cyclePulses = new THREE.Points(pulseGeometry, new THREE.PointsMaterial({ color: 0xffd58c, size: .12, map: particleTexture, transparent: true, opacity: .85, blending: THREE.AdditiveBlending, depthWrite: false }));
  cyclePulses.userData.ignorePick = true;
  cycleGroup.add(cyclePulses);

  const labels = () => {
    const catalystPoint = nodeRecords[0].position.clone().add(new THREE.Vector3(0, .04, .24));
    const capturesPoint = new THREE.Vector3(1.04, .08, .34);
    const heliumPoint = helium.group.position.clone().add(new THREE.Vector3(.08, .08, .22));
    cycleGroup.localToWorld(catalystPoint);
    cycleGroup.localToWorld(capturesPoint);
    cycleGroup.localToWorld(heliumPoint);
    return [
      { key: 'catalyst', point: catalystPoint, label: ['Cacbon xúc tác', 'Carbon catalyst', '碳催化剂', '炭素触媒', '탄소 촉매', 'Carbone catalyseur'] },
      { key: 'captures', point: capturesPoint, label: ['Bắt proton', 'Proton captures', '质子俘获', '陽子捕獲', '양성자 포획', 'Captures de protons'] },
      { key: 'helium', point: heliumPoint, label: ['Helium và năng lượng', 'Helium and energy', '氦与能量', 'ヘリウムとエネルギー', '헬륨과 에너지', 'Hélium et énergie'] }
    ];
  };

  function update(time, state, delta, controls){
    const t = time * .001;
    const values = state.displayParams || state.params || [];
    const mass = clamp(srNum(values[0], 2.5), 1, 20);
    const temperature = clamp(srNum(values[1], 25), 10, 50);
    const thermalRate = Math.pow(temperature / 20, 10) * Math.pow(mass / 2.5, 2.2);
    const activity = clamp(Math.log10(1 + thermalRate) / 3.2, .06, 1);
    const heat = clamp((temperature - 10) / 40, 0, 1);
    const motion = reducedMotion ? .42 : 1;
    const cycleSpeed = .055 + activity * .22;
    const cycle = (t * cycleSpeed * motion) % 1;
    const stageFloat = cycle * 6;
    const stageIndex = Math.floor(stageFloat) % 6;
    const stageLocal = stageFloat - Math.floor(stageFloat);
    const flash = Math.pow(Math.max(0, 1 - Math.abs(stageLocal - .58) / .34), 2);
    const pulse = .5 + .5 * Math.sin(t * (1.2 + activity * 2.2));

    surfaceMaterial.uniforms.stellarTime.value = t * motion;
    surfaceMaterial.uniforms.stellarHeat.value = heat;
    coreMaterial.uniforms.coreTime.value = t * motion;
    coreMaterial.uniforms.coreHeat.value = heat;
    coreMaterial.uniforms.coreFlash.value = flash;
    corona.material.opacity = .13 + activity * .13 + pulse * .025;
    innerCorona.material.opacity = .16 + activity * .16 + flash * .08;
    coreLight.intensity = 2.1 + activity * 2.8 + flash * 2.2;
    core.scale.setScalar(1 + flash * .1 + pulse * .018);
    coreGlow.scale.setScalar(1 + flash * .16);
    coreRings.forEach((ring, index) => {
      ring.rotation.z += delta * .00006 * motion * (index % 2 ? -1 : 1) * (1 + activity);
      ring.rotation.y += delta * .00004 * motion;
      ring.material.opacity = .2 + activity * .22 + flash * .16;
    });
    shellWire.rotation.y = t * .008 * motion;

    for (let i = 0; i < protonCount; i++){
      const data = protonData[i];
      const angle = data.angle + t * (.08 + activity * .23) * data.speed * motion;
      const radius = data.radius * (1 + Math.sin(t * .45 + data.seed) * .025 * motion);
      dummy.position.set(
        starCenter.x + Math.cos(angle) * radius,
        data.vertical * radius + Math.sin(t * (.5 + activity) + data.seed) * .09 * motion,
        Math.sin(angle) * radius
      );
      dummy.rotation.set(0, angle, 0);
      dummy.scale.setScalar(.82 + .2 * Math.sin(t * 1.1 + data.seed));
      dummy.updateMatrix();
      protonCloud.setMatrixAt(i, dummy.matrix);
    }
    protonCloud.instanceMatrix.needsUpdate = true;
    protonMaterial.emissiveIntensity = .68 + activity * .75 + pulse * .12;

    for (let i = 0; i < energyCount; i++){
      const data = energyData[i];
      const phase = (data.phase + t * data.speed * (.72 + activity * 1.1) * motion) % 1;
      const distance = .72 + phase * 3.5;
      energyPositions[i * 3] = starCenter.x + data.direction.x * distance;
      energyPositions[i * 3 + 1] = data.direction.y * distance;
      energyPositions[i * 3 + 2] = data.direction.z * distance;
    }
    energyGeometry.attributes.position.needsUpdate = true;
    energyMaterial.opacity = .58 + activity * .36;

    nodeRecords.forEach((node, index) => {
      const active = index === stageIndex ? flash : 0;
      node.group.scale.setScalar(1 + active * .16);
      node.protonMat.emissiveIntensity = .62 + activity * .7 + active * 1.05;
      node.neutronMat.emissiveIntensity = .52 + activity * .55 + active * .8;
      node.halo.material.opacity = .1 + activity * .13 + active * .32;
      node.halo.scale.setScalar(.78 * (1 + active * .25));
      node.equation.material.opacity = .58 + active * .38;
    });

    const captureStages = [0, 2, 3, 5];
    const isCapture = captureStages.includes(stageIndex);
    captureProton.visible = isCapture;
    if (isCapture){
      const node = nodeRecords[stageIndex].position;
      const radial = new THREE.Vector3(node.x, node.y, 0).normalize();
      const start = node.clone().add(radial.multiplyScalar(.72)).add(new THREE.Vector3(0, 0, .2));
      captureProton.position.copy(start).lerp(node, smooth(stageLocal));
      captureProton.scale.setScalar(.86 + flash * .24);
      captureMaterial.emissiveIntensity = 1 + flash * 1.3;
      captureGlow.material.opacity = .24 + flash * .52;
    }
    const isBeta = stageIndex === 1 || stageIndex === 4;
    positron.visible = isBeta;
    neutrino.visible = isBeta;
    if (isBeta){
      const node = nodeRecords[stageIndex].position;
      const radial = new THREE.Vector3(node.x, node.y, 0).normalize();
      const distance = .16 + stageLocal * .9;
      positron.position.copy(node).add(radial.clone().multiplyScalar(distance)).add(new THREE.Vector3(.08, .04, .22));
      neutrino.position.copy(node).add(radial.clone().multiplyScalar(distance * .82)).add(new THREE.Vector3(-.08, -.04, .24));
      positron.material.opacity = (1 - stageLocal) * .82;
      neutrino.material.opacity = (1 - stageLocal) * .76;
    }

    const heliumFlash = stageIndex === 5 ? flash : 0;
    helium.group.scale.setScalar(1 + heliumFlash * .28 + pulse * .025);
    helium.protonMat.emissiveIntensity = .9 + activity * .65 + heliumFlash * 1.1;
    helium.neutronMat.emissiveIntensity = .72 + activity * .5 + heliumFlash * .8;
    heliumHalo.material.opacity = .22 + activity * .16 + heliumFlash * .34;
    heliumHalo.scale.setScalar(1.28 * (1 + heliumFlash * .25));
    netPlaque.material.opacity = .68 + activity * .2 + heliumFlash * .12;

    for (let i = 0; i < pulseCount; i++){
      const phase = (t * (.12 + activity * .28) * motion + i / pulseCount) % 1;
      const angle = Math.PI / 2 - phase * Math.PI * 2;
      pulsePositions[i * 3] = Math.cos(angle) * .92;
      pulsePositions[i * 3 + 1] = Math.sin(angle) * 1.18;
      pulsePositions[i * 3 + 2] = .16;
    }
    pulseGeometry.attributes.position.needsUpdate = true;
    cycleLine.material.opacity = .2 + activity * .22;
    arrowMaterial.opacity = .32 + activity * .26;

    const aspect = camera.aspect || 1;
    const responsiveFit = aspect < .82 ? 1.55 : aspect < 1.35 ? 1.28 : aspect < 1.6 ? 1.08 : 1;
    const baseScale = aspect < .82 ? .62 : aspect < 1.25 ? .74 : aspect < 1.6 ? .9 : 1;
    const baseX = Math.max(1.12, aspect * 2.75 - 1.85);
    const focusTarget = state.componentFocus ? 1 : 0;
    focusBlend += (focusTarget - focusBlend) * (1 - Math.exp(-Math.max(0, delta) / 140));
    cycleGroup.scale.setScalar(baseScale * (1 + focusBlend * .18));
    cycleGroup.position.set(baseX * (1 - focusBlend), .02 + focusBlend * .04, -8.2);
    srSubjectCamera(THREE, camera, controls, 12.8 * controls.zoom * responsiveFit * (state.componentFocus ? .82 : 1));
    camera.updateMatrixWorld(true);
    root.updateMatrixWorld(true);
    highlighter.update();
    cycleHighlighter.update();
  }

  function pick(clientX, clientY){
    const rect = renderer.domElement.getBoundingClientRect();
    if (rect.width < 2 || rect.height < 2) return '';
    const pointer = new THREE.Vector2((clientX - rect.left) / rect.width * 2 - 1, -(clientY - rect.top) / rect.height * 2 + 1);
    const raycaster = new THREE.Raycaster();
    raycaster.params.Points.threshold = .08;
    raycaster.params.Line.threshold = .04;
    raycaster.setFromCamera(pointer, camera);
    const hits = raycaster.intersectObjects([...root.children, cycleGroup], true);
    for (const hit of hits){
      let object = hit.object;
      while (object && object !== root){
        if (object.userData.partKey) return object.userData.partKey;
        object = object.parent;
      }
    }
    return '';
  }

  return {
    scene, camera, renderer, update, labels, pick,
    setHighlight: key => {
      highlighter.set(key);
      cycleHighlighter.set(key);
    },
    dispose: () => srDisposeSubjectScene(scene)
  };
}

function srBuildPlanetaryOrbitScene(THREE, lesson, sim){
  const scene = new THREE.Scene();
  scene.background = new THREE.Color(0x02050d);
  const camera = new THREE.PerspectiveCamera(42, 1, .1, 120);
  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: false, powerPreference: 'high-performance' });
  renderer.setPixelRatio(Math.min(2, window.devicePixelRatio || 1));
  renderer.outputEncoding = THREE.sRGBEncoding;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.22;
  const root = new THREE.Group();
  root.position.x = -.62;
  root.rotation.z = .08;
  scene.add(root, camera);
  const highlighter = srSubjectHighlighter(THREE, scene, root);
  const reducedMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches || false;
  const lightWorld = new THREE.Vector3();
  const tangent = new THREE.Vector3();
  const inward = new THREE.Vector3();
  let focusBlend = 0;
  let orbitAngle = .65;
  let lastTime = null;
  let hudKey = '';

  scene.add(new THREE.HemisphereLight(0xbad7ff, 0x100a24, .55));
  const keyLight = new THREE.DirectionalLight(0x9fc5ff, .7);
  keyLight.position.set(-4, 7, 8);
  scene.add(keyLight);
  const rimLight = new THREE.DirectionalLight(0x8b5cf6, .55);
  rimLight.position.set(7, 1, -6);
  scene.add(rimLight);
  const starLight = new THREE.PointLight(0xffd27a, 2.4, 18, 2);
  root.add(starLight);

  const nebulaBlue = srSubjectGlowSprite(THREE, 0x174a78, 44, .15);
  nebulaBlue.position.set(-18, 10, -52);
  nebulaBlue.material.depthTest = false;
  nebulaBlue.renderOrder = -10;
  camera.add(nebulaBlue);
  const nebulaViolet = srSubjectGlowSprite(THREE, 0x48256f, 38, .13);
  nebulaViolet.position.set(18, -10, -54);
  nebulaViolet.material.depthTest = false;
  nebulaViolet.renderOrder = -9;
  camera.add(nebulaViolet);

  const starCount = reducedMotion ? 320 : 680;
  const starPositions = new Float32Array(starCount * 3);
  const starColors = new Float32Array(starCount * 3);
  const starColor = new THREE.Color();
  for (let i = 0; i < starCount; i++){
    const radius = 28 + srRnd(i, 601) * 38;
    const angle = srRnd(i, 602) * Math.PI * 2;
    const vertical = Math.acos(2 * srRnd(i, 603) - 1);
    starPositions[i * 3] = Math.sin(vertical) * Math.cos(angle) * radius;
    starPositions[i * 3 + 1] = Math.cos(vertical) * radius;
    starPositions[i * 3 + 2] = Math.sin(vertical) * Math.sin(angle) * radius;
    starColor.set(i % 9 === 0 ? 0xffc98a : i % 4 === 0 ? 0x9db8ff : 0xe4ecff);
    starColors[i * 3] = starColor.r;
    starColors[i * 3 + 1] = starColor.g;
    starColors[i * 3 + 2] = starColor.b;
  }
  const backgroundGeometry = new THREE.BufferGeometry();
  backgroundGeometry.setAttribute('position', new THREE.BufferAttribute(starPositions, 3));
  backgroundGeometry.setAttribute('color', new THREE.BufferAttribute(starColors, 3));
  const backgroundStars = new THREE.Points(backgroundGeometry, new THREE.PointsMaterial({ size: .06, vertexColors: true, transparent: true, opacity: .64, depthWrite: false }));
  scene.add(backgroundStars);

  const starGroup = new THREE.Group();
  starGroup.userData.partKey = 'star';
  root.add(starGroup);
  const corona = srSubjectGlowSprite(THREE, 0xff9a3d, 4.6, .2);
  corona.userData.ignorePick = true;
  starGroup.add(corona);
  const innerCorona = srSubjectGlowSprite(THREE, 0xffe6a3, 2.9, .24);
  innerCorona.userData.ignorePick = true;
  starGroup.add(innerCorona);
  const starMaterial = new THREE.ShaderMaterial({
    uniforms: { starTime: { value: 0 }, starMass: { value: 1 } },
    vertexShader: 'varying vec3 vLocal; varying vec3 vNormal; varying vec3 vView; void main(){ vLocal=position; vNormal=normalize(normalMatrix*normal); vec4 mv=modelViewMatrix*vec4(position,1.0); vView=-mv.xyz; gl_Position=projectionMatrix*mv; }',
    fragmentShader: 'uniform float starTime; uniform float starMass; varying vec3 vLocal; varying vec3 vNormal; varying vec3 vView; float hash31(vec3 p){ p=fract(p*0.1031); p+=dot(p,p.yzx+33.33); return fract((p.x+p.y)*p.z); } float noise3(vec3 p){ vec3 i=floor(p); vec3 f=fract(p); f=f*f*(3.0-2.0*f); return mix(mix(mix(hash31(i),hash31(i+vec3(1,0,0)),f.x),mix(hash31(i+vec3(0,1,0)),hash31(i+vec3(1,1,0)),f.x),f.y),mix(mix(hash31(i+vec3(0,0,1)),hash31(i+vec3(1,0,1)),f.x),mix(hash31(i+vec3(0,1,1)),hash31(i+vec3(1,1,1)),f.x),f.y),f.z); } float fbm(vec3 p){ float v=0.0; float a=0.5; for(int i=0;i<4;i++){ v+=a*noise3(p); p=p*2.03+vec3(4.1,2.7,5.3); a*=0.5; } return v; } void main(){ float cells=fbm(vLocal*8.5+vec3(starTime*0.025,0.0,0.0)); float fine=fbm(vLocal*24.0-vec3(0.0,starTime*0.035,0.0)); float spots=smoothstep(0.73,0.88,fbm(vLocal*5.2+vec3(8.0,3.0,starTime*0.008))); float rim=pow(1.0-abs(dot(normalize(vNormal),normalize(vView))),2.2); vec3 warm=mix(vec3(1.0,0.28,0.025),vec3(1.0,0.84,0.38),clamp(cells*0.8+0.2,0.0,1.0)); vec3 hot=mix(vec3(0.38,0.66,1.0),vec3(0.93,0.98,1.0),clamp(cells*0.72+0.28,0.0,1.0)); vec3 c=mix(warm,hot,clamp((starMass-0.5)/1.5,0.0,1.0)); c*=0.9+fine*0.28; c*=1.0-spots*0.38; c+=mix(vec3(1.0,0.32,0.04),vec3(0.32,0.62,1.0),clamp((starMass-0.5)/1.5,0.0,1.0))*rim*0.34; gl_FragColor=vec4(c,1.0); }'
  });
  const starSurface = new THREE.Mesh(new THREE.SphereGeometry(1, 56, 38), starMaterial);
  starSurface.renderOrder = 3;
  starGroup.add(starSurface);

  const planetGroup = new THREE.Group();
  planetGroup.userData.partKey = 'planet';
  root.add(planetGroup);
  const planetMaterial = new THREE.ShaderMaterial({
    uniforms: { planetTime: { value: 0 }, lightPosition: { value: new THREE.Vector3() } },
    vertexShader: 'varying vec3 vLocal; varying vec3 vWorldNormal; varying vec3 vWorldPosition; void main(){ vLocal=normalize(position); vWorldNormal=normalize(mat3(modelMatrix)*normal); vec4 world=modelMatrix*vec4(position,1.0); vWorldPosition=world.xyz; gl_Position=projectionMatrix*viewMatrix*world; }',
    fragmentShader: 'uniform float planetTime; uniform vec3 lightPosition; varying vec3 vLocal; varying vec3 vWorldNormal; varying vec3 vWorldPosition; float hash31(vec3 p){ p=fract(p*0.1031); p+=dot(p,p.yzx+33.33); return fract((p.x+p.y)*p.z); } float noise3(vec3 p){ vec3 i=floor(p); vec3 f=fract(p); f=f*f*(3.0-2.0*f); return mix(mix(mix(hash31(i),hash31(i+vec3(1,0,0)),f.x),mix(hash31(i+vec3(0,1,0)),hash31(i+vec3(1,1,0)),f.x),f.y),mix(mix(hash31(i+vec3(0,0,1)),hash31(i+vec3(1,0,1)),f.x),mix(hash31(i+vec3(0,1,1)),hash31(i+vec3(1,1,1)),f.x),f.y),f.z); } float fbm(vec3 p){ float v=0.0; float a=0.5; for(int i=0;i<4;i++){ v+=a*noise3(p); p=p*2.03+vec3(4.1,2.7,5.3); a*=0.5; } return v; } void main(){ vec3 n=normalize(vLocal); float broad=fbm(n*3.2+vec3(2.4,7.1,1.8)); float detail=fbm(n*10.0+vec3(8.2,1.3,4.6)); float land=smoothstep(0.49,0.57,broad+(detail-0.5)*0.12); float ice=smoothstep(0.78,0.94,abs(n.y)+(detail-0.5)*0.08); vec3 ocean=mix(vec3(0.012,0.07,0.19),vec3(0.02,0.27,0.48),clamp(broad*1.2,0.0,1.0)); vec3 ground=mix(vec3(0.1,0.28,0.13),vec3(0.56,0.48,0.25),clamp(detail*1.25,0.0,1.0)); vec3 base=mix(ocean,ground,land); base=mix(base,vec3(0.86,0.93,0.98),ice); float clouds=smoothstep(0.57,0.73,fbm(n*7.5+vec3(planetTime*0.012,0.0,0.0))); base=mix(base,vec3(0.92,0.96,1.0),clouds*0.72); vec3 normal=normalize(vWorldNormal); vec3 lightDir=normalize(lightPosition-vWorldPosition); vec3 viewDir=normalize(cameraPosition-vWorldPosition); float facing=max(dot(normal,lightDir),0.0); float twilight=smoothstep(-0.12,0.22,dot(normal,lightDir)); vec3 color=base*(0.12+facing*0.95); vec3 halfDir=normalize(lightDir+viewDir); float spec=pow(max(dot(normal,halfDir),0.0),42.0)*(1.0-land)*(1.0-clouds)*facing; color+=vec3(0.65,0.85,1.0)*spec*0.5; float cities=smoothstep(0.74,0.9,detail)*land*(1.0-clouds)*(1.0-twilight); color+=vec3(1.0,0.52,0.16)*cities*0.35; float rim=pow(1.0-max(dot(normal,viewDir),0.0),3.0); color+=vec3(0.12,0.45,1.0)*rim*(0.15+facing*0.5); gl_FragColor=vec4(color,1.0); }'
  });
  const planetSurface = new THREE.Mesh(new THREE.SphereGeometry(.22, 48, 32), planetMaterial);
  planetGroup.add(planetSurface);
  const atmosphere = new THREE.Mesh(new THREE.SphereGeometry(.245, 36, 24), srSubjectGlowMaterial(THREE, 0x4aa8ff, .62));
  atmosphere.userData.ignorePick = true;
  planetGroup.add(atmosphere);
  const planetGlow = srSubjectGlowSprite(THREE, 0x38bdf8, 1.25, .15);
  planetGlow.userData.ignorePick = true;
  planetGroup.add(planetGlow);

  function circleGeometry(segments = 192){
    const positions = new Float32Array(segments * 3);
    for (let i = 0; i < segments; i++){
      const angle = i / segments * Math.PI * 2;
      positions[i * 3] = Math.cos(angle);
      positions[i * 3 + 2] = Math.sin(angle);
    }
    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    return geometry;
  }

  const ecliptic = new THREE.Group();
  root.add(ecliptic);
  [1.45, 2.95, 4.45].forEach((radius, index) => {
    const ring = new THREE.LineLoop(circleGeometry(160), new THREE.LineBasicMaterial({ color: index === 1 ? 0x818cf8 : 0x38bdf8, transparent: true, opacity: .045, depthWrite: false }));
    ring.scale.set(radius, 1, radius);
    ring.userData.ignorePick = true;
    ecliptic.add(ring);
  });
  const radialPositions = [];
  for (let i = 0; i < 12; i++){
    const angle = i / 12 * Math.PI * 2;
    radialPositions.push(Math.cos(angle) * .9, -.015, Math.sin(angle) * .9, Math.cos(angle) * 5.1, -.015, Math.sin(angle) * 5.1);
  }
  const radialGeometry = new THREE.BufferGeometry();
  radialGeometry.setAttribute('position', new THREE.Float32BufferAttribute(radialPositions, 3));
  const radialLines = new THREE.LineSegments(radialGeometry, new THREE.LineBasicMaterial({ color: 0x64748b, transparent: true, opacity: .045, depthWrite: false }));
  radialLines.userData.ignorePick = true;
  ecliptic.add(radialLines);

  const orbitGroup = new THREE.Group();
  root.add(orbitGroup);
  const orbitGuide = new THREE.LineLoop(circleGeometry(224), new THREE.LineBasicMaterial({ color: 0x67e8f9, transparent: true, opacity: .52, depthWrite: false }));
  orbitGuide.userData.ignorePick = true;
  orbitGroup.add(orbitGuide);
  const orbitEcho = new THREE.LineLoop(circleGeometry(224), new THREE.LineBasicMaterial({ color: 0xa78bfa, transparent: true, opacity: .13, depthWrite: false }));
  orbitEcho.scale.setScalar(1.006);
  orbitEcho.userData.ignorePick = true;
  orbitGroup.add(orbitEcho);

  const trailCount = reducedMotion ? 48 : 96;
  const trailPositions = new Float32Array(trailCount * 3);
  const trailColors = new Float32Array(trailCount * 3);
  const trailBright = new THREE.Color(0xcffafe);
  const trailDim = new THREE.Color(0x0e2a4a);
  for (let i = 0; i < trailCount; i++){
    const fade = 1 - i / (trailCount - 1);
    const tint = trailDim.clone().lerp(trailBright, fade * fade);
    trailColors[i * 3] = tint.r;
    trailColors[i * 3 + 1] = tint.g;
    trailColors[i * 3 + 2] = tint.b;
  }
  const trailGeometry = new THREE.BufferGeometry();
  trailGeometry.setAttribute('position', new THREE.BufferAttribute(trailPositions, 3));
  trailGeometry.setAttribute('color', new THREE.BufferAttribute(trailColors, 3));
  const trail = new THREE.Line(trailGeometry, new THREE.LineBasicMaterial({ vertexColors: true, transparent: true, opacity: .92, blending: THREE.AdditiveBlending, depthWrite: false }));
  trail.frustumCulled = false;
  trail.userData.ignorePick = true;
  root.add(trail);

  const sectorSegments = 30;
  const sectorPositions = new Float32Array((sectorSegments + 2) * 3);
  const sectorIndices = [];
  for (let i = 0; i < sectorSegments; i++) sectorIndices.push(0, i + 1, i + 2);
  const sectorGeometry = new THREE.BufferGeometry();
  sectorGeometry.setAttribute('position', new THREE.BufferAttribute(sectorPositions, 3));
  sectorGeometry.setIndex(sectorIndices);
  const sector = new THREE.Mesh(sectorGeometry, new THREE.MeshBasicMaterial({ color: 0x38bdf8, transparent: true, opacity: .075, side: THREE.DoubleSide, depthWrite: false }));
  sector.userData.ignorePick = true;
  root.add(sector);

  const gravityArrow = new THREE.ArrowHelper(new THREE.Vector3(-1, 0, 0), new THREE.Vector3(), 1.1, 0xf472b6, .18, .09);
  gravityArrow.userData.partKey = 'gravity';
  root.add(gravityArrow);
  const velocityArrow = new THREE.ArrowHelper(new THREE.Vector3(0, 0, 1), new THREE.Vector3(), 1, 0x34d399, .16, .08);
  velocityArrow.userData.partKey = 'planet';
  root.add(velocityArrow);

  function vectorTag(text, color){
    const canvas = document.createElement('canvas');
    canvas.width = 192;
    canvas.height = 96;
    const texture = new THREE.CanvasTexture(canvas);
    texture.encoding = THREE.sRGBEncoding;
    const sprite = new THREE.Sprite(new THREE.SpriteMaterial({ map: texture, transparent: true, depthWrite: false, depthTest: false }));
    sprite.scale.set(.58, .29, 1);
    sprite.renderOrder = 9;
    sprite.userData.ignorePick = true;
    sprite.userData.setText = value => {
      const context = canvas.getContext('2d');
      context.clearRect(0, 0, 192, 96);
      context.fillStyle = 'rgba(4,10,22,.82)';
      context.beginPath();
      context.roundRect(18, 14, 156, 68, 20);
      context.fill();
      context.strokeStyle = color;
      context.globalAlpha = .55;
      context.lineWidth = 3;
      context.stroke();
      context.globalAlpha = 1;
      context.fillStyle = color;
      context.font = '600 42px Arial, sans-serif';
      context.textAlign = 'center';
      context.textBaseline = 'middle';
      context.fillText(value, 96, 50);
      texture.needsUpdate = true;
    };
    sprite.userData.setText(text);
    return sprite;
  }
  const gravityTag = vectorTag('Fg', '#f9a8d4');
  const velocityTag = vectorTag('v', '#6ee7b7');
  root.add(gravityTag, velocityTag);

  function plaque(text, width, accent = '#67e8f9'){
    const canvas = document.createElement('canvas');
    canvas.width = 1024;
    canvas.height = 192;
    const texture = new THREE.CanvasTexture(canvas);
    texture.minFilter = THREE.LinearFilter;
    texture.encoding = THREE.sRGBEncoding;
    const sprite = new THREE.Sprite(new THREE.SpriteMaterial({ map: texture, transparent: true, opacity: .9, depthWrite: false, depthTest: false }));
    sprite.scale.set(width, width * .1875, 1);
    sprite.renderOrder = 8;
    sprite.userData.ignorePick = true;
    sprite.userData.setText = value => {
      const context = canvas.getContext('2d');
      const gradient = context.createLinearGradient(0, 0, canvas.width, 0);
      gradient.addColorStop(0, 'rgba(6,12,25,.95)');
      gradient.addColorStop(1, 'rgba(20,20,48,.9)');
      context.fillStyle = gradient;
      context.beginPath();
      context.roundRect(8, 8, 1008, 176, 28);
      context.fill();
      context.strokeStyle = accent;
      context.globalAlpha = .42;
      context.lineWidth = 3;
      context.stroke();
      context.globalAlpha = 1;
      context.textAlign = 'center';
      context.textBaseline = 'middle';
      context.fillStyle = accent;
      context.font = '600 48px Arial, "Noto Sans CJK SC", "Yu Gothic", sans-serif';
      context.fillText(value, 512, 98);
      texture.needsUpdate = true;
    };
    sprite.userData.setText(text);
    return sprite;
  }

  const diagramGroup = new THREE.Group();
  diagramGroup.position.set(3.05, .05, -8.4);
  camera.add(diagramGroup);
  const diagramLine = new THREE.Mesh(new THREE.BoxGeometry(.018, 2.75, .02), new THREE.MeshBasicMaterial({ color: 0x64748b, transparent: true, opacity: .34, depthWrite: false }));
  diagramLine.position.set(-1.02, -.05, .01);
  diagramLine.userData.ignorePick = true;
  diagramGroup.add(diagramLine);
  const gravityPlaque = plaque('F = GMm / r²', 1.72, '#f9a8d4');
  gravityPlaque.position.set(.05, 1.05, .04);
  const periodPlaque = plaque('T² = a³ / M', 1.72, '#c4b5fd');
  periodPlaque.position.set(.05, .42, .04);
  const speedPlaque = plaque('v = 29.78 √(M/a) km/s', 2.18, '#6ee7b7');
  speedPlaque.position.set(.18, -.25, .04);
  const valuePlaque = plaque('a 1.00 AU  ·  M 1.00 M☉', 2.18, '#67e8f9');
  valuePlaque.position.set(.18, -.88, .04);
  const periodValuePlaque = plaque('T 1.00 a  ·  ω 360 °/a', 2.18, '#fde68a');
  periodValuePlaque.position.set(.18, -1.48, .04);
  diagramGroup.add(gravityPlaque, periodPlaque, speedPlaque, valuePlaque, periodValuePlaque);

  const labels = () => [
    { key: 'star', point: starGroup.localToWorld(new THREE.Vector3(0, .76, 0)), label: ['Ngôi sao', 'Star', '恒星', '恒星', '항성', 'Étoile'] },
    { key: 'planet', point: planetGroup.localToWorld(new THREE.Vector3(0, .3, 0)), label: ['Hành tinh', 'Planet', '行星', '惑星', '행성', 'Planète'] },
    { key: 'gravity', point: root.localToWorld(planetGroup.position.clone().multiplyScalar(.56).add(new THREE.Vector3(0, .18, 0))), label: ['Lực hấp dẫn', 'Gravity', '引力', '重力', '중력', 'Gravitation'] }
  ];

  function update(time, state, delta, controls){
    const t = time * .001;
    const values = state.displayParams || state.params || [];
    const axis = clamp(srNum(values[0], 1), .2, 5);
    const mass = clamp(srNum(values[1], 1), .5, 2);
    const massNorm = (mass - .5) / 1.5;
    const period = Math.sqrt(axis * axis * axis / mass);
    const speed = 29.78 * Math.sqrt(mass / axis);
    const angularSpeed = 360 / period;
    const visualRadius = 1.8 + Math.log(axis / .2 + 1) * .95;
    const visualOmega = clamp(Math.PI * 2 * .28 / period, .22, 3.4);
    if (lastTime === null || time < lastTime) orbitAngle = .65;
    const step = lastTime === null ? 0 : clamp((time - lastTime) / 1000, 0, .12);
    orbitAngle += step * visualOmega;
    lastTime = time;

    const starScale = .58 + massNorm * .18;
    starGroup.scale.setScalar(starScale);
    starGroup.rotation.y = t * .035;
    starMaterial.uniforms.starTime.value = t;
    starMaterial.uniforms.starMass.value = mass;
    corona.scale.setScalar(3.9 + massNorm * .65 + Math.sin(t * .7) * .04);
    innerCorona.scale.setScalar(2.55 + massNorm * .35 + Math.sin(t * .9) * .025);
    corona.material.color.set(massNorm > .55 ? 0x8fc7ff : 0xff9a3d);
    innerCorona.material.color.set(massNorm > .55 ? 0xd9ecff : 0xffe6a3);
    starLight.color.set(massNorm > .55 ? 0xbfdcff : 0xffd27a);
    starLight.intensity = 1.9 + massNorm * .9;

    planetGroup.position.set(Math.cos(orbitAngle) * visualRadius, 0, Math.sin(orbitAngle) * visualRadius);
    planetGroup.rotation.y = t * .42;
    planetGroup.rotation.z = .18;
    planetMaterial.uniforms.planetTime.value = t;
    orbitGroup.scale.set(visualRadius, 1, visualRadius);
    orbitGuide.material.opacity = .38 + clamp(state.progress || 0, 0, 1) * .18;
    orbitEcho.rotation.y = -t * .012;

    for (let i = 0; i < trailCount; i++){
      const angle = orbitAngle - i / (trailCount - 1) * Math.PI * .72;
      trailPositions[i * 3] = Math.cos(angle) * visualRadius;
      trailPositions[i * 3 + 1] = .012;
      trailPositions[i * 3 + 2] = Math.sin(angle) * visualRadius;
    }
    trailGeometry.attributes.position.needsUpdate = true;

    sectorPositions[0] = 0;
    sectorPositions[1] = .004;
    sectorPositions[2] = 0;
    for (let i = 0; i <= sectorSegments; i++){
      const angle = orbitAngle - .62 + i / sectorSegments * .62;
      const offset = (i + 1) * 3;
      sectorPositions[offset] = Math.cos(angle) * visualRadius;
      sectorPositions[offset + 1] = .006;
      sectorPositions[offset + 2] = Math.sin(angle) * visualRadius;
    }
    sectorGeometry.attributes.position.needsUpdate = true;
    sector.material.opacity = .045 + clamp(state.progress || 0, 0, 1) * .045;

    inward.copy(planetGroup.position).normalize().negate();
    tangent.set(-Math.sin(orbitAngle), 0, Math.cos(orbitAngle));
    const gravityLength = clamp(1.28 - Math.log(axis / .2 + 1) * .13 + massNorm * .18, .68, 1.42);
    const velocityLength = clamp(.72 + Math.sqrt(mass / axis) * .32, .72, 1.42);
    gravityArrow.position.copy(planetGroup.position);
    gravityArrow.setDirection(inward);
    gravityArrow.setLength(gravityLength, .18, .09);
    velocityArrow.position.copy(planetGroup.position);
    velocityArrow.setDirection(tangent);
    velocityArrow.setLength(velocityLength, .16, .08);
    gravityTag.position.copy(planetGroup.position).addScaledVector(inward, gravityLength * .58).add(new THREE.Vector3(0, .18, 0));
    velocityTag.position.copy(planetGroup.position).addScaledVector(tangent, velocityLength * 1.08).add(new THREE.Vector3(0, .16, 0));

    const nextHudKey = `${axis.toFixed(2)}|${mass.toFixed(2)}|${period.toFixed(2)}|${speed.toFixed(2)}|${angularSpeed.toFixed(1)}`;
    if (nextHudKey !== hudKey){
      hudKey = nextHudKey;
      valuePlaque.userData.setText(`a ${axis.toFixed(2)} AU  ·  M ${mass.toFixed(2)} M☉`);
      periodValuePlaque.userData.setText(`T ${period.toFixed(2)} a  ·  ω ${angularSpeed.toFixed(1)} °/a`);
    }

    const aspect = camera.aspect || 1;
    const responsiveFit = aspect < .82 ? 1.72 : aspect < 1.35 ? 1.38 : aspect < 1.6 ? 1.12 : 1;
    const diagramScale = aspect < .82 ? .46 : aspect < 1.25 ? .58 : aspect < 1.6 ? .76 : .9;
    const diagramX = Math.max(1.28, aspect * 2.8 - 1.75);
    const focusTarget = state.componentFocus ? 1 : 0;
    focusBlend += (focusTarget - focusBlend) * (1 - Math.exp(-Math.max(0, delta) / 140));
    root.position.x = (aspect < .82 ? 0 : -.62) * (1 - focusBlend * .72);
    diagramGroup.scale.setScalar(diagramScale * (1 + focusBlend * .08));
    diagramGroup.position.set(diagramX * (1 - focusBlend * .78), .05 + focusBlend * .02, -8.4);
    srSubjectCamera(THREE, camera, controls, 13.2 * controls.zoom * responsiveFit * (state.componentFocus ? .9 : 1));
    camera.updateMatrixWorld(true);
    root.updateMatrixWorld(true);
    starGroup.getWorldPosition(lightWorld);
    planetMaterial.uniforms.lightPosition.value.copy(lightWorld);
    backgroundStars.rotation.y = t * .0015;
    highlighter.update();
  }

  function pick(clientX, clientY){
    const rect = renderer.domElement.getBoundingClientRect();
    if (rect.width < 2 || rect.height < 2) return '';
    const pointer = new THREE.Vector2((clientX - rect.left) / rect.width * 2 - 1, -(clientY - rect.top) / rect.height * 2 + 1);
    const raycaster = new THREE.Raycaster();
    raycaster.params.Line.threshold = .055;
    raycaster.params.Points.threshold = .08;
    raycaster.setFromCamera(pointer, camera);
    const hits = raycaster.intersectObjects(root.children, true);
    for (const hit of hits){
      let object = hit.object;
      while (object && object !== root){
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

function srBuildKeplerLawsScene(THREE, lesson, sim){
  const scene = new THREE.Scene();
  scene.background = new THREE.Color(0x02050d);
  const camera = new THREE.PerspectiveCamera(42, 1, .1, 140);
  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: false, powerPreference: 'high-performance' });
  renderer.setPixelRatio(Math.min(2, window.devicePixelRatio || 1));
  renderer.outputEncoding = THREE.sRGBEncoding;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.22;
  const root = new THREE.Group();
  scene.add(root, camera);
  const highlighter = srSubjectHighlighter(THREE, scene, root);
  const reducedMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches || false;
  const lightWorld = new THREE.Vector3();
  const tangent = new THREE.Vector3();
  const inward = new THREE.Vector3();
  const scratch = new THREE.Vector3();
  let focusBlend = 0;
  let meanAnomaly = .38;
  let lastTime = null;
  let hudKey = '';
  let plaqueLanguage = '';
  const languageIndex = { vi: 0, en: 1, zh: 2, ja: 3, ko: 4, fr: 5 };
  const firstLawText = ['I · Mặt Trời ở tiêu điểm', 'I · Sun at one focus', 'I · 太阳位于一个焦点', 'I · 太陽は一つの焦点に', 'I · 태양은 한 초점에', 'I · Soleil à un foyer'];
  let visualA = 2;
  let visualB = 2;
  let visualE = .2;

  scene.add(new THREE.HemisphereLight(0xbad7ff, 0x100a24, .55));
  const keyLight = new THREE.DirectionalLight(0x9fc5ff, .7);
  keyLight.position.set(-4, 7, 8);
  scene.add(keyLight);
  const rimLight = new THREE.DirectionalLight(0x8b5cf6, .55);
  rimLight.position.set(7, 1, -6);
  scene.add(rimLight);
  const starLight = new THREE.PointLight(0xffd27a, 2.4, 20, 2);
  root.add(starLight);

  const nebulaBlue = srSubjectGlowSprite(THREE, 0x174a78, 46, .15);
  nebulaBlue.position.set(-18, 10, -54);
  nebulaBlue.material.depthTest = false;
  nebulaBlue.renderOrder = -10;
  camera.add(nebulaBlue);
  const nebulaViolet = srSubjectGlowSprite(THREE, 0x48256f, 40, .13);
  nebulaViolet.position.set(18, -10, -56);
  nebulaViolet.material.depthTest = false;
  nebulaViolet.renderOrder = -9;
  camera.add(nebulaViolet);

  const starCount = reducedMotion ? 300 : 580;
  const starPositions = new Float32Array(starCount * 3);
  const starColors = new Float32Array(starCount * 3);
  const starColor = new THREE.Color();
  for (let i = 0; i < starCount; i++){
    const radius = 30 + srRnd(i, 621) * 42;
    const angle = srRnd(i, 622) * Math.PI * 2;
    const vertical = Math.acos(2 * srRnd(i, 623) - 1);
    starPositions[i * 3] = Math.sin(vertical) * Math.cos(angle) * radius;
    starPositions[i * 3 + 1] = Math.cos(vertical) * radius;
    starPositions[i * 3 + 2] = Math.sin(vertical) * Math.sin(angle) * radius;
    starColor.set(i % 9 === 0 ? 0xffc98a : i % 4 === 0 ? 0x9db8ff : 0xe4ecff);
    starColors[i * 3] = starColor.r;
    starColors[i * 3 + 1] = starColor.g;
    starColors[i * 3 + 2] = starColor.b;
  }
  const backgroundGeometry = new THREE.BufferGeometry();
  backgroundGeometry.setAttribute('position', new THREE.BufferAttribute(starPositions, 3));
  backgroundGeometry.setAttribute('color', new THREE.BufferAttribute(starColors, 3));
  const backgroundStars = new THREE.Points(backgroundGeometry, new THREE.PointsMaterial({ size: .065, vertexColors: true, transparent: true, opacity: .64, depthWrite: false }));
  scene.add(backgroundStars);

  const starGroup = new THREE.Group();
  starGroup.userData.partKey = 'star';
  root.add(starGroup);
  const corona = srSubjectGlowSprite(THREE, 0xff9a3d, 4.6, .2);
  corona.userData.ignorePick = true;
  starGroup.add(corona);
  const innerCorona = srSubjectGlowSprite(THREE, 0xffe6a3, 2.9, .24);
  innerCorona.userData.ignorePick = true;
  starGroup.add(innerCorona);
  const starMaterial = new THREE.ShaderMaterial({
    uniforms: { starTime: { value: 0 } },
    vertexShader: 'varying vec3 vLocal; varying vec3 vNormal; varying vec3 vView; void main(){ vLocal=position; vNormal=normalize(normalMatrix*normal); vec4 mv=modelViewMatrix*vec4(position,1.0); vView=-mv.xyz; gl_Position=projectionMatrix*mv; }',
    fragmentShader: 'uniform float starTime; varying vec3 vLocal; varying vec3 vNormal; varying vec3 vView; float hash31(vec3 p){ p=fract(p*0.1031); p+=dot(p,p.yzx+33.33); return fract((p.x+p.y)*p.z); } float noise3(vec3 p){ vec3 i=floor(p); vec3 f=fract(p); f=f*f*(3.0-2.0*f); return mix(mix(mix(hash31(i),hash31(i+vec3(1,0,0)),f.x),mix(hash31(i+vec3(0,1,0)),hash31(i+vec3(1,1,0)),f.x),f.y),mix(mix(hash31(i+vec3(0,0,1)),hash31(i+vec3(1,0,1)),f.x),mix(hash31(i+vec3(0,1,1)),hash31(i+vec3(1,1,1)),f.x),f.y),f.z); } float fbm(vec3 p){ float v=0.0; float a=0.5; for(int i=0;i<4;i++){ v+=a*noise3(p); p=p*2.03+vec3(4.1,2.7,5.3); a*=0.5; } return v; } void main(){ float cells=fbm(vLocal*8.5+vec3(starTime*0.025,0.0,0.0)); float fine=fbm(vLocal*24.0-vec3(0.0,starTime*0.035,0.0)); float spots=smoothstep(0.73,0.88,fbm(vLocal*5.2+vec3(8.0,3.0,starTime*0.008))); float rim=pow(1.0-abs(dot(normalize(vNormal),normalize(vView))),2.2); vec3 c=mix(vec3(1.0,0.28,0.025),vec3(1.0,0.84,0.38),clamp(cells*0.8+0.2,0.0,1.0)); c*=0.9+fine*0.28; c*=1.0-spots*0.38; c+=vec3(1.0,0.32,0.04)*rim*0.34; gl_FragColor=vec4(c,1.0); }'
  });
  const starSurface = new THREE.Mesh(new THREE.SphereGeometry(1, 48, 32), starMaterial);
  starSurface.renderOrder = 3;
  starGroup.add(starSurface);

  const planetGroup = new THREE.Group();
  planetGroup.userData.partKey = 'orbit';
  root.add(planetGroup);
  const planetMaterial = new THREE.ShaderMaterial({
    uniforms: { planetTime: { value: 0 }, lightPosition: { value: new THREE.Vector3() } },
    vertexShader: 'varying vec3 vLocal; varying vec3 vWorldNormal; varying vec3 vWorldPosition; void main(){ vLocal=normalize(position); vWorldNormal=normalize(mat3(modelMatrix)*normal); vec4 world=modelMatrix*vec4(position,1.0); vWorldPosition=world.xyz; gl_Position=projectionMatrix*viewMatrix*world; }',
    fragmentShader: 'uniform float planetTime; uniform vec3 lightPosition; varying vec3 vLocal; varying vec3 vWorldNormal; varying vec3 vWorldPosition; float hash31(vec3 p){ p=fract(p*0.1031); p+=dot(p,p.yzx+33.33); return fract((p.x+p.y)*p.z); } float noise3(vec3 p){ vec3 i=floor(p); vec3 f=fract(p); f=f*f*(3.0-2.0*f); return mix(mix(mix(hash31(i),hash31(i+vec3(1,0,0)),f.x),mix(hash31(i+vec3(0,1,0)),hash31(i+vec3(1,1,0)),f.x),f.y),mix(mix(hash31(i+vec3(0,0,1)),hash31(i+vec3(1,0,1)),f.x),mix(hash31(i+vec3(0,1,1)),hash31(i+vec3(1,1,1)),f.x),f.y),f.z); } float fbm(vec3 p){ float v=0.0; float a=0.5; for(int i=0;i<4;i++){ v+=a*noise3(p); p=p*2.03+vec3(4.1,2.7,5.3); a*=0.5; } return v; } void main(){ vec3 n=normalize(vLocal); float broad=fbm(n*3.2+vec3(2.4,7.1,1.8)); float detail=fbm(n*10.0+vec3(8.2,1.3,4.6)); float land=smoothstep(0.49,0.57,broad+(detail-0.5)*0.12); float ice=smoothstep(0.78,0.94,abs(n.y)+(detail-0.5)*0.08); vec3 ocean=mix(vec3(0.012,0.07,0.19),vec3(0.02,0.27,0.48),clamp(broad*1.2,0.0,1.0)); vec3 ground=mix(vec3(0.1,0.28,0.13),vec3(0.56,0.48,0.25),clamp(detail*1.25,0.0,1.0)); vec3 base=mix(ocean,ground,land); base=mix(base,vec3(0.86,0.93,0.98),ice); float clouds=smoothstep(0.57,0.73,fbm(n*7.5+vec3(planetTime*0.012,0.0,0.0))); base=mix(base,vec3(0.92,0.96,1.0),clouds*0.72); vec3 normal=normalize(vWorldNormal); vec3 lightDir=normalize(lightPosition-vWorldPosition); vec3 viewDir=normalize(cameraPosition-vWorldPosition); float facing=max(dot(normal,lightDir),0.0); float twilight=smoothstep(-0.12,0.22,dot(normal,lightDir)); vec3 color=base*(0.12+facing*0.95); vec3 halfDir=normalize(lightDir+viewDir); float spec=pow(max(dot(normal,halfDir),0.0),42.0)*(1.0-land)*(1.0-clouds)*facing; color+=vec3(0.65,0.85,1.0)*spec*0.5; float cities=smoothstep(0.74,0.9,detail)*land*(1.0-clouds)*(1.0-twilight); color+=vec3(1.0,0.52,0.16)*cities*0.35; float rim=pow(1.0-max(dot(normal,viewDir),0.0),3.0); color+=vec3(0.12,0.45,1.0)*rim*(0.15+facing*0.5); gl_FragColor=vec4(color,1.0); }'
  });
  const planetSurface = new THREE.Mesh(new THREE.SphereGeometry(.22, 40, 28), planetMaterial);
  planetGroup.add(planetSurface);
  const atmosphere = new THREE.Mesh(new THREE.SphereGeometry(.245, 32, 22), srSubjectGlowMaterial(THREE, 0x4aa8ff, .62));
  atmosphere.userData.ignorePick = true;
  planetGroup.add(atmosphere);
  const planetGlow = srSubjectGlowSprite(THREE, 0x38bdf8, 1.2, .15);
  planetGlow.userData.ignorePick = true;
  planetGroup.add(planetGlow);

  function circleGeometry(segments = 160){
    const positions = new Float32Array(segments * 3);
    for (let i = 0; i < segments; i++){
      const angle = i / segments * Math.PI * 2;
      positions[i * 3] = Math.cos(angle);
      positions[i * 3 + 2] = Math.sin(angle);
    }
    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    return geometry;
  }

  const ecliptic = new THREE.Group();
  root.add(ecliptic);
  [2.2, 3.8, 5.6].forEach((radius, index) => {
    const ring = new THREE.LineLoop(circleGeometry(144), new THREE.LineBasicMaterial({ color: index === 1 ? 0x818cf8 : 0x38bdf8, transparent: true, opacity: .04, depthWrite: false }));
    ring.scale.set(radius, 1, radius);
    ring.userData.ignorePick = true;
    ecliptic.add(ring);
  });
  const radialPositions = [];
  for (let i = 0; i < 12; i++){
    const angle = i / 12 * Math.PI * 2;
    radialPositions.push(Math.cos(angle) * .9, -.018, Math.sin(angle) * .9, Math.cos(angle) * 6.2, -.018, Math.sin(angle) * 6.2);
  }
  const radialGeometry = new THREE.BufferGeometry();
  radialGeometry.setAttribute('position', new THREE.Float32BufferAttribute(radialPositions, 3));
  const radialLines = new THREE.LineSegments(radialGeometry, new THREE.LineBasicMaterial({ color: 0x64748b, transparent: true, opacity: .04, depthWrite: false }));
  radialLines.userData.ignorePick = true;
  ecliptic.add(radialLines);

  const orbitGroup = new THREE.Group();
  orbitGroup.userData.partKey = 'orbit';
  root.add(orbitGroup);
  const orbitSegments = reducedMotion ? 160 : 256;
  const orbitPositions = new Float32Array(orbitSegments * 3);
  const orbitGeometry = new THREE.BufferGeometry();
  orbitGeometry.setAttribute('position', new THREE.BufferAttribute(orbitPositions, 3));
  orbitGeometry.boundingSphere = new THREE.Sphere(new THREE.Vector3(), 12);
  const orbitGuide = new THREE.LineLoop(orbitGeometry, new THREE.LineBasicMaterial({ color: 0x67e8f9, transparent: true, opacity: .58, depthWrite: false }));
  orbitGuide.frustumCulled = false;
  orbitGuide.userData.ignorePick = true;
  orbitGroup.add(orbitGuide);
  const orbitEcho = new THREE.LineLoop(orbitGeometry, new THREE.LineBasicMaterial({ color: 0xa78bfa, transparent: true, opacity: .18, depthWrite: false }));
  orbitEcho.position.y = -.012;
  orbitEcho.frustumCulled = false;
  orbitEcho.userData.ignorePick = true;
  orbitGroup.add(orbitEcho);

  const majorPositions = new Float32Array(6);
  const majorGeometry = new THREE.BufferGeometry();
  majorGeometry.setAttribute('position', new THREE.BufferAttribute(majorPositions, 3));
  majorGeometry.boundingSphere = new THREE.Sphere(new THREE.Vector3(), 12);
  const majorAxis = new THREE.Line(majorGeometry, new THREE.LineBasicMaterial({ color: 0x94a3b8, transparent: true, opacity: .2, depthWrite: false }));
  majorAxis.frustumCulled = false;
  majorAxis.userData.ignorePick = true;
  orbitGroup.add(majorAxis);
  const centerCrossGeometry = new THREE.BufferGeometry();
  centerCrossGeometry.setAttribute('position', new THREE.Float32BufferAttribute([-.12,0,0,.12,0,0,0,0,-.12,0,0,.12],3));
  const centerCross = new THREE.LineSegments(centerCrossGeometry, new THREE.LineBasicMaterial({ color: 0xcbd5e1, transparent: true, opacity: .45, depthWrite: false }));
  centerCross.userData.partKey = 'period';
  orbitGroup.add(centerCross);

  function orbitMarker(color){
    const group = new THREE.Group();
    const ring = new THREE.Mesh(new THREE.RingGeometry(.065, .095, 32), new THREE.MeshBasicMaterial({ color, transparent: true, opacity: .82, side: THREE.DoubleSide, depthWrite: false }));
    ring.rotation.x = -Math.PI / 2;
    ring.userData.ignorePick = true;
    group.add(ring);
    const glow = srSubjectGlowSprite(THREE, color, .58, .22);
    glow.userData.ignorePick = true;
    group.add(glow);
    orbitGroup.add(group);
    return group;
  }
  const periMarker = orbitMarker(0xfbbf24);
  const apoMarker = orbitMarker(0xc4b5fd);

  const sectorSegments = 30;
  function areaSector(color){
    const positions = new Float32Array((sectorSegments + 2) * 3);
    const indices = [];
    for (let i = 0; i < sectorSegments; i++) indices.push(0, i + 1, i + 2);
    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    geometry.setIndex(indices);
    geometry.boundingSphere = new THREE.Sphere(new THREE.Vector3(), 12);
    const mesh = new THREE.Mesh(geometry, new THREE.MeshBasicMaterial({ color, transparent: true, opacity: .12, side: THREE.DoubleSide, depthWrite: false }));
    mesh.frustumCulled = false;
    mesh.userData.ignorePick = true;
    const linePositions = new Float32Array((sectorSegments + 3) * 3);
    const lineGeometry = new THREE.BufferGeometry();
    lineGeometry.setAttribute('position', new THREE.BufferAttribute(linePositions, 3));
    lineGeometry.boundingSphere = new THREE.Sphere(new THREE.Vector3(), 12);
    const outline = new THREE.Line(lineGeometry, new THREE.LineBasicMaterial({ color, transparent: true, opacity: .56, depthWrite: false }));
    outline.frustumCulled = false;
    outline.userData.ignorePick = true;
    orbitGroup.add(mesh, outline);
    return { positions, geometry, mesh, linePositions, lineGeometry, outline };
  }
  const nearSector = areaSector(0x22d3ee);
  const farSector = areaSector(0xa78bfa);

  function textSprite(text, color, scale = .42){
    const canvas = document.createElement('canvas');
    canvas.width = 192;
    canvas.height = 96;
    const texture = new THREE.CanvasTexture(canvas);
    texture.encoding = THREE.sRGBEncoding;
    const sprite = new THREE.Sprite(new THREE.SpriteMaterial({ map: texture, transparent: true, depthWrite: false, depthTest: false }));
    sprite.scale.set(scale, scale * .5, 1);
    sprite.renderOrder = 9;
    sprite.userData.ignorePick = true;
    sprite.userData.setText = value => {
      const context = canvas.getContext('2d');
      context.clearRect(0, 0, 192, 96);
      context.fillStyle = 'rgba(4,10,22,.84)';
      context.beginPath();
      context.roundRect(24, 16, 144, 64, 20);
      context.fill();
      context.strokeStyle = color;
      context.globalAlpha = .5;
      context.lineWidth = 3;
      context.stroke();
      context.globalAlpha = 1;
      context.fillStyle = color;
      context.font = '600 40px Arial, "Noto Sans CJK SC", "Yu Gothic", sans-serif';
      context.textAlign = 'center';
      context.textBaseline = 'middle';
      context.fillText(value, 96, 50);
      texture.needsUpdate = true;
    };
    sprite.userData.setText(text);
    return sprite;
  }
  const nearAreaTag = textSprite('A₁', '#67e8f9');
  const farAreaTag = textSprite('A₂', '#c4b5fd');
  orbitGroup.add(nearAreaTag, farAreaTag);

  const trailCount = reducedMotion ? 48 : 96;
  const trailPositions = new Float32Array(trailCount * 3);
  const trailColors = new Float32Array(trailCount * 3);
  const trailBright = new THREE.Color(0xcffafe);
  const trailDim = new THREE.Color(0x0e2a4a);
  for (let i = 0; i < trailCount; i++){
    const fade = 1 - i / (trailCount - 1);
    const tint = trailDim.clone().lerp(trailBright, fade * fade);
    trailColors[i * 3] = tint.r;
    trailColors[i * 3 + 1] = tint.g;
    trailColors[i * 3 + 2] = tint.b;
  }
  const trailGeometry = new THREE.BufferGeometry();
  trailGeometry.setAttribute('position', new THREE.BufferAttribute(trailPositions, 3));
  trailGeometry.setAttribute('color', new THREE.BufferAttribute(trailColors, 3));
  const trail = new THREE.Line(trailGeometry, new THREE.LineBasicMaterial({ vertexColors: true, transparent: true, opacity: .92, blending: THREE.AdditiveBlending, depthWrite: false }));
  trail.frustumCulled = false;
  trail.userData.ignorePick = true;
  root.add(trail);

  const gravityArrow = new THREE.ArrowHelper(new THREE.Vector3(-1, 0, 0), new THREE.Vector3(), 1, 0xf472b6, .18, .09);
  gravityArrow.userData.ignorePick = true;
  root.add(gravityArrow);
  const velocityArrow = new THREE.ArrowHelper(new THREE.Vector3(0, 0, 1), new THREE.Vector3(), 1, 0x34d399, .16, .08);
  velocityArrow.userData.ignorePick = true;
  root.add(velocityArrow);
  const gravityTag = textSprite('Fg', '#f9a8d4', .5);
  const velocityTag = textSprite('v', '#6ee7b7', .5);
  root.add(gravityTag, velocityTag);

  function plaque(text, width, accent = '#67e8f9'){
    const canvas = document.createElement('canvas');
    canvas.width = 1024;
    canvas.height = 192;
    const texture = new THREE.CanvasTexture(canvas);
    texture.minFilter = THREE.LinearFilter;
    texture.encoding = THREE.sRGBEncoding;
    const sprite = new THREE.Sprite(new THREE.SpriteMaterial({ map: texture, transparent: true, opacity: .9, depthWrite: false, depthTest: false }));
    sprite.scale.set(width, width * .1875, 1);
    sprite.renderOrder = 8;
    sprite.userData.ignorePick = true;
    sprite.userData.setText = value => {
      const context = canvas.getContext('2d');
      const gradient = context.createLinearGradient(0, 0, canvas.width, 0);
      gradient.addColorStop(0, 'rgba(6,12,25,.95)');
      gradient.addColorStop(1, 'rgba(20,20,48,.9)');
      context.fillStyle = gradient;
      context.beginPath();
      context.roundRect(8, 8, 1008, 176, 28);
      context.fill();
      context.strokeStyle = accent;
      context.globalAlpha = .42;
      context.lineWidth = 3;
      context.stroke();
      context.globalAlpha = 1;
      context.textAlign = 'center';
      context.textBaseline = 'middle';
      context.fillStyle = accent;
      context.font = '600 46px Arial, "Noto Sans CJK SC", "Yu Gothic", sans-serif';
      context.fillText(value, 512, 98);
      texture.needsUpdate = true;
    };
    sprite.userData.setText(text);
    return sprite;
  }

  const diagramGroup = new THREE.Group();
  diagramGroup.position.set(3.05, .05, -8.4);
  camera.add(diagramGroup);
  const diagramLine = new THREE.Mesh(new THREE.BoxGeometry(.018, 2.75, .02), new THREE.MeshBasicMaterial({ color: 0x64748b, transparent: true, opacity: .34, depthWrite: false }));
  diagramLine.position.set(-1.02, -.05, .01);
  diagramLine.userData.ignorePick = true;
  diagramGroup.add(diagramLine);
  const firstLawPlaque = plaque('I · Sun at one focus', 2.18, '#67e8f9');
  firstLawPlaque.position.set(.18, 1.05, .04);
  const secondLawPlaque = plaque('II · A₁ = A₂  |  Δt₁ = Δt₂', 2.42, '#c4b5fd');
  secondLawPlaque.position.set(.28, .4, .04);
  const thirdLawPlaque = plaque('III · T² ∝ a³', 1.92, '#fde68a');
  thirdLawPlaque.position.set(.08, -.22, .04);
  const valuePlaque = plaque('a 1.00 AU  ·  e 0.20', 2.18, '#67e8f9');
  valuePlaque.position.set(.18, -.82, .04);
  const distancePlaque = plaque('T 1.00 a  ·  rₚ 0.80  ·  rₐ 1.20 AU', 2.72, '#6ee7b7');
  distancePlaque.position.set(.38, -1.42, .04);
  diagramGroup.add(firstLawPlaque, secondLawPlaque, thirdLawPlaque, valuePlaque, distancePlaque);

  function solveEccentricAnomaly(mean, eccentricity){
    let eccentric = mean;
    for (let i = 0; i < 7; i++){
      eccentric -= (eccentric - eccentricity * Math.sin(eccentric) - mean) / (1 - eccentricity * Math.cos(eccentric));
    }
    return eccentric;
  }

  function writeOrbitPoint(target, mean, eccentricity, a, b, y = 0){
    const eccentric = solveEccentricAnomaly(mean, eccentricity);
    target.set(a * (Math.cos(eccentric) - eccentricity), y, b * Math.sin(eccentric));
    return eccentric;
  }

  function updateSector(sector, centerMean, eccentricity, a, b){
    const halfSpan = .36;
    sector.positions[0] = 0;
    sector.positions[1] = .012;
    sector.positions[2] = 0;
    sector.linePositions[0] = 0;
    sector.linePositions[1] = .018;
    sector.linePositions[2] = 0;
    for (let i = 0; i <= sectorSegments; i++){
      const mean = centerMean - halfSpan + i / sectorSegments * halfSpan * 2;
      const eccentric = solveEccentricAnomaly(mean, eccentricity);
      const x = a * (Math.cos(eccentric) - eccentricity);
      const z = b * Math.sin(eccentric);
      const offset = (i + 1) * 3;
      sector.positions[offset] = x;
      sector.positions[offset + 1] = .014;
      sector.positions[offset + 2] = z;
      const lineOffset = (i + 1) * 3;
      sector.linePositions[lineOffset] = x;
      sector.linePositions[lineOffset + 1] = .022;
      sector.linePositions[lineOffset + 2] = z;
    }
    const end = (sectorSegments + 2) * 3;
    sector.linePositions[end] = 0;
    sector.linePositions[end + 1] = .022;
    sector.linePositions[end + 2] = 0;
    sector.geometry.attributes.position.needsUpdate = true;
    sector.lineGeometry.attributes.position.needsUpdate = true;
  }

  const labels = () => [
    { key: 'star', point: starGroup.localToWorld(new THREE.Vector3(0, .76, 0)), label: ['Sao ở tiêu điểm', 'Star at a focus', '焦点处的恒星', '焦点の恒星', '초점의 항성', 'Étoile au foyer'] },
    { key: 'orbit', point: planetGroup.localToWorld(new THREE.Vector3(0, .32, 0)), label: ['Quỹ đạo ellipse', 'Elliptical orbit', '椭圆轨道', '楕円軌道', '타원 궤도', 'Orbite elliptique'] },
    { key: 'period', point: root.localToWorld(new THREE.Vector3(-visualA * (1 + visualE) * .58, .28, visualB * .55)), label: ['Chu kỳ quỹ đạo', 'Orbital period', '轨道周期', '公転周期', '공전 주기', 'Période orbitale'] }
  ];

  function update(time, state, delta, controls){
    const t = time * .001;
    const values = state.displayParams || state.params || [];
    const axis = clamp(srNum(values[0], 1), .2, 5);
    const eccentricity = clamp(srNum(values[1], .2), 0, .8);
    visualE = eccentricity;
    const period = Math.sqrt(axis * axis * axis);
    const perihelion = axis * (1 - eccentricity);
    const aphelion = axis * (1 + eccentricity);
    visualA = 1.72 + Math.log(axis / .2 + 1) * .55;
    visualB = visualA * Math.sqrt(1 - eccentricity * eccentricity);
    const visualOmega = clamp(Math.PI * 2 * .22 / period, .18, 3);
    if (lastTime === null || time < lastTime) meanAnomaly = .38;
    const step = lastTime === null ? 0 : clamp((time - lastTime) / 1000, 0, .12);
    meanAnomaly += step * visualOmega;
    lastTime = time;

    starGroup.scale.setScalar(.6);
    starGroup.rotation.y = t * .035;
    starMaterial.uniforms.starTime.value = t;
    corona.scale.setScalar(3.9 + Math.sin(t * .7) * .04);
    innerCorona.scale.setScalar(2.55 + Math.sin(t * .9) * .025);

    const eccentric = writeOrbitPoint(planetGroup.position, meanAnomaly, eccentricity, visualA, visualB, .03);
    planetGroup.rotation.y = t * .42;
    planetGroup.rotation.z = .18;
    planetMaterial.uniforms.planetTime.value = t;

    for (let i = 0; i < orbitSegments; i++){
      const mean = i / orbitSegments * Math.PI * 2;
      const angle = solveEccentricAnomaly(mean, eccentricity);
      orbitPositions[i * 3] = visualA * (Math.cos(angle) - eccentricity);
      orbitPositions[i * 3 + 1] = .006;
      orbitPositions[i * 3 + 2] = visualB * Math.sin(angle);
    }
    orbitGeometry.attributes.position.needsUpdate = true;
    orbitGuide.material.opacity = .44 + clamp(state.progress || 0, 0, 1) * .18;
    majorPositions[0] = visualA * (1 - eccentricity);
    majorPositions[1] = .008;
    majorPositions[2] = 0;
    majorPositions[3] = -visualA * (1 + eccentricity);
    majorPositions[4] = .008;
    majorPositions[5] = 0;
    majorGeometry.attributes.position.needsUpdate = true;
    centerCross.position.set(-visualA * eccentricity, .024, 0);
    periMarker.position.set(visualA * (1 - eccentricity), .028, 0);
    apoMarker.position.set(-visualA * (1 + eccentricity), .028, 0);
    const markerPulse = 1 + Math.sin(t * 1.4) * .08;
    periMarker.scale.setScalar(markerPulse);
    apoMarker.scale.setScalar(2 - markerPulse);

    updateSector(nearSector, 0, eccentricity, visualA, visualB);
    updateSector(farSector, Math.PI, eccentricity, visualA, visualB);
    nearSector.mesh.material.opacity = .105 + Math.sin(t * .8) * .012;
    farSector.mesh.material.opacity = .105 - Math.sin(t * .8) * .012;
    writeOrbitPoint(scratch, 0, eccentricity, visualA, visualB, .18);
    nearAreaTag.position.copy(scratch).multiplyScalar(.58);
    writeOrbitPoint(scratch, Math.PI, eccentricity, visualA, visualB, .18);
    farAreaTag.position.copy(scratch).multiplyScalar(.58);

    for (let i = 0; i < trailCount; i++){
      const mean = meanAnomaly - i / (trailCount - 1) * Math.PI * .62;
      const angle = solveEccentricAnomaly(mean, eccentricity);
      trailPositions[i * 3] = visualA * (Math.cos(angle) - eccentricity);
      trailPositions[i * 3 + 1] = .026;
      trailPositions[i * 3 + 2] = visualB * Math.sin(angle);
    }
    trailGeometry.attributes.position.needsUpdate = true;

    inward.copy(planetGroup.position).normalize().negate();
    tangent.set(-visualA * Math.sin(eccentric), 0, visualB * Math.cos(eccentric)).normalize();
    const radialRatio = 1 - eccentricity * Math.cos(eccentric);
    const gravityLength = clamp(1.35 / (radialRatio * radialRatio), .42, 1.55);
    const velocityLength = clamp(.62 + .3 * Math.sqrt((1 + eccentricity * Math.cos(eccentric)) / radialRatio), .58, 1.5);
    gravityArrow.position.copy(planetGroup.position);
    gravityArrow.setDirection(inward);
    gravityArrow.setLength(gravityLength, .18, .09);
    velocityArrow.position.copy(planetGroup.position);
    velocityArrow.setDirection(tangent);
    velocityArrow.setLength(velocityLength, .16, .08);
    gravityTag.position.copy(planetGroup.position).addScaledVector(inward, gravityLength * .62).add(new THREE.Vector3(0, .18, 0));
    velocityTag.position.copy(planetGroup.position).addScaledVector(tangent, velocityLength * 1.08).add(new THREE.Vector3(0, .16, 0));

    const language = state.language || 'vi';
    if (language !== plaqueLanguage){
      plaqueLanguage = language;
      firstLawPlaque.userData.setText(firstLawText[languageIndex[language] ?? 0]);
      secondLawPlaque.userData.setText('II · A₁ = A₂  |  Δt₁ = Δt₂');
      thirdLawPlaque.userData.setText('III · T² ∝ a³');
    }

    const nextHudKey = `${axis.toFixed(2)}|${eccentricity.toFixed(2)}|${period.toFixed(2)}|${perihelion.toFixed(2)}|${aphelion.toFixed(2)}`;
    if (nextHudKey !== hudKey){
      hudKey = nextHudKey;
      valuePlaque.userData.setText(`a ${axis.toFixed(2)} AU  ·  e ${eccentricity.toFixed(2)}`);
      distancePlaque.userData.setText(`T ${period.toFixed(2)} a  ·  rₚ ${perihelion.toFixed(2)}  ·  rₐ ${aphelion.toFixed(2)} AU`);
    }

    const aspect = camera.aspect || 1;
    const responsiveFit = aspect < .82 ? 1.95 : aspect < 1.35 ? 1.55 : aspect < 1.6 ? 1.22 : 1;
    const diagramScale = aspect < .82 ? .44 : aspect < 1.25 ? .56 : aspect < 1.6 ? .74 : .9;
    const diagramX = Math.max(1.28, aspect * 2.8 - 1.75);
    const focusTarget = state.componentFocus ? 1 : 0;
    focusBlend += (focusTarget - focusBlend) * (1 - Math.exp(-Math.max(0, delta) / 140));
    const centering = visualA * eccentricity * (aspect < .82 ? .48 : .58);
    root.position.x = (centering - (aspect < .82 ? 0 : .62)) * (1 - focusBlend * .72);
    diagramGroup.scale.setScalar(diagramScale * (1 + focusBlend * .08));
    diagramGroup.position.set(diagramX * (1 - focusBlend * .78), .05 + focusBlend * .02, -8.4);
    srSubjectCamera(THREE, camera, controls, 15.4 * controls.zoom * responsiveFit * (state.componentFocus ? .9 : 1));
    camera.updateMatrixWorld(true);
    root.updateMatrixWorld(true);
    starGroup.getWorldPosition(lightWorld);
    planetMaterial.uniforms.lightPosition.value.copy(lightWorld);
    backgroundStars.rotation.y = t * .0015;
    highlighter.update();
  }

  function pick(clientX, clientY){
    const rect = renderer.domElement.getBoundingClientRect();
    if (rect.width < 2 || rect.height < 2) return '';
    const pointer = new THREE.Vector2((clientX - rect.left) / rect.width * 2 - 1, -(clientY - rect.top) / rect.height * 2 + 1);
    const raycaster = new THREE.Raycaster();
    raycaster.params.Line.threshold = .08;
    raycaster.params.Points.threshold = .08;
    raycaster.setFromCamera(pointer, camera);
    const hits = raycaster.intersectObjects(root.children, true);
    for (const hit of hits){
      let object = hit.object;
      while (object && object !== root){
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

function srBuildCosmicVelocitiesScene(THREE, lesson, sim){
  const scene = new THREE.Scene();
  scene.background = new THREE.Color(0x02050d);
  const camera = new THREE.PerspectiveCamera(42, 1, .1, 160);
  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: false, powerPreference: 'high-performance' });
  renderer.setPixelRatio(Math.min(2, window.devicePixelRatio || 1));
  renderer.outputEncoding = THREE.sRGBEncoding;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.2;
  const root = new THREE.Group();
  scene.add(root, camera);
  const highlighter = srSubjectHighlighter(THREE, scene, root);
  const reducedMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches || false;
  const languageIndex = { vi: 0, en: 1, zh: 2, ja: 3, ko: 4, fr: 5 };
  const panelTitle = ['Ba ngưỡng tốc độ', 'Three speed thresholds', '三个速度阈值', '3つの速度しきい値', '세 가지 속도 임계값', 'Trois seuils de vitesse'];
  const rowLabels = [
    ['I · Quỹ đạo thấp', 'I · Low orbit', 'I · 近地轨道', 'I · 低軌道', 'I · 저궤도', 'I · Orbite basse'],
    ['II · Thoát hành tinh', 'II · Planet escape', 'II · 逃离行星', 'II · 惑星脱出', 'II · 행성 탈출', 'II · Évasion planétaire'],
    ['III · Thoát Mặt Trời', 'III · Solar escape', 'III · 逃离太阳', 'III · 太陽脱出', 'III · 태양 탈출', 'III · Évasion solaire']
  ];
  const stageLabels = [
    ['I · Quỹ đạo liên kết', 'I · Bound orbit', 'I · 闭合轨道', 'I · 束縛軌道', 'I · 구속 궤도', 'I · Orbite liée'],
    ['II · Năng lượng thoát bằng 0', 'II · Zero escape energy', 'II · 逃逸能量为零', 'II · 脱出エネルギーがゼロ', 'II · 탈출 에너지가 0', 'II · Énergie de libération nulle'],
    ['III · Rời khỏi ảnh hưởng Mặt Trời', 'III · Beyond the Sun’s influence', 'III · 摆脱太阳影响', 'III · 太陽の影響から脱出', 'III · 태양 영향에서 벗어남', 'III · Au-delà de l’influence solaire']
  ];
  let focusBlend = 0;
  let hudKey = '';
  let pathKey = '';
  let visualRadius = 1.15;
  let maxNuTwo = 2.9;
  let maxNuThree = 2;
  let eccentricThree = 15;
  let currentNuTwo = 0;
  let currentNuThree = 0;
  const up = new THREE.Vector3(0, 1, 0);
  const scratch = new THREE.Vector3();
  const tangent = new THREE.Vector3();
  const lightWorld = new THREE.Vector3();

  scene.add(new THREE.HemisphereLight(0xbad7ff, 0x07101f, .62));
  const keyLight = new THREE.DirectionalLight(0xd7e9ff, 1.05);
  keyLight.position.set(-5, 7, 8);
  scene.add(keyLight);
  const rimLight = new THREE.DirectionalLight(0x3b82f6, .55);
  rimLight.position.set(6, 1, -5);
  scene.add(rimLight);

  const nebulaBlue = srSubjectGlowSprite(THREE, 0x174a78, 48, .14);
  nebulaBlue.position.set(-18, 10, -58);
  nebulaBlue.material.depthTest = false;
  nebulaBlue.renderOrder = -10;
  camera.add(nebulaBlue);
  const nebulaViolet = srSubjectGlowSprite(THREE, 0x48256f, 42, .12);
  nebulaViolet.position.set(18, -10, -60);
  nebulaViolet.material.depthTest = false;
  nebulaViolet.renderOrder = -9;
  camera.add(nebulaViolet);

  const starCount = reducedMotion ? 320 : 640;
  const starPositions = new Float32Array(starCount * 3);
  const starColors = new Float32Array(starCount * 3);
  const starColor = new THREE.Color();
  for (let i = 0; i < starCount; i++){
    const radius = 34 + srRnd(i, 711) * 46;
    const angle = srRnd(i, 712) * Math.PI * 2;
    const vertical = Math.acos(2 * srRnd(i, 713) - 1);
    starPositions[i * 3] = Math.sin(vertical) * Math.cos(angle) * radius;
    starPositions[i * 3 + 1] = Math.cos(vertical) * radius;
    starPositions[i * 3 + 2] = Math.sin(vertical) * Math.sin(angle) * radius;
    starColor.set(i % 11 === 0 ? 0xffd39a : i % 5 === 0 ? 0x9db8ff : 0xe4ecff);
    starColors[i * 3] = starColor.r;
    starColors[i * 3 + 1] = starColor.g;
    starColors[i * 3 + 2] = starColor.b;
  }
  const backgroundGeometry = new THREE.BufferGeometry();
  backgroundGeometry.setAttribute('position', new THREE.BufferAttribute(starPositions, 3));
  backgroundGeometry.setAttribute('color', new THREE.BufferAttribute(starColors, 3));
  const backgroundStars = new THREE.Points(backgroundGeometry, new THREE.PointsMaterial({ size: .07, vertexColors: true, transparent: true, opacity: .68, depthWrite: false }));
  scene.add(backgroundStars);

  const planetGroup = new THREE.Group();
  root.add(planetGroup);
  const planetMaterial = new THREE.ShaderMaterial({
    uniforms: { planetTime: { value: 0 }, lightPosition: { value: new THREE.Vector3() } },
    vertexShader: 'varying vec3 vLocal; varying vec3 vWorldNormal; varying vec3 vWorldPosition; void main(){ vLocal=normalize(position); vWorldNormal=normalize(mat3(modelMatrix)*normal); vec4 world=modelMatrix*vec4(position,1.0); vWorldPosition=world.xyz; gl_Position=projectionMatrix*viewMatrix*world; }',
    fragmentShader: 'uniform float planetTime; uniform vec3 lightPosition; varying vec3 vLocal; varying vec3 vWorldNormal; varying vec3 vWorldPosition; float hash31(vec3 p){ p=fract(p*0.1031); p+=dot(p,p.yzx+33.33); return fract((p.x+p.y)*p.z); } float noise3(vec3 p){ vec3 i=floor(p); vec3 f=fract(p); f=f*f*(3.0-2.0*f); return mix(mix(mix(hash31(i),hash31(i+vec3(1,0,0)),f.x),mix(hash31(i+vec3(0,1,0)),hash31(i+vec3(1,1,0)),f.x),f.y),mix(mix(hash31(i+vec3(0,0,1)),hash31(i+vec3(1,0,1)),f.x),mix(hash31(i+vec3(0,1,1)),hash31(i+vec3(1,1,1)),f.x),f.y),f.z); } float fbm(vec3 p){ float v=0.0; float a=0.5; for(int i=0;i<4;i++){ v+=a*noise3(p); p=p*2.03+vec3(4.1,2.7,5.3); a*=0.5; } return v; } void main(){ vec3 n=normalize(vLocal); float broad=fbm(n*3.2+vec3(2.4,7.1,1.8)); float detail=fbm(n*10.0+vec3(8.2,1.3,4.6)); float land=smoothstep(0.49,0.57,broad+(detail-0.5)*0.12); float ice=smoothstep(0.78,0.94,abs(n.y)+(detail-0.5)*0.08); vec3 ocean=mix(vec3(0.012,0.07,0.19),vec3(0.02,0.27,0.48),clamp(broad*1.2,0.0,1.0)); vec3 ground=mix(vec3(0.1,0.28,0.13),vec3(0.56,0.48,0.25),clamp(detail*1.25,0.0,1.0)); vec3 base=mix(ocean,ground,land); base=mix(base,vec3(0.86,0.93,0.98),ice); float clouds=smoothstep(0.57,0.73,fbm(n*7.5+vec3(planetTime*0.012,0.0,0.0))); base=mix(base,vec3(0.92,0.96,1.0),clouds*0.72); vec3 normal=normalize(vWorldNormal); vec3 lightDir=normalize(lightPosition-vWorldPosition); vec3 viewDir=normalize(cameraPosition-vWorldPosition); float facing=max(dot(normal,lightDir),0.0); float twilight=smoothstep(-0.12,0.22,dot(normal,lightDir)); vec3 color=base*(0.12+facing*0.95); vec3 halfDir=normalize(lightDir+viewDir); float spec=pow(max(dot(normal,halfDir),0.0),42.0)*(1.0-land)*(1.0-clouds)*facing; color+=vec3(0.65,0.85,1.0)*spec*0.5; float cities=smoothstep(0.74,0.9,detail)*land*(1.0-clouds)*(1.0-twilight); color+=vec3(1.0,0.52,0.16)*cities*0.35; float rim=pow(1.0-max(dot(normal,viewDir),0.0),3.0); color+=vec3(0.12,0.45,1.0)*rim*(0.15+facing*0.5); gl_FragColor=vec4(color,1.0); }'
  });
  const planetSurface = new THREE.Mesh(new THREE.SphereGeometry(1, 64, 40), planetMaterial);
  planetGroup.add(planetSurface);
  const atmosphere = new THREE.Mesh(new THREE.SphereGeometry(1.045, 48, 32), srSubjectGlowMaterial(THREE, 0x4aa8ff, .72));
  atmosphere.userData.ignorePick = true;
  planetGroup.add(atmosphere);
  const planetGlow = srSubjectGlowSprite(THREE, 0x2563eb, 4.4, .18);
  planetGlow.userData.ignorePick = true;
  planetGroup.add(planetGlow);

  const gridGroup = new THREE.Group();
  root.add(gridGroup);
  [1.55, 2.45, 3.6].forEach((radius, index) => {
    const points = [];
    for (let i = 0; i < 144; i++){
      const angle = i / 144 * Math.PI * 2;
      points.push(Math.cos(angle) * radius, -.035, Math.sin(angle) * radius);
    }
    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute('position', new THREE.Float32BufferAttribute(points, 3));
    const ring = new THREE.LineLoop(geometry, new THREE.LineBasicMaterial({ color: index === 0 ? 0x67e8f9 : 0x64748b, transparent: true, opacity: index === 0 ? .12 : .045, depthWrite: false }));
    ring.userData.ignorePick = true;
    gridGroup.add(ring);
  });
  const radialPositions = [];
  for (let i = 0; i < 12; i++){
    const angle = i / 12 * Math.PI * 2;
    radialPositions.push(Math.cos(angle) * 1.2, -.036, Math.sin(angle) * 1.2, Math.cos(angle) * 4.1, -.036, Math.sin(angle) * 4.1);
  }
  const radialGeometry = new THREE.BufferGeometry();
  radialGeometry.setAttribute('position', new THREE.Float32BufferAttribute(radialPositions, 3));
  const radialLines = new THREE.LineSegments(radialGeometry, new THREE.LineBasicMaterial({ color: 0x64748b, transparent: true, opacity: .04, depthWrite: false }));
  radialLines.userData.ignorePick = true;
  gridGroup.add(radialLines);

  const sunGroup = new THREE.Group();
  sunGroup.position.set(-5.4, 3.9, -4.5);
  root.add(sunGroup);
  const sunMaterial = new THREE.MeshBasicMaterial({ color: 0xffd27a });
  const sunSurface = new THREE.Mesh(new THREE.SphereGeometry(.34, 32, 20), sunMaterial);
  sunSurface.userData.ignorePick = true;
  sunGroup.add(sunSurface);
  const sunGlow = srSubjectGlowSprite(THREE, 0xff9a3d, 2.5, .34);
  sunGlow.userData.ignorePick = true;
  sunGroup.add(sunGlow);

  const flightGroup = new THREE.Group();
  flightGroup.rotation.z = -.48;
  root.add(flightGroup);

  function dynamicLine(color, count, opacity = .8, loop = false){
    const positions = new Float32Array(count * 3);
    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    geometry.boundingSphere = new THREE.Sphere(new THREE.Vector3(), 14);
    const material = new THREE.LineBasicMaterial({ color, transparent: true, opacity, depthWrite: false, blending: THREE.AdditiveBlending });
    const line = loop ? new THREE.LineLoop(geometry, material) : new THREE.Line(geometry, material);
    line.frustumCulled = false;
    line.userData.ignorePick = true;
    flightGroup.add(line);
    return { positions, geometry, line };
  }

  const orbitPath = dynamicLine(0x67e8f9, reducedMotion ? 128 : 192, .66, true);
  const escapeTwoPath = dynamicLine(0xfbbf24, reducedMotion ? 128 : 192, .74);
  const escapeThreePath = dynamicLine(0xc084fc, reducedMotion ? 128 : 192, .76);

  function makeTrail(color){
    const count = reducedMotion ? 28 : 44;
    const positions = new Float32Array(count * 3);
    const colors = new Float32Array(count * 3);
    const bright = new THREE.Color(color);
    const dim = new THREE.Color(0x0b1730);
    for (let i = 0; i < count; i++){
      const tint = dim.clone().lerp(bright, Math.pow(i / (count - 1), 1.7));
      colors[i * 3] = tint.r;
      colors[i * 3 + 1] = tint.g;
      colors[i * 3 + 2] = tint.b;
    }
    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    geometry.setAttribute('color', new THREE.BufferAttribute(colors, 3));
    geometry.boundingSphere = new THREE.Sphere(new THREE.Vector3(), 14);
    const line = new THREE.Line(geometry, new THREE.LineBasicMaterial({ vertexColors: true, transparent: true, opacity: .92, blending: THREE.AdditiveBlending, depthWrite: false }));
    line.frustumCulled = false;
    line.userData.ignorePick = true;
    flightGroup.add(line);
    return { positions, geometry, line, count };
  }
  const trailTwo = makeTrail(0xfbbf24);
  const trailThree = makeTrail(0xc084fc);

  function makeRocket(color){
    const group = new THREE.Group();
    const metal = new THREE.MeshStandardMaterial({ color: 0xdbeafe, metalness: .72, roughness: .26 });
    const accent = new THREE.MeshStandardMaterial({ color, emissive: color, emissiveIntensity: .28, metalness: .35, roughness: .32 });
    const dark = new THREE.MeshStandardMaterial({ color: 0x172033, metalness: .6, roughness: .38 });
    const body = new THREE.Mesh(new THREE.CylinderGeometry(.065, .078, .34, 18), metal);
    const nose = new THREE.Mesh(new THREE.ConeGeometry(.068, .15, 18), accent);
    nose.position.y = .245;
    const band = new THREE.Mesh(new THREE.CylinderGeometry(.079, .079, .055, 18), accent);
    band.position.y = -.08;
    const windowMesh = new THREE.Mesh(new THREE.SphereGeometry(.037, 16, 10), new THREE.MeshStandardMaterial({ color: 0x38bdf8, emissive: 0x0ea5e9, emissiveIntensity: .65, metalness: .25, roughness: .12 }));
    windowMesh.position.set(0, .07, .071);
    group.add(body, nose, band, windowMesh);
    [-1, 1].forEach(sign => {
      const fin = new THREE.Mesh(new THREE.BoxGeometry(.055, .13, .025), accent);
      fin.position.set(sign * .09, -.13, 0);
      fin.rotation.z = sign * -.28;
      group.add(fin);
    });
    const engine = new THREE.Mesh(new THREE.CylinderGeometry(.045, .06, .07, 14), dark);
    engine.position.y = -.2;
    group.add(engine);
    const flame = srSubjectGlowSprite(THREE, color, .48, .8);
    flame.position.y = -.31;
    flame.userData.ignorePick = true;
    group.add(flame);
    group.scale.setScalar(1.35);
    group.userData.flame = flame;
    return group;
  }

  const probeTwo = makeRocket(0xfbbf24);
  probeTwo.userData.partKey = 'orbit';
  const probeThree = makeRocket(0xc084fc);
  probeThree.userData.partKey = 'escape';
  flightGroup.add(probeTwo, probeThree);

  const satellite = new THREE.Group();
  satellite.userData.partKey = 'surface';
  const satelliteBody = new THREE.Mesh(new THREE.BoxGeometry(.18, .22, .18), new THREE.MeshStandardMaterial({ color: 0xe2e8f0, metalness: .68, roughness: .28 }));
  const panelMaterial = new THREE.MeshStandardMaterial({ color: 0x0c4a6e, emissive: 0x0e7490, emissiveIntensity: .45, metalness: .35, roughness: .3 });
  [-1, 1].forEach(sign => {
    const panel = new THREE.Mesh(new THREE.BoxGeometry(.34, .16, .025), panelMaterial);
    panel.position.x = sign * .27;
    satellite.add(panel);
    const arm = new THREE.Mesh(new THREE.BoxGeometry(.14, .025, .025), new THREE.MeshStandardMaterial({ color: 0x94a3b8, metalness: .8, roughness: .25 }));
    arm.position.x = sign * .12;
    satellite.add(arm);
  });
  const dish = new THREE.Mesh(new THREE.ConeGeometry(.09, .06, 20, 1, true), new THREE.MeshStandardMaterial({ color: 0xf8fafc, metalness: .45, roughness: .35, side: THREE.DoubleSide }));
  dish.position.y = .15;
  satellite.add(satelliteBody, dish);
  satellite.scale.setScalar(1.15);
  flightGroup.add(satellite);

  const launchPad = new THREE.Group();
  launchPad.userData.partKey = 'surface';
  launchPad.rotation.z = -Math.PI / 2;
  const padBase = new THREE.Mesh(new THREE.CylinderGeometry(.19, .23, .07, 24), new THREE.MeshStandardMaterial({ color: 0x334155, metalness: .65, roughness: .42 }));
  const padDeck = new THREE.Mesh(new THREE.CylinderGeometry(.15, .15, .035, 24), new THREE.MeshStandardMaterial({ color: 0x67e8f9, emissive: 0x0e7490, emissiveIntensity: .45, metalness: .45, roughness: .32 }));
  padDeck.position.y = .05;
  const tower = new THREE.Mesh(new THREE.BoxGeometry(.035, .42, .035), new THREE.MeshStandardMaterial({ color: 0xcbd5e1, metalness: .78, roughness: .3 }));
  tower.position.set(.15, .23, 0);
  const beacon = new THREE.Mesh(new THREE.SphereGeometry(.035, 12, 8), new THREE.MeshBasicMaterial({ color: 0xf87171 }));
  beacon.position.set(.15, .45, 0);
  launchPad.add(padBase, padDeck, tower, beacon);
  flightGroup.add(launchPad);

  const speedArrows = [0x67e8f9, 0xfbbf24, 0xc084fc].map((color, index) => {
    const arrow = new THREE.ArrowHelper(new THREE.Vector3(0, 1, 0), new THREE.Vector3(), 1, color, .13, .065);
    arrow.userData.ignorePick = true;
    arrow.position.z = (index - 1) * .045;
    flightGroup.add(arrow);
    return arrow;
  });

  function makePanel(){
    const canvas = document.createElement('canvas');
    canvas.width = 1024;
    canvas.height = 640;
    const texture = new THREE.CanvasTexture(canvas);
    texture.minFilter = THREE.LinearFilter;
    texture.encoding = THREE.sRGBEncoding;
    const sprite = new THREE.Sprite(new THREE.SpriteMaterial({ map: texture, transparent: true, opacity: .96, depthWrite: false, depthTest: false }));
    sprite.scale.set(3.45, 2.156, 1);
    sprite.renderOrder = 10;
    sprite.userData.ignorePick = true;
    sprite.userData.setContent = (lang, speeds, stage) => {
      const context = canvas.getContext('2d');
      const gradient = context.createLinearGradient(0, 0, 1024, 640);
      gradient.addColorStop(0, 'rgba(5,13,28,.96)');
      gradient.addColorStop(1, 'rgba(18,17,45,.94)');
      context.clearRect(0, 0, 1024, 640);
      context.fillStyle = gradient;
      context.beginPath();
      context.roundRect(10, 10, 1004, 620, 34);
      context.fill();
      context.strokeStyle = 'rgba(125,211,252,.34)';
      context.lineWidth = 3;
      context.stroke();
      context.textAlign = 'left';
      context.textBaseline = 'middle';
      context.fillStyle = '#e0f2fe';
      context.font = '700 42px "Noto Sans SC","Noto Sans JP","Noto Sans KR","Yu Gothic",Arial,sans-serif';
      context.fillText(panelTitle[lang], 62, 72);
      const colors = ['#67e8f9', '#fbbf24', '#c084fc'];
      const maxSpeed = Math.max(...speeds);
      for (let i = 0; i < 3; i++){
        const y = 166 + i * 136;
        if (i === stage){
          context.fillStyle = 'rgba(148,163,184,.09)';
          context.beginPath();
          context.roundRect(38, y - 42, 948, 112, 22);
          context.fill();
          context.strokeStyle = colors[i];
          context.globalAlpha = .48;
          context.lineWidth = 2;
          context.stroke();
          context.globalAlpha = 1;
        }
        context.fillStyle = colors[i];
        context.font = '600 34px "Noto Sans SC","Noto Sans JP","Noto Sans KR","Yu Gothic",Arial,sans-serif';
        context.fillText(rowLabels[i][lang], 64, y);
        context.textAlign = 'right';
        context.fillStyle = '#f8fafc';
        context.font = '700 40px "Noto Sans SC","Noto Sans JP","Noto Sans KR","Yu Gothic",Arial,sans-serif';
        context.fillText(`${speeds[i].toFixed(2)} km/s`, 960, y);
        context.textAlign = 'left';
        context.fillStyle = 'rgba(148,163,184,.18)';
        context.beginPath();
        context.roundRect(64, y + 42, 896, 18, 9);
        context.fill();
        context.fillStyle = colors[i];
        context.beginPath();
        context.roundRect(64, y + 42, Math.max(10, 896 * speeds[i] / maxSpeed), 18, 9);
        context.fill();
      }
      context.fillStyle = '#94a3b8';
      context.font = '500 30px "Noto Sans SC","Noto Sans JP","Noto Sans KR","Yu Gothic",Arial,sans-serif';
      context.fillText(stageLabels[stage][lang], 64, 588);
      texture.needsUpdate = true;
    };
    return sprite;
  }

  function makePlaque(text, width, accent){
    const canvas = document.createElement('canvas');
    canvas.width = 1024;
    canvas.height = 192;
    const texture = new THREE.CanvasTexture(canvas);
    texture.minFilter = THREE.LinearFilter;
    texture.encoding = THREE.sRGBEncoding;
    const sprite = new THREE.Sprite(new THREE.SpriteMaterial({ map: texture, transparent: true, opacity: .92, depthWrite: false, depthTest: false }));
    sprite.scale.set(width, width * .1875, 1);
    sprite.renderOrder = 9;
    sprite.userData.ignorePick = true;
    sprite.userData.setText = value => {
      const context = canvas.getContext('2d');
      const gradient = context.createLinearGradient(0, 0, 1024, 0);
      gradient.addColorStop(0, 'rgba(6,12,25,.95)');
      gradient.addColorStop(1, 'rgba(20,20,48,.9)');
      context.fillStyle = gradient;
      context.beginPath();
      context.roundRect(8, 8, 1008, 176, 28);
      context.fill();
      context.strokeStyle = accent;
      context.globalAlpha = .42;
      context.lineWidth = 3;
      context.stroke();
      context.globalAlpha = 1;
      context.fillStyle = accent;
      context.font = '600 44px "Noto Sans SC","Noto Sans JP","Noto Sans KR","Yu Gothic",Arial,sans-serif';
      context.textAlign = 'center';
      context.textBaseline = 'middle';
      context.fillText(value, 512, 98);
      texture.needsUpdate = true;
    };
    sprite.userData.setText(text);
    return sprite;
  }

  const panelGroup = new THREE.Group();
  camera.add(panelGroup);
  const speedPanel = makePanel();
  speedPanel.position.set(0, .18, .02);
  const formulaPlaque = makePlaque('v₁ = √(GM/R)   ·   v₂ = √2 · v₁', 3.1, '#67e8f9');
  formulaPlaque.position.set(0, -1.28, .02);
  const valuePlaque = makePlaque('M 1.00 M⊕   ·   R 1.00 R⊕', 2.95, '#c4b5fd');
  valuePlaque.position.set(0, -1.69, .02);
  panelGroup.add(speedPanel, formulaPlaque, valuePlaque);

  function conicPoint(target, eccentricity, nu, radius){
    const parameter = radius * (1 + eccentricity);
    const denominator = 1 + eccentricity * Math.cos(nu);
    const distance = parameter / Math.max(.02, denominator);
    return target.set(Math.cos(nu) * distance, Math.sin(nu) * distance, 0);
  }

  function conicTangent(target, eccentricity, nu, radius){
    const parameter = radius * (1 + eccentricity);
    const denominator = 1 + eccentricity * Math.cos(nu);
    const distance = parameter / Math.max(.02, denominator);
    const derivative = parameter * eccentricity * Math.sin(nu) / Math.max(.02, denominator * denominator);
    return target.set(derivative * Math.cos(nu) - distance * Math.sin(nu), derivative * Math.sin(nu) + distance * Math.cos(nu), 0).normalize();
  }

  function maxNuForRadius(eccentricity, radius, maxRadius = 6.8){
    const cosine = (radius * (1 + eccentricity) / maxRadius - 1) / eccentricity;
    return clamp(Math.acos(clamp(cosine, -.995, .995)) - .06, .35, Math.PI - .1);
  }

  function updateConic(path, eccentricity, radius, maxNu){
    const count = path.positions.length / 3;
    for (let i = 0; i < count; i++){
      conicPoint(scratch, eccentricity, i / (count - 1) * maxNu, radius);
      path.positions[i * 3] = scratch.x;
      path.positions[i * 3 + 1] = scratch.y;
      path.positions[i * 3 + 2] = 0;
    }
    path.geometry.attributes.position.needsUpdate = true;
  }

  function poseProbe(probe, eccentricity, nu, radius){
    conicPoint(probe.position, eccentricity, nu, radius);
    conicTangent(tangent, eccentricity, nu, radius);
    probe.quaternion.setFromUnitVectors(up, tangent);
  }

  function updateTrail(trail, eccentricity, nu, radius){
    const start = Math.max(0, nu - .95);
    for (let i = 0; i < trail.count; i++){
      conicPoint(scratch, eccentricity, start + (nu - start) * i / (trail.count - 1), radius);
      trail.positions[i * 3] = scratch.x;
      trail.positions[i * 3 + 1] = scratch.y;
      trail.positions[i * 3 + 2] = -.01;
    }
    trail.geometry.attributes.position.needsUpdate = true;
  }

  const labels = () => [
    { key: 'surface', point: launchPad.localToWorld(new THREE.Vector3(0, .52, 0)), label: ['Tốc độ vũ trụ I', 'First cosmic velocity', '第一宇宙速度', '第一宇宙速度', '제1 우주 속도', 'Première vitesse cosmique'] },
    { key: 'orbit', point: probeTwo.localToWorld(new THREE.Vector3(0, .22, 0)), label: ['Tốc độ vũ trụ II', 'Second cosmic velocity', '第二宇宙速度', '第二宇宙速度', '제2 우주 속도', 'Deuxième vitesse cosmique'] },
    { key: 'escape', point: probeThree.localToWorld(new THREE.Vector3(0, .22, 0)), label: ['Tốc độ vũ trụ III', 'Third cosmic velocity', '第三宇宙速度', '第三宇宙速度', '제3 우주 속도', 'Troisième vitesse cosmique'] }
  ];

  function update(time, state, delta, controls){
    const t = time * .001;
    const values = state.displayParams || state.params || [];
    const mass = clamp(srNum(values[0], 1), .1, 10);
    const radius = clamp(srNum(values[1], 1), .5, 2);
    const ratio = Math.sqrt(mass / radius);
    const speeds = [7.91 * ratio, 11.19 * ratio, Math.sqrt(Math.pow(11.19 * ratio, 2) + 42.1 * 42.1)];
    visualRadius = 1.02 + (radius - .5) * .34;
    eccentricThree = 1 + Math.pow(42.1 / speeds[1], 2);
    maxNuTwo = maxNuForRadius(1, visualRadius);
    maxNuThree = maxNuForRadius(eccentricThree, visualRadius);
    const nextPathKey = `${visualRadius.toFixed(3)}|${eccentricThree.toFixed(3)}`;
    if (nextPathKey !== pathKey){
      pathKey = nextPathKey;
      const orbitRadius = visualRadius * 1.13;
      const orbitCount = orbitPath.positions.length / 3;
      for (let i = 0; i < orbitCount; i++){
        const angle = i / orbitCount * Math.PI * 2;
        orbitPath.positions[i * 3] = Math.cos(angle) * orbitRadius;
        orbitPath.positions[i * 3 + 1] = Math.sin(angle) * orbitRadius;
        orbitPath.positions[i * 3 + 2] = 0;
      }
      orbitPath.geometry.attributes.position.needsUpdate = true;
      updateConic(escapeTwoPath, 1, visualRadius, maxNuTwo);
      updateConic(escapeThreePath, eccentricThree, visualRadius, maxNuThree);
      launchPad.position.set(visualRadius, 0, 0);
      speedArrows.forEach(arrow => arrow.position.x = visualRadius);
    }

    const progress = clamp(srNum(state.progress, 0), 0, 1);
    const selectedStage = state.selectedComponent === 'surface' ? 0 : state.selectedComponent === 'orbit' ? 1 : state.selectedComponent === 'escape' ? 2 : progress < .34 ? 0 : progress < .68 ? 1 : 2;
    const flightProgress = clamp(progress * 1.08, 0, 1);
    const eased = flightProgress * flightProgress * (3 - 2 * flightProgress);
    currentNuTwo = maxNuTwo * eased;
    currentNuThree = maxNuThree * eased;
    poseProbe(probeTwo, 1, currentNuTwo, visualRadius);
    poseProbe(probeThree, eccentricThree, currentNuThree, visualRadius);
    updateTrail(trailTwo, 1, currentNuTwo, visualRadius);
    updateTrail(trailThree, eccentricThree, currentNuThree, visualRadius);
    const running = Boolean(state.running);
    probeTwo.userData.flame.material.opacity = running && flightProgress < .985 ? .82 : .12;
    probeThree.userData.flame.material.opacity = running && flightProgress < .985 ? .68 : .1;
    probeTwo.scale.setScalar(1.35 * (selectedStage === 1 ? 1.12 : 1));
    probeThree.scale.setScalar(1.35 * (selectedStage === 2 ? 1.12 : 1));

    const orbitRadius = visualRadius * 1.13;
    const satelliteAngle = t * .48 + .35;
    satellite.position.set(Math.cos(satelliteAngle) * orbitRadius, Math.sin(satelliteAngle) * orbitRadius, .02);
    tangent.set(-Math.sin(satelliteAngle), Math.cos(satelliteAngle), 0);
    satellite.quaternion.setFromUnitVectors(up, tangent);
    orbitPath.line.material.opacity = selectedStage === 0 ? .88 : .38;
    escapeTwoPath.line.material.opacity = selectedStage === 1 ? .94 : .42;
    escapeThreePath.line.material.opacity = selectedStage === 2 ? .98 : .46;
    speedArrows.forEach((arrow, index) => {
      const length = clamp(.62 + speeds[index] / 25 * 1.45, .62, 2.45);
      arrow.setLength(length, .13, .065);
      arrow.line.material.opacity = index === selectedStage ? .9 : .36;
      arrow.line.material.transparent = true;
      arrow.cone.material.opacity = index === selectedStage ? .95 : .42;
      arrow.cone.material.transparent = true;
    });

    planetGroup.scale.setScalar(visualRadius);
    planetGroup.rotation.y = t * .045;
    planetMaterial.uniforms.planetTime.value = t;
    atmosphere.material.uniforms.glowOpacity.value = .58 + Math.log10(mass + 1) * .08;
    sunGlow.scale.setScalar(2.5 + Math.sin(t * .8) * .06);
    backgroundStars.rotation.y = t * .0012;

    const language = state.language || 'vi';
    const lang = languageIndex[language] ?? 0;
    const nextHudKey = `${language}|${mass.toFixed(2)}|${radius.toFixed(2)}|${speeds.map(value => value.toFixed(2)).join('|')}|${selectedStage}`;
    if (nextHudKey !== hudKey){
      hudKey = nextHudKey;
      speedPanel.userData.setContent(lang, speeds, selectedStage);
      valuePlaque.userData.setText(`M ${mass.toFixed(2)} M⊕   ·   R ${radius.toFixed(2)} R⊕`);
    }

    const aspect = camera.aspect || 1;
    const responsiveFit = aspect < .82 ? 1.72 : aspect < 1.35 ? 1.42 : aspect < 1.6 ? 1.16 : 1;
    const panelScale = aspect < .82 ? .4 : aspect < 1.25 ? .48 : aspect < 1.6 ? .64 : .8;
    const panelX = Math.max(1.55, aspect * 2.8 - 1.72);
    const focusTarget = state.componentFocus ? 1 : 0;
    focusBlend += (focusTarget - focusBlend) * (1 - Math.exp(-Math.max(0, delta) / 140));
    root.position.x = (aspect < .82 ? -.12 : -.78) * (1 - focusBlend * .35);
    root.position.y = aspect < .82 ? .28 : 0;
    panelGroup.scale.setScalar(panelScale * (1 - focusBlend * .18));
    panelGroup.position.set(panelX * (1 - focusBlend * .62), .05 + focusBlend * .04, -8.4);
    srSubjectCamera(THREE, camera, controls, 15.2 * controls.zoom * responsiveFit * (state.componentFocus ? .92 : 1));
    camera.updateMatrixWorld(true);
    root.updateMatrixWorld(true);
    flightGroup.updateMatrixWorld(true);
    planetGroup.getWorldPosition(lightWorld);
    planetMaterial.uniforms.lightPosition.value.copy(lightWorld).add(new THREE.Vector3(-5, 7, 8));
    highlighter.update();
  }

  return {
    scene, camera, renderer, update, labels,
    pick: (clientX, clientY) => srPickSubjectObject(THREE, camera, renderer, root, clientX, clientY),
    setHighlight: key => highlighter.set(key),
    dispose: () => srDisposeSubjectScene(scene)
  };
}

function srBuildTidesScene(THREE, lesson, sim){
  const scene = new THREE.Scene();
  scene.background = new THREE.Color(0x020711);
  const camera = new THREE.PerspectiveCamera(43, 1, .1, 180);
  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: false, powerPreference: 'high-performance' });
  renderer.setPixelRatio(Math.min(2, window.devicePixelRatio || 1));
  renderer.outputEncoding = THREE.sRGBEncoding;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.18;
  const root = new THREE.Group();
  scene.add(root, camera);
  const highlighter = srSubjectHighlighter(THREE, scene, root);
  const reducedMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches || false;
  const languageIndex = { vi: 0, en: 1, zh: 2, ja: 3, ko: 4, fr: 5 };
  const panelTitle = ['Chu kỳ thủy triều', 'Tidal cycle', '潮汐周期', '潮汐周期', '조석 주기', 'Cycle des marées'];
  const rowLabels = [
    ['Biên độ thủy triều', 'Tidal range', '潮差', '潮差', '조차', 'Amplitude des marées'],
    ['Lực so với Mặt Trăng', 'Force relative to Moon', '相对于月球的潮汐力', '月に対する潮汐力', '달 대비 조석력', 'Force relative à la Lune'],
    ['Mực nước trong chu kỳ', 'Water level in cycle', '周期内水位', '周期内の水位', '주기 내 수위', 'Niveau dans le cycle']
  ];
  const stageLabels = [
    ['Hai cao triều đối xứng', 'Two symmetric high tides', '两个对称的高潮区', '対称な二つの満潮', '대칭적인 두 만조', 'Deux marées hautes symétriques'],
    ['Mặt Trăng tạo chênh lệch lực', 'The Moon creates a force difference', '月球造成引力差异', '月が引力の差をつくる', '달이 중력 차이를 만듦', 'La Lune crée un écart de force'],
    ['Trái Đất quay qua các vùng triều', 'Earth rotates through tidal regions', '地球自转经过潮汐区域', '地球が潮汐領域を回転する', '지구가 조석 영역을 지나 회전', 'La Terre tourne dans les zones de marée']
  ];
  const highLabel = ['Cao triều', 'High tide', '高潮', '満潮', '만조', 'Marée haute'];
  const lowLabel = ['Thủy triều', 'Low tide', '低潮', '干潮', '간조', 'Marée basse'];
  const noteLabel = ['Mô hình lý tưởng · không theo tỷ lệ', 'Idealized model · not to scale', '理想化模型 · 不按比例', '理想化モデル · 縮尺なし', '이상화 모델 · 축척 아님', 'Modèle idéalisé · hors échelle'];
  const earthRadius = 1.22;
  let focusBlend = 0;
  let hudKey = '';
  let valueKey = '';
  let orbitKey = '';
  let visualDistance = 5.55;
  let moonRadius = .35;
  let tidalStrength = 1;
  let tidalRange = .55;
  let waterLevel = 0;
  let bulge = .14;
  let orbitAngle = .65;
  const xAxis = new THREE.Vector3(1, 0, 0);
  const moonDirection = new THREE.Vector3();
  const scratch = new THREE.Vector3();
  const lightWorld = new THREE.Vector3();

  scene.add(new THREE.HemisphereLight(0xc7ddff, 0x07101f, .7));
  const keyLight = new THREE.DirectionalLight(0xe4efff, 1.22);
  keyLight.position.set(-5, 7, 8);
  scene.add(keyLight);
  const rimLight = new THREE.DirectionalLight(0x2563eb, .52);
  rimLight.position.set(6, 1, -5);
  scene.add(rimLight);

  const nebulaBlue = srSubjectGlowSprite(THREE, 0x123b63, 48, .15);
  nebulaBlue.position.set(-18, 10, -58);
  nebulaBlue.material.depthTest = false;
  nebulaBlue.renderOrder = -10;
  camera.add(nebulaBlue);
  const nebulaViolet = srSubjectGlowSprite(THREE, 0x31245f, 42, .11);
  nebulaViolet.position.set(18, -10, -60);
  nebulaViolet.material.depthTest = false;
  nebulaViolet.renderOrder = -9;
  camera.add(nebulaViolet);

  const starCount = reducedMotion ? 300 : 620;
  const starPositions = new Float32Array(starCount * 3);
  const starColors = new Float32Array(starCount * 3);
  const starColor = new THREE.Color();
  for (let i = 0; i < starCount; i++){
    const radius = 36 + srRnd(i, 811) * 48;
    const angle = srRnd(i, 812) * Math.PI * 2;
    const vertical = Math.acos(2 * srRnd(i, 813) - 1);
    starPositions[i * 3] = Math.sin(vertical) * Math.cos(angle) * radius;
    starPositions[i * 3 + 1] = Math.cos(vertical) * radius;
    starPositions[i * 3 + 2] = Math.sin(vertical) * Math.sin(angle) * radius;
    starColor.set(i % 11 === 0 ? 0xffd39a : i % 5 === 0 ? 0x9db8ff : 0xe4ecff);
    starColors[i * 3] = starColor.r;
    starColors[i * 3 + 1] = starColor.g;
    starColors[i * 3 + 2] = starColor.b;
  }
  const backgroundGeometry = new THREE.BufferGeometry();
  backgroundGeometry.setAttribute('position', new THREE.BufferAttribute(starPositions, 3));
  backgroundGeometry.setAttribute('color', new THREE.BufferAttribute(starColors, 3));
  const backgroundStars = new THREE.Points(backgroundGeometry, new THREE.PointsMaterial({ size: .07, vertexColors: true, transparent: true, opacity: .64, depthWrite: false }));
  scene.add(backgroundStars);

  const earthGroup = new THREE.Group();
  earthGroup.userData.partKey = 'earth';
  root.add(earthGroup);
  const earthMaterial = new THREE.ShaderMaterial({
    uniforms: { planetTime: { value: 0 }, lightPosition: { value: new THREE.Vector3() } },
    vertexShader: 'varying vec3 vLocal; varying vec3 vWorldNormal; varying vec3 vWorldPosition; void main(){ vLocal=normalize(position); vWorldNormal=normalize(mat3(modelMatrix)*normal); vec4 world=modelMatrix*vec4(position,1.0); vWorldPosition=world.xyz; gl_Position=projectionMatrix*viewMatrix*world; }',
    fragmentShader: 'uniform float planetTime; uniform vec3 lightPosition; varying vec3 vLocal; varying vec3 vWorldNormal; varying vec3 vWorldPosition; float hash31(vec3 p){ p=fract(p*0.1031); p+=dot(p,p.yzx+33.33); return fract((p.x+p.y)*p.z); } float noise3(vec3 p){ vec3 i=floor(p); vec3 f=fract(p); f=f*f*(3.0-2.0*f); return mix(mix(mix(hash31(i),hash31(i+vec3(1,0,0)),f.x),mix(hash31(i+vec3(0,1,0)),hash31(i+vec3(1,1,0)),f.x),f.y),mix(mix(hash31(i+vec3(0,0,1)),hash31(i+vec3(1,0,1)),f.x),mix(hash31(i+vec3(0,1,1)),hash31(i+vec3(1,1,1)),f.x),f.y),f.z); } float fbm(vec3 p){ float v=0.0; float a=0.5; for(int i=0;i<4;i++){ v+=a*noise3(p); p=p*2.03+vec3(4.1,2.7,5.3); a*=0.5; } return v; } void main(){ vec3 n=normalize(vLocal); float broad=fbm(n*3.2+vec3(2.4,7.1,1.8)); float detail=fbm(n*10.0+vec3(8.2,1.3,4.6)); float land=smoothstep(0.49,0.57,broad+(detail-0.5)*0.12); float ice=smoothstep(0.8,0.95,abs(n.y)+(detail-0.5)*0.08); vec3 ocean=mix(vec3(0.008,0.08,0.22),vec3(0.015,0.34,0.56),clamp(broad*1.25,0.0,1.0)); vec3 ground=mix(vec3(0.09,0.27,0.12),vec3(0.55,0.47,0.24),clamp(detail*1.25,0.0,1.0)); vec3 base=mix(ocean,ground,land); base=mix(base,vec3(0.87,0.94,0.98),ice); float clouds=smoothstep(0.59,0.74,fbm(n*7.5+vec3(planetTime*0.014,0.0,0.0))); base=mix(base,vec3(0.93,0.97,1.0),clouds*0.74); vec3 normal=normalize(vWorldNormal); vec3 lightDir=normalize(lightPosition-vWorldPosition); vec3 viewDir=normalize(cameraPosition-vWorldPosition); float facing=max(dot(normal,lightDir),0.0); float twilight=smoothstep(-0.13,0.2,dot(normal,lightDir)); vec3 color=base*(0.14+facing*0.92); vec3 halfDir=normalize(lightDir+viewDir); float spec=pow(max(dot(normal,halfDir),0.0),46.0)*(1.0-land)*(1.0-clouds)*facing; color+=vec3(0.62,0.86,1.0)*spec*0.55; float rim=pow(1.0-max(dot(normal,viewDir),0.0),3.0); color+=vec3(0.1,0.42,1.0)*rim*(0.18+facing*0.48); color*=0.94+0.06*twilight; gl_FragColor=vec4(color,1.0); }'
  });
  const earthSurface = new THREE.Mesh(new THREE.SphereGeometry(earthRadius, 64, 40), earthMaterial);
  earthGroup.add(earthSurface);
  const atmosphere = new THREE.Mesh(new THREE.SphereGeometry(earthRadius * 1.045, 48, 32), srSubjectGlowMaterial(THREE, 0x4aa8ff, .76));
  atmosphere.userData.ignorePick = true;
  earthGroup.add(atmosphere);
  const earthGlow = srSubjectGlowSprite(THREE, 0x2563eb, 4.9, .17);
  earthGlow.userData.ignorePick = true;
  earthGroup.add(earthGlow);
  const station = new THREE.Mesh(new THREE.SphereGeometry(.045, 14, 10), new THREE.MeshBasicMaterial({ color: 0xfef3c7 }));
  station.position.set(earthRadius * 1.018, 0, 0);
  earthGroup.add(station);
  const stationGlow = srSubjectGlowSprite(THREE, 0xfbbf24, .28, .68);
  stationGlow.position.copy(station.position);
  stationGlow.userData.ignorePick = true;
  earthGroup.add(stationGlow);

  function makeMoonTexture(){
    const canvas = document.createElement('canvas');
    canvas.width = 512;
    canvas.height = 256;
    const context = canvas.getContext('2d');
    const image = context.createImageData(canvas.width, canvas.height);
    for (let i = 0; i < image.data.length; i += 4){
      const value = 142 + Math.floor(srRnd(i, 821) * 54);
      image.data[i] = value;
      image.data[i + 1] = value + Math.floor(srRnd(i, 822) * 5);
      image.data[i + 2] = value + Math.floor(srRnd(i, 823) * 9);
      image.data[i + 3] = 255;
    }
    context.putImageData(image, 0, 0);
    for (let i = 0; i < 145; i++){
      const x = srRnd(i, 824) * 512;
      const y = srRnd(i, 825) * 256;
      const radius = 2 + Math.pow(srRnd(i, 826), 2) * 18;
      const gradient = context.createRadialGradient(x - radius * .2, y - radius * .2, 0, x, y, radius);
      gradient.addColorStop(0, 'rgba(72,78,90,.48)');
      gradient.addColorStop(.68, 'rgba(105,111,124,.32)');
      gradient.addColorStop(.86, 'rgba(218,224,232,.34)');
      gradient.addColorStop(1, 'rgba(160,168,180,0)');
      context.fillStyle = gradient;
      context.beginPath();
      context.arc(x, y, radius, 0, Math.PI * 2);
      context.fill();
    }
    const texture = new THREE.CanvasTexture(canvas);
    texture.encoding = THREE.sRGBEncoding;
    texture.wrapS = THREE.RepeatWrapping;
    return texture;
  }

  const moonTexture = makeMoonTexture();
  const moonGroup = new THREE.Group();
  moonGroup.userData.partKey = 'moon';
  root.add(moonGroup);
  const moonMaterial = new THREE.MeshStandardMaterial({ map: moonTexture, bumpMap: moonTexture, bumpScale: .028, color: 0xe5e7eb, roughness: .94, metalness: .02 });
  const moonSurface = new THREE.Mesh(new THREE.SphereGeometry(.35, 48, 30), moonMaterial);
  moonGroup.add(moonSurface);
  const moonGlow = srSubjectGlowSprite(THREE, 0x93c5fd, 1.55, .16);
  moonGlow.userData.ignorePick = true;
  moonGroup.add(moonGlow);

  const tidalGroup = new THREE.Group();
  root.add(tidalGroup);
  const tidalMaterial = new THREE.ShaderMaterial({
    uniforms: { tideTime: { value: 0 }, tideBulge: { value: bulge } },
    vertexShader: 'uniform float tideBulge; varying vec3 vLocal; varying vec3 vWorldNormal; varying vec3 vWorldPosition; varying vec3 vView; void main(){ vec3 p=position; vec3 n=normalize(p); float axial=abs(n.x); p*=1.0+tideBulge*1.9*axial*axial*axial-tideBulge*0.35*(1.0-axial*axial); vLocal=n; vWorldNormal=normalize(mat3(modelMatrix)*normal); vec4 world=modelMatrix*vec4(p,1.0); vWorldPosition=world.xyz; vView=-(viewMatrix*world).xyz; gl_Position=projectionMatrix*viewMatrix*world; }',
    fragmentShader: 'uniform float tideTime; varying vec3 vLocal; varying vec3 vWorldNormal; varying vec3 vWorldPosition; varying vec3 vView; void main(){ vec3 n=normalize(vLocal); vec3 normal=normalize(vWorldNormal); vec3 viewDir=normalize(cameraPosition-vWorldPosition); float fresnel=pow(1.0-abs(dot(normal,viewDir)),2.2); float wave=0.5+0.5*sin(vLocal.y*34.0+vLocal.x*11.0+tideTime*1.3); float bands=pow(abs(sin(vLocal.y*27.0+sin(vLocal.x*7.0)*0.35)),20.0); float meridians=pow(abs(sin(atan(vLocal.z,vLocal.x)*12.0)),26.0); float light=0.45+0.55*max(dot(normal,normalize(vec3(-0.4,0.8,0.6))),0.0); vec3 color=mix(vec3(0.04,0.42,0.72),vec3(0.25,0.9,1.0),fresnel+wave*0.18); float alpha=(0.035+fresnel*0.29+bands*0.035+meridians*0.018)*(0.78+wave*0.22)*light; gl_FragColor=vec4(color,alpha); }',
    transparent: true,
    side: THREE.DoubleSide,
    blending: THREE.AdditiveBlending,
    depthWrite: false
  });
  const tidalWater = new THREE.Mesh(new THREE.SphereGeometry(earthRadius * 1.008, 56, 36), tidalMaterial);
  tidalWater.raycast = () => {};
  tidalGroup.add(tidalWater);

  const bulgeAnchors = new THREE.Group();
  bulgeAnchors.userData.partKey = 'bulges';
  tidalGroup.add(bulgeAnchors);
  function makeTideCap(sign, color){
    const group = new THREE.Group();
    const core = new THREE.Mesh(new THREE.SphereGeometry(.06, 16, 12), new THREE.MeshBasicMaterial({ color }));
    const ring = new THREE.Mesh(new THREE.TorusGeometry(.115, .012, 8, 32), new THREE.MeshBasicMaterial({ color, transparent: true, opacity: .78 }));
    ring.rotation.y = Math.PI / 2;
    const glow = srSubjectGlowSprite(THREE, color, .62, .5);
    glow.userData.ignorePick = true;
    group.add(core, ring, glow);
    group.position.x = sign * earthRadius * 1.2;
    bulgeAnchors.add(group);
    return group;
  }
  const nearCap = makeTideCap(1, 0xfbbf24);
  const farCap = makeTideCap(-1, 0x67e8f9);
  [-1, 1].forEach(sign => {
    const lowMarker = new THREE.Mesh(new THREE.TorusGeometry(.075, .011, 8, 28), new THREE.MeshBasicMaterial({ color: 0x38bdf8, transparent: true, opacity: .55 }));
    lowMarker.rotation.x = Math.PI / 2;
    lowMarker.position.z = sign * earthRadius;
    tidalGroup.add(lowMarker);
  });

  const nearArrow = new THREE.ArrowHelper(xAxis, new THREE.Vector3(earthRadius * 1.2, 0, 0), .8, 0xfbbf24, .16, .075);
  const farArrow = new THREE.ArrowHelper(new THREE.Vector3(-1, 0, 0), new THREE.Vector3(-earthRadius * 1.2, 0, 0), .8, 0x67e8f9, .16, .075);
  [nearArrow, farArrow].forEach(arrow => {
    arrow.line.material.transparent = true;
    arrow.cone.material.transparent = true;
    tidalGroup.add(arrow);
  });

  const orbitCount = reducedMotion ? 128 : 192;
  const orbitPositions = new Float32Array((orbitCount + 1) * 3);
  const orbitGeometry = new THREE.BufferGeometry();
  orbitGeometry.setAttribute('position', new THREE.BufferAttribute(orbitPositions, 3));
  orbitGeometry.boundingSphere = new THREE.Sphere(new THREE.Vector3(), 10);
  const orbitLine = new THREE.Line(orbitGeometry, new THREE.LineDashedMaterial({ color: 0x7dd3fc, transparent: true, opacity: .28, dashSize: .12, gapSize: .1, depthWrite: false }));
  orbitLine.userData.ignorePick = true;
  root.add(orbitLine);

  const trailCount = reducedMotion ? 24 : 42;
  const trailPositions = new Float32Array(trailCount * 3);
  const trailColors = new Float32Array(trailCount * 3);
  const trailBright = new THREE.Color(0xc4b5fd);
  const trailDim = new THREE.Color(0x0b1730);
  for (let i = 0; i < trailCount; i++){
    const tint = trailDim.clone().lerp(trailBright, Math.pow(i / (trailCount - 1), 1.6));
    trailColors[i * 3] = tint.r;
    trailColors[i * 3 + 1] = tint.g;
    trailColors[i * 3 + 2] = tint.b;
  }
  const trailGeometry = new THREE.BufferGeometry();
  trailGeometry.setAttribute('position', new THREE.BufferAttribute(trailPositions, 3));
  trailGeometry.setAttribute('color', new THREE.BufferAttribute(trailColors, 3));
  trailGeometry.boundingSphere = new THREE.Sphere(new THREE.Vector3(), 10);
  const orbitTrail = new THREE.Line(trailGeometry, new THREE.LineBasicMaterial({ vertexColors: true, transparent: true, opacity: .88, blending: THREE.AdditiveBlending, depthWrite: false }));
  orbitTrail.frustumCulled = false;
  orbitTrail.userData.ignorePick = true;
  root.add(orbitTrail);

  const fieldCount = reducedMotion ? 38 : 72;
  const fieldPositions = new Float32Array(fieldCount * 3);
  const fieldGeometry = new THREE.BufferGeometry();
  fieldGeometry.setAttribute('position', new THREE.BufferAttribute(fieldPositions, 3));
  fieldGeometry.boundingSphere = new THREE.Sphere(new THREE.Vector3(), 10);
  const fieldMaterial = new THREE.PointsMaterial({ color: 0x67e8f9, size: .055, map: moonGlow.material.map, transparent: true, opacity: .58, blending: THREE.AdditiveBlending, depthWrite: false });
  const fieldParticles = new THREE.Points(fieldGeometry, fieldMaterial);
  fieldParticles.frustumCulled = false;
  tidalGroup.add(fieldParticles);

  function makePanel(){
    const canvas = document.createElement('canvas');
    canvas.width = 1024;
    canvas.height = 640;
    const texture = new THREE.CanvasTexture(canvas);
    texture.minFilter = THREE.LinearFilter;
    texture.encoding = THREE.sRGBEncoding;
    const sprite = new THREE.Sprite(new THREE.SpriteMaterial({ map: texture, transparent: true, opacity: .97, depthWrite: false, depthTest: false }));
    sprite.scale.set(3.55, 2.219, 1);
    sprite.renderOrder = 10;
    sprite.userData.ignorePick = true;
    sprite.userData.setContent = (lang, range, force, level, progress, selected) => {
      const context = canvas.getContext('2d');
      const gradient = context.createLinearGradient(0, 0, 1024, 640);
      gradient.addColorStop(0, 'rgba(4,15,30,.97)');
      gradient.addColorStop(1, 'rgba(12,25,48,.95)');
      context.clearRect(0, 0, 1024, 640);
      context.fillStyle = gradient;
      context.beginPath();
      context.roundRect(10, 10, 1004, 620, 34);
      context.fill();
      context.strokeStyle = 'rgba(125,211,252,.35)';
      context.lineWidth = 3;
      context.stroke();
      context.textAlign = 'left';
      context.textBaseline = 'middle';
      context.fillStyle = '#e0f2fe';
      context.font = '700 42px "Noto Sans SC","Noto Sans JP","Noto Sans KR","Yu Gothic",Arial,sans-serif';
      context.fillText(panelTitle[lang], 62, 70);
      const values = [`${range.toFixed(2)} m`, `${force.toFixed(2)} ×`, `${level >= 0 ? '+' : ''}${level.toFixed(2)} m`];
      const colors = ['#fbbf24', '#c4b5fd', '#67e8f9'];
      for (let i = 0; i < 3; i++){
        const y = 148 + i * 72;
        if (i === selected){
          context.fillStyle = 'rgba(148,163,184,.09)';
          context.beginPath();
          context.roundRect(38, y - 31, 948, 62, 18);
          context.fill();
          context.strokeStyle = colors[i];
          context.globalAlpha = .45;
          context.lineWidth = 2;
          context.stroke();
          context.globalAlpha = 1;
        }
        context.fillStyle = colors[i];
        context.font = '600 30px "Noto Sans SC","Noto Sans JP","Noto Sans KR","Yu Gothic",Arial,sans-serif';
        context.fillText(rowLabels[i][lang], 62, y);
        context.textAlign = 'right';
        context.fillStyle = '#f8fafc';
        context.font = '700 34px "Noto Sans SC","Noto Sans JP","Noto Sans KR","Yu Gothic",Arial,sans-serif';
        context.fillText(values[i], 962, y);
        context.textAlign = 'left';
      }
      context.fillStyle = 'rgba(2,8,20,.58)';
      context.beginPath();
      context.roundRect(48, 360, 928, 206, 24);
      context.fill();
      context.strokeStyle = 'rgba(148,163,184,.16)';
      context.lineWidth = 2;
      context.stroke();
      context.setLineDash([8, 10]);
      context.strokeStyle = 'rgba(251,191,36,.23)';
      context.beginPath(); context.moveTo(72, 408); context.lineTo(952, 408); context.stroke();
      context.strokeStyle = 'rgba(56,189,248,.25)';
      context.beginPath(); context.moveTo(72, 512); context.lineTo(952, 512); context.stroke();
      context.setLineDash([]);
      context.strokeStyle = 'rgba(103,232,249,.85)';
      context.lineWidth = 4;
      context.beginPath();
      for (let i = 0; i <= 160; i++){
        const phase = i / 160;
        const x = 72 + phase * 880;
        const y = 460 - Math.sin(phase * Math.PI * 2) * 52;
        if (i === 0) context.moveTo(x, y); else context.lineTo(x, y);
      }
      context.stroke();
      const markerX = 72 + clamp(progress, 0, 1) * 880;
      const markerY = 460 - Math.sin(clamp(progress, 0, 1) * Math.PI * 2) * 52;
      context.fillStyle = level >= 0 ? '#fbbf24' : '#67e8f9';
      context.beginPath(); context.arc(markerX, markerY, 10, 0, Math.PI * 2); context.fill();
      context.strokeStyle = 'rgba(255,255,255,.8)';
      context.lineWidth = 3;
      context.stroke();
      context.font = '600 25px "Noto Sans SC","Noto Sans JP","Noto Sans KR","Yu Gothic",Arial,sans-serif';
      context.fillStyle = '#fbbf24';
      context.fillText(highLabel[lang], 72, 386);
      context.fillStyle = '#67e8f9';
      context.fillText(lowLabel[lang], 72, 548);
      context.fillStyle = '#94a3b8';
      context.font = '500 25px "Noto Sans SC","Noto Sans JP","Noto Sans KR","Yu Gothic",Arial,sans-serif';
      context.fillText(noteLabel[lang], 62, 604);
      texture.needsUpdate = true;
    };
    return sprite;
  }

  function makePlaque(text, width, accent){
    const canvas = document.createElement('canvas');
    canvas.width = 1024;
    canvas.height = 192;
    const texture = new THREE.CanvasTexture(canvas);
    texture.minFilter = THREE.LinearFilter;
    texture.encoding = THREE.sRGBEncoding;
    const sprite = new THREE.Sprite(new THREE.SpriteMaterial({ map: texture, transparent: true, opacity: .94, depthWrite: false, depthTest: false }));
    sprite.scale.set(width, width * .1875, 1);
    sprite.renderOrder = 9;
    sprite.userData.ignorePick = true;
    sprite.userData.setText = value => {
      const context = canvas.getContext('2d');
      const gradient = context.createLinearGradient(0, 0, 1024, 0);
      gradient.addColorStop(0, 'rgba(5,14,28,.96)');
      gradient.addColorStop(1, 'rgba(16,24,48,.93)');
      context.fillStyle = gradient;
      context.beginPath();
      context.roundRect(8, 8, 1008, 176, 28);
      context.fill();
      context.strokeStyle = accent;
      context.globalAlpha = .42;
      context.lineWidth = 3;
      context.stroke();
      context.globalAlpha = 1;
      context.fillStyle = accent;
      context.font = '600 42px "Noto Sans SC","Noto Sans JP","Noto Sans KR","Yu Gothic",Arial,sans-serif';
      context.textAlign = 'center';
      context.textBaseline = 'middle';
      context.fillText(value, 512, 98);
      texture.needsUpdate = true;
    };
    sprite.userData.setText(text);
    return sprite;
  }

  const panelGroup = new THREE.Group();
  camera.add(panelGroup);
  const tidePanel = makePanel();
  tidePanel.position.set(0, .22, .02);
  const formulaPlaque = makePlaque('Fₜ ∝ M/d³   ·   Δh ∝ M/d³', 3.25, '#67e8f9');
  formulaPlaque.position.set(0, -1.12, .02);
  const valuePlaque = makePlaque('M 0.0123 M⊕   ·   d 60.3 R⊕', 3.25, '#c4b5fd');
  valuePlaque.position.set(0, -1.53, .02);
  panelGroup.add(tidePanel, formulaPlaque, valuePlaque);

  const labels = () => [
    { key: 'moon', point: moonGroup.localToWorld(new THREE.Vector3(0, moonRadius + .18, 0)), label: ['Mặt Trăng', 'Moon', '月球', '月', '달', 'Lune'] },
    { key: 'earth', point: earthGroup.localToWorld(new THREE.Vector3(-.28, earthRadius + .2, 0)), label: ['Trái Đất và đại dương', 'Earth and ocean', '地球与海洋', '地球と海洋', '지구와 해양', 'Terre et océan'] },
    { key: 'bulges', point: nearCap.localToWorld(new THREE.Vector3(0, .18, 0)), label: ['Hai cao triều', 'Tidal bulges', '两个涨潮区', '二つの満潮隆起', '두 만조 영역', 'Renflements de marée'] }
  ];

  function update(time, state, delta, controls){
    const t = srNum(state.visualTime, time * .001);
    const values = state.displayParams || state.params || [];
    const mass = clamp(srNum(values[0], .0123), .005, .05);
    const distance = clamp(srNum(values[1], 60.3), 20, 80);
    const progress = clamp(srNum(state.progress, 0), 0, 1);
    tidalStrength = (mass / .0123) * Math.pow(60.3 / distance, 3);
    tidalRange = .55 * tidalStrength;
    waterLevel = tidalRange * Math.sin(progress * Math.PI * 2);
    visualDistance = 4.1 + (distance - 20) / 60 * 2.3;
    moonRadius = .3 + (mass - .005) / .045 * .12;
    bulge = .09 + .24 * Math.log1p(tidalStrength) / Math.log(113);
    orbitAngle = .65 + progress * Math.PI * 1.25 + t * .075;
    moonDirection.set(Math.cos(orbitAngle), 0, Math.sin(orbitAngle)).normalize();

    earthGroup.rotation.y = -t * .16;
    earthMaterial.uniforms.planetTime.value = t;
    atmosphere.material.uniforms.glowOpacity.value = .72 + Math.sin(t * .6) * .04;
    moonGroup.position.copy(moonDirection).multiplyScalar(visualDistance);
    moonGroup.scale.setScalar(moonRadius / .35);
    moonGroup.rotation.y = orbitAngle + Math.PI;
    moonGlow.material.opacity = .12 + clamp(mass / .05, 0, 1) * .1;
    tidalGroup.quaternion.setFromUnitVectors(xAxis, moonDirection);
    tidalMaterial.uniforms.tideTime.value = t;
    tidalMaterial.uniforms.tideBulge.value = bulge;

    const capRadius = earthRadius * (1 + bulge * 1.55);
    nearCap.position.x = capRadius;
    farCap.position.x = -capRadius;
    const forceLength = clamp(.42 + Math.log1p(tidalStrength) * .32, .45, 1.7);
    nearArrow.position.x = capRadius + .12;
    farArrow.position.x = -capRadius - .12;
    nearArrow.setLength(forceLength, .16, .075);
    farArrow.setLength(forceLength, .16, .075);
    nearArrow.line.material.opacity = .82;
    nearArrow.cone.material.opacity = .9;
    farArrow.line.material.opacity = .82;
    farArrow.cone.material.opacity = .9;

    const nextOrbitKey = visualDistance.toFixed(3);
    if (nextOrbitKey !== orbitKey){
      orbitKey = nextOrbitKey;
      for (let i = 0; i <= orbitCount; i++){
        const angle = i / orbitCount * Math.PI * 2;
        orbitPositions[i * 3] = Math.cos(angle) * visualDistance;
        orbitPositions[i * 3 + 1] = 0;
        orbitPositions[i * 3 + 2] = Math.sin(angle) * visualDistance;
      }
      orbitGeometry.attributes.position.needsUpdate = true;
      orbitLine.computeLineDistances();
    }
    for (let i = 0; i < trailCount; i++){
      const angle = orbitAngle - i * .032;
      trailPositions[i * 3] = Math.cos(angle) * visualDistance;
      trailPositions[i * 3 + 1] = 0;
      trailPositions[i * 3 + 2] = Math.sin(angle) * visualDistance;
    }
    trailGeometry.attributes.position.needsUpdate = true;
    const fieldStart = capRadius + .18;
    const fieldEnd = Math.max(fieldStart + .2, visualDistance - moonRadius - .18);
    for (let i = 0; i < fieldCount; i++){
      const phase = srFract(i / fieldCount + t * (.11 + tidalStrength * .0015));
      const radius = fieldStart + phase * (fieldEnd - fieldStart);
      const spread = (1 - phase) * .14;
      fieldPositions[i * 3] = radius;
      fieldPositions[i * 3 + 1] = (srRnd(i, 831) - .5) * spread;
      fieldPositions[i * 3 + 2] = (srRnd(i, 832) - .5) * spread;
    }
    fieldGeometry.attributes.position.needsUpdate = true;
    fieldMaterial.opacity = .34 + clamp(Math.log1p(tidalStrength) / Math.log(113), 0, 1) * .42;
    fieldMaterial.size = .045 + clamp(tidalStrength / 25, 0, 1) * .035;

    const selected = state.selectedComponent === 'bulges' ? 0 : state.selectedComponent === 'moon' ? 1 : state.selectedComponent === 'earth' ? 2 : -1;
    const language = state.language || 'vi';
    const lang = languageIndex[language] ?? 0;
    const nextHudKey = `${language}|${mass.toFixed(4)}|${distance.toFixed(1)}|${tidalRange.toFixed(2)}|${tidalStrength.toFixed(2)}|${waterLevel.toFixed(2)}|${Math.round(progress * 160)}|${selected}`;
    if (nextHudKey !== hudKey){
      hudKey = nextHudKey;
      tidePanel.userData.setContent(lang, tidalRange, tidalStrength, waterLevel, progress, selected);
    }
    const nextValueKey = `${language}|${mass.toFixed(4)}|${distance.toFixed(1)}`;
    if (nextValueKey !== valueKey){
      valueKey = nextValueKey;
      valuePlaque.userData.setText(`M ${mass.toFixed(4)} M⊕   ·   d ${distance.toFixed(1)} R⊕`);
    }

    const aspect = camera.aspect || 1;
    const responsiveFit = aspect < .82 ? 2.5 : aspect < 1.2 ? 1.85 : aspect < 1.6 ? 1.22 : 1;
    const panelScale = aspect < .82 ? .36 : aspect < 1.2 ? .44 : aspect < 1.6 ? .57 : .68;
    const panelX = aspect < .82 ? 0 : Math.max(1.8, aspect * 2.65 - 1.75);
    const focusTarget = state.componentFocus ? 1 : 0;
    focusBlend += (focusTarget - focusBlend) * (1 - Math.exp(-Math.max(0, delta) / 140));
    root.position.x = (aspect < .82 ? 0 : -.92) * (1 - focusBlend * .3);
    root.position.y = aspect < .82 ? -.72 : .02;
    panelGroup.scale.setScalar(panelScale * (1 - focusBlend * .16));
    panelGroup.position.set(panelX * (1 - focusBlend * .56), (aspect < .82 ? 1.02 : .1) + focusBlend * .04, -8.4);
    srSubjectCamera(THREE, camera, controls, 14.7 * controls.zoom * responsiveFit * (state.componentFocus ? .91 : 1));
    camera.updateMatrixWorld(true);
    root.updateMatrixWorld(true);
    earthGroup.getWorldPosition(lightWorld);
    earthMaterial.uniforms.lightPosition.value.copy(lightWorld).add(new THREE.Vector3(-5, 7, 8));
    backgroundStars.rotation.y = t * .001;
    highlighter.update();
  }

  return {
    scene, camera, renderer, update, labels,
    pick: (clientX, clientY) => srPickSubjectObject(THREE, camera, renderer, root, clientX, clientY),
    setHighlight: key => highlighter.set(key),
    dispose: () => srDisposeSubjectScene(scene)
  };
}

function srBuildStellarSpectrumScene(THREE, lesson, sim){
  const scene = new THREE.Scene();
  scene.background = new THREE.Color(0x02040c);
  const camera = new THREE.PerspectiveCamera(42, 1, .1, 160);
  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: false, powerPreference: 'high-performance' });
  renderer.setPixelRatio(Math.min(2, window.devicePixelRatio || 1));
  renderer.outputEncoding = THREE.sRGBEncoding;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.16;
  const root = new THREE.Group();
  scene.add(root, camera);
  const highlighter = srSubjectHighlighter(THREE, scene, root);
  const reducedMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches || false;
  const languageIndex = { vi: 0, en: 1, zh: 2, ja: 3, ko: 4, fr: 5 };
  const panelTitle = ['Quang phổ và lớp O–M', 'Spectrum and O–M classes', '光谱与 O–M 分类', 'スペクトルと O–M 分類', '스펙트럼과 O–M 분류', 'Spectre et classes O–M'];
  const rowLabels = [
    ['Nhiệt độ bề mặt', 'Surface temperature', '表面温度', '表面温度', '표면 온도', 'Température de surface'],
    ['Độ sáng tuyệt đối', 'Absolute magnitude', '绝对星等', '絶対等級', '절대 등급', 'Magnitude absolue'],
    ['Bán kính sao', 'Stellar radius', '恒星半径', '恒星半径', '항성 반지름', 'Rayon stellaire'],
    ['Lớp quang phổ', 'Spectral class', '光谱型', 'スペクトル型', '분광형', 'Classe spectrale']
  ];
  const classLetters = ['O', 'B', 'A', 'F', 'G', 'K', 'M'];
  const classRanges = ['≥ 30 000', '10 000–30 000', '7 500–10 000', '6 000–7 500', '5 200–6 000', '3 700–5 200', '< 3 700'];
  const wavelengthLabel = ['Bước sóng', 'Wavelength', '波长', '波長', '파장', 'Longueur d’onde'];
  const noteLabel = ['Mẫu vạch minh họa · không phải quang phổ đo', 'Schematic line pattern · not a measured spectrum', '谱线为示意 · 非实测光谱', '吸収線は概念図 · 実測スペクトルではありません', '흡수선은 개략도 · 실제 측정 스펙트럼 아님', 'Raies schématiques · spectre non mesuré'];
  const colorStops = [
    [2500, 0xff7849], [3700, 0xffad70], [5200, 0xffd9a3], [6000, 0xfff4df],
    [7500, 0xeaf2ff], [10000, 0xb9d0ff], [30000, 0x8fb5ff], [40000, 0x77a7ff]
  ].map(stop => ({ temperature: stop[0], color: new THREE.Color(stop[1]) }));
  const white = new THREE.Color(0xffffff);
  const starTint = new THREE.Color(0xfff4df);
  const yAxis = new THREE.Vector3(0, 1, 0);
  const scratchColor = new THREE.Color();
  let focusBlend = 0;
  let hudKey = '';
  let textureKey = -1;
  let colorKey = -1;
  let temperature = 5772;
  let luminosity = 0;
  let absoluteMagnitude = 4.83;
  let stellarRadius = 1;
  let classIndex = 4;
  let brightness = .56;

  function classForTemperature(value){
    if (value >= 30000) return 0;
    if (value >= 10000) return 1;
    if (value >= 7500) return 2;
    if (value >= 6000) return 3;
    if (value >= 5200) return 4;
    if (value >= 3700) return 5;
    return 6;
  }

  function temperatureColor(value){
    if (value <= colorStops[0].temperature) return starTint.copy(colorStops[0].color);
    for (let i = 1; i < colorStops.length; i++){
      if (value <= colorStops[i].temperature){
        const a = colorStops[i - 1];
        const b = colorStops[i];
        return starTint.copy(a.color).lerp(b.color, (value - a.temperature) / (b.temperature - a.temperature));
      }
    }
    return starTint.copy(colorStops[colorStops.length - 1].color);
  }

  scene.add(new THREE.HemisphereLight(0x9ec5ff, 0x101326, .68));
  const keyLight = new THREE.DirectionalLight(0xd8e8ff, .8);
  keyLight.position.set(2, 5, 7);
  scene.add(keyLight);
  const rimLight = new THREE.DirectionalLight(0x8b5cf6, .42);
  rimLight.position.set(-5, 1, -4);
  scene.add(rimLight);

  const nebulaWarm = srSubjectGlowSprite(THREE, 0x51236f, 38, .1);
  nebulaWarm.position.set(-18, 11, -54);
  nebulaWarm.material.depthTest = false;
  nebulaWarm.renderOrder = -10;
  camera.add(nebulaWarm);
  const nebulaCool = srSubjectGlowSprite(THREE, 0x173f75, 42, .12);
  nebulaCool.position.set(18, -10, -56);
  nebulaCool.material.depthTest = false;
  nebulaCool.renderOrder = -9;
  camera.add(nebulaCool);

  const starCount = reducedMotion ? 210 : 390;
  const starPositions = new Float32Array(starCount * 3);
  const starColors = new Float32Array(starCount * 3);
  for (let i = 0; i < starCount; i++){
    const radius = 30 + srRnd(i, 1501) * 46;
    const angle = srRnd(i, 1502) * Math.PI * 2;
    const vertical = Math.acos(2 * srRnd(i, 1503) - 1);
    starPositions[i * 3] = Math.sin(vertical) * Math.cos(angle) * radius;
    starPositions[i * 3 + 1] = Math.cos(vertical) * radius;
    starPositions[i * 3 + 2] = Math.sin(vertical) * Math.sin(angle) * radius;
    scratchColor.set(i % 11 === 0 ? 0xffd2a1 : i % 5 === 0 ? 0x9db8ff : 0xe4ecff);
    starColors[i * 3] = scratchColor.r;
    starColors[i * 3 + 1] = scratchColor.g;
    starColors[i * 3 + 2] = scratchColor.b;
  }
  const starGeometry = new THREE.BufferGeometry();
  starGeometry.setAttribute('position', new THREE.BufferAttribute(starPositions, 3));
  starGeometry.setAttribute('color', new THREE.BufferAttribute(starColors, 3));
  const stars = new THREE.Points(starGeometry, new THREE.PointsMaterial({ size: .065, vertexColors: true, transparent: true, opacity: .68, depthWrite: false }));
  scene.add(stars);

  const starGroup = new THREE.Group();
  starGroup.position.set(-3.65, .38, 0);
  starGroup.userData.partKey = 'star';
  root.add(starGroup);
  const starMaterial = new THREE.ShaderMaterial({
    uniforms: { spectrumTime: { value: 0 }, spectrumColor: { value: starTint.clone() }, spectrumActivity: { value: .6 } },
    vertexShader: 'varying vec3 vLocal; varying vec3 vNormal; varying vec3 vView; void main(){ vLocal=position; vNormal=normalize(normalMatrix*normal); vec4 mv=modelViewMatrix*vec4(position,1.0); vView=-mv.xyz; gl_Position=projectionMatrix*mv; }',
    fragmentShader: 'uniform float spectrumTime; uniform vec3 spectrumColor; uniform float spectrumActivity; varying vec3 vLocal; varying vec3 vNormal; varying vec3 vView; float hash31(vec3 p){ p=fract(p*0.1031); p+=dot(p,p.yzx+33.33); return fract((p.x+p.y)*p.z); } float noise3(vec3 p){ vec3 i=floor(p); vec3 f=fract(p); f=f*f*(3.0-2.0*f); return mix(mix(mix(hash31(i),hash31(i+vec3(1,0,0)),f.x),mix(hash31(i+vec3(0,1,0)),hash31(i+vec3(1,1,0)),f.x),f.y),mix(mix(hash31(i+vec3(0,0,1)),hash31(i+vec3(1,0,1)),f.x),mix(hash31(i+vec3(0,1,1)),hash31(i+vec3(1,1,1)),f.x),f.y),f.z); }'
  });
  starMaterial.fragmentShader = 'uniform float spectrumTime; uniform vec3 spectrumColor; uniform float spectrumActivity; varying vec3 vLocal; varying vec3 vNormal; varying vec3 vView; float hash31(vec3 p){ p=fract(p*0.1031); p+=dot(p,p.yzx+33.33); return fract((p.x+p.y)*p.z); } float noise3(vec3 p){ vec3 i=floor(p); vec3 f=fract(p); f=f*f*(3.0-2.0*f); return mix(mix(mix(hash31(i),hash31(i+vec3(1,0,0)),f.x),mix(hash31(i+vec3(0,1,0)),hash31(i+vec3(1,1,0)),f.x),f.y),mix(mix(hash31(i+vec3(0,0,1)),hash31(i+vec3(1,0,1)),f.x),mix(hash31(i+vec3(0,1,1)),hash31(i+vec3(1,1,1)),f.x),f.y),f.z); } float fbm(vec3 p){ float v=0.0; float a=0.5; for(int i=0;i<4;i++){ v+=a*noise3(p); p=p*2.03+vec3(4.1,2.7,5.3); a*=0.5; } return v; } void main(){ float cells=fbm(vLocal*9.0+vec3(spectrumTime*0.015,0.0,0.0)); float fine=fbm(vLocal*25.0-vec3(0.0,spectrumTime*0.02,0.0)); float spots=smoothstep(0.77,0.9,fbm(vLocal*5.4+vec3(8.0,3.0,spectrumTime*0.004))); float rim=pow(1.0-abs(dot(normalize(vNormal),normalize(vView))),2.0); vec3 hot=mix(spectrumColor,vec3(1.0),0.3+fine*0.32); vec3 color=mix(spectrumColor*0.72,hot,clamp(cells*0.86+fine*0.28,0.0,1.0)); color*=0.82+fine*0.36; color*=1.0-spots*(0.16+spectrumActivity*0.14); color+=mix(spectrumColor,vec3(1.0),0.45)*rim*0.24; gl_FragColor=vec4(color,1.0); }';
  const starSurface = new THREE.Mesh(new THREE.SphereGeometry(1.06, 56, 38), starMaterial);
  starGroup.add(starSurface);
  const starGlow = srSubjectGlowSprite(THREE, 0xffd9a3, 5.4, .2);
  starGlow.userData.ignorePick = true;
  starGroup.add(starGlow);
  const starInnerGlow = srSubjectGlowSprite(THREE, 0xfff4df, 3.7, .24);
  starInnerGlow.userData.ignorePick = true;
  starGroup.add(starInnerGlow);
  const starLight = new THREE.PointLight(0xffd9a3, 1.45, 14, 2);
  starLight.position.set(-2.6, .4, 1.2);
  root.add(starLight);

  const coronaLoops = new THREE.Group();
  starGroup.add(coronaLoops);
  const coronaMaterials = [];
  const coronaCount = reducedMotion ? 7 : 13;
  for (let i = 0; i < coronaCount; i++){
    const angle = i / coronaCount * Math.PI * 2 + srRnd(i, 1511) * .25;
    const radial = new THREE.Vector3(Math.cos(angle), Math.sin(angle), (srRnd(i, 1512) - .5) * .75).normalize();
    const lift = .12 + srRnd(i, 1513) * .34;
    const curve = new THREE.CatmullRomCurve3([
      radial.clone().multiplyScalar(1.03),
      radial.clone().multiplyScalar(1.24).add(new THREE.Vector3(0, lift * .35, 0)),
      radial.clone().multiplyScalar(1.42).add(new THREE.Vector3(0, lift, 0)),
      radial.clone().multiplyScalar(1.2).add(new THREE.Vector3(0, lift * 1.35, 0)),
      radial.clone().multiplyScalar(1.04)
    ]);
    const material = new THREE.LineBasicMaterial({ color: 0xffffff, transparent: true, opacity: .28, blending: THREE.AdditiveBlending, depthWrite: false });
    coronaMaterials.push(material);
    const line = new THREE.Line(new THREE.BufferGeometry().setFromPoints(curve.getPoints(28)), material);
    line.userData.ignorePick = true;
    coronaLoops.add(line);
  }
  const prominenceMaterials = [];
  const prominenceGroup = new THREE.Group();
  starGroup.add(prominenceGroup);
  for (let i = 0; i < 3; i++){
    const material = new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: .16, blending: THREE.AdditiveBlending, depthWrite: false });
    prominenceMaterials.push(material);
    const loop = new THREE.Mesh(new THREE.TorusGeometry(1.23 + i * .08, .018 + i * .004, 7, 54, Math.PI * 1.18), material);
    loop.rotation.set(.35 + i * .72, i * 1.1, .3 + i * .9);
    loop.userData.ignorePick = true;
    prominenceGroup.add(loop);
  }

  function makeCylinderBetween(start, end, radius, material){
    const direction = end.clone().sub(start);
    const mesh = new THREE.Mesh(new THREE.CylinderGeometry(radius, radius, direction.length(), 14, 1, true), material);
    mesh.position.copy(start).add(end).multiplyScalar(.5);
    mesh.quaternion.setFromUnitVectors(yAxis, direction.normalize());
    mesh.userData.ignorePick = true;
    return mesh;
  }

  const beamStart = new THREE.Vector3(-2.62, .38, 0);
  const beamEnd = new THREE.Vector3(-.77, .34, .03);
  const beamCoreMaterial = new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: .88, blending: THREE.AdditiveBlending, depthWrite: false });
  const beamGlowMaterial = new THREE.MeshBasicMaterial({ color: 0xcfe8ff, transparent: true, opacity: .09, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide });
  root.add(makeCylinderBetween(beamStart, beamEnd, .025, beamCoreMaterial));
  root.add(makeCylinderBetween(beamStart, beamEnd, .13, beamGlowMaterial));

  const prismGroup = new THREE.Group();
  prismGroup.position.set(-.06, .24, 0);
  prismGroup.userData.partKey = 'prism';
  root.add(prismGroup);
  const prismShape = new THREE.Shape();
  prismShape.moveTo(-.82, -.56);
  prismShape.lineTo(.82, -.56);
  prismShape.lineTo(0, .74);
  prismShape.closePath();
  const prismGeometry = new THREE.ExtrudeGeometry(prismShape, { depth: .68, bevelEnabled: true, bevelThickness: .045, bevelSize: .045, bevelSegments: 2, steps: 1 });
  prismGeometry.center();
  const prismMaterial = new THREE.MeshPhysicalMaterial({ color: 0x9bdcff, roughness: .08, metalness: .02, transparent: true, opacity: .34, transmission: .32, thickness: .55, clearcoat: 1, clearcoatRoughness: .08, side: THREE.DoubleSide, depthWrite: false });
  const prismMesh = new THREE.Mesh(prismGeometry, prismMaterial);
  prismMesh.rotation.y = -.16;
  prismGroup.add(prismMesh);
  const prismEdges = new THREE.LineSegments(new THREE.EdgesGeometry(prismGeometry, 24), new THREE.LineBasicMaterial({ color: 0xbde9ff, transparent: true, opacity: .78, blending: THREE.AdditiveBlending, depthWrite: false }));
  prismMesh.add(prismEdges);
  const prismInner = new THREE.Mesh(prismGeometry.clone(), new THREE.MeshBasicMaterial({ color: 0x7dd3fc, wireframe: true, transparent: true, opacity: .08, depthWrite: false }));
  prismMesh.add(prismInner);
  const metalMaterial = new THREE.MeshStandardMaterial({ color: 0x172033, roughness: .3, metalness: .82 });
  const prismBase = new THREE.Mesh(new THREE.CylinderGeometry(.84, .96, .14, 40), metalMaterial);
  prismBase.position.y = -.91;
  prismGroup.add(prismBase);
  const prismStem = new THREE.Mesh(new THREE.CylinderGeometry(.075, .11, .42, 18), metalMaterial);
  prismStem.position.y = -.66;
  prismGroup.add(prismStem);
  const prismRing = new THREE.Mesh(new THREE.TorusGeometry(.69, .018, 8, 48), new THREE.MeshBasicMaterial({ color: 0x67e8f9, transparent: true, opacity: .55, blending: THREE.AdditiveBlending, depthWrite: false }));
  prismRing.rotation.x = Math.PI / 2;
  prismRing.position.y = -.82;
  prismGroup.add(prismRing);
  const prismLight = new THREE.PointLight(0x7dd3fc, .8, 5, 2);
  prismLight.position.set(.2, .4, 1.3);
  prismGroup.add(prismLight);

  function spectralColor(fraction, target){
    const stops = [
      [0, 0x6d28d9], [.16, 0x2563eb], [.32, 0x06b6d4], [.47, 0x22c55e],
      [.62, 0xfacc15], [.79, 0xf97316], [1, 0xdc2626]
    ];
    const value = clamp(fraction, 0, 1);
    for (let i = 1; i < stops.length; i++){
      if (value <= stops[i][0]){
        const a = stops[i - 1];
        const b = stops[i];
        return target.setHex(a[1]).lerp(scratchColor.setHex(b[1]), (value - a[0]) / (b[0] - a[0]));
      }
    }
    return target.setHex(stops[stops.length - 1][1]);
  }

  function makeSpectrumTexture(index){
    const canvas = document.createElement('canvas');
    canvas.width = 1024;
    canvas.height = 256;
    const context = canvas.getContext('2d');
    const gradient = context.createLinearGradient(0, 0, canvas.width, 0);
    gradient.addColorStop(0, '#5b21b6');
    gradient.addColorStop(.16, '#2563eb');
    gradient.addColorStop(.32, '#06b6d4');
    gradient.addColorStop(.47, '#22c55e');
    gradient.addColorStop(.62, '#facc15');
    gradient.addColorStop(.79, '#f97316');
    gradient.addColorStop(1, '#dc2626');
    context.fillStyle = gradient;
    context.fillRect(0, 0, canvas.width, canvas.height);
    const vertical = context.createLinearGradient(0, 0, 0, canvas.height);
    vertical.addColorStop(0, 'rgba(255,255,255,.2)');
    vertical.addColorStop(.45, 'rgba(255,255,255,0)');
    vertical.addColorStop(1, 'rgba(0,0,0,.25)');
    context.fillStyle = vertical;
    context.fillRect(0, 0, canvas.width, canvas.height);
    const lineSets = [
      [.09, .18, .29, .45, .58, .75], [.12, .18, .29, .46, .75], [.08, .15, .29, .52, .75],
      [.08, .15, .29, .42, .48, .75], [.035, .08, .15, .29, .42, .52, .60, .75],
      [.035, .08, .29, .42, .50, .58, .65, .74], [.05, .12, .29, .38, .46, .54, .61, .68, .75]
    ];
    lineSets[index].forEach((position, lineIndex) => {
      const x = position * canvas.width;
      const width = index === 6 ? 7 + lineIndex % 3 * 3 : index === 4 || index === 5 ? 4 + lineIndex % 2 * 2 : 3 + lineIndex % 2;
      const lineGradient = context.createLinearGradient(x - width, 0, x + width, 0);
      lineGradient.addColorStop(0, 'rgba(2,5,16,0)');
      lineGradient.addColorStop(.5, `rgba(2,5,16,${index === 2 ? .88 : .72})`);
      lineGradient.addColorStop(1, 'rgba(2,5,16,0)');
      context.fillStyle = lineGradient;
      context.fillRect(x - width, 0, width * 2, canvas.height);
    });
    const texture = new THREE.CanvasTexture(canvas);
    texture.encoding = THREE.sRGBEncoding;
    texture.minFilter = THREE.LinearFilter;
    texture.magFilter = THREE.LinearFilter;
    return texture;
  }

  const spectrumGroup = new THREE.Group();
  spectrumGroup.position.set(3.3, .34, -.28);
  spectrumGroup.rotation.y = -.12;
  spectrumGroup.userData.partKey = 'spectrum';
  root.add(spectrumGroup);
  const spectrumTexture = makeSpectrumTexture(classIndex);
  const spectrumMaterial = new THREE.ShaderMaterial({
    uniforms: { spectrumMap: { value: spectrumTexture }, spectrumScan: { value: .2 }, spectrumBrightness: { value: .56 } },
    vertexShader: 'varying vec2 vUv; void main(){ vUv=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0); }',
    fragmentShader: 'uniform sampler2D spectrumMap; uniform float spectrumScan; uniform float spectrumBrightness; varying vec2 vUv; void main(){ vec3 color=texture2D(spectrumMap,vUv).rgb; float scan=exp(-pow((vUv.x-spectrumScan)*32.0,2.0)); float edge=smoothstep(0.0,0.025,vUv.x)*smoothstep(0.0,0.025,1.0-vUv.x); color*=spectrumBrightness*(0.9+scan*0.2); color+=vec3(0.55,0.82,1.0)*scan*0.13; gl_FragColor=vec4(color,edge); }',
    transparent: true,
    side: THREE.DoubleSide,
    depthWrite: true
  });
  const spectrumScreen = new THREE.Mesh(new THREE.PlaneGeometry(4.18, 1.34), spectrumMaterial);
  spectrumGroup.add(spectrumScreen);
  const screenBacking = new THREE.Mesh(new THREE.PlaneGeometry(4.36, 1.52), new THREE.MeshStandardMaterial({ color: 0x080d1b, roughness: .48, metalness: .5, side: THREE.DoubleSide }));
  screenBacking.position.z = -.055;
  spectrumGroup.add(screenBacking);
  const frameMaterial = new THREE.MeshStandardMaterial({ color: 0x1c2942, roughness: .24, metalness: .8, emissive: 0x0e7490, emissiveIntensity: .22 });
  [
    [4.4, .055, 0, .73], [4.4, .055, 0, -.73], [.055, 1.5, -2.18, 0], [.055, 1.5, 2.18, 0]
  ].forEach(([width, height, x, y]) => {
    const rail = new THREE.Mesh(new THREE.BoxGeometry(width, height, .08), frameMaterial);
    rail.position.set(x, y, .015);
    spectrumGroup.add(rail);
  });
  const screenFootMaterial = new THREE.MeshStandardMaterial({ color: 0x172033, roughness: .32, metalness: .82 });
  [-1.45, 1.45].forEach(x => {
    const foot = new THREE.Mesh(new THREE.CylinderGeometry(.045, .06, .48, 14), screenFootMaterial);
    foot.position.set(x, -.98, 0);
    spectrumGroup.add(foot);
    const pad = new THREE.Mesh(new THREE.CylinderGeometry(.24, .28, .07, 24), screenFootMaterial);
    pad.position.set(x, -1.22, 0);
    spectrumGroup.add(pad);
  });

  const fanSegments = reducedMotion ? 14 : 28;
  const fanPositions = [];
  const fanColors = [];
  const fanIndices = [];
  for (let i = 0; i < fanSegments; i++){
    const a = i / fanSegments;
    const b = (i + 1) / fanSegments;
    const x0 = 1.2 + a * 4.18;
    const x1 = 1.2 + b * 4.18;
    const base = i * 6;
    fanPositions.push(.68, .37, .08, .68, .45, .08, x0, -.31, -.24, x1, -.31, -.24, x0, .99, -.24, x1, .99, -.24);
    fanIndices.push(base, base + 2, base + 3, base, base + 3, base + 1, base + 1, base + 3, base + 5, base + 1, base + 5, base + 4);
    const color = spectralColor((a + b) * .5, new THREE.Color());
    for (let j = 0; j < 6; j++) fanColors.push(color.r, color.g, color.b);
  }
  const fanGeometry = new THREE.BufferGeometry();
  fanGeometry.setAttribute('position', new THREE.Float32BufferAttribute(fanPositions, 3));
  fanGeometry.setAttribute('color', new THREE.Float32BufferAttribute(fanColors, 3));
  fanGeometry.setIndex(fanIndices);
  fanGeometry.computeVertexNormals();
  const fanMaterial = new THREE.MeshBasicMaterial({ vertexColors: true, transparent: true, opacity: .075, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide });
  const spectrumFan = new THREE.Mesh(fanGeometry, fanMaterial);
  spectrumFan.userData.ignorePick = true;
  root.add(spectrumFan);

  const photonCount = reducedMotion ? 20 : 42;
  const photonPositions = new Float32Array(photonCount * 3);
  const photonColors = new Float32Array(photonCount * 3);
  const photonData = [];
  for (let i = 0; i < photonCount; i++){
    photonData.push({ phase: srRnd(i, 1521), speed: .06 + srRnd(i, 1522) * .1, lane: (srRnd(i, 1523) - .5) * 1.25 });
    const color = spectralColor((i + .5) / photonCount, new THREE.Color());
    photonColors[i * 3] = color.r;
    photonColors[i * 3 + 1] = color.g;
    photonColors[i * 3 + 2] = color.b;
  }
  const photonGeometry = new THREE.BufferGeometry();
  photonGeometry.setAttribute('position', new THREE.BufferAttribute(photonPositions, 3));
  photonGeometry.setAttribute('color', new THREE.BufferAttribute(photonColors, 3));
  photonGeometry.boundingSphere = new THREE.Sphere(new THREE.Vector3(2.5, .3, 0), 6);
  const photons = new THREE.Points(photonGeometry, new THREE.PointsMaterial({ size: .075, vertexColors: true, map: starGlow.material.map, transparent: true, opacity: .8, blending: THREE.AdditiveBlending, depthWrite: false }));
  photons.userData.ignorePick = true;
  root.add(photons);

  function makePanel(){
    const canvas = document.createElement('canvas');
    canvas.width = 1024;
    canvas.height = 640;
    const texture = new THREE.CanvasTexture(canvas);
    texture.minFilter = THREE.LinearFilter;
    texture.encoding = THREE.sRGBEncoding;
    const sprite = new THREE.Sprite(new THREE.SpriteMaterial({ map: texture, transparent: true, opacity: .98, depthWrite: false, depthTest: false }));
    sprite.scale.set(3.8, 2.375, 1);
    sprite.renderOrder = 10;
    sprite.userData.ignorePick = true;
    sprite.userData.setContent = (lang, progress, selected) => {
      const context = canvas.getContext('2d');
      const accent = `#${starTint.getHexString()}`;
      const gradient = context.createLinearGradient(0, 0, 1024, 640);
      gradient.addColorStop(0, 'rgba(5,12,27,.98)');
      gradient.addColorStop(1, 'rgba(18,20,43,.97)');
      context.clearRect(0, 0, 1024, 640);
      context.fillStyle = gradient;
      context.beginPath();
      context.roundRect(10, 10, 1004, 620, 34);
      context.fill();
      context.strokeStyle = accent;
      context.globalAlpha = .42;
      context.lineWidth = 3;
      context.stroke();
      context.globalAlpha = 1;
      context.textAlign = 'left';
      context.textBaseline = 'middle';
      context.fillStyle = '#f8fafc';
      context.font = '700 46px "Noto Sans SC","Noto Sans JP","Noto Sans KR","Yu Gothic",Arial,sans-serif';
      context.fillText(panelTitle[lang], 58, 66);

      const cx = 190;
      const cy = 274;
      const corona = context.createRadialGradient(cx, cy, 72, cx, cy, 156);
      corona.addColorStop(0, accent);
      corona.addColorStop(.42, `${accent}55`);
      corona.addColorStop(1, `${accent}00`);
      context.fillStyle = corona;
      context.beginPath();
      context.arc(cx, cy, 156, 0, Math.PI * 2);
      context.fill();
      const disk = context.createRadialGradient(cx - 30, cy - 34, 4, cx, cy, 108);
      disk.addColorStop(0, '#ffffff');
      disk.addColorStop(.48, accent);
      disk.addColorStop(1, `${accent}bb`);
      context.fillStyle = disk;
      context.beginPath();
      context.arc(cx, cy, 108, 0, Math.PI * 2);
      context.fill();
      context.strokeStyle = 'rgba(255,255,255,.5)';
      context.lineWidth = 3;
      context.stroke();
      context.fillStyle = '#07101f';
      context.font = '800 112px Arial,sans-serif';
      context.textAlign = 'center';
      context.fillText(classLetters[classIndex], cx, cy + 5);
      context.textAlign = 'left';
      context.fillStyle = '#94a3b8';
      context.font = '600 24px "Noto Sans SC","Noto Sans JP","Noto Sans KR","Yu Gothic",Arial,sans-serif';
      context.fillText(`${classRanges[classIndex]} K`, cx - 82, cy + 145);

      const radiusText = stellarRadius >= 100 ? stellarRadius.toFixed(0) : stellarRadius >= 10 ? stellarRadius.toFixed(1) : stellarRadius.toFixed(2);
      const values = [`${temperature.toFixed(0)} K`, `${absoluteMagnitude.toFixed(2)} mag`, `${radiusText} R☉`, classLetters[classIndex]];
      const colors = [accent, '#67e8f9', '#c4b5fd', '#fbbf24'];
      for (let i = 0; i < 4; i++){
        const y = 166 + i * 82;
        if (i === selected){
          context.fillStyle = 'rgba(148,163,184,.08)';
          context.beginPath();
          context.roundRect(386, y - 34, 584, 68, 16);
          context.fill();
        }
        context.fillStyle = colors[i];
        context.font = '600 30px "Noto Sans SC","Noto Sans JP","Noto Sans KR","Yu Gothic",Arial,sans-serif';
        context.fillText(rowLabels[i][lang], 408, y + 3);
        context.textAlign = 'right';
        context.fillStyle = '#f8fafc';
        context.font = '700 38px "Noto Sans SC","Noto Sans JP","Noto Sans KR","Yu Gothic",Arial,sans-serif';
        context.fillText(values[i], 946, y + 4);
        context.textAlign = 'left';
      }

      for (let i = 0; i < 7; i++){
        const x = 58 + i * 133;
        const active = i === classIndex;
        context.fillStyle = active ? `${accent}33` : 'rgba(148,163,184,.07)';
        context.beginPath();
        context.roundRect(x, 452, 112, 64, 15);
        context.fill();
        context.strokeStyle = active ? accent : 'rgba(148,163,184,.2)';
        context.lineWidth = active ? 3 : 2;
        context.stroke();
        context.fillStyle = active ? '#ffffff' : '#cbd5e1';
        context.font = '700 40px Arial,sans-serif';
        context.textAlign = 'center';
        context.fillText(classLetters[i], x + 56, 485);
      }
      context.textAlign = 'left';
      context.fillStyle = '#94a3b8';
      context.font = '600 24px "Noto Sans SC","Noto Sans JP","Noto Sans KR","Yu Gothic",Arial,sans-serif';
      context.fillText(wavelengthLabel[lang], 60, 544);
      const spectrumGradient = context.createLinearGradient(60, 0, 964, 0);
      spectrumGradient.addColorStop(0, '#6d28d9');
      spectrumGradient.addColorStop(.16, '#2563eb');
      spectrumGradient.addColorStop(.32, '#06b6d4');
      spectrumGradient.addColorStop(.47, '#22c55e');
      spectrumGradient.addColorStop(.62, '#facc15');
      spectrumGradient.addColorStop(.79, '#f97316');
      spectrumGradient.addColorStop(1, '#dc2626');
      context.fillStyle = spectrumGradient;
      context.beginPath();
      context.roundRect(60, 562, 904, 16, 8);
      context.fill();
      const scanX = 60 + clamp(progress, 0, 1) * 904;
      context.strokeStyle = 'rgba(255,255,255,.9)';
      context.lineWidth = 3;
      context.beginPath();
      context.moveTo(scanX, 555);
      context.lineTo(scanX, 585);
      context.stroke();
      context.fillStyle = '#cbd5e1';
      context.font = '500 21px Arial,sans-serif';
      context.textAlign = 'center';
      ['380', '450', '550', '650', '750 nm'].forEach((label, index) => context.fillText(label, 60 + index * 226, 600));
      context.textAlign = 'left';
      context.fillStyle = '#94a3b8';
      context.font = '500 20px "Noto Sans SC","Noto Sans JP","Noto Sans KR","Yu Gothic",Arial,sans-serif';
      context.fillText(noteLabel[lang], 60, 623);
      texture.needsUpdate = true;
    };
    return sprite;
  }

  const panelGroup = new THREE.Group();
  camera.add(panelGroup);
  const spectrumPanel = makePanel();
  panelGroup.add(spectrumPanel);

  const labels = () => [
    { key: 'star', point: starGroup.localToWorld(new THREE.Vector3(0, 1.3, 0)), label: ['Sao quan sát', 'Observed star', '观测恒星', '観測する恒星', '관측 항성', 'Étoile observée'] },
    { key: 'prism', point: prismGroup.localToWorld(new THREE.Vector3(0, .92, 0)), label: ['Lăng kính phân tách', 'Dispersing prism', '色散棱镜', '分散プリズム', '분산 프리즘', 'Prisme dispersif'] },
    { key: 'spectrum', point: spectrumGroup.localToWorld(new THREE.Vector3(0, .86, 0)), label: ['Vạch hấp thụ', 'Absorption lines', '吸收线', '吸収線', '흡수선', 'Raies d’absorption'] }
  ];

  function update(time, state, delta, controls){
    const t = srNum(state.visualTime, time * .001);
    const values = state.displayParams || state.params || [];
    temperature = clamp(srNum(values[0], 5772), 2500, 40000);
    luminosity = clamp(srNum(values[1], 0), -3, 6);
    const progress = clamp(srNum(state.progress, 0), 0, 1);
    classIndex = classForTemperature(temperature);
    absoluteMagnitude = 4.83 - 2.5 * luminosity;
    stellarRadius = Math.pow(10, luminosity / 2) * Math.pow(5772 / temperature, 2);
    brightness = .34 + clamp((luminosity + 3) / 9, 0, 1) * .66;
    const nextColorKey = Math.round(temperature / 25);
    if (nextColorKey !== colorKey){
      colorKey = nextColorKey;
      temperatureColor(temperature);
      starMaterial.uniforms.spectrumColor.value.copy(starTint);
      starGlow.material.color.copy(starTint);
      starInnerGlow.material.color.copy(starTint).lerp(white, .38);
      starLight.color.copy(starTint);
      coronaMaterials.forEach(material => material.color.copy(starTint).lerp(white, .42));
      prominenceMaterials.forEach(material => material.color.copy(starTint).lerp(white, .3));
    }
    const radiusScale = .84 + clamp((Math.log10(Math.max(.0001, stellarRadius)) + 3) / 6.6, 0, 1) * .42;
    starGroup.scale.setScalar(radiusScale);
    starMaterial.uniforms.spectrumTime.value = t;
    starMaterial.uniforms.spectrumActivity.value = .42 + (reducedMotion ? 0 : Math.sin(t * .31) * .08);
    starSurface.rotation.y = reducedMotion ? 0 : t * .026;
    coronaLoops.rotation.y = reducedMotion ? 0 : t * .018;
    coronaLoops.rotation.z = reducedMotion ? 0 : Math.sin(t * .09) * .06;
    prominenceGroup.rotation.y = reducedMotion ? 0 : -t * .04;
    starGlow.material.opacity = .16 + brightness * .08;
    starInnerGlow.material.opacity = .18 + brightness * .1;
    beamCoreMaterial.opacity = .66 + brightness * .26;
    beamGlowMaterial.opacity = .055 + brightness * .055;
    prismMaterial.opacity = .31 + (reducedMotion ? 0 : Math.sin(t * .45) * .025);
    prismRing.material.opacity = .42 + (reducedMotion ? 0 : Math.sin(t * .7) * .1);

    if (textureKey !== classIndex){
      textureKey = classIndex;
      const previous = spectrumMaterial.uniforms.spectrumMap.value;
      spectrumMaterial.uniforms.spectrumMap.value = makeSpectrumTexture(classIndex);
      previous.dispose();
    }
    spectrumMaterial.uniforms.spectrumScan.value = srFract(t * .085);
    spectrumMaterial.uniforms.spectrumBrightness.value = brightness;
    fanMaterial.opacity = .045 + brightness * .045;
    for (let i = 0; i < photonCount; i++){
      const data = photonData[i];
      const phase = srFract(data.phase + t * data.speed);
      const spread = phase * phase;
      photonPositions[i * 3] = .7 + phase * 4.52;
      photonPositions[i * 3 + 1] = .41 + spread * (data.lane * 1.25 - .02) + (reducedMotion ? 0 : Math.sin(phase * Math.PI * 4 + i) * .018);
      photonPositions[i * 3 + 2] = .08 - phase * .32;
    }
    photonGeometry.attributes.position.needsUpdate = true;

    const language = state.language || 'vi';
    const lang = languageIndex[language] ?? 0;
    const selected = state.selectedComponent === 'star' ? 0 : state.selectedComponent === 'prism' ? 1 : state.selectedComponent === 'spectrum' ? 3 : -1;
    const nextHudKey = `${language}|${temperature.toFixed(0)}|${luminosity.toFixed(1)}|${classIndex}|${absoluteMagnitude.toFixed(2)}|${stellarRadius.toFixed(2)}|${Math.round(progress * 140)}|${selected}`;
    if (nextHudKey !== hudKey){
      hudKey = nextHudKey;
      spectrumPanel.userData.setContent(lang, progress, selected);
    }

    const aspect = camera.aspect || 1;
    const compact = aspect < 1.32;
    const responsiveFit = aspect < .82 ? 1.42 : aspect < 1.32 ? 1.12 : 1;
    const panelScale = compact ? .4 : aspect < 1.5 ? .5 : .62;
    const panelX = compact ? 0 : Math.max(2.9, aspect * 2.9 - .9);
    const focusTarget = state.componentFocus ? 1 : 0;
    focusBlend += (focusTarget - focusBlend) * (1 - Math.exp(-Math.max(0, delta) / 140));
    root.position.x = compact ? 0 : -2.65 * (1 - focusBlend * .62);
    root.position.y = compact ? -.78 : .06;
    panelGroup.scale.setScalar(panelScale * (1 - focusBlend * .18));
    panelGroup.position.set(panelX * (1 - focusBlend * .6), compact ? 1.58 : .06, -8.4);
    spectrumPanel.material.opacity = .98 * (1 - focusBlend * .48);
    srSubjectCamera(THREE, camera, controls, 16.4 * controls.zoom * responsiveFit * (state.componentFocus ? .94 : 1));
    camera.updateMatrixWorld(true);
    root.updateMatrixWorld(true);
    stars.rotation.y = reducedMotion ? 0 : t * .001;
    highlighter.update();
  }

  return {
    scene, camera, renderer, update, labels,
    pick: (clientX, clientY) => srPickSubjectObject(THREE, camera, renderer, root, clientX, clientY),
    setHighlight: key => highlighter.set(key),
    dispose: () => srDisposeSubjectScene(scene)
  };
}

function srBuildHertzsprungRussellScene(THREE, lesson, sim){
  const scene = new THREE.Scene();
  scene.background = new THREE.Color(0x02050e);
  const camera = new THREE.PerspectiveCamera(42, 1, .1, 180);
  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: false, powerPreference: 'high-performance' });
  renderer.setPixelRatio(Math.min(2, window.devicePixelRatio || 1));
  renderer.outputEncoding = THREE.sRGBEncoding;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.18;
  const root = new THREE.Group();
  scene.add(root, camera);
  const highlighter = srSubjectHighlighter(THREE, scene, root);
  const reducedMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches || false;
  const languageIndex = { vi: 0, en: 1, zh: 2, ja: 3, ko: 4, fr: 5 };
  const panelTitle = ['Vị trí sao trên H–R', 'Star position on H–R', '恒星在 H–R 图上的位置', 'H–R 図での恒星の位置', 'H–R 도표의 항성 위치', 'Position sur le diagramme H–R'];
  const rowLabels = [
    ['Nhiệt độ hiệu dụng', 'Effective temperature', '有效温度', '有効温度', '유효 온도', 'Température effective'],
    ['Log độ sáng', 'Log luminosity', '光度对数', '光度の対数', '광도 로그', 'Logarithme de luminosité'],
    ['Độ sáng tuyệt đối', 'Absolute magnitude', '绝对星等', '絶対等級', '절대 등급', 'Magnitude absolue'],
    ['Bán kính sao', 'Stellar radius', '恒星半径', '恒星半径', '항성 반지름', 'Rayon stellaire'],
    ['Tỷ lệ dãy chính', 'Main-sequence ratio', '主序比值', '主系列に対する比', '주계열 비율', 'Rapport à la séquence principale']
  ];
  const regionLabels = [
    ['Gần dãy chính', 'Near the main sequence', '靠近主序带', '主系列の近く', '주계열 근처', 'Proche de la séquence principale'],
    ['Khổng lồ / siêu khổng lồ', 'Giants / supergiants', '巨星 / 超巨星', '巨星 / 超巨星', '거성 / 초거성', 'Géantes / supergéantes'],
    ['Sao lùn trắng', 'White dwarf', '白矮星', '白色矮星', '백색 왜성', 'Naine blanche'],
    ['Sao lùn mờ', 'Faint dwarf', '暗矮星', '暗い矮星', '어두운 왜성', 'Naine faible']
  ];
  const noteLabel = ['Sơ đồ giáo dục · trục nhiệt độ giảm từ trái sang phải', 'Educational diagram · temperature decreases left to right', '教学示意图 · 温度从左向右递减', '教育用図 · 温度は左から右へ低下', '교육용 도표 · 온도가 왼쪽에서 오른쪽으로 감소', 'Schéma pédagogique · température décroissante de gauche à droite'];
  const classLetters = ['O', 'B', 'A', 'F', 'G', 'K', 'M'];
  const classTemperatures = [35000, 18000, 8700, 6700, 5600, 4400, 3000];
  const colorStops = [
    [2500, 0xff7849], [3700, 0xffad70], [5200, 0xffd9a3], [6000, 0xfff4df],
    [7500, 0xeaf2ff], [10000, 0xb9d0ff], [30000, 0x8fb5ff], [40000, 0x77a7ff]
  ].map(stop => ({ temperature: stop[0], color: new THREE.Color(stop[1]) }));
  const temperatureAxis = ['Nhiệt độ hiệu dụng (K)', 'Effective temperature (K)', '有效温度 (K)', '有効温度 (K)', '유효 온도 (K)', 'Température effective (K)'];
  const luminosityAxis = ['lg (L/L☉)', 'lg (L/L☉)', 'lg (L/L☉)', 'lg (L/L☉)', 'lg (L/L☉)', 'lg (L/L☉)'];
  const chartTexts = [];
  let focusBlend = 0;
  let hudKey = '';
  let languageKey = '';
  let colorKey = -1;
  let temperature = 5772;
  let logLuminosity = 0;
  let absoluteMagnitude = 4.83;
  let stellarRadius = 1;
  let sequenceRatio = 1;
  let classIndex = 4;
  let regionIndex = 0;
  let selectedPoint = new THREE.Vector3();

  function classForTemperature(value){
    if (value >= 30000) return 0;
    if (value >= 10000) return 1;
    if (value >= 7500) return 2;
    if (value >= 6000) return 3;
    if (value >= 5200) return 4;
    if (value >= 3700) return 5;
    return 6;
  }

  function temperatureColor(value, target = new THREE.Color()){
    if (value <= colorStops[0].temperature) return target.copy(colorStops[0].color);
    for (let i = 1; i < colorStops.length; i++){
      if (value <= colorStops[i].temperature){
        const a = colorStops[i - 1];
        const b = colorStops[i];
        return target.copy(a.color).lerp(b.color, (value - a.temperature) / (b.temperature - a.temperature));
      }
    }
    return target.copy(colorStops[colorStops.length - 1].color);
  }

  function plotPoint(temp, logLum, depth = .08){
    const logMin = Math.log10(2500);
    const logMax = Math.log10(40000);
    const x = -4.35 + clamp((logMax - Math.log10(clamp(temp, 2500, 40000))) / (logMax - logMin), 0, 1) * 8.7;
    const y = -2.3 + clamp((clamp(logLum, -4, 6) + 4) / 10, 0, 1) * 4.6;
    return new THREE.Vector3(x, y, depth);
  }

  function sequenceLuminosity(temp){
    return 5.5 * Math.log10(temp / 5772);
  }

  function makeTextPlane(text, width, height, fontSize = 54, color = '#dbeafe'){
    const canvas = document.createElement('canvas');
    canvas.width = 512;
    canvas.height = 128;
    const texture = new THREE.CanvasTexture(canvas);
    texture.minFilter = THREE.LinearFilter;
    texture.encoding = THREE.sRGBEncoding;
    const material = new THREE.MeshBasicMaterial({ map: texture, transparent: true, depthWrite: false, side: THREE.DoubleSide });
    const plane = new THREE.Mesh(new THREE.PlaneGeometry(width, height), material);
    plane.userData.ignorePick = true;
    plane.userData.setText = value => {
      const context = canvas.getContext('2d');
      context.clearRect(0, 0, 512, 128);
      context.textAlign = 'center';
      context.textBaseline = 'middle';
      context.font = `600 ${fontSize}px "Noto Sans SC","Noto Sans JP","Noto Sans KR","Yu Gothic",Arial,sans-serif`;
      context.shadowColor = 'rgba(0,0,0,.9)';
      context.shadowBlur = 8;
      context.fillStyle = color;
      context.fillText(value, 256, 66, 496);
      texture.needsUpdate = true;
    };
    plane.userData.setText(text);
    return plane;
  }

  function makeRegionGlow(color, width, height, opacity){
    const canvas = document.createElement('canvas');
    canvas.width = canvas.height = 256;
    const context = canvas.getContext('2d');
    const gradient = context.createRadialGradient(128, 128, 4, 128, 128, 126);
    gradient.addColorStop(0, color);
    gradient.addColorStop(.38, `${color}88`);
    gradient.addColorStop(1, `${color}00`);
    context.fillStyle = gradient;
    context.fillRect(0, 0, 256, 256);
    const texture = new THREE.CanvasTexture(canvas);
    texture.encoding = THREE.sRGBEncoding;
    const material = new THREE.MeshBasicMaterial({ map: texture, transparent: true, opacity, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide });
    const plane = new THREE.Mesh(new THREE.PlaneGeometry(width, height), material);
    plane.userData.ignorePick = true;
    return plane;
  }

  scene.add(new THREE.HemisphereLight(0xa9c8ff, 0x111426, .72));
  const keyLight = new THREE.DirectionalLight(0xd8e8ff, .72);
  keyLight.position.set(3, 6, 9);
  scene.add(keyLight);
  const rimLight = new THREE.DirectionalLight(0x8b5cf6, .36);
  rimLight.position.set(-6, 2, -4);
  scene.add(rimLight);

  const nebulaWarm = srSubjectGlowSprite(THREE, 0x52243f, 42, .11);
  nebulaWarm.position.set(-20, 12, -62);
  nebulaWarm.material.depthTest = false;
  nebulaWarm.renderOrder = -10;
  camera.add(nebulaWarm);
  const nebulaCool = srSubjectGlowSprite(THREE, 0x173f75, 46, .12);
  nebulaCool.position.set(20, -12, -64);
  nebulaCool.material.depthTest = false;
  nebulaCool.renderOrder = -9;
  camera.add(nebulaCool);

  const backgroundCount = reducedMotion ? 220 : 420;
  const backgroundPositions = new Float32Array(backgroundCount * 3);
  const backgroundColors = new Float32Array(backgroundCount * 3);
  const backgroundColor = new THREE.Color();
  for (let i = 0; i < backgroundCount; i++){
    const radius = 34 + srRnd(i, 1701) * 48;
    const angle = srRnd(i, 1702) * Math.PI * 2;
    const vertical = Math.acos(2 * srRnd(i, 1703) - 1);
    backgroundPositions[i * 3] = Math.sin(vertical) * Math.cos(angle) * radius;
    backgroundPositions[i * 3 + 1] = Math.cos(vertical) * radius;
    backgroundPositions[i * 3 + 2] = Math.sin(vertical) * Math.sin(angle) * radius;
    backgroundColor.set(i % 11 === 0 ? 0xffd2a1 : i % 5 === 0 ? 0x9db8ff : 0xe4ecff);
    backgroundColors[i * 3] = backgroundColor.r;
    backgroundColors[i * 3 + 1] = backgroundColor.g;
    backgroundColors[i * 3 + 2] = backgroundColor.b;
  }
  const backgroundGeometry = new THREE.BufferGeometry();
  backgroundGeometry.setAttribute('position', new THREE.BufferAttribute(backgroundPositions, 3));
  backgroundGeometry.setAttribute('color', new THREE.BufferAttribute(backgroundColors, 3));
  const backgroundStars = new THREE.Points(backgroundGeometry, new THREE.PointsMaterial({ size: .075, vertexColors: true, transparent: true, opacity: .68, depthWrite: false }));
  scene.add(backgroundStars);

  const chart = new THREE.Group();
  root.add(chart);
  const chartBack = new THREE.Mesh(new THREE.PlaneGeometry(10.4, 6.3), new THREE.MeshBasicMaterial({ color: 0x06101f, transparent: true, opacity: .88, side: THREE.DoubleSide }));
  chartBack.position.z = -.18;
  chartBack.userData.ignorePick = true;
  chart.add(chartBack);
  const frameMaterial = new THREE.MeshStandardMaterial({ color: 0x26364c, metalness: .78, roughness: .3, emissive: 0x0b1b2c, emissiveIntensity: .45 });
  const frameParts = [
    [10.55, .075, 0, 3.15], [10.55, .075, 0, -3.15],
    [.075, 6.3, -5.2, 0], [.075, 6.3, 5.2, 0]
  ];
  frameParts.forEach(([width, height, x, y]) => {
    const part = new THREE.Mesh(new THREE.BoxGeometry(width, height, .16), frameMaterial);
    part.position.set(x, y, -.05);
    part.userData.ignorePick = true;
    chart.add(part);
  });

  const gridPositions = [];
  for (let i = 0; i <= 10; i++){
    const x = -4.35 + i * .87;
    gridPositions.push(x, -2.3, -.1, x, 2.3, -.1);
  }
  for (let i = 0; i <= 10; i++){
    const y = -2.3 + i * .46;
    gridPositions.push(-4.35, y, -.1, 4.35, y, -.1);
  }
  const gridGeometry = new THREE.BufferGeometry();
  gridGeometry.setAttribute('position', new THREE.Float32BufferAttribute(gridPositions, 3));
  const grid = new THREE.LineSegments(gridGeometry, new THREE.LineBasicMaterial({ color: 0x6d86a8, transparent: true, opacity: .17, depthWrite: false }));
  grid.userData.ignorePick = true;
  chart.add(grid);
  const axisGeometry = new THREE.BufferGeometry().setFromPoints([
    new THREE.Vector3(-4.35, -2.3, -.04), new THREE.Vector3(4.35, -2.3, -.04),
    new THREE.Vector3(-4.35, -2.3, -.04), new THREE.Vector3(-4.35, 2.3, -.04)
  ]);
  const axes = new THREE.LineSegments(axisGeometry, new THREE.LineBasicMaterial({ color: 0xb7c9e2, transparent: true, opacity: .58 }));
  axes.userData.ignorePick = true;
  chart.add(axes);

  const xTitle = makeTextPlane(temperatureAxis[0], 3.1, .42, 39, '#9fb3d1');
  xTitle.position.set(1.9, -2.93, .02);
  chart.add(xTitle);
  chartTexts.push({ plane: xTitle, values: temperatureAxis });
  const yTitle = makeTextPlane(luminosityAxis[0], 1.55, .4, 41, '#fde68a');
  yTitle.position.set(-4.38, 2.73, .02);
  chart.add(yTitle);
  chartTexts.push({ plane: yTitle, values: luminosityAxis });

  [40000, 20000, 10000, 5000, 2500].forEach(value => {
    const point = plotPoint(value, -4);
    const label = makeTextPlane(value >= 10000 ? `${value / 1000}k` : String(value), .8, .3, 43, '#9fb3d1');
    label.position.set(point.x, -2.62, .03);
    chart.add(label);
  });
  [{ value: 6, text: '10⁶' }, { value: 4, text: '10⁴' }, { value: 2, text: '10²' }, { value: 0, text: '1' }, { value: -2, text: '10⁻²' }, { value: -4, text: '10⁻⁴' }].forEach(tick => {
    const point = plotPoint(2500, tick.value);
    const label = makeTextPlane(tick.text, .78, .3, 42, '#f6d98b');
    label.position.set(-4.78, point.y, .03);
    chart.add(label);
  });
  classLetters.forEach((letter, index) => {
    const point = plotPoint(classTemperatures[index], 6);
    const label = makeTextPlane(letter, .5, .42, 61, temperatureColor(classTemperatures[index]).getStyle());
    label.position.set(point.x, 2.7, .04);
    chart.add(label);
  });

  const glowMap = srSubjectGlowSprite(THREE, 0xffffff, 1, .2).material.map;
  const mainGroup = new THREE.Group();
  mainGroup.userData.partKey = 'main-sequence';
  chart.add(mainGroup);
  const sequencePoints = [];
  for (let i = 0; i <= 80; i++){
    const u = i / 80;
    const temp = 40000 * Math.pow(2500 / 40000, u);
    sequencePoints.push(plotPoint(temp, sequenceLuminosity(temp), .12));
  }
  const sequenceCurve = new THREE.CatmullRomCurve3(sequencePoints);
  const sequenceTube = new THREE.Mesh(new THREE.TubeGeometry(sequenceCurve, 90, .027, 6, false), new THREE.MeshBasicMaterial({ color: 0xffe6a3, transparent: true, opacity: .64, blending: THREE.AdditiveBlending, depthWrite: false }));
  mainGroup.add(sequenceTube);
  const sequenceGlow = new THREE.Mesh(new THREE.TubeGeometry(sequenceCurve, 90, .075, 6, false), new THREE.MeshBasicMaterial({ color: 0xfbbf24, transparent: true, opacity: .09, blending: THREE.AdditiveBlending, depthWrite: false }));
  mainGroup.add(sequenceGlow);
  const mainCount = reducedMotion ? 72 : 132;
  const mainPositions = new Float32Array(mainCount * 3);
  const mainColors = new Float32Array(mainCount * 3);
  const mainColor = new THREE.Color();
  for (let i = 0; i < mainCount; i++){
    const u = (i + .35 + srRnd(i, 1711) * .3) / mainCount;
    const temp = 40000 * Math.pow(2500 / 40000, u);
    const logLum = sequenceLuminosity(temp) + (srRnd(i, 1712) - .5) * .26;
    const point = plotPoint(temp, logLum, .14 + srRnd(i, 1713) * .2);
    mainPositions[i * 3] = point.x;
    mainPositions[i * 3 + 1] = point.y;
    mainPositions[i * 3 + 2] = point.z;
    mainColor.copy(temperatureColor(temp)).lerp(new THREE.Color(0xffffff), .22);
    mainColors[i * 3] = mainColor.r;
    mainColors[i * 3 + 1] = mainColor.g;
    mainColors[i * 3 + 2] = mainColor.b;
  }
  const mainGeometry = new THREE.BufferGeometry();
  mainGeometry.setAttribute('position', new THREE.BufferAttribute(mainPositions, 3));
  mainGeometry.setAttribute('color', new THREE.BufferAttribute(mainColors, 3));
  const mainStars = new THREE.Points(mainGeometry, new THREE.PointsMaterial({ size: .16, map: glowMap, vertexColors: true, transparent: true, opacity: .94, blending: THREE.AdditiveBlending, depthWrite: false }));
  mainGroup.add(mainStars);

  const giantGroup = new THREE.Group();
  giantGroup.userData.partKey = 'giants';
  chart.add(giantGroup);
  const giantGlow = makeRegionGlow('#ff8a5c', 4.3, 3.65, .19);
  giantGlow.position.copy(plotPoint(4700, 2.6, -.01));
  giantGroup.add(giantGlow);
  const giantCount = reducedMotion ? 36 : 64;
  const giantPositions = new Float32Array(giantCount * 3);
  const giantColors = new Float32Array(giantCount * 3);
  for (let i = 0; i < giantCount; i++){
    const temp = 3000 + srRnd(i, 1721) * 3900;
    const logLum = .35 + srRnd(i, 1722) * 5.05;
    const point = plotPoint(temp, logLum, .16 + srRnd(i, 1723) * .24);
    giantPositions[i * 3] = point.x;
    giantPositions[i * 3 + 1] = point.y;
    giantPositions[i * 3 + 2] = point.z;
    mainColor.copy(temperatureColor(temp)).lerp(new THREE.Color(0xff8a5c), .35);
    giantColors[i * 3] = mainColor.r;
    giantColors[i * 3 + 1] = mainColor.g;
    giantColors[i * 3 + 2] = mainColor.b;
  }
  const giantGeometry = new THREE.BufferGeometry();
  giantGeometry.setAttribute('position', new THREE.BufferAttribute(giantPositions, 3));
  giantGeometry.setAttribute('color', new THREE.BufferAttribute(giantColors, 3));
  const giantStars = new THREE.Points(giantGeometry, new THREE.PointsMaterial({ size: .22, map: glowMap, vertexColors: true, transparent: true, opacity: .9, blending: THREE.AdditiveBlending, depthWrite: false }));
  giantGroup.add(giantStars);

  const dwarfCount = reducedMotion ? 28 : 48;
  const dwarfPositions = new Float32Array(dwarfCount * 3);
  const dwarfColors = new Float32Array(dwarfCount * 3);
  for (let i = 0; i < dwarfCount; i++){
    const temp = 8500 + srRnd(i, 1731) * 24500;
    const logLum = -3.85 + srRnd(i, 1732) * 2.65;
    const point = plotPoint(temp, logLum, .15 + srRnd(i, 1733) * .22);
    dwarfPositions[i * 3] = point.x;
    dwarfPositions[i * 3 + 1] = point.y;
    dwarfPositions[i * 3 + 2] = point.z;
    mainColor.set(i % 4 === 0 ? 0xe0f2fe : 0x93c5fd);
    dwarfColors[i * 3] = mainColor.r;
    dwarfColors[i * 3 + 1] = mainColor.g;
    dwarfColors[i * 3 + 2] = mainColor.b;
  }
  const dwarfGeometry = new THREE.BufferGeometry();
  dwarfGeometry.setAttribute('position', new THREE.BufferAttribute(dwarfPositions, 3));
  dwarfGeometry.setAttribute('color', new THREE.BufferAttribute(dwarfColors, 3));
  const dwarfStars = new THREE.Points(dwarfGeometry, new THREE.PointsMaterial({ size: .13, map: glowMap, vertexColors: true, transparent: true, opacity: .88, blending: THREE.AdditiveBlending, depthWrite: false }));
  chart.add(dwarfStars);

  const mainLabel = makeTextPlane('Dãy chính', 1.75, .4, 47, '#fde68a');
  mainLabel.position.copy(plotPoint(10500, 2.3, .34));
  chart.add(mainLabel);
  chartTexts.push({ plane: mainLabel, values: ['Dãy chính', 'Main sequence', '主序带', '主系列', '주계열', 'Séquence principale'] });
  const giantLabel = makeTextPlane('Khổng lồ', 1.7, .4, 47, '#fdba74');
  giantLabel.position.copy(plotPoint(4300, 5.05, .34));
  chart.add(giantLabel);
  chartTexts.push({ plane: giantLabel, values: ['Khổng lồ', 'Giants', '巨星', '巨星', '거성', 'Géantes'] });
  const dwarfLabel = makeTextPlane('Lùn trắng', 1.7, .4, 47, '#bae6fd');
  dwarfLabel.position.copy(plotPoint(14500, -3.35, .34));
  chart.add(dwarfLabel);
  chartTexts.push({ plane: dwarfLabel, values: ['Lùn trắng', 'White dwarfs', '白矮星', '白色矮星', '백색 왜성', 'Naines blanches'] });

  const flowCount = reducedMotion ? 5 : 11;
  const flowPositions = new Float32Array(flowCount * 3);
  const flowColors = new Float32Array(flowCount * 3);
  const flowGeometry = new THREE.BufferGeometry();
  flowGeometry.setAttribute('position', new THREE.BufferAttribute(flowPositions, 3));
  flowGeometry.setAttribute('color', new THREE.BufferAttribute(flowColors, 3));
  const flowStars = new THREE.Points(flowGeometry, new THREE.PointsMaterial({ size: .21, map: glowMap, vertexColors: true, transparent: true, opacity: .9, blending: THREE.AdditiveBlending, depthWrite: false }));
  mainGroup.add(flowStars);

  const selectedGroup = new THREE.Group();
  selectedGroup.userData.partKey = 'selected-star';
  chart.add(selectedGroup);
  const selectedMaterial = new THREE.MeshBasicMaterial({ color: 0xfff4df });
  const selectedSurface = new THREE.Mesh(new THREE.SphereGeometry(.24, 28, 20), selectedMaterial);
  selectedGroup.add(selectedSurface);
  const selectedGlow = srSubjectGlowSprite(THREE, 0xfff4df, 1.35, .42);
  selectedGlow.userData.ignorePick = true;
  selectedGroup.add(selectedGlow);
  const selectedRing = new THREE.Mesh(new THREE.TorusGeometry(.38, .014, 8, 64), new THREE.MeshBasicMaterial({ color: 0x67e8f9, transparent: true, opacity: .78, blending: THREE.AdditiveBlending, depthWrite: false }));
  selectedGroup.add(selectedRing);
  const selectedOuterRing = new THREE.Mesh(new THREE.TorusGeometry(.5, .008, 6, 64), new THREE.MeshBasicMaterial({ color: 0x67e8f9, transparent: true, opacity: .26, blending: THREE.AdditiveBlending, depthWrite: false }));
  selectedGroup.add(selectedOuterRing);
  const guidePositions = new Float32Array(12);
  const guideGeometry = new THREE.BufferGeometry();
  guideGeometry.setAttribute('position', new THREE.BufferAttribute(guidePositions, 3));
  const guides = new THREE.LineSegments(guideGeometry, new THREE.LineBasicMaterial({ color: 0x67e8f9, transparent: true, opacity: .3, depthWrite: false }));
  guides.userData.ignorePick = true;
  chart.add(guides);

  function makePanel(){
    const canvas = document.createElement('canvas');
    canvas.width = 1024;
    canvas.height = 640;
    const texture = new THREE.CanvasTexture(canvas);
    texture.minFilter = THREE.LinearFilter;
    texture.encoding = THREE.sRGBEncoding;
    const sprite = new THREE.Sprite(new THREE.SpriteMaterial({ map: texture, transparent: true, opacity: .98, depthWrite: false, depthTest: false }));
    sprite.scale.set(3.8, 2.375, 1);
    sprite.renderOrder = 10;
    sprite.userData.ignorePick = true;
    sprite.userData.setContent = (lang, progress, selected) => {
      const context = canvas.getContext('2d');
      const accent = `#${temperatureColor(temperature).getHexString()}`;
      const gradient = context.createLinearGradient(0, 0, 1024, 640);
      gradient.addColorStop(0, 'rgba(5,12,27,.98)');
      gradient.addColorStop(1, 'rgba(18,20,43,.97)');
      context.clearRect(0, 0, 1024, 640);
      context.fillStyle = gradient;
      context.beginPath();
      context.roundRect(10, 10, 1004, 620, 34);
      context.fill();
      context.strokeStyle = 'rgba(103,232,249,.48)';
      context.lineWidth = 3;
      context.stroke();
      context.textAlign = 'left';
      context.textBaseline = 'middle';
      context.fillStyle = '#f8fafc';
      context.font = '700 43px "Noto Sans SC","Noto Sans JP","Noto Sans KR","Yu Gothic",Arial,sans-serif';
      context.fillText(panelTitle[lang], 56, 66);
      const cx = 174;
      const cy = 282;
      const halo = context.createRadialGradient(cx, cy, 24, cx, cy, 145);
      halo.addColorStop(0, accent);
      halo.addColorStop(.45, `${accent}55`);
      halo.addColorStop(1, `${accent}00`);
      context.fillStyle = halo;
      context.beginPath();
      context.arc(cx, cy, 145, 0, Math.PI * 2);
      context.fill();
      const disk = context.createRadialGradient(cx - 24, cy - 28, 3, cx, cy, 94);
      disk.addColorStop(0, '#ffffff');
      disk.addColorStop(.45, accent);
      disk.addColorStop(1, `${accent}bb`);
      context.fillStyle = disk;
      context.beginPath();
      context.arc(cx, cy, 94, 0, Math.PI * 2);
      context.fill();
      context.fillStyle = '#07101f';
      context.font = '800 104px Arial,sans-serif';
      context.textAlign = 'center';
      context.fillText(classLetters[classIndex], cx, cy + 4);
      context.textAlign = 'left';
      const radiusText = stellarRadius >= 100 ? stellarRadius.toFixed(0) : stellarRadius >= 10 ? stellarRadius.toFixed(1) : stellarRadius.toFixed(2);
      const ratioText = sequenceRatio >= 100 ? sequenceRatio.toExponential(1) : sequenceRatio >= 10 ? sequenceRatio.toFixed(1) : sequenceRatio.toFixed(2);
      const values = [`${temperature.toFixed(0)} K`, `${logLuminosity.toFixed(1)} lg`, `${absoluteMagnitude.toFixed(2)} mag`, `${radiusText} R☉`, ratioText];
      const colors = [accent, '#fde68a', '#67e8f9', '#c4b5fd', '#86efac'];
      for (let i = 0; i < 5; i++){
        const y = 152 + i * 70;
        if (i === selected){
          context.fillStyle = 'rgba(148,163,184,.09)';
          context.beginPath();
          context.roundRect(344, y - 29, 620, 58, 14);
          context.fill();
        }
        context.fillStyle = colors[i];
        context.font = '600 27px "Noto Sans SC","Noto Sans JP","Noto Sans KR","Yu Gothic",Arial,sans-serif';
        context.fillText(rowLabels[i][lang], 360, y);
        context.textAlign = 'right';
        context.fillStyle = '#f8fafc';
        context.font = '700 34px "Noto Sans SC","Noto Sans JP","Noto Sans KR","Yu Gothic",Arial,sans-serif';
        context.fillText(values[i], 944, y);
        context.textAlign = 'left';
      }
      context.fillStyle = 'rgba(103,232,249,.1)';
      context.beginPath();
      context.roundRect(56, 500, 912, 60, 16);
      context.fill();
      context.fillStyle = '#a5f3fc';
      context.font = '600 30px "Noto Sans SC","Noto Sans JP","Noto Sans KR","Yu Gothic",Arial,sans-serif';
      context.fillText(regionLabels[regionIndex][lang], 78, 532);
      const legend = [['#fde68a', regionLabels[0][lang]], ['#fb923c', regionLabels[1][lang]], ['#93c5fd', regionLabels[2][lang]]];
      legend.forEach(([color, text], index) => {
        const x = 70 + index * 300;
        context.fillStyle = color;
        context.beginPath();
        context.arc(x, 587, 6, 0, Math.PI * 2);
        context.fill();
        context.font = '500 20px "Noto Sans SC","Noto Sans JP","Noto Sans KR","Yu Gothic",Arial,sans-serif';
        context.fillText(text, x + 15, 588, 270);
      });
      context.fillStyle = '#94a3b8';
      context.font = '500 18px "Noto Sans SC","Noto Sans JP","Noto Sans KR","Yu Gothic",Arial,sans-serif';
      context.fillText(noteLabel[lang], 60, 623, 920);
      const scanX = 56 + clamp(progress, 0, 1) * 912;
      context.fillStyle = 'rgba(255,255,255,.75)';
      context.fillRect(scanX, 12, 2, 616);
      texture.needsUpdate = true;
    };
    return sprite;
  }

  const panelGroup = new THREE.Group();
  camera.add(panelGroup);
  const diagramPanel = makePanel();
  panelGroup.add(diagramPanel);

  const labels = () => [
    { key: 'main-sequence', point: chart.localToWorld(plotPoint(10500, 2.3, .35)), label: ['Dãy chính', 'Main sequence', '主序带', '主系列', '주계열', 'Séquence principale'] },
    { key: 'selected-star', point: selectedGroup.localToWorld(new THREE.Vector3(0, .56, 0)), label: ['Sao đang khảo sát', 'Selected star', '所选恒星', '選択した恒星', '선택한 항성', 'Étoile sélectionnée'] },
    { key: 'giants', point: chart.localToWorld(plotPoint(4300, 5.05, .35)), label: ['Vùng khổng lồ', 'Giants region', '巨星区', '巨星領域', '거성 영역', 'Région des géantes'] }
  ];

  function update(time, state, delta, controls){
    const t = srNum(state.visualTime, time * .001);
    const values = state.displayParams || state.params || [];
    temperature = clamp(srNum(values[0], 5772), 2500, 40000);
    logLuminosity = clamp(srNum(values[1], 0), -3, 6);
    const progress = clamp(srNum(state.progress, 0), 0, 1);
    classIndex = classForTemperature(temperature);
    absoluteMagnitude = 4.83 - 2.5 * logLuminosity;
    stellarRadius = Math.pow(10, logLuminosity / 2) * Math.pow(5772 / temperature, 2);
    sequenceRatio = Math.pow(10, logLuminosity) / Math.pow(temperature / 5772, 5.5);
    regionIndex = sequenceRatio > 10 ? 1 : sequenceRatio < .1 ? (temperature >= 6000 && logLuminosity < -.5 ? 2 : 3) : 0;
    const nextColorKey = Math.round(temperature / 25);
    if (nextColorKey !== colorKey){
      colorKey = nextColorKey;
      const color = temperatureColor(temperature);
      selectedMaterial.color.copy(color);
      selectedGlow.material.color.copy(color);
      selectedRing.material.color.copy(color).lerp(new THREE.Color(0x67e8f9), .58);
    }
    selectedPoint.copy(plotPoint(temperature, logLuminosity, .32));
    selectedGroup.position.copy(selectedPoint);
    const radiusScale = .72 + clamp((Math.log10(Math.max(.0001, stellarRadius)) + 3) / 7, 0, 1) * .72;
    selectedSurface.scale.setScalar(radiusScale);
    selectedGlow.scale.setScalar((1.1 + clamp((logLuminosity + 3) / 9, 0, 1) * .7) * (reducedMotion ? 1 : 1 + Math.sin(t * 1.4) * .035));
    const pulse = reducedMotion ? .5 : .5 + .5 * Math.sin(t * 2.1);
    selectedRing.scale.setScalar(1 + pulse * .1);
    selectedOuterRing.scale.setScalar(1 + (1 - pulse) * .16);
    selectedRing.material.opacity = .55 + pulse * .28;
    selectedSurface.rotation.y = reducedMotion ? 0 : t * .18;
    guidePositions[0] = selectedPoint.x; guidePositions[1] = selectedPoint.y; guidePositions[2] = .02;
    guidePositions[3] = selectedPoint.x; guidePositions[4] = -2.3; guidePositions[5] = .02;
    guidePositions[6] = selectedPoint.x; guidePositions[7] = selectedPoint.y; guidePositions[8] = .02;
    guidePositions[9] = -4.35; guidePositions[10] = selectedPoint.y; guidePositions[11] = .02;
    guideGeometry.attributes.position.needsUpdate = true;
    for (let i = 0; i < flowCount; i++){
      const u = srFract((reducedMotion ? 0 : t * .018) + i / flowCount);
      const temp = 40000 * Math.pow(2500 / 40000, u);
      const point = plotPoint(temp, sequenceLuminosity(temp), .28);
      flowPositions[i * 3] = point.x;
      flowPositions[i * 3 + 1] = point.y;
      flowPositions[i * 3 + 2] = point.z;
      const color = temperatureColor(temp);
      flowColors[i * 3] = color.r;
      flowColors[i * 3 + 1] = color.g;
      flowColors[i * 3 + 2] = color.b;
    }
    flowGeometry.attributes.position.needsUpdate = true;
    flowGeometry.attributes.color.needsUpdate = true;

    const language = state.language || 'vi';
    const lang = languageIndex[language] ?? 0;
    if (language !== languageKey){
      languageKey = language;
      chartTexts.forEach(item => item.plane.userData.setText(item.values[lang]));
    }
    const selected = state.selectedComponent === 'main-sequence' ? 4 : state.selectedComponent === 'giants' ? 4 : state.selectedComponent === 'selected-star' ? 0 : -1;
    const nextHudKey = `${language}|${temperature.toFixed(0)}|${logLuminosity.toFixed(1)}|${classIndex}|${absoluteMagnitude.toFixed(2)}|${stellarRadius.toFixed(2)}|${sequenceRatio.toFixed(3)}|${Math.round(progress * 140)}|${selected}`;
    if (nextHudKey !== hudKey){
      hudKey = nextHudKey;
      diagramPanel.userData.setContent(lang, progress, selected);
    }

    const aspect = camera.aspect || 1;
    const compact = aspect < 1.32;
    const narrow = aspect < 1;
    const responsiveFit = aspect < .82 ? 1.32 : compact ? 1.04 : 1;
    const focusTarget = state.componentFocus ? 1 : 0;
    focusBlend += (focusTarget - focusBlend) * (1 - Math.exp(-Math.max(0, delta) / 140));
    chart.scale.setScalar(narrow ? .64 : compact ? .82 : 1);
    chart.position.set(narrow ? -.02 : compact ? -.05 : -1.72 * (1 - focusBlend * .55), narrow ? -2.1 : compact ? -.48 : .04 + (reducedMotion ? 0 : Math.sin(t * .22) * .018), 0);
    panelGroup.scale.setScalar((narrow ? 1.25 : compact ? .58 : aspect < 1.5 ? .65 : .72) * (1 - focusBlend * .16));
    panelGroup.position.set(narrow ? 0 : compact ? 0 : 4.15 * (1 - focusBlend * .58), narrow ? 1.05 : compact ? 2.65 : .08, -8.4);
    diagramPanel.material.opacity = .98 * (1 - focusBlend * .46);
    srSubjectCamera(THREE, camera, controls, (compact ? 12.9 : 14.2) * controls.zoom * responsiveFit * (state.componentFocus ? .94 : 1));
    camera.updateMatrixWorld(true);
    root.updateMatrixWorld(true);
    backgroundStars.rotation.y = reducedMotion ? 0 : t * .0012;
    highlighter.update();
  }

  return {
    scene, camera, renderer, update, labels,
    pick: (clientX, clientY) => srPickSubjectObject(THREE, camera, renderer, root, clientX, clientY),
    setHighlight: key => highlighter.set(key),
    dispose: () => srDisposeSubjectScene(scene)
  };
}

function srBuildDopplerShiftScene(THREE, lesson, sim){
  const scene = new THREE.Scene();
  scene.background = new THREE.Color(0x02050e);
  const camera = new THREE.PerspectiveCamera(42, 1, .1, 180);
  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: false, powerPreference: 'high-performance' });
  renderer.setPixelRatio(Math.min(2, window.devicePixelRatio || 1));
  renderer.outputEncoding = THREE.sRGBEncoding;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.18;
  const root = new THREE.Group();
  scene.add(root, camera);
  const highlighter = srSubjectHighlighter(THREE, scene, root);
  const reducedMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches || false;
  const languageIndex = { vi: 0, en: 1, zh: 2, ja: 3, ko: 4, fr: 5 };
  const panelTitle = ['Dịch Doppler', 'Doppler shift', '多普勒频移', 'ドップラー偏移', '도플러 이동', 'Décalage Doppler'];
  const rowLabels = [
    ['Vận tốc xuyên tâm', 'Radial velocity', '径向速度', '視線速度', '시선 속도', 'Vitesse radiale'],
    ['Bước sóng lúc nghỉ', 'Rest wavelength', '静止波长', '静止波長', '정지 파장', 'Longueur d’onde au repos'],
    ['Bước sóng quan sát', 'Observed wavelength', '观测波长', '観測波長', '관측 파장', 'Longueur d’onde observée'],
    ['Hệ số dịch z', 'Redshift z', '红移 z', '赤方偏移 z', '적색편이 z', 'Décalage z'],
    ['Độ dịch bước sóng', 'Wavelength shift', '波长位移', '波長のずれ', '파장 이동', 'Décalage de longueur d’onde']
  ];
  const directionLabels = [
    ['Tiếp cận · dịch xanh', 'Approaching · blueshift', '接近 · 蓝移', '接近 · 青方偏移', '접근 · 청색 편이', 'Approche · décalage vers le bleu'],
    ['Rời xa · dịch đỏ', 'Receding · redshift', '远离 · 红移', '遠ざかり · 赤方偏移', '멀어짐 · 적색 편이', 'Éloignement · décalage vers le rouge'],
    ['Đứng yên · không dịch', 'Stationary · no shift', '静止 · 无频移', '静止 · 偏移なし', '정지 · 편이 없음', 'Immobile · aucun décalage']
  ];
  const restText = ['Vạch lúc nghỉ λ₀', 'Rest lines λ₀', '静止谱线 λ₀', '静止線 λ₀', '정지 선 λ₀', 'Raies au repos λ₀'];
  const observedText = ['Vạch quan sát λobs', 'Observed lines λobs', '观测谱线 λobs', '観測線 λobs', '관측 선 λobs', 'Raies observées λobs'];
  const noteLabel = ['Minh họa phóng đại khoảng cách sóng và vạch; số liệu giữ đúng công thức.', 'Wave and line spacing is exaggerated for visibility; numerical values use the exact lesson formula.', '为便于观察，波距与谱线间距已放大；数值仍使用本课公式。', '見やすくするため波間隔と線の間隔を拡大しています。数値は本授業の式どおりです.', '파동 간격과 선 간격은 관찰하기 위해 확대했습니다. 수치는 강의 공식을 그대로 사용합니다.', 'L’espacement des ondes et des raies est amplifié pour la visibilité ; les valeurs suivent la formule du cours.'];
  const formulaText = 'λobs = λ₀ (1 + vr / c)';
  const colorStops = [
    [300, 0x180a35], [380, 0x5b21b6], [440, 0x2563eb], [480, 0x06b6d4],
    [510, 0x22c55e], [570, 0xfacc15], [620, 0xf97316], [680, 0xdc2626], [1000, 0x3f071f]
  ].map(stop => ({ wavelength: stop[0], color: new THREE.Color(stop[1]) }));
  const lineRatios = [.72, .86, 1, 1.13, 1.28];
  const warmWhite = new THREE.Color(0xfff2d5);
  const pureWhite = new THREE.Color(0xffffff);
  const coronaOrange = new THREE.Color(0xff7a32);
  const approachColor = new THREE.Color(0x67e8f9);
  const recedeColor = new THREE.Color(0xfb7185);
  const stationaryColor = new THREE.Color(0xc4b5fd);
  const directionColors = [approachColor, recedeColor, stationaryColor];
  const arrowDirection = new THREE.Vector3(1, 0, 0);
  const scratchColor = new THREE.Color();
  const starTint = new THREE.Color();
  const waveTint = new THREE.Color();
  const textPlanes = [];
  const waveRings = [];
  let focusBlend = 0;
  let hudKey = '';
  let spectrumKey = '';
  let languageKey = '';
  let directionKey = '';
  let radialVelocity = 50;
  let restWavelength = 500;
  let observedWavelength = 500.083;
  let redshift = .000167;
  let wavelengthShift = .083;
  let visualSpacing = 1;
  let visualLineShift = 0;
  let directionIndex = 1;

  function wavelengthColor(value, target = new THREE.Color()){
    if (value <= colorStops[0].wavelength) return target.copy(colorStops[0].color);
    for (let i = 1; i < colorStops.length; i++){
      if (value <= colorStops[i].wavelength){
        const a = colorStops[i - 1];
        const b = colorStops[i];
        return target.copy(a.color).lerp(scratchColor.copy(b.color), (value - a.wavelength) / (b.wavelength - a.wavelength));
      }
    }
    return target.copy(colorStops[colorStops.length - 1].color);
  }

  function makeTextPlane(text, width, height, fontSize = 54, color = '#dbeafe'){
    const canvas = document.createElement('canvas');
    canvas.width = 512;
    canvas.height = 128;
    const texture = new THREE.CanvasTexture(canvas);
    texture.minFilter = THREE.LinearFilter;
    texture.encoding = THREE.sRGBEncoding;
    const material = new THREE.MeshBasicMaterial({ map: texture, transparent: true, depthWrite: false, side: THREE.DoubleSide });
    const plane = new THREE.Mesh(new THREE.PlaneGeometry(width, height), material);
    plane.userData.ignorePick = true;
    plane.userData.setText = value => {
      const context = canvas.getContext('2d');
      context.clearRect(0, 0, 512, 128);
      context.textAlign = 'center';
      context.textBaseline = 'middle';
      context.font = `600 ${fontSize}px "Noto Sans SC","Noto Sans JP","Noto Sans KR","Yu Gothic",Arial,sans-serif`;
      context.shadowColor = 'rgba(0,0,0,.9)';
      context.shadowBlur = 8;
      context.fillStyle = color;
      context.fillText(value, 256, 66, 496);
      texture.needsUpdate = true;
    };
    plane.userData.setText(text);
    return plane;
  }

  function addLocalizedPlane(parent, values, width, height, x, y, z, fontSize, color){
    const plane = makeTextPlane(values[0], width, height, fontSize, color);
    plane.position.set(x, y, z);
    parent.add(plane);
    textPlanes.push({ plane, values });
    return plane;
  }

  scene.add(new THREE.HemisphereLight(0xb9d5ff, 0x111426, .68));
  const keyLight = new THREE.DirectionalLight(0xe4efff, .72);
  keyLight.position.set(3, 6, 9);
  scene.add(keyLight);
  const rimLight = new THREE.DirectionalLight(0x8b5cf6, .32);
  rimLight.position.set(-6, 2, -4);
  scene.add(rimLight);

  const nebulaWarm = srSubjectGlowSprite(THREE, 0x5b2338, 40, .1);
  nebulaWarm.position.set(-18, 10, -58);
  nebulaWarm.material.depthTest = false;
  nebulaWarm.renderOrder = -10;
  camera.add(nebulaWarm);
  const nebulaCool = srSubjectGlowSprite(THREE, 0x173f79, 44, .11);
  nebulaCool.position.set(18, -10, -60);
  nebulaCool.material.depthTest = false;
  nebulaCool.renderOrder = -9;
  camera.add(nebulaCool);

  const backgroundCount = reducedMotion ? 220 : 420;
  const backgroundPositions = new Float32Array(backgroundCount * 3);
  const backgroundColors = new Float32Array(backgroundCount * 3);
  const backgroundColor = new THREE.Color();
  for (let i = 0; i < backgroundCount; i++){
    const radius = 32 + srRnd(i, 1801) * 52;
    const angle = srRnd(i, 1802) * Math.PI * 2;
    const vertical = Math.acos(2 * srRnd(i, 1803) - 1);
    backgroundPositions[i * 3] = Math.sin(vertical) * Math.cos(angle) * radius;
    backgroundPositions[i * 3 + 1] = Math.cos(vertical) * radius;
    backgroundPositions[i * 3 + 2] = Math.sin(vertical) * Math.sin(angle) * radius;
    backgroundColor.set(i % 11 === 0 ? 0xffd2a1 : i % 5 === 0 ? 0x9db8ff : 0xe4ecff);
    backgroundColors[i * 3] = backgroundColor.r;
    backgroundColors[i * 3 + 1] = backgroundColor.g;
    backgroundColors[i * 3 + 2] = backgroundColor.b;
  }
  const backgroundGeometry = new THREE.BufferGeometry();
  backgroundGeometry.setAttribute('position', new THREE.BufferAttribute(backgroundPositions, 3));
  backgroundGeometry.setAttribute('color', new THREE.BufferAttribute(backgroundColors, 3));
  const backgroundStars = new THREE.Points(backgroundGeometry, new THREE.PointsMaterial({ size: .07, vertexColors: true, transparent: true, opacity: .66, depthWrite: false }));
  scene.add(backgroundStars);

  const starGroup = new THREE.Group();
  starGroup.position.set(-4.15, .12, 0);
  starGroup.userData.partKey = 'star';
  root.add(starGroup);
  const starMaterial = new THREE.ShaderMaterial({
    uniforms: { starTime: { value: 0 }, starTint: { value: new THREE.Color(0xffd38a) } },
    vertexShader: 'varying vec3 vLocal; void main(){ vLocal=position; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0); }',
    fragmentShader: 'uniform float starTime; uniform vec3 starTint; varying vec3 vLocal; float hash31(vec3 p){ p=fract(p*0.1031); p+=dot(p,p.yzx+33.33); return fract((p.x+p.y)*p.z); } float noise3(vec3 p){ vec3 i=floor(p); vec3 f=fract(p); f=f*f*(3.0-2.0*f); return mix(mix(mix(hash31(i),hash31(i+vec3(1,0,0)),f.x),mix(hash31(i+vec3(0,1,0)),hash31(i+vec3(1,1,0)),f.x),f.y),mix(mix(hash31(i+vec3(0,0,1)),hash31(i+vec3(1,0,1)),f.x),mix(hash31(i+vec3(0,1,1)),hash31(i+vec3(1,1,1)),f.x),f.y),f.z); } float fbm(vec3 p){ float v=0.0; float a=0.5; for(int i=0;i<3;i++){ v+=a*noise3(p); p=p*2.03+vec3(4.1,2.7,5.3); a*=0.5; } return v; } void main(){ float cells=fbm(vLocal*10.0+vec3(starTime*0.02,0.0,0.0)); float fine=fbm(vLocal*27.0-vec3(0.0,starTime*0.026,0.0)); float spots=smoothstep(0.72,0.86,fbm(vLocal*5.4+vec3(8.0,3.0,starTime*0.008))); vec3 hot=mix(starTint,vec3(1.0,0.96,0.82),0.5); vec3 color=mix(starTint*0.62,hot,clamp(cells*0.95+fine*0.3,0.0,1.0)); color*=0.86+fine*0.34; color*=1.0-spots*0.4; gl_FragColor=vec4(color,1.0); }'
  });
  const starSurface = new THREE.Mesh(new THREE.SphereGeometry(.82, 52, 34), starMaterial);
  starGroup.add(starSurface);
  const atmosphereMaterial = srSubjectGlowMaterial(THREE, 0xffc46b, .55);
  const atmosphere = new THREE.Mesh(new THREE.SphereGeometry(.9, 40, 26), atmosphereMaterial);
  atmosphere.userData.ignorePick = true;
  starGroup.add(atmosphere);
  const starGlow = srSubjectGlowSprite(THREE, 0xffb347, 3.9, .25);
  starGlow.userData.ignorePick = true;
  starGroup.add(starGlow);
  const starInnerGlow = srSubjectGlowSprite(THREE, 0xffe3a1, 2.55, .2);
  starInnerGlow.userData.ignorePick = true;
  starGroup.add(starInnerGlow);
  const coronaGroup = new THREE.Group();
  starGroup.add(coronaGroup);
  const coronaMaterials = [];
  const coronaCount = reducedMotion ? 5 : 10;
  for (let i = 0; i < coronaCount; i++){
    const material = new THREE.MeshBasicMaterial({ color: i % 3 === 0 ? 0xffe6a3 : 0xff8a3d, transparent: true, opacity: .22, blending: THREE.AdditiveBlending, depthWrite: false });
    coronaMaterials.push(material);
    const loop = new THREE.Mesh(new THREE.TorusGeometry(.98 + i * .026, .011 + i * .0015, 6, 48, Math.PI * (1.15 + srRnd(i, 1811) * .45)), material);
    loop.rotation.set(srRnd(i, 1812) * Math.PI, srRnd(i, 1813) * Math.PI, srRnd(i, 1814) * Math.PI);
    loop.userData.ignorePick = true;
    coronaGroup.add(loop);
  }
  const starLight = new THREE.PointLight(0xffc46b, 1.35, 11, 2);
  starLight.position.set(0, .3, 1.4);
  starGroup.add(starLight);

  const detectorX = 3.05;
  const waveGroup = new THREE.Group();
  waveGroup.userData.partKey = 'waves';
  root.add(waveGroup);
  const beamMaterial = new THREE.MeshBasicMaterial({ color: 0x67e8f9, transparent: true, opacity: .12, blending: THREE.AdditiveBlending, depthWrite: false });
  const beam = new THREE.Mesh(new THREE.CylinderGeometry(.022, .022, 7.35, 12, 1, true), beamMaterial);
  beam.rotation.z = -Math.PI / 2;
  beam.position.set(-.55, .08, 0);
  beam.userData.ignorePick = true;
  waveGroup.add(beam);
  const waveCount = reducedMotion ? 6 : 8;
  for (let i = 0; i < waveCount; i++){
    const material = new THREE.MeshBasicMaterial({ color: 0x67e8f9, transparent: true, opacity: .45, blending: THREE.AdditiveBlending, depthWrite: false });
    const ring = new THREE.Mesh(new THREE.TorusGeometry(1, .014, 6, 64), material);
    ring.rotation.y = Math.PI / 2;
    ring.userData.ignorePick = true;
    waveGroup.add(ring);
    const haloMaterial = new THREE.MeshBasicMaterial({ color: 0x67e8f9, transparent: true, opacity: .055, blending: THREE.AdditiveBlending, depthWrite: false });
    const halo = new THREE.Mesh(new THREE.TorusGeometry(1, .048, 6, 48), haloMaterial);
    halo.rotation.y = Math.PI / 2;
    halo.userData.ignorePick = true;
    waveGroup.add(halo);
    waveRings.push({ ring, halo });
  }

  const photonCount = reducedMotion ? 18 : 36;
  const photonPositions = new Float32Array(photonCount * 3);
  const photonColors = new Float32Array(photonCount * 3);
  const photonData = [];
  for (let i = 0; i < photonCount; i++){
    photonData.push({ phase: srRnd(i, 1821), lane: (srRnd(i, 1822) - .5) * 1.1, speed: .85 + srRnd(i, 1823) * .3 });
  }
  const photonGeometry = new THREE.BufferGeometry();
  photonGeometry.setAttribute('position', new THREE.BufferAttribute(photonPositions, 3));
  photonGeometry.setAttribute('color', new THREE.BufferAttribute(photonColors, 3));
  photonGeometry.boundingSphere = new THREE.Sphere(new THREE.Vector3(0, 0, 0), 9);
  const photons = new THREE.Points(photonGeometry, new THREE.PointsMaterial({ size: .07, map: starGlow.material.map, vertexColors: true, transparent: true, opacity: .82, blending: THREE.AdditiveBlending, depthWrite: false }));
  photons.userData.ignorePick = true;
  waveGroup.add(photons);

  const motionArrow = new THREE.ArrowHelper(new THREE.Vector3(1, 0, 0), new THREE.Vector3(-2.25, -1.2, .05), 1.15, 0x67e8f9, .28, .14);
  motionArrow.line.material.transparent = true;
  motionArrow.line.material.opacity = .88;
  motionArrow.cone.material.transparent = true;
  motionArrow.cone.material.opacity = .92;
  root.add(motionArrow);
  const directionPlane = makeTextPlane(directionLabels[1][0], 2.65, .4, 39, '#a5f3fc');
  directionPlane.position.set(-1.68, -1.66, .08);
  root.add(directionPlane);

  const spectrumGroup = new THREE.Group();
  spectrumGroup.position.set(detectorX, .02, 0);
  spectrumGroup.rotation.y = -.16;
  spectrumGroup.userData.partKey = 'lines';
  root.add(spectrumGroup);
  const backingMaterial = new THREE.MeshStandardMaterial({ color: 0x080d1b, roughness: .42, metalness: .58, emissive: 0x0b2035, emissiveIntensity: .32 });
  const screenBacking = new THREE.Mesh(new THREE.BoxGeometry(4.86, 2.34, .18), backingMaterial);
  screenBacking.position.z = -.12;
  spectrumGroup.add(screenBacking);
  const frameMaterial = new THREE.MeshStandardMaterial({ color: 0x24344d, roughness: .25, metalness: .82, emissive: 0x0e7490, emissiveIntensity: .24 });
  [
    [4.98, .06, 0, 1.17], [4.98, .06, 0, -1.17],
    [.06, 2.34, -2.46, 0], [.06, 2.34, 2.46, 0]
  ].forEach(([width, height, x, y]) => {
    const rail = new THREE.Mesh(new THREE.BoxGeometry(width, height, .12), frameMaterial);
    rail.position.set(x, y, -.015);
    spectrumGroup.add(rail);
  });
  const footMaterial = new THREE.MeshStandardMaterial({ color: 0x172033, roughness: .32, metalness: .82 });
  [-1.55, 1.55].forEach(x => {
    const foot = new THREE.Mesh(new THREE.CylinderGeometry(.045, .06, .5, 14), footMaterial);
    foot.position.set(x, -1.47, -.02);
    spectrumGroup.add(foot);
    const pad = new THREE.Mesh(new THREE.CylinderGeometry(.22, .27, .07, 24), footMaterial);
    pad.position.set(x, -1.73, -.02);
    spectrumGroup.add(pad);
  });

  function makeSpectrumBand(){
    const canvas = document.createElement('canvas');
    canvas.width = 1024;
    canvas.height = 256;
    const texture = new THREE.CanvasTexture(canvas);
    texture.encoding = THREE.sRGBEncoding;
    texture.minFilter = THREE.LinearFilter;
    texture.magFilter = THREE.LinearFilter;
    const material = new THREE.ShaderMaterial({
      uniforms: { spectrumMap: { value: texture }, spectrumScan: { value: .2 }, spectrumBrightness: { value: .76 } },
      vertexShader: 'varying vec2 vUv; void main(){ vUv=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0); }',
      fragmentShader: 'uniform sampler2D spectrumMap; uniform float spectrumScan; uniform float spectrumBrightness; varying vec2 vUv; void main(){ vec3 color=texture2D(spectrumMap,vUv).rgb; float scan=exp(-pow((vUv.x-spectrumScan)*30.0,2.0)); float edge=smoothstep(0.0,0.018,vUv.x)*smoothstep(0.0,0.018,1.0-vUv.x); color*=spectrumBrightness*(0.94+scan*0.18); color+=vec3(0.5,0.8,1.0)*scan*0.08; gl_FragColor=vec4(color,edge); }',
      transparent: true,
      side: THREE.DoubleSide,
      depthWrite: true
    });
    return { canvas, texture, material };
  }

  function drawSpectrumBand(band, observed){
    const context = band.canvas.getContext('2d');
    const gradient = context.createLinearGradient(0, 0, 1024, 0);
    gradient.addColorStop(0, '#180a35');
    gradient.addColorStop(.114, '#5b21b6');
    gradient.addColorStop(.2, '#2563eb');
    gradient.addColorStop(.257, '#06b6d4');
    gradient.addColorStop(.3, '#22c55e');
    gradient.addColorStop(.386, '#facc15');
    gradient.addColorStop(.457, '#f97316');
    gradient.addColorStop(.543, '#dc2626');
    gradient.addColorStop(1, '#3f071f');
    context.clearRect(0, 0, 1024, 256);
    context.fillStyle = gradient;
    context.fillRect(0, 0, 1024, 256);
    const shade = context.createLinearGradient(0, 0, 0, 256);
    shade.addColorStop(0, 'rgba(255,255,255,.18)');
    shade.addColorStop(.48, 'rgba(255,255,255,0)');
    shade.addColorStop(1, 'rgba(0,0,0,.28)');
    context.fillStyle = shade;
    context.fillRect(0, 0, 1024, 256);
    context.fillStyle = 'rgba(255,255,255,.035)';
    for (let y = 0; y < 256; y += 4) context.fillRect(0, y, 1024, 1);
    lineRatios.forEach((ratio, index) => {
      const wavelength = restWavelength * ratio * (observed ? 1 + redshift : 1);
      const x = (wavelength - 300) / 700 * 1024 + (observed ? visualLineShift : 0);
      if (x < -12 || x > 1036) return;
      const lineWidth = index === 2 ? 7 : 4;
      const tint = `#${wavelengthColor(wavelength).getHexString()}`;
      context.shadowColor = tint;
      context.shadowBlur = index === 2 ? 12 : 6;
      context.fillStyle = 'rgba(1,4,12,.9)';
      context.fillRect(x - lineWidth, 0, lineWidth * 2, 256);
      context.shadowBlur = 0;
      context.fillStyle = index === 2 ? 'rgba(255,255,255,.26)' : 'rgba(255,255,255,.12)';
      context.fillRect(x - lineWidth - 1, 0, 1, 256);
      context.fillRect(x + lineWidth, 0, 1, 256);
    });
    if (observed){
      const ghostX = (restWavelength - 300) / 700 * 1024;
      context.setLineDash([8, 8]);
      context.strokeStyle = 'rgba(165,243,252,.68)';
      context.lineWidth = 2;
      context.beginPath();
      context.moveTo(ghostX, 0);
      context.lineTo(ghostX, 256);
      context.stroke();
      context.setLineDash([]);
    }
    band.texture.needsUpdate = true;
  }

  const restBand = makeSpectrumBand();
  const observedBand = makeSpectrumBand();
  const restScreen = new THREE.Mesh(new THREE.PlaneGeometry(4.42, .56), restBand.material);
  restScreen.position.set(0, .43, .025);
  spectrumGroup.add(restScreen);
  const observedScreen = new THREE.Mesh(new THREE.PlaneGeometry(4.42, .56), observedBand.material);
  observedScreen.position.set(0, -.4, .025);
  spectrumGroup.add(observedScreen);
  addLocalizedPlane(spectrumGroup, restText, 2.45, .31, -1.76, .87, .05, 35, '#cbd5e1');
  addLocalizedPlane(spectrumGroup, observedText, 2.65, .31, -1.62, .04, .05, 35, '#cbd5e1');
  const scalePlane = makeTextPlane('300        500        700        900 nm', 3.9, .28, 32, '#94a3b8');
  scalePlane.position.set(0, -1.02, .05);
  spectrumGroup.add(scalePlane);
  drawSpectrumBand(restBand, false);
  drawSpectrumBand(observedBand, true);

  function makePanel(){
    const canvas = document.createElement('canvas');
    canvas.width = 1024;
    canvas.height = 640;
    const texture = new THREE.CanvasTexture(canvas);
    texture.minFilter = THREE.LinearFilter;
    texture.encoding = THREE.sRGBEncoding;
    const sprite = new THREE.Sprite(new THREE.SpriteMaterial({ map: texture, transparent: true, opacity: .98, depthWrite: false, depthTest: false }));
    sprite.scale.set(3.8, 2.375, 1);
    sprite.renderOrder = 10;
    sprite.userData.ignorePick = true;
    sprite.userData.setContent = (lang, progress, selected) => {
      const context = canvas.getContext('2d');
      const accent = directionIndex === 0 ? '#67e8f9' : directionIndex === 1 ? '#fb7185' : '#c4b5fd';
      const gradient = context.createLinearGradient(0, 0, 1024, 640);
      gradient.addColorStop(0, 'rgba(5,12,27,.98)');
      gradient.addColorStop(1, 'rgba(18,20,43,.97)');
      context.clearRect(0, 0, 1024, 640);
      context.fillStyle = gradient;
      context.beginPath();
      context.roundRect(10, 10, 1004, 620, 34);
      context.fill();
      context.strokeStyle = accent;
      context.globalAlpha = .5;
      context.lineWidth = 3;
      context.stroke();
      context.globalAlpha = 1;
      context.textAlign = 'left';
      context.textBaseline = 'middle';
      context.fillStyle = '#f8fafc';
      context.font = '700 46px "Noto Sans SC","Noto Sans JP","Noto Sans KR","Yu Gothic",Arial,sans-serif';
      context.fillText(panelTitle[lang], 56, 66, 700);
      context.fillStyle = `${accent}22`;
      context.beginPath();
      context.roundRect(56, 105, 912, 58, 16);
      context.fill();
      context.fillStyle = accent;
      context.font = '700 30px "Noto Sans SC","Noto Sans JP","Noto Sans KR","Yu Gothic",Arial,sans-serif';
      context.fillText(directionLabels[directionIndex][lang], 78, 136, 868);
      const velocityText = `${radialVelocity > 0 ? '+' : ''}${radialVelocity.toFixed(0)} km/s`;
      const shiftText = `${wavelengthShift > 0 ? '+' : ''}${wavelengthShift.toFixed(3)} nm`;
      const values = [velocityText, `${restWavelength.toFixed(0)} nm`, `${observedWavelength.toFixed(2)} nm`, redshift.toFixed(6), shiftText];
      const colors = [accent, '#fbbf24', '#67e8f9', '#c4b5fd', '#fb923c'];
      for (let i = 0; i < 5; i++){
        const y = 207 + i * 65;
        if (i === selected){
          context.fillStyle = 'rgba(148,163,184,.09)';
          context.beginPath();
          context.roundRect(52, y - 28, 920, 56, 14);
          context.fill();
        }
        context.fillStyle = colors[i];
        context.font = '600 27px "Noto Sans SC","Noto Sans JP","Noto Sans KR","Yu Gothic",Arial,sans-serif';
        context.fillText(rowLabels[i][lang], 66, y, 540);
        context.textAlign = 'right';
        context.fillStyle = '#f8fafc';
        context.font = '700 33px "Noto Sans SC","Noto Sans JP","Noto Sans KR","Yu Gothic",Arial,sans-serif';
        context.fillText(values[i], 954, y);
        context.textAlign = 'left';
      }
      context.fillStyle = 'rgba(103,232,249,.09)';
      context.beginPath();
      context.roundRect(56, 524, 912, 42, 13);
      context.fill();
      context.fillStyle = '#a5f3fc';
      context.font = '600 26px Arial,sans-serif';
      context.textAlign = 'center';
      context.fillText(formulaText, 512, 547);
      context.textAlign = 'left';
      context.fillStyle = '#94a3b8';
      context.font = '500 18px "Noto Sans SC","Noto Sans JP","Noto Sans KR","Yu Gothic",Arial,sans-serif';
      context.fillText(noteLabel[lang], 60, 592, 910);
      context.fillStyle = 'rgba(255,255,255,.12)';
      context.fillRect(58, 619, 908, 4);
      context.fillStyle = accent;
      context.fillRect(58, 619, 908 * clamp(progress, 0, 1), 4);
      texture.needsUpdate = true;
    };
    return sprite;
  }

  const panelGroup = new THREE.Group();
  camera.add(panelGroup);
  const diagramPanel = makePanel();
  panelGroup.add(diagramPanel);

  const labels = () => [
    { key: 'star', point: starGroup.localToWorld(new THREE.Vector3(0, 1.18, 0)), label: ['Sao chuyển động', 'Moving star', '运动恒星', '移動する恒星', '운동하는 항성', 'Étoile en mouvement'] },
    { key: 'waves', point: new THREE.Vector3(-.25, 1.2, 0), label: ['Sóng ánh sáng', 'Light waves', '光波', '光波', '빛 파동', 'Ondes lumineuses'] },
    { key: 'lines', point: spectrumGroup.localToWorld(new THREE.Vector3(0, 1.32, 0)), label: ['Vạch quang phổ dịch chuyển', 'Shifted spectral lines', '移动后的谱线', 'シフトしたスペクトル線', '편이된 스펙트럼 선', 'Raies spectrales décalées'] }
  ];

  function update(time, state, delta, controls){
    const t = srNum(state.visualTime, time * .001);
    const motionTime = reducedMotion ? 0 : t;
    const values = state.displayParams || state.params || [];
    radialVelocity = clamp(srNum(values[0], 50), -300, 300);
    restWavelength = clamp(srNum(values[1], 500), 300, 1000);
    redshift = radialVelocity / 299792.458;
    observedWavelength = restWavelength * (1 + redshift);
    wavelengthShift = restWavelength * redshift;
    visualSpacing = 1 + clamp(redshift * 260, -.28, .28);
    visualLineShift = clamp(redshift * 80000, -42, 42);
    directionIndex = radialVelocity > .5 ? 1 : radialVelocity < -.5 ? 0 : 2;
    const progress = clamp(srNum(state.progress, 0), 0, 1);

    wavelengthColor(observedWavelength, waveTint);
    wavelengthColor(restWavelength, starTint).lerp(warmWhite, .58);
    starMaterial.uniforms.starTime.value = motionTime;
    starMaterial.uniforms.starTint.value.copy(starTint);
    starGlow.material.color.copy(starTint);
    starInnerGlow.material.color.copy(starTint).lerp(pureWhite, .3);
    atmosphereMaterial.uniforms.glowColor.value.copy(starTint);
    starLight.color.copy(starTint);
    coronaMaterials.forEach(material => material.color.copy(starTint).lerp(coronaOrange, .28));
    starGroup.position.x = -4.15 - radialVelocity / 300 * .4;
    starGroup.position.y = .12 + (reducedMotion ? 0 : Math.sin(t * .62) * .035);
    starSurface.rotation.y = motionTime * .12;
    starGlow.scale.setScalar(3.9 * (reducedMotion ? 1 : 1 + Math.sin(t * 1.25) * .028));
    starInnerGlow.scale.setScalar(2.55 * (reducedMotion ? 1 : 1 + Math.sin(t * 1.7 + 1) * .035));
    coronaGroup.rotation.z = motionTime * .035;

    const wavePhase = reducedMotion ? .13 : t * .145;
    waveRings.forEach(({ ring, halo }, index) => {
      const phase = srFract(wavePhase + index / waveCount);
      const x = starGroup.position.x + phase * (detectorX - starGroup.position.x) * visualSpacing;
      const radius = .48 + phase * .92;
      const endFade = clamp((detectorX - x + .2) / .42, 0, 1);
      const startFade = clamp(phase / .065, 0, 1);
      const fade = startFade * endFade;
      ring.position.set(x, .08, 0);
      halo.position.copy(ring.position);
      ring.scale.setScalar(radius);
      halo.scale.setScalar(radius);
      ring.material.color.copy(waveTint).lerp(pureWhite, .12 + phase * .18);
      halo.material.color.copy(ring.material.color);
      ring.material.opacity = (.16 + phase * .46) * fade;
      halo.material.opacity = .065 * fade;
    });
    beamMaterial.color.copy(waveTint);
    beamMaterial.opacity = .08 + Math.abs(redshift) * 24;
    for (let i = 0; i < photonCount; i++){
      const data = photonData[i];
      const phase = srFract((reducedMotion ? .2 : t * .19 * data.speed) + data.phase);
      const x = starGroup.position.x + phase * (detectorX - starGroup.position.x) * visualSpacing;
      const fade = clamp((detectorX - x + .2) / .5, 0, 1) * clamp(phase / .08, 0, 1);
      photonPositions[i * 3] = x;
      photonPositions[i * 3 + 1] = .08 + Math.sin(phase * Math.PI * 3 + data.lane * 4) * (.12 + phase * .26);
      photonPositions[i * 3 + 2] = data.lane * (.45 + phase * .55);
      scratchColor.copy(waveTint).multiplyScalar(.35 + fade * .8);
      photonColors[i * 3] = scratchColor.r;
      photonColors[i * 3 + 1] = scratchColor.g;
      photonColors[i * 3 + 2] = scratchColor.b;
    }
    photonGeometry.attributes.position.needsUpdate = true;
    photonGeometry.attributes.color.needsUpdate = true;

    motionArrow.setColor(directionColors[directionIndex]);
    motionArrow.setDirection(arrowDirection.set(directionIndex === 0 ? 1 : -1, 0, 0));
    motionArrow.setLength(.55 + Math.abs(radialVelocity) / 300 * .95, .24, .13);
    motionArrow.visible = directionIndex !== 2;
    directionPlane.material.color.copy(directionColors[directionIndex]);

    const nextSpectrumKey = `${restWavelength.toFixed(2)}|${radialVelocity.toFixed(1)}`;
    if (nextSpectrumKey !== spectrumKey){
      spectrumKey = nextSpectrumKey;
      drawSpectrumBand(restBand, false);
      drawSpectrumBand(observedBand, true);
    }
    const scan = srFract(motionTime * .085 + .18);
    restBand.material.uniforms.spectrumScan.value = scan;
    observedBand.material.uniforms.spectrumScan.value = srFract(scan + .12);

    const language = state.language || 'vi';
    const lang = languageIndex[language] ?? 0;
    if (language !== languageKey){
      languageKey = language;
      textPlanes.forEach(item => item.plane.userData.setText(item.values[lang]));
    }
    const nextDirectionKey = `${lang}|${directionIndex}`;
    if (nextDirectionKey !== directionKey){
      directionKey = nextDirectionKey;
      directionPlane.userData.setText(directionLabels[directionIndex][lang]);
    }
    const selected = state.selectedComponent === 'star' ? 0 : state.selectedComponent === 'waves' ? 4 : state.selectedComponent === 'lines' ? 2 : -1;
    const nextHudKey = `${language}|${radialVelocity.toFixed(0)}|${restWavelength.toFixed(0)}|${observedWavelength.toFixed(2)}|${redshift.toFixed(6)}|${wavelengthShift.toFixed(3)}|${directionIndex}|${Math.round(progress * 140)}|${selected}`;
    if (nextHudKey !== hudKey){
      hudKey = nextHudKey;
      diagramPanel.userData.setContent(lang, progress, selected);
    }

    const aspect = camera.aspect || 1;
    const compact = aspect < 1.32;
    const narrow = aspect < 1;
    const responsiveFit = aspect < .82 ? 1.26 : compact ? 1.06 : 1;
    const focusTarget = state.componentFocus ? 1 : 0;
    focusBlend += (focusTarget - focusBlend) * (1 - Math.exp(-Math.max(0, delta) / 140));
    root.scale.setScalar((narrow ? .62 : compact ? .76 : .9) * (1 - focusBlend * .05));
    root.position.set(narrow ? 0 : compact ? -.45 : -1.75, narrow ? -1.55 : compact ? -.58 : .02 + (reducedMotion ? 0 : Math.sin(t * .22) * .018), 0);
    panelGroup.scale.setScalar((narrow ? 1.22 : compact ? .55 : aspect < 1.5 ? .61 : .66) * (1 - focusBlend * .2));
    panelGroup.position.set(narrow ? 0 : compact ? 0 : 3.5 * (1 - focusBlend * .5), narrow ? 1.05 : compact ? 2.55 : .06, -8.4);
    diagramPanel.material.opacity = .98 * (1 - focusBlend * .44);
    srSubjectCamera(THREE, camera, controls, (compact ? 13.4 : 14.1) * controls.zoom * responsiveFit * (state.componentFocus ? .94 : 1));
    camera.updateMatrixWorld(true);
    root.updateMatrixWorld(true);
    backgroundStars.rotation.y = motionTime * .0012;
    highlighter.update();
  }

  return {
    scene, camera, renderer, update, labels,
    pick: (clientX, clientY) => srPickSubjectObject(THREE, camera, renderer, root, clientX, clientY),
    setHighlight: key => highlighter.set(key),
    dispose: () => srDisposeSubjectScene(scene)
  };
}

function srBuildEclipsesScene(THREE, lesson, sim){
  const scene = new THREE.Scene();
  scene.background = new THREE.Color(0x02040b);
  const camera = new THREE.PerspectiveCamera(42, 1, .1, 160);
  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: false, powerPreference: 'high-performance' });
  renderer.setPixelRatio(Math.min(2, window.devicePixelRatio || 1));
  renderer.outputEncoding = THREE.sRGBEncoding;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.2;
  const root = new THREE.Group();
  scene.add(root, camera);
  const highlighter = srSubjectHighlighter(THREE, scene, root);
  const reducedMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches || false;
  const languageIndex = { vi: 0, en: 1, zh: 2, ja: 3, ko: 4, fr: 5 };
  const panelTitle = ['Góc nhìn người quan sát', 'Observer view', '观测者视角', '観測者の視点', '관측자 시점', 'Point de vue de l’observateur'];
  const rowLabels = [
    ['Diện tích Mặt Trời bị che', 'Solar area obscured', '被遮挡的太阳面积', '隠れた太陽の面積', '가려진 태양 면적', 'Surface solaire occultée'],
    ['Ánh sáng Mặt Trời còn lại', 'Remaining sunlight', '剩余太阳光', '残存する太陽光', '남은 햇빛', 'Lumière solaire restante'],
    ['Thời lượng nhật thực giữa tâm', 'Central eclipse duration', '中心食持续时间', '中心食の持続時間', '중심 일식 지속 시간', 'Durée de l’éclipse centrale']
  ];
  const modeLabels = [
    ['Nhật thực Mặt Trời', 'Solar eclipse', '日食', '日食', '일식', 'Éclipse solaire'],
    ['Nguyệt thực', 'Lunar eclipse', '月食', '月食', '월식', 'Éclipse lunaire'],
    ['Mặt Trăng trên quỹ đạo', 'Moon along its orbit', '月球位于轨道上', '月が軌道上', '달이 궤도 위', 'Lune sur son orbite']
  ];
  const noteLabel = ['Mô hình đĩa tròn · không theo tỷ lệ', 'Circular-disc model · not to scale', '圆盘模型 · 不按比例', '円盤モデル · 縮尺なし', '원반 모델 · 축척 아님', 'Modèle de disques · hors échelle'];
  const solarLabel = ['Nhật thực', 'Solar', '日食', '日食', '일식', 'Solaire'];
  const lunarLabel = ['Nguyệt thực', 'Lunar', '月食', '月食', '월식', 'Lunaire'];
  const sunPosition = new THREE.Vector3(-5.4, 0, 0);
  const sunRadius = 1.42;
  const earthRadius = .84;
  const moonRadius = .255;
  const orbitRadius = 3.2;
  const yAxis = new THREE.Vector3(0, 1, 0);
  const moonDirection = new THREE.Vector3();
  const scratch = new THREE.Vector3();
  let focusBlend = 0;
  let hudKey = '';
  let valueKey = '';
  let orbitAngle = Math.PI;
  let modeIndex = 0;
  let lunarBlend = 0;
  let solarBlend = 1;
  let obscured = 0;
  let remaining = 100;
  let duration = 0;

  scene.add(new THREE.HemisphereLight(0xffedcf, 0x101831, .62));
  const fillLight = new THREE.DirectionalLight(0x8fb7ff, .34);
  fillLight.position.set(4, 6, 8);
  scene.add(fillLight);
  const sunLight = new THREE.PointLight(0xffc46b, 2.7, 24, 2);
  sunLight.position.copy(sunPosition);
  root.add(sunLight);

  const nebulaWarm = srSubjectGlowSprite(THREE, 0x713117, 38, .12);
  nebulaWarm.position.set(-18, 10, -54);
  nebulaWarm.material.depthTest = false;
  nebulaWarm.renderOrder = -10;
  camera.add(nebulaWarm);
  const nebulaCool = srSubjectGlowSprite(THREE, 0x243f79, 42, .1);
  nebulaCool.position.set(18, -10, -56);
  nebulaCool.material.depthTest = false;
  nebulaCool.renderOrder = -9;
  camera.add(nebulaCool);

  const starCount = reducedMotion ? 260 : 520;
  const starPositions = new Float32Array(starCount * 3);
  const starColors = new Float32Array(starCount * 3);
  const starColor = new THREE.Color();
  for (let i = 0; i < starCount; i++){
    const radius = 30 + srRnd(i, 901) * 46;
    const angle = srRnd(i, 902) * Math.PI * 2;
    const vertical = Math.acos(2 * srRnd(i, 903) - 1);
    starPositions[i * 3] = Math.sin(vertical) * Math.cos(angle) * radius;
    starPositions[i * 3 + 1] = Math.cos(vertical) * radius;
    starPositions[i * 3 + 2] = Math.sin(vertical) * Math.sin(angle) * radius;
    starColor.set(i % 9 === 0 ? 0xffd39a : i % 4 === 0 ? 0x9db8ff : 0xe4ecff);
    starColors[i * 3] = starColor.r;
    starColors[i * 3 + 1] = starColor.g;
    starColors[i * 3 + 2] = starColor.b;
  }
  const starGeometry = new THREE.BufferGeometry();
  starGeometry.setAttribute('position', new THREE.BufferAttribute(starPositions, 3));
  starGeometry.setAttribute('color', new THREE.BufferAttribute(starColors, 3));
  const stars = new THREE.Points(starGeometry, new THREE.PointsMaterial({ size: .065, vertexColors: true, transparent: true, opacity: .66, depthWrite: false }));
  scene.add(stars);

  const sunGroup = new THREE.Group();
  sunGroup.position.copy(sunPosition);
  sunGroup.userData.partKey = 'sun';
  root.add(sunGroup);
  const sunMaterial = new THREE.ShaderMaterial({
    uniforms: { eclipseTime: { value: 0 } },
    vertexShader: 'varying vec3 vLocal; varying vec3 vNormal; varying vec3 vView; void main(){ vLocal=position; vNormal=normalize(normalMatrix*normal); vec4 mv=modelViewMatrix*vec4(position,1.0); vView=-mv.xyz; gl_Position=projectionMatrix*mv; }',
    fragmentShader: 'uniform float eclipseTime; varying vec3 vLocal; varying vec3 vNormal; varying vec3 vView; float hash31(vec3 p){ p=fract(p*0.1031); p+=dot(p,p.yzx+33.33); return fract((p.x+p.y)*p.z); } float noise3(vec3 p){ vec3 i=floor(p); vec3 f=fract(p); f=f*f*(3.0-2.0*f); return mix(mix(mix(hash31(i),hash31(i+vec3(1,0,0)),f.x),mix(hash31(i+vec3(0,1,0)),hash31(i+vec3(1,1,0)),f.x),f.y),mix(mix(hash31(i+vec3(0,0,1)),hash31(i+vec3(1,0,1)),f.x),mix(hash31(i+vec3(0,1,1)),hash31(i+vec3(1,1,1)),f.x),f.y),f.z); } float fbm(vec3 p){ float v=0.0; float a=0.5; for(int i=0;i<4;i++){ v+=a*noise3(p); p=p*2.04+vec3(4.1,2.7,5.3); a*=0.5; } return v; } void main(){ float cells=fbm(vLocal*10.0+vec3(eclipseTime*0.018,0.0,0.0)); float fine=fbm(vLocal*26.0-vec3(0.0,eclipseTime*0.024,0.0)); float spots=smoothstep(0.73,0.88,fbm(vLocal*5.2+vec3(8.0,3.0,eclipseTime*0.006))); float rim=pow(1.0-abs(dot(normalize(vNormal),normalize(vView))),2.0); vec3 color=mix(vec3(1.0,0.38,0.035),vec3(1.0,0.86,0.42),clamp(cells*0.9+fine*0.32,0.0,1.0)); color*=0.86+fine*0.36; color*=1.0-spots*0.42; color+=vec3(1.0,0.42,0.08)*rim*0.32; gl_FragColor=vec4(color,1.0); }'
  });
  const sunSurface = new THREE.Mesh(new THREE.SphereGeometry(sunRadius, 56, 38), sunMaterial);
  sunGroup.add(sunSurface);
  const sunGlow = srSubjectGlowSprite(THREE, 0xff8b2c, 6.4, .2);
  sunGlow.userData.ignorePick = true;
  sunGroup.add(sunGlow);
  const sunInnerGlow = srSubjectGlowSprite(THREE, 0xffd56b, 4.4, .22);
  sunInnerGlow.userData.ignorePick = true;
  sunGroup.add(sunInnerGlow);
  const coronaLoops = new THREE.Group();
  sunGroup.add(coronaLoops);
  const coronaCount = reducedMotion ? 7 : 15;
  for (let i = 0; i < coronaCount; i++){
    const angle = i / coronaCount * Math.PI * 2 + srRnd(i, 911) * .3;
    const radial = new THREE.Vector3(Math.cos(angle), Math.sin(angle), (srRnd(i, 912) - .5) * .7).normalize();
    const lift = .22 + srRnd(i, 913) * .42;
    const curve = new THREE.CatmullRomCurve3([
      radial.clone().multiplyScalar(sunRadius * .96),
      radial.clone().multiplyScalar(sunRadius * 1.18).add(new THREE.Vector3(0, lift * .35, 0)),
      radial.clone().multiplyScalar(sunRadius * 1.38).add(new THREE.Vector3(0, lift, 0)),
      radial.clone().multiplyScalar(sunRadius * 1.12).add(new THREE.Vector3(0, lift * 1.5, 0)),
      radial.clone().multiplyScalar(sunRadius * .99)
    ]);
    const line = new THREE.Line(new THREE.BufferGeometry().setFromPoints(curve.getPoints(30)), new THREE.LineBasicMaterial({ color: i % 3 === 0 ? 0xffe6a3 : 0xff7a32, transparent: true, opacity: .32, blending: THREE.AdditiveBlending, depthWrite: false }));
    line.userData.ignorePick = true;
    coronaLoops.add(line);
  }

  const earthGroup = new THREE.Group();
  earthGroup.userData.partKey = 'earth';
  root.add(earthGroup);
  const earthMaterial = new THREE.ShaderMaterial({
    uniforms: { planetTime: { value: 0 }, lightPosition: { value: sunPosition.clone() } },
    vertexShader: 'varying vec3 vLocal; varying vec3 vWorldNormal; varying vec3 vWorldPosition; void main(){ vLocal=normalize(position); vWorldNormal=normalize(mat3(modelMatrix)*normal); vec4 world=modelMatrix*vec4(position,1.0); vWorldPosition=world.xyz; gl_Position=projectionMatrix*viewMatrix*world; }',
    fragmentShader: 'uniform float planetTime; uniform vec3 lightPosition; varying vec3 vLocal; varying vec3 vWorldNormal; varying vec3 vWorldPosition; float hash31(vec3 p){ p=fract(p*0.1031); p+=dot(p,p.yzx+33.33); return fract((p.x+p.y)*p.z); } float noise3(vec3 p){ vec3 i=floor(p); vec3 f=fract(p); f=f*f*(3.0-2.0*f); return mix(mix(mix(hash31(i),hash31(i+vec3(1,0,0)),f.x),mix(hash31(i+vec3(0,1,0)),hash31(i+vec3(1,1,0)),f.x),f.y),mix(mix(hash31(i+vec3(0,0,1)),hash31(i+vec3(1,0,1)),f.x),mix(hash31(i+vec3(0,1,1)),hash31(i+vec3(1,1,1)),f.x),f.y),f.z); } float fbm(vec3 p){ float v=0.0; float a=0.5; for(int i=0;i<4;i++){ v+=a*noise3(p); p=p*2.03+vec3(4.1,2.7,5.3); a*=0.5; } return v; } void main(){ vec3 n=normalize(vLocal); float broad=fbm(n*3.2+vec3(2.4,7.1,1.8)); float detail=fbm(n*10.0+vec3(8.2,1.3,4.6)); float land=smoothstep(0.49,0.57,broad+(detail-0.5)*0.12); float ice=smoothstep(0.8,0.95,abs(n.y)+(detail-0.5)*0.08); vec3 ocean=mix(vec3(0.008,0.08,0.22),vec3(0.015,0.34,0.56),clamp(broad*1.25,0.0,1.0)); vec3 ground=mix(vec3(0.09,0.27,0.12),vec3(0.55,0.47,0.24),clamp(detail*1.25,0.0,1.0)); vec3 base=mix(ocean,ground,land); base=mix(base,vec3(0.87,0.94,0.98),ice); float clouds=smoothstep(0.59,0.74,fbm(n*7.5+vec3(planetTime*0.014,0.0,0.0))); base=mix(base,vec3(0.93,0.97,1.0),clouds*0.72); vec3 normal=normalize(vWorldNormal); vec3 lightDir=normalize(lightPosition-vWorldPosition); vec3 viewDir=normalize(cameraPosition-vWorldPosition); float facing=max(dot(normal,lightDir),0.0); vec3 color=base*(0.13+facing*0.96); float spec=pow(max(dot(normal,normalize(lightDir+viewDir)),0.0),46.0)*(1.0-land)*(1.0-clouds)*facing; color+=vec3(0.62,0.86,1.0)*spec*0.5; float rim=pow(1.0-max(dot(normal,viewDir),0.0),3.0); color+=vec3(0.1,0.42,1.0)*rim*(0.16+facing*0.5); gl_FragColor=vec4(color,1.0); }'
  });
  const earthSurface = new THREE.Mesh(new THREE.SphereGeometry(earthRadius, 56, 36), earthMaterial);
  earthGroup.add(earthSurface);
  const atmosphere = new THREE.Mesh(new THREE.SphereGeometry(earthRadius * 1.055, 44, 28), srSubjectGlowMaterial(THREE, 0x4aa8ff, .62));
  atmosphere.userData.ignorePick = true;
  earthGroup.add(atmosphere);
  const earthGlow = srSubjectGlowSprite(THREE, 0x2563eb, 3.7, .16);
  earthGlow.userData.ignorePick = true;
  earthGroup.add(earthGlow);

  function makeMoonTexture(){
    const canvas = document.createElement('canvas');
    canvas.width = 512;
    canvas.height = 256;
    const context = canvas.getContext('2d');
    const image = context.createImageData(canvas.width, canvas.height);
    for (let i = 0; i < image.data.length; i += 4){
      const value = 145 + Math.floor(srRnd(i, 921) * 48);
      image.data[i] = value;
      image.data[i + 1] = value + Math.floor(srRnd(i, 922) * 5);
      image.data[i + 2] = value + Math.floor(srRnd(i, 923) * 8);
      image.data[i + 3] = 255;
    }
    context.putImageData(image, 0, 0);
    for (let i = 0; i < 125; i++){
      const x = srRnd(i, 924) * 512;
      const y = srRnd(i, 925) * 256;
      const radius = 2 + Math.pow(srRnd(i, 926), 2) * 17;
      const gradient = context.createRadialGradient(x - radius * .2, y - radius * .2, 0, x, y, radius);
      gradient.addColorStop(0, 'rgba(70,76,88,.5)');
      gradient.addColorStop(.7, 'rgba(108,114,126,.3)');
      gradient.addColorStop(.88, 'rgba(224,230,238,.36)');
      gradient.addColorStop(1, 'rgba(160,168,180,0)');
      context.fillStyle = gradient;
      context.beginPath();
      context.arc(x, y, radius, 0, Math.PI * 2);
      context.fill();
    }
    const texture = new THREE.CanvasTexture(canvas);
    texture.encoding = THREE.sRGBEncoding;
    texture.wrapS = THREE.RepeatWrapping;
    return texture;
  }

  const moonTexture = makeMoonTexture();
  const moonGroup = new THREE.Group();
  moonGroup.userData.partKey = 'moon';
  root.add(moonGroup);
  const moonMaterial = new THREE.MeshStandardMaterial({ map: moonTexture, bumpMap: moonTexture, bumpScale: .022, color: 0xe5e7eb, roughness: .94, metalness: .01, emissive: 0x7f1d1d, emissiveIntensity: 0 });
  const moonSurface = new THREE.Mesh(new THREE.SphereGeometry(moonRadius, 44, 28), moonMaterial);
  moonGroup.add(moonSurface);
  const moonGlow = srSubjectGlowSprite(THREE, 0x93c5fd, 1.35, .13);
  moonGlow.userData.ignorePick = true;
  moonGroup.add(moonGlow);

  const orbitCount = reducedMotion ? 128 : 192;
  const orbitPositions = new Float32Array((orbitCount + 1) * 3);
  const orbitGeometry = new THREE.BufferGeometry();
  orbitGeometry.setAttribute('position', new THREE.BufferAttribute(orbitPositions, 3));
  orbitGeometry.boundingSphere = new THREE.Sphere(new THREE.Vector3(), 8);
  for (let i = 0; i <= orbitCount; i++){
    const angle = i / orbitCount * Math.PI * 2;
    orbitPositions[i * 3] = Math.cos(angle) * orbitRadius;
    orbitPositions[i * 3 + 1] = Math.sin(angle) * orbitRadius;
    orbitPositions[i * 3 + 2] = 0;
  }
  const orbitLine = new THREE.Line(orbitGeometry, new THREE.LineDashedMaterial({ color: 0x7dd3fc, transparent: true, opacity: .3, dashSize: .12, gapSize: .1, depthWrite: false }));
  orbitLine.computeLineDistances();
  orbitLine.userData.ignorePick = true;
  root.add(orbitLine);

  const trailCount = reducedMotion ? 22 : 38;
  const trailPositions = new Float32Array(trailCount * 3);
  const trailColors = new Float32Array(trailCount * 3);
  const trailBright = new THREE.Color(0xc4b5fd);
  const trailDim = new THREE.Color(0x0b1730);
  for (let i = 0; i < trailCount; i++){
    const tint = trailDim.clone().lerp(trailBright, Math.pow(i / (trailCount - 1), 1.6));
    trailColors[i * 3] = tint.r;
    trailColors[i * 3 + 1] = tint.g;
    trailColors[i * 3 + 2] = tint.b;
  }
  const trailGeometry = new THREE.BufferGeometry();
  trailGeometry.setAttribute('position', new THREE.BufferAttribute(trailPositions, 3));
  trailGeometry.setAttribute('color', new THREE.BufferAttribute(trailColors, 3));
  trailGeometry.boundingSphere = new THREE.Sphere(new THREE.Vector3(), 8);
  const orbitTrail = new THREE.Line(trailGeometry, new THREE.LineBasicMaterial({ vertexColors: true, transparent: true, opacity: .9, blending: THREE.AdditiveBlending, depthWrite: false }));
  orbitTrail.frustumCulled = false;
  orbitTrail.userData.ignorePick = true;
  root.add(orbitTrail);

  const umbraLength = 8.2;
  const umbraMaterial = new THREE.MeshBasicMaterial({ color: 0x01030a, transparent: true, opacity: .42, side: THREE.DoubleSide, depthWrite: false });
  const earthUmbra = new THREE.Mesh(new THREE.CylinderGeometry(.025, earthRadius * 1.015, umbraLength, 48, 1, true), umbraMaterial);
  earthUmbra.rotation.z = -Math.PI / 2;
  earthUmbra.position.x = umbraLength / 2;
  earthUmbra.userData.partKey = 'earth';
  root.add(earthUmbra);
  const penumbraMaterial = new THREE.MeshBasicMaterial({ color: 0x53658c, transparent: true, opacity: .075, side: THREE.DoubleSide, depthWrite: false });
  const earthPenumbra = new THREE.Mesh(new THREE.CylinderGeometry(1.65, earthRadius, 8.8, 48, 1, true), penumbraMaterial);
  earthPenumbra.rotation.z = -Math.PI / 2;
  earthPenumbra.position.x = 4.4;
  earthPenumbra.userData.partKey = 'earth';
  root.add(earthPenumbra);
  const shadowRing = new THREE.Mesh(new THREE.TorusGeometry(.57, .012, 8, 64), new THREE.MeshBasicMaterial({ color: 0xa78bfa, transparent: true, opacity: .45, depthWrite: false }));
  shadowRing.rotation.y = Math.PI / 2;
  shadowRing.position.x = orbitRadius;
  shadowRing.userData.partKey = 'earth';
  root.add(shadowRing);

  const moonShadowMaterial = new THREE.MeshBasicMaterial({ color: 0x01030a, transparent: true, opacity: .34, side: THREE.DoubleSide, depthWrite: false });
  const moonShadow = new THREE.Mesh(new THREE.CylinderGeometry(.012, moonRadius, 3.5, 36, 1, true), moonShadowMaterial);
  moonShadow.userData.partKey = 'moon';
  root.add(moonShadow);

  const photonCount = reducedMotion ? 18 : 36;
  const photonPositions = new Float32Array(photonCount * 3);
  const photonData = [];
  for (let i = 0; i < photonCount; i++) photonData.push({ phase: srRnd(i, 931), speed: .08 + srRnd(i, 932) * .08, y: (srRnd(i, 933) - .5) * .5, z: (srRnd(i, 934) - .5) * .5 });
  const photonGeometry = new THREE.BufferGeometry();
  photonGeometry.setAttribute('position', new THREE.BufferAttribute(photonPositions, 3));
  photonGeometry.boundingSphere = new THREE.Sphere(new THREE.Vector3(-1, 0, 0), 8);
  const photons = new THREE.Points(photonGeometry, new THREE.PointsMaterial({ color: 0xffd580, size: .075, map: moonGlow.material.map, transparent: true, opacity: .72, blending: THREE.AdditiveBlending, depthWrite: false }));
  photons.userData.ignorePick = true;
  root.add(photons);

  function circleOverlap(diameter, separation){
    const r = diameter / 2;
    const s = 15.5;
    const d = separation;
    if (d >= r + s) return 0;
    if (d <= Math.abs(r - s)) return Math.PI * Math.min(r, s) * Math.min(r, s);
    return r * r * Math.acos((d * d + r * r - s * s) / (2 * d * r)) +
      s * s * Math.acos((d * d + s * s - r * r) / (2 * d * s)) -
      .5 * Math.sqrt((-d + r + s) * (d + r - s) * (d - r + s) * (d + r + s));
  }

  function makePanel(){
    const canvas = document.createElement('canvas');
    canvas.width = 1024;
    canvas.height = 640;
    const texture = new THREE.CanvasTexture(canvas);
    texture.minFilter = THREE.LinearFilter;
    texture.encoding = THREE.sRGBEncoding;
    const sprite = new THREE.Sprite(new THREE.SpriteMaterial({ map: texture, transparent: true, opacity: .98, depthWrite: false, depthTest: false }));
    sprite.scale.set(3.8, 2.375, 1);
    sprite.renderOrder = 10;
    sprite.userData.ignorePick = true;
    sprite.userData.setContent = (lang, diameter, separation, progress, selected) => {
      const context = canvas.getContext('2d');
      const gradient = context.createLinearGradient(0, 0, 1024, 640);
      gradient.addColorStop(0, 'rgba(5,13,27,.98)');
      gradient.addColorStop(1, 'rgba(17,22,45,.96)');
      context.clearRect(0, 0, 1024, 640);
      context.fillStyle = gradient;
      context.beginPath();
      context.roundRect(10, 10, 1004, 620, 34);
      context.fill();
      context.strokeStyle = 'rgba(251,191,36,.34)';
      context.lineWidth = 3;
      context.stroke();
      context.textAlign = 'left';
      context.textBaseline = 'middle';
      context.fillStyle = '#fef3c7';
      context.font = '700 39px "Noto Sans SC","Noto Sans JP","Noto Sans KR","Yu Gothic",Arial,sans-serif';
      context.fillText(panelTitle[lang], 58, 67);
      context.fillStyle = modeIndex === 1 ? '#c4b5fd' : '#fbbf24';
      context.font = '600 27px "Noto Sans SC","Noto Sans JP","Noto Sans KR","Yu Gothic",Arial,sans-serif';
      context.fillText(modeLabels[modeIndex][lang], 60, 116);

      const cx = 270;
      const cy = 324;
      const sunR = 92 * diameter / 32;
      const moonR = sunR * 31 / diameter;
      const offset = separation / 65 * 150;
      const corona = context.createRadialGradient(cx, cy, sunR * .8, cx, cy, sunR * 1.55);
      corona.addColorStop(0, 'rgba(251,191,36,.34)');
      corona.addColorStop(.58, 'rgba(251,146,60,.12)');
      corona.addColorStop(1, 'rgba(251,146,60,0)');
      context.fillStyle = corona;
      context.beginPath();
      context.arc(cx, cy, sunR * 1.55, 0, Math.PI * 2);
      context.fill();
      const disk = context.createRadialGradient(cx - sunR * .28, cy - sunR * .3, 0, cx, cy, sunR);
      disk.addColorStop(0, '#fffdf2');
      disk.addColorStop(.66, '#ffe38a');
      disk.addColorStop(1, '#fb923c');
      context.fillStyle = disk;
      context.beginPath();
      context.arc(cx, cy, sunR, 0, Math.PI * 2);
      context.fill();
      const mx = cx + offset;
      const my = cy;
      context.save();
      context.beginPath();
      context.arc(cx, cy, sunR * 1.03, 0, Math.PI * 2);
      context.clip();
      const moonGradient = context.createRadialGradient(mx - moonR * .3, my - moonR * .35, 0, mx, my, moonR);
      moonGradient.addColorStop(0, '#f8fafc');
      moonGradient.addColorStop(.72, '#cbd5e1');
      moonGradient.addColorStop(1, '#64748b');
      context.fillStyle = moonGradient;
      context.beginPath();
      context.arc(mx, my, moonR, 0, Math.PI * 2);
      context.fill();
      for (let i = 0; i < 16; i++){
        context.fillStyle = 'rgba(71,85,105,.2)';
        context.beginPath();
        context.arc(mx + (srRnd(i, 941) - .5) * moonR * 1.35, my + (srRnd(i, 942) - .5) * moonR * 1.35, 2 + srRnd(i, 943) * moonR * .15, 0, Math.PI * 2);
        context.fill();
      }
      context.restore();
      context.strokeStyle = 'rgba(226,232,240,.62)';
      context.lineWidth = 2;
      context.beginPath();
      context.arc(mx, my, moonR, 0, Math.PI * 2);
      context.stroke();
      context.setLineDash([6, 8]);
      context.strokeStyle = 'rgba(148,163,184,.5)';
      context.beginPath();
      context.moveTo(cx, cy + sunR + 24);
      context.lineTo(mx, my + moonR + 24);
      context.stroke();
      context.setLineDash([]);
      context.fillStyle = '#fbbf24';
      context.font = '700 24px Arial,sans-serif';
      context.fillText('S', cx - 8, cy + sunR + 52);
      context.fillStyle = '#e2e8f0';
      context.fillText('M', mx - 8, my + moonR + 52);

      const values = [`${obscured.toFixed(1)}%`, `${remaining.toFixed(1)}%`, `${duration.toFixed(1)} min`];
      const colors = ['#fbbf24', '#67e8f9', '#c4b5fd'];
      for (let i = 0; i < 3; i++){
        const y = 190 + i * 102;
        if (i === selected){
          context.fillStyle = 'rgba(148,163,184,.09)';
          context.beginPath();
          context.roundRect(532, y - 39, 448, 78, 18);
          context.fill();
          context.strokeStyle = colors[i];
          context.globalAlpha = .48;
          context.lineWidth = 2;
          context.stroke();
          context.globalAlpha = 1;
        }
        context.fillStyle = colors[i];
        context.font = '600 25px "Noto Sans SC","Noto Sans JP","Noto Sans KR","Yu Gothic",Arial,sans-serif';
        context.fillText(rowLabels[i][lang], 552, y - 13);
        context.textAlign = 'right';
        context.fillStyle = '#f8fafc';
        context.font = '700 36px "Noto Sans SC","Noto Sans JP","Noto Sans KR","Yu Gothic",Arial,sans-serif';
        context.fillText(values[i], 960, y + 22);
        context.textAlign = 'left';
      }

      context.fillStyle = 'rgba(2,8,20,.58)';
      context.beginPath();
      context.roundRect(48, 506, 928, 78, 20);
      context.fill();
      context.strokeStyle = 'rgba(148,163,184,.18)';
      context.lineWidth = 2;
      context.stroke();
      context.strokeStyle = 'rgba(251,191,36,.34)';
      context.lineWidth = 3;
      context.beginPath();
      context.moveTo(82, 545);
      context.lineTo(942, 545);
      context.stroke();
      const markerX = 82 + clamp(progress, 0, 1) * 860;
      context.fillStyle = modeIndex === 1 ? '#c4b5fd' : '#fbbf24';
      context.beginPath();
      context.arc(markerX, 545, 9, 0, Math.PI * 2);
      context.fill();
      context.strokeStyle = '#ffffff';
      context.lineWidth = 2;
      context.stroke();
      context.font = '600 22px "Noto Sans SC","Noto Sans JP","Noto Sans KR","Yu Gothic",Arial,sans-serif';
      context.fillStyle = '#fbbf24';
      context.fillText(solarLabel[lang], 82, 516);
      context.fillStyle = '#c4b5fd';
      context.textAlign = 'center';
      context.fillText(lunarLabel[lang], 512, 516);
      context.textAlign = 'right';
      context.fillStyle = '#fbbf24';
      context.fillText(solarLabel[lang], 942, 516);
      context.textAlign = 'left';
      context.fillStyle = '#94a3b8';
      context.font = '500 22px "Noto Sans SC","Noto Sans JP","Noto Sans KR","Yu Gothic",Arial,sans-serif';
      context.fillText(noteLabel[lang], 60, 611);
      texture.needsUpdate = true;
    };
    return sprite;
  }

  function makePlaque(accent){
    const canvas = document.createElement('canvas');
    canvas.width = 1024;
    canvas.height = 160;
    const texture = new THREE.CanvasTexture(canvas);
    texture.minFilter = THREE.LinearFilter;
    texture.encoding = THREE.sRGBEncoding;
    const sprite = new THREE.Sprite(new THREE.SpriteMaterial({ map: texture, transparent: true, opacity: .95, depthWrite: false, depthTest: false }));
    sprite.scale.set(3.25, .508, 1);
    sprite.renderOrder = 9;
    sprite.userData.ignorePick = true;
    sprite.userData.setText = value => {
      const context = canvas.getContext('2d');
      const gradient = context.createLinearGradient(0, 0, 1024, 0);
      gradient.addColorStop(0, 'rgba(5,14,28,.97)');
      gradient.addColorStop(1, 'rgba(20,22,48,.95)');
      context.fillStyle = gradient;
      context.beginPath();
      context.roundRect(8, 8, 1008, 144, 26);
      context.fill();
      context.strokeStyle = accent;
      context.globalAlpha = .44;
      context.lineWidth = 3;
      context.stroke();
      context.globalAlpha = 1;
      context.fillStyle = accent;
      context.font = '600 38px "Noto Sans SC","Noto Sans JP","Noto Sans KR","Yu Gothic",Arial,sans-serif';
      context.textAlign = 'center';
      context.textBaseline = 'middle';
      context.fillText(value, 512, 82);
      texture.needsUpdate = true;
    };
    return sprite;
  }

  const panelGroup = new THREE.Group();
  camera.add(panelGroup);
  const eclipsePanel = makePanel();
  const valuePlaque = makePlaque('#c4b5fd');
  panelGroup.add(eclipsePanel, valuePlaque);

  const labels = () => [
    { key: 'sun', point: sunGroup.localToWorld(new THREE.Vector3(0, sunRadius + .2, 0)), label: ['Mặt Trời', 'Sun', '太阳', '太陽', '태양', 'Soleil'] },
    { key: 'earth', point: earthGroup.localToWorld(new THREE.Vector3(-.18, earthRadius + .18, 0)), label: ['Trái Đất', 'Earth', '地球', '地球', '지구', 'Terre'] },
    { key: 'moon', point: moonGroup.localToWorld(new THREE.Vector3(0, moonRadius + .16, 0)), label: ['Mặt Trăng', 'Moon', '月球', '月', '달', 'Lune'] }
  ];

  function update(time, state, delta, controls){
    const t = srNum(state.visualTime, time * .001);
    const values = state.displayParams || state.params || [];
    const diameter = clamp(srNum(values[0], 32), 28, 34);
    const separation = clamp(srNum(values[1], 4), 0, 65);
    const progress = clamp(srNum(state.progress, 0), 0, 1);
    const nodeOffset = separation / 65 * .18;
    orbitAngle = Math.PI + progress * Math.PI + nodeOffset + (reducedMotion ? 0 : t * .028);
    moonGroup.position.set(Math.cos(orbitAngle) * orbitRadius, Math.sin(orbitAngle) * orbitRadius, 0);
    moonGroup.rotation.y = -orbitAngle + Math.PI;
    earthGroup.rotation.y = -t * .12;
    sunMaterial.uniforms.eclipseTime.value = t;
    earthMaterial.uniforms.planetTime.value = t;
    coronaLoops.rotation.z = t * .006;
    sunGlow.material.opacity = .18 + Math.sin(t * .55) * .018;
    atmosphere.material.uniforms.glowOpacity.value = .6 + Math.sin(t * .5) * .035;

    modeIndex = progress < .22 || progress > .78 ? 0 : progress > .36 && progress < .64 ? 1 : 2;
    solarBlend = progress < .3 ? 1 - progress / .3 : progress > .7 ? (progress - .7) / .3 : 0;
    lunarBlend = progress <= .5 ? clamp((progress - .28) / .22, 0, 1) : clamp((.72 - progress) / .22, 0, 1);
    const lunarAlignment = 1 - clamp(Math.abs(moonGroup.position.y) / .95, 0, 1);
    lunarBlend *= lunarAlignment;
    moonMaterial.emissiveIntensity = lunarBlend * .72;
    moonMaterial.color.setRGB(.9 - lunarBlend * .24, .92 - lunarBlend * .52, .95 - lunarBlend * .58);
    moonGlow.material.color.setHex(lunarBlend > .35 ? 0xef4444 : 0x93c5fd);
    moonGlow.material.opacity = .1 + lunarBlend * .16;

    for (let i = 0; i < trailCount; i++){
      const angle = orbitAngle - i * .038;
      trailPositions[i * 3] = Math.cos(angle) * orbitRadius;
      trailPositions[i * 3 + 1] = Math.sin(angle) * orbitRadius;
      trailPositions[i * 3 + 2] = 0;
    }
    trailGeometry.attributes.position.needsUpdate = true;

    moonDirection.copy(moonGroup.position).sub(sunPosition).normalize();
    const shadowLength = Math.max(.6, scratch.copy(moonGroup.position).negate().dot(moonDirection));
    moonShadow.quaternion.setFromUnitVectors(yAxis, moonDirection);
    moonShadow.position.copy(moonGroup.position).addScaledVector(moonDirection, shadowLength * .5);
    moonShadow.scale.y = shadowLength / 3.5;
    moonShadowMaterial.opacity = moonGroup.position.x < -earthRadius ? .34 * solarBlend * (1 - separation / 90) : 0;
    umbraMaterial.opacity = .34 + lunarBlend * .16;
    shadowRing.material.opacity = .26 + lunarBlend * .48;
    shadowRing.scale.setScalar(1 - separation / 65 * .22);

    for (let i = 0; i < photonCount; i++){
      const data = photonData[i];
      const phase = srFract(data.phase + t * data.speed);
      photonPositions[i * 3] = sunPosition.x + sunRadius + .25 + phase * 3.6;
      photonPositions[i * 3 + 1] = data.y * (1 - phase * .35);
      photonPositions[i * 3 + 2] = data.z * (1 - phase * .35);
    }
    photonGeometry.attributes.position.needsUpdate = true;

    const overlap = circleOverlap(diameter, separation);
    obscured = 100 * overlap / (Math.PI * diameter * diameter / 4);
    remaining = 100 - obscured;
    const r = diameter / 2;
    const s = 15.5;
    if (separation >= r + s) duration = 0;
    else if (separation === 0) duration = 8 * s;
    else {
      const off = (separation * separation + s * s - r * r) / (2 * separation);
      duration = Math.abs(off) >= s ? 0 : 8 * Math.sqrt(Math.max(0, s * s - off * off));
    }

    const selected = state.selectedComponent === 'sun' ? 0 : state.selectedComponent === 'moon' ? 1 : state.selectedComponent === 'earth' ? 2 : -1;
    const language = state.language || 'vi';
    const lang = languageIndex[language] ?? 0;
    const nextHudKey = `${language}|${diameter.toFixed(1)}|${separation.toFixed(1)}|${obscured.toFixed(1)}|${remaining.toFixed(1)}|${duration.toFixed(1)}|${modeIndex}|${Math.round(progress * 140)}|${selected}`;
    if (nextHudKey !== hudKey){
      hudKey = nextHudKey;
      eclipsePanel.userData.setContent(lang, diameter, separation, progress, selected);
    }
    const nextValueKey = `${diameter.toFixed(1)}|${separation.toFixed(1)}`;
    if (nextValueKey !== valueKey){
      valueKey = nextValueKey;
      valuePlaque.userData.setText(`θS ${diameter.toFixed(1)}′   ·   Δθ ${separation.toFixed(1)}′`);
    }

    const aspect = camera.aspect || 1;
    const responsiveFit = aspect < .82 ? 2.75 : aspect < 1.2 ? 2.05 : aspect < 1.6 ? 1.35 : 1;
    const panelScale = aspect < .82 ? .34 : aspect < 1.2 ? .4 : aspect < 1.6 ? .52 : .62;
    const panelX = aspect < .82 ? 0 : Math.max(2.35, aspect * 2.85 - 1.65);
    const focusTarget = state.componentFocus ? 1 : 0;
    focusBlend += (focusTarget - focusBlend) * (1 - Math.exp(-Math.max(0, delta) / 140));
    root.position.x = aspect < .82 ? -.15 : -1.42 * (1 - focusBlend * .24);
    root.position.y = aspect < .82 ? -.83 : .02;
    panelGroup.scale.setScalar(panelScale * (1 - focusBlend * .14));
    panelGroup.position.set(panelX * (1 - focusBlend * .5), (aspect < .82 ? 1.12 : .08) + focusBlend * .03, -8.4);
    eclipsePanel.position.set(0, .28, .02);
    valuePlaque.position.set(0, -1.2, .02);
    srSubjectCamera(THREE, camera, controls, 17.8 * controls.zoom * responsiveFit * (state.componentFocus ? .93 : 1));
    camera.updateMatrixWorld(true);
    root.updateMatrixWorld(true);
    stars.rotation.y = t * .001;
    highlighter.update();
  }

  return {
    scene, camera, renderer, update, labels,
    pick: (clientX, clientY) => srPickSubjectObject(THREE, camera, renderer, root, clientX, clientY),
    setHighlight: key => highlighter.set(key),
    dispose: () => srDisposeSubjectScene(scene)
  };
}

function srBuildBlackHoleScene(THREE, lesson, sim){
  const scene = new THREE.Scene();
  scene.background = new THREE.Color(0x02050d);
  const camera = new THREE.PerspectiveCamera(44, 1, .1, 110);
  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: false, powerPreference: 'high-performance' });
  renderer.setPixelRatio(Math.min(2, window.devicePixelRatio || 1));
  renderer.outputEncoding = THREE.sRGBEncoding;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.22;
  const root = new THREE.Group();
  scene.add(root, camera);
  const highlighter = srSubjectHighlighter(THREE, scene, root);
  const reducedMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches || false;

  // Subtle cosmic nebula backdrop attached to camera
  const nebulaWarm = srSubjectGlowSprite(THREE, 0x5c2314, 38, .11);
  nebulaWarm.position.set(-14, 8, -46);
  nebulaWarm.material.depthTest = false;
  nebulaWarm.renderOrder = -10;
  camera.add(nebulaWarm);
  const nebulaBlue = srSubjectGlowSprite(THREE, 0x1a3f78, 42, .14);
  nebulaBlue.position.set(16, -9, -48);
  nebulaBlue.material.depthTest = false;
  nebulaBlue.renderOrder = -9;
  camera.add(nebulaBlue);

  // Deep 3D background starfield
  const starCount = reducedMotion ? 420 : 820;
  const starPositions = new Float32Array(starCount * 3);
  const starColors = new Float32Array(starCount * 3);
  const tmpColor = new THREE.Color();
  for (let i = 0; i < starCount; i++){
    const radius = 26 + srRnd(i, 71) * 32;
    const u = srRnd(i, 72) * Math.PI * 2;
    const v = Math.acos(2 * srRnd(i, 73) - 1);
    starPositions[i * 3] = Math.sin(v) * Math.cos(u) * radius;
    starPositions[i * 3 + 1] = Math.cos(v) * radius;
    starPositions[i * 3 + 2] = Math.sin(v) * Math.sin(u) * radius;
    tmpColor.set(i % 7 === 0 ? 0xffd7ad : i % 3 === 0 ? 0xa5ccff : 0xe2efff);
    starColors[i * 3] = tmpColor.r;
    starColors[i * 3 + 1] = tmpColor.g;
    starColors[i * 3 + 2] = tmpColor.b;
  }
  const starGeometry = new THREE.BufferGeometry();
  starGeometry.setAttribute('position', new THREE.BufferAttribute(starPositions, 3));
  starGeometry.setAttribute('color', new THREE.BufferAttribute(starColors, 3));
  const starMaterial = new THREE.PointsMaterial({ size: .062, vertexColors: true, transparent: true, opacity: .7, depthWrite: false });
  const bgStars = new THREE.Points(starGeometry, starMaterial);
  bgStars.renderOrder = 0;
  scene.add(bgStars);

  // ---------------------------------------------------------------------------
  // 1. HYBRID CORE: Real-time Schwarzschild Geodesic Ray-Bending GLSL Shader
  // ---------------------------------------------------------------------------
  const bhCoreGroup = new THREE.Group();
  root.add(bhCoreGroup);

  const raySteps = reducedMotion ? 32 : 52;
  const rayBendUniforms = {
    uTime: { value: 0 },
    uCamPosLocal: { value: new THREE.Vector3(0, 2, 11) },
    uActivity: { value: .6 },
    uMassNorm: { value: .3 },
    uRs: { value: .48 },
    uBoundRadius: { value: 6.4 }
  };

  const rayBendMaterial = new THREE.ShaderMaterial({
    uniforms: rayBendUniforms,
    vertexShader: `
      varying vec3 vLocalPos;
      void main() {
        vLocalPos = position;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,
    fragmentShader: `
      precision highp float;
      uniform float uTime;
      uniform vec3 uCamPosLocal;
      uniform float uActivity;
      uniform float uMassNorm;
      uniform float uRs;
      uniform float uBoundRadius;
      varying vec3 vLocalPos;

      float hash31(vec3 p) {
        p = fract(p * 0.1031);
        p += dot(p, p.yzx + 33.33);
        return fract((p.x + p.y) * p.z);
      }

      float noise3(vec3 p) {
        vec3 i = floor(p);
        vec3 f = fract(p);
        f = f * f * (3.0 - 2.0 * f);
        return mix(
          mix(mix(hash31(i), hash31(i + vec3(1, 0, 0)), f.x),
              mix(hash31(i + vec3(0, 1, 0)), hash31(i + vec3(1, 1, 0)), f.x), f.y),
          mix(mix(hash31(i + vec3(0, 0, 1)), hash31(i + vec3(1, 0, 1)), f.x),
              mix(hash31(i + vec3(0, 1, 1)), hash31(i + vec3(1, 1, 1)), f.x), f.y),
          f.z
        );
      }

      float fbm(vec3 p) {
        float v = 0.0;
        float a = 0.5;
        for (int i = 0; i < 4; i++) {
          v += a * noise3(p);
          p = p * 2.04 + vec3(3.1, 5.7, 2.3);
          a *= 0.5;
        }
        return v;
      }

      // Blackbody-inspired accretion palette: white-hot ISCO -> amber -> crimson
      vec3 diskPalette(float q, float doppler) {
        vec3 whiteHot = vec3(1.0, 0.96, 0.86);
        vec3 gold = vec3(1.0, 0.68, 0.24);
        vec3 orange = vec3(0.95, 0.34, 0.06);
        vec3 crimson = vec3(0.38, 0.035, 0.015);
        vec3 c = mix(whiteHot, gold, smoothstep(0.0, 0.26, q));
        c = mix(c, orange, smoothstep(0.22, 0.64, q));
        c = mix(c, crimson, smoothstep(0.58, 1.0, q));
        // Subtle blue-white shift on approaching side, warm red shift on receding side
        vec3 blueShift = vec3(0.86, 0.94, 1.0);
        c = mix(c, c * blueShift, clamp((doppler - 1.0) * 0.65, 0.0, 0.55));
        return c;
      }

      // Procedural lensed background starfield sampled along deflected outgoing ray
      vec3 lensedStars(vec3 dir) {
        vec3 p = normalize(dir) * 42.0;
        vec3 cell = floor(p);
        vec3 f = fract(p) - 0.5;
        float rnd = hash31(cell);
        float d = length(f - (vec3(hash31(cell + 1.3), hash31(cell + 2.7), hash31(cell + 4.1)) - 0.5) * 0.55);
        float star = smoothstep(0.16, 0.02, d) * step(0.962, rnd);
        vec3 starTint = mix(vec3(1.0, 0.86, 0.72), vec3(0.72, 0.88, 1.0), fract(rnd * 19.7));
        return starTint * star * 1.45;
      }

      void main() {
        vec3 ro = uCamPosLocal;
        vec3 rd = normalize(vLocalPos - uCamPosLocal);

        // Intersect ray with bounding sphere of radius uBoundRadius
        float b = dot(ro, rd);
        float c = dot(ro, ro) - uBoundRadius * uBoundRadius;
        float disc = b * b - c;
        if (disc < 0.0) discard;
        float sqrtDisc = sqrt(disc);
        float tNear = max(0.0, -b - sqrtDisc);
        float tFar = -b + sqrtDisc;
        if (tFar <= tNear) discard;

        vec3 pos = ro + rd * (tNear + 0.01);
        vec3 dir = rd;
        float rHorizon = uRs * 2.02;
        float rInner = 1.68;
        float rOuter = 5.45;

        vec3 accumColor = vec3(0.0);
        float accumAlpha = 0.0;
        float minR = 100.0;
        bool swallowed = false;

        for (int i = 0; i < ${raySteps}; i++) {
          float r = length(pos);
          minR = min(minR, r);

          if (r < rHorizon) {
            swallowed = true;
            break;
          }
          if (r > uBoundRadius + 0.18 && dot(pos, dir) > 0.0) {
            break;
          }

          // Adaptive step size: fine near photon sphere, coarser outside
          float dt = clamp(r * 0.13, 0.075, 0.34);

          // Exact Schwarzschild null geodesic deflection: d2x/dl2 = -1.5 * Rs * |x x v|^2 / r^5 * x
          vec3 hVec = cross(pos, dir);
          float h2 = dot(hVec, hVec);
          float r5 = pow(max(r, 0.35), 5.0);
          vec3 nextDir = normalize(dir - (1.5 * uRs * h2 / r5) * pos * dt);
          vec3 nextPos = pos + nextDir * dt;

          // Check equatorial accretion disk crossing or volumetric slab
          float prevY = pos.y;
          float nextY = nextPos.y;
          float diskThick = 0.075 + 0.09 * smoothstep(rInner, rOuter, r);
          bool crossedPlane = (prevY * nextY <= 0.0);
          bool inSlab = (abs(pos.y) < diskThick);

          if (crossedPlane || inSlab) {
            vec3 samplePos = pos;
            if (crossedPlane && abs(nextY - prevY) > 1e-4) {
              float frac = clamp(-prevY / (nextY - prevY), 0.0, 1.0);
              samplePos = mix(pos, nextPos, frac);
            }
            float rr = length(samplePos.xz);
            if (rr > rInner && rr < rOuter) {
              float q = clamp((rr - rInner) / (rOuter - rInner), 0.0, 1.0);
              float ang = atan(samplePos.z, samplePos.x);
              float omega = 1.15 / pow(max(rr, 0.7), 1.35);
              float swirlAng = ang - uTime * omega * (0.65 + uActivity * 0.55);

              // Polar-spiral coordinates for turbulent plasma filaments
              vec3 noiseCoord = vec3(
                cos(swirlAng) * rr * 1.15,
                samplePos.y * 4.2,
                sin(swirlAng) * rr * 1.15
              );
              float n1 = fbm(noiseCoord * 1.35 + vec3(0.0, 0.0, uTime * 0.08));
              float n2 = fbm(noiseCoord * 3.1 - vec3(uTime * 0.12, 0.0, 0.0));
              float rings = 0.58 + 0.42 * sin(rr * 11.0 - swirlAng * 2.0 + n1 * 4.5);
              float density = smoothstep(0.0, 0.09, q) * (1.0 - smoothstep(0.68, 1.0, q));
              density *= clamp(n1 * 0.95 + n2 * 0.55, 0.15, 1.35) * rings;

              if (crossedPlane) {
                density *= 1.15;
              } else {
                float vertFade = exp(-pow(samplePos.y / diskThick, 2.0) * 2.4);
                density *= vertFade * 0.45;
              }

              // Relativistic Doppler beaming based on local tangent velocity vs view ray
              vec3 velDir = normalize(vec3(-samplePos.z, 0.0, samplePos.x));
              float beta = clamp(0.46 / sqrt(max(rr, 0.8)), 0.08, 0.52);
              float doppler = pow(1.0 + beta * dot(velDir, -nextDir), 2.3);

              vec3 col = diskPalette(q, doppler);
              float brightness = (0.85 + uActivity * 0.55) * doppler * (1.25 - q * 0.65);
              float alphaStep = clamp(density * (0.42 + uActivity * 0.28), 0.0, 0.78);

              accumColor += (1.0 - accumAlpha) * col * brightness * alphaStep;
              accumAlpha += (1.0 - accumAlpha) * alphaStep;
            }
          }

          pos = nextPos;
          dir = nextDir;
          if (accumAlpha > 0.97) break;
        }

        // Photon ring glow for rays grazing near the photon sphere
        float photonProximity = exp(-pow((minR - rHorizon * 1.24) / (0.14 + uMassNorm * 0.05), 2.0));
        vec3 photonCol = vec3(1.0, 0.88, 0.64) * photonProximity * (0.95 + uActivity * 0.65);

        if (swallowed) {
          // Pure black event horizon shadow behind accumulated foreground disk
          vec3 finalCol = accumColor + photonCol * (1.0 - accumAlpha) * 0.85;
          gl_FragColor = vec4(finalCol, 1.0);
          return;
        }

        // Deflected background stars near the Einstein radius
        float bendAmount = clamp(length(dir - rd) * 2.2, 0.0, 1.0);
        vec3 bgLensed = lensedStars(dir) * bendAmount;

        vec3 finalCol = accumColor + (1.0 - accumAlpha) * (photonCol + bgLensed);
        float outAlpha = clamp(accumAlpha + photonProximity * 0.72 + length(bgLensed) * 0.9, 0.0, 1.0);
        if (outAlpha < 0.01) discard;
        gl_FragColor = vec4(finalCol, outAlpha);
      }
    `,
    transparent: true,
    depthWrite: false,
    side: THREE.BackSide
  });

  const rayBendSphere = new THREE.Mesh(new THREE.SphereGeometry(6.4, 48, 36), rayBendMaterial);
  rayBendSphere.userData.ignorePick = true;
  rayBendSphere.renderOrder = 1;
  bhCoreGroup.add(rayBendSphere);

  // Invisible depth-only occluder at the shadow radius so far-side 3D jets/rays hide behind the black hole
  const horizonOccluder = new THREE.Mesh(
    new THREE.SphereGeometry(1.18, 32, 24),
    new THREE.MeshBasicMaterial({ colorWrite: false, depthWrite: true })
  );
  horizonOccluder.userData.ignorePick = true;
  horizonOccluder.renderOrder = 2;
  bhCoreGroup.add(horizonOccluder);

  // Pickable & highlightable groups for the 4 lesson components: horizon, disk, ring, jet
  const horizonGroup = new THREE.Group();
  horizonGroup.userData.partKey = 'horizon';
  const horizonHit = new THREE.Mesh(
    new THREE.SphereGeometry(1.18, 24, 16),
    new THREE.MeshBasicMaterial({ transparent: true, opacity: 0, depthWrite: false, colorWrite: false })
  );
  horizonGroup.add(horizonHit);
  root.add(horizonGroup);

  const diskGroup = new THREE.Group();
  diskGroup.userData.partKey = 'disk';
  const diskHit = new THREE.Mesh(
    new THREE.CylinderGeometry(5.3, 5.3, .45, 36, 1, false),
    new THREE.MeshBasicMaterial({ transparent: true, opacity: 0, depthWrite: false, colorWrite: false })
  );
  diskGroup.add(diskHit);
  root.add(diskGroup);

  // Dust motes swirling inside the accretion disk for crisp 3D parallax
  const moteCount = reducedMotion ? 900 : 1800;
  const motePositions = new Float32Array(moteCount * 3);
  const moteColors = new Float32Array(moteCount * 3);
  const moteData = [];
  const innerCol = new THREE.Color(0xfff4d2);
  const midCol = new THREE.Color(0xff9238);
  const outerCol = new THREE.Color(0x9e2a14);
  for (let i = 0; i < moteCount; i++){
    const radius = 1.75 + Math.pow(srRnd(i, 11), .76) * 3.6;
    const angle = srRnd(i, 12) * Math.PI * 2;
    const col = innerCol.clone()
      .lerp(midCol, Math.min(1, (radius - 1.75) / 1.5))
      .lerp(outerCol, Math.max(0, (radius - 2.9) / 2.45));
    moteData.push({ radius, angle, height: (srRnd(i, 13) - .5) * .12, speed: .42 + 1.55 / Math.pow(radius, 1.4) });
    moteColors.set([col.r, col.g, col.b], i * 3);
  }
  const moteGeometry = new THREE.BufferGeometry();
  moteGeometry.setAttribute('position', new THREE.BufferAttribute(motePositions, 3));
  moteGeometry.setAttribute('color', new THREE.BufferAttribute(moteColors, 3));
  const moteMaterial = new THREE.PointsMaterial({ size: .048, vertexColors: true, transparent: true, opacity: .78, blending: THREE.AdditiveBlending, depthWrite: false });
  const motes = new THREE.Points(moteGeometry, moteMaterial);
  motes.userData.partKey = 'disk';
  motes.renderOrder = 3;
  diskGroup.add(motes);

  // ---------------------------------------------------------------------------
  // 2. 3D PEDAGOGICAL LENSING LAYER (Source Star, Einstein Arcs, Light Rays)
  // ---------------------------------------------------------------------------
  const lensingGroup = new THREE.Group();
  lensingGroup.userData.partKey = 'ring';
  lensingGroup.renderOrder = 5;
  root.add(lensingGroup);

  // Dynamic Einstein ring / dual lensed image arcs facing the camera
  const arcPrimaryMat = new THREE.MeshBasicMaterial({ color: 0xffe49e, transparent: true, opacity: .82, blending: THREE.AdditiveBlending, depthWrite: false });
  const arcSecondaryMat = new THREE.MeshBasicMaterial({ color: 0x7dd3fc, transparent: true, opacity: .55, blending: THREE.AdditiveBlending, depthWrite: false });
  const arcPrimary = new THREE.Mesh(new THREE.TorusGeometry(1.48, .028, 10, 128, Math.PI * 1.1), arcPrimaryMat);
  const arcSecondary = new THREE.Mesh(new THREE.TorusGeometry(1.42, .02, 10, 128, Math.PI * .75), arcSecondaryMat);
  const einsteinRingGuide = new THREE.Mesh(
    new THREE.TorusGeometry(1.48, .01, 8, 128),
    new THREE.MeshBasicMaterial({ color: 0xfbbf24, transparent: true, opacity: .22, blending: THREE.AdditiveBlending, depthWrite: false })
  );
  lensingGroup.add(einsteinRingGuide, arcPrimary, arcSecondary);

  // Background source star behind the black hole
  const sourceGroup = new THREE.Group();
  const sourceStarMesh = new THREE.Mesh(
    new THREE.SphereGeometry(.2, 24, 16),
    new THREE.MeshBasicMaterial({ color: 0xbae6fd })
  );
  const sourceStarGlow = srSubjectGlowSprite(THREE, 0x7dd3fc, 1.35, .62);
  sourceGroup.add(sourceStarMesh, sourceStarGlow);
  sourceGroup.renderOrder = 3;
  root.add(sourceGroup);

  // Geodesic light rays bending from source star around the black hole toward observer
  const rayCount = 6;
  const raySamples = 32;
  const lightRays = [];
  const rayPhotonPositions = new Float32Array(rayCount * 2 * 3);
  const rayPhotonGeo = new THREE.BufferGeometry();
  rayPhotonGeo.setAttribute('position', new THREE.BufferAttribute(rayPhotonPositions, 3));
  const rayPhotons = new THREE.Points(
    rayPhotonGeo,
    new THREE.PointsMaterial({ color: 0xfef08a, size: .11, transparent: true, opacity: .92, blending: THREE.AdditiveBlending, depthWrite: false })
  );
  rayPhotons.userData.ignorePick = true;
  rayPhotons.renderOrder = 6;
  root.add(rayPhotons);

  for (let i = 0; i < rayCount; i++){
    const rayGeo = new THREE.BufferGeometry();
    const pts = new Float32Array(raySamples * 3);
    rayGeo.setAttribute('position', new THREE.BufferAttribute(pts, 3));
    const rayMat = new THREE.LineBasicMaterial({
      color: i % 2 === 0 ? 0x7dd3fc : 0xfde047,
      transparent: true,
      opacity: .34,
      blending: THREE.AdditiveBlending,
      depthWrite: false
    });
    const rayLine = new THREE.Line(rayGeo, rayMat);
    rayLine.userData.partKey = 'ring';
    rayLine.renderOrder = 4;
    root.add(rayLine);
    lightRays.push({ geo: rayGeo, mat: rayMat, pts, angle: (i / rayCount) * Math.PI * 2 });
  }

  // ---------------------------------------------------------------------------
  // 3. RELATIVISTIC JETS: Helical Magnetic Filaments + Shock Knots
  // ---------------------------------------------------------------------------
  const jetGroup = new THREE.Group();
  jetGroup.userData.partKey = 'jet';
  jetGroup.renderOrder = 4;
  root.add(jetGroup);

  const jetMaterials = [];
  [-1, 1].forEach(sign => {
    const outerMat = srSubjectJetMaterial(THREE, sign > 0 ? 0x67e8f9 : 0x93c5fd);
    const coreMat = srSubjectJetMaterial(THREE, 0xe0f7ff);
    jetMaterials.push(outerMat, coreMat);

    // Tapered inner plasma beam
    const cone = new THREE.Mesh(new THREE.CylinderGeometry(.24, .03, 5.2, 24, 1, true), outerMat);
    cone.position.y = sign * 3.45;
    if (sign < 0) cone.rotation.z = Math.PI;
    jetGroup.add(cone);

    const beamCore = new THREE.Mesh(new THREE.CylinderGeometry(.055, .012, 4.9, 12, 1, true), coreMat);
    beamCore.position.y = sign * 3.3;
    if (sign < 0) beamCore.rotation.z = Math.PI;
    jetGroup.add(beamCore);

    // Helical magnetic field filaments wrapping each jet
    for (let h = 0; h < 2; h++){
      const helixPts = [];
      const phaseOffset = h * Math.PI;
      for (let s = 0; s <= 40; s++){
        const p = s / 40;
        const y = sign * (1.05 + p * 4.8);
        const r = .045 + p * .22;
        const theta = p * Math.PI * 5.0 + phaseOffset;
        helixPts.push(new THREE.Vector3(Math.cos(theta) * r, y, Math.sin(theta) * r));
      }
      const helixGeo = new THREE.BufferGeometry().setFromPoints(helixPts);
      const helixLine = new THREE.Line(
        helixGeo,
        new THREE.LineBasicMaterial({ color: sign > 0 ? 0x7dd3fc : 0xa5b4fc, transparent: true, opacity: .44, blending: THREE.AdditiveBlending, depthWrite: false })
      );
      jetGroup.add(helixLine);
    }

    // Polar shock-knot glows
    for (let k = 0; k < 2; k++){
      const knot = srSubjectGlowSprite(THREE, 0xbae6fd, .65 + k * .28, .28);
      knot.position.y = sign * (2.1 + k * 1.55);
      jetGroup.add(knot);
    }
  });

  const jetCount = reducedMotion ? 160 : 320;
  const jetPositions = new Float32Array(jetCount * 3);
  const jetData = [];
  for (let i = 0; i < jetCount; i++){
    jetData.push({ phase: srRnd(i, 31), angle: srRnd(i, 32) * Math.PI * 2, side: i % 2 ? 1 : -1, spread: .03 + srRnd(i, 33) * .16 });
  }
  const jetGeometry = new THREE.BufferGeometry();
  jetGeometry.setAttribute('position', new THREE.BufferAttribute(jetPositions, 3));
  const jetParticles = new THREE.Points(
    jetGeometry,
    new THREE.PointsMaterial({ color: 0xcffafe, size: .045, transparent: true, opacity: .82, blending: THREE.AdditiveBlending, depthWrite: false })
  );
  jetParticles.userData.partKey = 'jet';
  jetParticles.renderOrder = 4;
  jetGroup.add(jetParticles);

  const labels = () => [
    { key: 'horizon', point: new THREE.Vector3(-.72, .52, .35), label: ['Chân trời sự kiện', 'Event horizon', '事件视界', '事象の地平面', '사건 지평선', 'Horizon des événements'] },
    { key: 'disk', point: new THREE.Vector3(3.15, 0, 1.75), label: ['Đĩa bồi tụ', 'Accretion disk', '吸积盘', '降着円盤', '강착 원반', 'Disque d’accrétion'] },
    { key: 'ring', point: new THREE.Vector3(-1.35, .15, .15), label: ['Vòng photon', 'Photon ring', '光子环', '光子リング', '광자 고리', 'Anneau de photons'] },
    { key: 'jet', point: new THREE.Vector3(.12, 2.85, .03), label: ['Luồng phun tương đối tính', 'Relativistic jet', '相对论喷流', '相対論的ジェット', '상대론적 제트', 'Jet relativiste'] }
  ];

  const camLocalPos = new THREE.Vector3();
  const invRootMatrix = new THREE.Matrix4();
  const invRotMatrix = new THREE.Matrix4();
  const viewForward = new THREE.Vector3();
  const viewRight = new THREE.Vector3();
  const viewUp = new THREE.Vector3();
  const obsPos = new THREE.Vector3();
  const ringDir = new THREE.Vector3();
  const p0 = new THREE.Vector3();
  const p1 = new THREE.Vector3();
  const p2 = new THREE.Vector3();
  const p3 = new THREE.Vector3();
  const rayTmp = new THREE.Vector3();

  function evalCubic(out, a, b, c, d, tVal){
    const u = 1 - tVal;
    const uu = u * u;
    const tt = tVal * tVal;
    out.set(0, 0, 0)
      .addScaledVector(a, uu * u)
      .addScaledVector(b, 3 * uu * tVal)
      .addScaledVector(c, 3 * u * tt)
      .addScaledVector(d, tt * tVal);
  }

  function update(time, state, delta, controls){
    const t = time * .001;
    const motion = reducedMotion ? .35 : 1;
    const values = state.displayParams || state.params || [10, 10, .5];
    const mass = clamp(srNum(values[0], 10), 1, 100);
    const sourceDistance = clamp(srNum(values[1], 10), 1, 100);
    const impact = clamp(srNum(values[2], .5), .1, 2.5);

    const massNorm = clamp(Math.log10(mass) / 2, 0, 1);
    const alignStrength = clamp(1 - (impact - .1) / 2.4, 0, 1);
    const activity = clamp(.42 + alignStrength * .32 + massNorm * .22, .35, .95);

    root.scale.setScalar(.86 + massNorm * .22);

    // Update camera first so local ray-bending coordinates match current frame
    const distanceScale = .94 + Math.log10(sourceDistance + 1) * .06;
    srSubjectCamera(THREE, camera, controls, 11.8 * controls.zoom * distanceScale);
    root.updateMatrixWorld(true);
    camera.updateMatrixWorld(true);

    invRootMatrix.copy(root.matrixWorld).invert();
    camLocalPos.copy(camera.position).applyMatrix4(invRootMatrix);
    rayBendUniforms.uCamPosLocal.value.copy(camLocalPos);
    rayBendUniforms.uTime.value = t * motion;
    rayBendUniforms.uActivity.value = activity;
    rayBendUniforms.uMassNorm.value = massNorm;
    rayBendUniforms.uRs.value = .45 + massNorm * .08;

    // Accretion disk motes
    for (let i = 0; i < moteCount; i++){
      const mote = moteData[i];
      const angle = mote.angle + t * mote.speed * (.62 + activity * .65) * motion;
      motePositions[i * 3] = Math.cos(angle) * mote.radius;
      motePositions[i * 3 + 1] = mote.height + Math.sin(angle * 2 + mote.radius) * .018;
      motePositions[i * 3 + 2] = Math.sin(angle) * mote.radius;
    }
    moteGeometry.attributes.position.needsUpdate = true;
    moteMaterial.opacity = .48 + activity * .38;

    // Relativistic jets
    jetMaterials.forEach(material => {
      material.uniforms.jetTime.value = t * motion;
      material.uniforms.jetActivity.value = activity;
    });
    jetGroup.scale.y = .72 + activity * .58;
    jetGroup.rotation.y = t * .28 * motion;
    for (let i = 0; i < jetCount; i++){
      const particle = jetData[i];
      const phase = srFract(particle.phase + t * (.2 + activity * .25) * motion);
      const dist = 1.05 + phase * 4.9;
      const rad = particle.spread * (.28 + phase);
      const ang = particle.angle + t * .45 * motion;
      jetPositions[i * 3] = Math.cos(ang) * rad;
      jetPositions[i * 3 + 1] = particle.side * dist;
      jetPositions[i * 3 + 2] = Math.sin(ang) * rad;
    }
    jetGeometry.attributes.position.needsUpdate = true;

    // 3D Gravitational Lensing visualization synced to mass, distance, impact (thetaE)
    invRotMatrix.extractRotation(invRootMatrix);
    viewForward.set(0, 0, -1).applyQuaternion(camera.quaternion).applyMatrix4(invRotMatrix).normalize();
    viewRight.set(1, 0, 0).applyQuaternion(camera.quaternion).applyMatrix4(invRotMatrix).normalize();
    viewUp.set(0, 1, 0).applyQuaternion(camera.quaternion).applyMatrix4(invRotMatrix).normalize();

    const einsteinR = 1.38 + massNorm * .36;
    const sourceBackDist = 5.4 + Math.log10(sourceDistance + 1) * 1.6;
    const sourceOffset = (impact - .1) * 1.15;
    sourceGroup.position.copy(viewForward).multiplyScalar(sourceBackDist)
      .addScaledVector(viewRight, sourceOffset)
      .addScaledVector(viewUp, .25 * (impact - .5));
    const mag = clamp((impact * impact + 2) / (impact * Math.sqrt(impact * impact + 4)), 1, 6);
    sourceStarGlow.scale.setScalar(1.0 + Math.min(1.2, mag * .2));

    // Einstein ring + primary/secondary arcs facing observer
    lensingGroup.quaternion.copy(camera.quaternion);
    const ringScale = einsteinR / 1.48;
    lensingGroup.scale.setScalar(ringScale);
    einsteinRingGuide.material.opacity = .14 + alignStrength * .48;
    arcPrimary.material.opacity = .42 + alignStrength * .5;
    arcPrimary.rotation.z = -Math.PI * .55 + (1 - alignStrength) * .25;
    arcSecondary.material.opacity = .12 + alignStrength * .72;
    arcSecondary.rotation.z = Math.PI * .62;
    arcSecondary.visible = alignStrength > .06;

    // Geodesic light rays bending from source star around the black hole toward camera
    const deflectionPull = .72 + massNorm * .55;
    obsPos.copy(camLocalPos).multiplyScalar(.72);
    for (let i = 0; i < rayCount; i++){
      const ray = lightRays[i];
      const ang = ray.angle + t * .04 * motion;
      ringDir.copy(viewRight).multiplyScalar(Math.cos(ang)).addScaledVector(viewUp, Math.sin(ang));
      const apexRadius = einsteinR * (1.02 + (i % 2) * .16);
      p0.copy(sourceGroup.position);
      p1.copy(ringDir).multiplyScalar(apexRadius * deflectionPull).addScaledVector(viewForward, sourceBackDist * .36);
      p2.copy(ringDir).multiplyScalar(apexRadius).addScaledVector(viewForward, -1.2);
      p3.copy(obsPos);

      for (let s = 0; s < raySamples; s++){
        evalCubic(rayTmp, p0, p1, p2, p3, s / (raySamples - 1));
        ray.pts[s * 3] = rayTmp.x;
        ray.pts[s * 3 + 1] = rayTmp.y;
        ray.pts[s * 3 + 2] = rayTmp.z;
      }
      ray.geo.attributes.position.needsUpdate = true;
      ray.mat.opacity = .14 + alignStrength * .32;

      for (let k = 0; k < 2; k++){
        const pPhase = srFract(t * (.26 + alignStrength * .14) * motion + i / rayCount + k * .5);
        evalCubic(rayTmp, p0, p1, p2, p3, pPhase);
        const idx = (i * 2 + k) * 3;
        rayPhotonPositions[idx] = rayTmp.x;
        rayPhotonPositions[idx + 1] = rayTmp.y;
        rayPhotonPositions[idx + 2] = rayTmp.z;
      }
    }
    rayPhotonGeo.attributes.position.needsUpdate = true;

    starMaterial.opacity = .6 + Math.sin(t * .7) * .06;
    highlighter.update();
  }

  return {
    scene, camera, renderer, update, labels,
    pick: (clientX, clientY) => srPickSubjectObject(THREE, camera, renderer, root, clientX, clientY),
    setHighlight: key => highlighter.set(key),
    dispose: () => srDisposeSubjectScene(scene)
  };
}



function srBuildExoplanetTransitScene(THREE, lesson, sim){
  const kit = srEarthSceneKit(THREE, lesson, sim, { rimColor: 0x67e8f9, warmColor: 0xfbbf24 });
  kit.scene.background = new THREE.Color(0x020612);
  kit.scene.fog = new THREE.FogExp2(0x020612, 0.01);

  const { TAU, clamp, num, rand } = window.OmniLab.math;
  const starCount = 180;
  const starPos = new Float32Array(starCount * 3);
  for (let i = 0; i < starCount; i++){
    const a = rand(i, 1) * TAU;
    const r = 10 + rand(i, 2) * 14;
    starPos[i * 3] = Math.cos(a) * r;
    starPos[i * 3 + 1] = (rand(i, 3) - 0.5) * 14;
    starPos[i * 3 + 2] = Math.sin(a) * r;
  }
  const bgGeo = new THREE.BufferGeometry();
  bgGeo.setAttribute('position', new THREE.BufferAttribute(starPos, 3));
  kit.scene.add(new THREE.Points(bgGeo, new THREE.PointsMaterial({ color: 0xcbe7ff, size: 0.06, transparent: true, opacity: 0.72 })));

  const starGroup = kit.part('star', new THREE.Group());
  starGroup.position.set(0, 0.35, 0);
  const starMesh = kit.sphere(1.0, 0xffd07b, 'star', 0xff9f2e, 1.35, 36);
  starGroup.add(starMesh);
  const corona = kit.glow(0xffb347, 3.6, 0.42);
  corona.userData.ignorePick = true;
  starGroup.add(corona);

  const orbitRing = kit.torus(2.35, 0.014, 0x64748b, '', 0.38);
  orbitRing.rotation.x = Math.PI / 2 - 0.12;
  orbitRing.position.copy(starGroup.position);
  orbitRing.userData.ignorePick = true;

  const planetGroup = kit.part('planet', new THREE.Group());
  const planetMesh = kit.sphere(0.24, 0x38bdf8, 'planet', 0x0c4a6e, 0.35, 28);
  planetGroup.add(planetMesh);
  const planetAtm = new THREE.Mesh(
    new THREE.SphereGeometry(0.275, 24, 24),
    new THREE.MeshBasicMaterial({ color: 0x7dd3fc, transparent: true, opacity: 0.22, side: THREE.BackSide, depthWrite: false })
  );
  planetAtm.userData.partKey = 'planet';
  planetGroup.add(planetAtm);

  const curveGroup = kit.part('lightcurve', new THREE.Group());
  curveGroup.position.set(0, -1.78, 0);
  const curveWidth = 4.4;
  const samples = 65;
  const curvePts = new Float32Array(samples * 3);
  const curveGeo = new THREE.BufferGeometry();
  curveGeo.setAttribute('position', new THREE.BufferAttribute(curvePts, 3));
  const curveMat = new THREE.LineBasicMaterial({ color: 0x67e8f9, transparent: true, opacity: 0.92 });
  const curveLine = new THREE.Line(curveGeo, curveMat);
  curveLine.userData.partKey = 'lightcurve';
  curveGroup.add(curveLine);

  const baselineLine = kit.line([[-curveWidth * 0.5, 0.4, 0], [curveWidth * 0.5, 0.4, 0]], 0x475569, 0.45, 'lightcurve', true);
  curveGroup.add(baselineLine);

  const fluxMarker = kit.sphere(0.08, 0xfbbf24, 'lightcurve', 0xf59e0b, 0.95, 16);
  curveGroup.add(fluxMarker);

  const curveHitPlate = new THREE.Mesh(
    new THREE.BoxGeometry(curveWidth + 0.3, 0.9, 0.25),
    new THREE.MeshBasicMaterial({ transparent: true, opacity: 0, depthWrite: false })
  );
  curveHitPlate.position.set(0, 0.12, 0);
  curveHitPlate.userData.partKey = 'lightcurve';
  curveGroup.add(curveHitPlate);

  const layout = {
    scale: 0.9,
    position: [-1.45, 0.1, 0],
    distance: 13.8,
    compactScale: 0.76,
    compactPosition: [-0.25, -0.25, 0],
    compactDistance: 13.4,
    narrowScale: 0.56,
    narrowPosition: [0, -1.25, 0],
    narrowDistance: 14.0,
    hudScale: 0.66,
    hudPosition: [3.4, 0.04, -8.4]
  };

  function update(time, state, delta, controls, ctx){
    const values = state.displayParams || state.params || [1, 1, 10];
    const starR = clamp(num(values[0], 1), 0.5, 2.0);
    const planetR = clamp(num(values[1], 1), 0.1, 2.0);
    const periodDays = clamp(num(values[2], 10), 1, 500);

    const starScale = 0.65 + (starR - 0.5) * 0.42;
    starGroup.scale.setScalar(starScale);
    const planetScale = 0.45 + planetR * 0.55;
    planetGroup.scale.setScalar(planetScale);

    const omega = (0.35 + 1.4 / Math.pow(periodDays, 0.28));
    const phase = ((ctx.motionTime * omega * 0.16) % 1 + 1) % 1;
    const angle = (phase - 0.5) * TAU + Math.PI * 0.5;
    const orbitR = 2.35;
    const px = Math.cos(angle) * orbitR;
    const pz = Math.sin(angle) * orbitR;
    const py = starGroup.position.y - Math.sin(angle) * 0.22;
    planetGroup.position.set(px, py, pz);

    const ratio = (0.10045 * planetR) / starR;
    const visualDip = Math.min(0.62, Math.max(0.05, ratio * ratio * 18));
    const halfWidth = clamp(0.065 + starScale * 0.055, 0.07, 0.18);

    const posAttr = curveGeo.attributes.position;
    for (let i = 0; i < samples; i++){
      const u = i / (samples - 1) - 0.5;
      const dist = Math.abs(u) / halfWidth;
      const dip = dist < 1 ? Math.cos(dist * Math.PI * 0.5) : 0;
      const y = 0.4 - visualDip * Math.pow(Math.max(0, dip), 0.65);
      posAttr.setXYZ(i, u * curveWidth, y, 0);
    }
    posAttr.needsUpdate = true;

    const uNow = phase - 0.5;
    const dNow = Math.abs(uNow) / halfWidth;
    const dipNow = dNow < 1 ? Math.cos(dNow * Math.PI * 0.5) : 0;
    fluxMarker.position.set(uNow * curveWidth, 0.4 - visualDip * Math.pow(Math.max(0, dipNow), 0.65), 0.03);

    ctx.finish(layout);
  }

  return kit.api(update, [
    { key: 'star', object: starGroup, point: new THREE.Vector3(0, 0.9, 0) },
    { key: 'planet', object: planetGroup, point: new THREE.Vector3(0, 0.35, 0) },
    { key: 'lightcurve', object: curveGroup, point: new THREE.Vector3(0, 0.2, 0) }
  ]);
}


  Object.assign(global, { srBuildProtonProtonScene, srBuildRedDwarfScene, srBuildSunLifeScene, srBuildSupergiantLifeScene, srBuildCnoCycleScene, srBuildPlanetaryOrbitScene, srBuildKeplerLawsScene, srBuildCosmicVelocitiesScene, srBuildTidesScene, srBuildStellarSpectrumScene, srBuildHertzsprungRussellScene, srBuildDopplerShiftScene, srBuildEclipsesScene, srBuildBlackHoleScene, srBuildExoplanetTransitScene });
})(typeof window !== 'undefined' ? window : this);
