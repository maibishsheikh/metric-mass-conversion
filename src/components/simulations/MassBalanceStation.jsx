import React, { useState } from 'react';
import './Stations.css';

const TARGET_SACKS = [
  { name: 'Basmati Rice Sack', massKg: 2.5, massG: 2500, icon: '🌾' },
  { name: 'Golden Honey Tub', massKg: 1.75, massG: 1750, icon: '🍯' },
  { name: 'Fresh Mango Crate', massKg: 3.25, massG: 3250, icon: '🥭' },
];

const WEIGHT_CHIPS = [
  { label: '1 kg', grams: 1000, icon: '🧱' },
  { label: '500 g', grams: 500, icon: '⚖️' },
  { label: '250 g', grams: 250, icon: '🔹' },
  { label: '100 g', grams: 100, icon: '▫️' },
  { label: '50 g', grams: 50, icon: '▪️' },
  { label: '10 g', grams: 10, icon: '•' },
];

export default function MassBalanceStation({ onComplete, audioEnabled }) {
  const [sackIdx, setSackIdx] = useState(0);
  const [placedWeights, setPlacedWeights] = useState([]);
  const [completed, setCompleted] = useState(false);

  const target = TARGET_SACKS[sackIdx];
  const rightGrams = placedWeights.reduce((s, w) => s + w.grams, 0);
  const leftGrams = target.massG;

  // Calculate beam tilt angle between -12 deg and +12 deg
  const diff = rightGrams - leftGrams;
  const tiltAngle = Math.max(-12, Math.min(12, diff * 0.015));
  const isBalanced = rightGrams === leftGrams;

  function addWeight(w) {
    if (completed) return;
    const next = [...placedWeights, w];
    setPlacedWeights(next);
    if (next.reduce((s, it) => s + it.grams, 0) === target.massG) {
      setCompleted(true);
    }
  }

  function removeWeight(idx) {
    if (completed) return;
    const next = placedWeights.filter((_, i) => i !== idx);
    setPlacedWeights(next);
    setCompleted(false);
  }

  function resetPan() {
    setPlacedWeights([]);
    setCompleted(false);
  }

  function nextChallenge() {
    if (sackIdx < TARGET_SACKS.length - 1) {
      setSackIdx(sackIdx + 1);
      setPlacedWeights([]);
      setCompleted(false);
    } else {
      onComplete();
    }
  }

  return (
    <div className="station-wrap">
      <div className="station-header">
        <h3 className="station-title subheadline">⚖️ Station A: Precision Market Balance Lab</h3>
        <div className="station-target-box">
          <span className="station-target-label">Target Mass:</span>
          <span className="station-target-num number-display" style={{ fontSize: '1.25rem' }}>
            {target.icon} {target.massKg} kg ({target.massG.toLocaleString()} g)
          </span>
        </div>
      </div>

      {/* Balance Scale Simulation View */}
      <div className="balance-scale-display">
        {/* Scale calibration gauge */}
        <div className="scale-calibration-gauge">
          <span className={`gauge-zone ${diff < 0 ? 'gauge-under' : ''}`}>Underweight</span>
          <span style={{ color: 'rgba(255,255,255,0.3)' }}>|</span>
          <span className={`gauge-zone ${isBalanced ? 'gauge-exact' : ''}`}>🟢 Balanced</span>
          <span style={{ color: 'rgba(255,255,255,0.3)' }}>|</span>
          <span className={`gauge-zone ${diff > 0 ? 'gauge-over' : ''}`}>Overweight</span>
        </div>

        <div className="scale-beam-container">
          <div className="scale-base-pillar" />
          
          {/* Central fulcrum with needle */}
          <div className="scale-fulcrum">
            <div
              className="scale-pointer-needle"
              style={{ transform: `rotate(${-tiltAngle * 1.5}deg)` }}
            />
          </div>

          {/* Tilting Beam with Suspended Pans */}
          <div
            className="scale-beam"
            style={{ transform: `rotate(${tiltAngle}deg)` }}
          >
            {/* Left Pan: Target Item */}
            <div className="scale-pan left">
              <div className="pan-suspension-chains">
                <div className="chain-link" />
                <div className="chain-link" />
              </div>
              <span style={{ fontSize: '1.6rem' }}>{target.icon}</span>
              <span className="pan-mass-label">{target.massKg} kg</span>
              <span className="pan-items-summary">{target.massG.toLocaleString()} g</span>
            </div>

            {/* Right Pan: Weights Placed */}
            <div className="scale-pan right">
              <div className="pan-suspension-chains">
                <div className="chain-link" />
                <div className="chain-link" />
              </div>
              <span style={{ fontSize: '1.4rem' }}>⚖️</span>
              <span className="pan-mass-label">{(rightGrams / 1000).toFixed(2)} kg</span>
              <span className="pan-items-summary">{rightGrams.toLocaleString()} g</span>
            </div>
          </div>
        </div>

        {/* Live Status Readout */}
        <div style={{
          fontFamily: 'var(--font-display)',
          fontSize: '1rem',
          fontWeight: 800,
          color: isBalanced ? 'var(--green-light)' : 'var(--gold-light)',
          textAlign: 'center',
        }}>
          {isBalanced ? (
            <span className="anim-bounce-in">🎉 Perfectly Balanced! {target.massKg} kg = {target.massG.toLocaleString()} g</span>
          ) : diff < 0 ? (
            <span>Add {(leftGrams - rightGrams).toLocaleString()} g more to balance the pans ⬆</span>
          ) : (
            <span>Remove {(rightGrams - leftGrams).toLocaleString()} g to balance ⬇</span>
          )}
        </div>
      </div>

      {/* Draggable/Clickable Weights Shelf */}
      <div className="weights-supply-panel">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <span className="label-text" style={{ color: 'var(--gold)' }}>Calibrated Weights Shelf (Tap to Add):</span>
          <button className="btn-outline" onClick={resetPan} style={{ padding: '4px 12px', minHeight: '32px', fontSize: '0.8rem' }}>
            🔄 Reset Pan
          </button>
        </div>

        <div className="weights-grid">
          {WEIGHT_CHIPS.map((w, i) => (
            <button
              key={i}
              className="weight-chip-btn"
              onClick={() => addWeight(w)}
              disabled={completed}
              title={`Add ${w.label} (${w.grams}g)`}
            >
              <span>{w.icon}</span>
              <span>+{w.label}</span>
            </button>
          ))}
        </div>

        {/* Placed weights list */}
        {placedWeights.length > 0 && (
          <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap', marginTop: '6px', alignItems: 'center' }}>
            <span className="label-text" style={{ color: 'var(--text-muted)' }}>On scale (tap to remove):</span>
            {placedWeights.map((w, idx) => (
              <button
                key={idx}
                onClick={() => removeWeight(idx)}
                style={{
                  background: 'rgba(255,255,255,0.12)',
                  border: '1px solid rgba(255,255,255,0.25)',
                  borderRadius: '12px',
                  padding: '3px 10px',
                  fontSize: '0.82rem',
                  cursor: 'pointer',
                  color: '#fff',
                  fontFamily: 'var(--font-display)',
                  fontWeight: 700,
                }}
              >
                {w.label} ✕
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Station Completion Alert */}
      {completed && (
        <div className="station-success-box anim-bounce-in">
          <div className="success-badge-title">✨ Mass Balance Verified!</div>
          <p className="body-text" style={{ margin: 0, fontSize: '0.95rem', color: 'var(--text-secondary)' }}>
            Order Verified: <strong>{target.name}</strong> ({target.massKg} kg = {target.massG.toLocaleString()} g) is accurately balanced!
          </p>
          <button className="btn-green" onClick={nextChallenge}>
            {sackIdx < TARGET_SACKS.length - 1 ? 'Next Order Challenge →' : 'Complete Station A ✅'}
          </button>
        </div>
      )}
    </div>
  );
}
