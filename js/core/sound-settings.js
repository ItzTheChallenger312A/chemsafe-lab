'use strict';

  const state = {
    chemA: 'h2o',
    chemB: 'h2so4d',
    temperature: 'normal',
    catalyst: 'none',
    graphicsQuality: 'ultra',
    language: 'vi',
    view: 'front',
    studio: false,
    previewSubject: null,
    reaction: null,
    opening: null,
    openingLogged: new Set(),
    running: false,
    done: false,
    progress: 0,
    elapsedMs: 0,
    activeDuration: 0,
    startTs: 0,
    raf: 0,
    tickTimer: 0,
    tickToken: 0,
    level: 'idle',
    logged: new Set(),
    popFired: new Set(),
    scheduled: [],
    emergency: null,
    shownEmergency: false
  };

  const SOUND_KEY = 'omnilab_sound_v1';
  const LEGACY_SOUND_KEY = 'chemsafe_sound_v1';
  const SOUND_SETTINGS_KEY = 'omnilab_sound_categories_v1';
  const LEGACY_SOUND_SETTINGS_KEY = 'chemsafe_sound_categories_v1';
  const LANGUAGE_KEY = 'omnilab_language_v2';
  const LEGACY_LANGUAGE_KEY = 'chemsafe_language_v2';
  const VIEW_KEY = 'omnilab_view_v1';
  const LEGACY_VIEW_KEY = 'chemsafe_view_v1';
  const STUDIO_KEY = 'omnilab_studio_v1';
  const LEGACY_STUDIO_KEY = 'chemsafe_studio_v1';
  const sound = {
    ctx: null,
    master: null,
    enabled: true,
    categories: { ui: true, notify: true, effects: true },
    lastBubble: 0,
    lastLevelSound: 0,
    lastPour: 0,
    lastBoil: 0,
    lastExplosion: 0,
    lastRadiation: 0,
    lastGlass: 0,
    lastSizzle: 0,
    lastWhoosh: 0,
    init(){
      if (this.ctx){
        if (this.ctx.state === 'suspended' && this.ctx.resume) this.ctx.resume();
        return;
      }
      const Ctx = window.AudioContext || window.webkitAudioContext;
      if (!Ctx) return;
      this.ctx = new Ctx();
      this.master = this.ctx.createGain();
      this.limiter = this.ctx.createDynamicsCompressor();
      this.limiter.threshold.value = -14;
      this.limiter.knee.value = 14;
      this.limiter.ratio.value = 8;
      this.limiter.attack.value = 0.003;
      this.limiter.release.value = 0.22;
      this.master.gain.value = this.enabled ? 1 : 0;
      this.master.connect(this.limiter);
      this.limiter.connect(this.ctx.destination);
    },
    setEnabled(on){
      this.enabled = on;
      if (on) this.init();
      if (this.ctx && this.master){
        const now = this.ctx.currentTime;
        this.master.gain.cancelScheduledValues(now);
        this.master.gain.setTargetAtTime(on ? 1 : 0, now, 0.04);
        if (on && this.ctx.state === 'suspended' && this.ctx.resume) this.ctx.resume();
      }
    },
    setCategory(category, on){
      if (!(category in this.categories)) return;
      this.categories[category] = !!on;
      try {
        writeStorage(SOUND_SETTINGS_KEY, LEGACY_SOUND_SETTINGS_KEY, JSON.stringify(this.categories));
      } catch (e) { /* ignore */ }
    },
    tone(freq, dur, opt){
      if (!this.ctx || !this.enabled) return;
      const o = opt || {};
      if (!this.categories[o.category || 'effects']) return;
      const t0 = this.ctx.currentTime + (o.delay || 0);
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = o.type || 'sine';
      osc.frequency.setValueAtTime(Math.max(30, freq), t0);
      if (o.slide) osc.frequency.exponentialRampToValueAtTime(Math.max(30, freq + o.slide), t0 + dur);
      const peak = Math.max(0.0002, o.gain || 0.05);
      gain.gain.setValueAtTime(0.0001, t0);
      gain.gain.exponentialRampToValueAtTime(peak, t0 + 0.014);
      gain.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
      osc.connect(gain);
      gain.connect(this.master);
      osc.start(t0);
      osc.stop(t0 + dur + 0.03);
    },
    hiss(dur, opt){
      if (!this.ctx || !this.enabled) return;
      const o = opt || {};
      if (!this.categories[o.category || 'effects']) return;
      const t0 = this.ctx.currentTime + (o.delay || 0);
      const len = Math.max(1, Math.floor(this.ctx.sampleRate * dur));
      const buf = this.ctx.createBuffer(1, len, this.ctx.sampleRate);
      const data = buf.getChannelData(0);
      for (let i = 0; i < len; i++) data[i] = (Math.random() * 2 - 1) * (1 - i / len);
      const src = this.ctx.createBufferSource();
      src.buffer = buf;
      const filter = this.ctx.createBiquadFilter();
      filter.type = o.filter || 'lowpass';
      filter.Q.value = o.q || 0.7;
      const f0 = o.freq || 1500;
      filter.frequency.setValueAtTime(f0, t0);
      if (o.sweep) filter.frequency.exponentialRampToValueAtTime(Math.max(120, f0 + o.sweep), t0 + dur);
      const gain = this.ctx.createGain();
      const peak = Math.max(0.0002, o.gain || 0.03);
      const attack = Math.min(dur * 0.25, o.attack || 0.008);
      gain.gain.setValueAtTime(0.0001, t0);
      gain.gain.exponentialRampToValueAtTime(peak, t0 + attack);
      if (o.sustain && dur > attack * 2){
        gain.gain.setValueAtTime(peak * 0.82, t0 + dur * 0.68);
      }
      gain.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
      src.connect(filter);
      filter.connect(gain);
      gain.connect(this.master);
      src.start(t0);
      src.stop(t0 + dur + 0.02);
    },
    click(){ this.tone(640, 0.05, { gain: 0.06, type: 'triangle', slide: -160, category: 'ui' }); },
    start(noChange){
      if (!this.ctx || !this.enabled) return;
      if (noChange){
        this.tone(210, 0.15, { gain: 0.06, type: 'sine', category: 'notify' });
        return;
      }
      this.hiss(0.32, { gain: 0.09, freq: 950, sweep: -650, category: 'effects' });
      this.tone(340, 0.22, { gain: 0.07, type: 'sine', slide: 180, category: 'notify' });
      this.tone(520, 0.28, { gain: 0.045, type: 'sine', slide: 120, delay: 0.08, category: 'notify' });
    },
    bubble(strength){
      if (!this.ctx || !this.enabled || !(strength > 0.05)) return;
      const now = performance.now();
      if (now - this.lastBubble < 215 - Math.min(110, strength * 90)) return;
      this.lastBubble = now;
      if (Math.random() < 0.35) return;
      this.tone(300 + Math.random() * 420, 0.07, { gain: 0.018 + strength * 0.022, type: 'sine', slide: 140, category: 'effects' });
    },
    pour(duration){
      if (!this.ctx || !this.enabled || !this.categories.effects) return;
      const now = performance.now();
      if (now - this.lastPour < 500) return;
      this.lastPour = now;
      const dur = Math.max(0.35, Math.min(3.2, duration || 1.4));
      this.hiss(dur, { gain: 0.045, freq: 1850, sweep: -650, filter: 'bandpass', q: 0.65, attack: 0.035, sustain: true, category: 'effects' });
      for (let i = 0; i < 5; i++){
        this.tone(720 + Math.random() * 680, 0.055, {
          gain: 0.012 + Math.random() * 0.01,
          type: 'sine',
          slide: -260,
          delay: 0.08 + i * dur / 5,
          category: 'effects'
        });
      }
    },
    boil(strength){
      if (!this.ctx || !this.enabled || !this.categories.effects || !(strength > 0.12)) return;
      const now = performance.now();
      const gap = 520 - Math.min(300, strength * 280);
      if (now - this.lastBoil < gap) return;
      this.lastBoil = now;
      this.hiss(0.16, { gain: 0.018 + strength * 0.016, freq: 760, sweep: -420, filter: 'lowpass', category: 'effects' });
      this.tone(180 + Math.random() * 220, 0.11, { gain: 0.018 + strength * 0.018, type: 'sine', slide: 110, category: 'effects' });
      if (Math.random() > 0.45){
        this.tone(420 + Math.random() * 300, 0.065, { gain: 0.016, type: 'sine', slide: -180, delay: 0.07, category: 'effects' });
      }
    },
    explosion(strength){
      if (!this.ctx || !this.enabled || !this.categories.effects) return;
      const now = performance.now();
      if (now - this.lastExplosion < 1400) return;
      this.lastExplosion = now;
      const power = Math.max(0.35, Math.min(1, strength || 0.8));
      this.hiss(0.85, { gain: 0.13 * power, freq: 520, sweep: -390, filter: 'lowpass', attack: 0.004, category: 'effects' });
      this.tone(92, 0.72, { gain: 0.12 * power, type: 'sine', slide: -54, category: 'effects' });
      this.tone(180, 0.34, { gain: 0.055 * power, type: 'triangle', slide: -118, delay: 0.025, category: 'effects' });
    },
    radiation(){
      if (!this.ctx || !this.enabled || !this.categories.notify) return;
      const now = performance.now();
      if (now - this.lastRadiation < 1850) return;
      this.lastRadiation = now;
      this.tone(1240, 0.085, { gain: 0.07, type: 'sine', category: 'notify' });
      this.tone(980, 0.085, { gain: 0.065, type: 'sine', delay: 0.14, category: 'notify' });
    },
    glass(){
      if (!this.ctx || !this.enabled || !this.categories.effects) return;
      const now = performance.now();
      if (now - this.lastGlass < 450) return;
      this.lastGlass = now;
      this.tone(1760, 0.09, { gain: 0.026, type: 'sine', slide: -260, category: 'effects' });
      this.tone(2470, 0.065, { gain: 0.016, type: 'sine', slide: -300, delay: 0.018, category: 'effects' });
    },
    drop(){
      this.tone(1040, 0.085, { gain: 0.035, type: 'sine', slide: -720, category: 'effects' });
      this.hiss(0.045, { gain: 0.018, freq: 2400, filter: 'bandpass', q: 0.9, category: 'effects' });
    },
    sizzle(){
      if (!this.ctx || !this.enabled || !this.categories.effects) return;
      const now = performance.now();
      if (now - this.lastSizzle < 650) return;
      this.lastSizzle = now;
      this.hiss(0.32, { gain: 0.025, freq: 3200, sweep: -1700, filter: 'bandpass', q: 0.8, attack: 0.01, category: 'effects' });
    },
    whoosh(){
      if (!this.ctx || !this.enabled || !this.categories.effects) return;
      const now = performance.now();
      if (now - this.lastWhoosh < 900) return;
      this.lastWhoosh = now;
      this.hiss(0.42, { gain: 0.028, freq: 480, sweep: 1250, filter: 'bandpass', q: 0.55, attack: 0.03, sustain: true, category: 'effects' });
    },
    alert(level){
      if (!this.ctx || !this.enabled) return;
      const now = performance.now();
      if (now - this.lastLevelSound < 900) return;
      this.lastLevelSound = now;
      if (level === 'danger'){
        this.tone(880, 0.09, { gain: 0.085, type: 'triangle', category: 'notify' });
        this.tone(660, 0.09, { gain: 0.085, type: 'triangle', delay: 0.13, category: 'notify' });
        this.tone(880, 0.11, { gain: 0.095, type: 'triangle', delay: 0.26, category: 'notify' });
      } else if (level === 'warning'){
        this.tone(560, 0.09, { gain: 0.06, type: 'triangle', category: 'notify' });
        this.tone(560, 0.1, { gain: 0.06, type: 'triangle', delay: 0.16, category: 'notify' });
      }
    },
    pop(strength){
      this.tone(720 + Math.random() * 240, 0.09, { gain: 0.04 + (strength || 0) * 0.04, type: 'sine', slide: -520, category: 'effects' });
      this.hiss(0.05, { gain: 0.024, freq: 2200, category: 'effects' });
    },
    finish(noChange){
      if (!this.ctx || !this.enabled) return;
      if (noChange){
        this.tone(300, 0.2, { gain: 0.05, type: 'sine', slide: -60, category: 'notify' });
        return;
      }
      this.tone(523.25, 0.18, { gain: 0.065, type: 'sine', category: 'notify' });
      this.tone(659.25, 0.18, { gain: 0.065, type: 'sine', delay: 0.12, category: 'notify' });
      this.tone(783.99, 0.28, { gain: 0.075, type: 'sine', delay: 0.24, category: 'notify' });
    },
    emergency(ok){
      if (!this.ctx || !this.enabled) return;
      if (ok){
        this.tone(660, 0.1, { gain: 0.09, type: 'sine', category: 'notify' });
        this.tone(990, 0.16, { gain: 0.09, type: 'sine', delay: 0.11, category: 'notify' });
      } else {
        this.tone(220, 0.22, { gain: 0.08, type: 'triangle', slide: -60, category: 'notify' });
        this.tone(164, 0.24, { gain: 0.07, type: 'triangle', delay: 0.16, slide: -40, category: 'notify' });
      }
    }
  };
  sound.enabled = readMigratedStorage(SOUND_KEY, LEGACY_SOUND_KEY) !== 'off';
  try {
    const savedCategories = JSON.parse(readMigratedStorage(SOUND_SETTINGS_KEY, LEGACY_SOUND_SETTINGS_KEY) || 'null');
    if (savedCategories && typeof savedCategories === 'object') {
      Object.keys(sound.categories).forEach(category => {
        if (typeof savedCategories[category] === 'boolean') sound.categories[category] = savedCategories[category];
      });
    }
  } catch (e) { /* ignore */ }
  try {
    const savedLanguage = readMigratedStorage(LANGUAGE_KEY, LEGACY_LANGUAGE_KEY);
    if (LANG_INDEX[savedLanguage] != null) state.language = savedLanguage;
  } catch (e) { /* ignore */ }

  try {
    const savedView = readMigratedStorage(VIEW_KEY, LEGACY_VIEW_KEY);
    if (savedView === 'front' || savedView === 'top') {
      state.view = savedView;
    } else if (savedView === 'oblique') {
      state.view = 'front';
      writeStorage(VIEW_KEY, LEGACY_VIEW_KEY, state.view);
    }
  } catch (e) { /* ignore */ }
  state.studio = readMigratedStorage(STUDIO_KEY, LEGACY_STUDIO_KEY) === 'on';

  function syncSoundBtn(){
    if (!els.soundBtn) return;
    els.soundBtn.setAttribute('aria-pressed', sound.enabled ? 'true' : 'false');
    els.soundBtn.title = tx(sound.enabled ? 'Tắt âm thanh' : 'Bật âm thanh');
    els.soundBtn.setAttribute('aria-label', tx('Bật hoặc tắt âm thanh'));
    if (els.soundMasterLabel) setLocalizedText(els.soundMasterLabel, sound.enabled ? 'Tắt âm thanh' : 'Bật âm thanh');
  }

  function syncSoundControls(){
    if (els.soundUi) els.soundUi.checked = sound.categories.ui;
    if (els.soundNotify) els.soundNotify.checked = sound.categories.notify;
    if (els.soundEffects) els.soundEffects.checked = sound.categories.effects;
  }

  function closeSettingsPopover(){
    if (!els.settingsPopover) return;
    els.settingsPopover.hidden = true;
    els.settingsBtn?.setAttribute('aria-expanded', 'false');
  }

