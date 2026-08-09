// src/features/wonder/wonder.constants.js
//
// Unit names are always spelled out in full (kilograms, grams), never
// abbreviated (kg, g) — this text is narrated directly by
// wonderHookNarration(), and text-to-speech reads "g" as the letter "G",
// not "grams". Spelling them out keeps narration accurate everywhere
// this text is used (on-screen card and spoken audio alike).
export const WONDER_QUESTIONS = [
  {
    id: 1,
    emoji: '🧺',
    question: "Zara weighed one sack of rice at 2 kilograms and another at 1500 grams — which sack is heavier?",
    subtext: "What if the masses aren't even in the same unit yet?",
    narrationId: 'wonder_1',
  },
  {
    id: 2,
    emoji: '⚖️',
    question: "If 1 kilogram is 1000 grams, how many grams are in 5 kilograms?",
    subtext: "Every kilogram adds another 1000 grams — what's the pattern?",
    narrationId: 'wonder_2',
  },
  {
    id: 3,
    emoji: '🪜',
    question: "How can a conversion scale help us switch between kilograms and grams?",
    subtext: "Multiplying or dividing by 1000 keeps the mass exactly the same!",
    narrationId: 'wonder_3',
  },
  {
    id: 4,
    emoji: '🧩',
    question: "If we know how many grams are in a kilogram, can we convert any mass without guessing?",
    subtext: "The conversion factor never changes, no matter how big the mass is!",
    narrationId: 'wonder_4',
  },
  {
    id: 5,
    emoji: '🥇',
    question: "One stall sold 950 grams of apples and another sold 1 kilogram. Which stall sold more, and by how much?",
    subtext: "Converting to a common unit is exactly how we find out!",
    narrationId: 'wonder_5',
  },
];
