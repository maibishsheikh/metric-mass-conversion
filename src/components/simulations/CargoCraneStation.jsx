import React, { useState } from 'react';
import './Stations.css';

const MISSIONS = [
  {
    shipName: 'SS Atlantic Voyager',
    targetTonnes: 3.5,
    targetKg: 3500,
    dockCrates: [
      { id: 'c1', label: 'Machinery Crate', kg: 1500, icon: '⚙️' },
      { id: 'c2', label: 'Steel Beams', kg: 1000, icon: '🏗️' },
      { id: 'c3', label: 'Electronics Box', kg: 1000, icon: '💻' },
      { id: 'c4', label: 'Timber Crates', kg: 800, icon: '🪵' },
      { id: 'c5', label: 'Light Plastics', kg: 500, icon: '📦' },
    ],
  },
  {
    shipName: 'SS Pacific Star',
    targetTonnes: 2.8,
    targetKg: 2800,
    dockCrates: [
      { id: 'c1', label: 'Automotive Parts', kg: 1200, icon: '🚗' },
      { id: 'c2', label: 'Grain Bulk', kg: 1000, icon: '🌾' },
      { id: 'c3', label: 'Solar Panels', kg: 600, icon: '☀️' },
      { id: 'c4', label: 'Ceramics Box', kg: 500, icon: '🏺' },
      { id: 'c5', label: 'Fabrics Bale', kg: 300, icon: '🧵' },
    ],
  },
];

export default function CargoCraneStation({ onComplete }) {
  const [mIdx, setMIdx] = useState(0);
  const [loadedIds, setLoadedIds] = useState(new Set());
  const [sealed, setSealed] = useState(false);

  const m = MISSIONS[mIdx];
  const loadedCrates = m.dockCrates.filter(c => loadedIds.has(c.id));
  const totalLoadedKg = loadedCrates.reduce((s, c) => s + c.kg, 0);
  const totalLoadedT = Math.round((totalLoadedKg / 1000) * 100) / 100;
  const isTargetMet = totalLoadedKg === m.targetKg;
  const fillPct = Math.min(100, (totalLoadedKg / m.targetKg) * 100);

  function toggleCrate(id) {
    if (sealed) return;
    setLoadedIds(prev => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  }

  function handleDispatch() {
    if (!isTargetMet) return;
    setSealed(true);
  }

  function handleNext() {
    if (mIdx < MISSIONS.length - 1) {
      setMIdx(mIdx + 1);
      setLoadedIds(new Set());
      setSealed(false);
    } else {
      onComplete?.(3);
    }
  }

  return (
    <div className="new-station-container">
      {/* Top HUD */}
      <div className="station-hud-bar">
        <span className="station-hud-tag">🚢 Station 2: Cargo Harbor Crane</span>
        <span className="station-hud-progress">Shipment {mIdx + 1} of {MISSIONS.length}</span>
      </div>

      {/* Cargo Target Mission Card */}
      <div className="mission-instruction-card">
        <p className="mission-instruction-text">
          ⚓ <strong>{m.shipName}</strong> needs exact cargo balance: <strong>{m.targetTonnes} Tonnes ({m.targetKg.toLocaleString()} kg)</strong>. Tap dock crates to load onto ship!
        </p>
      </div>

      {/* Harbor Ship & Water Simulation Stage */}
      <div className="harbor-ship-stage">
        {/* Animated Crane Arm */}
        <div className="harbor-crane-arm">
          <div className="crane-tower" />
          <div className="crane-boom" />
          <div className="crane-cable" />
          <div className="crane-hook">🪝</div>
        </div>

        {/* Cargo Vessel Hold */}
        <div className="cargo-ship-hull">
          <div className="ship-deck-header">
            <span className="ship-name-tag">🚢 {m.shipName} Hold</span>
            <span className="ship-mass-counter">
              <strong>{totalLoadedKg.toLocaleString()} kg</strong> / {m.targetKg.toLocaleString()} kg ({totalLoadedT} t / {m.targetTonnes} t)
            </span>
          </div>

          {/* Buoyancy & Load Track */}
          <div className="ship-buoyancy-track">
            <div
              className={`ship-buoyancy-bar ${totalLoadedKg > m.targetKg ? 'overloaded' : isTargetMet ? 'balanced' : ''}`}
              style={{ width: `${fillPct}%` }}
            />
          </div>

          {/* Loaded Crates In Cargo Hold */}
          <div className="ship-crates-hold">
            {loadedCrates.length === 0 ? (
              <span className="empty-hold-hint">Cargo hold empty — tap dock crates below to load</span>
            ) : (
              loadedCrates.map(c => (
                <button
                  key={c.id}
                  className="loaded-crate-chip"
                  onClick={() => toggleCrate(c.id)}
                  disabled={sealed}
                  title="Tap to unload back to dock"
                >
                  <span>{c.icon}</span>
                  <span>{c.kg} kg</span>
                  <span style={{ fontSize: '0.65rem', color: '#ff8a80' }}>✕</span>
                </button>
              ))
            )}
          </div>
        </div>

        {/* Animated Water Waves */}
        <div className="harbor-water-waves">
          <div className="wave-ripple" />
        </div>
      </div>

      {/* Dock Crates Shelf */}
      <div className="dock-crates-shelf">
        <span className="label-text" style={{ color: 'var(--gold)' }}>🏗️ Available Harbor Dock Crates (Tap to Hook & Load):</span>
        <div className="dock-crates-grid">
          {m.dockCrates.map(c => {
            const isLoaded = loadedIds.has(c.id);
            return (
              <button
                key={c.id}
                className={`dock-crate-card ${isLoaded ? 'is-loaded' : ''}`}
                onClick={() => toggleCrate(c.id)}
                disabled={sealed}
              >
                <span className="dock-crate-icon">{c.icon}</span>
                <span className="dock-crate-label">{c.label}</span>
                <span className="dock-crate-mass">{c.kg.toLocaleString()} kg</span>
                <span className="dock-crate-status">{isLoaded ? 'ON SHIP ✓' : '+ LOAD'}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Action Footer */}
      <div className="station-action-footer">
        {!sealed ? (
          <button
            className="btn-primary"
            onClick={handleDispatch}
            disabled={!isTargetMet}
            style={{ width: '100%', minHeight: '48px', fontSize: '1.1rem' }}
          >
            {isTargetMet
              ? '🚢 Launch & Dispatch Ship! (Target Balanced) 🚢'
              : totalLoadedKg > m.targetKg
              ? `Over capacity by ${(totalLoadedKg - m.targetKg).toLocaleString()} kg! Unload a crate`
              : `Load ${(m.targetKg - totalLoadedKg).toLocaleString()} kg more to balance hull`}
          </button>
        ) : (
          <div className="station-success-callout anim-bounce-in">
            <div className="callout-title">🎉 Cargo Hull Balanced & Ship Launched!</div>
            <p className="callout-desc">
              Accurately loaded: <strong>{totalLoadedKg.toLocaleString()} kg = {m.targetTonnes} Tonnes</strong>!
            </p>
            <button className="btn-green" onClick={handleNext} style={{ width: '100%', minHeight: '48px' }}>
              {mIdx < MISSIONS.length - 1 ? 'Next Cargo Ship →' : 'Complete Station 2 ⭐'}
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
