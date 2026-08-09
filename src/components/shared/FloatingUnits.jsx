import React from 'react';
import './FloatingUnits.css';

const SYMBOLS = [
  'kg', 'g', 'mg', '⚖️', '1000g', '1kg', '🧺', '500g', '2.5kg', 't',
  '1000kg', '⚖️', '🍎', '📦', '🌾', '🥖', '✨', '⭐', 'kg', 'g'
];

export default function FloatingUnits() {
  return (
    <div className="floating-units-container" aria-hidden="true">
      {SYMBOLS.map((s, i) => (
        <span
          key={i}
          className="floating-unit"
          style={{
            left: `${(i * 5.1) % 96}%`,
            animationDelay: `${(i * 1.3) % 12}s`,
            animationDuration: `${14 + (i % 6) * 3}s`,
            fontSize: `${0.9 + (i % 4) * 0.35}rem`,
          }}
        >
          {s}
        </span>
      ))}
    </div>
  );
}
