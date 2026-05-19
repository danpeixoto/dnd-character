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

const CREATOR_DRAFT_KEY = 'dnd-character-creator-draft-v1';
const STANDARD_ARRAY = [15, 14, 13, 12, 10, 8];
const POINT_BUY_COSTS = { 8: 0, 9: 1, 10: 2, 11: 3, 12: 4, 13: 5, 14: 7, 15: 9 };
const SPELL_ABILITY_MAP = {
  'Bardo': 'cha', 'Bruxo': 'cha', 'Clérigo': 'wis', 'Druida': 'wis',
  'Feiticeiro': 'cha', 'Mago': 'int', 'Paladino': 'cha', 'Patrulheiro': 'wis',
};
const SPELL_ABILITY_LABELS = {
  str: 'Força', dex: 'Destreza', con: 'Constituição',
  int: 'Inteligência', wis: 'Sabedoria', cha: 'Carisma',
};

const RACES_DATA = {
  'Anão': {
    description: 'Resistentes e teimosos, anões são mestres em combate e artesanato subterrâneo.',
    bonuses: { con: 2 },
    speed: '7,5m',
    languages: 'Comum, Anão',
  },
  'Elfo': {
    description: 'Graciosos e longevos, elfos possuem sentidos aguçados e afinidade com a magia.',
    bonuses: { dex: 2 },
    speed: '9m',
    languages: 'Comum, Élfico',
  },
  'Halfling': {
    description: 'Pequenos e sortudos, halflings são conhecidos por sua coragem e otimismo.',
    bonuses: { dex: 2 },
    speed: '7,5m',
    languages: 'Comum, Halfling',
  },
  'Humano': {
    description: 'Versáteis e ambiciosos, humanos se adaptam a qualquer papel.',
    bonuses: { str: 1, dex: 1, con: 1, int: 1, wis: 1, cha: 1 },
    speed: '9m',
    languages: 'Comum e mais um idioma à escolha',
    extraLanguage: true,
  },
  'Draconato': {
    description: 'Descendentes de dragões, draconatos possuem sopro elemental e escamas resistentes.',
    bonuses: { str: 2, cha: 1 },
    speed: '9m',
    languages: 'Comum, Dracônico',
  },
  'Gnomo': {
    description: 'Curiosos e inventivos, gnomos adoram descobertas e ilusões.',
    bonuses: { int: 2 },
    speed: '7,5m',
    languages: 'Comum, Gnômico',
  },
  'Meio-Elfo': {
    description: 'Carismáticos e adaptáveis, meio-elfos misturam herança humana e élfica.',
    bonuses: { cha: 2 },
    speed: '9m',
    languages: 'Comum, Élfico e mais um idioma à escolha',
    flexBonus: true,
    extraLanguage: true,
  },
  'Meio-Orc': {
    description: 'Ferozes e resistentes, meio-orcs combinam força orc com tenacidade humana.',
    bonuses: { str: 2, con: 1 },
    speed: '9m',
    languages: 'Comum, Orc',
  },
  'Tiefling': {
    description: 'Marcados por herança infernal, tieflings possuem resistência e magia sombria.',
    bonuses: { int: 1, cha: 2 },
    speed: '9m',
    languages: 'Comum, Infernal',
  },
};

const CLASSES_DATA = {
  'Bárbaro': {
    description: 'Guerreiro primitivo que canaliza fúria em combate devastador.',
    hitDie: 12,
    suggestedAbilities: 'Força, Constituição',
    savingThrows: ['str', 'con'],
    proficiencies: 'Armaduras leves e médias, escudos, armas simples e marciais',
    startingEquipment: ['Machado grande', 'Duas machadinhas', 'Pacote de explorador', '4 azagaias'],
    skillChoices: 2,
    isCaster: false,
    acNote: '10 + mod Destreza + mod Constituição (sem armadura)',
  },
  'Bardo': {
    description: 'Artista versátil que usa música e magia para inspirar aliados.',
    hitDie: 8,
    suggestedAbilities: 'Carisma, Destreza',
    savingThrows: ['dex', 'cha'],
    proficiencies: 'Armaduras leves, armas simples, instrumentos musicais',
    startingEquipment: ['Rapieira', 'Pacote de artista', 'Alaúde', 'Armadura de couro', 'Adaga'],
    skillChoices: 3,
    isCaster: true,
    spellAbility: 'cha',
    acNote: '11 + mod Destreza',
  },
  'Bruxo': {
    description: 'Conjurador que obtém poder de um patrono sobrenatural.',
    hitDie: 8,
    suggestedAbilities: 'Carisma, Constituição',
    savingThrows: ['wis', 'cha'],
    proficiencies: 'Armaduras leves, armas simples',
    startingEquipment: ['Besta leve', 'Pacote de estudioso', 'Armadura de couro', 'Adaga', 'Foco arcano'],
    skillChoices: 2,
    isCaster: true,
    spellAbility: 'cha',
    acNote: '11 + mod Destreza',
  },
  'Clérigo': {
    description: 'Campeão divino que canaliza magia sagrada em nome de uma divindade.',
    hitDie: 8,
    suggestedAbilities: 'Sabedoria, Constituição',
    savingThrows: ['wis', 'cha'],
    proficiencies: 'Armaduras leves e médias, escudos, armas simples',
    startingEquipment: ['Maça', 'Brunea', 'Escudo', 'Símbolo sagrado', 'Pacote de sacerdote'],
    skillChoices: 2,
    isCaster: true,
    spellAbility: 'wis',
    acNote: '14 + mod Destreza (máx. 2) + 2 de escudo',
  },
  'Druida': {
    description: 'Guardião da natureza que usa magia primal e formas animais.',
    hitDie: 8,
    suggestedAbilities: 'Sabedoria, Constituição',
    savingThrows: ['int', 'wis'],
    proficiencies: 'Armaduras leves e médias (não metal), escudos, clavas, adagas, dardos, fundas, cimitarras, lanças, maças, bordões',
    startingEquipment: ['Escudo de madeira', 'Cimitarra', 'Armadura de couro', 'Pacote de explorador', 'Foco druídico'],
    skillChoices: 2,
    isCaster: true,
    spellAbility: 'wis',
    acNote: '11 + mod Destreza + 2 de escudo',
  },
  'Feiticeiro': {
    description: 'Conjurador com magia inata que molda a realidade por força de vontade.',
    hitDie: 6,
    suggestedAbilities: 'Carisma, Constituição',
    savingThrows: ['con', 'cha'],
    proficiencies: 'Adagas, dardos, fundas, bordões, bestas leves',
    startingEquipment: ['Besta leve', 'Foco arcano', 'Pacote de explorador', 'Duas adagas'],
    skillChoices: 2,
    isCaster: true,
    spellAbility: 'cha',
    acNote: '10 + mod Destreza',
  },
  'Guerreiro': {
    description: 'Mestre do combate armado, versátil em qualquer campo de batalha.',
    hitDie: 10,
    suggestedAbilities: 'Força ou Destreza, Constituição',
    savingThrows: ['str', 'con'],
    proficiencies: 'Todas as armaduras, escudos, armas simples e marciais',
    startingEquipment: ['Cota de malha', 'Espada longa', 'Escudo', 'Besta leve', 'Pacote de aventureiro'],
    skillChoices: 2,
    isCaster: false,
    acNote: '16 com cota de malha, ou 18 com cota de malha e escudo',
  },
  'Ladino': {
    description: 'Especialista em furtividade, perícia e ataques precisos.',
    hitDie: 8,
    suggestedAbilities: 'Destreza, Inteligência ou Carisma',
    savingThrows: ['dex', 'int'],
    proficiencies: 'Armaduras leves, armas simples, bestas de mão, espadas longas, rapieiras, espadas curtas',
    startingEquipment: ['Rapieira', 'Arco curto', 'Pacote de assaltante', 'Armadura de couro', 'Duas adagas', 'Ferramentas de ladrão'],
    skillChoices: 4,
    isCaster: false,
    acNote: '11 + mod Destreza',
  },
  'Mago': {
    description: 'Estudioso da magia arcana que domina feitiços através de estudo rigoroso.',
    hitDie: 6,
    suggestedAbilities: 'Inteligência, Constituição',
    savingThrows: ['int', 'wis'],
    proficiencies: 'Adagas, dardos, fundas, bordões, bestas leves',
    startingEquipment: ['Bordão', 'Foco arcano', 'Pacote de estudioso', 'Grimório'],
    skillChoices: 2,
    isCaster: true,
    spellAbility: 'int',
    acNote: '10 + mod Destreza',
  },
  'Monge': {
    description: 'Artista marcial que canaliza energia ki para golpes sobrenaturais.',
    hitDie: 8,
    suggestedAbilities: 'Destreza, Sabedoria',
    savingThrows: ['str', 'dex'],
    proficiencies: 'Armas simples, espadas curtas',
    startingEquipment: ['Espada curta', 'Pacote de explorador', '10 dardos'],
    skillChoices: 2,
    isCaster: false,
    acNote: '10 + mod Destreza + mod Sabedoria',
  },
  'Paladino': {
    description: 'Guerreiro sagrado vinculado a um juramento de justiça e honra.',
    hitDie: 10,
    suggestedAbilities: 'Força, Carisma',
    savingThrows: ['wis', 'cha'],
    proficiencies: 'Todas as armaduras, escudos, armas simples e marciais',
    startingEquipment: ['Espada longa', 'Escudo', '5 azagaias', 'Pacote de sacerdote', 'Cota de malha', 'Símbolo sagrado'],
    skillChoices: 2,
    isCaster: true,
    spellAbility: 'cha',
    acNote: '16 com cota de malha, ou 18 com cota de malha e escudo',
  },
  'Patrulheiro': {
    description: 'Caçador que protege a natureza com arco, lâmina e magia primal.',
    hitDie: 10,
    suggestedAbilities: 'Destreza, Sabedoria',
    savingThrows: ['str', 'dex'],
    proficiencies: 'Armaduras leves e médias, escudos, armas simples e marciais',
    startingEquipment: ['Corselete de couro', 'Duas espadas curtas', 'Arco longo', 'Pacote de explorador'],
    skillChoices: 2,
    isCaster: true,
    spellAbility: 'wis',
    acNote: '11 + mod Destreza',
  },
};

const CREATOR_STEP_LABELS = [
  'Identidade', 'Raça', 'Classe', 'Atributos', 'Combate', 'Equipamento', 'Revisão',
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

function roll4d6DropLowest() {
  const rolls = [];
  for (let i = 0; i < 4; i++) rolls.push(rollDie(6));
  const sorted = [...rolls].sort((a, b) => a - b);
  const dropped = sorted[0];
  const total = sorted.slice(1).reduce((a, b) => a + b, 0);
  return { rolls, dropped, total };
}

function calculateHpAtLevelOne(className, constitutionModifier) {
  const cls = CLASSES_DATA[className];
  if (!cls) return 0;
  return cls.hitDie + constitutionModifier;
}

function calculateInitiative(dexterityModifier) {
  return formatModifier(dexterityModifier);
}

function calculatePassivePerception(perceptionBonus) {
  return 10 + perceptionBonus;
}

function calculateSpellSaveDc(className, proficiencyBonus, abilityModifiers) {
  const cls = CLASSES_DATA[className];
  if (!cls || !cls.isCaster) return null;
  const attr = cls.spellAbility || SPELL_ABILITY_MAP[className];
  if (!attr) return null;
  return 8 + proficiencyBonus + (abilityModifiers[attr] ?? 0);
}

function calculateSpellAttackBonus(className, proficiencyBonus, abilityModifiers) {
  const cls = CLASSES_DATA[className];
  if (!cls || !cls.isCaster) return null;
  const attr = cls.spellAbility || SPELL_ABILITY_MAP[className];
  if (!attr) return null;
  return proficiencyBonus + (abilityModifiers[attr] ?? 0);
}

function calculateSuggestedArmorClass(className, abilityModifiers) {
  const cls = CLASSES_DATA[className];
  if (!cls) return 10;
  const dex = abilityModifiers.dex ?? 0;
  const con = abilityModifiers.con ?? 0;
  const wis = abilityModifiers.wis ?? 0;
  switch (className) {
    case 'Bárbaro':
      return 10 + dex + con;
    case 'Bardo':
    case 'Bruxo':
    case 'Ladino':
    case 'Patrulheiro':
      return 11 + dex;
    case 'Clérigo':
      return 14 + Math.min(dex, 2) + 2;
    case 'Druida':
      return 11 + dex + 2;
    case 'Feiticeiro':
    case 'Mago':
      return 10 + dex;
    case 'Guerreiro':
    case 'Paladino':
      return 18;
    case 'Monge':
      return 10 + dex + wis;
    default:
      return 10 + dex;
  }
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

function saveToStorage(skipCollect) {
  if (!skipCollect) collectFromDOM();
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

function showSaveToast(message) {
  const body = document.querySelector('#saveToast .toast-body');
  if (body) body.textContent = message || 'Ficha salva';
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

// === PDF EXPORT ===
function slugifyFilename(name) {
  const slug = String(name || '')
    .trim()
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
  return slug || 'personagem';
}

function getPdfFilename() {
  const name = (characterState.basics.name || '').trim();
  if (!name) return 'ficha-personagem.pdf';
  return 'ficha-' + slugifyFilename(name) + '.pdf';
}

function formatPdfValue(val, fallback) {
  if (val === null || val === undefined || val === '') return fallback ?? '—';
  return val;
}

function getSheetRacialBonuses(raceName) {
  const bonuses = {};
  ABILITIES.forEach((a) => { bonuses[a] = 0; });
  const race = RACES_DATA[raceName];
  if (!race) return bonuses;
  Object.entries(race.bonuses || {}).forEach(([a, v]) => {
    bonuses[a] = v;
  });
  return bonuses;
}

function getProfBonusFromData(data) {
  return Number(data.profBonus?.value) || 2;
}

function getAbilityModifierFromData(data, ability) {
  return calculateModifier(data.abilities?.[ability] ?? 10);
}

function getSavingThrowBonusFromData(data, ability) {
  return getAbilityModifierFromData(data, ability)
    + (data.savingThrows?.[ability] ? getProfBonusFromData(data) : 0);
}

function getSkillBonusFromData(data, skillId) {
  const skill = SKILLS.find((s) => s.id === skillId);
  if (!skill) return 0;
  return getAbilityModifierFromData(data, skill.attr)
    + (data.skills?.[skillId] ? getProfBonusFromData(data) : 0);
}

function getPassivePerceptionFromData(data) {
  return 10 + getSkillBonusFromData(data, 'perception');
}

function hasAnySpells(data) {
  const spells = data.spells || {};
  if ((spells.casterClass || '').trim()) return true;
  if ((spells.ability || '').trim()) return true;
  if ((spells.saveDC || '').toString().trim()) return true;
  if ((spells.attackBonus || '').toString().trim()) return true;
  return SPELL_LEVELS.some(({ key }) => (spells[key] || []).some((s) => (s.name || '').trim()));
}

function getPdfSpellStats(data) {
  const prof = getProfBonusFromData(data);
  const mods = {};
  ABILITIES.forEach((a) => { mods[a] = getAbilityModifierFromData(data, a); });
  const className = data.basics?.class || '';
  let saveDC = (data.spells?.saveDC ?? '').toString().trim();
  let attackBonus = (data.spells?.attackBonus ?? '').toString().trim();
  if (!saveDC && className) {
    const computed = calculateSpellSaveDc(className, prof, mods);
    if (computed != null) saveDC = String(computed);
  }
  if (!attackBonus && className) {
    const computed = calculateSpellAttackBonus(className, prof, mods);
    if (computed != null) attackBonus = formatModifier(computed);
  }
  return { saveDC, attackBonus };
}


function buildPdfDocument(data) {
  const { jsPDF } = window.jspdf;
  const doc = new jsPDF({ unit: 'mm', format: 'a4', orientation: 'portrait' });
  const margin = 14;
  const pageWidth = doc.internal.pageSize.getWidth();
  const pageHeight = doc.internal.pageSize.getHeight();
  const contentWidth = pageWidth - margin * 2;
  let y = margin;

  const basics = data.basics || {};
  const combat = data.combat || {};
  const traits = data.traits || {};
  const details = data.details || {};
  const currency = data.currency || {};
  const racial = getSheetRacialBonuses(basics.race);
  const prof = getProfBonusFromData(data);
  const initiative = (combat.initiative || '').toString().trim()
    || formatModifier(getAbilityModifierFromData(data, 'dex'));
  const passive = getPassivePerceptionFromData(data);

  function newPage() {
    doc.addPage();
    y = margin;
  }

  function ensureSpace(needed) {
    if (y + needed > pageHeight - margin) newPage();
  }

  function sectionTitle(title) {
    ensureSpace(14);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(11);
    doc.setTextColor(34, 34, 34);
    doc.text(title.toUpperCase(), margin, y);
    y += 3;
    doc.setDrawColor(136, 136, 136);
    doc.line(margin, y, pageWidth - margin, y);
    y += 6;
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(9);
    doc.setTextColor(26, 26, 26);
  }

  function tableOpts(extra) {
    return Object.assign({
      startY: y,
      margin: { left: margin, right: margin },
      tableWidth: contentWidth,
      styles: {
        fontSize: 8,
        cellPadding: 1.8,
        textColor: [26, 26, 26],
        lineColor: [187, 187, 187],
        lineWidth: 0.1,
        overflow: 'linebreak',
      },
      headStyles: {
        fillColor: [240, 240, 240],
        textColor: [68, 68, 68],
        fontStyle: 'bold',
        fontSize: 7,
      },
      alternateRowStyles: { fillColor: [252, 252, 252] },
      theme: 'grid',
    }, extra || {});
  }

  function afterTable(gap) {
    y = doc.lastAutoTable.finalY + (gap ?? 6);
  }

  function drawTable(head, body, columnStyles) {
    const opts = {
      body,
      columnStyles: columnStyles || {},
    };
    if (head) {
      opts.head = [head];
    } else {
      opts.showHead = 'never';
    }
    doc.autoTable(tableOpts(opts));
    afterTable();
  }

  function drawKvGrid(rows) {
    drawTable(null, rows.map(([label, value]) => [
      label,
      String(formatPdfValue(value, '—')),
    ]), {
      0: { fontStyle: 'bold', cellWidth: 55 },
      1: { cellWidth: 'wrap' },
    });
  }

  function drawTextBlock(label, value) {
    const text = (value ?? '').toString().trim();
    if (!text) return;
    ensureSpace(16);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(7);
    doc.setTextColor(102, 102, 102);
    doc.text(label.toUpperCase(), margin, y);
    y += 4;
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(9);
    doc.setTextColor(26, 26, 26);
    const lines = doc.splitTextToSize(text, contentWidth);
    ensureSpace(lines.length * 4.2 + 2);
    doc.text(lines, margin, y);
    y += lines.length * 4.2 + 5;
  }

  function drawEmptyMessage(message) {
    ensureSpace(8);
    doc.setFont('helvetica', 'italic');
    doc.setFontSize(9);
    doc.setTextColor(119, 119, 119);
    doc.text(message, margin, y);
    y += 7;
    doc.setFont('helvetica', 'normal');
    doc.setTextColor(26, 26, 26);
  }

  ensureSpace(24);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(18);
  doc.setTextColor(26, 26, 26);
  doc.text(basics.name || 'Personagem sem nome', pageWidth / 2, y, { align: 'center' });
  y += 8;
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(9);
  doc.setTextColor(85, 85, 85);
  doc.text('Ficha de Personagem - D&D 5e', pageWidth / 2, y, { align: 'center' });
  y += 12;
  doc.setTextColor(26, 26, 26);

  sectionTitle('Identificação');
  drawKvGrid([
    ['Jogador', basics.player],
    ['Raça', basics.race],
    ['Classe', basics.class],
    ['Nível', basics.level],
    ['Antecedente', basics.background],
    ['Tendência', basics.alignment],
    ['Experiência (XP)', basics.xp],
  ]);

  sectionTitle('Combate');
  drawKvGrid([
    ['Classe de Armadura', combat.ac],
    ['Iniciativa', initiative],
    ['Deslocamento', combat.speed],
    ['Bônus de Proficiência', prof],
    ['Vida Máxima', combat.hpMax],
    ['Vida Atual', combat.hpCurrent],
    ['Vida Temporária', combat.hpTemp],
    ['Dados de Vida', combat.hitDice],
    ['Percepção Passiva', passive],
  ]);

  sectionTitle('Atributos');
  drawTable(
    ['Atributo', 'Base', 'Bônus racial', 'Final', 'Mod.'],
    ABILITIES.map((ability) => {
      const final = Number(data.abilities?.[ability]) || 10;
      const racialBonus = racial[ability] || 0;
      let base = racialBonus ? final - racialBonus : final;
      if (base < 1 || !basics.race || !RACES_DATA[basics.race]) base = null;
      return [
        ABILITY_LABELS[ability],
        base != null ? String(base) : '—',
        racialBonus ? '+' + racialBonus : '—',
        String(final),
        formatModifier(calculateModifier(final)),
      ];
    }),
    {
      0: { cellWidth: 'wrap' },
      1: { halign: 'center' },
      2: { halign: 'center' },
      3: { halign: 'center' },
      4: { halign: 'center' },
    },
  );

  sectionTitle('Salvaguardas');
  drawTable(
    ['Atributo', 'Proficiente', 'Bônus'],
    ABILITIES.map((ability) => [
      ABILITY_LABELS[ability],
      data.savingThrows?.[ability] ? 'Sim' : 'Não',
      formatModifier(getSavingThrowBonusFromData(data, ability)),
    ]),
    {
      0: { cellWidth: 'wrap' },
      1: { halign: 'center' },
      2: { halign: 'center' },
    },
  );

  sectionTitle('Perícias');
  drawTable(
    ['Perícia', 'Atributo', 'Proficiente', 'Bônus'],
    SKILLS.map((skill) => [
      skill.name,
      ABILITY_LABELS[skill.attr],
      data.skills?.[skill.id] ? 'Sim' : 'Não',
      formatModifier(getSkillBonusFromData(data, skill.id)),
    ]),
    {
      0: { cellWidth: 'wrap' },
      1: { cellWidth: 'wrap' },
      2: { halign: 'center' },
      3: { halign: 'center' },
    },
  );

  sectionTitle('Ataques');
  const attacks = (data.attacks || []).filter((a) => (a.name || '').trim());
  if (attacks.length === 0) {
    drawEmptyMessage('Nenhum ataque cadastrado');
  } else {
    drawTable(
      ['Nome', 'Bônus', 'Dano', 'Tipo', 'Observações'],
      attacks.map((a) => [
        a.name,
        formatPdfValue(a.bonus, '—'),
        formatPdfValue(a.damage, '—'),
        formatPdfValue(a.type, '—'),
        formatPdfValue(a.notes, '—'),
      ]),
    );
  }

  sectionTitle('Magias');
  if (!hasAnySpells(data)) {
    drawEmptyMessage('Nenhuma magia cadastrada');
  } else {
    const spellStats = getPdfSpellStats(data);
    const spells = data.spells || {};
    drawKvGrid([
      ['Classe conjuradora', spells.casterClass],
      ['Habilidade de conjuração', spells.ability],
      ['CD de magia', spellStats.saveDC],
      ['Bônus de ataque mágico', spellStats.attackBonus],
    ]);
    SPELL_LEVELS.forEach(({ key, label }) => {
      const list = (spells[key] || []).filter((s) => (s.name || '').trim());
      if (list.length === 0) return;
      ensureSpace(10);
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(9);
      doc.text(label, margin, y);
      y += 5;
      doc.setFont('helvetica', 'normal');
      doc.setFontSize(8);
      list.forEach((s) => {
        const line = s.prepared ? s.name + ' (preparada)' : s.name;
        ensureSpace(5);
        doc.text('• ' + line, margin + 2, y);
        y += 4.5;
      });
      y += 3;
    });
  }

  sectionTitle('Equipamentos');
  ensureSpace(8);
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8);
  const coinLine = [
    'PC (Cobre): ' + (currency.cp ?? 0),
    'PP (Prata): ' + (currency.sp ?? 0),
    'PE (Electro): ' + (currency.ep ?? 0),
    'PO (Ouro): ' + (currency.gp ?? 0),
    'PL (Platina): ' + (currency.pp ?? 0),
  ].join('   |   ');
  const coinLines = doc.splitTextToSize(coinLine, contentWidth);
  doc.text(coinLines, margin, y);
  y += coinLines.length * 4 + 4;

  const equipment = (data.equipment || []).filter((i) => (i.name || '').trim());
  if (equipment.length === 0) {
    drawEmptyMessage('Nenhum item cadastrado');
  } else {
    drawTable(
      ['Item', 'Qtd', 'Peso', 'Descrição'],
      equipment.map((item) => [
        item.name,
        formatPdfValue(item.qty, '—'),
        formatPdfValue(item.weight, '—'),
        formatPdfValue(item.description, '—'),
      ]),
    );
  }

  sectionTitle('Características');
  const traitBlocks = [
    ['Traços de personalidade', traits.personality],
    ['Ideais', traits.ideals],
    ['Vínculos', traits.bonds],
    ['Defeitos', traits.flaws],
    ['Características de raça', traits.raceFeatures],
    ['Características de classe', traits.classFeatures],
    ['Proficiências e idiomas', traits.proficiencies],
  ];
  let hasTrait = false;
  traitBlocks.forEach(([label, value]) => {
    if ((value ?? '').toString().trim()) {
      hasTrait = true;
      drawTextBlock(label, value);
    }
  });
  if (!hasTrait) drawEmptyMessage('—');

  sectionTitle('Detalhes adicionais');
  drawKvGrid([
    ['Idade', details.age],
    ['Altura', details.height],
    ['Peso', details.weight],
    ['Olhos', details.eyes],
    ['Pele', details.skin],
    ['Cabelo', details.hair],
  ]);
  drawTextBlock('História', details.backstory);
  drawTextBlock('Aliados e organizações', details.allies);
  drawTextBlock('Tesouro', details.treasure);
  drawTextBlock('Anotações', details.additional);

  return doc;
}

function exportCharacterToPdf() {
  if (!window.jspdf || typeof window.jspdf.jsPDF !== 'function') {
    alert('Biblioteca jsPDF não carregada. Verifique sua conexão e recarregue a página.');
    return;
  }
  const testDoc = new window.jspdf.jsPDF();
  if (typeof testDoc.autoTable !== 'function') {
    alert('Plugin jspdf-autotable não carregado. Verifique sua conexão e recarregue a página.');
    return;
  }

  const btn = document.getElementById('btnExportPdf');
  const originalLabel = btn ? btn.textContent : '';
  if (btn) {
    btn.disabled = true;
    btn.textContent = 'Gerando…';
  }

  collectFromDOM();

  try {
    const doc = buildPdfDocument(characterState);
    doc.save(getPdfFilename());
  } catch (err) {
    alert('Erro ao gerar PDF: ' + (err.message || err));
  } finally {
    if (btn) {
      btn.disabled = false;
      btn.textContent = originalLabel;
    }
  }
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
  document.getElementById('btnExportPdf').addEventListener('click', exportCharacterToPdf);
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

// === CHARACTER CREATOR ===
let creatorState = null;
let creatorSaveTimeout = null;

function createDefaultCreatorState() {
  const base = {};
  ABILITIES.forEach((a) => { base[a] = 8; });
  return {
    step: 1,
    identity: {
      name: '', player: '', background: '', alignment: '',
      appearance: '', personality: '', ideals: '', bonds: '', flaws: '',
    },
    race: { name: '', halfElfBonuses: [null, null], extraLanguage: '' },
    className: '',
    abilities: {
      method: 'roll',
      base: { ...base },
      rolledPool: [],
      assignedRolls: {},
      standardAssigned: {},
      rollDetails: {},
    },
    skills: { selected: [] },
    combat: {
      ac: null, hpMax: null, initiative: null, speed: null,
      hitDice: null, spellDC: null, spellAttack: null,
    },
    equipment: {
      items: [],
      currency: { cp: 0, sp: 0, ep: 0, gp: 0, pp: 0 },
    },
  };
}

function getRacialBonuses(state) {
  const bonuses = {};
  ABILITIES.forEach((a) => { bonuses[a] = 0; });
  const race = RACES_DATA[state.race.name];
  if (!race) return bonuses;
  Object.entries(race.bonuses || {}).forEach(([a, v]) => {
    bonuses[a] = (bonuses[a] || 0) + v;
  });
  if (race.flexBonus) {
    state.race.halfElfBonuses.forEach((a) => {
      if (a) bonuses[a] = (bonuses[a] || 0) + 1;
    });
  }
  return bonuses;
}

function getCreatorBaseScores(state) {
  const scores = {};
  const { method, base, rolledPool, assignedRolls, standardAssigned } = state.abilities;
  if (method === 'pointbuy') {
    ABILITIES.forEach((a) => { scores[a] = base[a] ?? 8; });
  } else if (method === 'standard') {
    ABILITIES.forEach((a) => {
      scores[a] = standardAssigned[a] != null ? Number(standardAssigned[a]) : null;
    });
  } else {
    ABILITIES.forEach((a) => {
      scores[a] = assignedRolls[a] != null ? Number(assignedRolls[a]) : null;
    });
    if (rolledPool.length && Object.values(scores).every((v) => v == null)) {
      ABILITIES.forEach((a, i) => { scores[a] = rolledPool[i] ?? null; });
    }
  }
  return scores;
}

function getFinalAbilities(state) {
  const base = getCreatorBaseScores(state);
  const racial = getRacialBonuses(state);
  const final = {};
  ABILITIES.forEach((a) => {
    const b = base[a];
    final[a] = b != null ? b + (racial[a] || 0) : null;
  });
  return final;
}

function getCreatorAbilityModifiers(state) {
  const final = getFinalAbilities(state);
  const mods = {};
  ABILITIES.forEach((a) => {
    mods[a] = final[a] != null ? calculateModifier(final[a]) : 0;
  });
  return mods;
}

function pointBuySpent(scores) {
  return ABILITIES.reduce((sum, a) => sum + (POINT_BUY_COSTS[scores[a]] ?? 0), 0);
}

function getComputedCombat(state) {
  const mods = getCreatorAbilityModifiers(state);
  const prof = 2;
  const cls = CLASSES_DATA[state.className];
  const race = RACES_DATA[state.race.name];
  const hp = cls ? calculateHpAtLevelOne(state.className, mods.con) : 0;
  const ac = cls ? calculateSuggestedArmorClass(state.className, mods) : 10;
  const spellDC = calculateSpellSaveDc(state.className, prof, mods);
  const spellAtk = calculateSpellAttackBonus(state.className, prof, mods);
  return {
    profBonus: prof,
    hpMax: hp,
    hitDice: cls ? '1d' + cls.hitDie : '',
    initiative: calculateInitiative(mods.dex),
    speed: race ? race.speed : '',
    ac,
    spellDC,
    spellAttack: spellAtk,
  };
}

function saveCreatorDraft() {
  collectCreatorFromDOM();
  localStorage.setItem(CREATOR_DRAFT_KEY, JSON.stringify(creatorState));
}

function debouncedSaveCreatorDraft() {
  clearTimeout(creatorSaveTimeout);
  creatorSaveTimeout = setTimeout(saveCreatorDraft, 300);
}

function loadCreatorDraft() {
  const raw = localStorage.getItem(CREATOR_DRAFT_KEY);
  if (!raw) return false;
  try {
    creatorState = deepMerge(createDefaultCreatorState(), JSON.parse(raw));
    return true;
  } catch (e) {
    return false;
  }
}

function updateDraftBanner() {
  const banner = document.getElementById('creatorDraftBanner');
  if (!banner) return;
  const hasDraft = !!localStorage.getItem(CREATOR_DRAFT_KEY);
  banner.classList.toggle('d-none', !hasDraft || (creatorState && creatorState.step > 1));
}

function showCreatorValidation(messages) {
  const el = document.getElementById('creatorValidation');
  if (!el) return;
  if (!messages.length) {
    el.classList.add('d-none');
    el.innerHTML = '';
    return;
  }
  el.classList.remove('d-none');
  el.innerHTML = '<ul class="mb-0">' + messages.map((m) => '<li>' + esc(m) + '</li>').join('') + '</ul>';
}

function validateStep(step) {
  const messages = [];
  const s = creatorState;
  if (step === 1) {
    if (!s.identity.name.trim()) messages.push('Informe o nome do personagem.');
    if (!s.identity.player.trim()) messages.push('Informe o nome do jogador.');
    if (!s.identity.background) messages.push('Escolha um antecedente.');
    if (!s.identity.alignment) messages.push('Escolha uma tendência.');
  }
  if (step === 2) {
    if (!s.race.name) messages.push('Escolha uma raça.');
    const race = RACES_DATA[s.race.name];
    if (race && race.flexBonus) {
      if (!s.race.halfElfBonuses[0] || !s.race.halfElfBonuses[1]) {
        messages.push('Escolha dois atributos diferentes para +1 (Meio-Elfo).');
      } else if (s.race.halfElfBonuses[0] === s.race.halfElfBonuses[1]) {
        messages.push('Os dois bônus de Meio-Elfo devem ser atributos diferentes.');
      }
    }
    if (race && race.extraLanguage && !s.race.extraLanguage.trim()) {
      messages.push('Informe o idioma extra.');
    }
  }
  if (step === 3) {
    if (!s.className) messages.push('Escolha uma classe.');
  }
  if (step === 4) {
    const base = getCreatorBaseScores(s);
    const missing = ABILITIES.filter((a) => base[a] == null);
    if (missing.length) messages.push('Defina todos os seis atributos.');
    if (s.abilities.method === 'pointbuy') {
      const spent = pointBuySpent(s.abilities.base);
      if (spent > 27) messages.push('Pontos de compra excedem 27 (usados: ' + spent + ').');
    }
  }
  if (step === 5) {
    const cls = CLASSES_DATA[s.className];
    const limit = cls ? cls.skillChoices : 2;
    if (s.skills.selected.length > limit) {
      messages.push('Selecione no máximo ' + limit + ' perícias recomendadas para esta classe.');
    }
  }
  return { ok: messages.length === 0, messages };
}

function collectCreatorFromDOM() {
  if (!creatorState) return;
  const root = document.getElementById('tab-creator');
  if (!root) return;

  const nameEl = document.getElementById('creator-name');
  if (nameEl) creatorState.identity.name = nameEl.value;
  const playerEl = document.getElementById('creator-player');
  if (playerEl) creatorState.identity.player = playerEl.value;
  const bgEl = document.getElementById('creator-background');
  if (bgEl) creatorState.identity.background = bgEl.value;
  const alignEl = document.getElementById('creator-alignment');
  if (alignEl) creatorState.identity.alignment = alignEl.value;
  const appearanceEl = document.getElementById('creator-appearance');
  if (appearanceEl) creatorState.identity.appearance = appearanceEl.value;
  const personalityEl = document.getElementById('creator-personality');
  if (personalityEl) creatorState.identity.personality = personalityEl.value;
  const idealsEl = document.getElementById('creator-ideals');
  if (idealsEl) creatorState.identity.ideals = idealsEl.value;
  const bondsEl = document.getElementById('creator-bonds');
  if (bondsEl) creatorState.identity.bonds = bondsEl.value;
  const flawsEl = document.getElementById('creator-flaws');
  if (flawsEl) creatorState.identity.flaws = flawsEl.value;

  const raceEl = document.getElementById('creator-race');
  if (raceEl) creatorState.race.name = raceEl.value;
  const extraLangEl = document.getElementById('creator-extra-language');
  if (extraLangEl) creatorState.race.extraLanguage = extraLangEl.value;
  const he1 = document.getElementById('creator-halfelf-1');
  const he2 = document.getElementById('creator-halfelf-2');
  if (he1) creatorState.race.halfElfBonuses[0] = he1.value || null;
  if (he2) creatorState.race.halfElfBonuses[1] = he2.value || null;

  const classEl = document.getElementById('creator-class');
  if (classEl) creatorState.className = classEl.value;
  if (creatorState.step >= 4) {
    const methodEl = document.querySelector('input[name="ability-method"]:checked');
    if (methodEl) creatorState.abilities.method = methodEl.value;
    if (creatorState.abilities.method === 'pointbuy') {
      ABILITIES.forEach((a) => {
        const el = document.getElementById('creator-pb-' + a);
        if (el) creatorState.abilities.base[a] = Number(el.value);
      });
    }
    if (creatorState.abilities.method === 'standard') {
      ABILITIES.forEach((a) => {
        const el = document.getElementById('creator-std-' + a);
        if (el && el.value !== '') creatorState.abilities.standardAssigned[a] = Number(el.value);
      });
    }
    if (creatorState.abilities.method === 'roll') {
      ABILITIES.forEach((a) => {
        const el = document.getElementById('creator-roll-assign-' + a);
        if (el && el.value !== '') creatorState.abilities.assignedRolls[a] = Number(el.value);
      });
    }
  }
  if (creatorState.step >= 5) {
    const c = creatorState.combat;
    const acEl = document.getElementById('creator-combat-ac');
    if (acEl && acEl.value !== '') c.ac = Number(acEl.value);
    const hpEl = document.getElementById('creator-combat-hp');
    if (hpEl && hpEl.value !== '') c.hpMax = Number(hpEl.value);
    const initEl = document.getElementById('creator-combat-init');
    if (initEl) c.initiative = initEl.value;
    const spdEl = document.getElementById('creator-combat-speed');
    if (spdEl) c.speed = spdEl.value;
    const hdEl = document.getElementById('creator-combat-hd');
    if (hdEl) c.hitDice = hdEl.value;
    const dcEl = document.getElementById('creator-combat-dc');
    if (dcEl && dcEl.value !== '') c.spellDC = Number(dcEl.value);
    const atkEl = document.getElementById('creator-combat-spellatk');
    if (atkEl && atkEl.value !== '') c.spellAttack = Number(atkEl.value);
    const skillCbs = root.querySelectorAll('.creator-skill-cb');
    if (skillCbs.length) {
      creatorState.skills.selected = [];
      skillCbs.forEach((cb) => {
        if (cb.checked) creatorState.skills.selected.push(cb.dataset.skill);
      });
    }
  }
  if (creatorState.step >= 6) {
    const equipRows = root.querySelectorAll('.creator-equipment-item');
    if (equipRows.length) {
      creatorState.equipment.items = [];
      equipRows.forEach((row) => {
        creatorState.equipment.items.push({
          id: row.dataset.itemId,
          name: row.querySelector('[data-ceq="name"]')?.value ?? '',
          qty: row.querySelector('[data-ceq="qty"]')?.value ?? '1',
          notes: row.querySelector('[data-ceq="notes"]')?.value ?? '',
        });
      });
    }
    ['cp', 'sp', 'ep', 'gp', 'pp'].forEach((k) => {
      const el = document.getElementById('creator-cur-' + k);
      if (el) creatorState.equipment.currency[k] = Number(el.value) || 0;
    });
  }
}

function renderCreatorProgress() {
  const nav = document.getElementById('creatorProgress');
  if (!nav || !creatorState) return;
  nav.innerHTML = CREATOR_STEP_LABELS.map((label, i) => {
    const n = i + 1;
    let cls = 'creator-progress-step';
    if (n === creatorState.step) cls += ' active';
    else if (n < creatorState.step) cls += ' done';
    return '<span class="' + cls + '">' + n + '. ' + label + '</span>';
  }).join('');
  const badge = document.getElementById('creatorStepBadge');
  if (badge) badge.textContent = 'Etapa ' + creatorState.step + ' de 7';
  const backBtn = document.getElementById('btnCreatorBack');
  const nextBtn = document.getElementById('btnCreatorNext');
  const saveBtn = document.getElementById('btnCreatorSave');
  if (backBtn) backBtn.disabled = creatorState.step <= 1;
  if (nextBtn) nextBtn.classList.toggle('d-none', creatorState.step >= 7);
  if (saveBtn) saveBtn.classList.toggle('d-none', creatorState.step < 7);
}

function renderCreatorSidebar() {
  const el = document.getElementById('creatorSidebarContent');
  if (!el || !creatorState) return;
  const parts = [];
  if (creatorState.identity.name) parts.push('<strong>' + esc(creatorState.identity.name) + '</strong>');
  if (creatorState.race.name) parts.push('Raça: ' + esc(creatorState.race.name));
  if (creatorState.className) parts.push('Classe: ' + esc(creatorState.className));
  const final = getFinalAbilities(creatorState);
  if (ABILITIES.some((a) => final[a] != null)) {
    parts.push('<hr class="my-2">');
    ABILITIES.forEach((a) => {
      if (final[a] != null) {
        parts.push(ABILITY_LABELS[a] + ': ' + final[a] + ' (' + formatModifier(calculateModifier(final[a])) + ')');
      }
    });
  }
  if (creatorState.abilities.method === 'pointbuy') {
    const spent = pointBuySpent(creatorState.abilities.base);
    parts.push('<hr class="my-2">Pontos: ' + spent + '/27');
  }
  el.innerHTML = parts.length ? parts.join('<br>') : 'Preencha as etapas para ver o resumo.';
}

function renderRaceCard(raceName) {
  const race = RACES_DATA[raceName];
  if (!race) return '';
  const bonusStr = Object.entries(race.bonuses || {})
    .map(([a, v]) => '<span class="badge bg-secondary">' + ABILITY_LABELS[a] + ' +' + v + '</span>').join(' ');
  return (
    '<div class="creator-race-card">' +
    '<p>' + esc(race.description) + '</p>' +
    '<p class="mb-1"><strong>Bônus:</strong> ' + bonusStr + '</p>' +
    '<p class="mb-1"><strong>Deslocamento:</strong> ' + esc(race.speed) + '</p>' +
    '<p class="mb-0"><strong>Idiomas:</strong> ' + esc(race.languages) + '</p>' +
    '</div>'
  );
}

function renderClassCard(className) {
  const cls = CLASSES_DATA[className];
  if (!cls) return '';
  const saves = cls.savingThrows.map((a) => ABILITY_LABELS[a]).join(', ');
  return (
    '<div class="creator-class-card">' +
    '<p>' + esc(cls.description) + '</p>' +
    '<p class="mb-1"><span class="badge bg-secondary">d' + cls.hitDie + '</span> ' +
    '<span class="badge bg-secondary">CA: ' + esc(cls.acNote) + '</span></p>' +
    '<p class="mb-1"><strong>Atributos sugeridos:</strong> ' + esc(cls.suggestedAbilities) + '</p>' +
    '<p class="mb-1"><strong>Salvaguardas:</strong> ' + esc(saves) + '</p>' +
    '<p class="mb-1"><strong>Proficiências:</strong> ' + esc(cls.proficiencies) + '</p>' +
    '<p class="mb-0"><strong>Equipamento:</strong> ' + esc(cls.startingEquipment.join(', ')) + '</p>' +
    '<p class="creator-hint mt-2 mb-0">Para um ' + esc(className) + ', ' + esc(cls.suggestedAbilities) + ' são importantes.</p>' +
    '</div>'
  );
}

function creatorField(id, label, val, col) {
  col = col || 'col-md-6';
  return '<div class="' + col + '"><label class="form-label" for="' + id + '">' + label + '</label>' +
    '<input type="text" class="form-control form-control-sm" id="' + id + '" value="' + esc(val) + '"></div>';
}

function creatorSelect(id, label, options, selected, col) {
  col = col || 'col-md-6';
  let h = '<div class="' + col + '"><label class="form-label" for="' + id + '">' + label + '</label>';
  h += '<select class="form-select form-select-sm" id="' + id + '"><option value="">—</option>';
  options.forEach((o) => { h += '<option' + (selected === o ? ' selected' : '') + '>' + o + '</option>'; });
  return h + '</select></div>';
}

function creatorTextarea(id, label, val, col) {
  col = col || 'col-md-6';
  return '<div class="' + col + '"><label class="form-label" for="' + id + '">' + label + '</label>' +
    '<textarea class="form-control form-control-sm" id="' + id + '" rows="2">' + esc(val) + '</textarea></div>';
}

function renderCreatorStep1() {
  const id = creatorState.identity;
  const bgs = ['Acólito', 'Artesão de Guilda', 'Artista', 'Charlatão', 'Criminoso', 'Eremita', 'Forasteiro', 'Herói do Povo', 'Marinheiro', 'Nobre', 'Órfão', 'Sábio', 'Soldado'];
  const aligns = ['Leal e Bom', 'Neutro e Bom', 'Caótico e Bom', 'Leal e Neutro', 'Neutro', 'Caótico Neutro', 'Caótico e Neutro', 'Leal e Mau', 'Neutro e Mau', 'Caótico e Mau'];
  return '<div class="creator-step-panel sheet-block"><h3 class="block-title">Etapa 1 — Identidade</h3>' +
    '<p class="creator-hint">Comece definindo quem é seu personagem no mundo.</p><div class="row g-2">' +
    creatorField('creator-name', 'Nome do personagem *', id.name) +
    creatorField('creator-player', 'Nome do jogador *', id.player) +
    creatorSelect('creator-background', 'Antecedente *', bgs, id.background) +
    creatorSelect('creator-alignment', 'Tendência *', aligns, id.alignment) +
    creatorTextarea('creator-appearance', 'Aparência resumida', id.appearance, 'col-12') +
    creatorTextarea('creator-personality', 'Traço de personalidade', id.personality) +
    creatorTextarea('creator-ideals', 'Ideal', id.ideals) +
    creatorTextarea('creator-bonds', 'Vínculo', id.bonds) +
    creatorTextarea('creator-flaws', 'Defeito', id.flaws) +
    '</div></div>';
}
function renderCreatorStep2() {
  const races = Object.keys(RACES_DATA);
  const race = creatorState.race;
  const raceData = RACES_DATA[race.name];
  let extra = '';
  if (raceData && raceData.flexBonus) {
    const opts = (sel) => ABILITIES.map((a) =>
      '<option value="' + a + '"' + (sel === a ? ' selected' : '') + '>' + ABILITY_LABELS[a] + '</option>'
    ).join('');
    extra = '<div class="row g-2 mt-2"><div class="col-md-6"><label class="form-label">Primeiro atributo +1</label>' +
      '<select class="form-select form-select-sm" id="creator-halfelf-1"><option value="">—</option>' + opts(race.halfElfBonuses[0]) + '</select></div>' +
      '<div class="col-md-6"><label class="form-label">Segundo atributo +1</label>' +
      '<select class="form-select form-select-sm" id="creator-halfelf-2"><option value="">—</option>' + opts(race.halfElfBonuses[1]) + '</select></div></div>';
  }
  if (raceData && raceData.extraLanguage) {
    extra += '<div class="mt-2">' + creatorField('creator-extra-language', 'Idioma extra *', race.extraLanguage, 'col-12') + '</div>';
  }
  return '<div class="creator-step-panel sheet-block"><h3 class="block-title">Etapa 2 — Raça</h3>' +
    '<p class="creator-hint">Sua raça define bônus de atributo, deslocamento e idiomas.</p>' +
    '<label class="form-label" for="creator-race">Raça *</label>' +
    '<select class="form-select" id="creator-race"><option value="">—</option>' +
    races.map((r) => '<option value="' + r + '"' + (race.name === r ? ' selected' : '') + '>' + r + '</option>').join('') +
    '</select>' + extra +
    '<div id="creatorRaceCard">' + (race.name ? renderRaceCard(race.name) : '') + '</div></div>';
}

function renderCreatorStep3() {
  const classes = Object.keys(CLASSES_DATA);
  const cn = creatorState.className;
  return '<div class="creator-step-panel sheet-block"><h3 class="block-title">Etapa 3 — Classe</h3>' +
    '<p class="creator-hint">Sua classe define combate, perícias e equipamento inicial.</p>' +
    '<label class="form-label" for="creator-class">Classe *</label>' +
    '<select class="form-select" id="creator-class"><option value="">—</option>' +
    classes.map((c) => '<option value="' + c + '"' + (cn === c ? ' selected' : '') + '>' + c + '</option>').join('') +
    '</select><div id="creatorClassCard">' + (cn ? renderClassCard(cn) : '') + '</div></div>';
}

function renderAbilityBuilderRows() {
  const base = getCreatorBaseScores(creatorState);
  const racial = getRacialBonuses(creatorState);
  const final = getFinalAbilities(creatorState);
  return ABILITIES.map((a) => {
    const b = base[a];
    const r = racial[a] || 0;
    const f = final[a];
    const mod = f != null ? formatModifier(calculateModifier(f)) : '—';
    return '<tr><td class="ability-name">' + ABILITY_LABELS[a] + '</td><td>' + (b != null ? b : '—') + '</td>' +
      '<td>' + (r ? '+' + r : '—') + '</td><td><strong>' + (f != null ? f : '—') + '</strong></td><td>' + mod + '</td></tr>';
  }).join('');
}

function renderRollMethodUI() {
  const ab = creatorState.abilities;
  let poolHtml = '';
  if (ab.rolledPool.length) {
    poolHtml = '<p class="small mb-2">Valores rolados: <strong>' + ab.rolledPool.join(', ') + '</strong></p>';
  }
  const rollBtns = ABILITIES.map((a) => {
    const det = ab.rollDetails[a];
    const detStr = det ? '<span class="ability-roll-result d-block">[' + det.rolls.join(', ') + '] descarta ' + det.dropped + ' = ' + det.total + '</span>' : '';
    return '<div class="col-md-4 mb-2"><label>' + ABILITY_LABELS[a] + '</label>' +
      '<button type="button" class="btn btn-sm btn-outline-primary w-100 creator-roll-one" data-ability="' + a + '">Rolar 4d6</button>' + detStr +
      '</div>';
  }).join('');
  const assignRows = ABILITIES.map((a) => {
    const used = { ...creatorState.abilities.assignedRolls };
    const pool = ab.rolledPool.slice();
    const opts = '<option value="">—</option>' + pool.map((v, i) => {
      const countInPool = pool.filter((x) => x === v).length;
      const countUsed = Object.values(used).filter((x) => x === v && used[a] !== v).length;
      const disabled = countUsed >= countInPool && used[a] !== v;
      return '<option value="' + v + '"' + (used[a] === v ? ' selected' : '') + (disabled ? ' disabled' : '') + '>' + v + '</option>';
    }).join('');
    return '<tr><td>' + ABILITY_LABELS[a] + '</td><td><select class="form-select form-select-sm creator-roll-assign" id="creator-roll-assign-' + a + '" data-ability="' + a + '">' + opts + '</select></td></tr>';
  }).join('');
  return poolHtml +
    '<div class="row g-2 mb-3">' + rollBtns + '</div>' +
    '<button type="button" class="btn btn-primary btn-sm mb-3" id="btnRollAllAbilities">Rolar todos os atributos</button>' +
    '<table class="table table-sm table-bordered"><thead><tr><th>Atributo</th><th>Valor</th></tr></thead><tbody>' + assignRows + '</tbody></table>';
}

function renderStandardMethodUI() {
  const assigned = creatorState.abilities.standardAssigned;
  const rows = ABILITIES.map((a) => {
    const opts = '<option value="">—</option>' + STANDARD_ARRAY.map((v) => {
      const usedElsewhere = Object.entries(assigned).some(([k, val]) => k !== a && val === v);
      return '<option value="' + v + '"' + (assigned[a] === v ? ' selected' : '') + (usedElsewhere ? ' disabled' : '') + '>' + v + '</option>';
    }).join('');
    return '<tr><td>' + ABILITY_LABELS[a] + '</td><td><select class="form-select form-select-sm creator-std-assign" id="creator-std-' + a + '" data-ability="' + a + '">' + opts + '</select></td></tr>';
  }).join('');
  return '<p class="creator-hint">Distribua: 15, 14, 13, 12, 10, 8 (cada valor uma vez).</p>' +
    '<table class="table table-sm table-bordered"><thead><tr><th>Atributo</th><th>Valor</th></tr></thead><tbody>' + rows + '</tbody></table>';
}

function renderPointBuyUI() {
  const base = creatorState.abilities.base;
  const spent = pointBuySpent(base);
  const remaining = 27 - spent;
  const rows = ABILITIES.map((a) => {
    const v = base[a] ?? 8;
    return '<tr><td>' + ABILITY_LABELS[a] + '</td><td>' +
      '<button type="button" class="btn btn-sm btn-outline-secondary creator-pb-dec" data-ability="' + a + '">−</button> ' +
      '<span class="mx-2" id="creator-pb-val-' + a + '">' + v + '</span> ' +
      '<button type="button" class="btn btn-sm btn-outline-secondary creator-pb-inc" data-ability="' + a + '">+</button>' +
      '<input type="hidden" id="creator-pb-' + a + '" value="' + v + '"></td></tr>';
  }).join('');
  return '<div class="creator-pointbuy-bar"><span>Pontos usados: <strong id="creator-pb-spent">' + spent + '</strong>/27</span>' +
    '<span>Pontos restantes: <strong id="creator-pb-remaining" class="' + (remaining < 0 ? 'text-danger' : '') + '">' + remaining + '</strong></span></div>' +
    '<p class="creator-hint">Mínimo 8, máximo 15 antes dos bônus raciais.</p>' +
    '<table class="table table-sm table-bordered"><tbody>' + rows + '</tbody></table>';
}

function renderCreatorStep4() {
  const method = creatorState.abilities.method;
  const methods = [
    { id: 'roll', label: 'Rolagem (4d6 descarta menor)' },
    { id: 'standard', label: 'Valores padrão' },
    { id: 'pointbuy', label: 'Compra de pontos' },
  ];
  const radios = methods.map((m) =>
    '<div class="form-check form-check-inline"><input class="form-check-input" type="radio" name="ability-method" id="method-' + m.id + '" value="' + m.id + '"' + (method === m.id ? ' checked' : '') + '>' +
    '<label class="form-check-label" for="method-' + m.id + '">' + m.label + '</label></div>'
  ).join('');
  let methodUI = '';
  if (method === 'roll') methodUI = renderRollMethodUI();
  else if (method === 'standard') methodUI = renderStandardMethodUI();
  else methodUI = renderPointBuyUI();
  return '<div class="creator-step-panel sheet-block"><h3 class="block-title">Etapa 4 — Atributos</h3>' +
    '<p class="creator-hint">Escolha como definir seus atributos base.</p>' +
    '<div class="mb-3">' + radios + '</div>' +
    '<div id="creatorAbilityMethod">' + methodUI + '</div>' +
    '<h4 class="block-subtitle mt-3">Resumo dos atributos</h4>' +
    '<table class="table table-sm table-bordered ability-builder-table"><thead><tr><th></th><th>Base</th><th>Bônus racial</th><th>Final</th><th>Mod</th></tr></thead>' +
    '<tbody id="creatorAbilitySummary">' + renderAbilityBuilderRows() + '</tbody></table></div>';
}

function renderCreatorStep5() {
  const computed = getComputedCombat(creatorState);
  const c = creatorState.combat;
  const ac = c.ac != null ? c.ac : computed.ac;
  const hp = c.hpMax != null ? c.hpMax : computed.hpMax;
  const init = c.initiative != null ? c.initiative : computed.initiative;
  const spd = c.speed || computed.speed;
  const hd = c.hitDice || computed.hitDice;
  const cls = CLASSES_DATA[creatorState.className];
  const skillLimit = cls ? cls.skillChoices : 2;
  const selected = creatorState.skills.selected;
  const skillsHtml = SKILLS.map((s) => {
    const checked = selected.includes(s.id) ? ' checked' : '';
    return '<div class="creator-skill-item"><input type="checkbox" class="creator-skill-cb" id="cskill-' + s.id + '" data-skill="' + s.id + '"' + checked + '>' +
      '<label for="cskill-' + s.id + '">' + s.name + ' <span class="text-muted">(' + ABILITY_LABELS[s.attr] + ')</span></label></div>';
  }).join('');
  let casterHtml = '';
  if (cls && cls.isCaster) {
    const dc = c.spellDC != null ? c.spellDC : computed.spellDC;
    const atk = c.spellAttack != null ? c.spellAttack : computed.spellAttack;
    const attrLabel = SPELL_ABILITY_LABELS[cls.spellAbility] || '';
    casterHtml = '<div class="row g-2 mt-2"><div class="col-md-4"><label class="form-label">CD de magia</label>' +
      '<input type="number" class="form-control form-control-sm" id="creator-combat-dc" value="' + (dc ?? '') + '"></div>' +
      '<div class="col-md-4"><label class="form-label">Bônus ataque mágico</label>' +
      '<input type="number" class="form-control form-control-sm" id="creator-combat-spellatk" value="' + (atk ?? '') + '"></div>' +
      '<div class="col-md-4"><label class="form-label">Atributo</label>' +
      '<input type="text" class="form-control form-control-sm" readonly value="' + attrLabel + '"></div></div>';
  }
  return '<div class="creator-step-panel sheet-block"><h3 class="block-title">Etapa 5 — Combate e perícias</h3>' +
    '<p class="creator-hint">Valores calculados para nível 1. Você pode ajustá-los.</p>' +
    '<div class="row g-2">' +
    '<div class="col-md-3"><label class="form-label">Bônus de proficiência</label><input class="form-control form-control-sm" readonly value="+' + computed.profBonus + '"></div>' +
    '<div class="col-md-3"><label class="form-label">HP máximo</label><input type="number" class="form-control form-control-sm" id="creator-combat-hp" value="' + hp + '"></div>' +
    '<div class="col-md-3"><label class="form-label">Dados de vida</label><input class="form-control form-control-sm" id="creator-combat-hd" value="' + esc(hd) + '"></div>' +
    '<div class="col-md-3"><label class="form-label">Iniciativa</label><input class="form-control form-control-sm" id="creator-combat-init" value="' + esc(init) + '"></div>' +
    '<div class="col-md-3"><label class="form-label">Deslocamento</label><input class="form-control form-control-sm" id="creator-combat-speed" value="' + esc(spd) + '"></div>' +
    '<div class="col-md-3"><label class="form-label">CA</label><input type="number" class="form-control form-control-sm" id="creator-combat-ac" value="' + ac + '"></div>' +
    '</div>' +
    '<div class="alert alert-secondary small mt-2">A Classe de Armadura depende da armadura, escudo e características da classe. Este valor é uma sugestão inicial e pode ser ajustado.</div>' +
    casterHtml +
    '<h4 class="block-subtitle mt-3">Perícias proficientes <span class="badge bg-secondary" id="creatorSkillCount">' + selected.length + '/' + skillLimit + '</span></h4>' +
    '<p class="creator-hint">Recomendado: escolha ' + skillLimit + ' perícias para ' + esc(creatorState.className || 'sua classe') + '.</p>' +
    '<div class="creator-skill-grid">' + skillsHtml + '</div></div>';
}

function renderCreatorEquipmentRow(item) {
  return '<div class="creator-equipment-item" data-item-id="' + item.id + '">' +
    '<div class="row g-1 align-items-center">' +
    '<div class="col-5"><input class="form-control form-control-sm" data-ceq="name" placeholder="Nome" value="' + esc(item.name) + '"></div>' +
    '<div class="col-2"><input class="form-control form-control-sm" data-ceq="qty" placeholder="Qtd" value="' + esc(item.qty) + '"></div>' +
    '<div class="col-4"><input class="form-control form-control-sm" data-ceq="notes" placeholder="Obs." value="' + esc(item.notes) + '"></div>' +
    '<div class="col-1"><button type="button" class="btn btn-sm btn-outline-danger creator-remove-eq">×</button></div>' +
    '</div></div>';
}

function ensureCreatorEquipment() {
  if (creatorState.equipment.items.length) return;
  const cls = CLASSES_DATA[creatorState.className];
  if (!cls) return;
  creatorState.equipment.items = cls.startingEquipment.map((name) => ({
    id: generateId(), name, qty: '1', notes: '',
  }));
}

function renderCreatorStep6() {
  ensureCreatorEquipment();
  const cur = creatorState.equipment.currency;
  const itemsHtml = creatorState.equipment.items.map(renderCreatorEquipmentRow).join('');
  return '<div class="creator-step-panel sheet-block"><h3 class="block-title">Etapa 6 — Equipamento</h3>' +
    '<p class="creator-hint">Equipamento inicial da classe. Edite, remova ou adicione itens.</p>' +
    '<div class="d-flex justify-content-between mb-2"><span></span><button type="button" class="btn btn-sm btn-outline-primary" id="btnCreatorAddItem">+ Item</button></div>' +
    '<button type="button" class="btn btn-sm btn-outline-secondary mb-2" id="btnCreatorResetEquip">Restaurar equipamento da classe</button>' +
    '<div id="creatorEquipmentList">' + itemsHtml + '</div>' +
    '<h4 class="block-subtitle mt-3">Moedas</h4>' +
    '<div class="row g-2">' +
    ['cp', 'sp', 'ep', 'gp', 'pp'].map((k, i) => {
      const labels = ['PC', 'PP', 'PE', 'PO', 'PL'];
      return '<div class="col"><label class="form-label">' + labels[i] + '</label>' +
        '<input type="number" class="form-control form-control-sm" id="creator-cur-' + k + '" min="0" value="' + (cur[k] || 0) + '"></div>';
    }).join('') + '</div></div>';
}

function reviewOptionalField(label, value) {
  const text = String(value ?? '').trim();
  if (!text) return '';
  return '<dt>' + label + '</dt><dd class="review-text-block">' + esc(text).replace(/\n/g, '<br>') + '</dd>';
}

function renderCreatorStep7() {
  const id = creatorState.identity;
  const final = getFinalAbilities(creatorState);
  const computed = getComputedCombat(creatorState);
  const c = creatorState.combat;
  const ac = c.ac != null ? c.ac : computed.ac;
  const hp = c.hpMax != null ? c.hpMax : computed.hpMax;
  const cls = CLASSES_DATA[creatorState.className];
  const attrs = ABILITIES.map((a) => final[a] != null
    ? '<li>' + ABILITY_LABELS[a] + ': ' + final[a] + ' (' + formatModifier(calculateModifier(final[a])) + ')</li>' : '').join('');
  const skillsList = creatorState.skills.selected.map((sid) => {
    const sk = SKILLS.find((s) => s.id === sid);
    return sk ? '<li>' + sk.name + ' <span class="text-muted">(' + ABILITY_LABELS[sk.attr] + ')</span></li>' : '';
  }).join('');
  const identityExtras =
    reviewOptionalField('Aparência', id.appearance) +
    reviewOptionalField('Traços de personalidade', id.personality) +
    reviewOptionalField('Ideais', id.ideals) +
    reviewOptionalField('Vínculos', id.bonds) +
    reviewOptionalField('Defeitos', id.flaws);
  const equipList = creatorState.equipment.items.map((i) =>
    '<li>' + esc(i.qty) + '× ' + esc(i.name) + (i.notes ? ' — ' + esc(i.notes) : '') + '</li>'
  ).join('');
  let magic = '';
  if (cls && cls.isCaster) {
    const dc = c.spellDC != null ? c.spellDC : computed.spellDC;
    const atk = c.spellAttack != null ? c.spellAttack : computed.spellAttack;
    magic = '<div class="col-md-6"><dt>CD de magia</dt><dd>' + dc + '</dd></div>' +
      '<div class="col-md-6"><dt>Ataque mágico</dt><dd>' + formatModifier(atk ?? 0) + '</dd></div>';
  }
  return '<div class="creator-step-panel sheet-block"><h3 class="block-title">Etapa 7 — Revisão</h3>' +
    '<p class="creator-hint">Confira os dados antes de salvar na ficha principal.</p>' +
    '<dl class="row creator-review">' +
    '<div class="col-md-6"><dt>Nome</dt><dd>' + esc(id.name) + '</dd><dt>Jogador</dt><dd>' + esc(id.player) + '</dd>' +
    '<dt>Antecedente</dt><dd>' + esc(id.background || '—') + '</dd><dt>Tendência</dt><dd>' + esc(id.alignment || '—') + '</dd>' +
    '<dt>Raça</dt><dd>' + esc(creatorState.race.name) + '</dd><dt>Classe</dt><dd>' + esc(creatorState.className) + '</dd><dt>Nível</dt><dd>1</dd></div>' +
    '<div class="col-md-6"><dt>HP</dt><dd>' + hp + '</dd><dt>CA</dt><dd>' + ac + '</dd>' +
    '<dt>Iniciativa</dt><dd>' + esc(c.initiative != null ? c.initiative : computed.initiative) + '</dd>' +
    '<dt>Deslocamento</dt><dd>' + esc(c.speed || computed.speed) + '</dd><dt>Proficiência</dt><dd>+2</dd></div>' +
  magic +
    '<div class="col-12"><dt>Atributos</dt><dd><ul class="mb-0">' + attrs + '</ul></dd></div>' +
    (identityExtras ? '<div class="col-12"><h4 class="block-subtitle mt-2 mb-1">Personalidade e aparência</h4>' + identityExtras + '</div>' : '') +
    '<div class="col-md-6"><dt>Perícias</dt><dd><ul class="mb-0">' + (skillsList || '<li class="text-muted">Nenhuma selecionada</li>') + '</ul></dd></div>' +
    '<div class="col-md-6"><dt>Equipamento</dt><dd><ul class="mb-0">' + (equipList || '<li>—</li>') + '</ul></dd></div>' +
    '</dl></div>';
}

function renderCreatorStep() {
  const fns = [null, renderCreatorStep1, renderCreatorStep2, renderCreatorStep3, renderCreatorStep4, renderCreatorStep5, renderCreatorStep6, renderCreatorStep7];
  const container = document.getElementById('creatorStepContainer');
  if (!container || !creatorState) return;
  container.innerHTML = fns[creatorState.step]();
  renderCreatorProgress();
  renderCreatorSidebar();
  showCreatorValidation([]);
}

function goToStep(n) {
  if (n < 1 || n > 7) return;
  collectCreatorFromDOM();
  creatorState.step = n;
  if (n === 6) ensureCreatorEquipment();
  if (n === 5 && creatorState.combat.ac == null) {
    const computed = getComputedCombat(creatorState);
    creatorState.combat.ac = computed.ac;
    creatorState.combat.hpMax = computed.hpMax;
    creatorState.combat.initiative = computed.initiative;
    creatorState.combat.speed = computed.speed;
    creatorState.combat.hitDice = computed.hitDice;
    if (computed.spellDC != null) creatorState.combat.spellDC = computed.spellDC;
    if (computed.spellAttack != null) creatorState.combat.spellAttack = computed.spellAttack;
  }
  renderCreatorStep();
  saveCreatorDraft();
  updateDraftBanner();
}

function applyCreatorToSheet() {
  collectCreatorFromDOM();
  const final = getFinalAbilities(creatorState);
  const computed = getComputedCombat(creatorState);
  const c = creatorState.combat;
  const cls = CLASSES_DATA[creatorState.className];
  const race = RACES_DATA[creatorState.race.name];

  characterState = createDefaultState();
  const id = creatorState.identity;
  characterState.basics = {
    name: id.name, player: id.player, race: creatorState.race.name,
    class: creatorState.className, level: 1, background: id.background,
    alignment: id.alignment, xp: 0,
  };
  characterState.traits = {
    personality: id.personality, ideals: id.ideals, bonds: id.bonds, flaws: id.flaws,
    raceFeatures: '', classFeatures: '', proficiencies: '', notes: '',
  };
  let profText = '';
  if (race) profText += 'Idiomas: ' + race.languages;
  if (creatorState.race.extraLanguage) profText += (profText ? '; ' : '') + creatorState.race.extraLanguage;
  if (cls) profText += (profText ? '\n' : '') + 'Proficiências: ' + cls.proficiencies;
  characterState.traits.proficiencies = profText;

  let additional = '';
  if (id.appearance) additional = 'Aparência: ' + id.appearance;
  characterState.details.additional = additional;

  ABILITIES.forEach((a) => {
    if (final[a] != null) characterState.abilities[a] = final[a];
  });

  if (cls) {
    cls.savingThrows.forEach((a) => { characterState.savingThrows[a] = true; });
  }
  SKILLS.forEach((s) => {
    characterState.skills[s.id] = creatorState.skills.selected.includes(s.id);
  });

  characterState.combat = {
    ac: c.ac != null ? c.ac : computed.ac,
    initiative: c.initiative != null ? c.initiative : computed.initiative,
    speed: c.speed || computed.speed,
    hpMax: c.hpMax != null ? c.hpMax : computed.hpMax,
    hpCurrent: c.hpMax != null ? c.hpMax : computed.hpMax,
    hpTemp: 0,
    hitDice: c.hitDice || computed.hitDice,
    inspiration: false,
  };
  characterState.profBonus = { value: 2, manual: false };
  characterState.currency = { ...creatorState.equipment.currency };
  characterState.equipment = creatorState.equipment.items.map((item) => ({
    id: item.id, name: item.name, qty: String(item.qty), weight: '', description: item.notes || '',
  }));

  if (cls && cls.isCaster) {
    const attrLabel = SPELL_ABILITY_LABELS[cls.spellAbility] || '';
    const dc = c.spellDC != null ? c.spellDC : computed.spellDC;
    const atk = c.spellAttack != null ? c.spellAttack : computed.spellAttack;
    characterState.spells.casterClass = creatorState.className;
    characterState.spells.ability = attrLabel;
    characterState.spells.saveDC = String(dc);
    characterState.spells.attackBonus = formatModifier(atk ?? 0);
  }

  localStorage.removeItem(CREATOR_DRAFT_KEY);
  applyStateToDOM();
  recalculateAll();
  saveToStorage(true);

  const tab = document.getElementById('tab-main-btn');
  if (tab) bootstrap.Tab.getOrCreateInstance(tab).show();

  showSaveToast('Personagem criado e salvo na ficha!');
  creatorState = createDefaultCreatorState();
  updateDraftBanner();
  renderCreatorStep();
}

function refreshAbilitySummary() {
  const tbody = document.getElementById('creatorAbilitySummary');
  if (tbody) tbody.innerHTML = renderAbilityBuilderRows();
  const spentEl = document.getElementById('creator-pb-spent');
  const remEl = document.getElementById('creator-pb-remaining');
  if (spentEl && creatorState.abilities.method === 'pointbuy') {
    const spent = pointBuySpent(creatorState.abilities.base);
    spentEl.textContent = spent;
    if (remEl) {
      remEl.textContent = 27 - spent;
      remEl.classList.toggle('text-danger', spent > 27);
    }
    ABILITIES.forEach((a) => {
      const el = document.getElementById('creator-pb-val-' + a);
      if (el) el.textContent = creatorState.abilities.base[a];
      const hid = document.getElementById('creator-pb-' + a);
      if (hid) hid.value = creatorState.abilities.base[a];
    });
  }
  renderCreatorSidebar();
}

function bindCreatorEvents() {
  const root = document.getElementById('tab-creator');
  if (!root) return;

  document.getElementById('btnCreatorNext')?.addEventListener('click', () => {
    collectCreatorFromDOM();
    const v = validateStep(creatorState.step);
    if (!v.ok) { showCreatorValidation(v.messages); return; }
    goToStep(creatorState.step + 1);
  });
  document.getElementById('btnCreatorBack')?.addEventListener('click', () => {
    collectCreatorFromDOM();
    goToStep(creatorState.step - 1);
  });
  document.getElementById('btnCreatorSave')?.addEventListener('click', () => {
    const v = validateStep(7);
    if (!v.ok) { showCreatorValidation(v.messages); return; }
    applyCreatorToSheet();
  });
  document.getElementById('btnCreatorReset')?.addEventListener('click', () => {
    if (!confirm('Reiniciar a criação? O rascunho será apagado.')) return;
    localStorage.removeItem(CREATOR_DRAFT_KEY);
    creatorState = createDefaultCreatorState();
    renderCreatorStep();
    updateDraftBanner();
    showCreatorValidation([]);
  });
  document.getElementById('btnCreatorDice')?.addEventListener('click', () => diceModal?.show());
  document.getElementById('btnContinueDraft')?.addEventListener('click', () => {
    if (loadCreatorDraft()) {
      const tab = document.getElementById('tab-creator-btn');
      if (tab) bootstrap.Tab.getOrCreateInstance(tab).show();
      renderCreatorStep();
    }
    updateDraftBanner();
  });
  document.getElementById('btnDiscardDraft')?.addEventListener('click', () => {
    localStorage.removeItem(CREATOR_DRAFT_KEY);
    updateDraftBanner();
  });

  root.addEventListener('change', (e) => {
    if (e.target.id === 'creator-race') {
      creatorState.race.name = e.target.value;
      creatorState.race.halfElfBonuses = [null, null];
      creatorState.race.extraLanguage = '';
      renderCreatorStep();
      refreshAbilitySummary();
      debouncedSaveCreatorDraft();
    }
    if (e.target.id === 'creator-class') {
      creatorState.className = e.target.value;
      creatorState.equipment.items = [];
      creatorState.combat = { ac: null, hpMax: null, initiative: null, speed: null, hitDice: null, spellDC: null, spellAttack: null };
      renderCreatorStep();
      debouncedSaveCreatorDraft();
    }
    if (e.target.id === 'creator-halfelf-1' || e.target.id === 'creator-halfelf-2') {
      const he1 = document.getElementById('creator-halfelf-1');
      const he2 = document.getElementById('creator-halfelf-2');
      if (he1) creatorState.race.halfElfBonuses[0] = he1.value || null;
      if (he2) creatorState.race.halfElfBonuses[1] = he2.value || null;
      refreshAbilitySummary();
      debouncedSaveCreatorDraft();
    }
    if (e.target.name === 'ability-method') {
      creatorState.abilities.method = e.target.value;
      renderCreatorStep();
      debouncedSaveCreatorDraft();
    }
    if (e.target.classList.contains('creator-roll-assign')) {
      creatorState.abilities.assignedRolls[e.target.dataset.ability] = e.target.value ? Number(e.target.value) : undefined;
      refreshAbilitySummary();
      debouncedSaveCreatorDraft();
    }
    if (e.target.classList.contains('creator-std-assign')) {
      creatorState.abilities.standardAssigned[e.target.dataset.ability] = e.target.value ? Number(e.target.value) : undefined;
      refreshAbilitySummary();
      debouncedSaveCreatorDraft();
    }
    if (e.target.classList.contains('creator-skill-cb')) {
      const id = e.target.dataset.skill;
      const cls = CLASSES_DATA[creatorState.className];
      const limit = cls ? cls.skillChoices : 2;
      let sel = creatorState.skills.selected.filter((s) => s !== id);
      if (e.target.checked) sel.push(id);
      creatorState.skills.selected = sel;
      const countEl = document.getElementById('creatorSkillCount');
      if (countEl) countEl.textContent = sel.length + '/' + limit;
      debouncedSaveCreatorDraft();
    }
  });

  root.addEventListener('input', (e) => {
    if (e.target.closest('#tab-creator') && !e.target.classList.contains('creator-skill-cb')) {
      debouncedSaveCreatorDraft();
    }
  });

  root.addEventListener('click', (e) => {
    if (e.target.id === 'btnRollAllAbilities') {
      creatorState.abilities.rolledPool = [];
      creatorState.abilities.assignedRolls = {};
      creatorState.abilities.rollDetails = {};
      for (let i = 0; i < 6; i++) creatorState.abilities.rolledPool.push(roll4d6DropLowest().total);
      renderCreatorStep();
      debouncedSaveCreatorDraft();
    }
    if (e.target.classList.contains('creator-roll-one')) {
      const a = e.target.dataset.ability;
      const result = roll4d6DropLowest();
      creatorState.abilities.rollDetails[a] = result;
      creatorState.abilities.assignedRolls[a] = result.total;
      renderCreatorStep();
      debouncedSaveCreatorDraft();
    }
    if (e.target.classList.contains('creator-pb-inc')) {
      const a = e.target.dataset.ability;
      const cur = creatorState.abilities.base[a] ?? 8;
      if (cur < 15) creatorState.abilities.base[a] = cur + 1;
      refreshAbilitySummary();
      debouncedSaveCreatorDraft();
    }
    if (e.target.classList.contains('creator-pb-dec')) {
      const a = e.target.dataset.ability;
      const cur = creatorState.abilities.base[a] ?? 8;
      if (cur > 8) creatorState.abilities.base[a] = cur - 1;
      refreshAbilitySummary();
      debouncedSaveCreatorDraft();
    }
    if (e.target.id === 'btnCreatorAddItem') {
      creatorState.equipment.items.push({ id: generateId(), name: '', qty: '1', notes: '' });
      document.getElementById('creatorEquipmentList')?.insertAdjacentHTML('beforeend', renderCreatorEquipmentRow(creatorState.equipment.items[creatorState.equipment.items.length - 1]));
      debouncedSaveCreatorDraft();
    }
    if (e.target.id === 'btnCreatorResetEquip') {
      creatorState.equipment.items = [];
      ensureCreatorEquipment();
      renderCreatorStep();
      debouncedSaveCreatorDraft();
    }
    if (e.target.classList.contains('creator-remove-eq')) {
      const row = e.target.closest('.creator-equipment-item');
      if (row) {
        creatorState.equipment.items = creatorState.equipment.items.filter((i) => i.id !== row.dataset.itemId);
        row.remove();
        debouncedSaveCreatorDraft();
      }
    }
  });
}

function initCreator() {
  creatorState = createDefaultCreatorState();
  renderCreatorStep();
  updateDraftBanner();
  bindCreatorEvents();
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
  initCreator();
}

document.addEventListener('DOMContentLoaded', init);
