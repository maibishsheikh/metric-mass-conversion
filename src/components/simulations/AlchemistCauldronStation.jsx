import React, { useState } from 'react';
import './Stations.css';

const POTIONS = [
  {
    name: 'Elixir of Starlight',
    targetKg: 2.5,
    targetG: 2500,
    potionColor: 'radial-gradient(circle, #38bdf8 0%, #1e1b4b 100%)',
    scoops: [
      { label: '500 g Scoop', g: 500, icon: '✨' },
      { label: '250 g Scoop', g: 250, icon: '🌟' },
      { label: '100 g Scoop', g: 100, icon: '▫️' },
      { label: '50 g Scoop',  g: 50,  icon: '•' },
    ],
  },
  {
    name: 'Potion of Giant Strength',
    targetKg: 1.8,
    targetG: 1800,
    potionColor: 'radial-gradient(circle, #f59e0b 0%, #78350f 100%)',
    scoops: [
      { label: '500 g Scoop', g: 500, icon: '💥' },
      { label: '250 g Scoop', g: 250, icon: '🔥' },
      { label: '100 g Scoop', g: 100, icon: '▫️' },
      { label: '50 g Scoop',  g: 50,  icon: '•' },
    ],
  },
];

export default function AlchemistCauldronStation({ onComplete }) {
  const [pIdx, setPIdx] = useState(0);
  const [addedGrams, setAddedGrams] = useState(0);
  const [history, setHistory] = useState([]);
  const [brewed, setBrewed] = useState(false);

  const p = POTIONS[pIdx];
  const currentKg = Math.round((addedGrams / 1000) * 100) / 100;
  const isExact = addedGrams === p.targetG;
  const fillPct = Math.min(100, (addedGrams / p.targetG) * 100);

  function addScoop(s) {
    if (brewed) return;
    setAddedGrams(prev => prev + s.g);
    setHistory(prev => [...prev, s]);
  }

  function undoScoop() {
    if (brewed || history.length === 0) return;
    const last = history[history.length - 1];
    setHistory(prev => prev.slice(0, -1));
    setAddedGrams(prev => Math.max(0, prev - last.g));
  }

  function resetCauldron() {
    if (brewed) return;
    setAddedGrams(0);
    setHistory([]);
  }

  function castSpell() {
    if (!isExact) return;
    setBrewed(true);
  }

  function handleNext() {
    if (pIdx < POTIONS.length - 1) {
      setPIdx(pIdx + 1);
      setAddedGrams(0);
      setHistory([]);
      setBrewed(false);
    } else {
      onComplete?.(3);
    }
  }

  return (
    <div className="new-station-container">
      {/* Top HUD */}
      <div className="station-hud-bar">
        <span className="station-hud-tag">🧙‍♂️ Station 3: The Alchemist's Cauldron</span>
        <span className="station-hud-progress">Potion {pIdx + 1} of {POTIONS.length}</span>
      </div>

      {/* Recipe Goal Card */}
      <div className="mission-instruction-card">
        <p className="mission-instruction-text">
          🧪 Recipe: <strong>{p.name}</strong> requires exactly <strong>{p.targetKg} kg ({p.targetG.toLocaleString()} g)</strong> of magical ingredients. Add scoops into the cauldron!
        </p>
      </div>

      {/* Bubbling Cauldron Chamber */}
      <div className={`cauldron-chamber-stage ${brewed ? 'potion-brewed' : ''}`}>
        <div className="cauldron-pot">
          <div
            className="cauldron-liquid"
            style={{
              height: `${Math.min(95, Math.max(12, fillPct))}%`,
              background: p.potionColor,
            }}
          >
            <div className="cauldron-bubble b1" />
            <div className="cauldron-bubble b2" />
            <div className="cauldron-bubble b3" />
          </div>
          <span className="cauldron-rim-icon">🔮</span>
        </div>

        {/* Liquid Status Counter */}
        <div className="cauldron-status-panel">
          <span className="cauldron-potion-title">{p.name}</span>
          <div className="cauldron-mass-display number-display">
            {addedGrams.toLocaleString()} <span style={{ fontSize: '1.2rem', color: 'var(--gold)' }}>g</span>
          </div>
          <span className="cauldron-mass-sub">
            = <strong>{currentKg} kg</strong> (Target: {p.targetKg} kg = {p.targetG.toLocaleString()} g)
          </span>
        </div>
      </div>

      {/* Ingredient Scoops Table */}
      <div className="alchemy-ingredients-shelf">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <span className="label-text" style={{ color: 'var(--gold)' }}>✨ Add Magical Scoops:</span>
          <div style={{ display: 'flex', gap: '6px' }}>
            <button className="btn-outline" onClick={undoScoop} disabled={history.length === 0 || brewed} style={{ padding: '4px 10px', minHeight: '30px', fontSize: '0.75rem' }}>
              ↩ Undo
            </button>
            <button className="btn-outline" onClick={resetCauldron} disabled={history.length === 0 || brewed} style={{ padding: '4px 10px', minHeight: '30px', fontSize: '0.75rem' }}>
              🔄 Reset
            </button>
          </div>
        </div>

        <div className="alchemy-scoops-grid">
          {p.scoops.map((s, idx) => (
            <button
              key={idx}
              className="alchemy-scoop-btn"
              onClick={() => addScoop(s)}
              disabled={brewed}
            >
              <span className="scoop-icon">{s.icon}</span>
              <span className="scoop-label">+{s.g} g</span>
            </button>
          ))}
        </div>
      </div>

      {/* Action Footer */}
      <div className="station-action-footer">
        {!brewed ? (
          <button
            className="btn-primary"
            onClick={castSpell}
            disabled={!isExact}
            style={{ width: '100%', minHeight: '48px', fontSize: '1.1rem' }}
          >
            {isExact
              ? '✨ Cast Alchemical Brew Spell! (Exact Mass) ✨'
              : addedGrams > p.targetG
              ? `Over-measured by ${(addedGrams - p.targetG).toLocaleString()} g! Tap Undo`
              : `Add ${(p.targetG - addedGrams).toLocaleString()} g more to complete formula`}
          </button>
        ) : (
          <div className="station-success-callout anim-bounce-in">
            <div className="callout-title">🧙‍♂️ Master Alchemist Potion Brewed!</div>
            <p className="callout-desc">
              Formula verified: <strong>{addedGrams.toLocaleString()} g = {p.targetKg} kg</strong>!
            </p>
            <button className="btn-green" onClick={handleNext} style={{ width: '100%', minHeight: '48px' }}>
              {pIdx < POTIONS.length - 1 ? 'Next Potion Recipe →' : 'Complete Simulate Phase! 🎮'}
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
