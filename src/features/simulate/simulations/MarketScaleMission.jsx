// src/features/simulate/simulations/MarketScaleMission.jsx
// 🧺 Market Scale Mission — place a grocery item on the digital market
// scale and watch its mass count up on the readout, then convert it.
// More game-like than a plain reveal-and-answer: the scale visibly
// "weighs" the item with an animated count-up display before the
// conversion question appears.
import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Button from '../../../components/Button.jsx';
import { sounds } from '../../../utils/audio.js';

const ROUNDS = 3;
const ITEMS = [
  { icon: '🍎', label: 'apples' },
  { icon: '🥔', label: 'potatoes' },
  { icon: '🧀', label: 'cheese' },
  { icon: '🍞', label: 'bread' },
  { icon: '🍬', label: 'candy' },
  { icon: '🐾', label: 'pet food' },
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

// Animated digital scale — item lands on the platform, readout counts up.
function DigitalScale({ item, big, unitBig, weighing, onWeighed }) {
  const [displayVal, setDisplayVal] = useState(0);
  const rafRef = useRef(null);

  useEffect(() => {
    if (!weighing) { setDisplayVal(0); return; }
    const start = performance.now();
    const duration = 650;
    const tick = (now) => {
      const t = Math.min(1, (now - start) / duration);
      setDisplayVal(Math.round(t * big * 10) / 10);
      if (t < 1) {
        rafRef.current = requestAnimationFrame(tick);
      } else {
        setDisplayVal(big);
        onWeighed?.();
      }
    };
    rafRef.current = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafRef.current);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [weighing, big]);

  return (
    <div className="market-scale">
      <div className="market-scale-platform">
        <AnimatePresence>
          {weighing && (
            <motion.span
              className="market-scale-item"
              initial={{ y: -60, opacity: 0, scale: 0.6 }}
              animate={{ y: 0, opacity: 1, scale: 1 }}
              transition={{ type: 'spring', stiffness: 260, damping: 16 }}
            >
              {item.icon}
            </motion.span>
          )}
        </AnimatePresence>
      </div>
      <div className="market-scale-readout">
        {weighing ? `${displayVal.toFixed(displayVal % 1 === 0 ? 0 : 1)}` : '— . —'}
        <span className="market-scale-unit">{unitBig}</span>
      </div>
      <div className="market-scale-base" />
    </div>
  );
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

  const newRound = () => {
    const s = genRound();
    setSetup(s); setWeighing(false); setWeighed(false); setSelected(null); setConfirmed(false);
    setOptions(genOptions(s.small, s.small * 2));
  };
  useEffect(() => { newRound(); }, []);
  if (!setup) return null;

  const isCorrect = selected === setup.small;

  const placeOnScale = () => { sounds.click(); setWeighing(true); };
  const handleConfirm = () => {
    if (!selected || confirmed) return;
    setConfirmed(true);
    isCorrect ? (sounds.correct(), setScore(s => s + 1)) : sounds.wrong();
  };
  const handleNext = () => {
    const next = round + 1;
    if (next >= ROUNDS) { onComplete?.(score); return; }
    setRound(next); newRound();
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', width: '100%', flex: 1, minHeight: 0 }}>

      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 6,
        fontSize: '0.78rem', color: 'var(--color-text-muted)', fontFamily: 'var(--font-display)', fontWeight: 700 }}>
        <span>Round {round + 1} / {ROUNDS}</span>
        <span>Score: {score}/{round}</span>
      </div>

      <p className="sim-instruction">
        {weighed
          ? `Convert ${setup.big} ${setup.unitBig} of ${setup.item.label} to ${setup.unitSmall}!`
          : weighing
            ? `Weighing the ${setup.item.label}…`
            : `Tap the scale to weigh today's ${setup.item.label}!`}
      </p>

      <div
        className={`market-scale-row${weighing ? ' active' : ''}`}
        onClick={!weighing ? placeOnScale : undefined}
        role="button"
        tabIndex={0}
      >
        <DigitalScale item={setup.item} big={setup.big} unitBig={setup.unitBig} weighing={weighing} onWeighed={() => setWeighed(true)} />
      </div>

      {weighed && (
        <>
          <div className="running-sentence">{setup.big} {setup.unitBig} = ? {setup.unitSmall}</div>
          <div className="options-grid">
            {options.map(opt => {
              let cls = 'option-btn';
              if (confirmed) {
                if (opt === setup.small) cls += ' correct';
                else if (opt === selected) cls += ' wrong';
                else cls += ' disabled';
              } else if (selected === opt) cls += ' selected';
              return (
                <button key={opt} className={cls} onClick={() => !confirmed && setSelected(opt)}>
                  {opt}
                </button>
              );
            })}
          </div>
        </>
      )}

      <div style={{ marginTop: 'auto', paddingTop: 8, flexShrink: 0 }}>
        {weighed && !confirmed && (
          <Button variant="primary" size="sm" onClick={handleConfirm} disabled={!selected} style={{ width: '100%' }}>
            Check Answer ✓
          </Button>
        )}
        {confirmed && (
          <>
            <div style={{
              padding: '8px 14px', borderRadius: 'var(--radius-md)', marginBottom: 8,
              background: isCorrect ? 'rgba(0,230,118,0.12)' : 'rgba(255,82,82,0.12)',
              border: `1px solid ${isCorrect ? 'rgba(0,230,118,0.4)' : 'rgba(255,82,82,0.4)'}`,
              fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: '0.88rem', textAlign: 'center',
            }}>
              {isCorrect ? '🎉 Correct! Same mass, different unit!' : `❌ Answer: ${setup.small} ${setup.unitSmall}`}
            </div>
            <Button variant="primary" size="sm" onClick={handleNext} style={{ width: '100%' }}>
              {round + 1 >= ROUNDS ? 'Finish ⭐' : 'Next Round →'}
            </Button>
          </>
        )}
      </div>
    </div>
  );
}
