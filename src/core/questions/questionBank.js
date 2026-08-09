// src/core/questions/questionBank.js
// Procedural question generator — 100 questions, 10 types, 10 worlds.
// Topic: Measurement — Mass Metric Conversions (Grade 5).
//
// Every world's 10 questions are generated around that world's own theme
// (see WORLD_THEMES) — e.g. "Candy Counter" questions are about sweets
// weighed in grams, "Delivery Depot" questions are about crate masses in
// kg — rather than drawing from one generic, world-agnostic pool.
import { BADGES } from '../../config/worlds.config.js';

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

function pick(arr) { return arr[Math.floor(Math.random() * arr.length)]; }

// The single adjacent metric mass unit pair taught at this level:
// [bigUnit, smallUnit, factor (1 big = factor small)]
const PAIRS = { KG_G: ['kg', 'g', 1000] };

const MARKET_NAMES = ['Zara', 'Milo', 'Sam', 'Priya', 'Ben', 'Aisha', 'Noah', 'Zoe', 'Ravi', 'Ella', 'Liam', 'Grace'];
const FEMALE_NAMES = ['Zara', 'Priya', 'Aisha', 'Zoe', 'Ella', 'Grace'];
function pronoun(name) { return FEMALE_NAMES.includes(name) ? 'she' : 'he'; }

// ── World themes ────────────────────────────────────────────────────────
// Mirrors the 10 worlds in config/worlds.config.js (by index). Each theme
// supplies the subject/verb every question in that world is built around.
// Every world uses the same kg/g pair — that's the only adjacent metric
// mass pair taught at Primary level — but the subject keeps each world's
// 10 questions feeling distinct and on-theme.
const WORLD_THEMES = [
  { icon: '🍎', subject: 'the fruit stall',           verb: 'weighed',   pairs: [PAIRS.KG_G] }, // 0 Fruit Stall
  { icon: '🍬', subject: 'the candy counter',         verb: 'weighed',   pairs: [PAIRS.KG_G] }, // 1 Candy Counter
  { icon: '🥖', subject: 'the bakery corner',         verb: 'weighed',   pairs: [PAIRS.KG_G] }, // 2 Bakery Corner
  { icon: '🐾', subject: 'the pet supplies shelf',    verb: 'packed',    pairs: [PAIRS.KG_G] }, // 3 Pet Supplies
  { icon: '🌾', subject: 'the farm basket stand',     verb: 'harvested', pairs: [PAIRS.KG_G] }, // 4 Farm Basket Stand
  { icon: '🧀', subject: 'the dairy aisle',           verb: 'weighed',   pairs: [PAIRS.KG_G] }, // 5 Dairy Aisle
  { icon: '📮', subject: 'the parcel post counter',   verb: 'weighed',   pairs: [PAIRS.KG_G] }, // 6 Parcel Post Counter
  { icon: '🏋️', subject: 'the weightlifting zone',    verb: 'lifted',    pairs: [PAIRS.KG_G] }, // 7 Weightlifting Zone
  { icon: '🚚', subject: 'the delivery depot',        verb: 'loaded',    pairs: [PAIRS.KG_G] }, // 8 Delivery Depot
  { icon: '🎉', subject: 'the whole Market Day',      verb: 'weighed',   pairs: [PAIRS.KG_G] }, // 9 Finale
];

function themePair(theme) { return pick(theme.pairs); }

// Distractor generator — works for both whole-number and 1–2dp decimal answers.
function generateDistractors(correct, min, max) {
  const isDecimal = !Number.isInteger(correct);
  const offsets = isDecimal ? [0.1, 0.2, 0.5, -0.1, -0.2, -0.5, 1, -1] : [1, 2, 3, -1, -2, -3, 5, -5];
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
      ? Math.round((correct + randInt(2, 10) / 10) * 100) / 100
      : correct + randInt(6, 12);
    if (candidate >= 0 && candidate !== correct) opts.add(candidate);
  }
  return shuffleArray([...opts]);
}

// A clean unit pair (from the world's theme) with a whole-number "big" value scaled by difficulty.
function genPair(diff, theme) {
  const [unitBig, unitSmall, factor] = themePair(theme);
  const range = diff === 1 ? [1, 9] : diff === 2 ? [2, 25] : [3, 60];
  const big = randInt(range[0], range[1]);
  const small = big * factor;
  return { unitBig, unitSmall, factor, big, small };
}

// A themed pair generated to produce a genuine decimal "big" value.
function genDecimalPair(diff, theme) {
  const [unitBig, unitSmall, factor] = themePair(theme);
  const step = factor >= 100 ? factor / 100 : 1; // kg/g → 2dp granularity (multiples of 10 g)
  const maxMultiplier = diff === 1 ? 90 : diff === 2 ? 300 : 900;
  const multiplier = randInt(1, maxMultiplier);
  const small = multiplier * step;
  const big = Math.round((small / factor) * 100) / 100;
  return { unitBig, unitSmall, factor, big, small };
}

const G_PER = { kg: 1000, g: 1 };

// The 2 units a theme's subject realistically spans, for comparison/order questions.
function themeUnits(theme) {
  const set = new Set();
  theme.pairs.forEach(([big, small]) => { set.add(big); set.add(small); });
  return [...set];
}

// Q1: Direct conversion, either direction — conversion scale diagram
function genQ1(id, diff, theme) {
  const { unitBig, unitSmall, factor, big, small } = genPair(diff, theme);
  const toSmall = Math.random() > 0.5;
  const questionText = toSmall
    ? `${theme.icon} At ${theme.subject}, convert ${big} ${unitBig} to ${unitSmall}.`
    : `${theme.icon} At ${theme.subject}, convert ${small} ${unitSmall} to ${unitBig}.`;
  const correctAnswer = toSmall ? small : big;
  const max = toSmall ? small * 2 : big * 2 + 5;
  return {
    id, type: 'unit_convert_direct', world: 0, difficulty: diff,
    unitBig, unitSmall, factor, big, small,
    questionText, visual: 'ladder',
    hint1: `1 ${unitBig} = ${factor} ${unitSmall}.`,
    hint2: toSmall ? `Multiply ${big} × ${factor}.` : `Divide ${small} ÷ ${factor}.`,
    explanation: `${big} ${unitBig} = ${small} ${unitSmall}.`,
    options: generateDistractors(correctAnswer, 0, max),
    correctAnswer,
  };
}

// Q2: Fill-in-the-blank equation — sentence style
function genQ2(id, diff, theme) {
  const { unitBig, unitSmall, factor, big, small } = genPair(diff, theme);
  const askSmall = Math.random() > 0.5;
  const questionText = askSmall
    ? `${theme.icon} ${theme.subject[0].toUpperCase()}${theme.subject.slice(1)}: ${big} ${unitBig}  =  ___ ${unitSmall}`
    : `${theme.icon} ${theme.subject[0].toUpperCase()}${theme.subject.slice(1)}: ${small} ${unitSmall}  =  ___ ${unitBig}`;
  const correctAnswer = askSmall ? small : big;
  const max = askSmall ? small * 2 : big * 2 + 5;
  return {
    id, type: 'unit_convert_blank', world: 0, difficulty: diff,
    unitBig, unitSmall, factor, big, small,
    questionText, visual: 'sentence',
    hint1: `1 ${unitBig} = ${factor} ${unitSmall}.`,
    hint2: askSmall ? `${big} × ${factor} = ?` : `${small} ÷ ${factor} = ?`,
    explanation: `${big} ${unitBig} = ${small} ${unitSmall}.`,
    options: generateDistractors(correctAnswer, 0, max),
    correctAnswer,
  };
}

// Q3: Express the smaller unit as a decimal of the larger unit
function genQ3(id, diff, theme) {
  const { unitBig, unitSmall, small, big } = genDecimalPair(diff, theme);
  const questionText = `${theme.icon} At ${theme.subject}: ${small} ${unitSmall}  =  ___ ${unitBig}`;
  return {
    id, type: 'decimal_notation', world: 0, difficulty: diff,
    unitBig, unitSmall, small, big,
    questionText, visual: 'sentence',
    hint1: `Divide by how many ${unitSmall} make 1 ${unitBig}.`,
    hint2: `${small} ÷ = ${big} ${unitBig}.`,
    explanation: `${small} ${unitSmall} = ${big} ${unitBig}.`,
    options: generateDistractors(big, 0, Math.max(big * 3, 5)),
    correctAnswer: big,
  };
}

// Q4: Compare two masses (both from this world's subject) — which is heavier?
function genQ4(id, diff, theme) {
  const units = themeUnits(theme);
  const u1 = pick(units);
  let u2 = pick(units);
  if (units.length > 1) while (u2 === u1) u2 = pick(units);
  const range = diff === 1 ? [1, 20] : diff === 2 ? [1, 100] : [1, 500];
  let v1 = randInt(range[0], range[1]);
  let v2 = randInt(range[0], range[1]);
  let g1 = v1 * G_PER[u1];
  let g2 = v2 * G_PER[u2];
  while (g1 === g2) { v2 = randInt(range[0], range[1]); g2 = v2 * G_PER[u2]; }
  const name1 = pick(MARKET_NAMES);
  let name2 = pick(MARKET_NAMES);
  while (name2 === name1) name2 = pick(MARKET_NAMES);
  const opt1 = `${v1} ${u1}`;
  const opt2 = `${v2} ${u2}`;
  const correctAnswer = g1 > g2 ? opt1 : opt2;
  return {
    id, type: 'mixed_compare', world: 0, difficulty: diff,
    questionText: `${theme.icon} At ${theme.subject}, ${name1} ${theme.verb} ${opt1} and ${name2} ${theme.verb} ${opt2}. Whose mass was heavier?`,
    visual: 'none',
    hint1: `Convert both masses to the same unit first.`,
    hint2: `Try converting everything to grams to compare.`,
    explanation: `${opt1} = ${g1} g and ${opt2} = ${g2} g, so ${g1 > g2 ? name1 : name2} was heavier.`,
    options: [`${name1} (${opt1})`, `${name2} (${opt2})`],
    correctAnswer: g1 > g2 ? `${name1} (${opt1})` : `${name2} (${opt2})`,
  };
}

// Q5: Which of 4 mixed-unit masses (from this world's subject) is the heaviest?
function genQ5(id, diff, theme) {
  const units = themeUnits(theme);
  const range = diff === 1 ? [1, 15] : diff === 2 ? [1, 60] : [1, 300];
  const items = [];
  const usedUnits = shuffleArray(units.length >= 4 ? units : [...units, ...units, ...units, ...units]);
  for (let i = 0; i < 4; i++) {
    const u = usedUnits[i % usedUnits.length];
    const v = randInt(range[0], range[1]);
    items.push({ label: `${v} ${u}`, g: v * G_PER[u] });
  }
  const maxG = Math.max(...items.map(it => it.g));
  const correctAnswer = items.find(it => it.g === maxG).label;
  return {
    id, type: 'order_masses', world: 0, difficulty: diff,
    questionText: `${theme.icon} Four orders ${theme.verb} these masses at ${theme.subject}. Which mass is the heaviest?`,
    visual: 'none',
    hint1: `Convert every mass to the same unit before comparing.`,
    hint2: `Grams are the smaller unit — convert everything to grams.`,
    explanation: `Converting all four to grams shows ${correctAnswer} is the heaviest.`,
    options: items.map(it => it.label),
    correctAnswer,
  };
}

// Q6: True/false equivalence statement
function genQ6(id, diff, theme) {
  const { unitBig, unitSmall, factor, big, small } = genPair(diff, theme);
  const isTrue = Math.random() > 0.5;
  let shownSmall = small;
  if (!isTrue) {
    const bump = Math.max(1, Math.round(small * 0.15));
    shownSmall = Math.random() > 0.5 ? small + bump : Math.max(1, small - bump);
    if (shownSmall === small) shownSmall += bump;
  }
  const correctAnswer = isTrue ? 'True' : 'False';
  return {
    id, type: 'true_false_equivalent', world: 0, difficulty: diff,
    unitBig, unitSmall, factor, big, small, shownSmall,
    questionText: `${theme.icon} True or False, at ${theme.subject}: ${big} ${unitBig} = ${shownSmall} ${unitSmall}`,
    visual: 'sentence',
    hint1: `1 ${unitBig} = ${factor} ${unitSmall}.`,
    hint2: `${big} × ${factor} = ${small}.`,
    explanation: `${big} ${unitBig} = ${small} ${unitSmall}, so the statement is ${correctAnswer.toLowerCase()}.`,
    options: ['True', 'False'],
    correctAnswer,
  };
}

// Q7: Single-step word problem set at this world's subject
function genQ7(id, diff, theme) {
  const { unitBig, unitSmall, factor, big, small } = genPair(diff, theme);
  const name = pick(MARKET_NAMES);
  const toSmall = Math.random() > 0.5;
  const correctAnswer = toSmall ? small : big;
  const max = toSmall ? small * 2 : big * 2 + 5;
  return {
    id, type: 'word_problem_convert', world: 0, difficulty: diff,
    unitBig, unitSmall, factor, big, small,
    questionText: toSmall
      ? `${theme.icon} ${name} ${theme.verb} ${big} ${unitBig} of goods at ${theme.subject}. How much is that in ${unitSmall}?`
      : `${theme.icon} ${name} ${theme.verb} ${small} ${unitSmall} of goods at ${theme.subject}. How much is that in ${unitBig}?`,
    visual: 'none',
    hint1: `1 ${unitBig} = ${factor} ${unitSmall}.`,
    hint2: toSmall ? `Multiply ${big} × ${factor}.` : `Divide ${small} ÷ ${factor}.`,
    explanation: `${big} ${unitBig} = ${small} ${unitSmall}.`,
    options: generateDistractors(correctAnswer, 0, max),
    correctAnswer,
  };
}

// Q8: Add or subtract two masses at this world's subject
function genQ8(id, diff, theme) {
  const [unitBig, unitSmall, factor] = themePair(theme);
  const range = diff === 1 ? [1, 9] : diff === 2 ? [2, 20] : [3, 50];
  const va = randInt(range[0], range[1]);
  const vbSmallUnits = randInt(1, factor - 1);
  const vbInBig = Math.round((vbSmallUnits / factor) * 100) / 100;
  const isAdd = Math.random() > 0.5;
  const correctAnswer = Math.round((isAdd ? va + vbInBig : va - vbInBig) * 100) / 100;
  const name = pick(MARKET_NAMES);
  const questionText = isAdd
    ? `${theme.icon} ${name} ${theme.verb} ${va} ${unitBig} at ${theme.subject}, then another ${vbSmallUnits} ${unitSmall}. What's the total mass in ${unitBig}?`
    : `${theme.icon} ${name} needed ${va} ${unitBig} at ${theme.subject} but was ${vbSmallUnits} ${unitSmall} short. How much did ${pronoun(name)} actually have, in ${unitBig}?`;
  return {
    id, type: 'add_subtract_mixed', world: 0, difficulty: diff,
    unitBig, unitSmall, factor, va, vbSmallUnits, isAdd,
    questionText, visual: 'ladder',
    hint1: `Convert ${vbSmallUnits} ${unitSmall} to ${unitBig} first.`,
    hint2: `${vbSmallUnits} ÷ ${factor} = ${vbInBig} ${unitBig}, then ${isAdd ? 'add' : 'subtract'}.`,
    explanation: `${vbSmallUnits} ${unitSmall} = ${vbInBig} ${unitBig}. ${va} ${isAdd ? '+' : '−'} ${vbInBig} = ${correctAnswer} ${unitBig}.`,
    options: generateDistractors(correctAnswer, 0, va * 2 + 5),
    correctAnswer,
  };
}

// Q9: Two-step word problem — combine two orders' masses at this world's subject
function genQ9(id, diff, theme) {
  const [unitBig, unitSmall, factor] = themePair(theme);
  const name1 = pick(MARKET_NAMES);
  let name2 = pick(MARKET_NAMES);
  while (name2 === name1) name2 = pick(MARKET_NAMES);
  const range = diff === 1 ? [1, 9] : diff === 2 ? [2, 20] : [3, 50];
  const v1big = randInt(range[0], range[1]);
  const v2small = randInt(1, factor * 3);
  const totalInSmall = v1big * factor + v2small;
  const totalInBig = Math.round((totalInSmall / factor) * 100) / 100;
  const askSmall = Math.random() > 0.5;
  const correctAnswer = askSmall ? totalInSmall : totalInBig;
  const max = askSmall ? totalInSmall * 2 : totalInBig * 2 + 5;
  return {
    id, type: 'multi_step_word_problem', world: 0, difficulty: diff,
    unitBig, unitSmall, factor, v1big, v2small,
    questionText: `${theme.icon} At ${theme.subject}, ${name1} ${theme.verb} ${v1big} ${unitBig} and ${name2} ${theme.verb} ${v2small} ${unitSmall}. What's their combined mass in ${askSmall ? unitSmall : unitBig}?`,
    visual: 'none',
    hint1: `Convert everything to the same unit before adding.`,
    hint2: `${v1big} ${unitBig} = ${v1big * factor} ${unitSmall}. Now add ${v2small} ${unitSmall}.`,
    explanation: `Combined: ${totalInSmall} ${unitSmall} = ${totalInBig} ${unitBig}.`,
    options: generateDistractors(correctAnswer, 0, max),
    correctAnswer,
  };
}

// Q10: Read a mass off a weighing-scale dial, framed at this world's subject
function genQ10(id, diff, theme) {
  const [, unitSmall] = themePair(theme);
  const unit = unitSmall; // the smaller, dial-friendly unit of the theme's pair
  const maxVal = diff === 1 ? 10 : diff === 2 ? 20 : 50;
  const value = randInt(1, maxVal - 1);
  return {
    id, type: 'picture_scale_read', world: 0, difficulty: diff,
    unit, maxVal, value,
    questionText: `${theme.icon} Look at the scale for ${theme.subject}. What mass does the needle point to?`,
    visual: 'dial',
    hint1: `Count the marks from 0 up to the needle.`,
    hint2: `Each small mark is 1 ${unit}.`,
    explanation: `The needle points to ${value} ${unit}.`,
    options: generateDistractors(value, 0, maxVal),
    correctAnswer: value,
  };
}

// One (type, genFn) pair per world → each world gets exactly one question of
// every type, so every world still has full type variety, just themed to it.
const TYPE_GENERATORS = [
  ['unit_convert_direct',     genQ1],
  ['unit_convert_blank',      genQ2],
  ['decimal_notation',        genQ3],
  ['mixed_compare',           genQ4],
  ['order_masses',            genQ5],
  ['true_false_equivalent',   genQ6],
  ['word_problem_convert',    genQ7],
  ['add_subtract_mixed',      genQ8],
  ['multi_step_word_problem', genQ9],
  ['picture_scale_read',      genQ10],
];

// Difficulty rises with world index: worlds 0–2 easy, 3–5 medium, 6–9 hard —
// mirrors the reference module's per-world difficulty progression.
function difficultyForWorld(worldId) {
  if (worldId <= 2) return 1;
  if (worldId <= 5) return 2;
  return 3;
}

export function generateSessionQuestions() {
  const all = [];
  for (let worldId = 0; worldId < WORLD_THEMES.length; worldId++) {
    const theme = WORLD_THEMES[worldId];
    const diff = difficultyForWorld(worldId);
    const worldQuestions = TYPE_GENERATORS.map(([type, genFn], i) =>
      genFn(`${type}_w${worldId}_${i}`, diff, theme)
    );
    shuffleArray(worldQuestions).forEach((q) => { q.world = worldId; all.push(q); });
  }
  return all;
}

export const BADGE_TESTS = {
  first_conversion:  (s) => s.totalScore > 0,
  hot_streak:        (s) => s.maxStreak >= 5,
  pace_star:         (s) => s.simulateDone,
  conversion_master: (s) => s.totalQuestions > 0 && s.totalScore / s.totalQuestions >= 0.8,
  personal_best:     (s) => s.worldResults.some(w => w && w.correct === w.total),
  boss_slayer:       (s) => s.bossWon,
  full_journey:      (s) => s.reflectDone,
};

export function checkBadges(sessionState) {
  return BADGES.filter(b => (BADGE_TESTS[b.id] ? BADGE_TESTS[b.id](sessionState) : false));
}

export function scoreAnswer({ isCorrect, isFirstTry, streak }) {
  if (!isCorrect) return { xp: 0, newStreak: 0 };
  let xp = isFirstTry ? 10 : 5;
  const newStreak = streak + 1;
  if (newStreak >= 5 && newStreak % 5 === 0) xp += 5;
  return { xp, newStreak };
}

export function calcStars(correctCount, totalCount = 10) {
  const pct = totalCount > 0 ? correctCount / totalCount : 0;
  if (pct >= 0.9) return 3;
  if (pct >= 0.7) return 2;
  if (pct >= 0.5) return 1;
  return 0;
}

export function isWorldUnlocked() {
  return true; // direct phase/world switching is allowed throughout
}
