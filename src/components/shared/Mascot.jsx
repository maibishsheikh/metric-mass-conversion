import React from 'react';
import './Mascot.css';

const MOODS = {
  happy:      { emoji: '👩🏽‍🌾', bg: '#feca57' },
  curious:    { emoji: '🧐', bg: '#7c5cbf' },
  celebrating:{ emoji: '🎉', bg: '#4caf50' },
  thinking:   { emoji: '💡', bg: '#ff9f43' },
};

export default function Mascot({ mood = 'happy', message, size = 'md' }) {
  const m = MOODS[mood] || MOODS.happy;

  return (
    <div className={`mascot-wrap size-${size}`}>
      <div className="mascot-avatar" style={{ background: m.bg }}>
        {m.emoji}
      </div>
      {message && (
        <div className="mascot-bubble">
          {message}
        </div>
      )}
    </div>
  );
}
