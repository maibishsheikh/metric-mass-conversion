import React, { useState, useEffect, useRef } from 'react';
import './SimulatePhase.css';
import PhotonBeamStation from '../simulations/PhotonBeamStation.jsx';
import CargoCraneStation from '../simulations/CargoCraneStation.jsx';
import AlchemistCauldronStation from '../simulations/AlchemistCauldronStation.jsx';
import { useAudio } from '../../hooks/useAudio.js';
import { simStationIntro } from '../../utils/narration.js';

const STATIONS = [
  { id: 0, icon: '🔬', title: 'Photon Mass Ray',      subtitle: 'Decimal shift conversion beam', Component: PhotonBeamStation },
  { id: 1, icon: '🚢', title: 'Cargo Harbor Crane',   subtitle: 'Load cargo ship to balance in Tonnes', Component: CargoCraneStation },
  { id: 2, icon: '🧙‍♂️', title: 'Alchemist Cauldron',   subtitle: 'Brew exact mass potion recipes', Component: AlchemistCauldronStation },
];

function StarRow({ score }) {
  const stars = score >= 3 ? 3 : score >= 2 ? 2 : score >= 1 ? 1 : 0;
  return (
    <div className="sim-star-row">
      {[0, 1, 2].map(i => (
        <span key={i} className={i < stars ? 'star-filled' : 'star-empty'}>⭐</span>
      ))}
    </div>
  );
}

export default function SimulatePhase({ state, dispatch }) {
  const [activeStation, setActiveStation] = useState(state.currentSimStation || 0);
  const [stationScores, setStationScores] = useState({});
  const [completedSet, setCompletedSet] = useState(new Set());
  const { narrate, stopAll } = useAudio(state.audioEnabled);
  const prevStation = useRef(-1);

  useEffect(() => {
    if (prevStation.current !== activeStation) {
      prevStation.current = activeStation;
      stopAll();
      setTimeout(() => narrate(simStationIntro(activeStation)), 400);
    }
  }, [activeStation, narrate, stopAll]);

  useEffect(() => {
    return () => stopAll();
  }, [stopAll]);

  const handleStationComplete = (score) => {
    stopAll();
    const next = new Set(completedSet).add(activeStation);
    setStationScores(prev => ({ ...prev, [activeStation]: score }));
    setCompletedSet(next);
    dispatch({ type: 'COMPLETE_SIM_STATION', payload: activeStation });

    if (next.size >= STATIONS.length) {
      setTimeout(() => dispatch({ type: 'SET_PHASE', payload: 'play' }), 1200);
      return;
    }
    const nextStation = STATIONS.find(s => !next.has(s.id));
    if (nextStation) {
      setActiveStation(nextStation.id);
      dispatch({ type: 'ADVANCE_SIM_STATION' });
    }
  };

  const station = STATIONS[activeStation] || STATIONS[0];
  const StationComponent = station.Component;
  const isAllComplete = completedSet.size >= STATIONS.length;

  if (isAllComplete) {
    const totalScore = Object.values(stationScores).reduce((a, b) => a + b, 0);
    return (
      <div className="sim-wrap">
        <div className="sim-complete-card glass-card anim-bounce-in">
          <div style={{ fontSize: '3.2rem', textAlign: 'center' }}>🏆</div>
          <h2 className="headline" style={{ color: 'var(--gold)', textAlign: 'center' }}>All Simulations Mastered!</h2>
          <p className="body-text" style={{ color: 'var(--text-secondary)', textAlign: 'center' }}>
            Total Simulation Score: {totalScore} / 9 Stars
          </p>
          <div className="sim-score-breakdown">
            {STATIONS.map(s => (
              <div key={s.id} className="sim-score-row">
                <span className="label-text">{s.icon} {s.title}</span>
                <StarRow score={stationScores[s.id] ?? 0} />
              </div>
            ))}
          </div>
          <button
            className="btn-primary"
            onClick={() => {
              stopAll();
              dispatch({ type: 'SET_PHASE', payload: 'play' });
            }}
          >
            Start Practicing! 🎮
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="sim-wrap">
      <div className="sim-card glass-card">
        {/* Compact Tab Selector */}
        <div className="sim-tabs" role="tablist">
          {STATIONS.map(s => (
            <button
              key={s.id}
              role="tab"
              aria-selected={activeStation === s.id}
              className={`sim-tab ${activeStation === s.id ? 'active' : ''} ${completedSet.has(s.id) ? 'done' : ''}`}
              onClick={() => {
                stopAll();
                setActiveStation(s.id);
              }}
              aria-label={`Station ${s.id + 1}: ${s.title}`}
            >
              <span className="tab-icon">{completedSet.has(s.id) ? '✅' : s.icon}</span>
              <span className="tab-name">{s.title}</span>
            </button>
          ))}
        </div>

        {/* Station Header & Interactive Area */}
        <div className="sim-station-area">
          <div className="station-meta-header">
            <h3 className="subheadline" style={{ margin: 0, color: 'var(--gold)' }}>
              {station.icon} {station.title}
            </h3>
            <p className="body-text" style={{ color: 'var(--text-secondary)', fontSize: '0.85rem', margin: 0 }}>
              {station.subtitle}
            </p>
          </div>

          <StationComponent onComplete={handleStationComplete} />
        </div>
      </div>
    </div>
  );
}
