import React from 'react';

export default function StreakCounter({ streak = 0 }) {
  if (streak <= 0) return null;

  return (
    <div
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: '6px',
        background: 'rgba(255,112,67,0.18)',
        border: '1.5px solid rgba(255,112,67,0.45)',
        borderRadius: '999px',
        padding: '4px 12px',
        fontFamily: 'var(--font-display)',
        fontWeight: 700,
        fontSize: '0.85rem',
        color: '#ff7043',
        boxShadow: '0 2px 8px rgba(255,112,67,0.2)',
      }}
      className="anim-bounce-in"
    >
      <span>🔥</span>
      <span>{streak}x Streak</span>
    </div>
  );
}
