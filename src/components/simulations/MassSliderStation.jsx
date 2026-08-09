import React, { useState } from 'react';
import './Stations.css';

const PRESETS = [
  { label: 'Hummingbird 🐦', t: 0, kg: 0, g: 4, mg: 0, desc: 'A tiny hummingbird weighs just ~4 grams (4,000 mg)!' },
  { label: 'Market Apple 🍎', t: 0, kg: 0, g: 180, mg: 0, desc: 'A standard fresh apple is around 180 g (0.18 kg).' },
  { label: 'Fluffy Kitten 🐱', t: 0, kg: 1, g: 200, mg: 0, desc: 'A 2-month kitten weighs 1.2 kg (1,200 g)!' },
  { label: 'School Backpack 🎒', t: 0, kg: 5, g: 0, mg: 0, desc: 'A backpack loaded with textbooks is ~5 kg (5,000 g).' },
  { label: 'Asian Elephant 🐘', t: 4, kg: 0, g: 0, mg: 0, desc: 'A grand market elephant weighs 4 Tonnes (4,000 kg = 4,000,000 g)!' },
];

export default function MassSliderStation({ onComplete }) {
  const [tonnes, setTonnes] = useState(0);
  const [kg, setKg] = useState(2);
  const [grams, setGrams] = useState(500);
  const [mg, setMg] = useState(0);
  const [exploredCount, setExploredCount] = useState(0);

  // Calculate total in grams & kg
  const totalGrams = (tonnes * 1000000) + (kg * 1000) + grams + (mg / 1000);
  const totalKg = totalGrams / 1000;

  function getHologramEntity(totalG) {
    if (totalG <= 1) return { icon: '🪶', title: 'Feather / Pinch of Salt', category: 'Micro Mass (Milligrams)' };
    if (totalG <= 10) return { icon: '🐦', title: 'Ruby-Throated Hummingbird', category: 'Tiny Grams (~4 g)' };
    if (totalG <= 80) return { icon: '🥚', title: 'Farm Fresh Egg', category: 'Light Goods (~60 g)' };
    if (totalG <= 300) return { icon: '🍎', title: 'Juicy Honeycrisp Apple', category: 'Market Fruit (~180 g)' };
    if (totalG <= 2000) return { icon: '🐱', title: 'Playful Market Kitten', category: 'Small Pet (~1.2 kg = 1,200 g)' };
    if (totalG <= 10000) return { icon: '🎒', title: 'Full Student Backpack', category: 'Standard Mass (~5 kg = 5,000 g)' };
    if (totalG <= 50000) return { icon: '🌾', title: 'Basmati Grain Sack', category: 'Heavy Sack (~35 kg = 35,000 g)' };
    if (totalG <= 200000) return { icon: '🐬', title: 'Ocean Dolphin', category: 'Large Creature (~150 kg)' };
    if (totalG <= 800000) return { icon: '🐎', title: 'Thoroughbred Horse', category: 'Half Tonne (~500 kg = 0.5 t)' };
    return { icon: '🐘', title: 'Grand Asian Elephant', category: 'Tonnes Heavyweight (4 t = 4,000 kg)' };
  }

  const hologram = getHologramEntity(totalGrams);

  function handleChange(setter, val) {
    setter(Number(val));
    setExploredCount(prev => prev + 1);
  }

  function applyPreset(p) {
    setTonnes(p.t);
    setKg(p.kg);
    setGrams(p.g);
    setMg(p.mg);
    setExploredCount(prev => prev + 2);
  }

  return (
    <div className="station-wrap">
      <div className="station-header">
        <h3 className="station-title subheadline">🔬 Station C: Holographic Mass Scanner & Explorer</h3>
        <div className="station-target-box">
          <span className="station-target-label">Total Mass:</span>
          <span className="station-target-num number-display" style={{ fontSize: '1.25rem' }}>
            {totalKg.toLocaleString()} kg ({totalGrams.toLocaleString()} g)
          </span>
        </div>
      </div>

      {/* Hologram Scanner Window */}
      <div className="hologram-scanner-card">
        <div className="scanner-beam-window">
          <div className="scanner-beam-line" />
          <span className="hologram-icon anim-celebrate">{hologram.icon}</span>
          <div className="hologram-details">
            <span className="label-text" style={{ color: 'var(--gold)' }}>{hologram.category}</span>
            <span className="hologram-title">{hologram.title}</span>
            <span className="hologram-mass-badge">
              ⚡ Scanned Mass: {totalKg.toFixed(2)} kg ({totalGrams.toLocaleString()} g)
            </span>
          </div>
        </div>

        {/* Quick presets row */}
        <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', justifyContent: 'center' }}>
          <span className="label-text" style={{ color: 'var(--text-muted)', alignSelf: 'center' }}>Quick Scan:</span>
          {PRESETS.map((p, idx) => (
            <button
              key={idx}
              className="btn-outline"
              onClick={() => applyPreset(p)}
              style={{ padding: '4px 12px', minHeight: '32px', fontSize: '0.8rem' }}
            >
              {p.label}
            </button>
          ))}
        </div>
      </div>

      {/* Synchronized Precision Sliders */}
      <div className="slider-grid">
        {/* Tonnes */}
        <div className="slider-column">
          <span className="slider-unit-name">Tonnes (t)</span>
          <span className="slider-digit-val">{tonnes}</span>
          <input
            type="range"
            min="0"
            max="5"
            step="1"
            value={tonnes}
            onChange={(e) => handleChange(setTonnes, e.target.value)}
            className="slider-range"
            aria-label="Tonnes slider"
          />
          <span className="label-text" style={{ color: 'var(--text-muted)' }}>{tonnes * 1000} kg</span>
        </div>

        {/* Kilograms */}
        <div className="slider-column">
          <span className="slider-unit-name">Kilograms (kg)</span>
          <span className="slider-digit-val">{kg}</span>
          <input
            type="range"
            min="0"
            max="10"
            step="1"
            value={kg}
            onChange={(e) => handleChange(setKg, e.target.value)}
            className="slider-range"
            aria-label="Kilograms slider"
          />
          <span className="label-text" style={{ color: 'var(--text-muted)' }}>{kg * 1000} g</span>
        </div>

        {/* Grams */}
        <div className="slider-column">
          <span className="slider-unit-name">Grams (g)</span>
          <span className="slider-digit-val">{grams}</span>
          <input
            type="range"
            min="0"
            max="1000"
            step="50"
            value={grams}
            onChange={(e) => handleChange(setGrams, e.target.value)}
            className="slider-range"
            aria-label="Grams slider"
          />
          <span className="label-text" style={{ color: 'var(--text-muted)' }}>{(grams / 1000).toFixed(2)} kg</span>
        </div>

        {/* Milligrams */}
        <div className="slider-column">
          <span className="slider-unit-name">Milligrams (mg)</span>
          <span className="slider-digit-val">{mg}</span>
          <input
            type="range"
            min="0"
            max="1000"
            step="100"
            value={mg}
            onChange={(e) => handleChange(setMg, e.target.value)}
            className="slider-range"
            aria-label="Milligrams slider"
          />
          <span className="label-text" style={{ color: 'var(--text-muted)' }}>{(mg / 1000).toFixed(1)} g</span>
        </div>
      </div>

      {/* Expanded mass formula readout */}
      <div style={{
        background: 'rgba(255,255,255,0.06)',
        borderRadius: 'var(--radius-md)',
        padding: '10px 16px',
        textAlign: 'center',
        fontFamily: 'var(--font-display)',
        color: 'var(--gold-light)',
        fontSize: '0.95rem',
      }}>
        ✨ Expanded: {tonnes > 0 ? `${tonnes} t + ` : ''}{kg} kg + {grams} g = <strong style={{ color: '#fff' }}>{totalKg} kg</strong> ({totalGrams.toLocaleString()} g)
      </div>

      {/* Completion */}
      <div style={{ display: 'flex', justifyContent: 'center', marginTop: '4px' }}>
        <button
          className="btn-green"
          onClick={onComplete}
          disabled={exploredCount < 2}
        >
          {exploredCount >= 2 ? 'Complete Station C ✅' : 'Move sliders or scan items to explore!'}
        </button>
      </div>
    </div>
  );
}
