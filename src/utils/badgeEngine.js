// src/utils/badgeEngine.js
// Gamified badges and achievement checker for Metric Mass Conversions.

export const BADGES = [
  {
    id: 'first_conversion',
    label: 'First Weigh-In ⚖️',
    description: 'Answered your very first mass conversion correctly',
    icon: '⚖️',
    check: (s) => s.xp > 0,
  },
  {
    id: 'sim_master',
    label: 'Lab Scientist 🧪',
    description: 'Completed all 4 simulation stations in the Simulate Phase',
    icon: '🧪',
    check: (s) => s.simStationsComplete && s.simStationsComplete.every(Boolean),
  },
  {
    id: 'streak_5',
    label: 'Market Momentum 🔥',
    description: 'Achieved a streak of 5 correct answers in a row',
    icon: '🔥',
    check: (s) => s.maxStreak >= 5,
  },
  {
    id: 'streak_10',
    label: 'Scale Maestro ⚡',
    description: 'Achieved a streak of 10 correct answers in a row',
    icon: '⚡',
    check: (s) => s.maxStreak >= 10,
  },
  {
    id: 'district_champion',
    label: 'District Champion 🏅',
    description: 'Scored full marks (10/10) in any market district',
    icon: '🏅',
    check: (s) => s.districtScores && s.districtScores.some(score => score >= 10),
  },
  {
    id: 'mass_master',
    label: 'Grand Mass Master 🏆',
    description: 'Completed the learning journey and reflected in your journal',
    icon: '🏆',
    check: (s) => s.phaseComplete && s.phaseComplete.reflect,
  },
];

export function checkBadges(state) {
  const newlyUnlocked = [];
  for (const b of BADGES) {
    if (!state.badges.includes(b.id) && b.check(state)) {
      newlyUnlocked.push(b.id);
    }
  }
  return newlyUnlocked;
}
