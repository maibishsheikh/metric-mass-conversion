import React, { useState } from 'react';
import './Stations.css';

const ERROR_CASES = [
  {
    vendor: 'Spices & Herb Merchant',
    terms: ['4.5 kg', '=', '450 g'],
    errorIdx: 2,
    explanation: '4.5 kg equals 4,500 g! (The vendor multiplied by 100 instead of 1,000)',
    correctTerm: '4,500 g',
    fixOptions: ['4,500 g', '45 g', '450,000 g'],
  },
  {
    vendor: 'Flour & Grain Mill',
    terms: ['3,200 g', '=', '32 kg'],
    errorIdx: 2,
    explanation: '3,200 g equals 3.2 kg! (The vendor divided by 100 instead of 1,000)',
    correctTerm: '3.2 kg',
    fixOptions: ['3.2 kg', '0.32 kg', '320 kg'],
  },
  {
    vendor: 'Tropical Mango Stall',
    terms: ['0.85 kg', '=', '85 g'],
    errorIdx: 2,
    explanation: '0.85 kg equals 850 g! (0.85 × 1,000 = 850 g)',
    correctTerm: '850 g',
    fixOptions: ['850 g', '8,500 g', '8.5 g'],
  },
];

export default function SpotErrorStation({ onComplete }) {
  const [caseIdx, setCaseIdx] = useState(0);
  const [pickedIdx, setPickedIdx] = useState(null);
  const [chosenFix, setChosenFix] = useState(null);
  const [isApproved, setIsApproved] = useState(false);

  const c = ERROR_CASES[caseIdx];

  function handlePickTerm(idx) {
    if (isApproved) return;
    setPickedIdx(idx);
  }

  function handleApplyFix(fix) {
    setChosenFix(fix);
    if (fix === c.correctTerm) {
      setIsApproved(true);
    }
  }

  function handleNext() {
    if (caseIdx < ERROR_CASES.length - 1) {
      setCaseIdx(caseIdx + 1);
      setPickedIdx(null);
      setChosenFix(null);
      setIsApproved(false);
    } else {
      onComplete();
    }
  }

  return (
    <div className="station-wrap">
      <div className="station-header">
        <h3 className="station-title subheadline">🔍 Station D: Market Inspector Pro</h3>
        <div className="station-target-box">
          <span className="station-target-label">Inspection File:</span>
          <span className="station-target-num" style={{ fontSize: '0.95rem', fontWeight: 800 }}>
            Case {caseIdx + 1} of {ERROR_CASES.length} · {c.vendor}
          </span>
        </div>
      </div>

      {/* Inspector Desk Card */}
      <div className="inspector-desk-card">
        {/* Vendor Delivery Tag */}
        <div className="inspector-tag-container">
          <div className="inspector-vendor-header">
            🏷️ Official Delivery Tag · {c.vendor}
          </div>

          {/* Equation on the tag */}
          <div className="spot-equation-row">
            {c.terms.map((term, idx) => {
              const isFaulty = idx === c.errorIdx;
              const isSelected = pickedIdx === idx;
              return (
                <button
                  key={idx}
                  className={`spot-tag-chip ${
                    isSelected && isFaulty
                      ? 'is-faulty-picked'
                      : isSelected && !isFaulty
                      ? 'is-wrong-picked'
                      : ''
                  }`}
                  onClick={() => handlePickTerm(idx)}
                  disabled={isApproved && !isFaulty}
                  aria-label={`Tag Term: ${term}`}
                >
                  {isSelected && isFaulty ? `❌ ${term}` : isApproved && isFaulty ? `✅ ${c.correctTerm}` : term}
                </button>
              );
            })}
          </div>

          {isApproved && (
            <div className="stamp-badge stamp-approved anim-bounce-in">
              APPROVED & VERIFIED ✅
            </div>
          )}
        </div>

        {/* Diagnosis after clicking */}
        {pickedIdx !== null && !isApproved && (
          <div style={{ textAlign: 'center', width: '100%', maxWidth: '520px' }} className="anim-slide-up">
            {pickedIdx === c.errorIdx ? (
              <div style={{
                background: 'rgba(255,193,7,0.15)',
                border: '1.5px solid rgba(255,193,7,0.4)',
                borderRadius: 'var(--radius-md)',
                padding: '12px 16px',
                display: 'flex',
                flexDirection: 'column',
                gap: '8px',
                alignItems: 'center',
              }}>
                <div style={{ color: 'var(--gold-light)', fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: '1rem' }}>
                  🕵️ Flaw Detected! {c.explanation}
                </div>
                <span className="label-text" style={{ color: 'var(--text-secondary)' }}>Select the true correct conversion stamp:</span>
                <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', justifyContent: 'center' }}>
                  {c.fixOptions.map((fix, fIdx) => (
                    <button
                      key={fIdx}
                      className="btn-outline"
                      onClick={() => handleApplyFix(fix)}
                      style={{
                        padding: '6px 14px',
                        background: chosenFix === fix ? (fix === c.correctTerm ? 'rgba(76,175,80,0.3)' : 'rgba(239,83,80,0.3)') : undefined,
                        borderColor: chosenFix === fix ? (fix === c.correctTerm ? 'var(--green)' : 'var(--red)') : undefined,
                      }}
                    >
                      Stamp: {fix}
                    </button>
                  ))}
                </div>
              </div>
            ) : (
              <div style={{ color: 'var(--gold-light)', fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: '0.9rem' }}>
                💡 That term is mathematically sound. Look at the calculated conversion on the other side!
              </div>
            )}
          </div>
        )}
      </div>

      {/* Case Resolution Banner */}
      {isApproved && (
        <div className="station-success-box anim-bounce-in">
          <div className="success-badge-title">✨ Inspection Complete & Clearance Granted!</div>
          <p className="body-text" style={{ margin: 0, fontSize: '0.95rem', color: 'var(--text-secondary)' }}>
            Tag Corrected: <strong>{c.terms[0]} = {c.correctTerm}</strong>. Market vendor is cleared!
          </p>
          <button className="btn-green" onClick={handleNext}>
            {caseIdx < ERROR_CASES.length - 1 ? 'Inspect Next Delivery Tag →' : 'Complete Simulate Phase! 🎮'}
          </button>
        </div>
      )}
    </div>
  );
}
