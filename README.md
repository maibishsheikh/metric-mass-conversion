# Measurement: Mass Metric Conversions — Grade 5 Math Module

Intellia Global · Singapore MOE-aligned gamified math module, built on the
shared five-phase reference architecture (Wonder → Story → Simulate →
Practice → Reflect).

Story theme: **"Zara's Market Weigh-In"** — Zara helps run her family's
market stall every Saturday and needs to convert mixed-unit order masses
(kg, g) to weigh and compare them fairly. Characters: Zara (stall helper),
Milo (stall partner), Pip the Parrot 🦜 (mascot).

Scoped as a **Primary 5 consolidation/bridging unit** — standard MOE
sequencing introduces kg/g conversion at Primary 3–4; this module treats
it as review at P5 depth (larger numbers, decimal notation, multi-step
conversions, and word problems combining conversion with
addition/subtraction).

## Setup

```bash
npm install
npm run dev      # start dev server
npm run build    # production build
```

## Audio narration

This module ships with **no pre-generated audio** — `src/utils/audioMap.js`
is empty. To generate static narration:

1. Add `VITE_ELEVENLABS_API_KEY=your_key` to a `.env.local` file at the
   project root.
2. Run `node scripts/generate_audio.js` (or `npm run generate-audio`).

This hits the ElevenLabs API for every phrase in `scripts/generate_audio.js`,
saves `.mp3` files into `public/assets/audio/`, and rewrites `audioMap.js`.
Without a key, narration silently falls back to on-the-fly ElevenLabs
generation if a key is present at runtime, or is skipped entirely — there
is no browser Web Speech API fallback, by design.

Run `node scripts/clean_audio.js` afterwards to remove any orphaned `.mp3`
files no longer referenced in `audioMap.js`.

All narration spells mass units out in full — **"kilogram(s)"** and
**"gram(s)"** — never the abbreviations "kg"/"g", since text-to-speech
reads "g" as the letter G, not the unit. On-screen text still uses the
short "kg"/"g" abbreviations, matching how Grade 5 students write masses.

## Story images

Placeholder images ship in `src/assets/story/1.png`–`4.png` at
**2000×800px** (matching the reference module's shipped image size). The
display frame is CSS-capped at 660px max-width × 210px height (175px on
tablets, 140px on phones), `object-fit: cover`. See
`src/assets/story/README.md` for the full per-slide art brief and
generation specs.

## What's new vs. the reference module

- **Topic:** Grade 5 mass metric conversions (kg/g, decimal notation,
  comparison, addition/subtraction of mixed-unit masses) — replacing
  Grade 5 length metric conversions. Mass only has one adjacent metric
  pair taught at Primary level (kg ↔ g, factor 1000), so every world uses
  that single pair rather than a 4-unit chain — themed subjects (fruit
  stall, candy counter, delivery depot, etc.) keep each world's 10
  questions feeling distinct.
- **"Play" phase relabelled "Practice"** throughout the UI (internal phase
  key `play` is unchanged for backward compatibility).
- **New visual components:** `MassLadder.jsx` (kg ↔ g scale diagram with
  ×1000/÷1000 arrows) and `ScaleDial.jsx` (an analog weighing-scale dial
  with a needle, for picture-reading questions), replacing the
  length-conversion ladder/ruler pair.
- **3 new Simulate stations, redesigned to be genuinely more interactive
  than the reference's reveal-and-answer format:**
  - 🧺 **Market Scale Mission** — tap an item onto an animated digital
    market scale; the readout counts up live before the conversion
    question appears.
  - 📦 **Pack the Parcel Mission** — a real packing puzzle. Tap grocery
    items on and off a shelf so the parcel's running total (shown live in
    grams *and* its kg equivalent, with a filling progress bar) matches
    the target mass exactly, then seal the parcel to check.
  - 🧁 **Bakery Mixing Mission** — number-pad entry with a mixing bowl
    that fills live as you type, combining or sharing out two ingredient
    masses to hit a recipe target.
- **10-type / 100-question procedural bank**, each world's questions
  generated around that world's own theme (e.g. the Candy Counter world's
  questions are about sweets weighed in grams, the Delivery Depot world's
  are about crate masses) — covering direct conversion (both directions),
  fill-in-the-blank equations, decimal notation, cross-unit comparison,
  ordering, true/false checks, word problems (single- and multi-step),
  addition/subtraction of mixed units, and scale-dial reading — distributed
  across 3 difficulty levels and 10 worlds.
- **Fixed a reference deviation:** the Boss Battle screen's "Remember"
  fact card and retry message referenced a leftover "Groups × Size =
  Total" fact from an earlier template; both now correctly show
  "1 kg = 1000 g".
- **Larger fonts and touch targets** across option buttons, question text,
  story body copy, topic badges, the number pad, speech bubbles, and
  diagrams for Grade 5 visibility — increased further beyond the
  reference module's own sizing — with matching responsive scaling at
  tablet and phone breakpoints.
