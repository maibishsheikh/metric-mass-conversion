// src/data/storyContent.js
// Story phase panels — "Zara's Market Weigh-In"

export const STORY_PANELS = [
  {
    panel: 0,
    title: "Zara's Market Weigh-In 🧺",
    text: "Zara helps run her family's market stall every Saturday. Today the order list is a mess of mixed units — 2 kilograms, 750 grams, 1500 grams — and she can't tell which order is heaviest, or if there's enough stock to fill them all! Let's help Zara!",
    character: "Zara",
    imageEmoji: "🧺",
    imageBg: "linear-gradient(135deg, #1a237e 0%, #283593 100%)",
    imageScene: "market",
    highlight: "mixed-units",
  },
  {
    panel: 1,
    title: "Same Unit, Fair Weigh ⚖️",
    text: "Milo has an idea — if Zara converts every mass to the same unit first, she can compare them fairly! 1 kilogram equals 1000 grams. Convert first, then compare!",
    character: "Milo",
    imageEmoji: "⚖️",
    imageBg: "linear-gradient(135deg, #4a148c 0%, #7b1fa2 100%)",
    imageScene: "balance",
    highlight: "1kg = 1000g",
  },
  {
    panel: 2,
    title: "The Conversion Ladder 🪜",
    text: "Zara and Milo sketch a simple conversion scale to help. Kilograms to grams is times 1000. Grams to kilograms is divided by 1000. Multiply going down, divide going up!",
    character: "Zara & Milo",
    imageEmoji: "🪜",
    imageBg: "linear-gradient(135deg, #01579b 0%, #0277bd 100%)",
    imageScene: "ladder",
    highlight: "multiply-down-divide-up",
  },
  {
    panel: 3,
    title: "Let's Weigh the Orders! 🏁",
    text: "Zara was thrilled! Now she can weigh and compare every order fairly, no matter what unit it was written in. Let's weigh the orders together — your turn now!",
    character: "Zara",
    imageEmoji: "🏁",
    imageBg: "linear-gradient(135deg, #1b5e20 0%, #2e7d32 100%)",
    imageScene: "ready",
    highlight: "ready-to-weigh",
  },
];
