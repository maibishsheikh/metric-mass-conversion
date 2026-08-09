// src/features/story/storyScripts/slides.js
//
// All 4 story slides for "Zara's Market Weigh-In".
// Story images live in src/assets/story/1.png .. 4.png (see art-brief
// README at src/assets/story/README.md for generation specs).

export const STORY_SLIDES = [
  {
    title: "Zara's Market Weigh-In 🧺",
    text: "Zara helps run her family's market stall every Saturday. Today the order list is a mess of mixed units — \"2 kg\", \"750 g\", \"1500 g\" — and she can't tell which order is heaviest, or if there's enough stock to fill them all!",
    highlight: "🤔  How can Zara compare orders logged in different units?",
    answer: null,
    narrationIdx: 0,
  },
  {
    title: "Same Unit, Fair Weigh ⚖️",
    text: "Milo has an idea — if Zara converts every mass to the same unit first, she can compare them fairly. 1 kilogram equals 1000 grams, so any order written in kilograms can always be turned into grams.",
    highlight: "⚖️  1 kg = 1000 g!",
    answer: null,
    narrationIdx: 1,
  },
  {
    title: "The Conversion Scale 🪜",
    text: "Zara and Milo sketch a simple conversion scale to help. Kilograms to grams — multiply by 1000. Grams to kilograms — divide by 1000. \"Multiply going down, divide going up!\" Milo said, while Pip the parrot nodded along from the counter.",
    highlight: "🪜  Same scale, same steps, every time!",
    answer: "Remember: multiply kilograms into grams, divide grams into kilograms!",
    narrationIdx: 2,
  },
  {
    title: "Let's Weigh the Orders! 🏁",
    text: "Zara was thrilled! Now she can weigh and compare every order fairly, no matter what unit it was written in. \"Ready to fill the whole order list?\" she asked, tying on her market apron.",
    highlight: "🧺  Ready to weigh and convert!",
    answer: null,
    narrationIdx: 3,
  },
];
