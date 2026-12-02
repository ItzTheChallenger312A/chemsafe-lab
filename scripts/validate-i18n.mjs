import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';

const ROOT = process.cwd();
const i18nPath = path.join(ROOT, 'js', 'core', 'i18n.js');
const source = fs.readFileSync(i18nPath, 'utf8');

const context = {
  state: { language: 'vi' },
  document: {
    createElement: () => ({ innerHTML: '', content: {} }),
    createTreeWalker: () => ({ nextNode: () => false })
  },
  NodeFilter: { SHOW_TEXT: 4 }
};
vm.createContext(context);

// Expose top-level const/let declarations to context for inspection
const instrumented = `${source}
;globalThis.__I18N_EXPORT__ = {
  LANGUAGES,
  LANG_INDEX,
  TEXT,
  PHRASES,
  EMERGENCY_TEXT,
  DYNAMIC_TEXT_PATTERNS,
  getPhraseRegex,
  tx
};`;

vm.runInContext(instrumented, context, { filename: 'js/core/i18n.js' });

const {
  LANGUAGES,
  LANG_INDEX,
  TEXT,
  PHRASES,
  EMERGENCY_TEXT,
  DYNAMIC_TEXT_PATTERNS,
  getPhraseRegex,
  tx
} = context.__I18N_EXPORT__;

const errors = [];
const expectedLangs = ['vi', 'en', 'zh', 'ja', 'ko', 'fr'];

if (!Array.isArray(LANGUAGES) || LANGUAGES.length !== expectedLangs.length) {
  errors.push(`LANGUAGES must have ${expectedLangs.length} entries, found ${LANGUAGES?.length}`);
} else {
  expectedLangs.forEach((lang, idx) => {
    if (LANGUAGES[idx]?.id !== lang) {
      errors.push(`LANGUAGES[${idx}].id expected "${lang}", found "${LANGUAGES[idx]?.id}"`);
    }
    if (LANG_INDEX?.[lang] !== idx) {
      errors.push(`LANG_INDEX["${lang}"] expected ${idx}, found ${LANG_INDEX?.[lang]}`);
    }
  });
}

function validateDict(dictName, dict) {
  if (!dict || typeof dict !== 'object') {
    errors.push(`${dictName} is missing or not an object`);
    return 0;
  }
  const entries = Object.entries(dict);
  for (const [key, val] of entries) {
    if (!Array.isArray(val) || val.length !== expectedLangs.length) {
      errors.push(`${dictName}["${key.slice(0, 60)}"] must be an array of length ${expectedLangs.length}, got ${Array.isArray(val) ? val.length : typeof val}`);
      continue;
    }
    val.forEach((item, idx) => {
      if (typeof item !== 'string' || item.trim() === '') {
        errors.push(`${dictName}["${key.slice(0, 60)}"][${expectedLangs[idx]}] is empty or not a string`);
      }
    });
  }
  return entries.length;
}

const textCount = validateDict('TEXT', TEXT);
const phraseCount = validateDict('PHRASES', PHRASES);
const emergencyCount = validateDict('EMERGENCY_TEXT', EMERGENCY_TEXT);

const isRegExp = (val) => Object.prototype.toString.call(val) === '[object RegExp]';

if (!Array.isArray(DYNAMIC_TEXT_PATTERNS)) {
  errors.push('DYNAMIC_TEXT_PATTERNS must be an array');
} else {
  DYNAMIC_TEXT_PATTERNS.forEach((pat, i) => {
    if (!isRegExp(pat?.regex)) {
      errors.push(`DYNAMIC_TEXT_PATTERNS[${i}].regex is not a RegExp`);
    }
    if (!Array.isArray(pat?.values) || pat.values.length !== expectedLangs.length) {
      errors.push(`DYNAMIC_TEXT_PATTERNS[${i}].values must have length ${expectedLangs.length}`);
    } else {
      pat.values.forEach((v, idx) => {
        if (typeof v !== 'string' || v.trim() === '') {
          errors.push(`DYNAMIC_TEXT_PATTERNS[${i}].values[${expectedLangs[idx]}] is empty or not a string`);
        }
      });
    }
  });
}

try {
  const rx = getPhraseRegex();
  if (!isRegExp(rx)) {
    errors.push('getPhraseRegex() did not return a RegExp');
  }
} catch (err) {
  errors.push(`getPhraseRegex() threw: ${err.message}`);
}

// Sanity check tx() across all 6 languages
for (const lang of expectedLangs) {
  context.state.language = lang;
  const translated = tx('Trang chủ');
  if (typeof translated !== 'string' || translated.trim() === '') {
    errors.push(`tx("Trang chủ") failed for language "${lang}"`);
  }
}

if (errors.length > 0) {
  console.error(`i18n validation failed with ${errors.length} error(s):`);
  for (const err of errors.slice(0, 50)) {
    console.error(`  - ${err}`);
  }
  if (errors.length > 50) {
    console.error(`  ... and ${errors.length - 50} more`);
  }
  process.exit(1);
}

console.log(
  `i18n validation passed: ${LANGUAGES.length} languages, ${textCount} TEXT keys, ${phraseCount} PHRASES keys, ${emergencyCount} EMERGENCY_TEXT keys, ${DYNAMIC_TEXT_PATTERNS.length} dynamic patterns.`
);
