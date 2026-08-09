import React, { useState, useEffect } from 'react';

const ROUNDS = 3;
const TARGET_OPTIONS = [1, 1.5, 2, 2.5, 3];
const ITEM_TEMPLATES = [
  { icon: '🍚', label: 'Rice Bag' },
  { icon: '🌾', label: 'Flour Bag' },
  { icon: '🍬', label: 'Fruit Drops' },
  { icon: '🧈', label: 'Fresh Butter' },
  { icon: '🧀', label: 'Gouda Cheese' },
  { icon: '🍫', label: 'Cocoa Slab' },
  { icon: '🥛', label: 'Almond Milk' },
  { icon: '🧴', label: 'Olive Soap' },
  { icon: '🍯', label: 'Wild Honey' },
];

function randInt(min, max) { return Math.floor(Math.random() * (max - min + 1)) + min; }
function randMult50(min, max) { const steps = Math.floor((max - min) / 50); return min + randInt(0, Math.max(0, steps)) * 50; }
function shuffle(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
  return a;
}
function pick(arr) { return arr[Math.floor(Math.random() * arr.length)]; }

function genRound() {
  const targetKg = pick(TARGET_OPTIONS);
  const targetG = Math.round(targetKg * 1000);
  const item1G = randMult50(100, targetG - 150);
  const item2G = targetG - item1G;
  const pool = shuffle(ITEM_TEMPLATES).slice(0, 4);
  const distAG = randMult50(100, 900);
  let distBG = randMult50(100, 900);
  if (distAG + item1G === targetG || distAG + item2G === targetG) distBG = randMult50(100, 900);
  const items = shuffle([
    { ...pool[0], mass: item1G, id: 'a', correct: true },
    { ...pool[1], mass: item2G, id: 'b', correct: true },
    { ...pool[2], mass: distAG, id: 'c', correct: false },
    { ...pool[3], mass: distBG, id: 'd', correct: false },
  ]);
  return { targetKg, targetG, items };
}

export default function PackParcelMission({ onComplete }) {
  const [round, setRound]         = useState(0);
  const [setup, setSetup]         = useState(null);
  const [chosen, setChosen]       = useState(new Set());
  const [sealed, setSealed]       = useState(false);
  const [score, setScore]         = useState(0);

  const newRound = () => {
    setSetup(genRound());
    setChosen(new Set());
    setSealed(false);
  };

  useEffect(() => { newRound(); }, []);
  if (!setup) return null;

  const totalG = setup.items.filter(it => chosen.has(it.id)).reduce((sum, it) => sum + it.mass, 0);
  const totalKg = Math.round((totalG / 1000) * 100) / 100;
  const isCorrect = totalG === setup.targetG;
  const fillPct = Math.min(100, (totalG / setup.targetG) * 100);

  const toggleItem = (id) => {
    if (sealed) return;
    setChosen(prev => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const handleSeal = () => {
    if (sealed || chosen.size === 0) return;
    setSealed(true);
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

  const solutionItems = setup.items.filter(it => it.correct);

  return (
    <div className="mission-container">
      {/* Top HUD */}
      <div className="mission-header-row">
        <span className="mission-badge-chip">Mission 2 · Cargo Express</span>
        <span className="mission-round-indicator">Round {round + 1} of {ROUNDS} · Score: {score}/{round}</span>
      </div>

      <div className="mission-instruction-card">
        <p className="mission-instruction-text">
          🎯 Pack the cargo box to hit the exact target: <strong>{setup.targetKg} kg ({setup.targetG.toLocaleString()} g)</strong>. Tap items on the shelf!
        </p>
      </div>

      {/* Grocery Items Pantry Shelf */}
      <div className="parcel-shelf-grid">
        {setup.items.map(it => {
          const isChosen = chosen.has(it.id);
          let cls = 'parcel-item-card';
          if (isChosen) cls += ' chosen';
          if (sealed) {
            if (it.correct) cls += ' reveal-correct';
            else if (isChosen) cls += ' reveal-wrong';
          }
          return (
            <button
              key={it.id}
              className={cls}
              onClick={() => toggleItem(it.id)}
              disabled={sealed}
              aria-label={`${it.label} ${it.mass} grams`}
            >
              <div className="item-icon-bubble">{it.icon}</div>
              <span className="parcel-item-label">{it.label}</span>
              <span className="parcel-item-mass">{it.mass.toLocaleString()} g</span>
              <span className="item-select-tag">{isChosen ? 'PACKED ✓' : '+ ADD'}</span>
            </button>
          );
        })}
      </div>

      {/* 3D-Styled Delivery Parcel Container */}
      <div className="parcel-summary-crate">
        <div className="crate-header-row">
          <span className="crate-title">📦 Cargo Box Weight Gauge</span>
          <span className="crate-status-readout">
            <strong style={{ color: totalG === setup.targetG ? 'var(--green-light)' : 'var(--gold)' }}>
              {totalG.toLocaleString()} g
            </strong>
            &nbsp;/ {setup.targetG.toLocaleString()} g ({totalKg} kg / {setup.targetKg} kg)
          </span>
        </div>

        {/* Progress Gauge */}
        <div className="crate-fill-track">
          <div
            className={`crate-fill-bar ${sealed ? (isCorrect ? 'is-correct' : 'is-wrong') : ''}`}
            style={{ width: `${fillPct}%` }}
          />
        </div>

        {/* Status Tip */}
        <div className="crate-sub-tip">
          {totalG === 0 ? (
            'Box is empty — tap items above to add weight'
          ) : totalG < setup.targetG ? (
            `Needs ${(setup.targetG - totalG).toLocaleString()} g more to reach ${setup.targetKg} kg`
          ) : totalG === setup.targetG ? (
            '🎉 Exact target mass reached! Ready to seal and dispatch!'
          ) : (
            `Overweight by ${(totalG - setup.targetG).toLocaleString()} g! Tap an item to remove it`
          )}
        </div>
      </div>

      {/* Actions */}
      <div className="mission-actions-row">
        {!sealed && (
          <button
            className="btn-primary"
            onClick={handleSeal}
            disabled={chosen.size === 0}
            style={{ width: '100%', minHeight: '48px', fontSize: '1.05rem' }}
          >
            Seal & Dispatch Box 📦✓
          </button>
        )}
        {sealed && (
          <div style={{ width: '100%', display: 'flex', flexDirection: 'column', gap: '8px' }} className="anim-bounce-in">
            <div className={`mission-feedback-msg ${isCorrect ? 'correct' : 'wrong'}`}>
              {isCorrect
                ? '🎉 Perfect shipment! Your parcel mass matches the target order exactly!'
                : `❌ Needed combination: ${solutionItems.map(it => `${it.label} (${it.mass} g)`).join(' + ')} = ${setup.targetG.toLocaleString()} g (${setup.targetKg} kg)`}
            </div>
            <button className="btn-green" onClick={handleNext} style={{ width: '100%', minHeight: '48px' }}>
              {round + 1 >= ROUNDS ? 'Complete Mission 2 ⭐' : 'Next Cargo Order →'}
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
