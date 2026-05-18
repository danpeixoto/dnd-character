// === CONSTANTS ===
const STORAGE_KEY = 'dnd-character-sheet-v1';
const THEME_KEY = 'dnd-theme';

const ABILITIES = ['str', 'dex', 'con', 'int', 'wis', 'cha'];
const ABILITY_LABELS = {
  str: 'Força', dex: 'Destreza', con: 'Constituição',
  int: 'Inteligência', wis: 'Sabedoria', cha: 'Carisma',
};

const SKILLS = [
  { id: 'acrobatics', name: 'Acrobacia', attr: 'dex' },
  { id: 'arcana', name: 'Arcanismo', attr: 'int' },
  { id: 'athletics', name: 'Atletismo', attr: 'str' },
  { id: 'performance', name: 'Atuação', attr: 'cha' },
  { id: 'deception', name: 'Enganação', attr: 'cha' },
  { id: 'stealth', name: 'Furtividade', attr: 'dex' },
  { id: 'history', name: 'História', attr: 'int' },
  { id: 'intimidation', name: 'Intimidação', attr: 'cha' },
  { id: 'insight', name: 'Intuição', attr: 'wis' },
  { id: 'investigation', name: 'Investigação', attr: 'int' },
  { id: 'animalHandling', name: 'Lidar com Animais', attr: 'wis' },
  { id: 'medicine', name: 'Medicina', attr: 'wis' },
  { id: 'nature', name: 'Natureza', attr: 'int' },
  { id: 'perception', name: 'Percepção', attr: 'wis' },
  { id: 'persuasion', name: 'Persuasão', attr: 'cha' },
  { id: 'sleightOfHand', name: 'Prestidigitação', attr: 'dex' },
  { id: 'religion', name: 'Religião', attr: 'int' },
  { id: 'survival', name: 'Sobrevivência', attr: 'wis' },
];

const SPELL_LEVELS = [
  { key: 'cantrips', label: 'Truques' },
  { key: 'level1', label: 'Nível 1' },
  { key: 'level2', label: 'Nível 2' },
  { key: 'level3', label: 'Nível 3' },
  { key: 'level4', label: 'Nível 4' },
  { key: 'level5', label: 'Nível 5' },
  { key: 'level6', label: 'Nível 6' },
  { key: 'level7', label: 'Nível 7' },
  { key: 'level8', label: 'Nível 8' },
  { key: 'level9', label: 'Nível 9' },
];

let characterState = createDefaultState();
let saveTimeout = null;
let diceModal = null;
let saveToast = null;

function createDefaultState() {
  const skills = {};
  SKILLS.forEach((s) => { skills[s.id] = false; });
  const savingThrows = {};
  ABILITIES.forEach((a) => { savingThrows[a] = false; });
  const abilities = {};
  ABILITIES.forEach((a) => { abilities[a] = 10; });
  const spells = { casterClass: '', ability: '', saveDC: '', attackBonus: '' };
  SPELL_LEVELS.forEach((l) => { spells[l.key] = []; });
  return {
    basics: { name: '', player: '', race: '', class: '', level: 1, background: '', alignment: '', xp: 0 },
    combat: { ac: '', initiative: '', speed: '', hpMax: '', hpCurrent: '', hpTemp: '', hitDice: '', inspiration: false },
    profBonus: { value: 2, manual: false },
    abilities, savingThrows, skills,
    deathSaves: { successes: [false, false, false], failures: [false, false, false] },
    attacks: [],
    currency: { cp: 0, sp: 0, ep: 0, gp: 0, pp: 0 },
    equipment: [],
    traits: { personality: '', ideals: '', bonds: '', flaws: '', raceFeatures: '', classFeatures: '', proficiencies: '', notes: '' },
    details: { age: '', height: '', weight: '', eyes: '', skin: '', hair: '', backstory: '', allies: '', treasure: '', additional: '' },
    spells,
  };
}

function generateId() {
  return crypto.randomUUID ? crypto.randomUUID() : 'id-' + Date.now() + '-' + Math.random().toString(36).slice(2);
}

function calculateModifier(score) {
  return Math.floor((Number(score) - 10) / 2);
}

function formatModifier(modifier) {
  return modifier >= 0 ? '+' + modifier : String(modifier);
}

function calculateProficiencyBonus(level) {
  const lvl = Math.max(1, Math.min(20, Number(level) || 1));
  return Math.ceil(lvl / 4) + 1;
}

function rollDie(sides) {
  return Math.floor(Math.random() * sides) + 1;
}

function getProfBonus() {
  return Number(characterState.profBonus.value) || 2;
}

function getAbilityModifier(ability) {
  return calculateModifier(characterState.abilities[ability] ?? 10);
}

function getSavingThrowBonus(ability) {
  return getAbilityModifier(ability) + (characterState.savingThrows[ability] ? getProfBonus() : 0);
}

function getSkillBonus(skillId) {
  const skill = SKILLS.find((s) => s.id === skillId);
  if (!skill) return 0;
  return getAbilityModifier(skill.attr) + (characterState.skills[skillId] ? getProfBonus() : 0);
}

function getPassivePerception() {
  return 10 + getSkillBonus('perception');
}

function recalculateAll() {
  const level = Number(characterState.basics.level) || 1;
  if (!characterState.profBonus.manual) {
    characterState.profBonus.value = calculateProficiencyBonus(level);
    const profInput = document.getElementById('prof-bonus');
    if (profInput) profInput.value = characterState.profBonus.value;
  }
  ABILITIES.forEach((a) => {
    const modEl = document.querySelector('[data-modifier="' + a + '"]');
    if (modEl) modEl.textContent = formatModifier(getAbilityModifier(a));
    const saveEl = document.querySelector('[data-save-bonus="' + a + '"]');
    if (saveEl) saveEl.textContent = formatModifier(getSavingThrowBonus(a));
  });
  SKILLS.forEach((s) => {
    const el = document.querySelector('[data-skill-bonus="' + s.id + '"]');
    if (el) el.textContent = formatModifier(getSkillBonus(s.id));
  });
  const passiveEl = document.getElementById('passivePerception');
  if (passiveEl) passiveEl.textContent = getPassivePerception();
}

function getNestedValue(obj, path) {
  return path.split('.').reduce((o, k) => (o != null ? o[k] : undefined), obj);
}

function setNestedValue(obj, path, value) {
  const keys = path.split('.');
  let current = obj;
  for (let i = 0; i < keys.length - 1; i++) {
    if (current[keys[i]] == null) current[keys[i]] = {};
    current = current[keys[i]];
  }
  current[keys[keys.length - 1]] = value;
}

function collectFromDOM() {
  document.querySelectorAll('[data-field]').forEach((el) => {
    let value;
    if (el.type === 'checkbox') value = el.checked;
    else if (el.type === 'number') value = el.value === '' ? '' : Number(el.value);
    else value = el.value;
    setNestedValue(characterState, el.dataset.field, value);
  });
  collectDeathSaves();
  collectDynamicListsFromDOM();
}

function applyFieldToDOM(el, value) {
  if (el.type === 'checkbox') el.checked = Boolean(value);
  else el.value = value ?? '';
}

function applyStateToDOM() {
  document.querySelectorAll('[data-field]').forEach((el) => {
    applyFieldToDOM(el, getNestedValue(characterState, el.dataset.field));
  });
  applyDeathSaves();
  renderAbilities();
  renderSavingThrows();
  renderSkills();
  renderDynamicLists();
  recalculateAll();
}

function collectDeathSaves() {
  const successes = [], failures = [];
  document.querySelectorAll('#deathSuccesses .death-circle').forEach((cb, i) => { successes[i] = cb.checked; });
  document.querySelectorAll('#deathFailures .death-circle').forEach((cb, i) => { failures[i] = cb.checked; });
  characterState.deathSaves = { successes, failures };
}

function applyDeathSaves() {
  const { successes, failures } = characterState.deathSaves;
  document.querySelectorAll('#deathSuccesses .death-circle').forEach((cb, i) => { cb.checked = successes[i] ?? false; });
  document.querySelectorAll('#deathFailures .death-circle').forEach((cb, i) => { cb.checked = failures[i] ?? false; });
}

function collectDynamicListsFromDOM() {
  characterState.attacks = [];
  document.querySelectorAll('#attacksTable tr[data-attack-id]').forEach((row) => {
    characterState.attacks.push({
      id: row.dataset.attackId,
      name: row.querySelector('[data-attack="name"]')?.value ?? '',
      bonus: row.querySelector('[data-attack="bonus"]')?.value ?? '',
      damage: row.querySelector('[data-attack="damage"]')?.value ?? '',
      type: row.querySelector('[data-attack="type"]')?.value ?? '',
      notes: row.querySelector('[data-attack="notes"]')?.value ?? '',
    });
  });
  characterState.equipment = [];
  document.querySelectorAll('#equipmentList .equipment-item').forEach((item) => {
    characterState.equipment.push({
      id: item.dataset.itemId,
      name: item.querySelector('[data-item="name"]')?.value ?? '',
      qty: item.querySelector('[data-item="qty"]')?.value ?? '',
      weight: item.querySelector('[data-item="weight"]')?.value ?? '',
      description: item.querySelector('[data-item="description"]')?.value ?? '',
    });
  });
  SPELL_LEVELS.forEach(({ key }) => {
    characterState.spells[key] = [];
    const container = document.getElementById('spells-' + key);
    if (!container) return;
    container.querySelectorAll('.spell-row').forEach((row) => {
      characterState.spells[key].push({
        id: row.dataset.spellId,
        name: row.querySelector('[data-spell="name"]')?.value ?? '',
        prepared: row.querySelector('[data-spell="prepared"]')?.checked ?? false,
        description: row.querySelector('[data-spell="description"]')?.value ?? '',
      });
    });
  });
}

function renderAbilities() {
  const grid = document.getElementById('abilitiesGrid');
  if (!grid) return;
  grid.innerHTML = ABILITIES.map((ability) => {
    const val = characterState.abilities[ability] ?? 10;
    const label = ABILITY_LABELS[ability];
    return (
      '<div class="col-4 ability-box">' +
      '<div class="ability-card">' +
      '<span class="ability-label">' + label + '</span>' +
      '<div class="ability-score-wrap">' +
      '<input type="number" class="ability-score" data-field="abilities.' + ability + '" ' +
      'data-ability="' + ability + '" min="1" max="30" value="' + val + '" aria-label="' + label + '">' +
      '</div>' +
      '<span class="ability-modifier" data-modifier="' + ability + '">+0</span>' +
      '</div></div>'
    );
  }).join('');
}

function renderSavingThrows() {
  const list = document.getElementById('savingThrowsList');
  if (!list) return;
  list.innerHTML = ABILITIES.map((ability) => {
    const checked = characterState.savingThrows[ability] ? ' checked' : '';
    return (
      '<div class="save-row">' +
      '<input type="checkbox" class="prof-check" data-field="savingThrows.' + ability + '" id="save-' + ability + '"' + checked + '>' +
      '<label for="save-' + ability + '">' + ABILITY_LABELS[ability] + '</label>' +
      '<span class="bonus" data-save-bonus="' + ability + '">+0</span>' +
      '</div>'
    );
  }).join('');
}

function renderSkills() {
  const list = document.getElementById('skillsList');
  if (!list) return;
  list.innerHTML = SKILLS.map((skill) => {
    const checked = characterState.skills[skill.id] ? ' checked' : '';
    return (
      '<div class="skill-row">' +
      '<input type="checkbox" class="prof-check" data-field="skills.' + skill.id + '" id="skill-' + skill.id + '"' + checked + '>' +
      '<label for="skill-' + skill.id + '">' + skill.name + '</label>' +
      '<span class="bonus" data-skill-bonus="' + skill.id + '">+0</span>' +
      '</div>'
    );
  }).join('');
}

function renderDeathSaves() {
  const succ = document.getElementById('deathSuccesses');
  const fail = document.getElementById('deathFailures');
  if (!succ || !fail) return;
  succ.innerHTML = [0, 1, 2].map((i) =>
    '<input type="checkbox" class="death-circle" aria-label="Sucesso ' + (i + 1) + '">'
  ).join('');
  fail.innerHTML = [0, 1, 2].map((i) =>
    '<input type="checkbox" class="death-circle" aria-label="Falha ' + (i + 1) + '">'
  ).join('');
}

function renderSpellLevels() {
  const container = document.getElementById('spellLevelsContainer');
  if (!container) return;
  container.innerHTML = SPELL_LEVELS.map(({ key, label }) =>
    '<motion class="col-md-6 col-lg-4"><motion class="spell-level-block">' +
    '<motion class="d-flex justify-content-between align-items-center mb-2">' +
    '<h3 class="spell-level-title mb-0">' + label + '</h3>' +
    '<button type="button" class="btn btn-sm btn-outline-primary btn-add-spell" data-level="' + key + '">+ Magia</button>' +
    '</motion><motion id="spells-' + key + '"></motion></motion></motion>'
  ).join('').replace(/motion/g, 'div');
}

function renderAttackRow(attack) {
  const tr = document.createElement('tr');
  tr.dataset.attackId = attack.id;
  tr.innerHTML =
    '<td><input class="form-control form-control-sm" data-attack="name" value="' + esc(attack.name) + '"></td>' +
    '<td><input class="form-control form-control-sm" data-attack="bonus" value="' + esc(attack.bonus) + '"></td>' +
    '<td><input class="form-control form-control-sm" data-attack="damage" value="' + esc(attack.damage) + '"></td>' +
    '<td><input class="form-control form-control-sm" data-attack="type" value="' + esc(attack.type) + '"></td>' +
    '<td><input class="form-control form-control-sm" data-attack="notes" value="' + esc(attack.notes) + '"></td>' +
    '<td><button type="button" class="btn btn-sm btn-outline-danger btn-remove" data-remove="attack">×</button></td>';
  return tr;
}

function renderEquipmentItem(item) {
  const el = document.createElement('div');
  el.className = 'equipment-item';
  el.dataset.itemId = item.id;
  el.innerHTML = (
    '<motion class="row g-1 align-items-center">' +
    '<motion class="col-5"><input class="form-control form-control-sm" data-item="name" placeholder="Nome" value="' + esc(item.name) + '"></motion>' +
    '<motion class="col-2"><input class="form-control form-control-sm" data-item="qty" placeholder="Qtd" value="' + esc(item.qty) + '"></motion>' +
    '<motion class="col-2"><input class="form-control form-control-sm" data-item="weight" placeholder="Peso" value="' + esc(item.weight) + '"></motion>' +
    '<motion class="col-2"><button type="button" class="btn btn-sm btn-outline-danger btn-remove w-100" data-remove="item">×</button></motion>' +
    '</motion>' +
    '<input class="form-control form-control-sm mt-1" data-item="description" placeholder="Descrição" value="' + esc(item.description) + '">'
  ).replace(/motion/g, 'div');
  return el;
}

function renderSpellRow(spell) {
  const el = document.createElement('div');
  el.className = 'spell-row';
  el.dataset.spellId = spell.id;
  const prep = spell.prepared ? ' checked' : '';
  el.innerHTML =
    '<input type="checkbox" class="spell-prepared" data-spell="prepared" title="Preparada"' + prep + '>' +
    '<input type="text" class="form-control form-control-sm" data-spell="name" placeholder="Nome" value="' + esc(spell.name) + '">' +
    '<button type="button" class="btn btn-sm btn-outline-danger btn-remove" data-remove="spell">×</button>' +
    '<input type="text" class="form-control form-control-sm mt-1 w-100" data-spell="description" placeholder="Descrição" value="' + esc(spell.description) + '">';
  return el;
}

function esc(str) {
  return String(str ?? '').replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');
}

function renderDynamicLists() {
  const attacksTable = document.getElementById('attacksTable');
  if (attacksTable) {
    attacksTable.innerHTML = '';
    characterState.attacks.forEach((a) => attacksTable.appendChild(renderAttackRow(a)));
  }
  const equipList = document.getElementById('equipmentList');
  if (equipList) {
    equipList.innerHTML = '';
    characterState.equipment.forEach((item) => equipList.appendChild(renderEquipmentItem(item)));
  }
  SPELL_LEVELS.forEach(({ key }) => {
    const container = document.getElementById('spells-' + key);
    if (!container) return;
    container.innerHTML = '';
    (characterState.spells[key] || []).forEach((spell) => container.appendChild(renderSpellRow(spell)));
  });
}

function addAttack() {
  characterState.attacks.push({ id: generateId(), name: '', bonus: '', damage: '', type: '', notes: '' });
  document.getElementById('attacksTable').appendChild(renderAttackRow(characterState.attacks[characterState.attacks.length - 1]));
  debouncedSave();
}

function addEquipmentItem() {
  characterState.equipment.push({ id: generateId(), name: '', qty: '', weight: '', description: '' });
  document.getElementById('equipmentList').appendChild(renderEquipmentItem(characterState.equipment[characterState.equipment.length - 1]));
  debouncedSave();
}

function addSpell(levelKey) {
  if (!characterState.spells[levelKey]) characterState.spells[levelKey] = [];
  const spell = { id: generateId(), name: '', prepared: false, description: '' };
  characterState.spells[levelKey].push(spell);
  document.getElementById('spells-' + levelKey).appendChild(renderSpellRow(spell));
  debouncedSave();
}

function saveToStorage() {
  collectFromDOM();
  localStorage.setItem(STORAGE_KEY, JSON.stringify(characterState));
}

function loadFromStorage() {
  const raw = localStorage.getItem(STORAGE_KEY);
  if (!raw) return false;
  try {
    const data = JSON.parse(raw);
    characterState = deepMerge(createDefaultState(), data);
    return true;
  } catch (e) {
    console.error('Erro ao carregar ficha:', e);
    return false;
  }
}

function deepMerge(target, source) {
  const out = { ...target };
  for (const key of Object.keys(source)) {
    if (source[key] && typeof source[key] === 'object' && !Array.isArray(source[key])) {
      out[key] = deepMerge(target[key] || {}, source[key]);
    } else {
      out[key] = source[key];
    }
  }
  return out;
}

function debouncedSave() {
  clearTimeout(saveTimeout);
  saveTimeout = setTimeout(() => {
    collectFromDOM();
    localStorage.setItem(STORAGE_KEY, JSON.stringify(characterState));
  }, 300);
}

function clearSheet() {
  if (!confirm('Limpar toda a ficha? Esta ação não pode ser desfeita.')) return;
  localStorage.removeItem(STORAGE_KEY);
  characterState = createDefaultState();
  applyStateToDOM();
}

function showSaveToast() {
  if (saveToast) saveToast.show();
}

function exportJSON() {
  collectFromDOM();
  const name = (characterState.basics.name || 'personagem').replace(/\s+/g, '-');
  const date = new Date().toISOString().slice(0, 10);
  const blob = new Blob([JSON.stringify(characterState, null, 2)], { type: 'application/json' });
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = 'ficha-' + name + '-' + date + '.json';
  a.click();
  URL.revokeObjectURL(a.href);
}

function importJSON(file) {
  const reader = new FileReader();
  reader.onload = (e) => {
    try {
      const data = JSON.parse(e.target.result);
      if (!data.basics) throw new Error('JSON inválido');
      characterState = deepMerge(createDefaultState(), data);
      applyStateToDOM();
      saveToStorage();
      showSaveToast();
    } catch (err) {
      alert('Erro ao importar: ' + err.message);
    }
  };
  reader.readAsText(file);
}

function getExampleCharacter() {
  return {
    basics: {
      name: 'Kael Duskwood', player: 'Jogador Exemplo', race: 'Meio-Elfo', class: 'Bruxo',
      level: 3, background: 'Charlatão', alignment: 'Caótico Neutro', xp: 900,
    },
    combat: { ac: 13, initiative: '', speed: '9m', hpMax: 24, hpCurrent: 24, hpTemp: 0, hitDice: '3d8', inspiration: false },
    profBonus: { value: 2, manual: false },
    abilities: { str: 8, dex: 14, con: 13, int: 12, wis: 10, cha: 17 },
    savingThrows: { str: false, dex: false, con: false, int: false, wis: true, cha: true },
    skills: {
      acrobatics: false, arcana: true, athletics: false, performance: false, deception: true,
      stealth: false, history: false, intimidation: true, insight: false, investigation: false,
      animalHandling: false, medicine: false, nature: false, perception: false, persuasion: true,
      sleightOfHand: false, religion: false, survival: false,
    },
    deathSaves: { successes: [false, false, false], failures: [false, false, false] },
    attacks: [
      { id: generateId(), name: 'Rajada Mística', bonus: '+5', damage: '1d10', type: 'energia', notes: '' },
      { id: generateId(), name: 'Adaga', bonus: '+4', damage: '1d4+2', type: 'perfurante', notes: '' },
    ],
    currency: { cp: 0, sp: 5, ep: 0, gp: 15, pp: 0 },
    equipment: [
      { id: generateId(), name: 'Adaga', qty: '1', weight: '', description: '' },
      { id: generateId(), name: 'Cajado arcano', qty: '1', weight: '', description: '' },
      { id: generateId(), name: 'Roupas comuns', qty: '1', weight: '', description: '' },
      { id: generateId(), name: 'Kit de disfarce', qty: '1', weight: '', description: '' },
    ],
    traits: {
      personality: 'Sempre tenho uma mentira pronta para cada situação.',
      ideals: 'Liberdade. Ninguém deve controlar meu destino.',
      bonds: 'Devo um favor perigoso a uma entidade misteriosa.',
      flaws: 'Confio demais na minha própria lábia.',
      raceFeatures: '', classFeatures: '', proficiencies: '', notes: '',
    },
    details: { age: '', height: '', weight: '', eyes: '', skin: '', hair: '', backstory: '', allies: '', treasure: '', additional: '' },
    spells: {
      casterClass: 'Bruxo', ability: 'Carisma', saveDC: '13', attackBonus: '+5',
      cantrips: [
        { id: generateId(), name: 'Rajada Mística', prepared: false, description: '' },
        { id: generateId(), name: 'Mãos Mágicas', prepared: false, description: '' },
      ],
      level1: [
        { id: generateId(), name: 'Armadura de Agathys', prepared: false, description: '' },
        { id: generateId(), name: 'Bruxaria', prepared: false, description: '' },
      ],
      level2: [
        { id: generateId(), name: 'Escuridão', prepared: false, description: '' },
        { id: generateId(), name: 'Imobilizar Pessoa', prepared: false, description: '' },
      ],
      level3: [], level4: [], level5: [], level6: [], level7: [], level8: [], level9: [],
    },
  };
}

function loadExampleCharacter() {
  characterState = deepMerge(createDefaultState(), getExampleCharacter());
  applyStateToDOM();
  saveToStorage();
}

function parseDiceExpression(expr) {
  const cleaned = expr.trim().replace(/\s+/g, '');
  const match = cleaned.match(/^(\d+)d(\d+)([+-]\d+)?$/i);
  if (!match) return null;
  return {
    count: parseInt(match[1], 10),
    sides: parseInt(match[2], 10),
    modifier: match[3] ? parseInt(match[3], 10) : 0,
  };
}

function rollExpression(expr) {
  const parsed = parseDiceExpression(expr);
  if (!parsed || parsed.count < 1 || parsed.sides < 1) return null;
  const rolls = [];
  for (let i = 0; i < parsed.count; i++) rolls.push(rollDie(parsed.sides));
  const sum = rolls.reduce((a, b) => a + b, 0);
  const total = sum + parsed.modifier;
  return { rolls, modifier: parsed.modifier, total, sides: parsed.sides };
}

function displayDiceResult(main, detail) {
  const el = document.getElementById('diceResult');
  if (!el) return;
  el.innerHTML = '<span>' + main + '</span>' + (detail ? '<span class="dice-detail">' + detail + '</span>' : '');
}

function rollSingleDie(sides) {
  const result = rollDie(sides);
  displayDiceResult(result, 'd' + sides);
}

function rollManualExpression() {
  const expr = document.getElementById('diceExpression').value.trim();
  if (!expr) return;
  const result = rollExpression(expr);
  if (!result) {
    displayDiceResult('?', 'Expressão inválida. Ex: 2d6+3');
    return;
  }
  const modStr = result.modifier ? (result.modifier >= 0 ? ' + ' + result.modifier : ' - ' + Math.abs(result.modifier)) : '';
  const detail = 'd' + result.sides + ': [' + result.rolls.join(', ') + ']' + modStr + ' = ' + result.total;
  displayDiceResult(result.total, detail);
}

function loadTheme() {
  const theme = localStorage.getItem(THEME_KEY) || 'light';
  document.documentElement.setAttribute('data-theme', theme);
  updateThemeButton(theme);
}

function toggleTheme() {
  const current = document.documentElement.getAttribute('data-theme') || 'light';
  const next = current === 'dark' ? 'light' : 'dark';
  document.documentElement.setAttribute('data-theme', next);
  localStorage.setItem(THEME_KEY, next);
  updateThemeButton(next);
}

function updateThemeButton(theme) {
  const btn = document.getElementById('btnTheme');
  if (btn) btn.textContent = theme === 'dark' ? 'Modo claro' : 'Modo escuro';
}

function bindEvents() {
  document.body.addEventListener('input', (e) => {
    if (e.target.matches('[data-field], [data-attack], [data-item], [data-spell], .ability-score')) {
      if (e.target.id === 'prof-bonus') {
        collectFromDOM();
        const level = Number(characterState.basics.level) || 1;
        const calculated = calculateProficiencyBonus(level);
        characterState.profBonus.manual = Number(e.target.value) !== calculated;
      }
      if (e.target.dataset.ability || e.target.id === 'basics-level') {
        collectFromDOM();
        recalculateAll();
      }
      debouncedSave();
    }
  });

  document.body.addEventListener('change', (e) => {
    if (e.target.matches('[data-field], .death-circle, [data-attack], [data-item], [data-spell]')) {
      collectFromDOM();
      recalculateAll();
      debouncedSave();
    }
  });

  document.getElementById('btnSave').addEventListener('click', () => {
    saveToStorage();
    showSaveToast();
  });
  document.getElementById('btnClear').addEventListener('click', clearSheet);
  document.getElementById('btnExport').addEventListener('click', exportJSON);
  document.getElementById('btnImport').addEventListener('click', () => document.getElementById('importFile').click());
  document.getElementById('importFile').addEventListener('change', (e) => {
    if (e.target.files[0]) importJSON(e.target.files[0]);
    e.target.value = '';
  });
  document.getElementById('btnExample').addEventListener('click', () => {
    if (confirm('Substituir ficha atual pelo personagem exemplo?')) loadExampleCharacter();
  });
  document.getElementById('btnTheme').addEventListener('click', toggleTheme);
  document.getElementById('btnAddAttack').addEventListener('click', addAttack);
  document.getElementById('btnAddItem').addEventListener('click', addEquipmentItem);
  document.getElementById('btnOpenDice').addEventListener('click', () => diceModal.show());

  document.querySelectorAll('.dice-btn').forEach((btn) => {
    btn.addEventListener('click', () => rollSingleDie(parseInt(btn.dataset.sides, 10)));
  });
  document.getElementById('btnRollExpression').addEventListener('click', rollManualExpression);
  document.getElementById('diceExpression').addEventListener('keydown', (e) => {
    if (e.key === 'Enter') rollManualExpression();
  });

  document.body.addEventListener('click', (e) => {
    const removeBtn = e.target.closest('.btn-remove');
    if (removeBtn) {
      const row = removeBtn.closest('tr[data-attack-id]');
      const item = removeBtn.closest('.equipment-item');
      const spell = removeBtn.closest('.spell-row');
      if (row) {
        characterState.attacks = characterState.attacks.filter((a) => a.id !== row.dataset.attackId);
        row.remove();
      } else if (item) {
        characterState.equipment = characterState.equipment.filter((i) => i.id !== item.dataset.itemId);
        item.remove();
      } else if (spell) {
        const container = spell.parentElement;
        const levelKey = container.id.replace('spells-', '');
        characterState.spells[levelKey] = (characterState.spells[levelKey] || []).filter((s) => s.id !== spell.dataset.spellId);
        spell.remove();
      }
      debouncedSave();
    }
    const addSpellBtn = e.target.closest('.btn-add-spell');
    if (addSpellBtn) addSpell(addSpellBtn.dataset.level);
  });
}

function init() {
  renderDeathSaves();
  renderSpellLevels();
  loadTheme();

  const hasSave = loadFromStorage();
  if (hasSave) applyStateToDOM();
  else loadExampleCharacter();

  diceModal = new bootstrap.Modal(document.getElementById('diceModal'));
  saveToast = new bootstrap.Toast(document.getElementById('saveToast'));
  bindEvents();
}

document.addEventListener('DOMContentLoaded', init);
