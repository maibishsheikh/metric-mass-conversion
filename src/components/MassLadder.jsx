// src/components/MassLadder.jsx
// Topic-adapted equivalent of the reference ConversionLadder.jsx.
// Mass only has one adjacent metric pair taught at Primary level (kg ↔ g),
// so this is a simple 2-node scale rather than a 4-step ladder — showing
// the ×factor going down (kg → g) and ÷factor going back up (g → kg).

export default function MassLadder({ unitBig = 'kg', unitSmall = 'g', factor = 1000, animated = false }) {
  return (
    <svg
      viewBox="0 0 220 110"
      className={`mass-ladder${animated ? ' animated' : ''}`}
      role="img"
      aria-label={`Mass unit scale: 1 ${unitBig} equals ${factor} ${unitSmall}`}
    >
      <line x1="50" y1="55" x2="170" y2="55" stroke="#9B8AC4" strokeWidth="2" strokeDasharray="4 5" />

      <g>
        <circle cx="50" cy="55" r="32" fill="#FFF9C4" stroke="#FFB300" strokeWidth="3" />
        <text x="50" y="62" textAnchor="middle" className="diagram-num" fill="#3a2c00">{unitBig}</text>
      </g>

      <g>
        <circle cx="170" cy="55" r="32" fill="#FFF9C4" stroke="#FFB300" strokeWidth="3" />
        <text x="170" y="62" textAnchor="middle" className="diagram-num" fill="#3a2c00">{unitSmall}</text>
      </g>

      <text x="110" y="28" textAnchor="middle" className="diagram-scale" fontSize="13">×{factor}</text>
      <text x="110" y="92" textAnchor="middle" className="diagram-scale" fontSize="12" opacity="0.7">÷{factor}</text>
    </svg>
  );
}
