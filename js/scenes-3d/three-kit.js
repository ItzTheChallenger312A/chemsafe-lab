'use strict';

function srEarthSceneKit(THREE, lesson, sim, options = {}){
  const scene = new THREE.Scene();
  scene.background = new THREE.Color(0x03101c);
  scene.fog = new THREE.FogExp2(0x03101c, .012);
  const camera = new THREE.PerspectiveCamera(42, 1, .1, 120);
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
  const textPlanes = [];
  let focusBlend = 0;
  let hudKey = '';
  let languageKey = '';

  scene.add(new THREE.HemisphereLight(0xb9e7ff, 0x172031, .72));
  const keyLight = new THREE.DirectionalLight(0xe8f7ff, .92);
  keyLight.position.set(4, 7, 9);
  scene.add(keyLight);
  const rimLight = new THREE.DirectionalLight(options.rimColor || 0x29c7d8, .62);
  rimLight.position.set(-6, 2, -5);
  scene.add(rimLight);
  const warmLight = new THREE.DirectionalLight(options.warmColor || 0xff9b55, .28);
  warmLight.position.set(2, -4, -3);
  scene.add(warmLight);

  function standard(color, roughness = .48, metalness = .16, emissive = 0x000000, emissiveIntensity = 0){
    return new THREE.MeshStandardMaterial({ color, roughness, metalness, emissive, emissiveIntensity });
  }

  function part(key, object){
    object.userData.partKey = key;
    root.add(object);
    return object;
  }

  function mesh(geometry, material, key){
    const object = new THREE.Mesh(geometry, material);
    if (key) object.userData.partKey = key;
    root.add(object);
    return object;
  }

  function sphere(radius, color, key, emissive = 0x000000, emissiveIntensity = 0, segments = 32){
    return mesh(new THREE.SphereGeometry(radius, segments, Math.max(16, Math.round(segments * .65))), standard(color, .42, .14, emissive, emissiveIntensity), key);
  }

  function box(width, height, depth, color, key, roughness = .58, metalness = .12){
    return mesh(new THREE.BoxGeometry(width, height, depth), standard(color, roughness, metalness), key);
  }

  function cylinder(radiusTop, radiusBottom, height, color, key, segments = 32, open = false){
    return mesh(new THREE.CylinderGeometry(radiusTop, radiusBottom, height, segments, 1, open), standard(color, .5, .18), key);
  }

  function torus(radius, tube, color, key, opacity = 1, emissive = 0x000000){
    const material = standard(color, .34, .38, emissive, emissive ? .35 : 0);
    material.transparent = opacity < 1;
    material.opacity = opacity;
    material.depthWrite = opacity > .55;
    return mesh(new THREE.TorusGeometry(radius, tube, 8, 64), material, key);
  }

  function arrow(from, to, color = 0x67e8f9, headLength = .22, headWidth = .13){
    const start = from.isVector3 ? from : new THREE.Vector3(...from);
    const end = to.isVector3 ? to : new THREE.Vector3(...to);
    const direction = end.clone().sub(start);
    const length = direction.length();
    const helper = new THREE.ArrowHelper(direction.normalize(), start, Math.max(.01, length), color, headLength, headWidth);
    helper.line.material.transparent = true;
    helper.line.material.opacity = .9;
    helper.cone.material.transparent = true;
    helper.cone.material.opacity = .95;
    root.add(helper);
    return helper;
  }

  function curve(points, color = 0x67e8f9, radius = .025, opacity = .8, key, closed = false){
    const vectors = points.map(point => point.isVector3 ? point : new THREE.Vector3(...point));
    const path = closed ? new THREE.CatmullRomCurve3(vectors, true) : new THREE.CatmullRomCurve3(vectors);
    const material = standard(color, .3, .25, color, opacity > .5 ? .22 : 0);
    material.transparent = opacity < 1;
    material.opacity = opacity;
    material.depthWrite = opacity > .6;
    const object = mesh(new THREE.TubeGeometry(path, Math.max(24, points.length * 8), radius, 6, closed), material, key);
    object.userData.curve = path;
    return object;
  }

  function line(points, color = 0x94a3b8, opacity = .6, key, dashed = false){
    const geometry = new THREE.BufferGeometry().setFromPoints(points.map(point => point.isVector3 ? point : new THREE.Vector3(...point)));
    const material = dashed
      ? new THREE.LineDashedMaterial({ color, transparent: true, opacity, dashSize: .12, gapSize: .08, depthWrite: false })
      : new THREE.LineBasicMaterial({ color, transparent: true, opacity, depthWrite: false });
    const object = new THREE.Line(geometry, material);
    if (dashed) object.computeLineDistances();
    if (key) object.userData.partKey = key;
    root.add(object);
    return object;
  }

  function particles(count, color = 0x67e8f9, size = .075, opacity = .9){
    const positions = new Float32Array(count * 3);
    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    geometry.boundingSphere = new THREE.Sphere(new THREE.Vector3(), 30);
    const material = new THREE.PointsMaterial({ color, size, transparent: true, opacity, depthWrite: false, blending: THREE.AdditiveBlending });
    const object = new THREE.Points(geometry, material);
    object.userData.ignorePick = true;
    root.add(object);
    return { object, positions, geometry, count };
  }

  function glow(color, scale, opacity = .25){
    const sprite = srSubjectGlowSprite(THREE, color, scale, opacity);
    sprite.userData.ignorePick = true;
    root.add(sprite);
    return sprite;
  }

  function grid(size = 12, divisions = 12, y = -2.35){
    const helper = new THREE.GridHelper(size, divisions, 0x1e6b7c, 0x123444);
    helper.position.y = y;
    helper.material.transparent = true;
    helper.material.opacity = .22;
    helper.material.depthWrite = false;
    root.add(helper);
    return helper;
  }

  function makeTextPlane(values, width, height, fontSize = 40, color = '#dbeafe'){
    const canvas = document.createElement('canvas');
    canvas.width = 768;
    canvas.height = 160;
    const texture = new THREE.CanvasTexture(canvas);
    texture.encoding = THREE.sRGBEncoding;
    texture.minFilter = THREE.LinearFilter;
    const material = new THREE.MeshBasicMaterial({ map: texture, transparent: true, depthWrite: false, side: THREE.DoubleSide });
    const plane = new THREE.Mesh(new THREE.PlaneGeometry(width, height), material);
    plane.userData.ignorePick = true;
    plane.userData.setText = value => {
      const context = canvas.getContext('2d');
      context.clearRect(0, 0, 768, 160);
      context.textAlign = 'center';
      context.textBaseline = 'middle';
      context.font = `600 ${fontSize}px "Noto Sans SC","Noto Sans JP","Noto Sans KR","Yu Gothic",Arial,sans-serif`;
      context.shadowColor = 'rgba(0,0,0,.9)';
      context.shadowBlur = 10;
      context.fillStyle = color;
      context.fillText(String(value), 384, 84, 744);
      texture.needsUpdate = true;
    };
    plane.userData.setText(values[0] || '');
    textPlanes.push({ plane, values });
    return plane;
  }

  function makeHud(){
    const canvas = document.createElement('canvas');
    canvas.width = 1024;
    canvas.height = 680;
    const texture = new THREE.CanvasTexture(canvas);
    texture.encoding = THREE.sRGBEncoding;
    texture.minFilter = THREE.LinearFilter;
    const sprite = new THREE.Sprite(new THREE.SpriteMaterial({ map: texture, transparent: true, opacity: .98, depthWrite: false, depthTest: false }));
    sprite.scale.set(3.95, 2.625, 1);
    sprite.renderOrder = 12;
    sprite.userData.ignorePick = true;
    camera.add(sprite);

    function format(value, item){
      const number = srNum(value, 0);
      const digits = Math.max(0, Number(item.digits ?? 0));
      const absolute = Math.abs(number);
      if (absolute >= 1000000) return `${(number / 1000000).toFixed(2)}M`;
      if (absolute >= 10000) return `${(number / 1000).toFixed(1)}k`;
      return `${number.toFixed(digits)}${item.unit ? ` ${item.unit}` : ''}`;
    }

    function set(language, values, progress, selected){
      const lang = languageIndex[language] ?? 0;
      const context = canvas.getContext('2d');
      const accent = options.accent || '#38d9e9';
      const gradient = context.createLinearGradient(0, 0, 1024, 680);
      gradient.addColorStop(0, 'rgba(4,16,29,.98)');
      gradient.addColorStop(1, 'rgba(9,31,44,.97)');
      context.clearRect(0, 0, 1024, 680);
      context.fillStyle = gradient;
      context.beginPath();
      context.roundRect(12, 12, 1000, 656, 34);
      context.fill();
      context.strokeStyle = accent;
      context.globalAlpha = .5;
      context.lineWidth = 3;
      context.stroke();
      context.globalAlpha = 1;
      context.textAlign = 'left';
      context.textBaseline = 'middle';
      context.fillStyle = '#f8fafc';
      context.font = '700 42px "Noto Sans SC","Noto Sans JP","Noto Sans KR","Yu Gothic",Arial,sans-serif';
      context.fillText(stemTr(lesson.title), 54, 68, 920);
      context.fillStyle = `${accent}22`;
      context.beginPath();
      context.roundRect(54, 105, 916, 50, 14);
      context.fill();
      context.fillStyle = accent;
      context.font = '700 25px "Noto Sans SC","Noto Sans JP","Noto Sans KR","Yu Gothic",Arial,sans-serif';
      context.fillText(options.hudLabel?.[lang] || ['Mô phỏng tương tác', 'Interactive simulation', '交互式模拟', 'インタラクティブ・シミュレーション', '상호작용 시뮬레이션', 'Simulation interactive'][lang], 74, 132, 876);
      const rows = [];
      lesson.params.forEach((param, index) => rows.push({ label: param.label, value: format(values[index], param), color: '#7dd3fc' }));
      lesson.metrics.forEach((metric, index) => rows.push({ label: metric.label, value: format(metric.calc?.(null, values), metric), color: index === 0 ? '#fbbf24' : index === 1 ? '#a78bfa' : '#fb923c' }));
      const startY = 205;
      const gap = rows.length > 5 ? 57 : 63;
      rows.forEach((row, index) => {
        const y = startY + index * gap;
        if (index === selected){
          context.fillStyle = 'rgba(148,163,184,.09)';
          context.beginPath();
          context.roundRect(50, y - 25, 924, 50, 12);
          context.fill();
        }
        context.textAlign = 'left';
        context.fillStyle = row.color;
        context.font = '600 24px "Noto Sans SC","Noto Sans JP","Noto Sans KR","Yu Gothic",Arial,sans-serif';
        context.fillText(stemTr(row.label), 66, y, 540);
        context.textAlign = 'right';
        context.fillStyle = '#f8fafc';
        context.font = '700 28px "Noto Sans SC","Noto Sans JP","Noto Sans KR","Yu Gothic",Arial,sans-serif';
        context.fillText(row.value, 954, y);
      });
      context.textAlign = 'left';
      context.fillStyle = 'rgba(56,217,233,.09)';
      context.beginPath();
      context.roundRect(54, 550, 916, 48, 13);
      context.fill();
      context.fillStyle = '#a5f3fc';
      context.font = '600 21px "Noto Sans SC","Noto Sans JP","Noto Sans KR","Yu Gothic",Arial,sans-serif';
      context.fillText(options.note?.[lang] || lesson.summary?.[lang] || '', 70, 575, 884);
      context.fillStyle = 'rgba(255,255,255,.12)';
      context.fillRect(58, 626, 908, 5);
      context.fillStyle = accent;
      context.fillRect(58, 626, 908 * clamp(srNum(progress, 0), 0, 1), 5);
      texture.needsUpdate = true;
    }
    return { sprite, set };
  }

  const hud = makeHud();

  function updateLanguage(state){
    const language = state.language || 'vi';
    if (language === languageKey) return;
    languageKey = language;
    const lang = languageIndex[language] ?? 0;
    textPlanes.forEach(item => item.plane.userData.setText(item.values[lang] || item.values[0] || ''));
  }

  function updateHud(state){
    const values = state.displayParams || state.params || [];
    const metrics = lesson.metrics || [];
    const signature = metrics.map(metric => srNum(metric.calc?.(null, values), 0).toFixed(metric.digits ?? 2)).join('|');
    const key = `${state.language || 'vi'}|${values.map(value => srNum(value, 0).toFixed(4)).join('|')}|${signature}|${Math.round(srNum(state.progress, 0) * 140)}|${state.selectedComponent || ''}`;
    if (key === hudKey) return;
    hudKey = key;
    const selected = Math.max(0, lesson.params.length) + Math.max(0, metrics.findIndex(metric => state.selectedComponent && metric.componentKey === state.selectedComponent));
    hud.set(state.language || 'vi', values, state.progress, selected > lesson.params.length - 1 ? selected : -1);
  }

  function finishFrame(time, state, delta, controls, layout = {}){
    const t = srNum(state.visualTime, time * .001);
    updateLanguage(state);
    const hideHud = Boolean(layout.hideHud);
    hud.sprite.visible = !hideHud;
    const aspect = camera.aspect || 1;
    const narrow = aspect < 1;
    const compact = aspect < 1.32;
    const focusTarget = state.componentFocus ? 1 : 0;
    focusBlend += (focusTarget - focusBlend) * (1 - Math.exp(-Math.max(0, delta) / 140));
    const baseScale = narrow ? srNum(layout.narrowScale, .68) : compact ? srNum(layout.compactScale, .82) : srNum(layout.scale, .96);
    root.scale.setScalar(baseScale * (1 - focusBlend * .06));
    const basePosition = narrow ? layout.narrowPosition : compact ? layout.compactPosition : layout.position;
    const px = basePosition?.[0] ?? (narrow ? 0 : compact ? -.35 : -1.55);
    const py = basePosition?.[1] ?? (narrow ? -1.25 : compact ? -.35 : 0);
    const pz = basePosition?.[2] ?? 0;
    root.position.set(px, py + (reducedMotion ? 0 : Math.sin(t * .22) * .012), pz);
    if (!hideHud){
      updateHud(state);
      const panelScale = narrow ? srNum(layout.narrowHudScale, 1.12) : compact ? srNum(layout.compactHudScale, .6) : srNum(layout.hudScale, .67);
      hud.sprite.scale.set(3.95 * panelScale, 2.625 * panelScale, 1);
      const hudPosition = narrow ? layout.narrowHudPosition : compact ? layout.compactHudPosition : layout.hudPosition;
      hud.sprite.position.set(hudPosition?.[0] ?? (narrow ? 0 : compact ? 0 : 3.45), hudPosition?.[1] ?? (narrow ? 1.05 : compact ? 2.5 : .03), hudPosition?.[2] ?? -8.4);
      hud.sprite.material.opacity = .98 * (1 - focusBlend * .42);
    }
    const distance = (narrow ? srNum(layout.narrowDistance, 13.7) : compact ? srNum(layout.compactDistance, 13.2) : srNum(layout.distance, 14.2)) * controls.zoom * (state.componentFocus ? .93 : 1);
    srSubjectCamera(THREE, camera, controls, distance);
    camera.updateMatrixWorld(true);
    root.updateMatrixWorld(true);
    highlighter.update();
  }

  function labels(specs){
    const components = SUBJECT_COMPONENTS[lesson.id] || [];
    return specs.filter(Boolean).map(spec => {
      const component = components.find(item => item.key === spec.key);
      const point = typeof spec.point === 'function' ? spec.point() : spec.object ? spec.object.localToWorld(spec.point || new THREE.Vector3()) : new THREE.Vector3(...(spec.position || [0, 0, 0]));
      return { key: spec.key, point, label: component?.label || spec.label || [spec.key, spec.key, spec.key, spec.key, spec.key, spec.key] };
    });
  }

  function api(update, labelSpecs){
    return {
      scene, camera, renderer, root,
      update(time, state, delta, controls){
        update(time, state, delta, controls, { t: srNum(state.visualTime, time * .001), motionTime: reducedMotion ? 0 : srNum(state.visualTime, time * .001), reducedMotion, finish: layout => finishFrame(time, state, delta, controls, layout) });
      },
      labels: () => labels(labelSpecs),
      pick: (clientX, clientY) => srPickSubjectObject(THREE, camera, renderer, root, clientX, clientY),
      setHighlight: key => highlighter.set(key),
      dispose: () => srDisposeSubjectScene(scene)
    };
  }

  return {
    scene, camera, renderer, root, highlighter, reducedMotion,
    standard, part, mesh, sphere, box, cylinder, torus, arrow, curve, line, particles, glow, grid, makeTextPlane, makeHud, updateLanguage, updateHud, finishFrame, labels, api
  };
}

function srDisposeSubjectScene(scene){
  const geometries = new Set();
  const materials = new Set();
  const textures = new Set();
  scene.traverse(object => {
    if (object.geometry) geometries.add(object.geometry);
    const list = Array.isArray(object.material) ? object.material : object.material ? [object.material] : [];
    list.forEach(material => {
      materials.add(material);
      Object.values(material).forEach(value => {
        if (value && value.isTexture) textures.add(value);
      });
    });
  });
  if (scene.environment?.isTexture) scene.environment.dispose();
  textures.forEach(texture => texture.dispose?.());
  materials.forEach(material => material.dispose?.());
  geometries.forEach(geometry => geometry.dispose?.());
  scene.clear();
}

function srSubjectHighlighter(THREE, scene, root){
  const box = new THREE.Box3();
  const helper = new THREE.Box3Helper(box, 0xf0b3ff);
  helper.material.transparent = true;
  helper.material.opacity = .86;
  helper.material.depthTest = false;
  helper.renderOrder = 8;
  helper.visible = false;
  scene.add(helper);
  let target = null;
  return {
    set(key){
      target = null;
      if (key){
        root.traverse(object => {
          if (!target && object.userData.partKey === key) target = object;
        });
      }
      helper.visible = Boolean(target);
      this.update();
    },
    update(){
      if (!target) return;
      target.traverse(object => {
        if ((object.isPoints || object.isLine) && object.geometry) object.geometry.computeBoundingBox();
      });
      box.setFromObject(target).expandByScalar(.035);
      helper.updateMatrixWorld(true);
    }
  };
}

function srIsObjectVisible(object, root){
  let current = object;
  while (current){
    if (current.visible === false) return false;
    if (current === root) break;
    current = current.parent;
  }
  return true;
}

function srPickSubjectObject(THREE, camera, renderer, root, clientX, clientY){
  const rect = renderer.domElement.getBoundingClientRect();
  if (rect.width < 2 || rect.height < 2) return '';
  const pointer = new THREE.Vector2(
    (clientX - rect.left) / rect.width * 2 - 1,
    -(clientY - rect.top) / rect.height * 2 + 1
  );
  const raycaster = new THREE.Raycaster();
  raycaster.params.Points.threshold = .08;
  raycaster.params.Line.threshold = .05;
  raycaster.setFromCamera(pointer, camera);
  const hits = raycaster.intersectObjects(root.children, true);
  for (const hit of hits){
    if (!srIsObjectVisible(hit.object, root)) continue;
    let object = hit.object;
    while (object && object !== root){
      if (object.userData.ignorePick){ object = null; break; }
      if (object.userData.partKey) return object.userData.partKey;
      object = object.parent;
    }
  }
  return '';
}

function srSubjectCamera(THREE, camera, controls, distance){
  const cp = Math.cos(controls.pitch);
  const target = controls.target || new THREE.Vector3();
  camera.position.set(
    target.x + Math.sin(controls.yaw) * cp * distance,
    target.y + Math.sin(controls.pitch) * distance,
    target.z + Math.cos(controls.yaw) * cp * distance
  );
  camera.lookAt(target);
}

function srApplySubjectCamera(ctx, width, height, camera){
  const yaw = srNum(camera && camera.yaw, 0);
  const pitch = srNum(camera && camera.pitch, 0);
  const zoom = clamp(srNum(camera && camera.zoom, 1), .62, 1.65);
  const cosYaw = Math.cos(yaw);
  const scaleX = cosYaw >= 0 ? .22 + cosYaw * .78 : -.22 + cosYaw * .78;
  const scaleY = Math.max(.32, Math.cos(pitch));
  const focusX = clamp(srNum(camera && camera.focusX, .5), 0, 1);
  const focusY = clamp(srNum(camera && camera.focusY, .5), 0, 1);
  ctx.translate(width * .5 + Math.sin(yaw) * width * .018, height * .5 + Math.sin(pitch) * height * .025);
  ctx.transform(scaleX, Math.sin(yaw) * .1, Math.sin(pitch) * .14, scaleY, 0, 0);
  ctx.scale(zoom, zoom);
  ctx.translate(-width * focusX, -height * focusY);
}

function srSubjectGlowMaterial(THREE, color, opacity){
  return new THREE.ShaderMaterial({
    uniforms: { glowColor: { value: new THREE.Color(color) }, glowOpacity: { value: opacity } },
    vertexShader: 'varying vec3 vNormal; varying vec3 vPosition; void main(){ vNormal=normalize(normalMatrix*normal); vec4 mv=modelViewMatrix*vec4(position,1.0); vPosition=mv.xyz; gl_Position=projectionMatrix*mv; }',
    fragmentShader: 'uniform vec3 glowColor; uniform float glowOpacity; varying vec3 vNormal; varying vec3 vPosition; void main(){ float rim=pow(1.0-abs(dot(normalize(vNormal),normalize(-vPosition))),2.4); gl_FragColor=vec4(glowColor,rim*glowOpacity); }',
    transparent: true,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
    side: THREE.DoubleSide
  });
}

function srSubjectGlowSprite(THREE, color, scale, opacity){
  const canvas = document.createElement('canvas');
  canvas.width = canvas.height = 128;
  const ctx = canvas.getContext('2d');
  const gradient = ctx.createRadialGradient(64, 64, 0, 64, 64, 64);
  gradient.addColorStop(0, 'rgba(255,255,255,0.95)');
  gradient.addColorStop(0.16, 'rgba(255,255,255,0.58)');
  gradient.addColorStop(0.42, 'rgba(255,255,255,0.16)');
  gradient.addColorStop(1, 'rgba(255,255,255,0)');
  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, 128, 128);
  const texture = new THREE.CanvasTexture(canvas);
  texture.minFilter = THREE.LinearFilter;
  texture.magFilter = THREE.LinearFilter;
  const material = new THREE.SpriteMaterial({ map: texture, color, transparent: true, opacity, blending: THREE.AdditiveBlending, depthWrite: false, depthTest: true });
  const sprite = new THREE.Sprite(material);
  sprite.scale.set(scale, scale, 1);
  return sprite;
}

function srSubjectDiskMaterial(THREE){
  return new THREE.ShaderMaterial({
    uniforms: { uTime: { value: 0 }, uActivity: { value: .55 } },
    vertexShader: 'varying vec3 vLocal; void main(){ vLocal=position; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0); }',
    fragmentShader: 'uniform float uTime; uniform float uActivity; varying vec3 vLocal; void main(){ float r=length(vLocal.xy); float q=clamp((r-1.28)/4.5,0.0,1.0); float a=atan(vLocal.y,vLocal.x); vec3 hot=vec3(1.0,0.97,0.78); vec3 gold=vec3(1.0,0.55,0.12); vec3 red=vec3(0.62,0.07,0.025); vec3 violet=vec3(0.42,0.08,0.62); vec3 color=mix(hot,gold,smoothstep(0.02,0.36,q)); color=mix(color,vec3(1.0,0.36,0.055),smoothstep(0.32,0.7,q)); color=mix(color,red,smoothstep(0.64,0.88,q)); color=mix(color,violet,smoothstep(0.72,1.0,q)); float swirl=sin(r*34.0-a*4.0-uTime*(1.2+2.4/(r+0.5))); float fine=sin(r*88.0+a*7.0+uTime*1.8)*0.5+0.5; float filament=pow(max(0.0,sin(r*112.0-a*9.0-uTime*2.6)),10.0); float doppler=0.76+0.42*(0.5+0.5*sin(a+uTime*0.07)); float bands=0.7+0.17*swirl+0.1*fine+0.08*filament; float edge=smoothstep(0.0,0.055,q)*(1.0-smoothstep(0.9,1.0,q)); float alpha=edge*(0.34+0.28*uActivity)*bands*doppler; color=mix(color,hot,(1.0-smoothstep(0.0,0.2,q))*0.22); gl_FragColor=vec4(color*(0.9+doppler*0.42+uActivity*0.24),alpha); }',
    transparent: true,
    side: THREE.DoubleSide,
    blending: THREE.AdditiveBlending,
    depthWrite: false
  });
}

function srSubjectJetMaterial(THREE, color){
  return new THREE.ShaderMaterial({
    uniforms: { jetColor: { value: new THREE.Color(color) }, jetTime: { value: 0 }, jetActivity: { value: .55 } },
    vertexShader: 'varying vec2 vUv; varying vec3 vNormal; varying vec3 vView; void main(){ vUv=uv; vNormal=normalize(normalMatrix*normal); vec4 mv=modelViewMatrix*vec4(position,1.0); vView=-mv.xyz; gl_Position=projectionMatrix*mv; }',
    fragmentShader: 'uniform vec3 jetColor; uniform float jetTime; uniform float jetActivity; varying vec2 vUv; varying vec3 vNormal; varying vec3 vView; void main(){ float rim=pow(1.0-abs(dot(normalize(vNormal),normalize(vView))),1.4); float fade=pow(1.0-vUv.y,0.72); float pulse=0.82+0.18*sin(vUv.y*28.0-jetTime*4.0); float alpha=(0.1+rim*0.55)*fade*pulse*(0.5+jetActivity*0.65); gl_FragColor=vec4(jetColor*(1.1+rim*0.8),alpha); }',
    transparent: true,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
    side: THREE.DoubleSide
  });
}

function srSubjectPlasmaMaterial(THREE, additive = true){
  return new THREE.ShaderMaterial({
    uniforms: { plasmaTime: { value: 0 }, plasmaHeat: { value: .65 }, plasmaField: { value: .65 } },
    vertexShader: 'varying vec2 vUv; varying vec3 vNormal; varying vec3 vView; void main(){ vUv=uv; vNormal=normalize(normalMatrix*normal); vec4 mv=modelViewMatrix*vec4(position,1.0); vView=-mv.xyz; gl_Position=projectionMatrix*mv; }',
    fragmentShader: 'uniform float plasmaTime; uniform float plasmaHeat; uniform float plasmaField; varying vec2 vUv; varying vec3 vNormal; varying vec3 vView; float hash31(vec3 p){ p=fract(p*0.1031); p+=dot(p,p.yzx+33.33); return fract((p.x+p.y)*p.z); } float noise3(vec3 p){ vec3 i=floor(p); vec3 f=fract(p); f=f*f*(3.0-2.0*f); return mix(mix(mix(hash31(i),hash31(i+vec3(1,0,0)),f.x),mix(hash31(i+vec3(0,1,0)),hash31(i+vec3(1,1,0)),f.x),f.y),mix(mix(hash31(i+vec3(0,0,1)),hash31(i+vec3(1,0,1)),f.x),mix(hash31(i+vec3(0,1,1)),hash31(i+vec3(1,1,1)),f.x),f.y),f.z); } float fbm(vec3 p){ float value=0.0; float amp=0.5; for(int i=0;i<4;i++){ value+=amp*noise3(p); p=p*2.03+vec3(7.1,3.7,5.9); amp*=0.5; } return value; } void main(){ vec2 uv=vUv; float rim=pow(1.0-abs(dot(normalize(vNormal),normalize(vView))),1.7); float turbulence=fbm(vec3(uv*vec2(8.0,4.5),plasmaTime*0.11)); float spiral=sin(uv.x*31.0+uv.y*19.0+turbulence*10.0-plasmaTime*(0.9+plasmaField*0.8)); float filament=pow(max(0.0,sin(uv.x*78.0-uv.y*36.0+turbulence*13.0-plasmaTime*1.8)),9.0); float heat=clamp(0.28+turbulence*0.72+spiral*0.13+filament*0.16,0.0,1.0); vec3 deep=vec3(0.12,0.015,0.32); vec3 violet=vec3(0.46,0.08,0.9); vec3 magenta=vec3(0.95,0.18,0.55); vec3 orange=vec3(1.0,0.48,0.13); vec3 whiteHot=vec3(1.0,0.93,0.8); vec3 color=mix(deep,violet,smoothstep(0.08,0.46,heat)); color=mix(color,magenta,smoothstep(0.38,0.72,heat)); color=mix(color,orange,smoothstep(0.64,0.9,heat)); color=mix(color,whiteHot,clamp(plasmaHeat*0.22+rim*0.18+filament*0.16,0.0,0.72)); float alpha=(0.84+rim*0.14+filament*0.04)*(0.86+plasmaHeat*0.12); gl_FragColor=vec4(color*(0.94+heat*0.28),alpha); }',
    transparent: true,
    blending: additive ? THREE.AdditiveBlending : THREE.NormalBlending,
    depthWrite: false,
    side: THREE.DoubleSide
  });
}


function buildSubject3DScene(THREE, subject, lesson, sim){
  if (subject === 'astronomy' && lesson.id === 'proton-proton') return srBuildProtonProtonScene(THREE, lesson, sim);
  if (subject === 'astronomy' && lesson.id === 'cno-cycle') return srBuildCnoCycleScene(THREE, lesson, sim);
  if (subject === 'astronomy' && lesson.id === 'red-dwarf-life') return srBuildRedDwarfScene(THREE, lesson, sim);
  if (subject === 'astronomy' && lesson.id === 'sun-life') return srBuildSunLifeScene(THREE, lesson, sim);
  if (subject === 'astronomy' && lesson.id === 'supergiant-life') return srBuildSupergiantLifeScene(THREE, lesson, sim);
  if (subject === 'astronomy' && lesson.id === 'planetary-orbit') return srBuildPlanetaryOrbitScene(THREE, lesson, sim);
  if (subject === 'astronomy' && lesson.id === 'kepler-laws') return srBuildKeplerLawsScene(THREE, lesson, sim);
  if (subject === 'astronomy' && lesson.id === 'cosmic-velocities') return srBuildCosmicVelocitiesScene(THREE, lesson, sim);
  if (subject === 'astronomy' && lesson.id === 'tides') return srBuildTidesScene(THREE, lesson, sim);
  if (subject === 'astronomy' && lesson.id === 'eclipses') return srBuildEclipsesScene(THREE, lesson, sim);
  if (subject === 'astronomy' && lesson.id === 'spectral-class') return srBuildStellarSpectrumScene(THREE, lesson, sim);
  if (subject === 'astronomy' && lesson.id === 'hertzsprung-russell') return srBuildHertzsprungRussellScene(THREE, lesson, sim);
  if (subject === 'astronomy' && lesson.id === 'doppler-shift') return srBuildDopplerShiftScene(THREE, lesson, sim);
  if (subject === 'astronomy' && lesson.id === 'exoplanet-transit') return srBuildExoplanetTransitScene(THREE, lesson, sim);
  if (subject === 'astronomy' && lesson.id === 'black-hole-lensing') return srBuildBlackHoleScene(THREE, lesson);
  if (subject === 'nuclear' && lesson.id === 'tokamak-cross-section') return srBuildTokamakScene(THREE, lesson);
  if (subject === 'nuclear' && lesson.id === 'chain-fast') return srBuildChainReactionScene(THREE, lesson, sim);
  if (subject === 'nuclear' && lesson.id === 'reactor-control') return srBuildReactorControlScene(THREE, lesson, sim);
  if (subject === 'nuclear' && lesson.id === 'critical-threshold') return srBuildCriticalThresholdScene(THREE, lesson, sim);
  if (subject === 'nuclear' && lesson.id === 'neutron-density') return srBuildNeutronDensityScene(THREE, lesson, sim);
  if (subject === 'nuclear' && lesson.id === 'alpha-beta-magnetic') return srBuildAlphaBetaMagneticScene(THREE, lesson, sim);
  if (subject === 'nuclear' && lesson.id === 'gamma-shield') return srBuildGammaShieldScene(THREE, lesson, sim);
  if (subject === 'nuclear' && lesson.id === 'half-life') return srBuildHalfLifeScene(THREE, lesson, sim);
  if (subject === 'nuclear' && lesson.id === 'isotope-dating') return srBuildIsotopeDatingScene(THREE, lesson, sim);
  if (subject === 'nuclear' && lesson.id === 'binding-energy') return srBuildBindingEnergyScene(THREE, lesson, sim);
  if (subject === 'nuclear' && lesson.id === 'core-overheat') return srBuildCoreOverheatScene(THREE, lesson, sim);
  if (subject === 'nuclear' && lesson.id === 'passive-safety') return srBuildPassiveSafetyScene(THREE, lesson, sim);
  if (subject === 'nuclear' && lesson.id === 'neutron-moderation') return srBuildNeutronModerationScene(THREE, lesson, sim);
  if (subject === 'nuclear' && ['u235-fission', 'dt-fusion-lawson'].includes(lesson.id)) return srBuildReactionScene(THREE, lesson);
  if (subject === 'earth' && lesson.id === 'earth-layers') return srBuildEarthLayersScene(THREE, lesson, sim);
  if (subject === 'earth') return buildEarthLesson3DScene(THREE, lesson, sim);
  if (subject === 'physics') return buildPhysicsLesson3DScene(THREE, lesson, sim);
  if (subject === 'biology') return buildBiologyLesson3DScene(THREE, lesson, sim);
  throw new Error('Unsupported 3D lesson');
}

Object.assign(window, {
  srEarthSceneKit,
  srDisposeSubjectScene,
  srSubjectHighlighter,
  srPickSubjectObject,
  srSubjectCamera,
  srApplySubjectCamera,
  srSubjectGlowMaterial,
  srSubjectGlowSprite,
  srSubjectDiskMaterial,
  srSubjectJetMaterial,
  srSubjectPlasmaMaterial,
  buildSubject3DScene
});
