import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';

const ROOT = process.cwd();
const errors = [];

const LANG_COUNT = 6;
const EXPECTED_SUBJECTS = ['astronomy', 'nuclear', 'earth', 'physics', 'biology'];
const EXPECTED_LESSONS_PER_SUBJECT = 15;

function assertLangArray(val, label, minLangs = LANG_COUNT) {
  if (!Array.isArray(val) || (val.length !== LANG_COUNT && val.length < minLangs)) {
    errors.push(`${label} must be a ${minLangs === LANG_COUNT ? LANG_COUNT : `${minLangs} or ${LANG_COUNT}`}-language array, got ${Array.isArray(val) ? val.length : typeof val}`);
    return;
  }
  val.forEach((item, idx) => {
    if (typeof item !== 'string' || item.trim() === '') {
      errors.push(`${label}[${idx}] must be a non-empty string`);
    }
  });
}

function validateQuizItems(items, labelPrefix, minLangs = LANG_COUNT) {
  if (!Array.isArray(items) || items.length === 0) {
    errors.push(`${labelPrefix} must be a non-empty array`);
    return;
  }
  items.forEach((item, i) => {
    const loc = `${labelPrefix}[${i}]`;
    assertLangArray(item?.question, `${loc}.question`, minLangs);
    if (!Array.isArray(item?.options) || item.options.length < 2) {
      errors.push(`${loc}.options must have at least 2 options`);
    } else {
      item.options.forEach((opt, j) => assertLangArray(opt, `${loc}.options[${j}]`, minLangs));
      if (!Number.isInteger(item.answer) || item.answer < 0 || item.answer >= item.options.length) {
        errors.push(`${loc}.answer (${item?.answer}) is out of range for ${item.options.length} options`);
      }
    }
    assertLangArray(item?.explanation, `${loc}.explanation`, minLangs);
  });
}

// 1. Validate STEM lessons-data.js (+ physics-lessons.js, biology-lessons.js)
const physicsLessonsSource = fs.readFileSync(path.join(ROOT, 'js', 'stem', 'physics-lessons.js'), 'utf8');
const biologyLessonsSource = fs.readFileSync(path.join(ROOT, 'js', 'stem', 'biology-lessons.js'), 'utf8');
const lessonsPath = path.join(ROOT, 'js', 'stem', 'lessons-data.js');
const lessonsSource = fs.readFileSync(lessonsPath, 'utf8');
const lessonsCtx = vm.createContext({
  earthProfileAt: (depth, gradient) => {
    const nodes = lessonsCtx.__LESSONS_EXPORT__?.EARTH_PROFILE_NODES || [];
    const value = Math.max(0, Math.min(6371, Number(depth) || 0));
    let upper = nodes[0];
    let lower = nodes[nodes.length - 1];
    for (let i = 1; i < nodes.length; i++) {
      if (value <= nodes[i].depth) {
        upper = nodes[i - 1];
        lower = nodes[i];
        break;
      }
    }
    const mix = lower.depth === upper.depth ? 0 : (value - upper.depth) / (lower.depth - upper.depth);
    const shallowFactor = Math.min(value, 100) / 100;
    const baselineTemperature = upper.temperature + (lower.temperature - upper.temperature) * mix;
    return {
      temperature: Math.max(15, baselineTemperature + ((Number(gradient) || 25) - 25) * 35 * shallowFactor),
      pressure: upper.pressure + (lower.pressure - upper.pressure) * mix,
      density: upper.density + (lower.density - upper.density) * mix
    };
  }
});
vm.runInContext(
  `${physicsLessonsSource}
${biologyLessonsSource}
${lessonsSource}
;globalThis.__LESSONS_EXPORT__ = { SUBJECT_PREVIEWS, SUBJECT_LESSONS, EARTH_QUIZ, EARTH_PROFILE_NODES };`,
  lessonsCtx,
  { filename: 'js/stem/lessons-data.js' }
);

const { SUBJECT_PREVIEWS, SUBJECT_LESSONS, EARTH_QUIZ, EARTH_PROFILE_NODES } = lessonsCtx.__LESSONS_EXPORT__;
let pilotQuizCount = 0;

for (const subject of EXPECTED_SUBJECTS) {
  if (!SUBJECT_PREVIEWS?.[subject]?.title || !SUBJECT_PREVIEWS?.[subject]?.summary) {
    errors.push(`SUBJECT_PREVIEWS.${subject} is missing title or summary`);
  }
  const lessons = SUBJECT_LESSONS?.[subject];
  if (!Array.isArray(lessons)) {
    errors.push(`SUBJECT_LESSONS.${subject} is not an array`);
    continue;
  }
  if (lessons.length !== EXPECTED_LESSONS_PER_SUBJECT) {
    errors.push(`SUBJECT_LESSONS.${subject} expected ${EXPECTED_LESSONS_PER_SUBJECT} lessons, found ${lessons.length}`);
  }
  const seenIds = new Set();
  lessons.forEach((lesson, idx) => {
    const loc = `SUBJECT_LESSONS.${subject}[${idx}] (${lesson?.id || 'unknown'})`;
    if (typeof lesson?.id !== 'string' || lesson.id.trim() === '') {
      errors.push(`${loc}: missing id`);
    } else if (seenIds.has(lesson.id)) {
      errors.push(`${loc}: duplicate lesson id "${lesson.id}"`);
    } else {
      seenIds.add(lesson.id);
    }
    if (typeof lesson?.kind !== 'string' || lesson.kind.trim() === '') {
      errors.push(`${loc}: missing kind`);
    }
    if (typeof lesson?.duration !== 'number' || !Number.isFinite(lesson.duration) || lesson.duration <= 0) {
      errors.push(`${loc}: duration must be a positive finite number`);
    }
    assertLangArray(lesson?.title, `${loc}.title`);
    assertLangArray(lesson?.summary, `${loc}.summary`);
    assertLangArray(lesson?.explanation, `${loc}.explanation`);

    if (!Array.isArray(lesson?.params) || lesson.params.length === 0) {
      errors.push(`${loc}.params must be a non-empty array`);
    } else {
      const defaults = [];
      const mins = [];
      const maxs = [];
      lesson.params.forEach((param, pIdx) => {
        const pLoc = `${loc}.params[${pIdx}]`;
        assertLangArray(param?.label, `${pLoc}.label`);
        if (typeof param?.min !== 'number' || !Number.isFinite(param.min)) {
          errors.push(`${pLoc}.min must be a finite number`);
        }
        if (typeof param?.max !== 'number' || !Number.isFinite(param.max) || param.max <= param.min) {
          errors.push(`${pLoc}.max must be > min`);
        }
        if (typeof param?.step !== 'number' || !Number.isFinite(param.step) || param.step <= 0) {
          errors.push(`${pLoc}.step must be > 0`);
        }
        if (typeof param?.value !== 'number' || !Number.isFinite(param.value) || param.value < param.min || param.value > param.max) {
          errors.push(`${pLoc}.value (${param?.value}) must be within [${param?.min}, ${param?.max}]`);
        }
        if (typeof param?.unit !== 'string') {
          errors.push(`${pLoc}.unit must be a string`);
        }
        if (!Number.isInteger(param?.digits) || param.digits < 0) {
          errors.push(`${pLoc}.digits must be a non-negative integer`);
        }
        defaults.push(param.value);
        mins.push(param.min);
        maxs.push(param.max);
      });

      if (!Array.isArray(lesson?.metrics) || lesson.metrics.length === 0) {
        errors.push(`${loc}.metrics must be a non-empty array`);
      } else {
        lesson.metrics.forEach((metric, mIdx) => {
          const mLoc = `${loc}.metrics[${mIdx}]`;
          assertLangArray(metric?.label, `${mLoc}.label`);
          if (typeof metric?.unit !== 'string') {
            errors.push(`${mLoc}.unit must be a string`);
          }
          if (!Number.isInteger(metric?.digits) || metric.digits < 0) {
            errors.push(`${mLoc}.digits must be a non-negative integer`);
          }
          if (typeof metric?.calc !== 'function') {
            errors.push(`${mLoc}.calc must be a function`);
          } else {
            for (const [tag, pVal, vec] of [
              ['default@0.5', 0.5, defaults],
              ['min@0', 0, mins],
              ['max@1', 1, maxs]
            ]) {
              try {
                const out = metric.calc(pVal, vec);
                if (typeof out !== 'number' || !Number.isFinite(out)) {
                  errors.push(`${mLoc}.calc(${tag}) returned non-finite value: ${out}`);
                }
              } catch (err) {
                errors.push(`${mLoc}.calc(${tag}) threw: ${err.message}`);
              }
            }
          }
        });
      }
    }
    if (lesson.quiz !== undefined) {
      validateQuizItems(lesson.quiz, `${loc}.quiz`, 2);
      pilotQuizCount += 1;
    }
  });
}

validateQuizItems(EARTH_QUIZ, 'EARTH_QUIZ');

if (!Array.isArray(EARTH_PROFILE_NODES) || EARTH_PROFILE_NODES.length < 2) {
  errors.push('EARTH_PROFILE_NODES must have at least 2 nodes');
} else {
  let prevDepth = -1;
  EARTH_PROFILE_NODES.forEach((node, i) => {
    for (const field of ['depth', 'temperature', 'pressure', 'density']) {
      if (typeof node?.[field] !== 'number' || !Number.isFinite(node[field])) {
        errors.push(`EARTH_PROFILE_NODES[${i}].${field} must be a finite number`);
      }
    }
    if (node.depth <= prevDepth) {
      errors.push(`EARTH_PROFILE_NODES[${i}].depth (${node.depth}) must be strictly increasing`);
    }
    prevDepth = node.depth;
  });
}

// 2. Validate chemistry/data.js + math-utils.js + reactions.js
const mathUtilsSource = fs.readFileSync(path.join(ROOT, 'js', 'core', 'math-utils.js'), 'utf8');
const chemDataSource = fs.readFileSync(path.join(ROOT, 'js', 'chemistry', 'data.js'), 'utf8');
const reactionsSource = fs.readFileSync(path.join(ROOT, 'js', 'chemistry', 'reactions.js'), 'utf8');

const chemCtx = vm.createContext({
  window: {},
  document: { getElementById: () => null },
  tx: (v) => String(v ?? ''),
  localizeHtml: (v) => String(v ?? '')
});

vm.runInContext(
  `${mathUtilsSource}
${chemDataSource}
${reactionsSource}
;globalThis.__CHEM_EXPORT__ = { chemicals, ghsInfo, CHEM, resolvePair };`,
  chemCtx,
  { filename: 'js/chemistry/bundle' }
);

const { chemicals, ghsInfo, CHEM, resolvePair } = chemCtx.__CHEM_EXPORT__;

if (!Array.isArray(chemicals) || chemicals.length === 0) {
  errors.push('chemicals must be a non-empty array');
} else {
  const validGhs = new Set(Object.keys(ghsInfo || {}));
  const seenChemIds = new Set();
  chemicals.forEach((c, idx) => {
    const loc = `chemicals[${idx}] (${c?.id || 'unknown'})`;
    if (typeof c?.id !== 'string' || c.id.trim() === '') {
      errors.push(`${loc}: missing id`);
    } else if (seenChemIds.has(c.id)) {
      errors.push(`${loc}: duplicate chemical id "${c.id}"`);
    } else {
      seenChemIds.add(c.id);
    }
    for (const field of ['name', 'formula', 'group', 'state', 'color']) {
      if (typeof c?.[field] !== 'string' || c[field].trim() === '') {
        errors.push(`${loc}: missing or empty "${field}"`);
      }
    }
    if (typeof c?.ph !== 'number' || !Number.isFinite(c.ph) || c.ph < 0 || c.ph > 14) {
      errors.push(`${loc}: invalid ph (${c?.ph})`);
    }
    if (!Array.isArray(c?.ghs)) {
      errors.push(`${loc}: ghs must be an array`);
    } else {
      c.ghs.forEach((g) => {
        if (!validGhs.has(g)) {
          errors.push(`${loc}: unknown GHS tag "${g}"`);
        }
      });
    }
  });
}

if (typeof resolvePair !== 'function') {
  errors.push('resolvePair is not a function');
} else {
  // Smoke check a few representative pairs
  const samplePairs = [
    ['hcl', 'naoh'],
    ['h2so4d', 'naoh'],
    ['water', 'cao']
  ];
  for (const [aId, bId] of samplePairs) {
    if (CHEM[aId] && CHEM[bId]) {
      try {
        const res = resolvePair(CHEM[aId], CHEM[bId]);
        if (!res || typeof res !== 'object') {
          errors.push(`resolvePair(${aId}, ${bId}) returned invalid result`);
        }
      } catch (err) {
        errors.push(`resolvePair(${aId}, ${bId}) threw: ${err.message}`);
      }
    }
  }
}

if (errors.length > 0) {
  console.error(`Schema validation failed with ${errors.length} error(s):`);
  for (const err of errors.slice(0, 50)) {
    console.error(`  - ${err}`);
  }
  if (errors.length > 50) {
    console.error(`  ... and ${errors.length - 50} more`);
  }
  process.exit(1);
}

const totalLessons = EXPECTED_SUBJECTS.reduce((sum, s) => sum + SUBJECT_LESSONS[s].length, 0);
console.log(
  `Schema validation passed: ${EXPECTED_SUBJECTS.length} STEM subjects (${totalLessons} lessons, ${pilotQuizCount} pilot quizzes + EARTH_QUIZ ${EARTH_QUIZ.length} items), ${chemicals.length} chemicals.`
);
