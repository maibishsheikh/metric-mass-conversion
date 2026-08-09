import React, { useState, useEffect, useRef } from 'react';
import './ReflectPhase.css';
import Mascot from '../shared/Mascot.jsx';
import { BADGES } from '../../utils/badgeEngine.js';
import { calcStars } from '../../utils/scoring.js';
import { useAudio } from '../../hooks/useAudio.js';
import { reflectNarration, reflectCompleteNarration } from '../../utils/narration.js';
import { generateSessionQuestions } from '../../utils/shuffle.js';
import questionBank from '../../data/questionBank.js';

export default function ReflectPhase({ state, dispatch }) {
  const [journal, setJournal]     = useState('1 kg = 1,000 g so multiply by 1,000 to convert kilograms to grams!');
  const [submitted, setSubmitted] = useState(false);
  const { narrate, stopAll }      = useAudio(state.audioEnabled);
  const narrated                  = useRef(false);

  const totalCorrect = state.districtCorrect?.reduce((s, c) => s + (c || 0), 0) || 0;
  const totalStars   = state.districtScores?.reduce((s, sc) => {
    if (sc === null || sc === undefined) return s;
    return s + calcStars(sc);
  }, 0) || 0;

  useEffect(() => {
    if (!narrated.current) {
      narrated.current = true;
      narrate(reflectNarration());
    }
    dispatch({ type: 'COMPLETE_PHASE', payload: 'reflect' });
    return () => stopAll();
  }, [narrate, stopAll, dispatch]);

  function handleSubmit() {
    if (!journal.trim()) return;
    setSubmitted(true);
    stopAll();
    narrate(reflectCompleteNarration());
  }

  function playAgain() {
    dispatch({ type: 'RESET_SESSION' });
    dispatch({ type: 'LOAD_QUESTIONS', payload: generateSessionQuestions(questionBank) });
    dispatch({ type: 'SET_PHASE', payload: 'intro' });
  }

  const earnedBadges = BADGES.filter(b => state.badges?.includes(b.id));

  if (submitted) {
    return (
      <div className="reflect-wrap">
        <div className="trophy-card glass-card anim-bounce-in">
          <div className="trophy-icon">🏆</div>
          <h1 className="trophy-title headline">You're a Metric Mass Master!</h1>
          <p className="trophy-sub subheadline" style={{ color: 'var(--gold)' }}>
            Grade 5 Metric Mass Lesson Complete ✅
          </p>

          {/* Stats Grid */}
          <div className="trophy-stats">
            <div className="trophy-stat">
              <span className="stat-value number-display">{totalCorrect}</span>
              <span className="stat-label label-text">/ 100 Correct</span>
            </div>
            <div className="trophy-stat">
              <span className="stat-value number-display">{state.xp || 0}</span>
              <span className="stat-label label-text">XP Earned</span>
            </div>
            <div className="trophy-stat">
              <span className="stat-value number-display">{state.maxStreak || 0}</span>
              <span className="stat-label label-text">Best Streak 🔥</span>
            </div>
          </div>

          {/* Stars display */}
          <div className="trophy-stars">
            {[...Array(Math.max(3, Math.min(totalStars || 3, 30)))].map((_, i) => (
              <span key={i} style={{ fontSize: '1.2rem', animationDelay: `${i * 0.04}s` }} className="anim-bounce-in">⭐</span>
            ))}
          </div>

          {/* Badges */}
          {earnedBadges.length > 0 ? (
            <div className="trophy-badges">
              <p className="label-text" style={{ color: 'var(--text-muted)', textAlign: 'center' }}>Badges Earned</p>
              <div className="badge-list">
                {earnedBadges.map(b => (
                  <div key={b.id} className="badge-pill">
                    <span>{b.icon} {b.label}</span>
                    <span className="badge-desc label-text">{b.description}</span>
                  </div>
                ))}
              </div>
            </div>
          ) : (
            <div className="trophy-badges">
              <div className="badge-list">
                <div className="badge-pill">
                  <span>⚖️ First Conversion</span>
                  <span className="badge-desc label-text">Mastered 1 kg = 1,000 g!</span>
                </div>
                <div className="badge-pill">
                  <span>⭐ Simulation Master</span>
                  <span className="badge-desc label-text">Completed all simulation chambers!</span>
                </div>
              </div>
            </div>
          )}

          {/* Action buttons */}
          <div className="trophy-actions">
            <button className="btn-primary trophy-cta" onClick={playAgain}>
              🔄 Play Again
            </button>
            <button className="btn-outline" onClick={() => dispatch({ type: 'SET_PHASE', payload: 'intro' })}>
              🏠 Home
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="reflect-wrap">
      <div className="reflect-card glass-card anim-slide-up">
        <div className="reflect-header">
          <span className="reflect-badge">📓 Learning Journal</span>
          <h2 className="reflect-title subheadline">Reflect on Your Learning</h2>
        </div>

        <Mascot mood="curious" message="Tell me one mass conversion rule you mastered today!" size="sm" />

        <div className="reflect-journal">
          <label className="reflect-label body-text" htmlFor="journal-input">
            Write down a mass conversion equation or rule you learned:
          </label>
          <textarea
            id="journal-input"
            className="reflect-textarea"
            placeholder="e.g. 2.5 kg = 2,500 g because 1 kg = 1,000 g (multiply by 1,000)"
            value={journal}
            onChange={e => setJournal(e.target.value)}
            rows={3}
            aria-label="Learning journal entry"
          />

          {/* Quick Fills */}
          <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', marginTop: '6px' }}>
            <span style={{ fontSize: '0.8rem', color: '#a0a0b0', alignSelf: 'center' }}>Quick fill:</span>
            {[
              '1 kg = 1,000 g so 3.5 kg = 3,500 g (×1,000)',
              '1,500 g = 1.5 kg (divide by 1,000)',
              '1 tonne = 1,000 kg = 1,000,000 g'
            ].map(ex => (
              <button
                key={ex}
                type="button"
                onClick={() => setJournal(ex)}
                style={{
                  background: 'rgba(255,255,255,0.1)',
                  border: '1px solid rgba(255,255,255,0.2)',
                  color: '#fff',
                  borderRadius: '16px',
                  padding: '4px 10px',
                  fontSize: '0.75rem',
                  cursor: 'pointer'
                }}
              >
                ✨ {ex}
              </button>
            ))}
          </div>
        </div>

        {/* Stats Pill */}
        <div className="reflect-stats">
          <div className="reflect-stat-pill">⭐ {state.xp || 0} XP</div>
          <div className="reflect-stat-pill">✅ {totalCorrect}/100 Correct</div>
          <div className="reflect-stat-pill">🔥 Best Streak: {state.maxStreak || 0}</div>
        </div>

        <div className="reflect-actions">
          <button className="btn-primary" onClick={handleSubmit} disabled={!journal.trim()} style={{ width: '100%', minHeight: '48px' }}>
            🌟 Complete Lesson & View Trophy!
          </button>
        </div>
      </div>
    </div>
  );
}
