// src/data/questionBank.js
// 100 Grade 5 Metric Mass Conversion questions across 10 themed market districts.

function randInt(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function shuffleArray(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function pick(arr) {
  return arr[Math.floor(Math.random() * arr.length)];
}

export const DISTRICT_NAMES = [
  'Fruit & Veggie Stall',
  'Candy Counter',
  'Bakery Corner',
  'Pet Supplies Shelf',
  'Farm Basket Stand',
  'Dairy Aisle',
  'Parcel Post Counter',
  'Weightlifting Zone',
  'Delivery Depot',
  'Grand Market Finale',
];

export const DISTRICT_ICONS = ['🍎', '🍬', '🥖', '🐾', '🌾', '🧀', '📮', '🏋️', '🚚', '🎉'];
export const DISTRICT_DIFFS = ['Easy', 'Easy', 'Easy', 'Medium', 'Medium', 'Medium', 'Medium', 'Hard', 'Hard', 'Hard'];

const MARKET_NAMES = ['Zara', 'Milo', 'Sam', 'Priya', 'Ben', 'Aisha', 'Noah', 'Zoe', 'Ravi', 'Ella', 'Liam', 'Grace'];
const FEMALE_NAMES = ['Zara', 'Priya', 'Aisha', 'Zoe', 'Ella', 'Grace'];
function pronoun(name) { return FEMALE_NAMES.includes(name) ? 'she' : 'he'; }

const WORLD_THEMES = [
  { icon: '🍎', subject: 'the fruit stall',           verb: 'weighed' },
  { icon: '🍬', subject: 'the candy counter',         verb: 'weighed' },
  { icon: '🥖', subject: 'the bakery corner',         verb: 'weighed' },
  { icon: '🐾', subject: 'the pet supplies shelf',    verb: 'packed' },
  { icon: '🌾', subject: 'the farm basket stand',     verb: 'harvested' },
  { icon: '🧀', subject: 'the dairy aisle',           verb: 'weighed' },
  { icon: '📮', subject: 'the parcel post counter',   verb: 'weighed' },
  { icon: '🏋️', subject: 'the weightlifting zone',    verb: 'lifted' },
  { icon: '🚚', subject: 'the delivery depot',        verb: 'loaded' },
  { icon: '🎉', subject: 'the Grand Market Finale',   verb: 'weighed' },
];

function generateDistractors(correct, min = 0, max = 10000) {
  const isDecimal = !Number.isInteger(correct);
  const offsets = isDecimal ? [0.1, 0.2, 0.5, -0.1, -0.2, -0.5, 1, -1] : [1, 2, 5, 10, -1, -2, -5, -10, 100, -100];
  const opts = new Set([correct]);
  const shuffled = shuffleArray(offsets);
  for (const off of shuffled) {
    if (opts.size >= 4) break;
    let candidate = correct + off;
    if (isDecimal) candidate = Math.round(candidate * 100) / 100;
    if (candidate >= min && candidate <= max && candidate !== correct && candidate >= 0) opts.add(candidate);
  }
  while (opts.size < 4) {
    const candidate = isDecimal
      ? Math.round((correct + randInt(1, 10) / 10) * 100) / 100
      : correct + randInt(10, 50);
    if (candidate >= 0 && candidate !== correct) opts.add(candidate);
  }
  return shuffleArray([...opts]).map(String);
}

// 10 Question Generators
function genQ1(id, diff, theme) {
  const kg = diff === 1 ? randInt(1, 9) : diff === 2 ? randInt(2, 25) : randInt(5, 60);
  const g = kg * 1000;
  const toGrams = Math.random() > 0.5;
  const questionText = toGrams
    ? `${theme.icon} At ${theme.subject}, convert ${kg} kg to grams (g).`
    : `${theme.icon} At ${theme.subject}, convert ${g} g to kilograms (kg).`;
  const correctAnswer = toGrams ? `${g} g` : `${kg} kg`;
  const opts = toGrams
    ? generateDistractors(g, 100, g * 2 + 1000).map(v => `${v} g`)
    : generateDistractors(kg, 1, kg * 2 + 10).map(v => `${v} kg`);
  return {
    id, category: 'DIRECT CONVERSION', visual: 'ladder',
    questionText,
    hint1: '1 kilogram (kg) = 1,000 grams (g).',
    hint2: toGrams ? `Multiply ${kg} × 1,000.` : `Divide ${g} ÷ 1,000.`,
    explanation: `${kg} kg is exactly equal to ${g} g.`,
    options: shuffleArray([...new Set([correctAnswer, ...opts])]).slice(0, 4),
    correctAnswer,
  };
}

function genQ2(id, diff, theme) {
  const kg = diff === 1 ? randInt(1, 8) : randInt(2, 20);
  const g = kg * 1000;
  const askGrams = Math.random() > 0.5;
  const questionText = askGrams
    ? `${theme.icon} Complete the equation: ${kg} kg = ___ g`
    : `${theme.icon} Complete the equation: ${g} g = ___ kg`;
  const correctAnswer = askGrams ? String(g) : String(kg);
  return {
    id, category: 'EQUATION COMPLETION', visual: 'sentence',
    questionText,
    hint1: 'Multiply by 1,000 going from kg to g; divide by 1,000 from g to kg.',
    hint2: askGrams ? `${kg} × 1,000 = ?` : `${g} ÷ 1,000 = ?`,
    explanation: `${kg} kg = ${g} g.`,
    options: generateDistractors(askGrams ? g : kg, 0, (askGrams ? g : kg) * 2 + 10),
    correctAnswer,
  };
}

function genQ3(id, diff, theme) {
  const multiplier = diff === 1 ? randInt(1, 80) : diff === 2 ? randInt(50, 350) : randInt(100, 850);
  const g = multiplier * 10;
  const kg = Math.round((g / 1000) * 100) / 100;
  const questionText = `${theme.icon} Express ${g} g in kilograms (kg) as a decimal:`;
  const correctAnswer = `${kg} kg`;
  const opts = generateDistractors(kg, 0.01, kg * 2 + 2).map(v => `${v} kg`);
  return {
    id, category: 'DECIMAL NOTATION', visual: 'sentence',
    questionText,
    hint1: 'Divide the number of grams by 1,000 to convert into kilograms.',
    hint2: `${g} ÷ 1,000 = ${kg} kg.`,
    explanation: `${g} g = ${kg} kg.`,
    options: shuffleArray([...new Set([correctAnswer, ...opts])]).slice(0, 4),
    correctAnswer,
  };
}

function genQ4(id, diff, theme) {
  const name1 = pick(MARKET_NAMES);
  let name2 = pick(MARKET_NAMES);
  while (name2 === name1) name2 = pick(MARKET_NAMES);
  const kgVal = randInt(1, 10);
  let gVal = randInt(kgVal * 800, kgVal * 1200);
  while (gVal === kgVal * 1000) gVal += 150;
  const isKgHeavier = kgVal * 1000 > gVal;
  const opt1 = `${name1} (${kgVal} kg)`;
  const opt2 = `${name2} (${gVal} g)`;
  const correctAnswer = isKgHeavier ? opt1 : opt2;
  const questionText = `${theme.icon} At ${theme.subject}, ${name1} ${theme.verb} ${kgVal} kg and ${name2} ${theme.verb} ${gVal} g. Whose mass was heavier?`;
  return {
    id, category: 'COMPARE MASSES', visual: 'compare',
    questionText,
    hint1: 'Convert both masses into grams first before comparing.',
    hint2: `${kgVal} kg = ${kgVal * 1000} g. Now compare ${kgVal * 1000} g with ${gVal} g.`,
    explanation: `${kgVal} kg = ${kgVal * 1000} g, so ${isKgHeavier ? name1 : name2} is heavier.`,
    options: [opt1, opt2],
    correctAnswer,
  };
}

function genQ5(id, diff, theme) {
  const items = [
    { label: '1.8 kg', g: 1800 },
    { label: '1,500 g', g: 1500 },
    { label: '2.2 kg', g: 2200 },
    { label: '2,050 g', g: 2050 },
  ];
  const maxG = Math.max(...items.map(it => it.g));
  const correctAnswer = items.find(it => it.g === maxG).label;
  const questionText = `${theme.icon} Four customer packages at ${theme.subject} were weighed: 1.8 kg, 1,500 g, 2.2 kg, 2,050 g. Which package is the heaviest?`;
  return {
    id, category: 'ORDER MASSES', visual: 'ribbon',
    questionText,
    hint1: 'Convert all 4 items into grams: 1.8 kg = 1800 g, 2.2 kg = 2200 g.',
    hint2: 'Compare 1800 g, 1500 g, 2200 g, 2050 g.',
    explanation: '2.2 kg (2,200 g) has the largest mass.',
    options: items.map(it => it.label),
    correctAnswer,
  };
}

function genQ6(id, diff, theme) {
  const kg = randInt(2, 9);
  const isTrue = Math.random() > 0.5;
  const gShown = isTrue ? kg * 1000 : kg * 100;
  const questionText = `${theme.icon} True or False: ${kg} kg is equal to ${gShown} g.`;
  const correctAnswer = isTrue ? 'True' : 'False';
  return {
    id, category: 'TRUE OR FALSE', visual: 'sentence',
    questionText,
    hint1: '1 kg = 1,000 g.',
    hint2: `${kg} kg = ${kg * 1000} g.`,
    explanation: `${kg} kg = ${kg * 1000} g, so the statement is ${correctAnswer}.`,
    options: ['True', 'False'],
    correctAnswer,
  };
}

function genQ7(id, diff, theme) {
  const name = pick(MARKET_NAMES);
  const kg = randInt(3, 12);
  const g = kg * 1000;
  const questionText = `${theme.icon} ${name} packed ${kg} kg of fresh produce at ${theme.subject}. How many grams is that in total?`;
  const correctAnswer = `${g} g`;
  const opts = generateDistractors(g, 500, g * 2 + 1000).map(v => `${v} g`);
  return {
    id, category: 'WORD PROBLEM', visual: 'none',
    questionText,
    hint1: 'Each kilogram contains 1,000 grams.',
    hint2: `Multiply: ${kg} × 1,000 = ?`,
    explanation: `${kg} kg = ${g} g.`,
    options: shuffleArray([...new Set([correctAnswer, ...opts])]).slice(0, 4),
    correctAnswer,
  };
}

function genQ8(id, diff, theme) {
  const kg = randInt(2, 8);
  const extraG = randInt(200, 800);
  const totalG = kg * 1000 + extraG;
  const totalKg = Math.round((totalG / 1000) * 100) / 100;
  const name = pick(MARKET_NAMES);
  const questionText = `${theme.icon} ${name} placed ${kg} kg of flour on the scale, then added another ${extraG} g. What is the total mass in kilograms (kg)?`;
  const correctAnswer = `${totalKg} kg`;
  const opts = generateDistractors(totalKg, 0.5, totalKg * 2 + 2).map(v => `${v} kg`);
  return {
    id, category: 'MIXED ADDITION', visual: 'ladder',
    questionText,
    hint1: `Convert ${extraG} g into kilograms: ${extraG} ÷ 1,000 = ${extraG / 1000} kg.`,
    hint2: `Add ${kg} + ${extraG / 1000} kg.`,
    explanation: `${kg} kg + ${extraG / 1000} kg = ${totalKg} kg.`,
    options: shuffleArray([...new Set([correctAnswer, ...opts])]).slice(0, 4),
    correctAnswer,
  };
}

function genQ9(id, diff, theme) {
  const sackKg = randInt(5, 15);
  const bagG = randInt(1200, 3500);
  const totalG = sackKg * 1000 + bagG;
  const questionText = `${theme.icon} A large sack weighs ${sackKg} kg and a smaller bag weighs ${bagG} g. What is their combined total mass in grams (g)?`;
  const correctAnswer = `${totalG} g`;
  const opts = generateDistractors(totalG, 1000, totalG * 2 + 2000).map(v => `${v} g`);
  return {
    id, category: 'MULTI-STEP PROBLEM', visual: 'none',
    questionText,
    hint1: `Convert ${sackKg} kg into grams first: ${sackKg} × 1,000 = ${sackKg * 1000} g.`,
    hint2: `Add: ${sackKg * 1000} g + ${bagG} g.`,
    explanation: `${sackKg * 1000} g + ${bagG} g = ${totalG} g.`,
    options: shuffleArray([...new Set([correctAnswer, ...opts])]).slice(0, 4),
    correctAnswer,
  };
}

function genQ10(id, diff, theme) {
  const dialG = randInt(2, 9) * 500;
  const dialKg = dialG / 1000;
  const questionText = `${theme.icon} A market dial scale needle points to ${dialKg} kg. How many grams does that represent?`;
  const correctAnswer = `${dialG} g`;
  const opts = generateDistractors(dialG, 200, dialG * 2 + 1000).map(v => `${v} g`);
  return {
    id, category: 'SCALE READING', visual: 'dial',
    questionText,
    hint1: 'Every 1 kg on the dial equals 1,000 g.',
    hint2: `${dialKg} × 1,000 = ?`,
    explanation: `${dialKg} kg = ${dialG} g.`,
    options: shuffleArray([...new Set([correctAnswer, ...opts])]).slice(0, 4),
    correctAnswer,
  };
}

const TYPE_GENERATORS = [genQ1, genQ2, genQ3, genQ4, genQ5, genQ6, genQ7, genQ8, genQ9, genQ10];

export function generateSessionQuestions() {
  const allQuestions = [];
  for (let distIdx = 0; distIdx < 10; distIdx++) {
    const theme = WORLD_THEMES[distIdx];
    const diff = distIdx < 3 ? 1 : distIdx < 7 ? 2 : 3;
    const districtQs = TYPE_GENERATORS.map((genFn, i) => {
      const q = genFn(`q_d${distIdx}_${i}`, diff, theme);
      q.district = distIdx;
      return q;
    });
    shuffleArray(districtQs).forEach(q => allQuestions.push(q));
  }
  return allQuestions;
}

export default generateSessionQuestions;
