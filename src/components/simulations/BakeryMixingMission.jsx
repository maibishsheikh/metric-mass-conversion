import React, { useState, useEffect } from 'react';

const ROUNDS = 3;
const INGREDIENTS = [
  { icon: '🌾', label: 'Pastry Flour', color: '#fef08a' },
  { icon: '🍬', label: 'Cane Sugar', color: '#fbcfe8' },
  { icon: '🧈', label: 'Sweet Butter', color: '#fde047' },
  { icon: '🥛', label: 'Milk Powder', color: '#e0e7ff' },
  { icon: '🍫', label: 'Cocoa Powder', color: '#b45309' },
  { icon: '🥥', label: 'Grated Coconut', color: '#f3f4f6' },
];

function randInt(min, max) { return Math.floor(Math.random() * (max - min + 1)) + min; }
function pickTwoDistinct(arr) {
  const i = randInt(0, arr.length - 1);
  let j = randInt(0, arr.length - 1);
  while (j === i) j = randInt(0, arr.length - 1);
  return [arr[i], arr[j]];
}

function genRound() {
  const [ing1, ing2] = pickTwoDistinct(INGREDIENTS);
  const amt1 = randInt(1, 7) * 50; // 50–350 g
  const amt2 = randInt(1, 7) * 50; // 50–350 g
  const isAdd = Math.random() > 0.5;
  const total = amt1 + amt2;
  const answer = isAdd ? total : amt2;
  return { ing1, ing2, amt1, amt2, isAdd, total, answer };
}

export default function BakeryMixingMission({ onComplete }) {
  const [round, setRound]         = useState(0);
  const [setup, setSetup]         = useState(null);
  const [value, setValue]         = useState('');
  const [confirmed, setConfirmed] = useState(false);
  const [score, setScore]         = useState(0);

  const newRound = () => {
    setSetup(genRound());
    setValue('');
    setConfirmed(false);
  };

  useEffect(() => { newRound(); }, []);
  if (!setup) return null;

  const isCorrect = Number(value) === setup.answer;
  const fillPct = setup.total > 0 ? (Number(value || 0) / setup.total) * 100 : 0;

  const handleSubmit = () => {
    if (!value || confirmed) return;
    setConfirmed(true);
    if (isCorrect) setScore(s => s + 1);
  };

  const handleNext = () => {
    const next = round + 1;
    if (next >= ROUNDS) {
      onComplete?.(score + (isCorrect ? 1 : 0));
      return;
    }
    setRound(next);
    newRound();
  };

  function handleKey(k) {
    if (confirmed) return;
    if (k === '⌫') {
      setValue(prev => prev.slice(0, -1));
    } else if (k === 'C') {
      setValue('');
    } else if (value.length < 5) {
      setValue(prev => prev + k);
    }
  }

  return (
    <div className="mission-container">
      {/* Top HUD */}
      <div className="mission-header-row">
        <span className="mission-badge-chip">Mission 3 · Bakery Master Mix</span>
        <span className="mission-round-indicator">Round {round + 1} of {ROUNDS} · Score: {score}/{round}</span>
      </div>

      <div className="mission-instruction-card">
        <p className="mission-instruction-text">
          {setup.isAdd
            ? `Combine ${setup.amt1} g of ${setup.ing1.label} ${setup.ing1.icon} with ${setup.amt2} g of ${setup.ing2.label} ${setup.ing2.icon}. Calculate the total mixture mass in grams!`
            : `Recipe requires ${setup.total} g of mixture in total. ${setup.amt1} g of ${setup.ing1.label} ${setup.ing1.icon} is in the bowl. How many more grams of ${setup.ing2.label} ${setup.ing2.icon} are needed?`}
        </p>
      </div>

      {/* Bakery Stage Layout */}
      <div className="bakery-mission-stage">
        {/* Animated 3D Mixing Bowl */}
        <div className="mixing-bowl-pod">
          <div className="mixing-bowl-vessel">
            <div
              className="mixing-bowl-batter"
              style={{
                height: `${Math.min(100, Math.max(8, fillPct))}%`,
              }}
            />
            <div className="mixing-whisk anim-celebrate">🥣</div>
          </div>
          <span className="bowl-readout-tag">
            {value ? `${Number(value).toLocaleString()} g in bowl` : 'Empty Bowl'}
          </span>
        </div>

        {/* Recipe Equation Card */}
        <div className="recipe-equation-card">
          <div className="recipe-equation-row">
            {setup.isAdd ? (
              <>
                <div className="recipe-chip-item">
                  <span className="recipe-chip-icon">{setup.ing1.icon}</span>
                  <span className="recipe-chip-val">{setup.amt1} g</span>
                </div>
                <span className="recipe-op-symbol">+</span>
                <div className="recipe-chip-item">
                  <span className="recipe-chip-icon">{setup.ing2.icon}</span>
                  <span className="recipe-chip-val">{setup.amt2} g</span>
                </div>
                <span className="recipe-op-symbol">=</span>
                <div className="recipe-input-slot">
                  <span className="recipe-input-text">{value || '?'}</span>
                  <span className="recipe-input-unit">g</span>
                </div>
              </>
            ) : (
              <>
                <div className="recipe-chip-item">
                  <span className="recipe-chip-icon">{setup.ing1.icon}</span>
                  <span className="recipe-chip-val">{setup.amt1} g</span>
                </div>
                <span className="recipe-op-symbol">+</span>
                <div className="recipe-input-slot">
                  <span className="recipe-input-text">{value || '?'}</span>
                  <span className="recipe-input-unit">g</span>
                </div>
                <span className="recipe-op-symbol">=</span>
                <div className="recipe-chip-item target-total">
                  <span className="recipe-chip-icon">🎯</span>
                  <span className="recipe-chip-val">{setup.total} g</span>
                </div>
              </>
            )}
          </div>
        </div>
      </div>

      {/* Embedded Number Pad */}
      {!confirmed && (
        <div className="sim-numpad-grid">
          {['1', '2', '3', '4', '5', '6', '7', '8', '9', 'C', '0', '⌫'].map(key => (
            <button
              key={key}
              className={`sim-num-key ${key === 'C' ? 'clear-key' : key === '⌫' ? 'back-key' : ''}`}
              onClick={() => handleKey(key)}
              aria-label={`Digit ${key}`}
            >
              {key}
            </button>
          ))}
        </div>
      )}

      {/* Actions */}
      <div className="mission-actions-row">
        {!confirmed ? (
          <button
            className="btn-primary"
            onClick={handleSubmit}
            disabled={!value}
            style={{ width: '100%', minHeight: '48px', fontSize: '1.05rem' }}
          >
            Check Recipe Mix ✓
          </button>
        ) : (
          <div style={{ width: '100%', display: 'flex', flexDirection: 'column', gap: '8px' }} className="anim-bounce-in">
            <div className={`mission-feedback-msg ${isCorrect ? 'correct' : 'wrong'}`}>
              {isCorrect ? '🎉 Chef Master! Your recipe proportion is spot on!' : `❌ Correct Mix Mass: ${setup.answer} g`}
            </div>
            <button className="btn-green" onClick={handleNext} style={{ width: '100%', minHeight: '48px' }}>
              {round + 1 >= ROUNDS ? 'Complete Simulate Phase ⭐' : 'Next Recipe Challenge →'}
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
