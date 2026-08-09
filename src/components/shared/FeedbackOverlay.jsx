import React from 'react';
import './FeedbackOverlay.css';

export default function FeedbackOverlay({ isCorrect, explanation, onContinue }) {
  return (
    <div className="feedback-overlay-backdrop" onClick={onContinue}>
      <div
        className={`feedback-popup glass-card anim-bounce-in ${isCorrect ? 'is-correct' : 'is-wrong'}`}
        onClick={e => e.stopPropagation()}
      >
        <div className="feedback-icon">
          {isCorrect ? '🌟' : '💡'}
        </div>
        <h3 className="feedback-title subheadline">
          {isCorrect ? 'Spot On!' : 'Keep Going!'}
        </h3>
        {explanation && (
          <p className="feedback-explanation body-text">
            {explanation}
          </p>
        )}
        <button
          className={`feedback-cta ${isCorrect ? 'btn-green' : 'btn-primary'}`}
          onClick={onContinue}
        >
          {isCorrect ? 'Next Question →' : 'Continue →'}
        </button>
      </div>
    </div>
  );
}
