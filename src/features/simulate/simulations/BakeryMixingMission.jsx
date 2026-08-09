// src/features/simulate/simulations/BakeryMixingMission.jsx
// 🧁 Bakery Mixing Mission — combine (or work out how much more is needed
// for) two ingredient masses using the number pad. A mixing bowl fills
// live as you type, giving instant visual feedback before you check your
// answer — more interactive than a plain number-pad question.
import React, { useState, useEffect } from 'react';
import Button from '../../../components/Button.jsx';
import NumberPad from '../../../components/NumberPad.jsx';
import { sounds } from '../../../utils/audio.js';

const ROUNDS = 3;
const INGREDIENTS = [
  { icon: '🌾', label: 'flour' },
  { icon: '🍬', label: 'sugar' },
  { icon: '🧈', label: 'butter' },
  { icon: '🥛', label: 'milk powder' },
  { icon: '🍫', label: 'cocoa' },
  { icon: '🥥', label: 'coconut' },
];

function randInt(min, max) { return Math.floor(Math.random() * (max - min + 1)) + min; }
function pickTwoDistinct(arr) {
  const i = randInt(0, arr.length - 1);
  let j = randInt(0, arr.length - 1);
  while (j === i) j = randInt(0, arr.length - 1);
  return [arr[i], arr[j]];
}

function genRound() {
  const [ing1, ing2] = pickTwoDistinct(INGREDIENTS);
  const amt1 = randInt(1, 7) * 50; // 50–350 g
  const amt2 = randInt(1, 7) * 50; // 50–350 g
  const isAdd = Math.random() > 0.5;
  const total = amt1 + amt2; // full recipe target, always ≤ 700 g
  const answer = isAdd ? total : amt2;
  return { ing1, ing2, amt1, amt2, isAdd, total, answer };
}

function MixingBowl({ pct }) {
  const clamped = Math.max(0, Math.min(100, pct));
  return (
    <div className="mixing-bowl">
      <div className="mixing-bowl-fill" style={{ height: `${clamped}%` }} />
      <div className="mixing-bowl-rim">🥣</div>
    </div>
  );
}

export default function BakeryMixingMission({ onComplete }) {
  const [round, setRound]         = useState(0);
  const [setup, setSetup]         = useState(null);
  const [value, setValue]         = useState('');
  const [confirmed, setConfirmed] = useState(false);
  const [score, setScore]         = useState(0);

  const newRound = () => { setSetup(genRound()); setValue(''); setConfirmed(false); };
  useEffect(() => { newRound(); }, []);
  if (!setup) return null;

  const isCorrect = Number(value) === setup.answer;
  const fillPct = setup.total > 0 ? (Number(value || 0) / setup.total) * 100 : 0;

  const handleSubmit = () => {
    if (!value || confirmed) return;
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
        {setup.isAdd
          ? `The recipe mixes ${setup.amt1} g of ${setup.ing1.label} ${setup.ing1.icon} with ${setup.amt2} g of ${setup.ing2.label} ${setup.ing2.icon}. What's the total mass in the bowl, in grams?`
          : `The recipe needs ${setup.total} g of ${setup.ing1.label} ${setup.ing1.icon} mixed with ${setup.ing2.label} ${setup.ing2.icon} in total. ${setup.amt1} g of ${setup.ing1.label} is already in the bowl. How many more grams are needed?`}
      </p>

      <div className="bakery-mission-row">
        <MixingBowl pct={fillPct} />

        <div className="number-sentence" style={{ flex: 1 }}>
          {setup.isAdd ? (
            <>
              <span className="ns-num">{setup.amt1}</span>
              <span className="ns-op">+</span>
              <span className="ns-num">{setup.amt2}</span>
              <span className="ns-op">g =</span>
              <span className="ns-blank">{value || '?'}</span>
              <span className="ns-op">g</span>
            </>
          ) : (
            <>
              <span className="ns-num">{setup.amt1}</span>
              <span className="ns-op">+</span>
              <span className="ns-blank">{value || '?'}</span>
              <span className="ns-op">g =</span>
              <span className="ns-num">{setup.total}</span>
              <span className="ns-op">g</span>
            </>
          )}
        </div>
      </div>

      {!confirmed && <NumberPad value={value} onChange={setValue} onSubmit={handleSubmit} />}

      <div style={{ marginTop: 'auto', paddingTop: 8, flexShrink: 0 }}>
        {!confirmed ? (
          <Button variant="primary" size="sm" onClick={handleSubmit} disabled={!value} style={{ width: '100%' }}>
            Check Answer ✓
          </Button>
        ) : (
          <>
            <div style={{
              padding: '8px 14px', borderRadius: 'var(--radius-md)', marginBottom: 8,
              background: isCorrect ? 'rgba(0,230,118,0.12)' : 'rgba(255,82,82,0.12)',
              border: `1px solid ${isCorrect ? 'rgba(0,230,118,0.4)' : 'rgba(255,82,82,0.4)'}`,
              fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: '0.88rem', textAlign: 'center',
            }}>
              {isCorrect ? '🎉 Correct! Perfect recipe mix!' : `❌ Answer: ${setup.answer} g`}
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
