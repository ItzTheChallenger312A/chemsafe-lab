'use strict';

  function getReaction(){
    if (!state.reaction){
      state.reaction = resolvePair(CHEM[state.chemA], CHEM[state.chemB]);
    }
    return state.reaction;
  }

  function getRun(){
    return getReaction().run;
  }

  function sulfuricSlot(){
    if (state.chemA === 'h2so4d' || state.chemA === 'h2so4l') return 'chemA';
    if (state.chemB === 'h2so4d' || state.chemB === 'h2so4l') return 'chemB';
    return null;
  }

  function setSulfuricConcentration(value){
    const slot = sulfuricSlot();
    if (!slot || state.running) return;
    const id = value === 'dilute' ? 'h2so4l' : 'h2so4d';
    if (state[slot] === id) return;
    state[slot] = id;
    updateReaction();
  }

  function catalystOptionsForPair(){
    const a = CHEM[state.chemA], b = CHEM[state.chemB];
    if (pairIs(a, b, 'h2o2', 'h2o')) return ['none', 'mno2', 'fecl3', 'cuo'];
    const esterPair = !!((a.acid && a.acid.organic && b.family === 'alcohol') || (b.acid && b.acid.organic && a.family === 'alcohol'));
    return esterPair ? ['none', 'h2so4d'] : ['none'];
  }

  function catalystIsAvailable(value){
    return catalystOptionsForPair().includes(value);
  }

  function activeConditionText(){
    const labels = [];
    if (state.temperature === 'heated') labels.push('t°');
    if (state.catalyst !== 'none' && catalystIsAvailable(state.catalyst)){
      labels.push('xt: ' + CATALYSTS[state.catalyst].label);
    } else {
      const run = getReaction().run;
      if (run.catalystDrop && run.catalystLabel) labels.push('xt: ' + run.catalystLabel);
    }
    return labels.join(', ');
  }

  function renderConditions(){
    if (!els.conditionPanel) return;
    const acidSlot = sulfuricSlot();
    const concentrated = !!acidSlot && state[acidSlot] === 'h2so4d';
    const catalysts = catalystOptionsForPair();
    els.conditionPanel.querySelectorAll('[data-condition]').forEach(btn => {
      const key = btn.dataset.condition;
      const active = key === 'temperature'
        ? state.temperature === btn.dataset.value
        : key === 'catalyst'
          ? state.catalyst === btn.dataset.value
          : key === 'concentration'
            ? (btn.dataset.value === 'concentrated' ? concentrated : !concentrated)
            : false;
      btn.setAttribute('aria-pressed', active ? 'true' : 'false');
      btn.disabled = state.running
        || (key === 'concentration' && !acidSlot)
        || (key === 'catalyst' && !catalysts.includes(btn.dataset.value));
    });
    els.concentrationGroup.classList.toggle('is-disabled', !acidSlot);
  }

  function setConditionsDisabled(disabled){
    if (!els.conditionPanel) return;
    els.conditionPanel.querySelectorAll('.condition-chip').forEach(btn => { btn.disabled = disabled; });
  }

  function applyView(){
    if (!els.simStage || !els.viewPicker) return;
    els.simStage.dataset.view = state.view;
    els.viewPicker.querySelectorAll('[data-view]').forEach(btn => {
      btn.setAttribute('aria-pressed', btn.dataset.view === state.view ? 'true' : 'false');
    });
  }

  function setView(value){
    if ((value !== 'front' && value !== 'top') || value === state.view) return;
    state.view = value;
    writeStorage(VIEW_KEY, LEGACY_VIEW_KEY, value);
    applyView();
    sound.click();
  }

  function applyGraphicsQuality(){
    if (!els.simStage) return;
    const quality = QUALITY_PRESETS.ultra;
    els.simStage.dataset.quality = 'ultra';
    if (els.studioLight){
      els.studioLight.style.opacity = String(quality.spot);
      els.studioLight.classList.add('is-visible');
      els.studioLight.querySelectorAll('.beam-dust circle').forEach((dot, index) => {
        dot.style.display = index < quality.dust ? '' : 'none';
      });
    }
  }


  function createOpening(a, b, run){
    const aLiquid = isLiquid(a), bLiquid = isLiquid(b);
    const quality = QUALITY_PRESETS[state.graphicsQuality];
    const pourMs = Math.round(run.duration * quality.intro);
    const reactionMs = Math.round(run.duration * quality.reactionScale);
    const totalMs = pourMs + reactionMs;
    let base = null, add = null, second = null;
    if (aLiquid && bLiquid){
      base = a;
      add = b;
    } else if (aLiquid){
      base = a;
      add = b;
    } else if (bLiquid){
      base = b;
      add = a;
    } else {
      add = a;
      second = b;
    }
    return {
      active: true,
      end: pourMs / totalMs,
      pourMs,
      reactionMs,
      totalMs,
      base,
      add,
      second,
      bothLiquid: aLiquid && bLiquid,
      hasLiquid: !!base,
      baseColor: base ? base.color : '#94a3b8',
      finalColor: sampleColor(run.colorKeys, 0),
      fast: run.pourType === 'fast'
    };
  }

  function reactionProgress(p){
    const end = state.opening && state.opening.active ? state.opening.end : 0;
    return end ? clamp((p - end) / (1 - end), 0, 1) : p;
  }

  function viewSurfaceY(top){
    return state.view === 'top' ? 230 : top;
  }

  function updateSolidParticles(rp, run, introActive){
    if (!els.topSolidLayer) return;
    const visible = !!(run.chunks || run.settles);
    const fade = run.chunkFade > 0 ? clamp(1 - (rp - 0.05) / run.chunkFade, 0, 1) : 1;
    const layerOpacity = visible && !introActive ? fade : 0;
    els.topSolidLayer.style.opacity = String(layerOpacity);
    if (!visible) return;

    els.topSolidParticles.forEach(particle => {
      const delay = Number(particle.dataset.delay || 0);
      particle.style.opacity = smoothRange(rp, .06 + delay, .24 + delay).toFixed(3);
    });
  }

  function buildParticles(){
    const quality = QUALITY_PRESETS[state.graphicsQuality];
    [els.bubbleLayer, els.topBubbleLayer, els.splashLayer, els.boilSplashLayer, els.carbonFoam, els.popLayer, els.pourDrops, els.pourImpactLayer, els.topSolidLayer].forEach(el => el.replaceChildren());
    els.radiationLayer.style.opacity = '0';
    els.radiationLayer.classList.remove('is-live');
    els.blastLayer.classList.remove('is-live');
    els.blastLayer.style.opacity = '0';
    els.topSolidParticles = [];

    for (let i = 0; i < quality.bubbles; i++){
      const c = document.createElementNS(NS, 'circle');
      c.setAttribute('class', 'bubble');
      c.setAttribute('cx', (204 + Math.random() * 192).toFixed(1));
      c.setAttribute('cy', '348');
      c.setAttribute('r', (1.7 + Math.random() * 3.9).toFixed(1));
      c.style.setProperty('--rise', (-104 - Math.random() * 46).toFixed(0) + 'px');
      c.style.setProperty('--dur', (1.7 + Math.random() * 2.6).toFixed(2) + 's');
      c.style.setProperty('--delay', (-Math.random() * 4).toFixed(2) + 's');
      els.bubbleLayer.appendChild(c);

      const angle = Math.random() * Math.PI * 2;
      const distance = Math.sqrt(Math.random()) * 103;
      const top = document.createElementNS(NS, 'circle');
      top.setAttribute('class', 'bubble');
      top.setAttribute('cx', (300 + Math.cos(angle) * distance).toFixed(1));
      top.setAttribute('cy', (230 + Math.sin(angle) * distance).toFixed(1));
      top.setAttribute('r', c.getAttribute('r'));
      top.style.setProperty('--dur', (2 + Math.random() * 2.2).toFixed(2) + 's');
      top.style.setProperty('--delay', (-Math.random() * 4).toFixed(2) + 's');
      top.style.setProperty('--top-drift-x', (Math.cos(angle) * (2 + Math.random() * 4)).toFixed(1) + 'px');
      top.style.setProperty('--top-drift-y', (Math.sin(angle) * (2 + Math.random() * 4)).toFixed(1) + 'px');
      els.topBubbleLayer.appendChild(top);
    }

    for (let i = 0; i < quality.splashes; i++){
      const c = document.createElementNS(NS, 'circle');
      c.setAttribute('class', 'splash-dot');
      c.setAttribute('cx', (244 + Math.random() * 112).toFixed(1));
      c.setAttribute('cy', (186 + Math.random() * 32).toFixed(1));
      c.setAttribute('r', (1.8 + Math.random() * 3.4).toFixed(1));
      c.style.setProperty('--dx', ((Math.random() * 2 - 1) * 92).toFixed(0) + 'px');
      c.style.setProperty('--dy', (-64 - Math.random() * 132).toFixed(0) + 'px');
      c.style.setProperty('--dur', (1.05 + Math.random() * 0.8).toFixed(2) + 's');
      c.style.setProperty('--delay', (-Math.random() * 2).toFixed(2) + 's');
      els.splashLayer.appendChild(c);
    }

    for (let i = 0; i < quality.boilDrops; i++){
      const drop = document.createElementNS(NS, 'circle');
      const dx = (Math.random() * 2 - 1) * (22 + Math.random() * 38);
      drop.setAttribute('class', 'boil-drop');
      drop.setAttribute('cx', (238 + Math.random() * 124).toFixed(1));
      drop.setAttribute('cy', '0');
      drop.setAttribute('r', (0.9 + Math.random() * 1.8).toFixed(1));
      drop.style.setProperty('--dx', dx.toFixed(0) + 'px');
      drop.style.setProperty('--mid-x', (dx * 0.46).toFixed(0) + 'px');
      drop.style.setProperty('--dy', (-16 - Math.random() * 36).toFixed(0) + 'px');
      drop.style.setProperty('--fall', (12 + Math.random() * 30).toFixed(0) + 'px');
      drop.style.setProperty('--dur', (1.05 + Math.random() * 0.85).toFixed(2) + 's');
      drop.style.setProperty('--delay', (-Math.random() * 2.2).toFixed(2) + 's');
      els.boilSplashLayer.appendChild(drop);
    }
    for (let i = 0; i < quality.boilRipples; i++){
      const ripple = document.createElementNS(NS, 'ellipse');
      ripple.setAttribute('class', 'boil-ripple');
      ripple.setAttribute('cx', (246 + Math.random() * 108).toFixed(1));
      ripple.setAttribute('cy', '0');
      ripple.setAttribute('rx', (4 + Math.random() * 4).toFixed(1));
      ripple.setAttribute('ry', '1.5');
      ripple.style.setProperty('--dur', (0.9 + Math.random() * 0.6).toFixed(2) + 's');
      ripple.style.setProperty('--delay', (-Math.random() * 1.8).toFixed(2) + 's');
      els.boilSplashLayer.appendChild(ripple);
    }

    for (let i = 0; i < quality.streamDrops; i++){
      const drop = document.createElementNS(NS, 'circle');
      drop.setAttribute('class', 'pour-drop');
      drop.setAttribute('cx', (297 + Math.random() * 6).toFixed(1));
      drop.setAttribute('cy', '81');
      drop.setAttribute('r', (1.4 + Math.random() * 2.2).toFixed(1));
      drop.style.animationDelay = (-Math.random() * 1.25).toFixed(2) + 's';
      els.pourDrops.appendChild(drop);
    }

    for (let i = 0; i < quality.pourDrops; i++){
      const particle = document.createElementNS(NS, 'g');
      const radius = 1.5 + Math.random() * 3.1;
      const dx = (Math.random() * 2 - 1) * (48 + Math.random() * 104);
      const dy = -(42 + Math.random() * 126);
      const dot = document.createElementNS(NS, 'circle');
      const glint = document.createElementNS(NS, 'circle');
      particle.setAttribute('class', 'pour-splash-particle');
      particle.dataset.dx = dx.toFixed(1);
      particle.dataset.dy = dy.toFixed(1);
      dot.setAttribute('cx', '300');
      dot.setAttribute('cy', '0');
      dot.setAttribute('r', radius.toFixed(1));
      glint.setAttribute('cx', (300 - radius * .28).toFixed(1));
      glint.setAttribute('cy', (-radius * .32).toFixed(1));
      glint.setAttribute('r', Math.max(.35, radius * .22).toFixed(1));
      glint.setAttribute('fill', 'rgba(255,255,255,.9)');
      particle.style.setProperty('--dx', dx.toFixed(0) + 'px');
      particle.style.setProperty('--mid-x', (dx * .44).toFixed(0) + 'px');
      particle.style.setProperty('--dy', dy.toFixed(0) + 'px');
      particle.style.setProperty('--fall', (16 + Math.random() * 44).toFixed(0) + 'px');
      particle.style.setProperty('--dur', (.72 + Math.random() * .62).toFixed(2) + 's');
      particle.style.setProperty('--delay', (-Math.random() * 1.4).toFixed(2) + 's');
      particle.append(dot, glint);
      els.pourImpactLayer.appendChild(particle);
    }

    for (let i = 0; i < quality.pourRings; i++){
      const ring = document.createElementNS(NS, 'ellipse');
      ring.setAttribute('class', 'pour-impact-ring');
      ring.setAttribute('cx', '300');
      ring.setAttribute('cy', '0');
      ring.setAttribute('rx', (10 + Math.random() * 8).toFixed(1));
      ring.setAttribute('ry', (2.8 + Math.random() * 2).toFixed(1));
      ring.style.setProperty('--dur', (.72 + Math.random() * .45).toFixed(2) + 's');
      ring.style.setProperty('--delay', (-Math.random() * 1.2).toFixed(2) + 's');
      els.pourImpactLayer.appendChild(ring);
    }

    for (let i = 0; i < quality.pourCrowns; i++){
      const crown = document.createElementNS(NS, 'path');
      crown.setAttribute('class', 'pour-crown');
      crown.setAttribute('d', 'M267 0 Q273 -21 285 -14 Q293 -32 300 -18 Q307 -32 315 -14 Q327 -21 333 0');
      crown.style.setProperty('--dur', (.58 + Math.random() * .28).toFixed(2) + 's');
      crown.style.setProperty('--delay', (-Math.random() * .9).toFixed(2) + 's');
      els.pourImpactLayer.appendChild(crown);
    }

    for (let i = 0; i < quality.pourMist; i++){
      const mist = document.createElementNS(NS, 'circle');
      mist.setAttribute('class', 'pour-mist');
      mist.setAttribute('cx', (286 + Math.random() * 28).toFixed(1));
      mist.setAttribute('cy', '-2');
      mist.setAttribute('r', (.7 + Math.random() * 1.8).toFixed(1));
      mist.style.setProperty('--dx', ((Math.random() * 2 - 1) * 34).toFixed(0) + 'px');
      mist.style.setProperty('--dy', (-18 - Math.random() * 34).toFixed(0) + 'px');
      mist.style.setProperty('--dur', (.8 + Math.random() * .65).toFixed(2) + 's');
      mist.style.setProperty('--delay', (-Math.random() * 1.4).toFixed(2) + 's');
      els.pourImpactLayer.appendChild(mist);
    }

    for (let i = 0; i < quality.carbon; i++){
      const c = document.createElementNS(NS, 'circle');
      c.setAttribute('cx', (220 + Math.random() * 160).toFixed(1));
      c.setAttribute('cy', (-2 + Math.random() * 7).toFixed(1));
      c.setAttribute('r', (4 + Math.random() * 8).toFixed(1));
      c.style.animationDelay = (-Math.random() * 1.6).toFixed(2) + 's';
      els.carbonFoam.appendChild(c);
    }

    const solidCount = Math.max(5, Math.round(quality.bubbles / 3));
    for (let i = 0; i < solidCount; i++){
      const angle = Math.random() * Math.PI * 2;
      const distance = Math.sqrt(Math.random()) * 91;
      const radius = 1.7 + Math.random() * 2.8;
      const delay = Math.random() * .18;
      const top = document.createElementNS(NS, 'circle');
      top.setAttribute('cx', (300 + Math.cos(angle) * distance).toFixed(1));
      top.setAttribute('cy', (230 + Math.sin(angle) * distance).toFixed(1));
      top.setAttribute('r', radius.toFixed(1));
      top.dataset.delay = delay.toFixed(2);
      els.topSolidLayer.appendChild(top);
      els.topSolidParticles.push(top);
    }

    els.popDots = [];
    els.popRings = [];
    for (let i = 0; i < quality.popDots; i++){
      const c = document.createElementNS(NS, 'circle');
      c.setAttribute('class', 'pop-dot');
      c.setAttribute('cx', (224 + Math.random() * 152).toFixed(1));
      c.setAttribute('cy', (Math.random() * 8 - 3).toFixed(1));
      c.setAttribute('r', (1.3 + Math.random() * 2.2).toFixed(1));
      c.style.setProperty('--dx', ((Math.random() * 2 - 1) * 46).toFixed(0) + 'px');
      c.style.setProperty('--dy', (-30 - Math.random() * 52).toFixed(0) + 'px');
      c.style.setProperty('--dur', (0.45 + Math.random() * 0.35).toFixed(2) + 's');
      c.style.setProperty('--delay', (Math.random() * 0.14).toFixed(2) + 's');
      els.popLayer.appendChild(c);
      els.popDots.push(c);
    }
    for (let i = 0; i < quality.popRings; i++){
      const ring = document.createElementNS(NS, 'circle');
      ring.setAttribute('class', 'pop-ring');
      ring.setAttribute('cx', (242 + i * 58).toFixed(1));
      ring.setAttribute('cy', '0');
      ring.setAttribute('r', (11 + i * 5).toFixed(1));
      ring.style.setProperty('--delay', (i * 0.06).toFixed(2) + 's');
      els.popLayer.appendChild(ring);
      els.popRings.push(ring);
    }
  }

  function firePop(top, strength){
    if (!els.popLayer) return;
    sound.pop(strength);
    els.popLayer.setAttribute('transform', `translate(0,${viewSurfaceY(top).toFixed(1)})`);
    els.popLayer.classList.remove('is-live');
    els.popLayer.getBoundingClientRect();
    els.popLayer.classList.add('is-live');
    els.popLayer.style.opacity = String(Math.min(1, 0.5 + strength * 0.5));
  }

  function fireBlast(blast){
    if (!els.blastLayer) return;
    els.blastLayer.style.opacity = '1';
    els.blastLayer.style.setProperty('--blast-power', String(clamp(blast.strength || 0.8, 0.35, 1)));
    els.blastLayer.classList.remove('is-live');
    els.blastLayer.getBoundingClientRect();
    els.blastLayer.classList.add('is-live');
    if (els.simSvg){
      els.simSvg.classList.remove('is-blast');
      void els.simSvg.getBoundingClientRect();
      els.simSvg.classList.add('is-blast');
    }
  }

  const SUGGESTIONS = [
    { a: 'h2o', b: 'h2so4d', label: 'Pha loãng đúng', tone: 'amber' },
    { a: 'h2so4d', b: 'h2o', label: 'Rót nước vào acid', tone: 'red' },
    { a: 'h2so4d', b: 'sugar', label: 'Than hóa đường', tone: 'amber' },
    { a: 'hcl', b: 'naclo', label: 'Sinh khí clo', tone: 'red' },
    { a: 'hcl', b: 'mg', label: 'Kim loại + acid', tone: 'amber' },
    { a: 'caco3', b: 'hcl', label: 'Sủi bọt CO₂', tone: 'sky' },
    { a: 'cuso4', b: 'naoh', label: 'Kết tủa xanh', tone: 'sky' },
    { a: 'fe', b: 'cuso4', label: 'Đẩy kim loại', tone: 'sky' },
    { a: 'nh3', b: 'hcl', label: 'Khói trắng', tone: 'sky' },
    { a: 'h2o2', b: 'mno2', label: 'Xúc tác O₂', tone: 'amber' },
    { a: 'bacl2', b: 'na2so4', label: 'Kết tủa trắng', tone: 'sky' },
    { a: 'naoh', b: 'hcl', label: 'Trung hòa', tone: 'sky' }
  ];

  function chemicalName(c){
    if (!c || state.language === 'vi') return c ? c.name : '';
    return TEXT[c.name] || EMERGENCY_TEXT[c.name] ? tx(c.name) : c.formula;
  }

  function comboDisplay(id){
    const c = CHEM[id];
    const name = chemicalName(c);
    return name === c.formula ? c.formula : `${c.formula} — ${name}`;
  }

  function setComboDisplay(slot){
    const combo = combos[slot];
    if (!combo) return;
    const c = CHEM[state[slot]];
    combo.input.value = comboDisplay(c.id);
    setLocalizedText(combo.cat, FAMILY_LABEL[c.family] || FAMILY_LABEL[c.group] || 'Khác');
    combo.query = '';
  }

  function syncComboActive(combo){
    const opts = $$('.chem-opt', combo.list);
    const activeItem = combo.items[combo.active];
    opts.forEach(el => {
      const active = !!activeItem && el.dataset.id === activeItem.id;
      el.classList.toggle('is-active', active);
      if (active) combo.input.setAttribute('aria-activedescendant', el.id);
    });
    if (activeItem){
      const activeEl = opts.find(el => el.dataset.id === activeItem.id);
      if (activeEl && activeEl.scrollIntoView) activeEl.scrollIntoView({ block: 'nearest' });
    } else {
      combo.input.removeAttribute('aria-activedescendant');
    }
  }

  function searchChemicals(query){
    const terms = foldText(query).split(' ').filter(Boolean);
    if (!terms.length) return chemicals.slice();
    const scored = [];
    chemicals.forEach(c => {
      const words = SEARCH_HAY[c.id].split(' ');
      let score = 0;
      const ok = terms.every(t => {
        const exact = words.findIndex(w => w.startsWith(t));
        if (exact >= 0){
          score += words[exact] === t ? 3 : 2;
          return true;
        }
        if (t.length >= 3 && words.some(w => w.includes(t))){
          score += 1;
          return true;
        }
        return false;
      });
      if (ok) scored.push({ c, score });
    });
    scored.sort((x, y) => y.score - x.score || x.c.name.length - y.c.name.length);
    return scored.map(s => s.c);
  }

  function fuzzyChemicals(query){
    const words = foldText(query).split(' ').filter(w => w.length >= 2);
    if (!words.length) return [];
    const scored = [];
    chemicals.forEach(c => {
      const hayWords = SEARCH_CORE[c.id];
      let score = 0;
      words.forEach(w => {
        let best = 0;
        hayWords.forEach(hw => {
          if (hw.length < 3 || w.length < 3) return;
          let cp = 0;
          while (cp < w.length && cp < hw.length && w[cp] === hw[cp]) cp++;
          if (cp >= 3) best = Math.max(best, hw.startsWith(w) ? cp + 2 : cp);
        });
        score += best;
      });
      if (score) scored.push({ c, score });
    });
    scored.sort((x, y) => y.score - x.score || x.c.name.length - y.c.name.length);
    return scored.slice(0, 4).map(s => s.c);
  }

  function optMarkup(c, combo, active){
    return `<button type="button" role="option" id="opt-${combo.slot}-${c.id}" data-id="${c.id}" class="chem-opt${active ? ' is-active' : ''}" aria-selected="${state[combo.slot] === c.id}">
      <span class="chem-opt-formula">${c.formula}</span>
      <span class="chem-opt-name">${chemicalName(c)}</span>
    </button>`;
  }

  function renderComboList(combo){
    let items = searchChemicals(combo.query);
    let guessMode = false;
    if (!items.length && foldText(combo.query).length >= 2){
      items = fuzzyChemicals(combo.query);
      guessMode = items.length > 0;
    }
    if (combo.active >= items.length) combo.active = items.length - 1;

    if (!items.length){
      const quick = ['sugar', 'caco3', 'nacl', 'h2so4d'].map(id => CHEM[id]).filter(Boolean);
      combo.items = quick;
      const label = combo.query.trim().replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
      combo.list.innerHTML = `<div class="chem-empty">${tx('Không tìm thấy “')}${label}${tx('” trong thư viện.')}<br>${tx('Thử chọn nhanh:')}</div>` + quick.map(c => optMarkup(c, combo, false)).join('');
      combo.input.removeAttribute('aria-activedescendant');
      return;
    }

    combo.items = items;
    const html = [];
    if (guessMode){
      html.push(`<div class="chem-group" role="presentation">${tx('Gần giống — có phải bạn muốn?')}</div>`);
      items.forEach((c, idx) => html.push(optMarkup(c, combo, idx === combo.active)));
    } else {
      FAMILY_ORDER.forEach(family => {
        const arr = items.filter(c => c.family === family);
        if (!arr.length) return;
        html.push(`<div class="chem-group" role="presentation">${tx(FAMILY_LABEL[family])}</div>`);
        arr.forEach(c => html.push(optMarkup(c, combo, items.indexOf(c) === combo.active)));
      });
      const rest = items.filter(c => !FAMILY_ORDER.includes(c.family));
      if (rest.length){
        html.push(`<div class="chem-group" role="presentation">${tx('Khác')}</div>`);
        rest.forEach(c => html.push(optMarkup(c, combo, items.indexOf(c) === combo.active)));
      }
    }
    combo.list.innerHTML = html.join('');
    syncComboActive(combo);
  }

  function openCombo(combo){
    combo.open = true;
    renderComboList(combo);
    combo.list.hidden = false;
    combo.root.classList.add('is-open');
    combo.input.setAttribute('aria-expanded', 'true');
  }

  function closeCombo(combo){
    combo.open = false;
    combo.active = -1;
    combo.list.hidden = true;
    combo.root.classList.remove('is-open');
    combo.input.setAttribute('aria-expanded', 'false');
    combo.input.removeAttribute('aria-activedescendant');
  }

  function chooseCombo(slot, id){
    if (state.running || !CHEM[id]) return;
    const combo = combos[slot];
    closeCombo(combo);
    setChemical(slot, id);
    setComboDisplay(slot);
    combo.input.blur();
  }

  function onComboKey(e, combo){
    if (e.key === 'ArrowDown' || e.key === 'ArrowUp'){
      e.preventDefault();
      if (!combo.open) openCombo(combo);
      if (!combo.items.length) return;
      const dir = e.key === 'ArrowDown' ? 1 : -1;
      combo.active = combo.active < 0
        ? (dir > 0 ? 0 : combo.items.length - 1)
        : (combo.active + dir + combo.items.length) % combo.items.length;
      syncComboActive(combo);
    } else if (e.key === 'Enter'){
      if (!combo.open) return;
      e.preventDefault();
      const pick = combo.active >= 0 ? combo.items[combo.active] : combo.items.length === 1 ? combo.items[0] : null;
      if (pick) chooseCombo(combo.slot, pick.id);
    } else if (e.key === 'Escape'){
      if (!combo.open) return;
      e.preventDefault();
      closeCombo(combo);
      setComboDisplay(combo.slot);
      combo.input.select();
    }
  }

  function closeAllCombos(){
    Object.keys(combos).forEach(slot => closeCombo(combos[slot]));
  }

  function setupCombos(){
    [
      { slot: 'chemA', root: $('#chemACombo'), input: els.chemAInput, list: els.chemAList, cat: els.chemACat },
      { slot: 'chemB', root: $('#chemBCombo'), input: els.chemBInput, list: els.chemBList, cat: els.chemBCat }
    ].forEach(def => {
      const combo = { slot: def.slot, root: def.root, input: def.input, list: def.list, cat: def.cat, open: false, query: '', active: -1, items: [] };
      combos[def.slot] = combo;

      combo.input.addEventListener('focus', () => {
        if (combo.input.disabled) return;
        combo.query = '';
        combo.active = -1;
        combo.input.select();
        openCombo(combo);
      });
      combo.input.addEventListener('input', () => {
        combo.query = combo.input.value;
        combo.active = -1;
        if (combo.open) renderComboList(combo); else openCombo(combo);
      });
      combo.input.addEventListener('click', () => {
        if (combo.input.disabled || combo.open) return;
        combo.query = '';
        combo.active = -1;
        openCombo(combo);
      });
      combo.input.addEventListener('keydown', e => onComboKey(e, combo));
      combo.input.addEventListener('blur', () => {
        closeCombo(combo);
        setComboDisplay(combo.slot);
      });
      combo.list.addEventListener('pointerdown', e => {
        if (e.target.closest('.chem-opt')) e.preventDefault();
      });
      combo.list.addEventListener('click', e => {
        const opt = e.target.closest('.chem-opt');
        if (opt) chooseCombo(combo.slot, opt.dataset.id);
      });
    });
  }

  function renderSuggestions(){
    els.suggestList.innerHTML = SUGGESTIONS.map(s => {
      const a = CHEM[s.a], b = CHEM[s.b];
      return `<button type="button" class="suggest-chip" data-a="${s.a}" data-b="${s.b}" data-tone="${s.tone || 'sky'}" title="${chemicalName(a)} + ${chemicalName(b)}">
        <b>${a.formula} + ${b.formula}</b>
        <small>${tx(s.label)}</small>
      </button>`;
    }).join('');
  }

  function renderPairSummary(){
    const a = CHEM[state.chemA], b = CHEM[state.chemB];
    const r = getReaction();
    const risk = riskOf(r.run);
    const labels = { safe: 'An toàn', warning: 'Cảnh báo', danger: 'Nguy hiểm cao' };
    els.pairBox.dataset.risk = risk;
    setLocalizedText(els.pairRisk, labels[risk]);
    els.pairFormula.innerHTML = `${spanOf(a)} ${PLUS} ${spanOf(b)}`;
    setLocalizedText(els.pairTitle, r.title);
    setLocalizedText(els.pairText, r.summary);
    const classification = r.reference ? 'Mô phỏng tham khảo / Mở rộng' : 'Chuẩn THPT';
    setLocalizedHtml(els.pairTags, [
      `<span class="chem-tag">${FAMILY_LABEL[a.family] || 'Khác'}</span>`,
      `<span class="chem-tag">${FAMILY_LABEL[b.family] || 'Khác'}</span>`,
      `<span class="chem-tag sky">${classification}</span>`,
      r.badge !== classification ? `<span class="chem-tag ${r.tone}">${r.badge}</span>` : '',
      activeConditionText() ? `<span class="chem-tag sky">${activeConditionText()}</span>` : ''
    ].filter(Boolean).join(''));
    const noble = (a.element && a.element.noble) || (b.element && b.element.noble);
    const hint = r.conditionHint || (isNoChangeReaction(r) && a.id !== b.id && !noble
      ? 'Chưa thấy phản ứng rõ trong điều kiện này. Có thể thử Đun nóng (t°); chỉ đổi xúc tác hoặc nồng độ khi có cơ sở phù hợp.'
      : '');
    setLocalizedText(els.conditionHint, hint);
    els.conditionHint.hidden = !hint;
  }

  function renderGHS(list){
    els.ghsList.innerHTML = list.map(key => {
      const g = ghsInfo[key];
      return `<div class="ghs-chip" title="${tx(g.label)}">
        <div class="ghs-diamond">${g.svg}</div>
        <span>${tx(g.label)}</span>
      </div>`;
    }).join('');
  }

  function setStartLabel(text){
    setLocalizedText(els.startBtnLabel, text);
  }

  function setStatus(mode){
    els.statusBadge.dataset.status = mode;
    setLocalizedText(els.statusText, mode === 'running' ? 'Đang phản ứng' : mode === 'done' ? 'Hoàn tất' : 'Chưa bắt đầu');
    els.statusBadge.dataset.level = state.level;
  }

  function setLevel(level){
    state.level = level;
    const titles = { idle: 'Chưa có phản ứng', safe: 'An toàn', warning: 'Cảnh báo', danger: 'Nguy hiểm cao' };
    const subs = {
      idle: 'Chọn hóa chất và nhấn Bắt đầu để theo dõi chỉ số.',
      safe: 'Các chỉ số đang trong ngưỡng kiểm soát.',
      warning: 'Chỉ số tăng cao — cần quan sát và bảo hộ.',
      danger: 'Nguy cơ bỏng hóa chất hoặc khí độc — dừng quan sát!'
    };
    const labels = { idle: 'CHƯA BẮT ĐẦU', safe: 'AN TOÀN', warning: 'CẢNH BÁO', danger: 'NGUY HIỂM CAO' };
    const run = (state.running || state.done) ? getRun() : null;

    els.monitor.dataset.level = level;
    els.alertBanner.dataset.level = level;
    setLocalizedText(els.alertTitle, titles[level]);
    setLocalizedText(els.alertSub, (level !== 'idle' && run && run.alerts && run.alerts[level]) ? run.alerts[level] : subs[level]);
    els.lights.dataset.level = level;
    els.stageLevel.dataset.level = level;
    setLocalizedText(els.stageLevel, labels[level]);
    els.statusBadge.dataset.level = level;

    const dangerOn = level === 'danger' && state.running;
    els.simStage.classList.toggle('is-danger', dangerOn);
    els.vignette.classList.toggle('active', dangerOn);
    if (state.running && (level === 'warning' || level === 'danger')) sound.alert(level);
  }

  function setTemp(value){
    const v = clamp(value, 0, 150);
    els.tempValue.textContent = String(Math.round(v));
    els.tempNeedle.style.transform = `rotate(${-90 + (v / 150) * 180}deg)`;
    els.tempValue.dataset.temp = v >= 100 ? 'critical' : v >= 70 ? 'hot' : 'normal';
    setLocalizedText(els.tempNote, v < 40 ? 'Bình thường' : v < 60 ? 'Ấm lên' : v < 90 ? 'Nóng – cần làm mát' : 'Cực nóng – nguy hiểm');
  }

  function setPH(value){
    const v = clamp(value, 0, 14);
    els.phValue.textContent = v.toFixed(1);
    els.phMarker.style.left = clamp((v / 14) * 100, 1, 99) + '%';
    setLocalizedText(els.phLabel, v < 3 ? 'Acid mạnh' : v < 6.5 ? 'Acid yếu' : v <= 7.5 ? 'Trung tính' : v < 11 ? 'Bazơ yếu' : 'Bazơ mạnh');
  }

  function configureLayers(run){
    const opening = state.opening;
    const fast = run.pourType === 'fast';
    const color = opening ? opening.baseColor : '#7dd3fc';
    els.pourLayer.style.opacity = '0';
    els.pourLayer.style.visibility = 'hidden';
    els.pourLayer.classList.remove('is-pouring');
    els.pourStream.style.opacity = '0';
    els.pourStreamGlint.style.opacity = '0';
    els.pourDrops.style.opacity = '0';
    setLocalizedText(els.pourLabel, opening && opening.base ? (opening.base.id === 'h2so4d' ? 'H₂SO₄ đặc' : opening.base.formula) : '');
    els.pourLabel.setAttribute('fill', '#7dd3fc');
    els.pourStream.setAttribute('stroke', color);
    els.pourStream.setAttribute('stroke-width', fast ? '7' : '4');
    els.pourStreamGlint.setAttribute('y2', '212');
    els.pourDrops.style.color = color;
    els.pourBottleLiquid.setAttribute('fill', color);
    els.pourImpactGroup.classList.remove('is-live', 'is-fast', 'is-solid');
    els.pourImpactGroup.classList.toggle('is-fast', fast);
    els.pourImpactGroup.classList.toggle('is-solid', !opening || !opening.hasLiquid);
    els.pourImpactGroup.style.opacity = '0';
    els.pourImpactGroup.style.color = color;
    els.pourImpact.setAttribute('rx', fast ? '24' : '17');
    els.pourImpact.setAttribute('ry', fast ? '6' : '4.2');
    $$('.pour-splash-particle', els.pourImpactLayer).forEach(particle => {
      const spread = fast ? 1.38 : 1;
      const dx = Number(particle.dataset.dx) * spread;
      const dy = Number(particle.dataset.dy) * (fast ? 1.18 : 1);
      particle.style.setProperty('--dx', dx.toFixed(0) + 'px');
      particle.style.setProperty('--mid-x', (dx * .44).toFixed(0) + 'px');
      particle.style.setProperty('--dy', dy.toFixed(0) + 'px');
    });
    if (els.simSvg) els.simSvg.classList.remove('is-impact');

    const isCatalystDrop = !!run.catalystDrop;
    const catalystColor = run.catalystColor || CATALYSTS.mno2.color;
    els.catalystLayer.style.visibility = isCatalystDrop ? 'visible' : 'hidden';
    els.catalystLayer.style.opacity = '0';
    els.catalystLayer.style.color = catalystColor;
    setLocalizedText(els.catalystLabel, run.catalystLabel ? 'xt: ' + run.catalystLabel : '');
    els.catalystLabel.setAttribute('fill', '#7dd3fc');
    els.catalystStream.setAttribute('stroke', catalystColor);
    els.catalystStream.style.opacity = '0';
    els.catalystDrops.style.opacity = '0';
    els.catalystRipple.style.opacity = '0';
    els.alcoholLamp.classList.toggle('is-visible', state.temperature === 'heated' && state.running);
    els.heatingStand.classList.toggle('is-visible', state.temperature === 'heated');
    els.stirringRod.style.opacity = '0';
    els.topStirringRod.style.opacity = '0';
    els.topBubbleLayer.style.opacity = '0';
    els.stirSwirlLayer.style.opacity = '0';
    els.stirSwirlLayer.setAttribute('transform', 'translate(0,360)');

    els.metalStrip.style.display = run.metal ? '' : 'none';
    els.metalStrip.style.transform = 'scaleY(1)';
    els.metalStrip.style.opacity = '0';
    els.sugarCubes.style.display = run.sugar ? '' : 'none';
    els.sugarCubes.style.opacity = '0';
    els.chunksLayer.style.display = run.chunks ? '' : 'none';
    els.chunksLayer.setAttribute('fill', run.solidColor || (run.chunks === 'dark' ? '#1f2937' : '#e2e8f0'));
    els.chunksLayer.style.opacity = '0';
    const solidColor = run.solidColor || (run.chunks === 'dark' ? '#1f2937' : '#f1f5f9');
    els.topSolidLayer.style.display = run.chunks || run.settles ? '' : 'none';
    els.topSolidLayer.setAttribute('fill', solidColor);
    els.topSolidLayer.style.opacity = '0';
    els.carbonRect.setAttribute('height', '0');
    els.carbonRect.setAttribute('y', '360');
    els.carbonFoam.setAttribute('transform', 'translate(0,360)');
    els.carbonFoam.style.display = run.carbon ? '' : 'none';
    els.carbonFoam.style.opacity = '0';

    [els.bubbleLayer, els.topBubbleLayer, els.steamLayer, els.splashLayer, els.boilSplashLayer, els.gasLayer, els.heatLayer].forEach(el => { el.style.opacity = '0'; });
    els.gasLayer.classList.toggle('so2', run.gasType === 'so2');
    els.gasLayer.classList.toggle('cl2', run.gasType === 'cl2');
    els.gasLayer.classList.toggle('smoke', run.gasType === 'smoke');
    els.gasLayer.style.color = run.gasType === 'so2' ? '#e7e5d8' : run.gasType === 'cl2' ? '#bef264' : run.gasType === 'smoke' ? '#f8fafc' : '#d9f99d';
    els.bubbleLayer.style.color = run.bubbleColor || '#e2e8f0';
    els.topBubbleLayer.style.color = run.bubbleColor || '#e2e8f0';
    els.splashLayer.style.color = run.splashColor || run.bubbleColor || '#7dd3fc';
    els.boilSplashLayer.style.color = run.splashColor || run.bubbleColor || '#7dd3fc';
    els.boilSplashLayer.setAttribute('transform', 'translate(0,222)');
    els.popLayer.classList.remove('is-live');
    els.popLayer.style.opacity = '0';
    els.popLayer.style.color = run.popColor || '#bae6fd';
    els.popLayer.setAttribute('transform', 'translate(0,0)');
    els.boilFoam.style.opacity = '0';
    els.boilFoam.setAttribute('transform', 'translate(0,360)');
  }

  function resetMeters(run){
    setTemp(sampleKeys(run.tempKeys, 0));
    setPH(sampleKeys(run.phKeys, 0));
    setLevel('idle');
    setStatus('idle');
  }

  function resetLog(run){
    els.logList.innerHTML = '';
    state.elapsedMs = 0;
    els.runTime.textContent = '00:00';
    addLog('Sẵn sàng: ' + run.hint, 'info');
    setLocalizedText(els.phenomenonText, `Sẵn sàng · ${CHEM[state.chemA].formula} + ${CHEM[state.chemB].formula} — nhấn “Bắt đầu phản ứng” để quan sát.`);
    els.phenomenonBox.dataset.level = 'idle';
    els.logList.scrollTop = 0;
  }

  function applyScenario(){
    stopAnimation();
    clearScheduled();
    state.done = false;
    state.progress = 0;
    state.elapsedMs = 0;
    state.activeDuration = 0;
    state.level = 'idle';
    state.logged = new Set();
    state.popFired = new Set();
    state.cueFired = new Set();
    state.shownEmergency = false;

    const a = CHEM[state.chemA];
    const b = CHEM[state.chemB];
    const r = getReaction();
    const run = r.run;
    const noChange = isNoChangeReaction(r);
    state.opening = createOpening(a, b, run);
    state.activeDuration = state.opening.totalMs;
    state.openingLogged = new Set();

    els.chemAInput.disabled = false;
    els.chemBInput.disabled = false;
    setComboDisplay('chemA');
    setComboDisplay('chemB');
    els.simStage.classList.remove('is-fresh');
    void els.simStage.offsetWidth;
    els.simStage.classList.add('is-fresh');
    els.swapBtn.disabled = false;
    els.startBtn.disabled = false;
    setStartLabel(noChange ? 'Quan sát hỗn hợp' : 'Bắt đầu phản ứng');
    setLocalizedText(els.simHint, run.hint);
    setLocalizedText(els.stageScenario, `${r.reference ? 'Tham khảo · ' : 'Hóa chất · '}${a.formula} + ${b.formula}${activeConditionText() ? ' · ' + activeConditionText() : ''}`);
    setLocalizedHtml(els.equation, r.equation);
    setLocalizedText(els.eqCond, run.cond);
    setLocalizedText(els.equationNote, run.equationNote);
    setLocalizedText(els.mechanism, run.mechanism);
    setLocalizedHtml(els.safetyTips, run.tips.map(t => `<li>${t}</li>`).join(''));
    renderGHS(r.ghs);
    configureLayers(run);
    resetMeters(run);
    resetLog(run);
    setStatus('idle');
    renderPairSummary();
    renderConditions();

    const top = run.liquidTop;
    const color = sampleColor(run.colorKeys, 0);
    setLiquid(top, color, 0);
    els.pourStream.setAttribute('y2', String(Math.max(88, viewSurfaceY(top) - 3)));
    els.pourStreamGlint.setAttribute('y2', String(Math.max(88, viewSurfaceY(top) - 3)));
    els.pourStream.style.opacity = '0';
    els.pourStreamGlint.style.opacity = '0';
    els.pourDrops.style.opacity = '0';
    els.catalystStream.setAttribute('y2', String(viewSurfaceY(top) - 3));
    els.catalystLayer.style.setProperty('--fall', `${Math.max(24, viewSurfaceY(top) - 85)}px`);
    els.catalystRipple.setAttribute('transform', `translate(0,${viewSurfaceY(top) - 214})`);
    els.catalystLayer.style.opacity = '0';
  }

  function setLiquid(top, color, fill){
    const amount = fill == null ? 1 : clamp(fill, 0, 1);
    const height = Math.max(0, 360 - top);
    const radius = 112 * Math.sqrt(amount);
    els.simStage.style.setProperty('--top-liquid-radius', `${radius.toFixed(1)}px`);
    els.topLiquidGroup.style.opacity = String(amount);
    els.topLiquidSurface.setAttribute('fill', color);
    els.topLiquidSurface.setAttribute('stroke', mixColor(color, '#ffffff', .42));
    els.topLiquidDepth.setAttribute('stroke', mixColor(color, '#020617', .48));
    els.topLiquidMeniscus.setAttribute('stroke', mixColor(color, '#ffffff', .58));
    els.liquidRect.setAttribute('y', String(top));
    els.liquidRect.setAttribute('height', String(height));
    els.liquidRect.style.opacity = String(amount);
    els.liquidEdgeLeft.setAttribute('y', String(top));
    els.liquidEdgeLeft.setAttribute('height', String(height));
    els.liquidEdgeRight.setAttribute('y', String(top));
    els.liquidEdgeRight.setAttribute('height', String(height));
    els.liquidSurfaceDepth.setAttribute('cy', String(top + 2.5));
    els.liquidSurfaceDepth.setAttribute('stroke', mixColor(color, '#020617', .48));
    els.liquidSurface.setAttribute('cy', String(top));
    els.liquidSurface.setAttribute('fill', color);
    els.liquidSurface.setAttribute('stroke', mixColor(color, '#ffffff', .42));
    els.liquidSurface.setAttribute('stroke-width', '.9');
    els.liquidSurface.style.color = color;
    els.liquidSurface.style.opacity = String(amount * .55);
    els.liquidGloss.style.opacity = String(amount);
    const shaderStrength =
      state.graphicsQuality === 'ultra' ? .34 :
      state.graphicsQuality === 'high' ? .22 :
      state.graphicsQuality === 'medium' ? .1 : .035;
    els.liquidShaderLayer.style.opacity = String(amount * shaderStrength);
    els.liquidShaderRect.setAttribute('y', String(top + 4));
    els.liquidShaderRect.setAttribute('height', String(Math.max(0, height - 8)));
    els.liquidCausticLayer.setAttribute('transform', `translate(0,${top.toFixed(1)})`);
    els.liquidSheenRect.setAttribute('y', String(top + 6));
    els.liquidSheenRect.setAttribute('height', String(Math.max(0, height - 12)));
    els.liquidMeniscus.setAttribute('cy', String(top + 1));
    els.surfaceGlint.setAttribute('cy', String(top - .5));
    els.liquidReflection.setAttribute('d', `M211 ${top + 9} C224 ${top + 20} 220 ${Math.min(344, top + 48)} 224 ${Math.min(348, top + 78)}`);
    els.liquidTopStop.setAttribute('stop-color', color);
    els.liquidBottomStop.setAttribute('stop-color', mixColor(color, '#020617', 0.52));
  }

  function setChemical(slot, id){
    if (state.running) return;
    if (!CHEM[id] || state[slot] === id) return;
    state[slot] = id;
    updateReaction();
  }

  function swapChemicals(){
    if (state.running) return;
    const tmp = state.chemA;
    state.chemA = state.chemB;
    state.chemB = tmp;
    updateReaction();
  }

  function updateReaction(){
    closeEmergency();
    stopAnimation();
    clearScheduled();
    if (!catalystIsAvailable(state.catalyst)) state.catalyst = 'none';
    state.reaction = resolvePair(CHEM[state.chemA], CHEM[state.chemB]);
    applyScenario();
  }

  function cancelAnimationTick(){
    state.tickToken++;
    if (state.raf) cancelAnimationFrame(state.raf);
    if (state.tickTimer) clearTimeout(state.tickTimer);
    state.raf = 0;
    state.tickTimer = 0;
  }

  function stopAnimation(){
    cancelAnimationTick();
    state.running = false;
  }

  function scheduleAnimationTick(){
    const token = ++state.tickToken;
    const invoke = () => {
      if (!state.running || token !== state.tickToken) return;
      if (state.raf) cancelAnimationFrame(state.raf);
      if (state.tickTimer) clearTimeout(state.tickTimer);
      state.raf = 0;
      state.tickTimer = 0;
      tick(performance.now());
    };
    state.raf = requestAnimationFrame(invoke);
    state.tickTimer = setTimeout(invoke, 80);
  }

  function clearScheduled(){
    state.scheduled.forEach(id => clearTimeout(id));
    state.scheduled = [];
  }

  function schedule(fn, delay){
    const id = setTimeout(fn, delay);
    state.scheduled.push(id);
    return id;
  }

  function docTop(el){
    let y = 0;
    let node = el;
    while (node){
      y += node.offsetTop || 0;
      node = node.offsetParent;
    }
    return y;
  }

  let revealScrollRaf = 0;

  function revealSimStage(){
    if (!els.simStage) return;
    const headerEl = document.querySelector('.topbar');
    const headerH = headerEl ? headerEl.getBoundingClientRect().height : 0;
    const gap = 18;
    const stageTop = docTop(els.simStage);
    const stageH = els.simStage.offsetHeight;
    const scroller = document.scrollingElement || document.documentElement;
    const viewTop = stageTop - scroller.scrollTop;
    const viewH = window.innerHeight || document.documentElement.clientHeight;
    if (viewTop >= headerH + gap && viewTop + stageH <= viewH - 8) return;
    const target = Math.max(0, stageTop - headerH - gap);
    const reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (revealScrollRaf) cancelAnimationFrame(revealScrollRaf);
    if (reduce){
      scroller.scrollTop = target;
      return;
    }
    const from = scroller.scrollTop;
    const started = performance.now();
    const step = now => {
      const t = clamp((now - started) / 520, 0, 1);
      scroller.scrollTop = from + (target - from) * (1 - Math.pow(1 - t, 3));
      revealScrollRaf = t < 1 ? requestAnimationFrame(step) : 0;
    };
    revealScrollRaf = requestAnimationFrame(step);
  }

  function startRun(){
    if (state.running) return;
    closeEmergency();
    applyScenario();
    const run = getRun();

    state.running = true;
    state.done = false;
    els.alcoholLamp.classList.toggle('is-visible', state.temperature === 'heated');
    state.startTs = performance.now();
    state.elapsedMs = 0;
    state.progress = 0;
    state.logged = new Set();
    state.popFired = new Set();
    state.cueFired = new Set();

    els.chemAInput.disabled = true;
    els.chemBInput.disabled = true;
    closeAllCombos();
    els.swapBtn.disabled = true;
    els.startBtn.disabled = true;
    setConditionsDisabled(true);
    revealSimStage();
    const noChange = isNoChangeReaction(getReaction());
    sound.init();
    sound.start(noChange);
    if (!noChange){
      sound.glass();
      if (run.pour){
        const pourDuration = Math.min(2.6, run.duration * (run.pourType === 'fast' ? 0.16 : 0.25) / 1000);
        schedule(() => sound.pour(pourDuration), 260);
      }
      if (run.catalystDrop) schedule(() => sound.drop(), 520);
    }
    setStartLabel(noChange ? 'Đang quan sát…' : 'Đang phản ứng…');
    setStatus('running');
    setLevel(levelAt(run.levelKeys, 0));
    setLocalizedText(els.simHint, 'Đang mô phỏng — theo dõi đồng hồ đo và đèn cảnh báo.');
    setLocalizedText(els.phenomenonText, noChange
      ? 'Quan sát hỗn hợp — dự kiến không có hiện tượng hóa học rõ rệt.'
      : 'Phản ứng bắt đầu — quan sát bọt khí, hơi và sự thay đổi màu.');
    els.phenomenonBox.dataset.level = 'safe';
    addLog('Bắt đầu: ' + run.name, 'info');

    updateFrame(0, run);
    scheduleAnimationTick();
  }

  function tick(now){
    if (!state.running) return;
    const run = getRun();
    const elapsed = now - state.startTs;
    const p = clamp(elapsed / (state.activeDuration || run.duration), 0, 1);
    state.elapsedMs = elapsed;
    state.progress = p;
    updateFrame(p, run);
    if (p >= 1){
      finishRun(run);
      return;
    }
    scheduleAnimationTick();
  }

  function updateOpeningLog(p){
    const opening = state.opening;
    if (!opening || !opening.active) return;
    const baseLabel = opening.base ? (opening.base.id === 'h2so4d' ? 'H₂SO₄ đặc' : opening.base.formula) : '';
    const addLabel = opening.add ? (opening.add.id === 'h2so4d' ? 'H₂SO₄ đặc' : opening.add.formula) : '';
    const events = [
      [.018, 'Cốc thủy tinh đang trống — chuẩn bị đưa hóa chất vào.'],
      [.075, opening.hasLiquid ? `Rót ${baseLabel} vào cốc, bọt khí va chạm với đáy cốc.` : `Cho ${addLabel} vào cốc thủy tinh.`],
      [.49, `Thêm ${addLabel}${opening.second ? ' và ' + opening.second.formula : ''} — quan sát giọt chất bắn tung tóe.`],
      [opening.end - .012, 'Hoàn tất đưa hóa chất vào cốc — bắt đầu quan sát phản ứng.']
    ];
    events.forEach((event, index) => {
      if (p < event[0] || state.openingLogged.has(index)) return;
      state.openingLogged.add(index);
      addLog(event[1], 'info');
      setLocalizedText(els.phenomenonText, event[1]);
      els.phenomenonBox.dataset.level = 'safe';
    });
  }

  function updateFrame(p, run){
    const rp = reactionProgress(p);
    const temp = sampleKeys(run.tempKeys, rp);
    const ph = sampleKeys(run.phKeys, rp);
    setTemp(temp);
    setPH(ph);
    els.runTime.textContent = formatTime(state.elapsedMs);

    const level = levelAt(run.levelKeys, rp);
    if (level !== state.level) setLevel(level);

    updateOpeningLog(p);
    updateVisuals(p, run, temp);
    sound.bubble(run.bubbles && rp > .02 ? Math.min(1, run.bubbles * (0.45 + rp * 0.75)) : 0);
    if (run.radiation > 0 && rp > 0.04) sound.radiation();
    if (run.gas > 0.15 && rp > 0.2 && !state.cueFired.has('whoosh')){
      state.cueFired.add('whoosh');
      sound.whoosh();
    }

    run.observations.forEach((obs, i) => {
      if (rp >= obs.at && !state.logged.has(i)){
        state.logged.add(i);
        addLog(obs.text, obs.tone || 'info');
        setLocalizedText(els.phenomenonText, obs.text);
        els.phenomenonBox.dataset.level = obs.tone === 'danger' ? 'danger' : obs.tone === 'warn' ? 'warning' : (level === 'danger' ? 'danger' : level === 'warning' ? 'warning' : 'safe');
      }
    });
  }

  function updatePourVisuals(p, top, run){
    const opening = state.opening;
    if (!opening || !opening.active || p <= 0 || p >= opening.end){
      els.pourLayer.style.opacity = '0';
      els.pourLayer.style.visibility = 'hidden';
      els.pourLayer.classList.remove('is-pouring');
      els.pourStream.style.opacity = '0';
      els.pourStreamGlint.style.opacity = '0';
      els.pourDrops.style.opacity = '0';
      els.pourImpactGroup.classList.remove('is-live');
      els.pourImpactGroup.style.opacity = '0';
      if (els.simSvg) els.simSvg.classList.remove('is-impact');
      return;
    }

    const introP = clamp(p / opening.end, 0, 1);
    const visible = introP > .012 && introP < .975;
    const secondPhase = introP >= .49;
    const reagent = secondPhase ? (opening.add || opening.second) : opening.base;
    const incomingColor = reagent ? reagent.color : opening.finalColor;
    const label = reagent ? (reagent.id === 'h2so4d' ? 'H₂SO₄ đặc' : reagent.formula) : '';
    const streamOn = visible && (opening.bothLiquid || (!secondPhase && opening.hasLiquid));
    const impactColor = opening.hasLiquid ? mixColor(opening.finalColor, incomingColor, .42) : incomingColor;
    const impactTop = opening.hasLiquid ? viewSurfaceY(top) : state.view === 'top' ? 300 : 358;
    const fade = smoothRange(introP, .012, .06) * (1 - smoothRange(introP, .91, .975));

    els.pourLayer.style.visibility = visible ? 'visible' : 'hidden';
    els.pourLayer.style.opacity = visible ? '1' : '0';
    els.pourLayer.classList.toggle('is-pouring', visible);
    setLocalizedText(els.pourLabel, label);
    els.pourLabel.setAttribute('fill', '#7dd3fc');
    els.pourBottleLiquid.setAttribute('fill', incomingColor);
    els.pourStream.setAttribute('stroke', incomingColor);
    els.pourStream.setAttribute('y2', String(Math.max(84, viewSurfaceY(top) - 3)));
    els.pourStreamGlint.setAttribute('y2', String(Math.max(84, viewSurfaceY(top) - 3)));
    els.pourStream.style.opacity = streamOn ? (opening.fast ? '.98' : '.82') : '0';
    els.pourStreamGlint.style.opacity = streamOn ? '.7' : '0';
    els.pourDrops.style.opacity = visible ? (opening.hasLiquid ? '1' : '.82') : '0';
    els.pourDrops.style.color = incomingColor;

    els.pourImpactGroup.setAttribute('transform', `translate(0,${impactTop.toFixed(1)})`);
    els.pourImpactGroup.style.color = impactColor;
    els.pourImpactGroup.style.opacity = visible ? String((opening.hasLiquid ? .95 : .58) * fade) : '0';
    els.pourImpactGroup.classList.toggle('is-live', visible);
    els.pourImpactGroup.classList.toggle('is-solid', !opening.hasLiquid);
    els.pourImpactGroup.classList.toggle('is-fast', opening.fast);
    if (els.simSvg) els.simSvg.classList.toggle('is-impact', opening.fast && introP > .49 && introP < .64);
  }

  function updateVisuals(p, run, temp){
    const opening = state.opening;
    const introActive = !!opening && opening.active && p < opening.end;
    const rp = reactionProgress(p);
    const colorProgress = Math.pow(rp, 1.65);
    let top = run.liquidTop;
    let color = sampleColor(run.colorKeys, colorProgress);
    let fill = opening && opening.hasLiquid ? 1 : 0;

    if (introActive){
      const introP = clamp(p / opening.end, 0, 1);
      if (opening.hasLiquid){
        fill = smoothRange(introP, .015, opening.bothLiquid ? .43 : .9);
        top = 360 - (360 - (run.liquidTop + 7)) * fill;
        const tint = smoothRange(introP, .43, .98);
        const addColor = opening.add ? opening.add.color : opening.finalColor;
        color = mixColor(mixColor(opening.baseColor, opening.finalColor, tint), addColor, .08 * tint);
      } else {
        fill = 0;
        top = 360;
        color = opening.finalColor;
      }
    }

    setLiquid(top, color, fill);
    updatePourVisuals(p, top, run);

    const stirFade = smoothRange(rp, .01, .06) * (1 - smoothRange(rp, .93, .99));
    const stirOpacity = !introActive && run.pourType !== 'fast' ? stirFade * .82 : 0;
    els.stirringRod.style.opacity = String(stirOpacity);
    els.topStirringRod.style.opacity = String(stirOpacity);
    els.stirSwirlLayer.style.opacity = String(stirOpacity * fill * .72);
    els.stirSwirlLayer.setAttribute('transform', `translate(0,${viewSurfaceY(top).toFixed(1)})`);

    const showCatalyst = !!run.catalystDrop && rp > 0.01 && rp < 0.34;
    els.catalystLayer.style.visibility = showCatalyst ? 'visible' : 'hidden';
    els.catalystLayer.style.opacity = showCatalyst ? '1' : '0';
    els.catalystStream.style.opacity = showCatalyst ? '0.65' : '0';
    els.catalystDrops.style.opacity = showCatalyst ? '1' : '0';
    els.catalystRipple.style.opacity = showCatalyst ? '1' : '0';
    els.catalystStream.setAttribute('y2', String(viewSurfaceY(top) - 3));
    els.catalystLayer.style.setProperty('--fall', `${Math.max(24, viewSurfaceY(top) - 85)}px`);
    els.catalystRipple.setAttribute('transform', `translate(0,${viewSurfaceY(top) - 214})`);

    const bubbleStrength = run.bubbles && !introActive ? Math.min(1, run.bubbles * (0.45 + rp * 0.75)) : 0;
    els.bubbleLayer.style.opacity = String(state.view === 'top' ? 0 : bubbleStrength);
    els.topBubbleLayer.style.opacity = String(state.view === 'top' ? bubbleStrength : 0);

    const steamOn = run.steam > 0 && rp > 0.18 && rp < 0.995;
    els.steamLayer.style.opacity = steamOn ? String(run.steam) : '0';

    const splashOn = !!run.splash && rp > 0.16 && rp < 0.72;
    els.splashLayer.style.opacity = splashOn ? '1' : '0';
    els.splashLayer.style.color = run.splashColor || color;
    const boilOn = !!run.splash && rp > 0.14 && rp < 0.8;
    els.boilFoam.style.opacity = boilOn ? '1' : '0';
    els.boilFoam.setAttribute('transform', `translate(0,${viewSurfaceY(top).toFixed(1)})`);

    const microBoil = run.boilSplash ? 1 : run.splash ? 0.8 : run.bubbles >= 0.28 && run.liquidTop < 360 ? 0.58 : 0;
    const microBoilOn = microBoil > 0 && rp > 0.12 && rp < 0.93;
    const microBoilFade = clamp((rp - 0.12) / 0.12, 0, 1) * clamp((0.93 - rp) / 0.1, 0, 1);
    els.boilSplashLayer.style.opacity = microBoilOn ? String(microBoil * microBoilFade) : '0';
    els.boilSplashLayer.style.color = run.splashColor || color;
    els.boilSplashLayer.setAttribute('transform', `translate(0,${viewSurfaceY(top).toFixed(1)})`);
    if (microBoilOn){
      sound.boil(microBoil * microBoilFade);
      if (temp >= 75) sound.sizzle();
    }

    const gasOn = run.gas > 0 && rp > 0.2;
    els.gasLayer.style.opacity = gasOn ? String(Math.min(0.95, (rp - 0.2) * 4) * run.gas) : '0';

    const radiationOn = run.radiation > 0 && rp > 0.025;
    els.radiationLayer.style.opacity = radiationOn ? String(run.radiation * Math.min(1, rp * 8)) : '0';
    els.radiationLayer.classList.toggle('is-live', radiationOn);

    const heatOn = temp >= 55 && rp < 0.995;
    els.heatLayer.style.opacity = heatOn ? String(Math.min(0.75, (temp - 48) / 90)) : '0';

    if (run.carbon){
      const growth = clamp((rp - 0.1) / 0.68, 0, 1);
      const h = growth * 200;
      els.carbonRect.setAttribute('y', String(360 - h));
      els.carbonRect.setAttribute('height', String(h));
      els.carbonFoam.setAttribute('transform', `translate(0,${(360 - h).toFixed(1)})`);
      els.carbonFoam.style.opacity = h > 5 ? '1' : '0';
    }

    if (run.metal){
      const shrink = run.metalShrink != null ? run.metalShrink : 0.93;
      els.metalStrip.style.opacity = introActive ? '0' : '1';
      els.metalStrip.style.transform = `scaleY(${clamp(1 - rp * shrink, 0.06, 1).toFixed(3)})`;
    }

    if (run.sugar){
      els.sugarCubes.style.opacity = introActive ? '0' : String(Math.max(0, 1 - rp * 2.3));
    }

    if (run.chunks){
      const fade = run.chunkFade > 0 ? clamp(1 - (rp - 0.05) / run.chunkFade, 0, 1) : 1;
      els.chunksLayer.style.opacity = String(introActive ? 0 : fade);
    }
    updateSolidParticles(rp, run, introActive);

    if (run.pop > 0 && rp > 0.12 && rp < 0.97){
      POP_TIMES.forEach(t => {
        if (rp >= t && !state.popFired.has(t)){
          state.popFired.add(t);
          firePop(top, run.pop);
        }
      });
    }

    if (run.blast && rp >= run.blast.at && !state.cueFired.has('blast')){
      state.cueFired.add('blast');
      fireBlast(run.blast);
      sound.explosion(run.blast.strength);
    }
  }

  function finishRun(run){
    state.running = false;
    state.done = true;
    state.progress = 1;
    els.alcoholLamp.classList.remove('is-visible');
    if (state.opening) state.opening.active = false;
    cancelAnimationTick();

    setTemp(sampleKeys(run.tempKeys, 1));
    setPH(sampleKeys(run.phKeys, 1));
    els.bubbleLayer.style.opacity = '0';
    els.topBubbleLayer.style.opacity = '0';
    els.boilFoam.style.opacity = '0';
    els.steamLayer.style.opacity = '0';
    els.splashLayer.style.opacity = '0';
    els.boilSplashLayer.style.opacity = '0';
    els.radiationLayer.style.opacity = '0';
    els.radiationLayer.classList.remove('is-live');
    els.blastLayer.classList.remove('is-live');
    els.blastLayer.style.opacity = '0';
    els.pourLayer.style.opacity = '0';
    els.pourLayer.style.visibility = 'hidden';
    els.pourLayer.classList.remove('is-pouring');
    els.pourStream.style.opacity = '0';
    els.pourStreamGlint.style.opacity = '0';
    els.pourDrops.style.opacity = '0';
    els.pourImpactGroup.classList.remove('is-live');
    els.pourImpactGroup.style.opacity = '0';
    if (els.simSvg) els.simSvg.classList.remove('is-impact');
    els.catalystLayer.style.visibility = 'hidden';
    els.catalystLayer.style.opacity = '0';
    els.catalystStream.style.opacity = '0';
    els.catalystDrops.style.opacity = '0';
    els.catalystRipple.style.opacity = '0';
    els.stirringRod.style.opacity = '0';
    els.topStirringRod.style.opacity = '0';
    els.topBubbleLayer.style.opacity = '0';
    els.stirSwirlLayer.style.opacity = '0';
    els.heatLayer.style.opacity = '0';
    els.popLayer.classList.remove('is-live');
    els.popLayer.style.opacity = '0';

    const finalLevel = levelAt(run.levelKeys, 1);
    setLevel(finalLevel);
    setStatus('done');
    els.chemAInput.disabled = false;
    els.chemBInput.disabled = false;
    els.swapBtn.disabled = false;
    els.startBtn.disabled = false;
    renderConditions();
    const noChange = isNoChangeReaction(getReaction());
    setStartLabel(noChange ? 'Quan sát lại' : 'Chạy lại phản ứng');
    sound.finish(noChange);
    setLocalizedText(els.simHint, 'Đã kết thúc mô phỏng — xem cơ chế khoa học và tình huống sơ cứu.');
    addLog('Phản ứng kết thúc. Quan sát hiện tượng và ghi chép kết quả.', 'success');

    if (run.emergency && !state.shownEmergency){
      state.shownEmergency = true;
      addLog('Tình huống khẩn cấp: xem hướng dẫn xử lý an toàn.', 'danger');
      schedule(() => openEmergency(run.emergency), 700);
    } else {
      addLog(run.successNote, 'success');
    }
  }

  function addLog(text, tone){
    if (!text) return;
    const item = document.createElement('div');
    item.className = 'log-item ' + (tone || 'info');
    item.innerHTML = `<span class="log-time">${formatTime(state.elapsedMs)}</span><p></p>`;
    setLocalizedText(item.querySelector('p'), text);
    els.logList.prepend(item);
    while (els.logList.children.length > 7){
      els.logList.lastElementChild.remove();
    }
    els.logList.scrollTop = 0;
  }

  function openEmergency(data){
    if (!data) return;
    els.emergencyModal.hidden = false;
    document.body.classList.add('modal-open');
    setLocalizedText(els.emTag, `Hóa chất · ${CHEM[state.chemA].formula} + ${CHEM[state.chemB].formula} · Tình huống khẩn cấp`);
    setLocalizedText(els.emTitle, data.title);
    setLocalizedText(els.emDesc, data.desc);
    const correct = data.options.find(opt => opt.correct) || data.options[0];
    els.emOptions.innerHTML = `
      <div class="em-correct">
        <span class="em-correct-icon">${icons.checkCircle}</span>
        <div><strong>${tx('Bước xử lý an toàn')}</strong><p class="opt-text"></p></div>
      </div>`;
    setLocalizedText(els.emOptions.querySelector('.em-correct strong'), 'Bước xử lý an toàn');
    setLocalizedText(els.emOptions.querySelector('.opt-text'), correct.text);
    setLocalizedText(els.emFeedback.querySelector('.fb-explain span'), data.explanation);
    setLocalizedText(els.emContinue, 'Đã hiểu');
    state.emergency = data;
    sound.alert('warning');
    setTimeout(() => els.emContinue.focus(), 80);
  }

  function closeEmergency(){
    if (!els.emergencyModal || els.emergencyModal.hidden) return;
    state.emergency = null;
    els.emergencyModal.hidden = true;
    document.body.classList.remove('modal-open');
  }

