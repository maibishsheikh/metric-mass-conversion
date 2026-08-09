import React from 'react';

const STEPS = [
  { unit: 'Tonnes (t)', factor: '1 t = 1,000 kg', symbol: 't', color: '#ff9f43' },
  { unit: 'Kilograms (kg)', factor: '1 kg = 1,000 g', symbol: 'kg', color: '#feca57' },
  { unit: 'Grams (g)', factor: '1 g = 1,000 mg', symbol: 'g', color: '#4caf50' },
  { unit: 'Milligrams (mg)', factor: 'Base unit', symbol: 'mg', color: '#48dbfb' },
];

export default function MassLadder({ activeUnit = 'kg' }) {
  return (
    <div style={{
      display: 'flex',
      flexDirection: 'column',
      gap: '6px',
      padding: '12px',
      background: 'rgba(255,255,255,0.05)',
      borderRadius: '16px',
      border: '1px solid rgba(255,255,255,0.1)',
      maxWidth: '320px',
      margin: '0 auto',
    }}>
      <div style={{
        fontFamily: 'var(--font-display)',
        fontSize: '0.8rem',
        fontWeight: 700,
        color: 'var(--gold)',
        textAlign: 'center',
        textTransform: 'uppercase',
        letterSpacing: '1px',
      }}>
        🪜 Metric Mass Ladder
      </div>
      {STEPS.map((st, i) => (
        <React.Fragment key={st.symbol}>
          <div style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            padding: '6px 12px',
            borderRadius: '10px',
            background: activeUnit === st.symbol ? `${st.color}25` : 'rgba(255,255,255,0.04)',
            border: activeUnit === st.symbol ? `1.5px solid ${st.color}` : '1px solid rgba(255,255,255,0.06)',
            transition: 'all 0.2s ease',
          }}>
            <span style={{ fontFamily: 'var(--font-display)', fontWeight: 700, color: st.color, fontSize: '0.9rem' }}>
              {st.unit}
            </span>
            <span style={{ fontSize: '0.75rem', color: 'rgba(255,255,255,0.6)', fontWeight: 600 }}>
              {st.factor}
            </span>
          </div>
          {i < STEPS.length - 1 && (
            <div style={{
              display: 'flex',
              justifyContent: 'center',
              alignItems: 'center',
              gap: '12px',
              fontSize: '0.75rem',
              color: 'var(--gold-light)',
              fontWeight: 700,
            }}>
              <span>⬇ × 1,000</span>
              <span style={{ color: 'rgba(255,255,255,0.3)' }}>|</span>
              <span>⬆ ÷ 1,000</span>
            </div>
          )}
        </React.Fragment>
      ))}
    </div>
  );
}
