'use strict';

  const els = {};
  const combos = {};

  function cacheEls(){
    els.homeScreen = $('#homeScreen');
    els.subjectScreens = {
      astronomy: $('#astronomyScreen'),
      nuclear: $('#nuclearScreen'),
      earth: $('#earthScreen'),
      physics: $('#physicsScreen'),
      biology: $('#biologyScreen')
    };
    els.simulationRoomScreen = $('#simulationRoomScreen');
    els.lessonSelectScreen = $('#lessonSelectScreen');
    els.lessonSelectSubject = $('#lessonSelectSubject');
    els.lessonSelectTitle = $('#lessonSelectTitle');
    els.lessonSelectSummary = $('#lessonSelectSummary');
    els.lessonSelectGrid = $('#lessonSelectGrid');
    els.labApp = $('#labApp');
    els.homeBtn = $('#homeBtn');
    els.brandHome = $('#brandHome');
    els.heroStartBtn = $('#heroStartBtn');
    els.subjectDirectory = $('#subjectDirectory');
    els.languageSelect = $('#languageSelect');
    els.settingsBtn = $('#settingsBtn');
    els.settingsPopover = $('#settingsPopover');
    els.settingsClose = $('#settingsClose');
    els.studioToggle = $('#studioToggle');
    els.soundBtn = $('#soundBtn');
    els.soundMasterLabel = $('#soundMasterLabel');
    els.soundUi = $('#soundUi');
    els.soundNotify = $('#soundNotify');
    els.soundEffects = $('#soundEffects');
    els.chemAInput = $('#chemAInput');
    els.chemBInput = $('#chemBInput');
    els.chemAList = $('#chemAList');
    els.chemBList = $('#chemBList');
    els.chemACat = $('#chemACat');
    els.chemBCat = $('#chemBCat');
    els.swapBtn = $('#swapBtn');
    els.suggestList = $('#suggestList');
    els.pairFormula = $('#pairFormula');
    els.pairTitle = $('#pairTitle');
    els.pairText = $('#pairText');
    els.pairRisk = $('#pairRisk');
    els.pairTags = $('#pairTags');
    els.pairBox = $('#pairBox');
    els.conditionPanel = $('#conditionPanel');
    els.conditionHint = $('#conditionHint');
    els.concentrationGroup = $('#concentrationGroup');
    els.startBtn = $('#startBtn');
    els.startBtnLabel = $('#startBtnLabel');
    els.resetBtn = $('#resetBtn');
    els.simHint = $('#simHint');
    els.phenomenonBox = $('#phenomenonBox');
    els.phenomenonText = $('#phenomenonText');
    els.stageScenario = $('#stageScenario');
    els.stageLevel = $('#stageLevel');
    els.simStage = $('#simStage');
    els.viewPicker = $('#viewPicker');
    els.cameraRig = $('#cameraRig');
    els.statusBadge = $('#statusBadge');
    els.statusText = $('#statusText');
    els.equation = $('#equation');
    els.eqCond = $('#eqCond');
    els.equationNote = $('#equationNote');
    els.tempValue = $('#tempValue');
    els.tempNeedle = $('#tempNeedle');
    els.tempNote = $('#tempNote');
    els.phValue = $('#phValue');
    els.phLabel = $('#phLabel');
    els.phMarker = $('#phMarker');
    els.alertBanner = $('#alertBanner');
    els.alertTitle = $('#alertTitle');
    els.alertSub = $('#alertSub');
    els.lights = $('#lights');
    els.monitor = $('#monitor');
    els.ghsList = $('#ghsList');
    els.mechanism = $('#mechanism');
    els.safetyTips = $('#safetyTips');
    els.logList = $('#logList');
    els.runTime = $('#runTime');
    els.emergencyModal = $('#emergencyModal');
    els.emTag = $('#emTag');
    els.emTitle = $('#emTitle');
    els.emDesc = $('#emDesc');
    els.emOptions = $('#emOptions');
    els.emFeedback = $('#emFeedback');
    els.emContinue = $('#emContinue');
    els.emDismiss = $('#emDismiss');
    els.vignette = $('#vignette');
    els.simSvg = $('#simSvg');
    els.liquidRect = $('#liquidRect');
    els.liquidEdgeLeft = $('#liquidEdgeLeft');
    els.liquidEdgeRight = $('#liquidEdgeRight');
    els.liquidSurface = $('#liquidSurface');
    els.liquidSurfaceDepth = $('#liquidSurfaceDepth');
    els.liquidGloss = $('#liquidGloss');
    els.stirSwirlLayer = $('#stirSwirlLayer');
    els.stirringRod = $('#stirringRod');
    els.topStirringRod = $('#topStirringRod');
    els.topLiquidGroup = $('#topLiquidGroup');
    els.topLiquidSurface = $('#topLiquidSurface');
    els.topLiquidDepth = $('#topLiquidDepth');
    els.topLiquidMeniscus = $('#topLiquidMeniscus');
    els.topBubbleLayer = $('#topBubbleLayer');
    els.topSolidLayer = $('#topSolidLayer');
    els.liquidShaderLayer = $('#liquidShaderLayer');
    els.liquidShaderRect = $('#liquidShaderRect');
    els.liquidCausticLayer = $('#liquidCausticLayer');
    els.liquidSheenRect = $('#liquidSheenRect');
    els.liquidMeniscus = $('#liquidMeniscus');
    els.surfaceGlint = $('#surfaceGlint');
    els.liquidReflection = $('#liquidReflection');
    els.boilFoam = $('#boilFoam');
    els.liquidTopStop = $('#liquidTopStop');
    els.liquidBottomStop = $('#liquidBottomStop');
    els.bubbleLayer = $('#bubbleLayer');
    els.popLayer = $('#popLayer');
    els.steamLayer = $('#steamLayer');
    els.splashLayer = $('#splashLayer');
    els.boilSplashLayer = $('#boilSplashLayer');
    els.radiationLayer = $('#radiationLayer');
    els.blastLayer = $('#blastLayer');
    els.gasLayer = $('#gasLayer');
    els.heatLayer = $('#heatLayer');
    els.carbonRect = $('#carbonRect');
    els.carbonFoam = $('#carbonFoam');
    els.metalStrip = $('#metalStrip');
    els.sugarCubes = $('#sugarCubes');
    els.chunksLayer = $('#chunksLayer');
    els.pourLayer = $('#pourLayer');
    els.pourStream = $('#pourStream');
    els.pourStreamGlint = $('#pourStreamGlint');
    els.pourDrops = $('#pourDrops');
    els.pourLabel = $('#pourLabel');
    els.pourBottleLiquid = $('#pourBottleLiquid');
    els.pourImpactGroup = $('#pourImpactGroup');
    els.pourImpact = $('#pourImpact');
    els.pourImpactLayer = $('#pourImpactLayer');
    els.catalystLayer = $('#catalystLayer');
    els.catalystStream = $('#catalystStream');
    els.catalystDrops = $('#catalystDrops');
    els.catalystRipple = $('#catalystRipple');
    els.catalystLabel = $('#catalystLabel');
    els.alcoholLamp = $('#alcoholLamp');
    els.heatingStand = $('#heatingStand');
    els.studioLight = $('#studioLight');
  }

  const localizedTextSources = new Map();
  const localizedHtmlSources = new Map();
  const staticTextNodes = [];
  const staticAttributes = [];
  const dynamicLanguageRoots = '#chemAList, #chemBList, #suggestList, #ghsList, #logList, #safetyTips, #emOptions, #emFeedback';

  function setLocalizedText(element, source){
    if (!element) return;
    const value = String(source ?? '');
    localizedTextSources.set(element, value);
    element.textContent = tx(value);
  }

  function setLocalizedHtml(element, source){
    if (!element) return;
    const value = String(source ?? '');
    localizedHtmlSources.set(element, value);
    element.innerHTML = localizeHtml(value);
  }

  const OBSERVE_ROOM_LABELS = {
    chemistry: 'Tới phòng Hóa học',
    astronomy: 'Tới Đài thiên văn',
    nuclear: 'Tới Buồng Hạt nhân',
    earth: 'Tới Phòng mô phỏng'
  };

  function syncHoloSwitchUI(){
    const mode = window.OmniLabBackdrop?.getHologramMode?.() || 'earth';
    document.querySelectorAll('[data-holo-switch]').forEach(btn => {
      btn.setAttribute('aria-pressed', String(btn.dataset.holoSwitch === mode));
    });
    document.querySelectorAll('[data-sim-domain]').forEach(card => {
      const active = card.dataset.simDomain === mode;
      card.classList.toggle('is-active-holo', active);
      card.setAttribute('aria-current', active ? 'true' : 'false');
    });
  }

  function syncObserveWaypoints(){
    const currentRoom = window.OmniLabBackdrop?.getCurrentRoom?.() || 'home';
    const wrap = document.getElementById('observeWaypoints');
    if (wrap) wrap.dataset.room = currentRoom;
    const inRoom = currentRoom !== 'home';
    document.querySelectorAll('[data-observe-room]').forEach(btn => {
      const targetRoom = btn.dataset.observeRoom;
      const isHere = inRoom && currentRoom === targetRoom;
      btn.hidden = inRoom && !isHere;
      btn.classList.toggle('is-return', isHere);
      const rawText = isHere ? 'Trở về sảnh chính' : (OBSERVE_ROOM_LABELS[targetRoom] || '');
      const text = tx(rawText);
      const label = btn.querySelector('.observe-wp-label');
      if (label) label.textContent = text;
      btn.title = text;
      btn.setAttribute('aria-label', text);
    });
    const holoBar = document.getElementById('observeHoloBar');
    if (holoBar) {
      const observingSimRoom = document.body.classList.contains('home-observing')
        && currentRoom === 'earth'
        && !document.body.classList.contains('is-walking');
      holoBar.hidden = !observingSimRoom;
    }
    syncHoloSwitchUI();
  }

  function leaveObserveMode(){
    if (!document.body.classList.contains('home-observing')) return;
    const arrive = () => {
      document.body.classList.remove('home-observing');
      syncObserveWaypoints();
      window.OmniLabProgress?.refreshUI();
    };
    if (window.OmniLabBackdrop?.focusRoom) {
      window.OmniLabBackdrop.focusRoom('home', arrive);
    } else {
      arrive();
    }
  }

  function refreshLocalizedElements(){
    localizedTextSources.forEach((source, element) => {
      if (element.isConnected) element.textContent = tx(source);
    });
    localizedHtmlSources.forEach((source, element) => {
      if (element.isConnected) element.innerHTML = localizeHtml(source);
    });
  }

  function captureStaticLanguage(){
    const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
    while (walker.nextNode()){
      const node = walker.currentNode;
      if (!node.nodeValue.trim()) continue;
      if (node.parentElement?.closest(`svg, option, script, style, noscript, ${dynamicLanguageRoots}`)) continue;
      const value = node.nodeValue.trim();
      const prefix = node.nodeValue.slice(0, node.nodeValue.indexOf(value));
      const suffix = node.nodeValue.slice(node.nodeValue.indexOf(value) + value.length);
      staticTextNodes.push({ node, value, prefix, suffix });
    }
    document.body.querySelectorAll('[title], [aria-label], [placeholder]').forEach(element => {
      if (element.closest(`svg, option, script, style, ${dynamicLanguageRoots}`)) return;
      ['title', 'aria-label', 'placeholder'].forEach(attribute => {
        if (element.hasAttribute(attribute)) staticAttributes.push({ element, attribute, value: element.getAttribute(attribute) });
      });
    });
  }

  function refreshEmergencyTexts(){
    if (!state.emergency || els.emergencyModal.hidden) return;
    const correct = state.emergency.options.find(opt => opt.correct) || state.emergency.options[0];
    setLocalizedText(els.emOptions.querySelector('.opt-text'), correct.text);
    setLocalizedText(els.emFeedback.querySelector('.fb-explain span'), state.emergency.explanation);
  }

  function applyLanguage(){
    document.documentElement.lang = state.language;
    updatePageTitle();
    const metaDescription = document.querySelector('meta[name="description"]');
    if (metaDescription) metaDescription.content = tx('OmniLab STEM — không gian học tập STEM đa lĩnh vực với mô phỏng trực quan, kiến thức chuẩn THPT và hướng dẫn an toàn.');
    if (els.languageSelect) els.languageSelect.value = state.language;
    const picker = els.languageSelect?.closest('.language-picker');
    if (picker){
      picker.title = tx('Ngôn ngữ');
      els.languageSelect.setAttribute('aria-label', tx('Chọn ngôn ngữ'));
    }
    staticTextNodes.forEach(({ node, value, prefix, suffix }) => {
      if (node.isConnected) node.nodeValue = prefix + tx(value) + suffix;
    });
    staticAttributes.forEach(({ element, attribute, value }) => {
      if (element.isConnected) element.setAttribute(attribute, tx(value));
    });
    if (els.chemAList) els.chemAList.setAttribute('aria-label', tx('Danh sách chất'));
    if (els.chemBList) els.chemBList.setAttribute('aria-label', tx('Danh sách chất'));
    if (els.simSvg) els.simSvg.setAttribute('aria-label', tx('Mô phỏng cốc thủy tinh chứa phản ứng hóa học'));
    syncSoundBtn();
    refreshLocalizedElements();
    syncObserveWaypoints();
    if (els.lessonSelectScreen && !els.lessonSelectScreen.hidden) renderLessonPicker(els.lessonSelectScreen.dataset.subject);
    SUBJECT_ORDER.forEach(renderSubjectInterface);
    renderSuggestions();
    setComboDisplay('chemA');
    setComboDisplay('chemB');
    renderConditions();
    if (state.reaction){
      const r = getReaction();
      const run = r.run;
      const a = CHEM[state.chemA], b = CHEM[state.chemB];
      renderPairSummary();
      renderGHS(r.ghs);
      setLocalizedHtml(els.equation, r.equation);
      setLocalizedText(els.eqCond, run.cond);
      setLocalizedText(els.equationNote, run.equationNote);
      setLocalizedText(els.mechanism, run.mechanism);
      setLocalizedHtml(els.safetyTips, run.tips.map(t => `<li>${t}</li>`).join(''));
      setLocalizedText(els.stageScenario, `${r.reference ? 'Tham khảo · ' : 'Hóa chất · '}${a.formula} + ${b.formula}${activeConditionText() ? ' · ' + activeConditionText() : ''}`);
      setLocalizedText(els.simHint, state.running
        ? 'Đang mô phỏng — theo dõi đồng hồ đo và đèn cảnh báo.'
        : state.done
          ? 'Đã kết thúc mô phỏng — xem cơ chế khoa học và tình huống sơ cứu.'
          : run.hint);
      const noChange = isNoChangeReaction(r);
      setStartLabel(state.running
        ? (noChange ? 'Đang quan sát…' : 'Đang phản ứng…')
        : state.done
          ? (noChange ? 'Quan sát lại' : 'Chạy lại phản ứng')
          : (noChange ? 'Quan sát hỗn hợp' : 'Bắt đầu phản ứng'));
      setStatus(state.running ? 'running' : state.done ? 'done' : 'idle');
    }
    refreshEmergencyTexts();
    window.OmniLabProgress?.refreshUI();
  }


  function bindEvents(){
    setupCombos();
    els.homeBtn.addEventListener('click', showHome);
    document.querySelectorAll('[data-subject-back]').forEach(button => {
      button.addEventListener('click', () => {
        const subject = button.closest('[data-subject-page]')?.dataset.subjectPage;
        if (subject) openLessonPicker(subject);
        else showHome();
      });
    });
    document.querySelector('[data-lesson-picker-back]')?.addEventListener('click', () => {
      const subj = els.lessonSelectScreen?.dataset.subject;
      if (['earth', 'physics', 'biology'].includes(subj)) openSimulationRoom(subj);
      else showSubjectHub();
    });
    document.querySelector('[data-sim-room-back]')?.addEventListener('click', showSubjectHub);
    els.heroStartBtn.addEventListener('click', scrollToSubjects);
    document.getElementById('labBreadcrumb')?.addEventListener('click', event => {
      const btn = event.target.closest('[data-crumb-action]');
      if (!btn) return;
      const action = btn.dataset.crumbAction;
      if (action === 'welcome') {
        showHome();
      } else if (action === 'hub') {
        if (document.body.classList.contains('home-observing')) {
          leaveObserveMode();
          sound.click();
        } else {
          showSubjectHub();
        }
      }
    });
    document.getElementById('continueLearningBtn')?.addEventListener('click', () => {
      const session = window.OmniLabProgress?.getLastSession?.();
      if (!session) return;
      if (session.type === 'chemistry') {
        if (CHEM[session.chemA] && CHEM[session.chemB]) {
          state.chemA = session.chemA;
          state.chemB = session.chemB;
          updateReaction();
        }
        openChemistryLab();
      } else if (session.type === 'stem') {
        if (SUBJECT_LESSONS[session.subject]?.[session.lessonIndex]) {
          openSubjectPreview(session.subject, session.lessonIndex);
        }
      }
    });
    document.getElementById('displayModeBtn')?.addEventListener('click', () => {
      const next = window.OmniLabProgress?.getDisplayMode?.() === 'focus' ? 'immersive' : 'focus';
      window.OmniLabProgress?.setDisplayMode?.(next, true);
      sound.click();
    });
    document.getElementById('focusModeToggle')?.addEventListener('change', event => {
      window.OmniLabProgress?.setDisplayMode?.(event.target.checked ? 'focus' : 'immersive', true);
      sound.click();
    });
    document.getElementById('reducedMotionToggle')?.addEventListener('change', event => {
      window.OmniLabProgress?.setReducedMotion?.(event.target.checked, true);
      sound.click();
    });
    document.getElementById('observeModeBtn')?.addEventListener('click', () => {
      document.body.classList.add('home-observing');
      syncObserveWaypoints();
      window.OmniLabProgress?.refreshUI();
    });
    document.getElementById('exitObserveBtn')?.addEventListener('click', leaveObserveMode);
    document.querySelectorAll('[data-observe-room]').forEach(button => {
      button.addEventListener('click', () => {
        const room = button.dataset.observeRoom;
        const current = window.OmniLabBackdrop?.getCurrentRoom?.() || 'home';
        window.OmniLabBackdrop?.focusRoom(current === room ? 'home' : room);
        sound.click();
      });
    });
    window.addEventListener('omnilab:roomchange', syncObserveWaypoints);
    window.addEventListener('omnilab:holochange', syncHoloSwitchUI);
    document.getElementById('observeHoloBar')?.addEventListener('click', event => {
      const sw = event.target.closest('[data-holo-switch]');
      if (sw) {
        window.OmniLabBackdrop?.setHologramMode?.(sw.dataset.holoSwitch);
        syncHoloSwitchUI();
        sound.click();
        return;
      }
      if (event.target.closest('#observeOpenSimBtn')) {
        const mode = window.OmniLabBackdrop?.getHologramMode?.() || 'earth';
        document.body.classList.remove('home-observing');
        syncObserveWaypoints();
        openLessonPicker(mode);
      }
    });
    els.simulationRoomScreen?.addEventListener('pointerover', event => {
      const card = event.target.closest('[data-sim-domain]');
      if (card) {
        window.OmniLabBackdrop?.setHologramMode?.(card.dataset.simDomain);
        syncHoloSwitchUI();
      }
    });
    els.simulationRoomScreen?.addEventListener('focusin', event => {
      const card = event.target.closest('[data-sim-domain]');
      if (card) {
        window.OmniLabBackdrop?.setHologramMode?.(card.dataset.simDomain);
        syncHoloSwitchUI();
      }
    });
    els.simulationRoomScreen?.addEventListener('click', event => {
      const previewBtn = event.target.closest('[data-sim-preview]');
      if (previewBtn) {
        event.stopPropagation();
        const domain = previewBtn.closest('[data-sim-domain]')?.dataset.simDomain;
        if (domain) {
          window.OmniLabBackdrop?.setHologramMode?.(domain);
          syncHoloSwitchUI();
          sound.click();
        }
        return;
      }
      const card = event.target.closest('[data-sim-domain]');
      if (card) {
        openLessonPicker(card.dataset.simDomain);
      }
    });
    els.brandHome.addEventListener('click', event => {
      event.preventDefault();
      showHome();
    });
    document.querySelectorAll('[data-subject]').forEach(button => {
      button.addEventListener('click', () => {
        const subj = button.dataset.subject;
        if (subj === 'chemistry') openChemistryLab();
        else if (subj === 'simulation') openSimulationRoom();
        else openLessonPicker(subj);
      });
    });
    els.lessonSelectGrid.addEventListener('click', event => {
      const button = event.target.closest('[data-lesson-choice]');
      if (!button) return;
      openSubjectPreview(els.lessonSelectScreen.dataset.subject, Number(button.dataset.lessonChoice));
    });
    document.querySelectorAll('.stem-visual').forEach(visual => {
      visual.addEventListener('pointermove', event => {
        if (event.pointerType === 'touch' || window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return;
        const bounds = visual.getBoundingClientRect();
        const x = (event.clientX - bounds.left) / bounds.width - .5;
        const y = (event.clientY - bounds.top) / bounds.height - .5;
        visual.style.setProperty('--depth-x', `${x * 14}px`);
        visual.style.setProperty('--depth-y', `${y * 10}px`);
        visual.style.setProperty('--tilt-x', `${-y * 3.5}deg`);
        visual.style.setProperty('--tilt-y', `${x * 4.5}deg`);
      });
      visual.addEventListener('pointerleave', () => {
        visual.style.setProperty('--depth-x', '0px');
        visual.style.setProperty('--depth-y', '0px');
        visual.style.setProperty('--tilt-x', '0deg');
        visual.style.setProperty('--tilt-y', '0deg');
      });
    });
    bindSubjectEvents();
    document.addEventListener('visibilitychange', () => {
      if (document.hidden){
        stopAllSubjectSimulations();
      }
    });
    els.languageSelect.addEventListener('change', () => {
      state.language = els.languageSelect.value;
      writeStorage(LANGUAGE_KEY, LEGACY_LANGUAGE_KEY, state.language);
      applyLanguage();
      sound.click();
    });
    els.soundBtn.addEventListener('click', () => {
      sound.setEnabled(!sound.enabled);
      writeStorage(SOUND_KEY, LEGACY_SOUND_KEY, sound.enabled ? 'on' : 'off');
      syncSoundBtn();
      if (sound.enabled) sound.click();
    });
    els.settingsBtn.addEventListener('click', () => {
      const open = els.settingsPopover.hidden;
      els.settingsPopover.hidden = !open;
      els.settingsBtn.setAttribute('aria-expanded', String(open));
      sound.click();
    });
    els.settingsClose.addEventListener('click', closeSettingsPopover);
    els.studioToggle.addEventListener('change', () => setStudioMode(els.studioToggle.checked));
    [['ui', els.soundUi], ['notify', els.soundNotify], ['effects', els.soundEffects]].forEach(([category, input]) => {
      input.addEventListener('change', () => {
        sound.setCategory(category, input.checked);
        if (input.checked) {
          if (category === 'ui') sound.click();
          else if (category === 'effects') sound.pop(.35);
          else sound.finish(false);
        }
      });
    });
    document.addEventListener('pointerdown', () => {
      if (sound.enabled) sound.init();
    }, { passive: true, once: true });
    document.addEventListener('mousedown', e => {
      Object.keys(combos).forEach(slot => {
        const combo = combos[slot];
        if (combo.open && !combo.root.contains(e.target)) closeCombo(combo);
      });
      if (!e.target.closest('.app-settings')) closeSettingsPopover();
    });
    els.swapBtn.addEventListener('click', () => {
      swapChemicals();
      window.OmniLabProgress?.resetWorkflow?.('chemistry');
    });
    [els.chemAList, els.chemBList].forEach(list => {
      list?.addEventListener('click', () => window.OmniLabProgress?.resetWorkflow?.('chemistry'));
    });
    els.conditionPanel.addEventListener('click', e => {
      const chip = e.target.closest('[data-condition]');
      if (!chip || chip.disabled || state.running) return;
      const key = chip.dataset.condition;
      if (key === 'temperature') state.temperature = chip.dataset.value;
      else if (key === 'catalyst') state.catalyst = chip.dataset.value;
      else if (key === 'concentration'){
        setSulfuricConcentration(chip.dataset.value);
        window.OmniLabProgress?.setWorkflowStage?.('chemistry', 'experiment');
        sound.click();
        return;
      }
      sound.click();
      updateReaction();
      window.OmniLabProgress?.setWorkflowStage?.('chemistry', 'experiment');
    });
    els.viewPicker.addEventListener('click', e => {
      const btn = e.target.closest('[data-view]');
      if (!btn || btn.disabled) return;
      setView(btn.dataset.view);
    });

    els.suggestList.addEventListener('click', e => {
      const chip = e.target.closest('.suggest-chip');
      if (!chip || state.running) return;
      state.chemA = chip.dataset.a;
      state.chemB = chip.dataset.b;
      updateReaction();
      window.OmniLabProgress?.resetWorkflow?.('chemistry');
    });

    els.startBtn.addEventListener('click', () => {
      const wasRunning = state.running;
      startRun();
      if (!wasRunning) {
        window.OmniLabProgress?.setWorkflowStage?.('chemistry', 'experiment');
        window.OmniLabProgress?.recordChemistryRun(state.chemA, state.chemB);
      }
    });
    els.resetBtn.addEventListener('click', () => {
      closeEmergency();
      applyScenario();
      window.OmniLabProgress?.resetWorkflow?.('chemistry');
    });

    els.emContinue.addEventListener('click', closeEmergency);
    els.emDismiss.addEventListener('click', closeEmergency);

    document.addEventListener('keydown', e => {
      if (e.key !== 'Escape') return;
      if (els.emergencyModal && !els.emergencyModal.hidden) {
        closeEmergency();
        return;
      }
      if (els.settingsPopover && !els.settingsPopover.hidden) {
        closeSettingsPopover();
        return;
      }
      const openCombos = Object.keys(combos).filter(slot => combos[slot]?.open);
      if (openCombos.length || document.querySelector('.chem-combo.is-open')) {
        openCombos.forEach(slot => closeCombo(combos[slot]));
        document.querySelectorAll('.chem-combo.is-open').forEach(el => el.classList.remove('is-open'));
        return;
      }
      if (document.body.classList.contains('subject-focus-mode')) {
        SUBJECT_ORDER.forEach(item => {
          if (subjectSimulations[item]?.focus) setSubjectFocus(item, false);
        });
        document.body.classList.remove('subject-focus-mode');
        return;
      }
      if (document.body.classList.contains('home-observing')) {
        leaveObserveMode();
        return;
      }
      if (state.studio) setStudioMode(false);
    });
  }

  function init(){
    cacheEls();
    captureStaticLanguage();
    applyGraphicsQuality();
    applyView();
    applyStudioMode();
    buildParticles();
    bindEvents();
    syncSoundBtn();
    syncSoundControls();
    renderSuggestions();
    state.reaction = resolvePair(CHEM[state.chemA], CHEM[state.chemB]);
    applyScenario();
    window.OmniLabProgress?.initModes?.();
    window.OmniLabProgress?.bindWorkflowUI?.();
    applyLanguage();
    window.OmniLabBackdrop?.init();
    window.OmniLabProgress?.refreshUI();
  }

  function openSimulationRoom(domain = null){
    if (!els.simulationRoomScreen) return;
    closeEmergency();
    closeSettingsPopover();
    stopAllSubjectSimulations();
    stopAnimation();
    clearScheduled();
    applyScenario();
    state.previewSubject = null;
    document.body.classList.remove('in-lab');
    document.body.classList.add('in-subject');
    const activeDomain = ['earth', 'physics', 'biology'].includes(domain)
      ? domain
      : (window.OmniLabBackdrop?.getHologramMode?.() || 'earth');
    window.OmniLabBackdrop?.setHologramMode?.(activeDomain);
    syncHoloSwitchUI();
    sound.click();
    const enterSimRoom = () => {
      revealScreen(els.simulationRoomScreen);
      updatePageTitle();
      window.OmniLabProgress?.refreshUI();
      syncHoloSwitchUI();
    };
    window.OmniLabProgress?.refreshUI();
    if (window.OmniLabBackdrop?.focusRoom) {
      window.OmniLabBackdrop.focusRoom('earth', enterSimRoom);
    } else {
      enterSimRoom();
    }
  }

  init();
Object.assign(window.OmniLab, { state, sound, CHEM, SUBJECT_LESSONS, selectSubject, openChemistryLab, openSimulationRoom, showHome, showSubjectHub });

