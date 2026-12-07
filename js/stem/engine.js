'use strict';

  const THREE_LOCAL_URL = 'assets/vendor/three.min.js';
  const THREE_KIT_URL = 'js/scenes-3d/three-kit.js';
  const SUBJECT_SCENE_URLS = {
    astronomy: 'js/scenes-3d/astronomy.js',
    nuclear: 'js/scenes-3d/nuclear.js',
    earth: 'js/scenes-3d/earth.js',
    physics: 'js/scenes-3d/physics.js',
    biology: 'js/scenes-3d/biology.js'
  };
  const SUBJECT_OBSERVE_KEYS = {
    nuclear: 'nuclearObserve',
    astronomy: 'astronomyObserve',
    earth: 'earthObserve',
    physics: 'physicsObserve',
    biology: 'biologyObserve'
  };
  const SUBJECT_PROCESS_KEYS = {
    nuclear: 'nuclearProcess',
    astronomy: 'astronomyProcess',
    earth: 'earthProcess',
    physics: 'physicsProcess',
    biology: 'biologyProcess'
  };
  const SUBJECT_CAPTION_KEYS = {
    nuclear: 'nuclearCaption',
    astronomy: 'astroCaption',
    earth: 'earthCaption',
    physics: 'physicsCaption',
    biology: 'biologyCaption'
  };
  const SUBJECT_BACKDROP_GRADIENTS = {
    nuclear: '#0b2134',
    astronomy: '#0a1730',
    earth: '#0b2938',
    physics: '#0a1d38',
    biology: '#072722'
  };
  function subjectRoomTarget(subject) {
    return ['earth', 'physics', 'biology'].includes(subject) ? 'earth' : subject;
  }
  const scriptLoadCache = new Map();

  function loadLocalScriptOnce(src, timeoutMs = 24000){
    if (scriptLoadCache.has(src)) return scriptLoadCache.get(src);
    const promise = new Promise((resolve, reject) => {
      const script = document.createElement('script');
      let settled = false;
      const timer = setTimeout(() => finish(new Error(`Script load timeout: ${src}`)), timeoutMs);
      const finish = error => {
        if (settled) return;
        settled = true;
        clearTimeout(timer);
        script.onload = null;
        script.onerror = null;
        if (error){
          script.remove();
          scriptLoadCache.delete(src);
          reject(error);
        } else {
          resolve();
        }
      };
      script.src = src;
      script.async = true;
      script.onload = () => finish(null);
      script.onerror = () => finish(new Error(`Script unavailable: ${src}`));
      document.head.appendChild(script);
    });
    scriptLoadCache.set(src, promise);
    return promise;
  }

  async function loadSubject3DBundle(subject){
    if (!window.THREE){
      await loadLocalScriptOnce(THREE_LOCAL_URL);
    }
    if (!window.THREE) throw new Error('Three.js unavailable');
    subjectThreeReady = true;
    await loadLocalScriptOnce(THREE_KIT_URL);
    const sceneUrl = SUBJECT_SCENE_URLS[subject];
    if (sceneUrl) await loadLocalScriptOnce(sceneUrl);
    return window.THREE;
  }
  let subjectThreePromise = null;
  let subjectThreeReady = false;
  let subjectHybrid = { active: null };

  function renderSubjectDetailValues(id, items){
    const root = document.getElementById(id);
    if (!root) return;
    const key = items.map(item => item.label).join('\u0001');
    if (root._subjectValuesKey !== key || root.children.length !== items.length){
      root.replaceChildren(...items.map(item => {
        const span = document.createElement('span');
        const value = document.createElement('b');
        span.append(document.createTextNode(`${item.label}: `), value);
        return span;
      }));
      root._subjectValuesKey = key;
    }
    items.forEach((item, index) => {
      const node = root.children[index]?.querySelector('b');
      const text = subjectValue(item.value, item.digits, item.unit);
      if (node && node.textContent !== text) node.textContent = text;
    });
  }

  function earthProfileAt(depth, gradient){
    const value = clamp(srNum(depth, 0), 0, 6371);
    let upper = EARTH_PROFILE_NODES[0], lower = EARTH_PROFILE_NODES[EARTH_PROFILE_NODES.length - 1];
    for (let i = 1; i < EARTH_PROFILE_NODES.length; i++){
      if (value <= EARTH_PROFILE_NODES[i].depth){ upper = EARTH_PROFILE_NODES[i - 1]; lower = EARTH_PROFILE_NODES[i]; break; }
    }
    const mix = lower.depth === upper.depth ? 0 : (value - upper.depth) / (lower.depth - upper.depth);
    const shallowFactor = Math.min(value, 100) / 100;
    const baselineTemperature = upper.temperature + (lower.temperature - upper.temperature) * mix;
    return {
      temperature: Math.max(15, baselineTemperature + (srNum(gradient, 25) - 25) * 35 * shallowFactor),
      pressure: upper.pressure + (lower.pressure - upper.pressure) * mix,
      density: upper.density + (lower.density - upper.density) * mix
    };
  }

  function earthLayerForDepth(depth){
    const value = clamp(srNum(depth, 0), 0, 6371);
    if (value < 70) return 0;
    if (value < 2890) return 1;
    if (value < 5150) return 2;
    return 3;
  }

  function resetEarthLessonState(sim){
    sim.earthMode = 'structure';
    sim.earthCut = .25;
    sim.earthLayer = -1;
    sim.earthHovered = -1;
    sim.earthQuizAnswers = [null, null, null, null, null];
    sim._earthChartKey = '';
    sim._earthQuizKey = '';
  }

  function refreshEarthLabControls(subject){
    const sim = subjectSimulations[subject];
    const lesson = subjectLesson(subject);
    const screen = els.subjectScreens?.[subject];
    if (!sim || !screen) return;
    const enabled = subject === 'earth' && lesson?.id === 'earth-layers';
    const lab = screen.querySelector('[data-earth-lab-ui]');
    if (lab){
      lab.hidden = !enabled;
      lab.querySelectorAll('[data-earth-mode]').forEach(button => {
        const labelKey = button.dataset.earthMode === 'structure' ? STEM_UI.earthStructureMode : button.dataset.earthMode === 'seismic' ? STEM_UI.earthSeismicMode : STEM_UI.earthMagneticMode;
        button.textContent = stemTr(labelKey);
        button.setAttribute('aria-pressed', String(button.dataset.earthMode === sim.earthMode));
        button.title = stemTr(labelKey);
      });
      lab.querySelectorAll('[data-earth-cut]').forEach(button => {
        const cut = Number(button.dataset.earthCut);
        const cutLabel = Math.abs(cut - .125) < .001 ? STEM_UI.earthCutEighth : Math.abs(cut - .25) < .001 ? STEM_UI.earthCutQuarter : STEM_UI.earthCutHalf;
        button.title = stemTr(cutLabel);
        button.setAttribute('aria-label', stemTr(cutLabel));
        button.setAttribute('aria-pressed', String(Math.abs(cut - srNum(sim.earthCut, .25)) < .001));
      });
      lab.querySelectorAll('[data-earth-language]').forEach(button => {
        button.setAttribute('aria-pressed', String(button.dataset.earthLanguage === state.language));
      });
      const groups = lab.querySelectorAll('[role="group"]');
      if (groups[0]) groups[0].setAttribute('aria-label', stemTr(STEM_UI.earthModeLabel));
      if (groups[1]) groups[1].setAttribute('aria-label', stemTr(STEM_UI.earthCutLabel));
      if (groups[2]) groups[2].setAttribute('aria-label', stemTr(STEM_UI.earthQuickLanguage));
    }
    const extra = document.querySelector('[data-earth-extra]');
    if (extra) extra.hidden = !enabled;
  }

  function renderEarthLayerCard(sim, previewIndex){
    const card = document.getElementById('earthLayerCard');
    if (!card) return;
    const preview = Number.isInteger(previewIndex) && previewIndex >= 0 ? previewIndex : -1;
    const selected = preview >= 0 ? preview : Number.isInteger(sim.earthLayer) && sim.earthLayer >= 0 ? sim.earthLayer : earthLayerForDepth(sim.params[0]);
    const layer = EARTH_LAYER_DATA[selected];
    card.innerHTML = `<div class="earth-layer-desc"><strong style="color:${layer.color}">${stemTr(layer.name)}</strong>${stemTr(layer.description)}</div><div><strong>${stemTr(STEM_UI.earthThickness)}</strong>${stemTr(layer.thickness)}</div><div><strong>${stemTr(STEM_UI.earthState)}</strong>${stemTr(layer.state)}</div><div><strong>${stemTr(STEM_UI.earthComposition)}</strong>${stemTr(layer.composition)}</div><div><strong>${stemTr(STEM_UI.earthTemperature)}</strong>${stemTr(layer.temperature)}</div><div><strong>${stemTr(STEM_UI.earthPressure)}</strong>${stemTr(layer.pressure)}</div>`;
    document.querySelectorAll('[data-earth-layer-choice]').forEach(button => {
      button.setAttribute('aria-pressed', String(Number(button.dataset.earthLayerChoice) === selected));
    });
  }

  function renderEarthDepthChart(sim){
    const svg = document.getElementById('earthDepthChart');
    if (!svg) return;
    const depth = clamp(srNum(sim.params[0], 0), 0, 6371);
    const gradient = clamp(srNum(sim.params[1], 25), 10, 40);
    const profile = earthProfileAt(depth, gradient);
    const key = `${langIndex()}|${Math.round(gradient * 10)}`;
    const left = 38, right = 346, top = 12, bottom = 158;
    const yFor = value => top + clamp(value, 0, 6371) / 6371 * (bottom - top);
    if (sim._earthChartKey !== key){
      const profiles = [
        { name: 'temp', color: '#ef7b32', field: 'temperature', min: 0, max: 5600 },
        { name: 'pressure', color: '#3479c8', field: 'pressure', min: 0, max: 380 },
        { name: 'density', color: '#7d62ba', field: 'density', min: 2, max: 13.5 }
      ];
      let markup = '';
      [0, 1000, 2000, 3000, 4000, 5000, 6000].forEach(value => {
        const y = yFor(value);
        markup += `<line class="depth-tick" x1="${left}" y1="${y}" x2="${right}" y2="${y}"/><text x="${left - 7}" y="${y + 3}" text-anchor="end">${value === 0 ? '0' : `${value / 1000}k`}</text>`;
      });
      profiles.forEach(item => {
        let path = '';
        for (let i = 0; i <= 64; i++){
          const sampleDepth = i / 64 * 6371;
          const sample = earthProfileAt(sampleDepth, gradient)[item.field];
          const x = left + clamp((sample - item.min) / (item.max - item.min), 0, 1) * (right - left);
          path += `${i ? 'L' : 'M'}${x.toFixed(2)},${yFor(sampleDepth).toFixed(2)}`;
        }
        markup += `<path class="profile ${item.name}" d="${path}"/>`;
      });
      markup += `<line class="depth-guide" data-depth-guide x1="${left}" y1="${yFor(depth)}" x2="${right}" y2="${yFor(depth)}"/>`;
      profiles.forEach(item => {
        const x = left + clamp((profile[item.field] - item.min) / (item.max - item.min), 0, 1) * (right - left);
        markup += `<circle data-depth-point="${item.name}" cx="${x}" cy="${yFor(depth)}" r="3.2" fill="${item.color}"/>`;
      });
      markup += `<text data-depth-marker x="${right}" y="${Math.max(top + 8, yFor(depth) - 5)}" text-anchor="end">${Math.round(depth)} km</text>`;
      svg.innerHTML = markup;
      svg.setAttribute('aria-label', stemTr(STEM_UI.earthProfileTitle));
      sim._earthChartKey = key;
    }
    const guide = svg.querySelector('[data-depth-guide]');
    if (guide){ guide.setAttribute('y1', String(yFor(depth))); guide.setAttribute('y2', String(yFor(depth))); }
    [
      ['temp', profile.temperature, 0, 5600, '#ef7b32'],
      ['pressure', profile.pressure, 0, 380, '#3479c8'],
      ['density', profile.density, 2, 13.5, '#7d62ba']
    ].forEach(([name, value, min, max, color]) => {
      const circle = svg.querySelector(`[data-depth-point="${name}"]`);
      if (!circle) return;
      circle.setAttribute('cx', String(left + clamp((value - min) / (max - min), 0, 1) * (right - left)));
      circle.setAttribute('cy', String(yFor(depth)));
      circle.setAttribute('fill', color);
    });
    const marker = svg.querySelector('[data-depth-marker]');
    if (marker){ marker.setAttribute('y', String(Math.max(top + 8, yFor(depth) - 5))); marker.textContent = `${Math.round(depth)} km`; }
    const readout = document.getElementById('earthDepthReadout');
    if (readout) readout.textContent = subjectValue(depth, 0, 'km');
    const temp = document.getElementById('earthTempValue');
    const pressure = document.getElementById('earthPressureValue');
    const density = document.getElementById('earthDensityValue');
    if (temp) temp.textContent = subjectValue(profile.temperature, 0, '°C');
    if (pressure) pressure.textContent = subjectValue(profile.pressure, 1, 'GPa');
    if (density) density.textContent = subjectValue(profile.density, 2, 'g/cm³');
  }

  function stemQuizLabels(){
    return {
      kicker: STEM_UI.earthQuizKicker,
      earthTitle: STEM_UI.earthQuizTitle,
      title: ['câu hỏi kiểm tra kiến thức', 'knowledge check questions'],
      reset: STEM_UI.earthResetQuiz,
      correct: STEM_UI.earthCorrect,
      incorrect: STEM_UI.earthIncorrect
    };
  }

  function renderEarthLayersDetail(subject){
    const sim = subjectSimulations[subject];
    const lesson = subjectLesson(subject);
    if (!sim || !lesson) return;
    const enabled = subject === 'earth' && lesson.id === 'earth-layers';
    const extra = document.querySelector('[data-earth-extra]');
    if (extra) extra.hidden = !enabled;
    if (!enabled) return;
    document.querySelectorAll('[data-earth-layer-choice]').forEach(button => { button.textContent = stemTr(EARTH_LAYER_DATA[Number(button.dataset.earthLayerChoice)].name); });
    const headings = document.querySelectorAll('#earthDetail [data-earth-extra] .earth-section-head .stem-note-kicker');
    if (headings[0]) headings[0].textContent = stemTr(STEM_UI.earthProfileKicker);
    if (headings[1]) headings[1].textContent = stemTr(STEM_UI.earthLayerKicker);
    const titles = document.querySelectorAll('#earthDetail [data-earth-extra] .earth-section-head h4');
    if (titles[0]) titles[0].textContent = stemTr(STEM_UI.earthProfileTitle);
    if (titles[1]) titles[1].textContent = stemTr(STEM_UI.earthLayerTitle);
    const tabs = document.querySelector('.earth-layer-tabs');
    if (tabs) tabs.setAttribute('aria-label', stemTr(STEM_UI.earthLayerTitle));
    renderEarthDepthChart(sim);
    renderEarthLayerCard(sim);
  }

  function selectEarthLayer(subject, index){
    const sim = subjectSimulations[subject];
    if (!sim || subjectLesson(subject)?.id !== 'earth-layers') return;
    sim.earthLayer = clamp(Math.round(srNum(index, -1)), -1, 3);
    const active = subjectHybrid?.active;
    if (active?.subject === subject) active.api?.setSelected?.(sim.earthLayer);
    renderEarthLayerCard(sim);
    requestSubjectDraw(subject);
    ensureSubjectSmoothing(subject);
  }

  function renderTokamakScience(subject){
    const panel = document.querySelector('[data-tokamak-science]');
    const sim = subjectSimulations[subject];
    const lesson = subjectLesson(subject);
    const hidden = !panel || !sim || !lesson || lesson.id !== 'tokamak-cross-section';
    if (!panel) return;
    if (panel.hidden !== hidden) panel.hidden = hidden;
    if (hidden) return;
    const language = langIndex();
    const setText = (selector, value) => {
      const node = panel.querySelector(selector);
      if (node && node.textContent !== value) node.textContent = value;
    };
    if (panel.dataset.scienceLanguage !== String(language)){
      setText('[data-tokamak-science-kicker]', stemTr(STEM_UI.tokamakScienceKicker));
      setText('[data-tokamak-science-title]', stemTr(STEM_UI.tokamakScienceTitle));
      setText('[data-tokamak-science-subtitle]', stemTr(STEM_UI.tokamakScienceSubtitle));
      setText('[data-tokamak-core-title]', stemTr(STEM_UI.tokamakCoreTitle));
      setText('[data-tokamak-energy-title]', stemTr(STEM_UI.tokamakEnergyTitle));
      setText('[data-tokamak-live-title]', stemTr(STEM_UI.tokamakLiveTitle));
      setText('[data-tokamak-live-tag]', stemTr(STEM_UI.tokamakLiveTag));
      setText('[data-tokamak-safety-factor]', stemTr(STEM_UI.tokamakSafetyFactor));
      setText('[data-tokamak-normalized-beta]', stemTr(STEM_UI.tokamakNormalizedBeta));
      setText('[data-tokamak-magnetic-energy]', stemTr(STEM_UI.tokamakMagneticEnergy));
      setText('[data-tokamak-magnetic-note]', stemTr(STEM_UI.tokamakMagneticNote));
      setText('[data-tokamak-science-caution]', stemTr(STEM_UI.tokamakScienceCaution));
      const stats = panel.querySelector('[data-tokamak-stats]');
      const cards = panel.querySelector('[data-tokamak-cards]');
      const flow = panel.querySelector('[data-tokamak-flow]');
      if (stats) stats.innerHTML = TOKAMAK_SCIENCE.stats.map(item => `<article><strong>${stemTr(item.value)}</strong><span>${stemTr(item.label)}</span></article>`).join('');
      if (cards) cards.innerHTML = TOKAMAK_SCIENCE.cards.map((item, index) => `<article><span class="tokamak-card-index">0${index + 1}</span><h6>${stemTr(item.title)}</h6><p>${stemTr(item.text)}</p></article>`).join('');
      if (flow) flow.innerHTML = TOKAMAK_SCIENCE.flow.map((item, index) => `<article><span class="tokamak-flow-step">0${index + 1}</span><div><h6>${stemTr(item.title)}</h6><p>${stemTr(item.text)}</p></div></article>`).join('');
      panel.dataset.scienceLanguage = String(language);
    }
    const values = lesson.metrics.map(metric => metric.calc(sim.progress, sim.params));
    const q = srNum(values[0], 0);
    const magnetic = srNum(values[1], 0);
    const beta = srNum(values[2], 0);
    setText('#tokamakScienceQ', subjectValue(q, lesson.metrics[0].digits, lesson.metrics[0].unit === '1' ? '' : lesson.metrics[0].unit));
    setText('#tokamakScienceMagnetic', subjectValue(magnetic, lesson.metrics[1].digits, lesson.metrics[1].unit === '1' ? '' : lesson.metrics[1].unit));
    setText('#tokamakScienceBeta', subjectValue(beta, lesson.metrics[2].digits, lesson.metrics[2].unit));
    setText('#tokamakScienceQNote', stemTr(q < 1.5 ? TOKAMAK_SCIENCE.qLow : q < 3 ? TOKAMAK_SCIENCE.qMid : TOKAMAK_SCIENCE.qHigh));
    setText('#tokamakScienceBetaNote', stemTr(beta < 1 ? TOKAMAK_SCIENCE.betaLow : beta < 4 ? TOKAMAK_SCIENCE.betaMid : TOKAMAK_SCIENCE.betaHigh));
  }

  function renderSubjectDetail(subject){
    const sim = subjectSimulations[subject];
    const lesson = subjectLesson(subject);
    if (!sim || !lesson) return;
    const detail = SUBJECT_DETAILS[lesson.id];
    const setText = (id, value) => {
      const node = document.getElementById(id);
      if (node && node.textContent !== value) node.textContent = value;
    };
    setText(`${subject}DetailTitle`, stemTr(lesson.title));
    setText(`${subject}DetailText`, [stemTr(lesson.explanation), detail ? stemTr(detail) : '', stemTr(STEM_UI[SUBJECT_OBSERVE_KEYS[subject] || 'earthObserve'])].filter(Boolean).join(' '));
    setText(`${subject}DetailParams`, stemTr(STEM_UI.detailParams));
    setText(`${subject}DetailMetrics`, stemTr(STEM_UI.detailMetrics));
    setText(`${subject}DetailTip`, [stemTr(STEM_UI.detailTipPrefix), stemList(sim.params.map((value, index) => `${stemTr(lesson.params[index].label)} = ${subjectValue(value, lesson.params[index].digits, lesson.params[index].unit)}`)), stemList(lesson.metrics.map(metric => stemTr(metric.label)))].filter(Boolean).join(' '));
    renderSubjectDetailValues(`${subject}DetailParamValues`, sim.params.map((value, index) => ({
      label: stemTr(lesson.params[index].label),
      value,
      digits: lesson.params[index].digits,
      unit: lesson.params[index].unit
    })));
    renderSubjectDetailValues(`${subject}DetailMetricValues`, lesson.metrics.map(metric => ({
      label: stemTr(metric.label),
      value: metric.calc(sim.progress, sim.params),
      digits: metric.digits,
      unit: metric.unit
    })));
    const scopeNode = document.getElementById(`${subject}DetailScope`);
    const scopeText = `${stemTr(STEM_UI.detailScope)} ${stemTr(SUBJECT_DETAIL_SCOPE[subject])}`;
    if (scopeNode && scopeNode.textContent !== scopeText) scopeNode.textContent = scopeText;
    const modeNode = document.querySelector(`#${subject}Detail .subject-detail-mode`);
    const modeText = stemTr(STEM_UI.conceptModel);
    if (modeNode && modeNode.textContent !== modeText) modeNode.textContent = modeText;
    document.querySelectorAll(`#${subject}Detail .subject-detail-section h4`).forEach((node, index) => {
      const text = stemTr(STEM_UI.detailHeadings[index]);
      if (node.textContent !== text) node.textContent = text;
    });
    const kicker = document.querySelector(`#${subject}Detail .stem-note-kicker`);
    const kickerText = stemTr(STEM_UI.detailKicker);
    if (kicker && kicker.textContent !== kickerText) kicker.textContent = kickerText;
    renderTokamakScience(subject);
    renderEarthLayersDetail(subject);
    window.OmniLabQuiz?.render({ subject, lesson, langIdx: langIndex(), labels: stemQuizLabels() });
  }

  function refreshTokamakAssemblyControls(subject){
    const sim = subjectSimulations[subject];
    const stage = document.querySelector(`#${subject}Canvas`)?.closest('.subject-canvas-stage');
    const toolbar = stage?.querySelector('[data-tokamak-assembly]');
    if (!toolbar || !sim) return;
    const isTokamak = subject === 'nuclear' && subjectLesson(subject)?.id === 'tokamak-cross-section';
    toolbar.hidden = !isTokamak;
    if (!isTokamak) return;
    toolbar.setAttribute('aria-label', stemTr(STEM_UI.tokamakAssembly));
    const labels = { explode: STEM_UI.tokamakExplode, assemble: STEM_UI.tokamakAssemble, pause: sim.tokamakAssemblyPaused ? STEM_UI.tokamakContinue : STEM_UI.tokamakPause };
    toolbar.querySelectorAll('[data-tokamak-action]').forEach(button => {
      const action = button.dataset.tokamakAction;
      button.textContent = stemTr(labels[action]);
      button.title = button.textContent;
      button.setAttribute('aria-pressed', String(action === 'pause' && sim.tokamakAssemblyPaused));
    });
    const speedGroup = toolbar.querySelector('.tokamak-assembly-speed');
    if (speedGroup) speedGroup.setAttribute('aria-label', stemTr(STEM_UI.tokamakAssemblySpeed));
    toolbar.querySelectorAll('[data-tokamak-speed]').forEach(button => {
      button.setAttribute('aria-pressed', String(Math.abs(Number(button.dataset.tokamakSpeed) - sim.tokamakAssemblySpeed) < .001));
    });
  }

  function subjectPresentationRefresh(subject){
    const sim = subjectSimulations[subject];
    const screen = els.subjectScreens?.[subject];
    if (!sim || !screen) return;
    const stage = document.querySelector(`#${subject}Canvas`)?.closest('.subject-canvas-stage');
    const tools = stage?.querySelector('[data-subject-tools]');
    if (!tools) return;
    const badge = stage.querySelector('.stem-badge');
    if (badge) badge.textContent = stemTr(STEM_UI.subjectBadge[subject]);
    const kicker = screen.querySelector('.stem-heading .section-kicker');
    if (kicker) kicker.textContent = stemTr(STEM_UI.simulationKicker);
    const speedGroup = tools.querySelector('.subject-speed-switch');
    if (speedGroup) speedGroup.setAttribute('aria-label', stemTr(STEM_UI.speed));
    tools.querySelectorAll('[data-subject-speed]').forEach(button => {
      button.setAttribute('aria-pressed', String(Math.abs(Number(button.dataset.subjectSpeed) - sim.speed) < .001));
    });
    const labels = { labels: STEM_UI.labels, 'reset-view': STEM_UI.resetView, cutaway: STEM_UI.cutaway, render2d: STEM_UI.view2d, focus: sim.focus ? STEM_UI.exitFocus : STEM_UI.focus };
    tools.querySelectorAll('[data-subject-action]').forEach(button => {
      const action = button.dataset.subjectAction;
      const text = labels[action];
      const span = button.querySelector('span');
      if (span) span.textContent = stemTr(text);
      button.title = action === 'render2d' ? stemTr(STEM_UI.view2dTitle) : stemTr(text);
      if (action === 'labels') button.setAttribute('aria-pressed', String(sim.labels));
      if (action === 'focus') button.setAttribute('aria-pressed', String(sim.focus));
      if (action === 'reset-view') button.hidden = subjectHybrid?.active?.subject !== subject;
      if (action === 'render2d'){
        button.setAttribute('aria-pressed', String(Boolean(sim.prefer2d)));
        button.hidden = !SUBJECT_3D_LESSONS[subject].has(subjectLesson(subject)?.id);
      }
      if (action === 'cutaway'){
        button.setAttribute('aria-pressed', String(sim.cutaway));
        button.hidden = Boolean(sim.prefer2d) || subject === 'earth' || !SUBJECT_3D_LESSONS[subject].has(subjectLesson(subject)?.id);
      }
    });
    const hasComponents = subjectComponentList(subject).length > 0;
    const labelLayer = stage?.querySelector('[data-subject-labels]');
    if (labelLayer) labelLayer.style.opacity = !hasComponents && sim.labels && subjectHybrid?.active?.subject === subject ? '1' : '0';
    document.body.classList.toggle('subject-focus-mode', SUBJECT_ORDER.some(item => subjectSimulations[item].focus));
    refreshTokamakAssemblyControls(subject);
    refreshEarthLabControls(subject);
    syncSubjectComponentUI(subject);
  }

  function setSubjectFocus(subject, enabled){
    SUBJECT_ORDER.forEach(item => {
      subjectSimulations[item].focus = item === subject && enabled;
    });
    subjectPresentationRefresh(subject);
    SUBJECT_ORDER.forEach(subjectPresentationRefresh);
    requestAnimationFrame(() => requestSubjectDraw(subject));
    if (enabled) sound.click();
  }

  function subjectCameraState(sim){
    if (!sim.camera){
      sim.camera = { yaw: 0, pitch: 0, zoom: 1, targetYaw: 0, targetPitch: 0, targetZoom: 1, focusX: .5, focusY: .5, targetFocusX: .5, targetFocusY: .5 };
    }
    return sim.camera;
  }

  function subjectCameraMoving(subject){
    const camera = subjectCameraState(subjectSimulations[subject]);
    return Math.abs(camera.targetYaw - camera.yaw) > .0005 ||
      Math.abs(camera.targetPitch - camera.pitch) > .0005 ||
      Math.abs(camera.targetZoom - camera.zoom) > .0005 ||
      Math.abs(camera.targetFocusX - camera.focusX) > .0005 ||
      Math.abs(camera.targetFocusY - camera.focusY) > .0005;
  }

  function advanceSubjectCamera(subject, delta){
    const camera = subjectCameraState(subjectSimulations[subject]);
    const blend = 1 - Math.exp(-Math.max(0, delta) / 105);
    camera.yaw += (camera.targetYaw - camera.yaw) * blend;
    camera.pitch += (camera.targetPitch - camera.pitch) * blend;
    camera.zoom += (camera.targetZoom - camera.zoom) * blend;
    camera.focusX += (camera.targetFocusX - camera.focusX) * blend;
    camera.focusY += (camera.targetFocusY - camera.focusY) * blend;
    if (Math.abs(camera.targetYaw - camera.yaw) < .0005) camera.yaw = camera.targetYaw;
    if (Math.abs(camera.targetPitch - camera.pitch) < .0005) camera.pitch = camera.targetPitch;
    if (Math.abs(camera.targetZoom - camera.zoom) < .0005) camera.zoom = camera.targetZoom;
    if (Math.abs(camera.targetFocusX - camera.focusX) < .0005) camera.focusX = camera.targetFocusX;
    if (Math.abs(camera.targetFocusY - camera.focusY) < .0005) camera.focusY = camera.targetFocusY;
    return subjectCameraMoving(subject);
  }

  function resetSubjectCamera(subject, immediate = false){
    const camera = subjectCameraState(subjectSimulations[subject]);
    camera.targetYaw = 0;
    camera.targetPitch = 0;
    camera.targetZoom = 1;
    camera.targetFocusX = .5;
    camera.targetFocusY = .5;
    if (immediate){
      camera.yaw = 0;
      camera.pitch = 0;
      camera.zoom = 1;
      camera.focusX = .5;
      camera.focusY = .5;
    }
  }

  function advanceSubjectVisualState(subject, delta){
    const sim = subjectSimulations[subject];
    if (!sim) return false;
    const lesson = subjectLesson(subject);
    const blend = 1 - Math.exp(-Math.max(0, delta) / 115);
    let moving = false;
    if (!Array.isArray(sim.displayParams)) sim.displayParams = sim.params.slice();
    lesson?.params.forEach((param, index) => {
      const target = clamp(sim.params[index], param.min, param.max);
      const current = srNum(sim.displayParams[index], target);
      const next = current + (target - current) * blend;
      sim.displayParams[index] = Math.abs(target - next) < Math.abs(param.max - param.min) * .0005 ? target : next;
      if (sim.displayParams[index] !== target) moving = true;
    });
    sim.paramPulse = Math.max(0, srNum(sim.paramPulse, 0) - Math.max(0, delta) / 850);
    if (sim.pulse !== undefined) sim.pulse = Math.max(0, sim.pulse - Math.max(0, delta) / 650);
    if (lesson?.id === 'tokamak-cross-section'){
      const target = clamp(srNum(sim.tokamakExplodeTarget, 0), 0, 1);
      const current = clamp(srNum(sim.tokamakExplode, 0), 0, 1);
      if (Math.abs(target - current) > .0001) sim.tokamakAssemblyDirection = Math.sign(target - current);
      if (!sim.tokamakAssemblyPaused && Math.abs(target - current) > .0001){
        const speed = clamp(srNum(sim.tokamakAssemblySpeed, 1), .5, 2);
        const step = Math.max(0, delta) / 5200 * speed;
        sim.tokamakExplode = Math.abs(target - current) <= step ? target : current + Math.sign(target - current) * step;
        moving = true;
      }
    }
    moving = advanceSubjectCamera(subject, delta) || moving;
    return moving || sim.paramPulse > 0 || sim.pulse > 0;
  }

  function ensureSubjectSmoothing(subject){
    const sim = subjectSimulations[subject];
    const screen = els.subjectScreens?.[subject];
    if (!sim || sim.running || sim._smoothRaf || !screen || screen.hidden) return;
    let last = 0;
    const tick = now => {
      sim._smoothRaf = 0;
      if (sim.running || screen.hidden) return;
      const moving = advanceSubjectVisualState(subject, last ? Math.min(50, Math.max(0, now - last)) : 16);
      last = now;
      drawSubjectCanvas(subject, sim.visualTime * 1000);
      if (moving) sim._smoothRaf = requestAnimationFrame(tick);
    };
    sim._smoothRaf = requestAnimationFrame(tick);
  }

  

  function subjectWebGLAvailable(){
    try {
      const probe = document.createElement('canvas');
      const gl = probe.getContext('webgl2') || probe.getContext('webgl') || probe.getContext('experimental-webgl');
      if (!gl) return false;
      const lose = gl.getExtension('WEBGL_lose_context');
      if (lose) lose.loseContext();
      return true;
    } catch (error) {
      return false;
    }
  }

  function disposeSubjectHybrid(subject){
    const active = subjectHybrid?.active;
    if (!active || active.subject !== subject) return;
    const stage = active.stage;
    if (active._viewRaf){
      cancelAnimationFrame(active._viewRaf);
      active._viewRaf = 0;
    }
    active.pointerMove && stage.removeEventListener('pointermove', active.pointerMove);
    active.pointerUp && stage.removeEventListener('pointerup', active.pointerUp);
    active.pointerCancel && stage.removeEventListener('pointercancel', active.pointerCancel);
    if (active.wheel && active.canvas) active.canvas.removeEventListener('wheel', active.wheel);
    try { active.api?.dispose?.(); } catch (error) { /* renderer may already be gone */ }
    active.renderer?.dispose?.();
    active.renderer?.forceContextLoss?.();
    active.canvas?.remove();
    stage?.classList.remove('has-3d', 'is-rotating');
    stage?.querySelectorAll('[data-vector-label]').forEach(group => {
      group.style.display = 'none';
      const text = group.querySelector('text');
      if (text) text.textContent = '';
    });
    const labelLayer = stage?.querySelector('[data-subject-labels]');
    if (labelLayer) labelLayer.style.opacity = '0';
    subjectHybrid.active = null;
    setSubjectRenderStatus(subject, '2d');
    subjectPresentationRefresh(subject);
    requestSubjectDraw(subject);
  }

  function setSubjectRenderStatus(subject, stateKey){
    const stage = document.querySelector(`#${subject}Canvas`)?.closest('.subject-canvas-stage');
    const node = stage?.querySelector('[data-subject-render-status]');
    if (node){
      node.dataset.state = stateKey;
      node.textContent = stemTr(STEM_UI.renderStatus[stateKey] || stateKey);
    }
  }

  function openSubjectHybrid(subject){
    disposeSubjectHybrid(subject);
    const sim = subjectSimulations[subject];
    const lesson = subjectLesson(subject);
    if (!sim || !lesson || sim.prefer2d || !SUBJECT_3D_LESSONS[subject].has(lesson.id)){
      setSubjectRenderStatus(subject, '2d');
      subjectPresentationRefresh(subject);
      drawSubjectCanvas(subject);
      return;
    }
    setSubjectRenderStatus(subject, 'loading');
    if (!subjectWebGLAvailable()){
      setSubjectRenderStatus(subject, 'fallback');
      return;
    }
    const token = Symbol('subject-hybrid');
    sim._hybridToken = token;
    loadSubject3DBundle(subject).then(THREE => {
      requestAnimationFrame(() => {
        try {
          const current = subjectSimulations[subject];
          const screen = els.subjectScreens?.[subject];
          if (current?._hybridToken !== token || current?.prefer2d || current.lessonIndex !== SUBJECT_LESSONS[subject].indexOf(lesson) || screen?.hidden) return;
          const canvas = document.querySelector(`#${subject}Canvas`);
          const stage = canvas?.closest('.subject-canvas-stage');
          if (!canvas || !stage || typeof buildSubject3DScene !== 'function') throw new Error('3D scene builder unavailable');
          const api = buildSubject3DScene(THREE, subject, lesson, sim, stage);
          const renderer = api.renderer || new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'high-performance' });
          renderer.setPixelRatio(Math.min(1.5, window.devicePixelRatio || 1));
          renderer.outputEncoding = THREE.sRGBEncoding;
          renderer.setClearColor(0x020611, 1);
          api.exposure = renderer.toneMappingExposure;
          const hybridCanvas = renderer.domElement;
          hybridCanvas.className = 'subject-hybrid-canvas';
          hybridCanvas.tabIndex = 0;
          hybridCanvas.setAttribute('role', 'img');
          hybridCanvas.setAttribute('aria-label', stemTr(lesson.title));
          stage.appendChild(hybridCanvas);
          stage.classList.add('has-3d');
          const tokamakView = subject === 'nuclear' && lesson.id === 'tokamak-cross-section';
          const homeTarget = new THREE.Vector3(0, tokamakView ? .25 : 0, 0);
          const active = { subject, lesson, stage, canvas: hybridCanvas, renderer, api, yaw: tokamakView ? .38 : .56, pitch: tokamakView ? .42 : .3, targetYaw: tokamakView ? .38 : .56, targetPitch: tokamakView ? .42 : .3, zoom: 1, targetZoom: 1, target: homeTarget.clone(), targetLook: homeTarget.clone(), _viewRaf: 0 };
          subjectHybrid.active = active;
          const selectedPart = subjectComponentList(subject).find(component => component.key === current.selectedComponent);
          if (selectedPart){
            const label = (api.labels?.() || []).find(item => item.key === selectedPart.sceneKey || item.key === selectedPart.key);
            if (label?.point) active.targetLook.copy(label.point);
            active.targetZoom = clamp(1 / subjectComponentZoom(selectedPart), .42, .92);
            api.setHighlight?.(selectedPart.sceneKey || selectedPart.key);
          }
          if (subject === 'earth' && lesson.id === 'earth-layers'){
            api.setMode(current.earthMode);
            api.setCut(current.earthCut);
            api.setSelected(current.earthLayer);
          }
          setSubjectRenderStatus(subject, '3d');
          subjectPresentationRefresh(subject);
          const initStart = performance.now();
          drawSubjectCanvas(subject, current.visualTime * 1000);
          if (performance.now() - initStart > 45){
            current.renderScale = .75;
          }
        } catch (error) {
          console.error('Subject 3D initialization failed:', error);
          if (sim._hybridToken === token){
            disposeSubjectHybrid(subject);
            setSubjectRenderStatus(subject, 'fallback');
            renderSubjectDetail(subject);
          }
        }
      });
    }).catch(error => {
      console.error('Subject 3D initialization failed:', error);
      if (sim._hybridToken === token){
        disposeSubjectHybrid(subject);
        setSubjectRenderStatus(subject, 'fallback');
        renderSubjectDetail(subject);
      }
    });
  }

  function ensureSubjectHybridSmoothing(subject){
    const active = subjectHybrid?.active;
    const sim = subjectSimulations[subject];
    const screen = els.subjectScreens?.[subject];
    if (!active || active.subject !== subject || !sim || sim.running || screen?.hidden || active._viewRaf) return;
    let last = 0;
    const tick = now => {
      active._viewRaf = 0;
      if (subjectHybrid.active !== active || screen.hidden || sim.running) return;
      const delta = last ? Math.min(50, Math.max(0, now - last)) : 16;
      last = now;
      drawSubjectCanvas(subject, sim.visualTime * 1000, delta);
      const targetMoving = Boolean(active.target && active.targetLook && active.target.distanceTo(active.targetLook) > .001);
      const moving = Math.abs(active.targetYaw - active.yaw) > .001 || Math.abs(active.targetPitch - active.pitch) > .001 || Math.abs(active.targetZoom - active.zoom) > .001 || targetMoving;
      if (moving) active._viewRaf = requestAnimationFrame(tick);
    };
    active._viewRaf = requestAnimationFrame(tick);
  }

  function resetSubjectHybridView(subject){
    const active = subjectHybrid?.active;
    if (!active || active.subject !== subject) return;
    const tokamakView = active.subject === 'nuclear' && active.lesson?.id === 'tokamak-cross-section';
    active.targetYaw = tokamakView ? .38 : .56;
    active.targetPitch = tokamakView ? .42 : .3;
    active.targetZoom = 1;
    active.targetLook?.set(0, tokamakView ? .25 : 0, 0);
    ensureSubjectHybridSmoothing(subject);
    requestSubjectDraw(subject);
  }

  function resetSubjectView(subject){
    overviewSubjectComponent(subject);
    resetSubjectCamera(subject);
    resetSubjectHybridView(subject);
    ensureSubjectSmoothing(subject);
    requestSubjectDraw(subject);
  }

  function renderSubjectHybrid(subject, time, delta){
    const active = subjectHybrid?.active;
    if (!active || active.subject !== subject) return false;
    const sim = subjectSimulations[subject];
    const stage = active.stage;
    if (stage.dataset.lessonKind !== active.lesson?.kind) stage.dataset.lessonKind = active.lesson?.kind || '';
    const width = Math.max(1, stage.clientWidth || 800);
    const height = Math.max(1, stage.clientHeight || 500);
    const blend = 1 - Math.exp(-Math.max(0, delta) / 90);
    active.yaw += (active.targetYaw - active.yaw) * blend;
    active.pitch += (active.targetPitch - active.pitch) * blend;
    active.zoom += (active.targetZoom - active.zoom) * blend;
    active.target?.lerp(active.targetLook || active.target, blend);
    const renderScale = srClamp(srNum(sim.renderScale, 1), .7, 1);
    const targetDpr = Math.max(.75, Math.min(1.5, window.devicePixelRatio || 1) * renderScale);
    if (Math.abs(active.renderer.getPixelRatio() - targetDpr) > .01){
      active.renderer.setPixelRatio(targetDpr);
      active.renderer.setSize(width, height, false);
      active.width = 0;
      active.height = 0;
    }
    if (active.width !== width || active.height !== height){
      active.renderer.setSize(width, height, false);
      active.api.camera.aspect = width / height;
      active.api.camera.updateProjectionMatrix();
      active.width = width;
      active.height = height;
    }
    sim.language = state.language;
    active.api.update?.(time, sim, delta, { yaw: active.yaw, pitch: active.pitch, zoom: active.zoom, target: active.target });
    const baseExposure = srNum(active.api.exposure, active.renderer.toneMappingExposure || 1.18);
    const exposurePulse = 1 + Math.sin(time * .00042) * .018 + srNum(sim.paramPulse, 0) * .035;
    active.renderer.toneMappingExposure = baseExposure * exposurePulse;
    active.renderer.render(active.api.scene, active.api.camera);
    updateSubjectVectorLabels(active, width, height);
    renderSubjectComponents(subject, width, height);
    return true;
  }

  function updateSubjectVectorLabels(active, width, height){
    const svg = active.stage.querySelector('[data-subject-labels]');
    if (!svg) return;
    const sim = subjectSimulations[active.subject];
    if (subjectComponentList(active.subject).length){
      svg.style.opacity = '0';
      return;
    }
    svg.style.opacity = sim.labels ? '1' : '0';
    svg.querySelectorAll('[data-vector-label]').forEach(group => {
      group.style.display = 'none';
      const text = group.querySelector('text');
      if (text) text.textContent = '';
    });
    if (!sim.labels) return;
    const labels = active.api.labels?.() || [];
    const slots = { horizon: [.13, .25], chamber: [.1, .3], plasma: [.1, .47], disk: [.72, .57], ring: [.13, .7], jets: [.77, .24], jet: [.77, .24], coils: [.74, .26], energy: [.76, .68], crust: [.12, .22], mantle: [.12, .43], outerCore: [.76, .58], innerCore: [.76, .76], field: [.76, .25] };
    labels.forEach(label => {
      const group = svg.querySelector(`[data-vector-label="${label.key}"]`);
      if (!group) return;
      const vector = label.point?.clone?.();
      if (vector) vector.project(active.api.camera);
      const x = vector ? (vector.x * .5 + .5) * width : width * .5;
      const y = vector ? (-vector.y * .5 + .5) * height : height * .5;
      const visible = vector ? vector.z > -1 && vector.z < 1 && x > 8 && x < width - 8 && y > 8 && y < height - 8 : true;
      group.style.display = visible ? '' : 'none';
      if (!visible) return;
      const slot = slots[label.key] || [.7, .3];
      const lx = width * slot[0];
      const ly = height * slot[1];
      const line = group.querySelector('line');
      const circle = group.querySelector('circle');
      const text = group.querySelector('text');
      line.setAttribute('x1', String(x));
      line.setAttribute('y1', String(y));
      line.setAttribute('x2', String(lx));
      line.setAttribute('y2', String(ly));
      circle.setAttribute('cx', String(x));
      circle.setAttribute('cy', String(y));
      text.setAttribute('x', String(lx + (lx < width * .5 ? 7 : -7)));
      text.setAttribute('y', String(ly - 5));
      text.setAttribute('text-anchor', lx < width * .5 ? 'start' : 'end');
      text.textContent = stemTr(label.label);
    });
  }

  function subjectOrbitTarget(subject){
    const active = subjectHybrid?.active;
    return active?.subject === subject ? active : subjectCameraState(subjectSimulations[subject]);
  }

  function requestSubjectCameraDraw(subject){
    if (subjectHybrid?.active?.subject === subject) ensureSubjectHybridSmoothing(subject);
    else ensureSubjectSmoothing(subject);
    requestSubjectDraw(subject);
  }

  function bindSubjectOrbitControls(subject){
    const sim = subjectSimulations[subject];
    const stage = document.querySelector(`#${subject}Canvas`)?.closest('.subject-canvas-stage');
    if (!sim || !stage || sim._orbit) return;
    const pointers = new Map();
    const orbit = { pointers, lastX: 0, lastY: 0, pinchDistance: 0, velocityX: 0, velocityY: 0, lastMove: 0 };
    const isControl = target => !!target.closest?.('button,input,select,textarea,a,label,[data-component-card],[data-earth-lab-ui],[data-tokamak-assembly]');
    const canOrbit = () => subjectHybrid?.active?.subject === subject;
    const zoomMin = () => .42;
    const zoomMax = () => 1.85;
    const isEarthLayers = () => subject === 'earth' && subjectHybrid?.active?.subject === 'earth' && subjectHybrid.active.lesson?.id === 'earth-layers';
    const pointerDown = event => {
      if (isControl(event.target)) return;
      orbit.downX = event.clientX;
      orbit.downY = event.clientY;
      orbit.moved = false;
      orbit.velocityX = 0;
      orbit.velocityY = 0;
      if (!canOrbit()) return;
      pointers.set(event.pointerId, { x: event.clientX, y: event.clientY });
      if (pointers.size === 1){
        orbit.lastX = event.clientX;
        orbit.lastY = event.clientY;
      } else if (pointers.size === 2){
        const [a, b] = [...pointers.values()];
        orbit.pinchDistance = Math.hypot(a.x - b.x, a.y - b.y);
      }
      stage.classList.add('is-rotating');
      try { stage.setPointerCapture?.(event.pointerId); } catch (error) { /* synthetic pointer */ }
    };
    const pointerMove = event => {
      if (!canOrbit() || !pointers.has(event.pointerId)){
        if (!pointers.size && !isControl(event.target) && event.pointerType !== 'touch' && canOrbit()){
          const now = performance.now();
          if (!orbit.hoverAt || now - orbit.hoverAt > 56){
            orbit.hoverAt = now;
            if (isEarthLayers()){
              const index = subjectHybrid.active.api.pick(event.clientX, event.clientY);
              if (index !== sim.earthHovered){
                sim.earthHovered = index;
                subjectHybrid.active.api.setHovered(index);
                renderEarthLayerCard(sim, index);
                requestSubjectDraw(subject);
              }
              stage.style.cursor = index >= 0 ? 'pointer' : '';
            } else if (subjectComponentList(subject).length){
              stage.style.cursor = subjectComponentFromPoint(subject, event.clientX, event.clientY) ? 'pointer' : '';
            }
          }
        }
        return;
      }
      if (pointers.size === 1 && Math.hypot(event.clientX - orbit.downX, event.clientY - orbit.downY) > 8) orbit.moved = true;
      if (pointers.size > 1) orbit.moved = true;
      pointers.set(event.pointerId, { x: event.clientX, y: event.clientY });
      const target = subjectOrbitTarget(subject);
      if (pointers.size >= 2){
        const [a, b] = [...pointers.values()];
        const distance = Math.hypot(a.x - b.x, a.y - b.y);
        if (orbit.pinchDistance > 0 && distance > 0){
          const ratio = orbit.pinchDistance / distance;
          target.targetZoom = clamp(target.targetZoom * ratio, zoomMin(), zoomMax());
        }
        orbit.pinchDistance = distance;
      } else {
        const dx = event.clientX - orbit.lastX;
        const dy = event.clientY - orbit.lastY;
        const now = performance.now();
        const delta = Math.max(8, now - orbit.lastMove);
        orbit.velocityX = dx / delta * 16;
        orbit.velocityY = dy / delta * 16;
        orbit.lastMove = now;
        target.targetYaw -= dx * .007;
        target.targetPitch = clamp(target.targetPitch + dy * .006, -1.35, 1.35);
        orbit.lastX = event.clientX;
        orbit.lastY = event.clientY;
      }
      requestSubjectCameraDraw(subject);
    };
    const pointerLeave = () => {
      stage.style.cursor = '';
      if (isEarthLayers() && sim.earthHovered !== -1){
        sim.earthHovered = -1;
        subjectHybrid.active?.api?.setHovered?.(-1);
        renderEarthLayerCard(sim);
        requestSubjectDraw(subject);
      }
    };
    const finishComponentTap = event => {
      if (orbit.moved || !Number.isFinite(orbit.downX) || Math.hypot(event.clientX - orbit.downX, event.clientY - orbit.downY) > 8) return;
      const key = subjectComponentFromPoint(subject, event.clientX, event.clientY);
      if (key) selectSubjectComponent(subject, key);
      else if (subjectSimulations[subject].selectedComponent) overviewSubjectComponent(subject);
      orbit.downX = NaN;
      orbit.downY = NaN;
    };
    const pointerUp = event => {
      if (isControl(event.target)){
        orbit.downX = NaN;
        orbit.downY = NaN;
        return;
      }
      if (!canOrbit() || !pointers.has(event.pointerId)){
        finishComponentTap(event);
        return;
      }
      pointers.delete(event.pointerId);
      if (pointers.size === 1){
        const remaining = [...pointers.values()][0];
        orbit.lastX = remaining.x;
        orbit.lastY = remaining.y;
        orbit.pinchDistance = 0;
        orbit.velocityX = 0;
        orbit.velocityY = 0;
      } else {
        if (orbit.moved && performance.now() - orbit.lastMove < 80){
          const target = subjectOrbitTarget(subject);
          target.targetYaw -= clamp(orbit.velocityX * 2.5, -.35, .35);
          target.targetPitch = clamp(target.targetPitch + clamp(orbit.velocityY * 2, -.22, .22), -1.35, 1.35);
        }
        orbit.pinchDistance = 0;
        stage.classList.remove('is-rotating');
        finishComponentTap(event);
      }
      try {
        if (stage.hasPointerCapture?.(event.pointerId)) stage.releasePointerCapture(event.pointerId);
      } catch (error) { /* pointer already released */ }
      requestSubjectCameraDraw(subject);
    };
    const wheel = event => {
      if (!canOrbit() || isControl(event.target)) return;
      event.preventDefault();
      const target = subjectOrbitTarget(subject);
      target.targetZoom = clamp(target.targetZoom * Math.exp(event.deltaY * .001), zoomMin(), zoomMax());
      requestSubjectCameraDraw(subject);
    };
    const doubleClick = event => {
      if (!canOrbit() || isControl(event.target)) return;
      resetSubjectView(subject);
    };
    const keyDown = event => {
      if (!canOrbit() || event.target !== subjectHybrid.active?.canvas) return;
      const target = subjectOrbitTarget(subject);
      if (event.key === 'ArrowLeft') target.targetYaw += .12;
      else if (event.key === 'ArrowRight') target.targetYaw -= .12;
      else if (event.key === 'ArrowUp') target.targetPitch = clamp(target.targetPitch + .1, -1.35, 1.35);
      else if (event.key === 'ArrowDown') target.targetPitch = clamp(target.targetPitch - .1, -1.35, 1.35);
      else if (event.key === '+' || event.key === '=') target.targetZoom = clamp(target.targetZoom * .88, zoomMin(), zoomMax());
      else if (event.key === '-' || event.key === '_') target.targetZoom = clamp(target.targetZoom * 1.14, zoomMin(), zoomMax());
      else if (event.key === '0' || event.key === 'r' || event.key === 'R') resetSubjectView(subject);
      else return;
      event.preventDefault();
      requestSubjectCameraDraw(subject);
    };
    stage.addEventListener('pointerdown', pointerDown);
    stage.addEventListener('pointermove', pointerMove);
    stage.addEventListener('pointerleave', pointerLeave);
    stage.addEventListener('pointerup', pointerUp);
    stage.addEventListener('pointercancel', pointerUp);
    stage.addEventListener('wheel', wheel, { passive: false });
    stage.addEventListener('dblclick', doubleClick);
    stage.addEventListener('keydown', keyDown);
    sim._orbit = { ...orbit, pointerDown, pointerMove, pointerLeave, pointerUp, wheel, doubleClick, keyDown };
  }

  function bindSubjectPresentationEvents(){
    SUBJECT_ORDER.forEach(bindSubjectOrbitControls);
    document.addEventListener('click', event => {
      const speed = event.target.closest('[data-subject-speed]');
      const action = event.target.closest('[data-subject-action]');
      const earthMode = event.target.closest('[data-earth-mode]');
      const earthCut = event.target.closest('[data-earth-cut]');
      const earthLanguage = event.target.closest('[data-earth-language]');
      const earthLayer = event.target.closest('[data-earth-layer-choice]');
      const quizAnswer = event.target.closest('[data-quiz-answer]');
      const quizReset = event.target.closest('[data-stem-quiz-reset], [data-earth-quiz-reset]');
      const tokamakAction = event.target.closest('[data-tokamak-action]');
      const tokamakSpeed = event.target.closest('[data-tokamak-speed]');
      if (!speed && !action && !earthMode && !earthCut && !earthLanguage && !earthLayer && !quizAnswer && !quizReset && !tokamakAction && !tokamakSpeed) return;
      if (earthLanguage){
        const language = earthLanguage.dataset.earthLanguage;
        if (!['vi', 'en', 'ja'].includes(language)) return;
        state.language = language;
        writeStorage(LANGUAGE_KEY, LEGACY_LANGUAGE_KEY, language);
        applyLanguage();
        sound.click();
        return;
      }
      const control = speed || action || earthMode || earthCut || earthLayer || quizAnswer || quizReset || tokamakAction || tokamakSpeed;
      const screen = control.closest('.subject-screen');
      const subject = Object.keys(els.subjectScreens || {}).find(key => els.subjectScreens[key] === screen);
      if (!subject) return;
      const sim = subjectSimulations[subject];
      if (speed){
        sim.speed = clamp(Number(speed.dataset.subjectSpeed) || 1, .25, 2);
        sim.paramPulse = 1;
        subjectPresentationRefresh(subject);
        ensureSubjectSmoothing(subject);
        requestSubjectDraw(subject);
        sound.click();
        return;
      }
      if (tokamakSpeed){
        sim.tokamakAssemblySpeed = clamp(Number(tokamakSpeed.dataset.tokamakSpeed) || 1, .5, 2);
        subjectPresentationRefresh(subject);
        sound.click();
        return;
      }
      if (tokamakAction){
        const command = tokamakAction.dataset.tokamakAction;
        if (command === 'explode'){
          sim.tokamakExplodeTarget = 1;
          sim.tokamakAssemblyDirection = 1;
          sim.tokamakAssemblyPaused = false;
        } else if (command === 'assemble'){
          sim.tokamakExplodeTarget = 0;
          sim.tokamakAssemblyDirection = -1;
          sim.tokamakAssemblyPaused = false;
        } else if (command === 'pause'){
          sim.tokamakAssemblyPaused = !sim.tokamakAssemblyPaused;
        }
        subjectPresentationRefresh(subject);
        ensureSubjectSmoothing(subject);
        requestSubjectDraw(subject);
        sound.click();
        return;
      }
      if (quizReset){
        window.OmniLabQuiz?.reset({ subject, lesson: subjectLesson(subject), langIdx: langIndex(), labels: stemQuizLabels() });
        sound.click();
        return;
      }
      if (quizAnswer){
        const index = Number(quizAnswer.dataset.quizAnswer);
        const choice = Number(quizAnswer.dataset.quizChoice);
        if (window.OmniLabQuiz?.answer({ subject, lesson: subjectLesson(subject), index, choice, langIdx: langIndex(), labels: stemQuizLabels() })){
          window.OmniLabProgress?.setWorkflowStage?.(subject, 'check');
          sound.click();
        }
        return;
      }
      if (earthMode){
        sim.earthMode = ['structure', 'seismic', 'magnetic'].includes(earthMode.dataset.earthMode) ? earthMode.dataset.earthMode : 'structure';
        if (subjectHybrid?.active?.subject === subject) subjectHybrid.active.api?.setMode?.(sim.earthMode);
        refreshEarthLabControls(subject);
        requestSubjectDraw(subject);
        sound.click();
        return;
      }
      if (earthCut){
        sim.earthCut = clamp(Number(earthCut.dataset.earthCut) || .25, .125, .5);
        if (subjectHybrid?.active?.subject === subject) subjectHybrid.active.api?.setCut?.(sim.earthCut);
        refreshEarthLabControls(subject);
        requestSubjectDraw(subject);
        sound.click();
        return;
      }
      if (earthLayer){
        selectEarthLayer(subject, Number(earthLayer.dataset.earthLayerChoice));
        sound.click();
        return;
      }
      if (action.dataset.subjectAction === 'labels'){
        sim.labels = !sim.labels;
      } else if (action.dataset.subjectAction === 'focus'){
        setSubjectFocus(subject, !sim.focus);
      } else if (action.dataset.subjectAction === 'reset-view'){
        resetSubjectView(subject);
      } else if (action.dataset.subjectAction === 'cutaway'){
        sim.cutaway = !sim.cutaway;
        sim.paramPulse = 1;
      } else if (action.dataset.subjectAction === 'render2d'){
        sim.prefer2d = !sim.prefer2d;
        overviewSubjectComponent(subject);
        openSubjectHybrid(subject);
      }
      subjectPresentationRefresh(subject);
      requestSubjectDraw(subject);
      sound.click();
    });
    document.addEventListener('keydown', event => {
      if (event.key !== 'Escape') return;
      const selectedSubject = SUBJECT_ORDER.find(subject => subjectSimulations[subject].selectedComponent);
      if (selectedSubject){
        overviewSubjectComponent(selectedSubject);
        return;
      }
      if (SUBJECT_ORDER.some(subject => subjectSimulations[subject].focus)){
        const subject = SUBJECT_ORDER.find(item => subjectSimulations[item].focus);
        setSubjectFocus(subject, false);
      }
    });
    if (typeof MutationObserver !== 'undefined'){
      const observer = new MutationObserver(records => {
        records.forEach(record => {
          if (record.attributeName !== 'hidden') return;
          const subject = SUBJECT_ORDER.find(item => els.subjectScreens?.[item] === record.target);
          if (!subject) return;
          if (record.target.hidden){
            const sim = subjectSimulations[subject];
            if (sim._smoothRaf){
              cancelAnimationFrame(sim._smoothRaf);
              sim._smoothRaf = 0;
            }
            sim._orbit?.pointers.clear();
            record.target.querySelector('.subject-canvas-stage')?.classList.remove('is-rotating');
            disposeSubjectHybrid(subject);
            sim.focus = false;
            document.body.classList.remove('subject-focus-mode');
          }
        });
      });
      SUBJECT_ORDER.forEach(subject => {
        const screen = document.getElementById(`${subject}Screen`);
        if (screen) observer.observe(screen, { attributes: true, attributeFilter: ['hidden'] });
      });
    }
  }

  function stemTr(value){
    if (!Array.isArray(value)) return String(value ?? '');
    const idx = langIndex();
    if (idx === 0) return value[0] || '';
    return value[idx] || value[1] || value[0] || '';
  }

  function stemList(values){
    const items = values.filter(Boolean);
    if (!items.length) return '';
    if (items.length === 1) return items[0];
    const index = langIndex();
    const separators = [', ', ', ', '、', '、', ', ', ', '];
    const conjunctions = ['và', 'and', '和', 'と', '및', 'et'];
    const tight = index === 2 || index === 3;
    const gap = tight ? '' : ' ';
    if (items.length === 2) return `${items[0]}${gap}${conjunctions[index]}${gap}${items[1]}`;
    return `${items.slice(0, -1).join(separators[index])}${gap}${conjunctions[index]}${gap}${items[items.length - 1]}`;
  }

  function subjectLesson(subject){
    return SUBJECT_LESSONS[subject]?.[subjectSimulations[subject]?.lessonIndex || 0] || null;
  }

  function subjectParams(subject){
    const lesson = subjectLesson(subject);
    return lesson ? lesson.params.map(param => param.value) : [];
  }

  function subjectValue(value, digits, unit){
    const numeric = Number.isFinite(Number(value)) ? Number(value) : 0;
    const places = digits || 0;
    const magnitude = Math.abs(numeric);
    let text;
    if (magnitude >= 1e9 || (magnitude > 0 && magnitude < 1e-4)){
      text = numeric.toExponential(Math.min(2, Math.max(1, places)));
    } else {
      text = places > 0 ? numeric.toFixed(places) : String(Math.round(numeric));
      if (magnitude >= 10000 && places === 0) text = Math.round(numeric).toLocaleString(state.language, { maximumFractionDigits: 0 });
    }
    return text + (unit ? (unit === '%' || unit === '°C' ? unit : ` ${unit}`) : '');
  }

  const SUBJECT_DURATION_SCALE = 1.3;
  const subjectSimulations = Object.fromEntries(SUBJECT_ORDER.map(subject => [subject, {
    running: false,
    paused: false,
    progress: 0,
    elapsed: 0,
    duration: 12000,
    lessonIndex: 0,
    params: [],
    displayParams: [],
    visualTime: 0,
    speed: 1,
    renderScale: 1,
    paramPulse: 0,
    pulse: 0,
    labels: true,
    cutaway: false,
    prefer2d: false,
    focus: false,
    selectedComponent: '',
    componentFocus: false,
    tokamakExplode: 0,
    tokamakExplodeTarget: 0,
    tokamakAssemblyPaused: false,
    tokamakAssemblySpeed: 1,
    camera: { yaw: 0, pitch: 0, zoom: 1, targetYaw: 0, targetPitch: 0, targetZoom: 1, focusX: .5, focusY: .5, targetFocusX: .5, targetFocusY: .5 },
    status: 'idle',
    reduced: false
  }]));
  let subjectRaf = 0;
  let subjectCooldownTimer = 0;
  let activeSubjectLoop = null;
  let subjectLastFrame = 0;
  let subjectLastDraw = 0;
  const subjectDrawRequests = new Map();
  SUBJECT_ORDER.forEach(subject => {
    const sim = subjectSimulations[subject];
    const lesson = subjectLesson(subject);
    sim.params = lesson.params.map(param => param.value);
    sim.displayParams = sim.params.slice();
    sim.visualTime = 0;
    sim.duration = Math.round(lesson.duration * SUBJECT_DURATION_SCALE);
  });

  bindSubjectPresentationEvents();

  function stopSubjectLoop(subject){
    if (activeSubjectLoop === subject){
      cancelAnimationFrame(subjectRaf);
      clearTimeout(subjectCooldownTimer);
      subjectRaf = 0;
      subjectCooldownTimer = 0;
      activeSubjectLoop = null;
    }
  }

  function stopSubjectSimulation(subject){
    const sim = subjectSimulations[subject];
    if (!sim) return;
    stopSubjectLoop(subject);
    const drawRaf = subjectDrawRequests.get(subject);
    if (drawRaf){
      cancelAnimationFrame(drawRaf);
      subjectDrawRequests.delete(subject);
    }
    if (sim._smoothRaf){
      cancelAnimationFrame(sim._smoothRaf);
      sim._smoothRaf = 0;
    }
    sim.running = false;
    sim.paused = false;
    sim.status = 'idle';
    document.querySelector(`[data-panel="${subject}"]`)?.classList.remove('is-running', 'is-blasting');
  }

  function stopAllSubjectSimulations(){
    SUBJECT_ORDER.forEach(stopSubjectSimulation);
  }

  function subjectStatusKey(status){
    if (status === 'running') return STEM_UI.running;
    if (status === 'paused') return STEM_UI.paused;
    if (status === 'done') return STEM_UI.done;
    return STEM_UI.ready;
  }

  function renderSubjectParams(subject){
    const root = document.querySelector(`#${subject}Params`);
    const lesson = subjectLesson(subject);
    const sim = subjectSimulations[subject];
    if (!root || !lesson) return;
    root.replaceChildren();
    lesson.params.forEach((param, index) => {
      const row = document.createElement('label');
      row.className = 'parameter-row';
      const head = document.createElement('span');
      head.className = 'parameter-head';
      const label = document.createElement('span');
      label.textContent = stemTr(param.label);
      const output = document.createElement('output');
      output.textContent = subjectValue(sim.params[index] ?? param.value, param.digits || 0, param.unit || '');
      head.append(label, output);
      const input = document.createElement('input');
      input.type = 'range';
      input.min = String(param.min);
      input.max = String(param.max);
      input.step = String(param.step);
      input.value = String(sim.params[index] ?? param.value);
      input.dataset.paramIndex = String(index);
      input.setAttribute('aria-label', stemTr(param.label));
      input.addEventListener('input', () => {
        output.textContent = subjectValue(Number(input.value), param.digits || 0, param.unit || '');
      });
      row.append(head, input);
      root.appendChild(row);
    });
  }

  function renderSubjectMetrics(subject){
    const root = document.querySelector(`#${subject}Metrics`);
    const lesson = subjectLesson(subject);
    const sim = subjectSimulations[subject];
    if (!root || !lesson) return;
    const renderKey = `${sim.lessonIndex}:${state.language}`;
    if (root.dataset.renderKey !== renderKey){
      root.dataset.renderKey = renderKey;
      root.replaceChildren();
      lesson.metrics.forEach(metric => {
        const item = document.createElement('div');
        item.className = 'stem-metric';
        const label = document.createElement('span');
        label.textContent = stemTr(metric.label);
        const value = document.createElement('strong');
        item.append(label, value);
        root.appendChild(item);
      });
      const status = document.createElement('div');
      status.className = 'stem-metric stem-metric-wide';
      const statusLabel = document.createElement('span');
      statusLabel.textContent = stemTr(STEM_UI.status);
      const statusValue = document.createElement('strong');
      statusValue.id = `${subject}Status`;
      status.append(statusLabel, statusValue);
      root.appendChild(status);
    }
    const valueNodes = root.querySelectorAll('.stem-metric:not(.stem-metric-wide) strong');
    lesson.metrics.forEach((metric, index) => {
      const value = valueNodes[index];
      let result = 0;
      try { result = metric.calc(sim.progress, sim.params); } catch (e) { result = 0; }
      const text = subjectValue(result, metric.digits || 0, metric.unit || '');
      if (value && value.textContent !== text) value.textContent = text;
    });
    const statusValue = root.querySelector(`#${subject}Status`);
    const statusText = stemTr(subjectStatusKey(sim.status));
    if (statusValue && statusValue.textContent !== statusText) statusValue.textContent = statusText;
  }

  function renderSubjectControls(subject){
    const sim = subjectSimulations[subject];
    const lesson = subjectLesson(subject);
    if (!sim || !lesson) return;
    const panel = document.querySelector(`[data-panel="${subject}"]`);
    const start = document.querySelector(`#${subject}StartBtn`);
    const pause = document.querySelector(`#${subject}PauseBtn`);
    const reset = document.querySelector(`#${subject}ResetBtn`);
    const progress = document.querySelector(`#${subject}Progress`);
    const live = document.querySelector(`#${subject}Live`);
    const title = document.querySelector(`#${subject}LessonTitle`);
    const summary = document.querySelector(`#${subject}LessonSummary`);
    const explainTitle = document.querySelector(`#${subject}ExplainTitle`);
    const explanation = document.querySelector(`#${subject}Explanation`);
    const caption = document.querySelector(`#${subject}Caption`);
    const canvas = document.querySelector(`#${subject}Canvas`);
    const interfaceKey = `${sim.lessonIndex}:${state.language}`;
    if (panel && panel.dataset.controlsKey !== interfaceKey){
      panel.dataset.controlsKey = interfaceKey;
      if (title) title.textContent = stemTr(lesson.title);
      if (summary) summary.textContent = stemTr(lesson.summary);
      if (explainTitle) explainTitle.textContent = stemTr(lesson.title);
      if (explanation) explanation.textContent = stemTr(lesson.explanation);
      if (caption) caption.textContent = stemTr(STEM_UI[SUBJECT_CAPTION_KEYS[subject] || 'earthCaption']);
      if (canvas) canvas.setAttribute('aria-label', `${stemTr(STEM_UI.canvas)}: ${stemTr(lesson.title)}`);
    }
    const liveText = stemTr(subjectStatusKey(sim.status));
    if (live && live.textContent !== liveText) live.textContent = liveText;
    const progressWidth = Math.round(sim.progress * 100) + '%';
    if (progress && progress.style.width !== progressWidth) progress.style.width = progressWidth;
    if (panel && panel.classList.contains('is-running') !== sim.running) panel.classList.toggle('is-running', sim.running);
    if (start){
      const startText = stemTr(sim.paused ? STEM_UI.resume : STEM_UI.start);
      if (start.disabled !== sim.running) start.disabled = sim.running;
      if (start.textContent !== startText) start.textContent = startText;
    }
    if (pause){
      if (pause.disabled !== !sim.running) pause.disabled = !sim.running;
      if (pause.textContent !== stemTr(STEM_UI.pause)) pause.textContent = stemTr(STEM_UI.pause);
    }
    if (reset){
      const resetText = stemTr(['Làm lại', 'Reset', '重置', 'リセット', '초기화', 'Recommencer']);
      if (reset.textContent !== resetText) reset.textContent = resetText;
    }
  }

  function renderSubjectNarration(subject){
    const sim = subjectSimulations[subject];
    const lesson = subjectLesson(subject);
    const stage = document.querySelector(`#${subject}NarrationStage`);
    const text = document.querySelector(`#${subject}NarrationText`);
    const hint = document.querySelector(`#${subject}NarrationHint`);
    const metrics = document.querySelector(`#${subject}NarrationMetrics`);
    if (!sim || !lesson || !stage || !text || !hint || !metrics) return;
    const parameterNames = stemList(lesson.params.map(param => stemTr(param.label)));
    const metricNames = stemList(lesson.metrics.map(metric => stemTr(metric.label)));
    const observation = STEM_UI[SUBJECT_OBSERVE_KEYS[subject] || 'earthObserve'];
    const process = STEM_UI[SUBJECT_PROCESS_KEYS[subject] || 'earthProcess'];
    const languageIndex = langIndex();
    const gap = [' ', ' ', '', '', ' ', ' '][languageIndex];
    const period = ['.', '.', '。', '。', '.', '.'][languageIndex];
    const metricColon = [':', ':', '：', '：', ':', ' :'][languageIndex];
    let label = STEM_UI.narration;
    let message = `${stemTr(STEM_UI.lessonGoal)}${gap}${stemTr(lesson.summary)}`;
    let hintText = stemTr(STEM_UI.narrationReady);
    if (sim.status === 'done'){
      label = STEM_UI.done;
      message = stemTr(lesson.explanation);
      hintText = stemTr(STEM_UI.completeHint);
    } else if (sim.status !== 'idle' || sim.progress > 0){
      if (sim.progress < .34){
        label = STEM_UI.stageObserve;
        message = stemTr(lesson.summary);
        hintText = `${stemTr(STEM_UI.watchPrefix)} ${stemTr(observation)}`;
      } else if (sim.progress < .67){
        label = STEM_UI.stageFollow;
        message = stemTr(process);
        hintText = `${stemTr(STEM_UI.tryPrefix)}${gap}${parameterNames}${period}${gap}${stemTr(STEM_UI.watchMetricsPrefix)}${metricColon}${gap}${metricNames}${period}${gap}${stemTr(STEM_UI.oneAtATime)}`;
      } else {
        label = STEM_UI.stageExplain;
        message = stemTr(lesson.explanation);
        hintText = stemTr(STEM_UI.explainCheck);
      }
    }
    if (stage.textContent !== stemTr(label)) stage.textContent = stemTr(label);
    if (text.textContent !== message) text.textContent = message;
    if (hint.textContent !== hintText) hint.textContent = hintText;
    const items = document.querySelectorAll(`#${subject}Metrics .stem-metric:not(.stem-metric-wide)`);
    const values = Array.from(items, item => {
      const name = item.querySelector('span')?.textContent || '';
      const value = item.querySelector('strong')?.textContent || '';
      return `${name}: ${value}`;
    }).join(' · ');
    const metricsText = values ? `${stemTr(STEM_UI.currentMetrics)}: ${values}` : '';
    if (metrics.textContent !== metricsText) metrics.textContent = metricsText;
  }

  function renderSubjectSimulation(subject){
    if (!subjectSimulations[subject]) return;
    renderSubjectMetrics(subject);
    renderSubjectControls(subject);
    renderSubjectNarration(subject);
  }

// SUBJECT_EXTENSION_renderSubjectInterface:START
  function renderSubjectInterface(subject){
    if (!subjectSimulations[subject]) return;
    const lesson = subjectLesson(subject);
    const stage = document.querySelector(`#${subject}Canvas`)?.closest('.subject-canvas-stage');
    const accessibleLabel = lesson ? `${stemTr(lesson.title)} - ${stemTr(STEM_UI.simulationKicker)}` : stemTr(STEM_UI.simulationKicker);
    if (stage) stage.setAttribute('aria-label', accessibleLabel);
    document.querySelector(`#${subject}Canvas`)?.setAttribute('aria-label', accessibleLabel);
    renderSubjectParams(subject);
    renderSubjectSimulation(subject);
    renderSubjectDetail(subject);
    subjectPresentationRefresh(subject);
    resizeSubjectCanvas(subject, true);
    drawSubjectCanvas(subject, subjectSimulations[subject].visualTime * 1000);
  }

// SUBJECT_EXTENSION_resetSubjectSimulation:START
  function resetSubjectSimulation(subject){
    const sim = subjectSimulations[subject];
    if (!sim) return;
    stopSubjectSimulation(subject);
    sim.progress = 0;
    sim.elapsed = 0;
    sim.visualTime = 0;
    sim.paused = false;
    sim.status = 'idle';
    sim.paramPulse = 0;
    sim.pulse = 0;
    sim.selectedComponent = '';
    sim.componentFocus = false;
    sim.tokamakExplodeTarget = 0;
    sim.tokamakAssemblyPaused = false;
    sim.tokamakAssemblySpeed = 1;
    if (subjectHybrid?.active?.subject === subject) subjectHybrid.active.api?.setHighlight?.('');
    resetSubjectCamera(subject, true);
    resetSubjectHybridView(subject);
    const lesson = subjectLesson(subject);
    sim.params = lesson ? lesson.params.map(param => param.value) : sim.params.slice();
    sim.displayParams = sim.params.slice();
    if (subject === 'earth'){
      resetEarthLessonState(sim);
      if (subjectHybrid?.active?.subject === subject){
        subjectHybrid.active.api?.setMode?.(sim.earthMode);
        subjectHybrid.active.api?.setCut?.(sim.earthCut);
        subjectHybrid.active.api?.setSelected?.(-1);
      }
    }
    renderSubjectParams(subject);
    renderSubjectSimulation(subject);
    renderSubjectDetail(subject);
    subjectPresentationRefresh(subject);
    drawSubjectCanvas(subject, 0);
    window.OmniLabProgress?.resetWorkflow?.(subject);
    if (subject === 'nuclear' && lesson?.id === 'tokamak-cross-section' && sim.tokamakExplode > .0001) ensureSubjectSmoothing(subject);
  }

  function resizeSubjectCanvas(subject, force = false){
    const canvas = document.querySelector(`#${subject}Canvas`);
    if (!canvas) return null;
    if (!force && canvas._subjectWidth > 0 && canvas._subjectHeight > 0) return canvas;
    const cssWidth = canvas.clientWidth;
    const cssHeight = canvas.clientHeight;
    if (cssWidth < 2 || cssHeight < 2){
      canvas._subjectWidth = 0;
      canvas._subjectHeight = 0;
      return null;
    }
    const maxDpr = Math.min(2, window.devicePixelRatio || 1);
    const renderScale = srClamp(srNum(subjectSimulations[subject]?.renderScale, 1), .7, 1);
    const dpr = Math.max(1, maxDpr * renderScale);
    const width = Math.round(cssWidth * dpr);
    const height = Math.round(cssHeight * dpr);
    if (canvas.width !== width || canvas.height !== height){
      canvas.width = width;
      canvas.height = height;
      canvas._subjectCtx = null;
    }
    canvas._subjectDpr = dpr;
    canvas._subjectWidth = cssWidth;
    canvas._subjectHeight = cssHeight;
    return canvas;
  }

// SUBJECT_EXTENSION_drawSubjectCanvas:START
  function drawSubjectCanvas(subject, time = performance.now(), delta = 16){
    const sim = subjectSimulations[subject];
    const screen = els.subjectScreens?.[subject];
    if (!sim || !screen || screen.hidden) return;
    const canvas = document.querySelector(`#${subject}Canvas`);
    const lesson = subjectLesson(subject);
    const visualTime = Number.isFinite(sim.visualTime) ? sim.visualTime * 1000 : time;
    sim.reduced = !!(window.matchMedia?.('(prefers-reduced-motion: reduce)').matches || document.body.classList.contains('reduce-motion'));
    if (subjectHybrid && renderSubjectHybrid(subject, visualTime, delta)) return;
    const sizedCanvas = resizeSubjectCanvas(subject);
    if (!sizedCanvas) return;
    const ctx = sizedCanvas._subjectCtx || sizedCanvas.getContext('2d', { alpha: false });
    if (!ctx) return;
    sizedCanvas._subjectCtx = ctx;
    const dpr = sizedCanvas._subjectDpr || 1;
    const width = sizedCanvas._subjectWidth || 1;
    const height = sizedCanvas._subjectHeight || 1;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, width, height);
    const backdrop = ctx.createRadialGradient(width * .5, height * .46, 0, width * .5, height * .5, Math.max(width, height) * .72);
    backdrop.addColorStop(0, SUBJECT_BACKDROP_GRADIENTS[subject] || '#0b2938');
    backdrop.addColorStop(1, '#02060d');
    ctx.fillStyle = backdrop;
    ctx.fillRect(0, 0, width, height);
    ctx.save();
    try {
      if (subject === 'nuclear') drawNuclearScene(ctx, lesson, sim, width, height, visualTime, stemTr);
      else if (subject === 'astronomy') drawAstronomyScene(ctx, lesson, sim, width, height, visualTime, stemTr);
      else if (subject === 'physics') drawPhysicsScene(ctx, lesson, sim, width, height, visualTime, stemTr);
      else if (subject === 'biology') drawBiologyScene(ctx, lesson, sim, width, height, visualTime, stemTr);
      else drawEarthScene(ctx, lesson, sim, width, height, visualTime, stemTr);
    } catch (e) {
      const gradient = ctx.createLinearGradient(0, 0, width, height);
      gradient.addColorStop(0, '#174b3d');
      gradient.addColorStop(1, '#09231e');
      ctx.fillStyle = gradient;
      ctx.fillRect(-width, -height, width * 3, height * 3);
    }
    drawSubjectMotionOverlay(ctx, subject, lesson, sim, width, height, visualTime);
    ctx.restore();
    const stage = sizedCanvas.closest('.subject-canvas-stage');
    if (stage){
      const profile = subjectMotionProfile(subject, lesson, sim);
      if (stage.dataset.lessonKind !== lesson.kind) stage.dataset.lessonKind = lesson.kind;
      if (stage.dataset.subject !== subject) stage.dataset.subject = subject;
      stage.style.setProperty('--subject-accent', profile.accent);
      stage.style.setProperty('--subject-secondary', profile.secondary);
      const blasting = ['chain', 'fission'].includes(lesson.kind) && sim.progress > .56 && sim.progress < .9;
      if (stage.classList.contains('is-blasting') !== blasting) stage.classList.toggle('is-blasting', blasting);
    }
    renderSubjectComponents(subject, width, height);
  }

// SUBJECT_EXTENSION_requestSubjectDraw:START
  function requestSubjectDraw(subject){
    const sim = subjectSimulations[subject];
    const screen = els.subjectScreens?.[subject];
    if (!sim || sim.running || !screen || screen.hidden || subjectDrawRequests.has(subject)) return;
    if (advanceSubjectVisualState(subject, 0)) ensureSubjectSmoothing(subject);
    const id = requestAnimationFrame(() => {
      subjectDrawRequests.delete(subject);
      if (state.previewSubject === subject && !subjectSimulations[subject]?.running) drawSubjectCanvas(subject, subjectSimulations[subject].visualTime * 1000);
    });
    subjectDrawRequests.set(subject, id);
  }

// SUBJECT_EXTENSION_subjectFrame:START
  function subjectFrame(now){
    const subject = activeSubjectLoop;
    const sim = subject ? subjectSimulations[subject] : null;
    if (!subject || !sim?.running) return;
    const frameDelta = subjectLastFrame ? now - subjectLastFrame : 16;
    const delta = Math.min(60, Math.max(0, frameDelta));
    subjectLastFrame = now;
    sim.elapsed += delta * sim.speed;
    sim.visualTime += delta * sim.speed / 1000;
    sim.progress = clamp(sim.elapsed / sim.duration, 0, 1);
    advanceSubjectVisualState(subject, delta);
    if (frameDelta > 0 && frameDelta < 100){
      sim._frameAverage = srNum(sim._frameAverage, delta) * .94 + delta * .06;
      sim._qualityFrames = srNum(sim._qualityFrames, 0) + 1;
      if (sim._qualityFrames >= 120){
        const average = sim._frameAverage;
        const currentScale = srNum(sim.renderScale, 1);
        if (average > 23 && currentScale > .7){
          sim.renderScale = Math.max(.7, currentScale - .1);
          resizeSubjectCanvas(subject, true);
        } else if (average < 17.5 && currentScale < 1){
          sim.renderScale = Math.min(1, currentScale + .05);
          resizeSubjectCanvas(subject, true);
        }
        sim._qualityFrames = 0;
      }
    }
    if (!sim._uiAt || now - sim._uiAt > (sim.reduced ? 150 : 90)){
      renderSubjectMetrics(subject);
      renderSubjectControls(subject);
      sim._uiAt = now;
    }
    if (!sim._narrationAt || now - sim._narrationAt > 180){
      renderSubjectNarration(subject);
      sim._narrationAt = now;
    }
    if (!sim._detailAt || now - sim._detailAt > 140){
      renderSubjectDetail(subject);
      sim._detailAt = now;
    }
    if (sim.progress >= 0.98 && !sim._wfExplainTriggered){
      sim._wfExplainTriggered = true;
      window.OmniLabProgress?.markWorkflowExplained?.(subject);
    }
    const drawGap = sim.reduced ? 90 : 0;
    let drawCost = 0;
    if (!drawGap || now - subjectLastDraw >= drawGap){
      const drawStart = performance.now();
      drawSubjectCanvas(subject, sim.visualTime * 1000, delta);
      drawCost = performance.now() - drawStart;
      subjectLastDraw = now;
    }
    if (drawCost > 32){
      sim.renderScale = Math.max(.7, srNum(sim.renderScale, 1) - .15);
      const loopSubject = subject;
      subjectCooldownTimer = setTimeout(() => {
        subjectCooldownTimer = 0;
        if (activeSubjectLoop === loopSubject && subjectSimulations[loopSubject]?.running){
          subjectRaf = requestAnimationFrame(subjectFrame);
        }
      }, Math.min(200, Math.round(drawCost * 1.3)));
    } else {
      subjectRaf = requestAnimationFrame(subjectFrame);
    }
  }

  function startSubjectLoop(subject){
    stopSubjectLoop(subject);
    activeSubjectLoop = subject;
    subjectLastFrame = 0;
    subjectLastDraw = 0;
    const sim = subjectSimulations[subject];
    if (sim){
      sim._uiAt = 0;
      sim._narrationAt = 0;
      sim._qualityFrames = 0;
      sim._frameAverage = 16;
    }
    subjectRaf = requestAnimationFrame(subjectFrame);
  }

  function revealSubjectStage(subject){
    const stage = document.querySelector(`#${subject}Canvas`)?.closest('.subject-canvas-stage');
    if (!stage) return;
    const reduced = !!window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    const headerHeight = document.querySelector('.topbar')?.getBoundingClientRect().height || 0;
    const top = Math.max(0, stage.getBoundingClientRect().top + window.scrollY - headerHeight - 14);
    window.scrollTo({ top, behavior: reduced ? 'auto' : 'smooth' });
  }

// SUBJECT_EXTENSION_startSubjectSimulation:START
  function startSubjectSimulation(subject){
    const sim = subjectSimulations[subject];
    if (!sim || sim.running) return;
    if (!sim.paused){
      sim.progress = 0;
      sim.elapsed = 0;
      sim.visualTime = 0;
    }
    sim.running = true;
    sim.paused = false;
    sim.status = 'running';
    sim.pulse = 1;
    sim.paramPulse = Math.max(sim.paramPulse, .35);
    sim._wfExplainTriggered = false;
    sim.reduced = !!(window.matchMedia?.('(prefers-reduced-motion: reduce)').matches || document.body.classList.contains('reduce-motion'));
    renderSubjectSimulation(subject);
    drawSubjectCanvas(subject, sim.visualTime * 1000);
    revealSubjectStage(subject);
    window.OmniLabProgress?.setWorkflowStage?.(subject, 'experiment');
    sound.click();
    startSubjectLoop(subject);
  }

  function pauseSubjectSimulation(subject){
    const sim = subjectSimulations[subject];
    if (!sim?.running) return;
    sim.running = false;
    sim.paused = true;
    sim.status = 'paused';
    stopSubjectLoop(subject);
    renderSubjectSimulation(subject);
    drawSubjectCanvas(subject);
    sound.click();
  }

// SUBJECT_EXTENSION_selectSubjectLesson:START
  function selectSubjectLesson(subject, index, quiet = false){
    const sim = subjectSimulations[subject];
    const lessons = SUBJECT_LESSONS[subject];
    if (!sim || !lessons?.[index]) return;
    stopSubjectSimulation(subject);
    disposeSubjectHybrid(subject);
    sim.lessonIndex = index;
    const lesson = lessons[index];
    sim.duration = Math.round(lesson.duration * SUBJECT_DURATION_SCALE);
    sim.params = lesson.params.map(param => param.value);
    sim.displayParams = sim.params.slice();
    sim.progress = 0;
    sim.elapsed = 0;
    sim.visualTime = 0;
    sim.paramPulse = 0;
    sim.pulse = 1;
    sim.cutaway = lesson.id === 'tokamak-cross-section';
    sim.selectedComponent = '';
    sim.componentFocus = false;
    sim.tokamakExplodeTarget = 0;
    sim.tokamakAssemblyPaused = false;
    sim.tokamakAssemblySpeed = 1;
    if (subject === 'earth') resetEarthLessonState(sim);
    resetSubjectCamera(subject, true);
    renderSubjectInterface(subject);
    openSubjectHybrid(subject);
    window.OmniLabProgress?.resetWorkflow?.(subject);
    window.OmniLabProgress?.recordStemVisit(subject, index);
    if (subject === 'nuclear' && lesson.id === 'tokamak-cross-section' && sim.tokamakExplode > .0001) ensureSubjectSmoothing(subject);
    if (!quiet) sound.click();
  }

// SUBJECT_EXTENSION_updateSubjectParam:START
  function updateSubjectParam(subject, index, value){
    const sim = subjectSimulations[subject];
    const lesson = subjectLesson(subject);
    const param = lesson?.params[index];
    if (!sim || !param || !Number.isFinite(value)) return;
    sim.params[index] = clamp(value, param.min, param.max);
    sim.paramPulse = 1;
    const wasDone = sim.status === 'done';
    if (wasDone){
      sim.progress = 0;
      sim.elapsed = 0;
      sim.visualTime = 0;
      sim.status = 'idle';
    }
    renderSubjectMetrics(subject);
    if (wasDone) renderSubjectControls(subject);
    renderSubjectNarration(subject);
    renderSubjectDetail(subject);
    requestSubjectDraw(subject);
    window.OmniLabProgress?.setWorkflowStage?.(subject, 'experiment');
  }

  function normalizeLessonSearch(text){
    return String(text || '')
      .replace(/[đĐ]/g, 'd')
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .toLowerCase()
      .trim();
  }

  function filterLessonPicker(query){
    const q = normalizeLessonSearch(query);
    const grid = els.lessonSelectGrid || document.getElementById('lessonSelectGrid');
    if (!grid) return;
    grid.querySelectorAll('.lesson-choice-card').forEach(card => {
      if (!q){
        card.hidden = false;
        return;
      }
      card.hidden = !normalizeLessonSearch(card.textContent).includes(q);
    });
  }

  function bindSubjectEvents(){
    document.getElementById('lessonSearchInput')?.addEventListener('input', event => {
      filterLessonPicker(event.target.value);
    });
    SUBJECT_ORDER.forEach(subject => {
      const panel = document.querySelector(`[data-panel="${subject}"]`);
      if (!panel) return;
      panel.addEventListener('click', event => {
        if (event.target.closest(`#${subject}StartBtn`)) startSubjectSimulation(subject);
        else if (event.target.closest(`#${subject}PauseBtn`)) pauseSubjectSimulation(subject);
        else if (event.target.closest(`#${subject}ResetBtn`)){
          resetSubjectSimulation(subject);
          sound.click();
        }
      });
      panel.addEventListener('input', event => {
        const input = event.target.closest('[data-param-index]');
        if (input) updateSubjectParam(subject, Number(input.dataset.paramIndex), Number(input.value));
      });
      const canvas = document.querySelector(`#${subject}Canvas`);
      const stage = canvas?.closest('.subject-canvas-stage');
      if (stage && typeof ResizeObserver !== 'undefined' && !canvas._subjectResizeObserver){
        const observer = new ResizeObserver(() => {
          const screen = els.subjectScreens?.[subject];
          if (!screen || screen.hidden) return;
          resizeSubjectCanvas(subject, true);
          if (!subjectSimulations[subject]?.running) drawSubjectCanvas(subject);
        });
        observer.observe(stage);
        canvas._subjectResizeObserver = observer;
      }
    });
    window.addEventListener('resize', () => {
      const subject = state.previewSubject;
      const screen = subject ? els.subjectScreens?.[subject] : null;
      if (screen && !screen.hidden){
        resizeSubjectCanvas(subject, true);
        if (!subjectSimulations[subject]?.running) drawSubjectCanvas(subject);
      }
    }, { passive: true });
  }

  function selectSubject(subject){
    if (!SUBJECT_PREVIEWS[subject]) return;
    stopAllSubjectSimulations();
    state.previewSubject = subject;
    resetSubjectSimulation(subject);
    renderSubjectInterface(subject);
    updatePageTitle();
  }

  function updatePageTitle(){
    if (els.labApp && !els.labApp.hidden){
      document.title = tx('OmniLab STEM - Mô phỏng phản ứng mạnh & cảnh báo an toàn hóa học');
      return;
    }
    if (els.simulationRoomScreen && !els.simulationRoomScreen.hidden){
      document.title = `OmniLab STEM - ${tx('Phòng mô phỏng')}`;
      return;
    }
    if (els.lessonSelectScreen && !els.lessonSelectScreen.hidden){
      document.title = `OmniLab STEM - ${tx('Chọn bài mô phỏng')}`;
      return;
    }
    if (els.subjectScreens?.[state.previewSubject] && !els.subjectScreens[state.previewSubject].hidden){
      document.title = `OmniLab STEM - ${tx(SUBJECT_PREVIEWS[state.previewSubject].title)}`;
      return;
    }
    document.title = tx('OmniLab STEM - Học khoa học qua mô phỏng');
  }

  function scrollToPageTop(){
    window.scrollTo(0, 0);
  }

  function scrollToSubjects(){
    if (!els.subjectDirectory) return;
    document.body.classList.add('home-exploring');
    window.OmniLabProgress?.refreshUI();
    const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    els.subjectDirectory.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'center' });
    sound.click();
  }

  function revealScreen(target){
    if (!target) return;
    [els.homeScreen, els.simulationRoomScreen, els.lessonSelectScreen, ...Object.values(els.subjectScreens || {}), els.labApp].filter(Boolean).forEach(screen => {
      screen.hidden = screen !== target;
      screen.classList.remove('screen-enter');
    });
    void target.offsetWidth;
    target.classList.add('screen-enter');
    scrollToPageTop();
  }

  function openChemistryLab(){
    if (!els.labApp) return;
    closeSettingsPopover();
    stopAllSubjectSimulations();
    state.previewSubject = null;
    document.body.classList.remove('in-subject');
    document.body.classList.add('in-lab');
    applyStudioMode();
    sound.click();
    const enterLab = () => {
      revealScreen(els.labApp);
      updatePageTitle();
      window.OmniLabProgress?.resetWorkflow?.('chemistry');
      window.OmniLabProgress?.refreshUI();
    };
    enterLab();
    window.OmniLabBackdrop?.focusRoom?.('chemistry');
  }

  function renderLessonPicker(subject){
    const screen = els.lessonSelectScreen;
    const lessons = SUBJECT_LESSONS[subject];
    if (!screen || !lessons?.length) return;
    const subjectTitle = tx(SUBJECT_PREVIEWS[subject].title);
    screen.dataset.subject = subject;
    if (els.lessonSelectSubject) els.lessonSelectSubject.textContent = subjectTitle;
    if (els.lessonSelectTitle) els.lessonSelectTitle.textContent = subjectTitle;
    if (els.lessonSelectSummary) {
      const stats = window.OmniLabProgress?.getSubjectStats?.(subject);
      const total = stats?.total || lessons.length || 15;
      els.lessonSelectSummary.textContent = stats
        ? tx(`Đã xem ${stats.done}/${total} bài: chọn một bài để mở mô phỏng.`)
        : tx('Chọn một trong 15 bài để mở trang mô phỏng tương tác.');
    }
    const searchInput = document.getElementById('lessonSearchInput');
    if (searchInput) searchInput.value = '';
    const grid = els.lessonSelectGrid;
    grid.setAttribute('aria-label', `${subjectTitle} · ${stemTr(STEM_UI.choose)}`);
    grid.replaceChildren();
    lessons.forEach((lesson, index) => {
      const visited = !!window.OmniLabProgress?.isLessonVisited?.(subject, lesson.id);
      const button = document.createElement('button');
      button.type = 'button';
      button.className = visited ? 'lesson-choice-card is-visited' : 'lesson-choice-card';
      button.dataset.lessonChoice = String(index);
      button.setAttribute('role', 'option');
      button.setAttribute('aria-selected', 'false');
      const number = document.createElement('span');
      number.className = 'lesson-choice-number';
      number.textContent = String(index + 1).padStart(2, '0');
      const copy = document.createElement('span');
      copy.className = 'lesson-choice-copy';
      const title = document.createElement('b');
      title.textContent = stemTr(lesson.title);
      const summary = document.createElement('small');
      summary.textContent = stemTr(lesson.summary);
      copy.append(title, summary);
      if (visited) {
        const badge = document.createElement('span');
        badge.className = 'lesson-visited-badge';
        badge.textContent = tx('Đã khám phá');
        copy.append(badge);
      }
      const arrow = document.createElement('span');
      arrow.className = 'lesson-choice-arrow';
      arrow.setAttribute('aria-hidden', 'true');
      arrow.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14m-5-5 5 5-5 5"/></svg>';
      button.append(number, copy, arrow);
      grid.appendChild(button);
    });
  }

  function openLessonPicker(subject){
    if (!SUBJECT_LESSONS[subject] || !els.lessonSelectScreen) return;
    closeEmergency();
    closeSettingsPopover();
    stopAllSubjectSimulations();
    stopAnimation();
    clearScheduled();
    applyScenario();
    state.previewSubject = null;
    document.body.classList.remove('in-lab');
    document.body.classList.add('in-subject');
    renderLessonPicker(subject);
    sound.click();
    const enterPicker = () => {
      revealScreen(els.lessonSelectScreen);
      updatePageTitle();
      window.OmniLabProgress?.refreshUI();
    };
    if (['earth', 'physics', 'biology'].includes(subject)) {
      window.OmniLabBackdrop?.setHologramMode?.(subject);
    }
    enterPicker();
    window.OmniLabBackdrop?.focusRoom?.(subjectRoomTarget(subject));
  }

  function openSubjectPreview(subject, lessonIndex = null){
    const screen = els.subjectScreens?.[subject];
    if (!SUBJECT_PREVIEWS[subject] || !screen) return;
    closeEmergency();
    closeSettingsPopover();
    stopAnimation();
    clearScheduled();
    applyScenario();
    document.body.classList.remove('in-lab');
    document.body.classList.add('in-subject');
    revealScreen(screen);
    selectSubject(subject);
    if (Number.isInteger(lessonIndex)) selectSubjectLesson(subject, lessonIndex, true);
    const activeIdx = Number.isInteger(lessonIndex) ? lessonIndex : (subjectSimulations[subject]?.lessonIndex || 0);
    window.OmniLabProgress?.recordStemVisit(subject, activeIdx);
    if (['earth', 'physics', 'biology'].includes(subject)) {
      window.OmniLabBackdrop?.setHologramMode?.(subject);
    }
    window.OmniLabBackdrop?.focusRoom(subjectRoomTarget(subject));
    updatePageTitle();
    window.OmniLabProgress?.refreshUI();
    sound.click();
  }

  function returnToMainHall(showChoices){
    closeEmergency();
    closeSettingsPopover();
    stopAllSubjectSimulations();
    stopAnimation();
    clearScheduled();
    applyScenario();
    if (!els.homeScreen) return;
    state.previewSubject = null;
    sound.click();
    const arrive = () => {
      document.body.classList.remove('in-lab', 'in-subject', 'home-observing');
      document.body.classList.toggle('home-exploring', !!showChoices);
      revealScreen(els.homeScreen);
      updatePageTitle();
      window.OmniLabProgress?.refreshUI();
    };
    arrive();
    window.OmniLabBackdrop?.focusRoom?.('home');
  }

  function showSubjectHub(){
    returnToMainHall(true);
  }

  function showHome(){
    returnToMainHall(false);
  }

  function applyStudioMode(){
    document.body.classList.toggle('presentation-mode', state.studio);
    if (els.studioToggle) els.studioToggle.checked = state.studio;
  }

  function setStudioMode(enabled){
    state.studio = !!enabled;
    writeStorage(STUDIO_KEY, LEGACY_STUDIO_KEY, state.studio ? 'on' : 'off');
    applyStudioMode();
    sound.click();
  }

