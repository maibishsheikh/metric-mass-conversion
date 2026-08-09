import React, { useState, useEffect, useRef } from 'react';

const ROUNDS = 3;
const ITEMS = [
  { icon: '🍎', label: 'Fresh Orchard Apples', bg: 'linear-gradient(135deg, #ef4444, #b91c1c)' },
  { icon: '🥔', label: 'Golden Market Potatoes', bg: 'linear-gradient(135deg, #f59e0b, #d97706)' },
  { icon: '🧀', label: 'Artisan Cheddar Block', bg: 'linear-gradient(135deg, #fbbf24, #f59e0b)' },
  { icon: '🍞', label: 'Fresh Bakery Sourdough', bg: 'linear-gradient(135deg, #d97706, #92400e)' },
  { icon: '🍬', label: 'Sweet Fruit Candies', bg: 'linear-gradient(135deg, #ec4899, #db2777)' },
  { icon: '🌾', label: 'Premium Basmati Rice', bg: 'linear-gradient(135deg, #10b981, #059669)' },
];

function randInt(min, max) { return Math.floor(Math.random() * (max - min + 1)) + min; }

function genRound() {
  const factor = 1000;
  const big = randInt(2, 9);
  const small = big * factor;
  const item = ITEMS[randInt(0, ITEMS.length - 1)];
  return { unitBig: 'kg', unitSmall: 'g', factor, big, small, item };
}

function genOptions(correct, max) {
  const opts = new Set([correct]);
  for (const off of [1000, 2000, 3000, -1000, -2000, -3000]) {
    if (opts.size >= 4) break;
    const c = correct + off;
    if (c > 0 && c <= max) opts.add(c);
  }
  while (opts.size < 4) opts.add(randInt(1, max));
  return [...opts].sort(() => Math.random() - 0.5);
}

export default function MarketScaleMission({ onComplete }) {
  const [round, setRound]         = useState(0);
  const [setup, setSetup]         = useState(null);
  const [weighing, setWeighing]   = useState(false);
  const [weighed, setWeighed]     = useState(false);
  const [options, setOptions]     = useState([]);
  const [selected, setSelected]   = useState(null);
  const [confirmed, setConfirmed] = useState(false);
  const [score, setScore]         = useState(0);
  const [displayVal, setDisplayVal] = useState(0);
  const rafRef = useRef(null);

  const newRound = () => {
    const s = genRound();
    setSetup(s);
    setWeighing(false);
    setWeighed(false);
    setSelected(null);
    setConfirmed(false);
    setDisplayVal(0);
    setOptions(genOptions(s.small, s.small * 2));
  };

  useEffect(() => { newRound(); }, []);

  useEffect(() => {
    if (!weighing || !setup) return;
    const start = performance.now();
    const duration = 750;
    const tick = (now) => {
      const t = Math.min(1, (now - start) / duration);
      setDisplayVal(Math.round(t * setup.big * 10) / 10);
      if (t < 1) {
        rafRef.current = requestAnimationFrame(tick);
      } else {
        setDisplayVal(setup.big);
        setWeighed(true);
      }
    };
    rafRef.current = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafRef.current);
  }, [weighing, setup]);

  if (!setup) return null;

  const isCorrect = selected === setup.small;

  const placeOnScale = () => {
    if (!weighing) setWeighing(true);
  };

  const handleConfirm = () => {
    if (!selected || confirmed) return;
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

  return (
    <div className="mission-container">
      {/* Top HUD */}
      <div className="mission-header-row">
        <span className="mission-badge-chip">Mission 1 · Scale Calibration</span>
        <span className="mission-round-indicator">Round {round + 1} of {ROUNDS} · Score: {score}/{round}</span>
      </div>

      <div className="mission-instruction-card">
        <p className="mission-instruction-text">
          {weighed
            ? `Convert the mass from kilograms down into grams: ${setup.big} kg = ? g`
            : weighing
              ? `Calibrating digital load cell for ${setup.item.label}…`
              : `Tap the platform below to place and weigh today's ${setup.item.label}!`}
        </p>
      </div>

      {/* Digital Market Scale Stage */}
      <div
        className={`market-scale-stage ${weighing ? 'is-weighing' : ''}`}
        onClick={placeOnScale}
        role="button"
        tabIndex={0}
        aria-label="Digital scale"
      >
        <div className="scale-glow-aura" />
        
        {/* Weighing Platform */}
        <div className="scale-weigh-plate">
          {weighing ? (
            <div className="scale-item-badge anim-bounce-in">
              <span className="scale-item-icon">{setup.item.icon}</span>
              <span className="scale-item-name">{setup.item.label}</span>
            </div>
          ) : (
            <div className="scale-placeholder-prompt">
              <span style={{ fontSize: '1.6rem' }}>👇</span>
              <span className="label-text" style={{ color: 'var(--gold)' }}>Tap to Place {setup.item.icon}</span>
            </div>
          )}
        </div>

        {/* Futuristic Glowing Readout */}
        <div className="scale-console-display">
          <div className="console-led-light" />
          <div className="scale-digit-container">
            <span className="scale-digit-num number-display">
              {weighing ? displayVal.toFixed(displayVal % 1 === 0 ? 0 : 1) : '0.0'}
            </span>
            <span className="scale-digit-unit">{setup.unitBig}</span>
          </div>
          <span className="console-status-text">
            {weighed ? '⚖️ MASS LOCKED' : weighing ? 'CALIBRATING…' : 'READY TO WEIGH'}
          </span>
        </div>

        <div className="scale-pedestal-base" />
      </div>

      {/* Step Conversion Visual & Question */}
      {weighed && (
        <div className="mission-interactive-body anim-slide-up">
          {/* Conversion Visual Rule */}
          <div className="conversion-rule-banner">
            <span className="rule-badge">💡 Conversion Rule</span>
            <span className="rule-formula">
              <strong>{setup.big} kg</strong> × 1,000 = <strong style={{ color: 'var(--gold)' }}>? g</strong>
            </span>
          </div>

          {/* Interactive Option Chips */}
          <div className="mission-options-grid">
            {options.map(opt => {
              let cls = 'mission-opt-btn';
              if (confirmed) {
                if (opt === setup.small) cls += ' correct';
                else if (opt === selected) cls += ' wrong';
                else cls += ' disabled';
              } else if (selected === opt) {
                cls += ' selected';
              }
              return (
                <button
                  key={opt}
                  className={cls}
                  onClick={() => !confirmed && setSelected(opt)}
                >
                  <span className="opt-val">{opt.toLocaleString()}</span>
                  <span className="opt-unit">{setup.unitSmall}</span>
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* Action Footer */}
      <div className="mission-actions-row">
        {weighed && !confirmed && (
          <button
            className="btn-primary"
            onClick={handleConfirm}
            disabled={!selected}
            style={{ width: '100%', minHeight: '48px', fontSize: '1.05rem' }}
          >
            Check Conversion Answer ✓
          </button>
        )}
        {confirmed && (
          <div style={{ width: '100%', display: 'flex', flexDirection: 'column', gap: '8px' }} className="anim-bounce-in">
            <div className={`mission-feedback-msg ${isCorrect ? 'correct' : 'wrong'}`}>
              {isCorrect
                ? `🎉 Perfect! ${setup.big} kg × 1,000 = ${setup.small.toLocaleString()} g!`
                : `❌ Correct Answer: ${setup.big} kg = ${setup.small.toLocaleString()} ${setup.unitSmall} (Multiply by 1,000)`}
            </div>
            <button className="btn-green" onClick={handleNext} style={{ width: '100%', minHeight: '48px' }}>
              {round + 1 >= ROUNDS ? 'Complete Mission 1 ⭐' : 'Next Market Item →'}
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
