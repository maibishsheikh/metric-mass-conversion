// src/utils/shuffle.js
// Randomization and question set generation.

export function shuffleArray(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

export function generateSessionQuestions(generatorFnOrBank) {
  if (typeof generatorFnOrBank === 'function') {
    return generatorFnOrBank();
  }
  if (Array.isArray(generatorFnOrBank)) {
    return shuffleArray(generatorFnOrBank);
  }
  return [];
}
