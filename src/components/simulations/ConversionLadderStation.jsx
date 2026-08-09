import React, { useState } from 'react';
import './Stations.css';

const MISSIONS = [
  {
    fromUnit: 'kg',
    toUnit: 'g',
    fromVal: 3.75,
    toVal: 3750,
    operator: '× 1,000',
    direction: 'DOWN (kg ➔ g: Multiply by 1,000)',
    options: ['× 1,000', '÷ 1,000', '+ 1,000', '× 100'],
    resultOptions: ['3,750 g', '375 g', '37,500 g', '3.75 g'],
    explanation: 'To convert kilograms down into grams, multiply by 1,000. 3.75 × 1,000 = 3,750 g.',
  },
  {
    fromUnit: 'g',
    toUnit: 'kg',
    fromVal: 2400,
    toVal: 2.4,
    operator: '÷ 1,000',
    direction: 'UP (g ➔ kg: Divide by 1,000)',
    options: ['÷ 1,000', '× 1,000', '÷ 100', '− 1,000'],
    resultOptions: ['2.4 kg', '24 kg', '240 kg', '0.24 kg'],
    explanation: 'To convert grams up into kilograms, divide by 1,000. 2,400 ÷ 1,000 = 2.4 kg.',
  },
  {
    fromUnit: 't',
    toUnit: 'kg',
    fromVal: 1.5,
    toVal: 1500,
    operator: '× 1,000',
    direction: 'DOWN (t ➔ kg: Multiply by 1,000)',
    options: ['× 1,000', '÷ 1,000', '× 100', '+ 500'],
    resultOptions: ['1,500 kg', '150 kg', '15,000 kg', '1.5 kg'],
    explanation: '1 Tonne equals 1,000 kg. 1.5 × 1,000 = 1,500 kg.',
  },
];

export default function ConversionLadderStation({ onComplete }) {
  const [missionIdx, setMissionIdx] = useState(0);
  const [selectedOp, setSelectedOp] = useState(null);
  const [selectedRes, setSelectedRes] = useState(null);
  const [completed, setCompleted] = useState(false);

  const m = MISSIONS[missionIdx];
  const expectedRes = `${m.toVal.toLocaleString()} ${m.toUnit}`;
  const isCorrect = selectedOp === m.operator && selectedRes === expectedRes;

  function handleSelectOp(op) {
    setSelectedOp(op);
    if (op === m.operator && selectedRes === expectedRes) {
      setCompleted(true);
    }
  }

  function handleSelectRes(res) {
    setSelectedRes(res);
    if (selectedOp === m.operator && res === expectedRes) {
      setCompleted(true);
    }
  }

  function resetTray() {
    setSelectedOp(null);
    setSelectedRes(null);
    setCompleted(false);
  }

  function handleNext() {
    if (missionIdx < MISSIONS.length - 1) {
      setMissionIdx(missionIdx + 1);
      resetTray();
    } else {
      onComplete();
    }
  }

  return (
    <div className="station-wrap">
      <div className="station-header">
        <h3 className="station-title subheadline">🪜 Station B: Metric Conversion Ladder & Equation Builder</h3>
        <div className="station-target-box">
          <span className="station-target-label">Mission:</span>
          <span className="station-target-num number-display" style={{ fontSize: '1.25rem' }}>
            {m.fromVal} {m.fromUnit} ➔ ? {m.toUnit}
          </span>
        </div>
      </div>

      {/* Visual Metric Ladder Rungs */}
      <div className="ladder-interactive-display">
        <div className="ladder-rungs-row">
          <div className={`ladder-rung-node ${m.fromUnit === 't' || m.toUnit === 't' ? 'active-rung' : ''}`}>
            <span className="rung-symbol">1 Tonne (t)</span>
            <span className="rung-name">1,000,000 g</span>
          </div>
          <span className="rung-arrow">↕</span>
          <div className={`ladder-rung-node ${m.fromUnit === 'kg' || m.toUnit === 'kg' ? 'active-rung' : ''}`}>
            <span className="rung-symbol">1 Kilogram (kg)</span>
            <span className="rung-name">1,000 g</span>
          </div>
          <span className="rung-arrow">↕</span>
          <div className={`ladder-rung-node ${m.fromUnit === 'g' || m.toUnit === 'g' ? 'active-rung' : ''}`}>
            <span className="rung-symbol">1 Gram (g)</span>
            <span className="rung-name">1,000 mg</span>
          </div>
          <span className="rung-arrow">↕</span>
          <div className="ladder-rung-node">
            <span className="rung-symbol">1 Milligram (mg)</span>
            <span className="rung-name">0.001 g</span>
          </div>
        </div>

        {/* Direction guidance */}
        <div style={{
          textAlign: 'center',
          fontFamily: 'var(--font-display)',
          fontSize: '0.9rem',
          fontWeight: 700,
          color: 'var(--gold)',
        }}>
          🧭 Conversion Direction: <strong>{m.direction}</strong>
        </div>
      </div>

      {/* Assembly Tray */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <span className="label-text" style={{ color: 'var(--gold)' }}>Equation Assembly Tray:</span>
          <button className="btn-outline" onClick={resetTray} style={{ padding: '4px 12px', minHeight: '32px', fontSize: '0.8rem' }}>
            🔄 Reset
          </button>
        </div>

        <div className="ladder-tray">
          <div className="equation-slot filled">
            {m.fromVal} {m.fromUnit}
          </div>
          <span style={{ fontSize: '1.4rem', color: 'var(--gold)', fontWeight: 900 }}>·</span>
          <div className={`equation-slot ${selectedOp ? 'filled' : ''}`}>
            {selectedOp || '[ Operator ]'}
          </div>
          <span style={{ fontSize: '1.4rem', color: 'var(--gold)', fontWeight: 900 }}>=</span>
          <div className={`equation-slot ${selectedRes ? 'filled' : ''}`}>
            {selectedRes || '[ Solution ]'}
          </div>
        </div>
      </div>

      {/* Available Chips Selection */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
        <div>
          <span className="label-text" style={{ color: 'var(--text-secondary)' }}>Step 1: Choose Conversion Operator</span>
          <div className="chips-pool" style={{ marginTop: '4px' }}>
            {m.options.map((op, i) => (
              <button
                key={i}
                className="chip-item"
                onClick={() => handleSelectOp(op)}
                style={{
                  background: selectedOp === op ? 'rgba(255,193,7,0.3)' : undefined,
                  borderColor: selectedOp === op ? 'var(--gold)' : undefined,
                }}
              >
                {op}
              </button>
            ))}
          </div>
        </div>

        <div>
          <span className="label-text" style={{ color: 'var(--text-secondary)' }}>Step 2: Choose Final Result</span>
          <div className="chips-pool" style={{ marginTop: '4px' }}>
            {m.resultOptions.map((res, i) => (
              <button
                key={i}
                className="chip-item"
                onClick={() => handleSelectRes(res)}
                style={{
                  background: selectedRes === res ? 'rgba(76,175,80,0.3)' : undefined,
                  borderColor: selectedRes === res ? 'var(--green)' : undefined,
                }}
              >
                {res}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Success View */}
      {completed && isCorrect && (
        <div className="station-success-box anim-bounce-in">
          <div className="success-badge-title">✨ Conversion Equation Verified!</div>
          <p className="body-text" style={{ margin: 0, fontSize: '0.95rem', color: 'var(--text-secondary)' }}>
            {m.explanation}
          </p>
          <button className="btn-green" onClick={handleNext}>
            {missionIdx < MISSIONS.length - 1 ? 'Next Conversion Mission →' : 'Complete Station B ✅'}
          </button>
        </div>
      )}
    </div>
  );
}
