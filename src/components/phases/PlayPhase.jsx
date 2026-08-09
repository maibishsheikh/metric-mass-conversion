import React, { useState, useEffect, useRef } from 'react';
import './PlayPhase.css';
import KingdomMap from '../gamification/KingdomMap.jsx';
import QuestionRenderer from '../quiz/QuestionRenderer.jsx';
import FeedbackOverlay from '../shared/FeedbackOverlay.jsx';
import { useAudio } from '../../hooks/useAudio.js';
import { calcStars } from '../../utils/scoring.js';
import { DISTRICT_NAMES, DISTRICT_ICONS } from '../../data/questionBank.js';
import {
  playQuestionNarration,
  playCorrectNarration,
  playWrongNarration,
  playHint1Narration,
  playHint2Narration,
  districtCompleteNarration,
} from '../../utils/narration.js';

export default function PlayPhase({ state, dispatch }) {
  const { narrate, stopAll, sounds } = useAudio(state.audioEnabled);
  const [showMap, setShowMap]       = useState(state.currentQuestion % 10 === 0 && state.currentQuestion > 0 ? true : state.currentDistrict === 0 && state.currentQuestion === 0 ? true : false);
  const [hintsShown, setHintsShown] = useState(0);
  const [showHint, setShowHint]     = useState(false);
  const [xpToast, setXpToast]       = useState(null);
  const feedbackTimer               = useRef(null);

  const qs = state.questionSet;
  const qIdx = state.currentQuestion;
  const question = qs[qIdx];
  const distIdx = state.currentDistrict;
  const qInDistrict = qIdx % 10;
  const isPlayDone = state.phaseComplete?.play;

  // Narrate question when it changes
  useEffect(() => {
    if (!showMap && question && !state.showFeedback) {
      const timer = setTimeout(() => {
        narrate(playQuestionNarration(question.questionText));
      }, 400);
      return () => clearTimeout(timer);
    }
  }, [qIdx, showMap, narrate, question, state.showFeedback]);

  // Auto-dismiss popup after 2.5s
  useEffect(() => {
    if (state.showFeedback) {
      feedbackTimer.current = setTimeout(() => {
        if (state.showFeedback === 'correct') {
          dispatch({ type: 'CLEAR_FEEDBACK' });
          advanceQuestion();
        } else {
          handleAfterWrong();
        }
      }, 2500);
    }
    return () => {
      if (feedbackTimer.current) clearTimeout(feedbackTimer.current);
    };
  }, [state.showFeedback]);

  useEffect(() => {
    return () => {
      if (feedbackTimer.current) clearTimeout(feedbackTimer.current);
      stopAll();
    };
  }, [stopAll]);

  function handleAnswer(answer) {
    stopAll();
    const isCorrect = String(answer).trim().toLowerCase() === String(question.correctAnswer).trim().toLowerCase();

    if (isCorrect) {
      sounds.correct();
      dispatch({ type: 'ANSWER_CORRECT' });
      narrate(playCorrectNarration(state.streak + 1));
    } else {
      sounds.wrong();
      dispatch({ type: 'ANSWER_INCORRECT', payload: question.explanation });
      narrate(playWrongNarration());
      setHintsShown(0);
    }
  }

  function advanceQuestion() {
    setHintsShown(0);
    setShowHint(false);
    const nextIdx = qIdx + 1;

    if (nextIdx % 10 === 0 && nextIdx <= 100) {
      // District completed
      sounds.levelUp();
      narrate(districtCompleteNarration(DISTRICT_NAMES[distIdx]));
      dispatch({ type: 'NEXT_QUESTION' });
      setShowMap(true);
    } else {
      dispatch({ type: 'NEXT_QUESTION' });
    }
  }

  function handleShowHint() {
    stopAll();
    dispatch({ type: 'USE_HINT' });
    if (hintsShown === 0) {
      setShowHint(1);
      setHintsShown(1);
      narrate(playHint1Narration(question?.hint1));
    } else {
      setShowHint(2);
      setHintsShown(2);
      narrate(playHint2Narration(question?.hint2));
    }
  }

  function handleAfterWrong() {
    dispatch({ type: 'CLEAR_FEEDBACK' });
    advanceQuestion();
  }

  function startDistrict(idx) {
    setShowMap(false);
    setTimeout(() => narrate(playQuestionNarration(qs[idx * 10]?.questionText || '')), 400);
  }

  // Play Complete Screen
  if (isPlayDone || (qIdx >= 100 && !showMap)) {
    const totalCorrect = state.districtCorrect.reduce((s, c) => s + (c || 0), 0);
    return (
      <div className="play-done-wrap">
        <div className="play-done-card glass-card anim-bounce-in">
          <div className="play-done-icon">🏆</div>
          <h2 className="play-done-title headline">Practice Phase Complete!</h2>
          <div className="play-done-stats">
            <div className="stat-pill"><span>✅</span><span>{totalCorrect}/100 Correct</span></div>
            <div className="stat-pill"><span>⭐</span><span>{state.xp} XP</span></div>
            <div className="stat-pill"><span>🔥</span><span>Best Streak: {state.maxStreak}</span></div>
          </div>
          <button className="btn-primary play-done-cta" onClick={() => dispatch({ type: 'SET_PHASE', payload: 'reflect' })}>
            🌟 Go to Reflect Phase
          </button>
        </div>
      </div>
    );
  }

  // Map Screen
  if (showMap) {
    const isAllDone = qIdx >= 100;
    return (
      <div className="play-map-wrap">
        <div className="play-map-card glass-card">
          <h2 className="play-map-title subheadline">🗺️ Metric Market Map</h2>
          <p className="body-text" style={{ color: 'var(--text-secondary)', textAlign: 'center' }}>
            {isAllDone ? (
              <strong style={{ color: 'var(--gold)' }}>All Districts Complete!</strong>
            ) : (
              <>District {distIdx + 1}: <strong style={{ color: 'var(--gold)' }}>{DISTRICT_NAMES[distIdx]}</strong></>
            )}
          </p>
          <KingdomMap
            districtScores={state.districtScores}
            districtCorrect={state.districtCorrect}
            currentDistrict={isAllDone ? 10 : distIdx}
          />

          {isAllDone ? (
            <button className="btn-primary" onClick={() => setShowMap(false)} style={{ margin: '0 auto', display: 'block' }}>
              📊 View Results
            </button>
          ) : (
            <div style={{ display: 'flex', gap: '12px', justifyContent: 'center', flexWrap: 'wrap' }}>
              <button className="btn-primary" onClick={() => startDistrict(distIdx)}>
                🚀 Start {DISTRICT_NAMES[distIdx]}!
              </button>
              <button
                className="btn-outline"
                onClick={() => dispatch({ type: 'SET_PHASE', payload: 'reflect' })}
                style={{ borderColor: '#feca57', color: '#feca57' }}
              >
                📓 Jump to Reflect Phase
              </button>
            </div>
          )}
        </div>
      </div>
    );
  }

  return (
    <div className="play-wrap">
      {/* District Topic Badge */}
      <div className="play-topic-badge">
        <span><span className="topic-icon">{DISTRICT_ICONS[distIdx]}</span> {DISTRICT_NAMES[distIdx]}</span>
        <button
          onClick={() => dispatch({ type: 'SET_PHASE', payload: 'reflect' })}
          className="play-jump-reflect-btn"
        >
          📓 Reflect
        </button>
      </div>

      {/* Stats Row (XP & Streak) */}
      <div className="play-hud-row">
        <div className="hud-pill">
          <span className="hud-pill-icon">⭐</span> {state.xp} XP
        </div>
        <div className="hud-pill">
          <span className="hud-pill-icon">🔥</span> {state.streak}x
        </div>
      </div>

      {/* Question Progress Tracker */}
      <div className="play-progress-container">
        <div className="play-progress-labels">
          <span>Question {qInDistrict + 1}/10</span>
          <span>{Math.round((qInDistrict / 10) * 100)}%</span>
        </div>
        <div className="play-progress-bar-track">
          <div className="play-progress-bar-fill" style={{ width: `${((qInDistrict + 1) / 10) * 100}%` }} />
        </div>
      </div>

      {/* Question Renderer */}
      {question && (
        <div className="play-question-area">
          <QuestionRenderer
            question={question}
            onAnswer={handleAnswer}
            hintsShown={hintsShown}
            showHint={showHint}
            onHint={handleShowHint}
            isLocked={state.showFeedback === 'correct'}
          />
        </div>
      )}

      {/* Feedback Overlay */}
      {state.showFeedback && (
        <FeedbackOverlay
          isCorrect={state.showFeedback === 'correct'}
          explanation={question?.explanation}
          onContinue={
            state.showFeedback === 'correct'
              ? () => { dispatch({ type: 'CLEAR_FEEDBACK' }); advanceQuestion(); }
              : handleAfterWrong
          }
        />
      )}
    </div>
  );
}
