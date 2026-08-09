import React, { useState } from 'react';
import './Stations.css';

const CHALLENGES = [
  {
    itemName: 'Diamond Market Crate',
    icon: '💎',
    fromVal: 3.45,
    fromUnit: 'kg',
    toUnit: 'g',
    factor: 1000,
    decimalSteps: ['3.45', '34.5', '345.', '3,450'],
    correctVal: 3450,
    rule: 'Multiply by 1,000 → Shift decimal 3 spots to the right',
  },
  {
    itemName: 'Golden Honey Drum',
    icon: '🍯',
    fromVal: 2.75,
    fromUnit: 'kg',
    toUnit: 'g',
    factor: 1000,
    decimalSteps: ['2.75', '27.5', '275.', '2,750'],
    correctVal: 2750,
    rule: 'Multiply by 1,000 → Shift decimal 3 spots to the right',
  },
  {
    itemName: 'Royal Spices Chest',
    icon: '✨',
    fromVal: 0.65,
    fromUnit: 'kg',
    toUnit: 'g',
    factor: 1000,
    decimalSteps: ['0.65', '6.5', '65.', '650'],
    correctVal: 650,
    rule: 'Multiply by 1,000 → Shift decimal 3 spots to the right',
  },
];

export default function PhotonBeamStation({ onComplete }) {
  const [idx, setIdx] = useState(0);
  const [step, setStep] = useState(0); // 0, 1, 2, 3 decimal shifts
  const [beamFired, setBeamFired] = useState(false);
  const [completed, setCompleted] = useState(false);

  const c = CHALLENGES[idx];

  function handleShift(newStep) {
    if (beamFired) return;
    setStep(newStep);
  }

  function firePhotonBeam() {
    if (step !== 3) return;
    setBeamFired(true);
    setTimeout(() => {
      setCompleted(true);
    }, 800);
  }

  function handleNext() {
    if (idx < CHALLENGES.length - 1) {
      setIdx(idx + 1);
      setStep(0);
      setBeamFired(false);
      setCompleted(false);
    } else {
      onComplete?.(3);
    }
  }

  return (
    <div className="new-station-container">
      {/* Top Header */}
      <div className="station-hud-bar">
        <span className="station-hud-tag">🔬 Station 1: The Photon Mass Ray</span>
        <span className="station-hud-progress">Energy Chamber {idx + 1} of {CHALLENGES.length}</span>
      </div>

      {/* Futuristic Photon Machine View */}
      <div className={`photon-machine-stage ${beamFired ? 'beam-active' : ''}`}>
        <div className="photon-laser-emitter" />
        {beamFired && <div className="photon-beam-ray anim-pulse" />}

        {/* Energy Target Pod */}
        <div className="photon-energy-pod">
          <span className="pod-item-icon anim-bounce-in">{c.icon}</span>
          <span className="pod-item-title">{c.itemName}</span>
          <div className="pod-mass-badge">
            Original: <strong>{c.fromVal} {c.fromUnit}</strong>
          </div>
        </div>

        {/* Live Decimal Readout Screen */}
        <div className="photon-readout-screen">
          <span className="readout-label">ATOMIC DECIMAL SHIFT (×1,000)</span>
          <div className="readout-number-display number-display">
            {c.decimalSteps[step]} <span className="readout-unit">{step === 3 ? 'g' : 'kg'}</span>
          </div>
          <span className="readout-step-hint">
            Shift Step: {step} of 3 ({step === 3 ? '🎯 Ready to Convert!' : `Shift ${3 - step} more spots right`})
          </span>
        </div>
      </div>

      {/* Interactive Decimal Shift Controller */}
      <div className="decimal-controller-card">
        <span className="label-text" style={{ color: 'var(--gold)' }}>
          👉 Drag the Decimal Controller (Shift 3 spots right to multiply by 1,000):
        </span>

        <div className="decimal-steps-track">
          {[0, 1, 2, 3].map((s) => (
            <button
              key={s}
              className={`decimal-step-node ${step === s ? 'active' : ''} ${s <= step ? 'passed' : ''}`}
              onClick={() => handleShift(s)}
              disabled={beamFired}
            >
              <span className="step-num-dot">{s}</span>
              <span className="step-num-val">{c.decimalSteps[s]}</span>
            </button>
          ))}
        </div>

        <div className="formula-explanation-chip">
          📐 Rule: {c.rule} ({c.fromVal} × 1,000 = {c.correctVal} g)
        </div>
      </div>

      {/* Action Footer */}
      <div className="station-action-footer">
        {!completed ? (
          <button
            className="btn-primary photon-fire-btn"
            onClick={firePhotonBeam}
            disabled={step !== 3 || beamFired}
            style={{ width: '100%', minHeight: '48px', fontSize: '1.1rem' }}
          >
            {beamFired ? '⚡ Discharging Photon Beam…' : step === 3 ? '⚡ Fire Photon Beam & Convert! ⚡' : 'Shift Decimal to Step 3 First'}
          </button>
        ) : (
          <div className="station-success-callout anim-bounce-in">
            <div className="callout-title">✨ Conversion Complete & Verified!</div>
            <p className="callout-desc">
              <strong>{c.fromVal} kg</strong> converted into <strong>{c.correctVal.toLocaleString()} g</strong>!
            </p>
            <button className="btn-green" onClick={handleNext} style={{ width: '100%', minHeight: '48px' }}>
              {idx < CHALLENGES.length - 1 ? 'Next Energy Chamber →' : 'Complete Station 1 ⭐'}
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
