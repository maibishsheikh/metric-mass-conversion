// src/utils/narration.js
// Semantic helper functions wrapping text with ElevenLabs speech styles.
// All texts strictly match UI components (1:1 parity) to prevent confusion.

export const say       = (text) => ({ text, style: 'statement' });
export const ask       = (text) => ({ text, style: 'question' });
export const cheer     = (text) => ({ text, style: 'celebration' });
export const emphasize = (text) => ({ text, style: 'emphasis' });
export const think     = (text) => ({ text, style: 'thinking' });
export const celebrate = (text) => ({ text, style: 'celebration' });
export const instruct  = (text) => ({ text, style: 'instruction' });
export const encourage = (text) => ({ text, style: 'encouragement' });

// ─── INTRO ────────────────────────────────────────────────────────────────
export function introNarration() {
  return [encourage("Let's weigh some masses together!")];
}

// ─── WONDER ──────────────────────────────────────────────────────────────
export function wonderNarration() {
  return [
    encourage("Hmm, I wonder! Zara weighed one sack of rice at 2 kilograms and another at 1500 grams — which sack is heavier?"),
    think("What if the masses aren't even in the same unit yet?"),
  ];
}

// ─── STORY — "Zara's Market Weigh-In" ──────────────────────────────────────
export const STORY_NARRATIONS = [
  [say("Zara helps run her family's market stall every Saturday. Today the order list is a mess of mixed units — 2 kilograms, 750 grams, 1500 grams — and she can't tell which order is heaviest, or if there's enough stock to fill them all! Let's help Zara!")],
  [say("Milo has an idea — if Zara converts every mass to the same unit first, she can compare them fairly! 1 kilogram equals 1000 grams. Convert first, then compare!")],
  [say("Zara and Milo sketch a simple conversion scale to help. Kilograms to grams is times 1000. Grams to kilograms is divided by 1000. Multiply going down, divide going up!")],
  [celebrate("Zara was thrilled! Now she can weigh and compare every order fairly, no matter what unit it was written in. Let's weigh the orders together — your turn now!")],
];

export function storyNarration(panelIndex) {
  return STORY_NARRATIONS[panelIndex] || STORY_NARRATIONS[0];
}

// ─── SIMULATE (3 NEW INNOVATIVE STATIONS) ─────────────────────────────────
export const SIM_STATION_INTROS = [
  [instruct("Station one — The Photon Mass Ray! Slide the decimal point three spots to convert kilograms to grams and fire the energy beam!")],
  [instruct("Station two — The Cargo Harbor Crane! Hook shipping crates and load the cargo ship to balance the target mass in Tonnes!")],
  [instruct("Station three — The Alchemist's Cauldron! Scoop exact ingredient masses into the bubbling potion to brew the magical elixir!")],
];

export function simStationIntro(stationIndex) {
  return SIM_STATION_INTROS[stationIndex] || SIM_STATION_INTROS[0];
}

// ─── PLAY / PRACTICE ──────────────────────────────────────────────────────
export function playQuestionNarration(questionText) {
  return [ask(questionText)];
}

export function playCorrectNarration(streak = 1) {
  const praises = [
    "Amazing! That is exactly right!",
    "Brilliant conversion! Keep going!",
    "Superb! You nailed the mass calculation!",
    "Outstanding work! You know your metric units!",
    "Fantastic! Perfectly converted!",
  ];
  const msg = praises[Math.floor(Math.random() * praises.length)];
  if (streak >= 5) {
    return [
      celebrate(msg),
      celebrate("Incredible streak! You're on fire! 🔥"),
    ];
  }
  return [celebrate(msg)];
}

export function playWrongNarration() {
  return [encourage("Good try! Remember: multiply by 1000 to convert kg to grams, or divide by 1000 for grams to kg.")];
}

export function playHint1Narration(hintText) {
  return [think(hintText || "Hint: Remember that 1 kilogram equals 1000 grams.")];
}

export function playHint2Narration(hintText) {
  return [think(hintText || "Hint: Multiply going down to grams, divide going up to kilograms.")];
}

export function districtCompleteNarration(districtName = 'District') {
  return [celebrate(`Fantastic job! You've mastered ${districtName}!`)];
}

// ─── REFLECT ──────────────────────────────────────────────────────────────
export function reflectNarration() {
  return [ask("Tell me one mass conversion rule you mastered today!")];
}

export function reflectCompleteNarration() {
  return [
    celebrate("Congratulations! You have mastered Metric Mass Conversions across kilograms, grams, and tonnes!"),
    celebrate("You are officially a Mass Master! Wonderful work today! 🏆"),
  ];
}
