// src/config/worlds.config.js
export const WORLDS = [
  { id: 0, name: 'Fruit Stall',          emoji: '🍎', accent: '#ff7043',
    description: 'Warm up weighing fruit for customers',
    boss: { name: 'Basket Boss',    emoji: '🧺', reward: 'Fruit Stall Badge 🍎' } },
  { id: 1, name: 'Candy Counter',        emoji: '🍬', accent: '#4caf50',
    description: 'Weigh sweets in grams for every order',
    boss: { name: 'Sweet Boss',     emoji: '🍭', reward: 'Candy Counter Badge 🍬' } },
  { id: 2, name: 'Bakery Corner',        emoji: '🥖', accent: '#0ea5e9',
    description: 'Convert bread and flour bag masses',
    boss: { name: 'Dough Boss',     emoji: '🍞', reward: 'Bakery Badge 🥖' } },
  { id: 3, name: 'Pet Supplies',         emoji: '🐾', accent: '#ffd54f',
    description: 'Pack pet food bags in kilograms and grams',
    boss: { name: 'Paw Boss',       emoji: '🐕', reward: 'Pet Supplies Badge 🐾' } },
  { id: 4, name: 'Farm Basket Stand',    emoji: '🌾', accent: '#ef5350',
    description: 'Combine harvest baskets from the farm stand',
    boss: { name: 'Harvest Boss',   emoji: '🚜', reward: 'Harvest Badge 🌾' } },
  { id: 5, name: 'Dairy Aisle',          emoji: '🧀', accent: '#9c27b0',
    description: 'Read close-up masses of cheese and butter in grams',
    boss: { name: 'Churn Boss',     emoji: '🧈', reward: 'Dairy Badge 🧀' } },
  { id: 6, name: 'Parcel Post Counter',  emoji: '📮', accent: '#ff5722',
    description: 'Convert parcel masses for shipping',
    boss: { name: 'Postal Boss',    emoji: '📦', reward: 'Parcel Post Badge 📮' } },
  { id: 7, name: 'Weightlifting Zone',   emoji: '🏋️', accent: '#3f51b5',
    description: 'Multi-step word problems from the fair games',
    boss: { name: 'Iron Boss',      emoji: '💪', reward: 'Weightlifting Badge 🏋️' } },
  { id: 8, name: 'Delivery Depot',       emoji: '🚚', accent: '#e91e63',
    description: 'Order every delivery crate\u2019s mass correctly',
    boss: { name: 'Cargo Boss',     emoji: '🚛', reward: 'Delivery Badge 🚚' } },
  { id: 9, name: 'Market Day Finale',    emoji: '🎉', accent: '#00bcd4',
    description: 'Master every mass conversion skill',
    boss: { name: 'Champion Boss',  emoji: '👑', reward: 'Finale Badge 🎉' } },
];

// ── Practice modes (within each world) ──
export const PLAY_MODES = [
  {
    id: 'guided',
    name: 'Guided Practice',
    icon: '🧭',
    desc: '5 questions with hints, no time pressure',
    questionCount: 5,
    hints: true,
    timed: false,
    lives: false,
  },
  {
    id: 'independent',
    name: 'Independent Practice',
    icon: '✍️',
    desc: '10 questions, no hints, full XP',
    questionCount: 10,
    hints: false,
    timed: false,
    lives: false,
  },
  {
    id: 'timed',
    name: 'Timed Challenge',
    icon: '⏱️',
    desc: '8 questions in 60 seconds, bonus XP',
    questionCount: 8,
    hints: false,
    timed: true,
    timeLimit: 60,
    lives: false,
  },
  {
    id: 'boss',
    name: 'Boss Battle',
    icon: '👑',
    desc: '5 questions, 3 lives — defeat the boss!',
    questionCount: 5,
    hints: false,
    timed: false,
    lives: true,
  },
];

// ── Badges ──
export const BADGES = [
  { id: 'first_conversion',  name: 'First Conversion', icon: '🏅', desc: 'First correct answer' },
  { id: 'hot_streak',        name: 'Hot Streak',        icon: '🔥', desc: '5 consecutive correct' },
  { id: 'pace_star',         name: 'Pace Star',         icon: '🥈', desc: 'Completed Simulate' },
  { id: 'conversion_master', name: 'Conversion Master', icon: '🥇', desc: '80%+ correct overall' },
  { id: 'personal_best',     name: 'Personal Best',     icon: '💎', desc: 'A perfect world score' },
  { id: 'boss_slayer',       name: 'Boss Slayer',       icon: '👑', desc: 'Defeated a boss battle' },
  { id: 'full_journey',      name: 'Full Journey',      icon: '🌟', desc: 'Completed every phase' },
];

// ── XP economy ──
export const XP_REWARDS = {
  CORRECT: 10,
  STREAK_BONUS: 15, // on 5+ streak (replaces base)
  STATION_COMPLETE: 20,
  WORLD_COMPLETE: 50,
  BOSS_WIN: 100,
};
