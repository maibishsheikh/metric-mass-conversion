// src/features/simulate/simulations/PackParcelMission.jsx
// 📦 Pack the Parcel Mission — a genuine packing puzzle, not a plain
// question-and-answer: tap grocery items on and off the shelf so the
// parcel's running total matches the target mass exactly, watching the
// live total (in grams AND its kg equivalent) and the parcel fill bar
// update as you go.
import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import Button from '../../../components/Button.jsx';
import { sounds } from '../../../utils/audio.js';

const ROUNDS = 3;
const TARGET_OPTIONS = [1, 1.5, 2, 2.5, 3];
const ITEM_TEMPLATES = [
  { icon: '🍚', label: 'Rice bag' },
  { icon: '🌾', label: 'Flour bag' },
  { icon: '🍬', label: 'Candy bag' },
  { icon: '🧈', label: 'Butter block' },
  { icon: '🧀', label: 'Cheese block' },
  { icon: '🍫', label: 'Choco bar' },
  { icon: '🥛', label: 'Milk carton' },
  { icon: '🧴', label: 'Soap bar' },
  { icon: '🍯', label: 'Honey jar' },
];

function randInt(min, max) { return Math.floor(Math.random() * (max - min + 1)) + min; }
function randMult50(min, max) { const steps = Math.floor((max - min) / 50); return min + randInt(0, Math.max(0, steps)) * 50; }
function shuffle(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
  return a;
}
function pick(arr) { return arr[Math.floor(Math.random() * arr.length)]; }

function genRound() {
  const targetKg = pick(TARGET_OPTIONS);
  const targetG = Math.round(targetKg * 1000);
  const item1G = randMult50(100, targetG - 150);
  const item2G = targetG - item1G;
  const pool = shuffle(ITEM_TEMPLATES).slice(0, 4);
  const distAG = randMult50(100, 900);
  let distBG = randMult50(100, 900);
  if (distAG + item1G === targetG || distAG + item2G === targetG) distBG = randMult50(100, 900);
  const items = shuffle([
    { ...pool[0], mass: item1G, id: 'a', correct: true },
    { ...pool[1], mass: item2G, id: 'b', correct: true },
    { ...pool[2], mass: distAG, id: 'c', correct: false },
    { ...pool[3], mass: distBG, id: 'd', correct: false },
  ]);
  return { targetKg, targetG, items };
}

export default function PackParcelMission({ onComplete }) {
  const [round, setRound]         = useState(0);
  const [setup, setSetup]         = useState(null);
  const [chosen, setChosen]       = useState(new Set());
  const [sealed, setSealed]       = useState(false);
  const [score, setScore]         = useState(0);

  const newRound = () => {
    setSetup(genRound()); setChosen(new Set()); setSealed(false);
  };
  useEffect(() => { newRound(); }, []);
  if (!setup) return null;

  const totalG = setup.items.filter(it => chosen.has(it.id)).reduce((sum, it) => sum + it.mass, 0);
  const totalKg = Math.round((totalG / 1000) * 100) / 100;
  const isCorrect = totalG === setup.targetG;
  const fillPct = Math.min(100, (totalG / setup.targetG) * 100);

  const toggleItem = (id) => {
    if (sealed) return;
    sounds.click();
    setChosen(prev => {
      const next = new Set(prev);
      next.has(id) ? next.delete(id) : next.add(id);
      return next;
    });
  };

  const handleSeal = () => {
    if (sealed || chosen.size === 0) return;
    setSealed(true);
    isCorrect ? (sounds.correct(), setScore(s => s + 1)) : sounds.wrong();
  };

  const handleNext = () => {
    const next = round + 1;
    if (next >= ROUNDS) { onComplete?.(score); return; }
    setRound(next); newRound();
  };

  const solutionItems = setup.items.filter(it => it.correct);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', width: '100%', flex: 1, minHeight: 0 }}>

      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 6,
        fontSize: '0.78rem', color: 'var(--color-text-muted)', fontFamily: 'var(--font-display)', fontWeight: 700 }}>
        <span>Round {round + 1} / {ROUNDS}</span>
        <span>Score: {score}/{round}</span>
      </div>

      <p className="sim-instruction">
        🎯 Pack a parcel for exactly <strong>{setup.targetKg} kg</strong> — tap items on and off the shelf!
      </p>

      <div className="parcel-shelf">
        {setup.items.map(it => {
          const isChosen = chosen.has(it.id);
          let cls = 'parcel-item';
          if (isChosen) cls += ' chosen';
          if (sealed) {
            if (it.correct) cls += ' reveal-correct';
            else if (isChosen) cls += ' reveal-wrong';
          }
          return (
            <motion.div
              key={it.id}
              className={cls}
              onClick={() => toggleItem(it.id)}
              whileTap={{ scale: sealed ? 1 : 0.94 }}
              role="button"
              tabIndex={0}
            >
              <span className="parcel-item-icon">{it.icon}</span>
              <span className="parcel-item-label">{it.label}</span>
              <span className="parcel-item-mass">{it.mass} g</span>
            </motion.div>
          );
        })}
      </div>

      <div className="parcel-box">
        <div className="parcel-box-header">
          📦 Parcel total: <strong>{totalG} g</strong>&nbsp;=&nbsp;<strong>{totalKg} kg</strong>
        </div>
        <div className="parcel-fill-track">
          <motion.div
            className={`parcel-fill-bar${sealed ? (isCorrect ? ' correct' : ' wrong') : ''}`}
            animate={{ width: `${fillPct}%` }}
            transition={{ type: 'spring', stiffness: 200, damping: 22 }}
          />
        </div>
      </div>

      <div style={{ marginTop: 'auto', paddingTop: 8, flexShrink: 0 }}>
        {!sealed && (
          <Button variant="primary" size="sm" onClick={handleSeal} disabled={chosen.size === 0} style={{ width: '100%' }}>
            Seal the Parcel 📦✓
          </Button>
        )}
        {sealed && (
          <>
            <div style={{
              padding: '8px 14px', borderRadius: 'var(--radius-md)', marginBottom: 8,
              background: isCorrect ? 'rgba(0,230,118,0.12)' : 'rgba(255,82,82,0.12)',
              border: `1px solid ${isCorrect ? 'rgba(0,230,118,0.4)' : 'rgba(255,82,82,0.4)'}`,
              fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: '0.85rem', textAlign: 'center',
            }}>
              {isCorrect
                ? '🎉 Perfect fit! Exactly on target!'
                : `❌ Needed: ${solutionItems.map(it => `${it.label} (${it.mass} g)`).join(' + ')} = ${setup.targetG} g`}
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
