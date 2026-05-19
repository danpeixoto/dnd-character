/**
 * Gerenciador de HP — equivalente a um hook de estado, desacoplado da UI.
 * Preparado para expansão: cura, dano crítico, testes de morte, resistências, buffs.
 */
const HpManager = (function () {
  let persistCallback = null;
  let elements = {};

  function getCombat() {
    return characterState.combat;
  }

  function parseHp(value) {
    const n = Number(value);
    return Number.isFinite(n) && n >= 0 ? n : 0;
  }

  function getMaxHp() {
    return parseHp(getCombat().hpMax);
  }

  function getCurrentHp() {
    const max = getMaxHp();
    const raw = getCombat().hpCurrent;
    if (raw === '' || raw == null) return max > 0 ? max : 0;
    return Math.min(parseHp(raw), max);
  }

  function getSnapshot() {
    const max = getMaxHp();
    const current = getCurrentHp();
    const percent = max > 0 ? Math.round((current / max) * 100) : 0;
    return {
      current,
      max,
      percent,
      isUnconscious: max > 0 && current === 0,
      ac: getCombat().ac,
      initiative: getCombat().initiative,
      speed: getCombat().speed,
    };
  }

  function syncCurrentToState(current) {
    const max = getMaxHp();
    const clamped = Math.min(Math.max(0, current), max);
    getCombat().hpCurrent = max > 0 || clamped > 0 ? clamped : '';
    return clamped;
  }

  function syncCurrentInput() {
    const input = document.getElementById('combat-hpCurrent');
    if (input) input.value = getCombat().hpCurrent;
  }

  function applyDamage(amount, options = {}) {
    const damage = parseHp(amount);
    if (damage <= 0) return { ok: false, reason: 'invalid_amount', ...getSnapshot() };

    const previous = getCurrentHp();
    const current = syncCurrentToState(Math.max(0, previous - damage));

    return {
      ok: true,
      type: 'damage',
      amount: damage,
      previous,
      current,
      ...getSnapshot(),
      critical: Boolean(options.critical),
    };
  }

  function applyHeal(amount) {
    const heal = parseHp(amount);
    if (heal <= 0) return { ok: false, reason: 'invalid_amount', ...getSnapshot() };

    const previous = getCurrentHp();
    const max = getMaxHp();
    const current = syncCurrentToState(Math.min(max, previous + heal));

    return {
      ok: true,
      type: 'heal',
      amount: heal,
      previous,
      current,
      ...getSnapshot(),
    };
  }

  function setCurrentHp(value) {
    const previous = getCurrentHp();
    const current = syncCurrentToState(value);
    syncCurrentInput();
    refreshUI();
    persistCallback?.();
    return { previous, current, ...getSnapshot() };
  }

  function clampCurrentToMax() {
    const max = getMaxHp();
    const current = getCurrentHp();
    if (current > max) setCurrentHp(max);
  }

  function refreshUI(result) {
    const snap = getSnapshot();
    const { current, max, percent, isUnconscious } = snap;

    if (elements.currentDisplay) elements.currentDisplay.textContent = current;
    if (elements.maxDisplay) elements.maxDisplay.textContent = max;
    if (elements.acDisplay) elements.acDisplay.textContent = formatStat(snap.ac);
    if (elements.initDisplay) elements.initDisplay.textContent = formatStat(snap.initiative);
    if (elements.speedDisplay) elements.speedDisplay.textContent = formatStat(snap.speed);

    const track = elements.panel?.querySelector('.hp-bar-track');
    if (track) {
      track.setAttribute('aria-valuenow', String(current));
      track.setAttribute('aria-valuemax', String(max));
    }

    if (elements.barFill) {
      elements.barFill.style.width = percent + '%';
      elements.barFill.classList.toggle('hp-bar-fill--unconscious', isUnconscious);
      elements.barFill.classList.toggle('hp-bar-fill--low', !isUnconscious && percent > 0 && percent <= 25);
      elements.barFill.classList.toggle('hp-bar-fill--mid', !isUnconscious && percent > 25 && percent <= 50);
    }

    if (elements.unconsciousAlert) {
      elements.unconsciousAlert.hidden = !isUnconscious;
    }

    if (elements.panel) {
      elements.panel.classList.toggle('combat-status--unconscious', isUnconscious);
    }

    if (result?.ok && result.type === 'damage') {
      flashDamageFeedback();
    } else if (result?.ok && result.type === 'heal') {
      flashHealFeedback();
    }
  }

  function formatStat(value) {
    if (value === '' || value == null) return '—';
    return String(value);
  }

  function flashDamageFeedback() {
    if (!elements.panel) return;
    elements.panel.classList.remove('combat-status--damage-flash');
    void elements.panel.offsetWidth;
    elements.panel.classList.add('combat-status--damage-flash');
    elements.panel.addEventListener(
      'animationend',
      () => elements.panel.classList.remove('combat-status--damage-flash'),
      { once: true },
    );
  }

  function flashHealFeedback() {
    if (!elements.panel) return;
    elements.panel.classList.remove('combat-status--heal-flash');
    void elements.panel.offsetWidth;
    elements.panel.classList.add('combat-status--heal-flash');
    elements.panel.addEventListener(
      'animationend',
      () => elements.panel.classList.remove('combat-status--heal-flash'),
      { once: true },
    );
  }

  function handleTakeDamage() {
    const input = document.getElementById('damageAmount');
    const result = applyDamage(input?.value ?? 0);
    if (!result.ok) return;
    syncCurrentInput();
    refreshUI(result);
    persistCallback?.();
    if (input) input.value = '';
  }

  function handleHeal() {
    const input = document.getElementById('healAmount');
    const result = applyHeal(input?.value ?? 0);
    if (!result.ok) return;
    syncCurrentInput();
    refreshUI(result);
    persistCallback?.();
    if (input) input.value = '';
  }

  function cacheElements() {
    elements = {
      panel: document.getElementById('combatStatusPanel'),
      barFill: document.getElementById('hpBarFill'),
      currentDisplay: document.getElementById('hpCurrentDisplay'),
      maxDisplay: document.getElementById('hpMaxDisplay'),
      acDisplay: document.getElementById('hpStatAc'),
      initDisplay: document.getElementById('hpStatInit'),
      speedDisplay: document.getElementById('hpStatSpeed'),
      unconsciousAlert: document.getElementById('combatUnconsciousAlert'),
    };
  }

  function bindControls() {
    document.getElementById('btnTakeDamage')?.addEventListener('click', handleTakeDamage);
    document.getElementById('btnHeal')?.addEventListener('click', handleHeal);

    document.getElementById('damageAmount')?.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') handleTakeDamage();
    });
    document.getElementById('healAmount')?.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') handleHeal();
    });

    const combatFieldMap = {
      'combat-hpMax': 'hpMax',
      'combat-hpCurrent': 'hpCurrent',
      'combat-ac': 'ac',
      'combat-initiative': 'initiative',
      'combat-speed': 'speed',
    };

    Object.keys(combatFieldMap).forEach((id) => {
      document.getElementById(id)?.addEventListener('input', (e) => {
        const el = e.target;
        const key = combatFieldMap[id];
        getCombat()[key] = el.type === 'number' && el.value !== '' ? Number(el.value) : el.value;
        clampCurrentToMax();
        refreshUI();
        persistCallback?.();
      });
    });
  }

  function init(options = {}) {
    persistCallback = options.onPersist ?? null;
    cacheElements();
    bindControls();
    clampCurrentToMax();
    refreshUI();
  }

  function syncFromState() {
    clampCurrentToMax();
    refreshUI();
  }

  return {
    init,
    syncFromState,
    getSnapshot,
    getMaxHp,
    getCurrentHp,
    setCurrentHp,
    applyDamage,
    applyHeal,
    clampCurrentToMax,
    refreshUI,
  };
})();
