// scripts/generate_audio.js
// Pre-generates all known narration phrases as .mp3 files into
// public/assets/audio/ and writes src/utils/audioMap.js.
//
// Usage: npm run generate-audio
// Requires: VITE_ELEVENLABS_API_KEY in .env.local

import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

function loadEnv() {
  const envPath = path.join(__dirname, '..', '.env.local');
  if (!fs.existsSync(envPath)) return;
  const lines = fs.readFileSync(envPath, 'utf-8').split('\n');
  for (const line of lines) {
    const [key, ...vals] = line.split('=');
    if (key && !process.env[key.trim()]) {
      process.env[key.trim()] = vals.join('=').trim();
    }
  }
}
loadEnv();

const API_KEY = process.env.VITE_ELEVENLABS_API_KEY;
const VOICE_ID = 'Xb7hH8MSUJpSbSDYk0k2';
const VOICE_MODEL = 'eleven_multilingual_v2';
const AUDIO_DIR = path.join(__dirname, '..', 'public', 'assets', 'audio');
const MAP_PATH  = path.join(__dirname, '..', 'src', 'utils', 'audioMap.js');

const VOICE_SETTINGS = {
  statement:     { stability: 0.65, similarity_boost: 0.80, style: 0.30 },
  question:      { stability: 0.55, similarity_boost: 0.75, style: 0.50 },
  encouragement: { stability: 0.50, similarity_boost: 0.85, style: 0.60 },
  emphasis:      { stability: 0.75, similarity_boost: 0.90, style: 0.20 },
  thinking:      { stability: 0.70, similarity_boost: 0.78, style: 0.40 },
  celebration:   { stability: 0.45, similarity_boost: 0.85, style: 0.80 },
  instruction:   { stability: 0.65, similarity_boost: 0.80, style: 0.30 },
};

const phrases = [
  // INTRO
  { text: "Let's weigh some masses together!", style: 'encouragement' },

  // WONDER
  { text: "Hmm, I wonder! Zara weighed one sack of rice at 2 kilograms and another at 1500 grams — which sack is heavier?", style: 'encouragement' },
  { text: "What if the masses aren't even in the same unit yet?", style: 'thinking' },
  { text: "Hmm, I wonder! If 1 kilogram is 1000 grams, how many grams are in 5 kilograms?", style: 'encouragement' },
  { text: "Every kilogram adds another 1000 grams — what's the pattern?", style: 'thinking' },
  { text: "Hmm, I wonder! How can a conversion scale help us switch between kilograms and grams?", style: 'encouragement' },
  { text: "Multiplying or dividing by 1000 keeps the mass exactly the same!", style: 'thinking' },
  { text: "Hmm, I wonder! If we know how many grams are in a kilogram, can we convert any mass without guessing?", style: 'encouragement' },
  { text: "The conversion factor never changes, no matter how big the mass is!", style: 'thinking' },
  { text: "Hmm, I wonder! One stall sold 950 grams of apples and another sold 1 kilogram. Which stall sold more, and by how much?", style: 'encouragement' },
  { text: "Converting to a common unit is exactly how we find out!", style: 'thinking' },

  // STORY — Zara's Market Weigh-In
  { text: "Zara helps run her family's market stall every Saturday. Today the order list is a mess of mixed units — 2 kilograms, 750 grams, 1500 grams — and she can't tell which order is heaviest, or if there's enough stock to fill them all! Let's help Zara!", style: 'statement' },
  { text: "Milo has an idea — if Zara converts every mass to the same unit first, she can compare them fairly! 1 kilogram equals 1000 grams. Convert first, then compare!", style: 'statement' },
  { text: "Zara and Milo sketch a simple conversion scale to help. Kilograms to grams is times 1000. Grams to kilograms is divided by 1000. Multiply going down, divide going up!", style: 'statement' },
  { text: "Zara was thrilled! Now she can weigh and compare every order fairly, no matter what unit it was written in. Let's weigh the orders together — your turn now!", style: 'celebration' },

  // SIMULATE
  { text: "Station one — Market Scale Mission! Place each item on the scale and convert its mass. Let's go!", style: 'statement' },
  { text: "Station two — Pack the Parcel Mission! Choose the right items so the parcel matches the target mass exactly. Look carefully!", style: 'statement' },
  { text: "Final station — Bakery Mixing Mission! Use the number pad to combine or share out ingredient masses. You've got this!", style: 'statement' },
  { text: "Station four — Spot the Error! Find and correct the mistaken conversion tag.", style: 'instruction' },

  // PRACTICE & REFLECT
  { text: "The Boss Battle begins! Answer the questions correctly to defeat the boss and win your badge!", style: 'emphasis' },
  { text: "You defeated the boss! Your badge is waiting for you!", style: 'celebration' },
  { text: "Tell me one mass conversion rule you mastered today!", style: 'question' },
  { text: "Congratulations! You have mastered Metric Mass Conversions across kilograms, grams, and tonnes!", style: 'celebration' },
  { text: "You are officially a Mass Master! Wonderful work today! 🏆", style: 'celebration' },
];

function slugify(text) {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9 ]/g, '')
    .trim()
    .replace(/\s+/g, '_')
    .slice(0, 55);
}

async function generateAudio(text, style) {
  const settings = VOICE_SETTINGS[style] ?? VOICE_SETTINGS.statement;
  const res = await fetch(
    `https://api.elevenlabs.io/v1/text-to-speech/${VOICE_ID}`,
    {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'xi-api-key': API_KEY },
      body: JSON.stringify({ text, model_id: VOICE_MODEL, voice_settings: settings }),
    }
  );
  if (!res.ok) throw new Error(`ElevenLabs error ${res.status}: ${await res.text()}`);
  const buf = await res.arrayBuffer();
  return Buffer.from(buf);
}

(async () => {
  fs.mkdirSync(AUDIO_DIR, { recursive: true });

  if (!API_KEY) {
    console.warn('⚠️  VITE_ELEVENLABS_API_KEY not set in .env.local — audio generation skipped.');
    return;
  }

  const audioMapEntries = [];
  let generated = 0;

  for (let i = 0; i < phrases.length; i++) {
    const { text, style } = phrases[i];
    const filename = `audio_${slugify(text)}_${i}.mp3`;
    const filePath = path.join(AUDIO_DIR, filename);
    const assetPath = `/assets/audio/${filename}`;

    audioMapEntries.push([text, assetPath]);

    if (fs.existsSync(filePath)) {
      console.log(`⏭  Skipping (exists): ${filename}`);
      continue;
    }

    try {
      process.stdout.write(`🎙  Generating [${i + 1}/${phrases.length}] ${style}: "${text.slice(0, 48)}…" `);
      const buf = await generateAudio(text, style);
      fs.writeFileSync(filePath, buf);
      console.log(`✓ ${filename}`);
      generated++;
      await new Promise((r) => setTimeout(r, 400));
    } catch (err) {
      console.error(`\n❌  Failed: ${err.message}`);
    }
  }

  const mapContent = `// src/utils/audioMap.js
// AUTO-GENERATED by scripts/generate_audio.js — do not edit by hand.
// Run \`npm run generate-audio\` to regenerate.

export const audioMap = {
${audioMapEntries.map(([text, p]) => `  ${JSON.stringify(text)}: ${JSON.stringify(p)},`).join('\n')}
};

export default audioMap;
`;
  fs.writeFileSync(MAP_PATH, mapContent);
  console.log(`\n✅ Done. Generated ${generated} new files. audioMap.js updated (${audioMapEntries.length} entries).`);
})();
