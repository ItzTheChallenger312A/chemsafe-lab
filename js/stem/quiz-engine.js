'use strict';

(function(){
  const QUIZ_STORAGE_KEY = 'omnilab_quiz_progress_v1';

  function readAllProgress(){
    try {
      const raw = localStorage.getItem(QUIZ_STORAGE_KEY);
      if (!raw) return {};
      const parsed = JSON.parse(raw);
      return parsed && typeof parsed === 'object' && !Array.isArray(parsed) ? parsed : {};
    } catch {
      return {};
    }
  }

  function writeAllProgress(data){
    try {
      localStorage.setItem(QUIZ_STORAGE_KEY, JSON.stringify(data));
    } catch {}
  }

  function getItems(lesson){
    if (!lesson) return null;
    if (Array.isArray(lesson.quiz) && lesson.quiz.length) return lesson.quiz;
    if (lesson.id === 'earth-layers' && typeof EARTH_QUIZ !== 'undefined' && Array.isArray(EARTH_QUIZ) && EARTH_QUIZ.length){
      return EARTH_QUIZ;
    }
    return null;
  }

  function loadProgress(lessonId, length){
    const empty = Array.from({ length }, () => null);
    if (!lessonId) return empty;
    const all = readAllProgress();
    const saved = all[lessonId];
    if (!Array.isArray(saved)) return empty;
    return empty.map((_, idx) => {
      const val = saved[idx];
      return Number.isInteger(val) && val >= 0 ? val : null;
    });
  }

  function saveProgress(lessonId, answers){
    if (!lessonId || !Array.isArray(answers)) return;
    const all = readAllProgress();
    all[lessonId] = answers;
    writeAllProgress(all);
  }

  function resolveText(value, idx){
    if (!Array.isArray(value)) return String(value ?? '');
    if (idx === 0) return value[0] || '';
    return value[idx] || value[1] || value[0] || '';
  }

  function render({ subject, lesson, langIdx, labels }){
    const panel = document.querySelector(`[data-stem-quiz-panel="${subject}"]`);
    if (!panel) return;
    const items = getItems(lesson);
    if (!items){
      panel.hidden = true;
      return;
    }
    panel.hidden = false;

    const kickerEl = panel.querySelector('[data-stem-quiz-kicker]');
    const titleEl = panel.querySelector('[data-stem-quiz-title]');
    const resetEl = panel.querySelector('[data-stem-quiz-reset]');
    const scoreEl = panel.querySelector('[data-stem-quiz-score]');
    const listEl = panel.querySelector('[data-stem-quiz-list]');
    if (!scoreEl || !listEl) return;

    if (kickerEl && labels?.kicker) kickerEl.textContent = resolveText(labels.kicker, langIdx);
    if (titleEl){
      if (lesson.id === 'earth-layers' && labels?.earthTitle){
        titleEl.textContent = resolveText(labels.earthTitle, langIdx);
      } else if (labels?.title){
        titleEl.textContent = `${items.length} ${resolveText(labels.title, langIdx)}`;
      }
    }
    if (resetEl && labels?.reset) resetEl.textContent = resolveText(labels.reset, langIdx);

    const answers = loadProgress(lesson.id, items.length);
    const total = answers.reduce((sum, ans, idx) => sum + (ans === items[idx].answer ? 1 : 0), 0);
    scoreEl.textContent = `${total}/${items.length}`;

    const renderKey = `${lesson.id}|${langIdx}|${answers.map(v => v === null ? '-' : v).join(',')}`;
    if (panel.dataset.quizKey === renderKey) return;

    const correctLabel = resolveText(labels?.correct || ['Đúng.', 'Correct.'], langIdx);
    const wrongLabel = resolveText(labels?.incorrect || ['Chưa đúng.', 'Not quite.'], langIdx);

    listEl.innerHTML = items.map((item, index) => {
      const chosen = answers[index];
      const answered = chosen !== null && chosen !== undefined;
      const correct = chosen === item.answer;
      const optionsHtml = item.options.map((option, optionIndex) => {
        const className = answered && optionIndex === item.answer
          ? 'is-correct'
          : answered && optionIndex === chosen
            ? 'is-wrong'
            : '';
        return `<button type="button" data-quiz-subject="${subject}" data-quiz-answer="${index}" data-quiz-choice="${optionIndex}" class="${className}" ${answered ? 'disabled' : ''}>${resolveText(option, langIdx)}</button>`;
      }).join('');
      const feedbackHtml = answered
        ? `<strong>${correct ? correctLabel : wrongLabel}</strong> ${resolveText(item.explanation, langIdx)}`
        : '';
      return `<article class="earth-quiz-item"><p>${index + 1}. ${resolveText(item.question, langIdx)}</p><div class="earth-quiz-answers">${optionsHtml}</div><p class="earth-quiz-feedback ${answered ? 'is-visible' : ''}">${feedbackHtml}</p></article>`;
    }).join('');

    panel.dataset.quizKey = renderKey;
  }

  function answer({ subject, lesson, index, choice, langIdx, labels }){
    const items = getItems(lesson);
    if (!items || !Number.isInteger(index) || index < 0 || index >= items.length) return false;
    if (!Number.isInteger(choice) || choice < 0 || choice >= items[index].options.length) return false;
    const answers = loadProgress(lesson.id, items.length);
    if (answers[index] !== null) return false;
    answers[index] = choice;
    saveProgress(lesson.id, answers);
    render({ subject, lesson, langIdx, labels });
    return true;
  }

  function reset({ subject, lesson, langIdx, labels }){
    const items = getItems(lesson);
    if (!items) return;
    const empty = Array.from({ length: items.length }, () => null);
    saveProgress(lesson.id, empty);
    const panel = document.querySelector(`[data-stem-quiz-panel="${subject}"]`);
    if (panel) panel.dataset.quizKey = '';
    render({ subject, lesson, langIdx, labels });
  }

  window.OmniLabQuiz = {
    STORAGE_KEY: QUIZ_STORAGE_KEY,
    getItems,
    loadProgress,
    saveProgress,
    render,
    answer,
    reset
  };
})();
