// src/utils/scoring.js
// Scoring, XP, stars, and streak bonuses matching the reference module.

export function calcXP(attemptCount = 1, hintsUsed = 0, streak = 0) {
  let base = 10;
  if (attemptCount === 1) base = 15;
  else if (attemptCount === 2) base = 10;
  else base = 5;

  if (hintsUsed === 1) base = Math.max(5, base - 2);
  else if (hintsUsed >= 2) base = Math.max(3, base - 5);

  let bonus = 0;
  if (streak >= 10) bonus = 15;
  else if (streak >= 5) bonus = 10;
  else if (streak >= 3) bonus = 5;

  return base + bonus;
}

export function calcStars(correctCount, totalCount = 10) {
  const pct = totalCount > 0 ? correctCount / totalCount : 0;
  if (pct >= 0.9) return 3;
  if (pct >= 0.7) return 2;
  if (pct >= 0.5) return 1;
  return 0;
}
