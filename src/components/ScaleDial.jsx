// src/components/ScaleDial.jsx
// Topic-adapted equivalent of the reference DistanceRuler.jsx.
// A weighing-scale dial suits "mass" much better than a straight ruler —
// same purpose (read a marked value off a picture), themed to the topic.

export default function ScaleDial({ unit = 'g', maxVal = 10, value = 0, compact = false }) {
  const width = 300;
  const height = 170;
  const cx = 150;
  const cy = 155;
  const r = 120;

  // 180° (left, value 0) sweeping down to 0° (right, value maxVal)
  const angleForValue = (v) => 180 - (v / maxVal) * 180;
  const toXY = (angleDeg, radius) => {
    const rad = (angleDeg * Math.PI) / 180;
    return { x: cx + radius * Math.cos(rad), y: cy - radius * Math.sin(rad) };
  };

  const majorStep = Math.max(1, Math.round(maxVal / 5));
  const ticks = Array.from({ length: maxVal + 1 }, (_, i) => i);
  const needleAngle = angleForValue(value);
  const needleTip = toXY(needleAngle, r - 16);
  const arcStart = toXY(180, r);
  const arcEnd = toXY(0, r);

  return (
    <svg
      viewBox={`0 0 ${width} ${height}`}
      className={`scale-dial${compact ? ' compact' : ''}`}
      role="img"
      aria-label={`Weighing scale dial from 0 to ${maxVal} ${unit}, needle pointing to ${value} ${unit}`}
    >
      <path
        d={`M ${arcStart.x} ${arcStart.y} A ${r} ${r} 0 0 1 ${arcEnd.x} ${arcEnd.y}`}
        fill="none"
        stroke="rgba(255,255,255,0.35)"
        strokeWidth="4"
      />
      {ticks.map((t) => {
        const isMajor = t % majorStep === 0;
        const a = angleForValue(t);
        const outer = toXY(a, r);
        const inner = toXY(a, r - (isMajor ? 16 : 8));
        const labelPos = toXY(a, r - 30);
        return (
          <g key={t}>
            <line
              x1={inner.x} y1={inner.y} x2={outer.x} y2={outer.y}
              stroke="rgba(255,255,255,0.65)"
              strokeWidth={isMajor ? 2.5 : 1.5}
            />
            {isMajor && (
              <text x={labelPos.x} y={labelPos.y} textAnchor="middle" className="dial-tick-label">
                {t}
              </text>
            )}
          </g>
        );
      })}
      {/* Scale base/body */}
      <rect x={cx - 55} y={cy + 4} width="110" height="14" rx="6" fill="rgba(255,255,255,0.18)" />
      {/* Needle */}
      <line x1={cx} y1={cy} x2={needleTip.x} y2={needleTip.y} stroke="#ffc107" strokeWidth="4" strokeLinecap="round" />
      <circle cx={cx} cy={cy} r="7" fill="#ffc107" stroke="#3a2c00" strokeWidth="1.5" />
      <text x={cx} y={height - 4} textAnchor="middle" className="dial-unit-label">{unit}</text>
    </svg>
  );
}
