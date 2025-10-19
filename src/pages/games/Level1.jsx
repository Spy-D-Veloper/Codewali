import { useState, useEffect, useMemo } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { useGame } from '../../contexts/GameContext';
import Navbar from '../../components/Navbar';
import toast from 'react-hot-toast';
import Confetti from 'react-confetti';

// Level 1: Pattern Memory / Timing Game
const rounds = [
  { size: 3, patternLen: 3 },
  { size: 3, patternLen: 4 },
  { size: 4, patternLen: 5 },
];

const Level1 = () => {
  const navigate = useNavigate();
  const { completeLevel, isLevelUnlocked } = useGame();

  const [state, setState] = useState('ready'); // ready | reveal | input | finished
  const [roundIndex, setRoundIndex] = useState(0);
  const [pattern, setPattern] = useState(new Set());
  const [selected, setSelected] = useState(new Set());
  const [score, setScore] = useState(0);
  const [showConfetti, setShowConfetti] = useState(false);

  useEffect(() => {
    if (!isLevelUnlocked(1)) {
      toast.error('Complete previous levels first!');
      navigate('/dashboard');
    }
  }, [isLevelUnlocked, navigate]);

  const gridCells = useMemo(() => {
    const size = rounds[roundIndex]?.size || 3;
    return Array.from({ length: size * size }, (_, i) => i);
  }, [roundIndex]);

  const startRound = () => {
    const { size, patternLen } = rounds[roundIndex];
    const total = size * size;
    const picks = new Set();
    while (picks.size < patternLen) {
      picks.add(Math.floor(Math.random() * total));
    }
    setPattern(picks);
    setSelected(new Set());
    setState('reveal');
    // Reveal for 2 seconds
    setTimeout(() => setState('input'), 2000);
  };

  const startGame = () => {
    setScore(0);
    setRoundIndex(0);
    setShowConfetti(false);
    setState('reveal');
    setTimeout(() => startRound(), 0);
  };

  const handleCellClick = (idx) => {
    if (state !== 'input') return;
    if (selected.has(idx)) return; // ignore duplicates

    if (pattern.has(idx)) {
      const next = new Set(selected);
      next.add(idx);
      setSelected(next);
      if (next.size === pattern.size) {
        // Completed this round
        setScore((s) => s + 10);
        toast.success('Pattern matched! +10', { duration: 1200 });
        const nextRound = roundIndex + 1;
        if (nextRound < rounds.length) {
          setRoundIndex(nextRound);
          // slight pause then start next
          setTimeout(() => startRound(), 600);
        } else {
          // Completed all rounds
          const final = Math.min(score + 10 + 50, 100); // +10 for last round, +50 bonus
          finish(final);
        }
      }
    } else {
      // Wrong tap
      setScore((s) => Math.max(0, s - 5));
      toast.error('Wrong diya! -5');
    }
  };

  const finish = async (finalScore) => {
    setState('finished');
    setShowConfetti(true);
    await completeLevel(1, finalScore);
    setTimeout(() => navigate('/dashboard'), 2500);
  };

  const size = rounds[roundIndex]?.size || 3;
  const isRevealed = state === 'reveal';
  const isInput = state === 'input';

  return (
    <div className="min-h-screen bg-background">
      {showConfetti && <Confetti recycle={false} numberOfPieces={250} />}
      <Navbar showLeaderboard={false} />

      <div className="max-w-5xl mx-auto px-4 py-8">
        <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} className="text-center mb-8">
          <div className="text-6xl mb-4 animate-float">🪔</div>
          <h1 className="text-4xl font-poppins font-bold gradient-text mb-2">Level 1: Light the Diyas</h1>
          <p className="text-gray-300 mb-6">Memorize the glowing diyas, then tap the same ones. Rounds get harder!</p>
          <div className="flex justify-center gap-6 mb-6">
            <div className="card px-6 py-3">
              <p className="text-sm text-gray-400">Score</p>
              <p className="text-3xl font-bold text-primary">{score}</p>
            </div>
            <div className="card px-6 py-3">
              <p className="text-sm text-gray-400">Round</p>
              <p className="text-3xl font-bold text-secondary">{roundIndex + 1}/{rounds.length}</p>
            </div>
          </div>
        </motion.div>

        <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="card">
          {state === 'ready' && (
            <div className="text-center py-16">
              <h2 className="text-2xl font-bold mb-4">How to Play</h2>
              <ul className="text-left max-w-md mx-auto space-y-2 mb-8 text-gray-300">
                <li>• Watch the diyas that glow for 2 seconds</li>
                <li>• Tap the same diyas to match the pattern</li>
                <li>• +10 for each round, -5 for a wrong tap</li>
                <li>• Complete all rounds for a +50 bonus</li>
              </ul>
              <button onClick={startGame} className="btn-primary">Start Memory Challenge ✨</button>
            </div>
          )}

          {(state === 'reveal' || state === 'input') && (
            <div className="py-8">
              <div className="mx-auto" style={{ maxWidth: 480 }}>
                <div
                  className="grid gap-3 sm:gap-4"
                  style={{ gridTemplateColumns: `repeat(${size}, minmax(0, 1fr))` }}
                >
                  {gridCells.map((idx) => {
                    const lit = isRevealed ? pattern.has(idx) : isInput && selected.has(idx);
                    return (
                      <motion.button
                        key={idx}
                        onClick={() => handleCellClick(idx)}
                        className={`aspect-square rounded-xl transition relative ${
                          lit ? 'ring-4 ring-gold bg-yellow-500/30' : 'bg-gray-800 hover:bg-gray-700'
                        }`}
                        disabled={!isInput}
                        initial={{ scale: 0.8, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        transition={{ delay: idx * 0.05, duration: 0.2 }}
                        whileHover={isInput ? { scale: 1.1 } : {}}
                        whileTap={isInput ? { scale: 0.95 } : {}}
                        aria-label={`Diya cell ${idx + 1}`}
                      >
                        <motion.span
                          className="absolute inset-0 flex items-center justify-center text-2xl"
                          animate={lit ? { scale: [1, 1.2, 1] } : {}}
                          transition={{ duration: 0.3 }}
                        >
                          {lit ? '🪔' : '•'}
                        </motion.span>
                      </motion.button>
                    );
                  })}
                </div>
              </div>
              <div className="text-center text-sm text-gray-400 mt-6">
                {isRevealed ? 'Memorize the glowing diyas…' : 'Tap the diyas you remember!'}
              </div>
            </div>
          )}

          {state === 'finished' && (
            <div className="text-center py-16">
              <div className="text-6xl mb-4">🎉</div>
              <h2 className="text-3xl font-bold gradient-text mb-2">Brilliant Memory!</h2>
              <p className="text-xl text-gray-300 mb-6">Final Score: <span className="text-primary font-bold">{score}</span></p>
              <div className="flex gap-4 justify-center">
                <button onClick={() => setState('ready')} className="btn-secondary">Play Again</button>
                <button onClick={() => navigate('/dashboard')} className="btn-primary">Back to Dashboard</button>
              </div>
            </div>
          )}
        </motion.div>
      </div>
    </div>
  );
};

export default Level1;
