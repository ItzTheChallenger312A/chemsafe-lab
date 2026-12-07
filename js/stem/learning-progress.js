'use strict';

(function () {
  const STORAGE_KEY = 'omnilab_learning_progress_v1';
  const QUIZ_STORAGE_KEY = 'omnilab_quiz_progress_v1';
  const DISPLAY_MODE_KEY = 'omnilab_display_mode_v1';
  const REDUCED_MOTION_KEY = 'omnilab_reduced_motion_v1';
  const STEM_SUBJECTS = ['astronomy', 'nuclear', 'earth', 'physics', 'biology'];
  const SIM_ROOM_SUBJECTS = ['earth', 'physics', 'biology'];
  const WORKFLOW_STEPS = ['intro', 'predict', 'experiment', 'observe', 'explain', 'check'];
  const WORKFLOW_FEEDBACK = {
    recorded: 'Đã lưu dự đoán. Nhấn Bắt đầu hoặc chỉnh thông số để kiểm chứng.',
    compare: 'Đối chiếu số liệu quan sát được với dự đoán ban đầu và phần Giải thích bên dưới.'
  };

  let currentDisplayMode = 'immersive';
  let currentReducedMotion = false;
  const workflowState = {};

  function t(value) {
    return typeof tx === 'function' ? tx(value) : String(value ?? '');
  }

  function sTr(value) {
    if (typeof stemTr === 'function') return stemTr(value);
    if (!Array.isArray(value)) return String(value ?? '');
    return String(value[0] ?? '');
  }

  function getLessons(subject) {
    return typeof SUBJECT_LESSONS !== 'undefined' && Array.isArray(SUBJECT_LESSONS[subject])
      ? SUBJECT_LESSONS[subject]
      : null;
  }

  function getPreviewTitle(subject) {
    return (typeof SUBJECT_PREVIEWS !== 'undefined' && SUBJECT_PREVIEWS[subject]?.title) || '';
  }

  function safeGetStorage(key) {
    try {
      return localStorage.getItem(key);
    } catch {
      return null;
    }
  }

  function safeSetStorage(key, value) {
    try {
      localStorage.setItem(key, value);
    } catch {
      // Ignore storage quota or private-browsing failures.
    }
  }

  function emptyState() {
    return {
      visitedLessons: { astronomy: [], nuclear: [], earth: [], physics: [], biology: [] },
      chemistryPairs: [],
      lastSession: null
    };
  }

  function validateSession(session) {
    if (!session || typeof session !== 'object') return null;
    if (session.type === 'stem') {
      if (!STEM_SUBJECTS.includes(session.subject)) return null;
      if (!Number.isInteger(session.lessonIndex) || session.lessonIndex < 0) return null;
      const lessons = getLessons(session.subject);
      if (lessons && !lessons[session.lessonIndex]) return null;
      return { type: 'stem', subject: session.subject, lessonIndex: session.lessonIndex };
    }
    if (session.type === 'chemistry') {
      if (typeof session.chemA !== 'string' || !session.chemA) return null;
      if (typeof session.chemB !== 'string' || !session.chemB) return null;
      if (typeof CHEM !== 'undefined' && (!CHEM[session.chemA] || !CHEM[session.chemB])) return null;
      return { type: 'chemistry', chemA: session.chemA, chemB: session.chemB };
    }
    return null;
  }

  function normalizeState(raw) {
    const base = emptyState();
    if (!raw || typeof raw !== 'object' || Array.isArray(raw)) return base;

    STEM_SUBJECTS.forEach(subject => {
      const list = raw.visitedLessons?.[subject];
      if (!Array.isArray(list)) return;
      const lessons = getLessons(subject);
      const validIds = lessons ? new Set(lessons.map(item => item.id)) : null;
      const seen = new Set();
      list.forEach(id => {
        if (typeof id !== 'string' || !id || seen.has(id)) return;
        if (validIds && !validIds.has(id)) return;
        seen.add(id);
        base.visitedLessons[subject].push(id);
      });
    });

    if (Array.isArray(raw.chemistryPairs)) {
      const seenPairs = new Set();
      raw.chemistryPairs.forEach(pair => {
        if (typeof pair !== 'string' || !pair || seenPairs.has(pair)) return;
        seenPairs.add(pair);
        base.chemistryPairs.push(pair);
      });
    }

    base.lastSession = validateSession(raw.lastSession);
    return base;
  }

  function loadProgress() {
    try {
      const raw = safeGetStorage(STORAGE_KEY);
      if (!raw) return emptyState();
      return normalizeState(JSON.parse(raw));
    } catch {
      return emptyState();
    }
  }

  function saveProgress(data) {
    safeSetStorage(STORAGE_KEY, JSON.stringify(data));
  }

  function readQuizProgress() {
    try {
      const raw = safeGetStorage(QUIZ_STORAGE_KEY);
      if (!raw) return {};
      const parsed = JSON.parse(raw);
      return parsed && typeof parsed === 'object' && !Array.isArray(parsed) ? parsed : {};
    } catch {
      return {};
    }
  }

  const progress = loadProgress();

  function syncDisplayModeUI() {
    const isFocus = currentDisplayMode === 'focus' || document.body.classList.contains('display-focus-mode');
    if (isFocus && currentDisplayMode !== 'focus') currentDisplayMode = 'focus';
    const btn = document.getElementById('displayModeBtn');
    const label = document.getElementById('displayModeLabel');
    const toggle = document.getElementById('focusModeToggle');
    if (btn) btn.setAttribute('aria-pressed', String(isFocus));
    if (label) label.textContent = t(isFocus ? 'Chế độ Focus' : '3D Immersive');
    if (toggle) toggle.checked = isFocus;

    const motionToggle = document.getElementById('reducedMotionToggle');
    if (motionToggle) motionToggle.checked = currentReducedMotion;
  }

  function setDisplayMode(mode, persist = true) {
    const normalized = mode === 'focus' ? 'focus' : 'immersive';
    currentDisplayMode = normalized;
    const isFocus = normalized === 'focus';
    document.body.classList.toggle('display-focus-mode', isFocus);
    if (isFocus) {
      const homeScreen = document.getElementById('homeScreen');
      if (homeScreen && !homeScreen.hidden) {
        document.body.classList.add('home-exploring');
      }
      document.body.classList.remove('home-observing');
      window.OmniLabBackdrop?.skipWalk?.();
    }
    if (persist) safeSetStorage(DISPLAY_MODE_KEY, normalized);
    syncDisplayModeUI();
    refreshUI();
  }

  function getDisplayMode() {
    return currentDisplayMode;
  }

  function setReducedMotion(enabled, persist = true) {
    currentReducedMotion = !!enabled;
    document.body.classList.toggle('reduce-motion', currentReducedMotion);
    if (currentReducedMotion) {
      window.OmniLabBackdrop?.skipWalk?.();
    }
    const toggle = document.getElementById('reducedMotionToggle');
    if (toggle) toggle.checked = currentReducedMotion;
    if (persist) safeSetStorage(REDUCED_MOTION_KEY, currentReducedMotion ? 'on' : 'off');
  }

  function initModes() {
    const savedMode = safeGetStorage(DISPLAY_MODE_KEY);
    const hasWebGL = typeof window.WebGLRenderingContext !== 'undefined';
    setDisplayMode(savedMode === 'focus' || !hasWebGL ? 'focus' : 'immersive', false);

    const savedMotion = safeGetStorage(REDUCED_MOTION_KEY);
    const prefersReduced = !!window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    const motionOn = savedMotion === 'on' ? true : savedMotion === 'off' ? false : prefersReduced;
    setReducedMotion(motionOn, false);
  }

  function getWorkflowRoot(scope) {
    return scope ? document.querySelector(`[data-workspace-workflow="${scope}"]`) : null;
  }

  function getWorkflowState(scope) {
    if (!workflowState[scope]) workflowState[scope] = { predicted: false, feedbackKey: '' };
    return workflowState[scope];
  }

  function setFeedback(root, scope, key) {
    const fb = root?.querySelector('[data-prediction-feedback]');
    const st = getWorkflowState(scope);
    st.feedbackKey = key || '';
    if (!fb) return;
    if (!key || !WORKFLOW_FEEDBACK[key]) {
      fb.hidden = true;
      fb.textContent = '';
      delete fb.dataset.feedbackKey;
      return;
    }
    fb.dataset.feedbackKey = key;
    fb.textContent = t(WORKFLOW_FEEDBACK[key]);
    fb.hidden = false;
  }

  function applyStepClasses(root, activeSteps, doneSteps) {
    const activeSet = new Set(activeSteps);
    const doneSet = new Set(doneSteps);
    root?.querySelectorAll('.workflow-steps [data-wf-step]').forEach(li => {
      const step = li.dataset.wfStep;
      const isActive = activeSet.has(step);
      li.classList.toggle('is-active', isActive);
      li.classList.toggle('is-done', doneSet.has(step));
      if (isActive) li.setAttribute('aria-current', 'step');
      else li.removeAttribute('aria-current');
    });
  }

  function setWorkflowStage(scope, stage) {
    const root = getWorkflowRoot(scope);
    if (!root) return;
    if (stage === 'predict') {
      applyStepClasses(root, ['predict', 'experiment'], ['intro', 'predict']);
      return;
    }
    if (stage === 'experiment' || stage === 'observe') {
      applyStepClasses(root, ['experiment', 'observe'], ['intro', 'predict']);
      return;
    }
    if (stage === 'explain') {
      applyStepClasses(root, ['explain'], ['intro', 'predict', 'experiment', 'observe']);
      return;
    }
    if (stage === 'check') {
      applyStepClasses(root, ['check'], ['intro', 'predict', 'experiment', 'observe', 'explain']);
      return;
    }
    applyStepClasses(root, ['intro'], []);
  }

  function resetWorkflow(scope) {
    const root = getWorkflowRoot(scope);
    const st = getWorkflowState(scope);
    st.predicted = false;
    st.feedbackKey = '';
    if (!root) return;
    applyStepClasses(root, ['intro'], []);
    root.querySelectorAll('.prediction-chip').forEach(chip => {
      chip.classList.remove('is-selected');
      chip.setAttribute('aria-pressed', 'false');
    });
    setFeedback(root, scope, '');
  }

  function markWorkflowExplained(scope) {
    const root = getWorkflowRoot(scope);
    if (!root) return;
    setWorkflowStage(scope, 'explain');
    if (getWorkflowState(scope).predicted) {
      setFeedback(root, scope, 'compare');
    }
  }

  function scrollToWorkflowTarget(scope, step) {
    let target = null;
    if (scope === 'chemistry') {
      if (step === 'observe') target = document.getElementById('simStage') || document.getElementById('phenomenonBox');
      else if (step === 'explain') {
        const box = document.querySelector('#labApp .science-box');
        if (box) {
          box.open = true;
          target = box;
        }
      } else if (step === 'check') target = document.getElementById('monitor');
      else target = document.querySelector('#labApp .chem-panel') || getWorkflowRoot(scope);
    } else {
      if (step === 'observe') target = document.getElementById(`${scope}Narration`) || document.getElementById(`${scope}Metrics`);
      else if (step === 'explain') target = document.getElementById(`${scope}Detail`) || document.getElementById(`${scope}Explanation`);
      else if (step === 'check') {
        const quiz = document.querySelector(`[data-stem-quiz-panel="${scope}"]`);
        target = (quiz && !quiz.hidden) ? quiz : document.getElementById(`${scope}Detail`);
      } else {
        target = document.getElementById(`${scope}Params`) || getWorkflowRoot(scope);
      }
    }
    if (!target) return;
    target.scrollIntoView({ behavior: 'auto', block: 'nearest' });
    target.classList.remove('is-wf-highlight');
    void target.offsetWidth;
    target.classList.add('is-wf-highlight');
    window.clearTimeout(target._wfPulseTimer);
    target._wfPulseTimer = window.setTimeout(() => target.classList.remove('is-wf-highlight'), 900);
  }

  function bindWorkflowUI() {
    document.querySelectorAll('[data-workspace-workflow]').forEach(root => {
      if (root.dataset.wfBound) return;
      root.dataset.wfBound = '1';
      const scope = root.dataset.workspaceWorkflow;

      root.querySelectorAll('.workflow-steps [data-wf-step]').forEach(stepEl => {
        stepEl.setAttribute('role', 'button');
        if (!stepEl.hasAttribute('tabindex')) stepEl.tabIndex = 0;
      });

      const handleStepActivation = stepEl => {
        const step = stepEl?.dataset.wfStep;
        const idx = WORKFLOW_STEPS.indexOf(step);
        if (idx < 0) return;
        applyStepClasses(root, [step], WORKFLOW_STEPS.slice(0, idx));
        scrollToWorkflowTarget(scope, step);
      };

      root.addEventListener('click', event => {
        const chip = event.target.closest('.prediction-chip');
        if (chip) {
          root.querySelectorAll('.prediction-chip').forEach(btn => {
            const active = btn === chip;
            btn.classList.toggle('is-selected', active);
            btn.setAttribute('aria-pressed', String(active));
          });
          getWorkflowState(scope).predicted = true;
          setWorkflowStage(scope, 'predict');
          setFeedback(root, scope, 'recorded');
          return;
        }

        const stepEl = event.target.closest('[data-wf-step]');
        if (stepEl) handleStepActivation(stepEl);
      });

      root.addEventListener('keydown', event => {
        if (event.key !== 'Enter' && event.key !== ' ') return;
        const stepEl = event.target.closest('[data-wf-step]');
        if (!stepEl) return;
        event.preventDefault();
        handleStepActivation(stepEl);
      });
    });

    const statusBadge = document.getElementById('statusBadge');
    if (statusBadge && typeof MutationObserver !== 'undefined' && !statusBadge.dataset.wfObserved) {
      statusBadge.dataset.wfObserved = '1';
      const observer = new MutationObserver(() => {
        if (statusBadge.dataset.status === 'done') {
          markWorkflowExplained('chemistry');
        }
      });
      observer.observe(statusBadge, { attributes: true, attributeFilter: ['data-status'] });
    }
  }

  function recordStemVisit(subject, lessonIndex) {
    if (!STEM_SUBJECTS.includes(subject)) return;
    if (!Number.isInteger(lessonIndex) || lessonIndex < 0) return;
    const lessons = getLessons(subject);
    const lesson = lessons?.[lessonIndex];
    if (!lesson?.id) return;
    const list = progress.visitedLessons[subject] || (progress.visitedLessons[subject] = []);
    if (!list.includes(lesson.id)) list.push(lesson.id);
    progress.lastSession = { type: 'stem', subject, lessonIndex };
    saveProgress(progress);
    refreshUI();
  }

  function recordChemistryRun(chemA, chemB) {
    if (typeof chemA !== 'string' || !chemA || typeof chemB !== 'string' || !chemB) return;
    const pairKey = [chemA, chemB].sort().join('+');
    if (!progress.chemistryPairs.includes(pairKey)) progress.chemistryPairs.push(pairKey);
    progress.lastSession = { type: 'chemistry', chemA, chemB };
    saveProgress(progress);
    refreshUI();
  }

  function getSubjectStats(subject) {
    if (subject === 'chemistry') {
      const done = progress.chemistryPairs.length;
      return { done, total: 10, pct: Math.min(100, done * 10) };
    }
    if (subject === 'simulation') {
      let done = 0;
      let total = 0;
      SIM_ROOM_SUBJECTS.forEach(sub => {
        const s = getSubjectStats(sub);
        done += s.done;
        total += s.total;
      });
      return { done, total, pct: total ? Math.min(100, Math.round((done / total) * 100)) : 0 };
    }
    if (STEM_SUBJECTS.includes(subject)) {
      const total = getLessons(subject)?.length || 15;
      const visitedSet = new Set(progress.visitedLessons[subject] || []);
      const done = visitedSet.size;
      return { done, total, pct: Math.min(100, Math.round((done / total) * 100)) };
    }
    return { done: 0, total: 0, pct: 0 };
  }

  function getQuizStats(subject) {
    const lessons = getLessons(subject);
    if (!lessons) return { answered: 0, completed: 0, total: 0 };
    const quizData = readQuizProgress();
    let answered = 0;
    let completed = 0;
    lessons.forEach(lesson => {
      const answers = quizData[lesson.id];
      if (!Array.isArray(answers) || !answers.length) return;
      const validCount = answers.filter(v => Number.isInteger(v) && v >= 0).length;
      if (validCount > 0) answered++;
      if (validCount >= answers.length) completed++;
    });
    return { answered, completed, total: lessons.length };
  }

  function isLessonVisited(subject, lessonId) {
    if (!STEM_SUBJECTS.includes(subject) || !lessonId) return false;
    return (progress.visitedLessons[subject] || []).includes(lessonId);
  }

  function getLastSession() {
    return validateSession(progress.lastSession);
  }

  function refreshUI() {
    syncDisplayModeUI();

    document.querySelectorAll('[data-workspace-workflow] [data-prediction-feedback]').forEach(fb => {
      const key = fb.dataset.feedbackKey;
      if (!fb.hidden && key && WORKFLOW_FEEDBACK[key]) {
        fb.textContent = t(WORKFLOW_FEEDBACK[key]);
      }
    });

    document.querySelectorAll('[data-subject-progress]').forEach(el => {
      const subject = el.dataset.subjectProgress;
      if (!subject) return;
      const stats = getSubjectStats(subject);
      el.textContent = subject === 'chemistry'
        ? t(`${stats.done} thí nghiệm`)
        : t(`${stats.done}/${stats.total || 15} bài`);
    });

    document.querySelectorAll('[data-subject-progress-bar]').forEach(el => {
      const subject = el.dataset.subjectProgressBar;
      if (!subject) return;
      const stats = getSubjectStats(subject);
      el.style.width = `${stats.pct}%`;
    });

    const continueBtn = document.getElementById('continueLearningBtn');
    const continueLabel = document.getElementById('continueLearningLabel');
    if (continueBtn) {
      const session = getLastSession();
      let labelText = '';
      if (session?.type === 'stem') {
        const lesson = getLessons(session.subject)?.[session.lessonIndex];
        const subjectTitle = getPreviewTitle(session.subject);
        if (lesson && subjectTitle) {
          labelText = `${t(subjectTitle)} · ${sTr(lesson.title)}`;
        }
      } else if (session?.type === 'chemistry') {
        const hasChem = typeof CHEM !== 'undefined' && CHEM[session.chemA] && CHEM[session.chemB];
        labelText = hasChem
          ? `${t('Hóa học')} · ${CHEM[session.chemA].formula} + ${CHEM[session.chemB].formula}`
          : t('Hóa học');
      }
      if (labelText) {
        continueBtn.hidden = false;
        if (continueLabel) continueLabel.textContent = labelText;
      } else {
        continueBtn.hidden = true;
        if (continueLabel) continueLabel.textContent = '';
      }
    }

    const breadcrumb = document.getElementById('labBreadcrumb');
    if (!breadcrumb) return;

    const homeScreen = document.getElementById('homeScreen');
    const labApp = document.getElementById('labApp');
    const simulationRoomScreen = document.getElementById('simulationRoomScreen');
    const lessonSelectScreen = document.getElementById('lessonSelectScreen');
    const hubBtn = document.getElementById('crumbHubBtn');
    const sep = document.getElementById('crumbCurrentSep');
    const currentLabel = document.getElementById('crumbCurrentLabel');

    const isVisible = el => !!(el && !el.hidden);
    const bodyClasses = document.body.classList;
    const activeSubject = STEM_SUBJECTS.find(subj => isVisible(document.getElementById(`${subj}Screen`)));

    const setHubCurrent = isCurrent => {
      if (!hubBtn) return;
      hubBtn.classList.toggle('is-current', isCurrent);
      if (isCurrent) hubBtn.setAttribute('aria-current', 'page');
      else hubBtn.removeAttribute('aria-current');
    };

    const setCurrentSegment = label => {
      if (sep) sep.hidden = !label;
      if (currentLabel) {
        currentLabel.hidden = !label;
        currentLabel.textContent = label || '';
      }
    };

    if (isVisible(homeScreen) && !bodyClasses.contains('home-exploring') && !bodyClasses.contains('home-observing')) {
      breadcrumb.hidden = true;
      setHubCurrent(false);
      setCurrentSegment('');
    } else if (isVisible(homeScreen) && bodyClasses.contains('home-observing')) {
      breadcrumb.hidden = false;
      setHubCurrent(false);
      setCurrentSegment(t('Quan sát phòng thí nghiệm'));
    } else if (isVisible(homeScreen) && bodyClasses.contains('home-exploring')) {
      breadcrumb.hidden = false;
      setHubCurrent(true);
      setCurrentSegment('');
    } else if (isVisible(labApp)) {
      breadcrumb.hidden = false;
      setHubCurrent(false);
      setCurrentSegment(t('Hóa học'));
    } else if (isVisible(simulationRoomScreen)) {
      breadcrumb.hidden = false;
      setHubCurrent(false);
      setCurrentSegment(t('Phòng mô phỏng'));
    } else if (isVisible(lessonSelectScreen)) {
      const title = getPreviewTitle(lessonSelectScreen.dataset.subject);
      breadcrumb.hidden = false;
      setHubCurrent(false);
      setCurrentSegment(title ? t(title) : '');
    } else if (activeSubject) {
      const title = getPreviewTitle(activeSubject);
      breadcrumb.hidden = false;
      setHubCurrent(false);
      setCurrentSegment(title ? t(title) : '');
    } else {
      breadcrumb.hidden = true;
      setHubCurrent(false);
      setCurrentSegment('');
    }
  }

  window.OmniLabProgress = {
    STORAGE_KEY,
    recordStemVisit,
    recordChemistryRun,
    getSubjectStats,
    getQuizStats,
    isLessonVisited,
    getLastSession,
    setDisplayMode,
    getDisplayMode,
    setReducedMotion,
    initModes,
    setWorkflowStage,
    resetWorkflow,
    markWorkflowExplained,
    bindWorkflowUI,
    refreshUI
  };
})();
