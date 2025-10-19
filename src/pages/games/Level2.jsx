import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { useGame } from '../../contexts/GameContext';
import Navbar from '../../components/Navbar';
import toast from 'react-hot-toast';
import Confetti from 'react-confetti';

// Level 2: Lights Out (5x5 grid)
const SIZE = 5;
const PAR_MOVES = 12;

const Level2 = () => {
  const navigate = useNavigate();
  const { completeLevel, isLevelUnlocked } = useGame();

  const [grid, setGrid] = useState(Array.from({ length: SIZE }, () => Array(SIZE).fill(false)));
  const [gameState, setGameState] = useState('ready'); // ready | playing | finished
  const [moves, setMoves] = useState(0);
  const [score, setScore] = useState(0);
  const [showConfetti, setShowConfetti] = useState(false);

  useEffect(() => {
    if (!isLevelUnlocked(2)) {
      toast.error('Complete Level 1 first!');
      navigate('/dashboard');
    }
  }, [isLevelUnlocked, navigate]);

  const randomizePuzzle = () => {
    // Start from solved (all ON) and apply random toggles to make a solvable puzzle
    let g = Array.from({ length: SIZE }, () => Array(SIZE).fill(true));
    for (let i = 0; i < SIZE * SIZE; i++) {
      if (Math.random() < 0.5) continue;
      const r = Math.floor(Math.random() * SIZE);
      const c = Math.floor(Math.random() * SIZE);
      g = toggle(g, r, c);
    }
    setGrid(g);
  };

  const startGame = () => {
    setMoves(0);
    setScore(0);
    randomizePuzzle();
    setGameState('playing');
  };

  function toggle(g, r, c) {
    const next = g.map((row) => row.slice());
    const dirs = [[0,0],[1,0],[-1,0],[0,1],[0,-1]];
    for (const [dr, dc] of dirs) {
      const nr = r + dr, nc = c + dc;
      if (nr >= 0 && nr < SIZE && nc >= 0 && nc < SIZE) {
        next[nr][nc] = !next[nr][nc];
      }
    }
    return next;
  }

  const handleCell = (r, c) => {
    if (gameState !== 'playing') return;
    setGrid((g) => {
      const ng = toggle(g, r, c);
      return ng;
    });
    setMoves((m) => m + 1);
  };

  useEffect(() => {
    if (gameState !== 'playing') return;
    const allOn = grid.every((row) => row.every((v) => v));
    if (allOn) {
      // Scoring: +10 base, -2 per extra move over PAR, +20 bonus if moves <= PAR
      const penalty = Math.max(0, moves - PAR_MOVES) * 2;
      const base = 10;
      const bonus = moves <= PAR_MOVES ? 20 : 0;
      const finalScore = Math.max(0, base + bonus - penalty);
      finish(finalScore);
    }
  }, [grid, moves, gameState]);

  const finish = async (finalScore) => {
    setGameState('finished');
    setScore(finalScore);
    setShowConfetti(true);
    await completeLevel(2, Math.min(finalScore, 100));
    toast.success('All lights ON!');
  };

  return (
    <div className="min-h-screen bg-background">
      {showConfetti && <Confetti recycle={false} numberOfPieces={250} />}
      <Navbar showLeaderboard={false} />

      <div className="max-w-5xl mx-auto px-4 py-8">
        <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} className="text-center mb-8">
          <div className="text-6xl mb-4 animate-float">⚖️</div>
          <h1 className="text-4xl font-poppins font-bold gradient-text mb-2">Level 2: Defeat the Darkness</h1>
          <p className="text-gray-300 mb-6">Tap a light to toggle it and its neighbors. Turn ALL lights ON to win!</p>
          <div className="flex justify-center gap-6 mb-6">
            <div className="card px-6 py-3">
              <p className="text-sm text-gray-400">Moves</p>
              <p className="text-3xl font-bold text-primary">{moves}</p>
            </div>
            <div className="card px-6 py-3">
              <p className="text-sm text-gray-400">Par</p>
              <p className="text-3xl font-bold text-secondary">{PAR_MOVES}</p>
            </div>
          </div>
        </motion.div>

        <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="card">
          {gameState === 'ready' && (
            <div className="text-center py-16">
              <h2 className="text-2xl font-bold mb-4">How to Play</h2>
              <ul className="text-left max-w-md mx-auto space-y-2 mb-8 text-gray-300">
                <li>• Tap a tile to toggle it and adjacent tiles</li>
                <li>• Goal: all tiles bright (ON)</li>
                <li>• Score: +10 for success, -2 per extra move over par</li>
                <li>• Bonus: +20 if solved in ≤ {PAR_MOVES} moves</li>
              </ul>
              <button onClick={startGame} className="btn-primary">Start Puzzle 🧩</button>
            </div>
          )}

          {gameState === 'playing' && (
            <div className="py-10">
              <div className="mx-auto" style={{ maxWidth: 520 }}>
                <div className="grid gap-2 sm:gap-3" style={{ gridTemplateColumns: `repeat(${SIZE}, minmax(0, 1fr))` }}>
                  {grid.map((row, r) => row.map((on, c) => (
                    <motion.button
                      key={`${r}-${c}`}
                      onClick={() => handleCell(r, c)}
                      className={`aspect-square rounded-lg transition ${on ? 'bg-yellow-400 ring-4 ring-gold' : 'bg-gray-800 hover:bg-gray-700'}`}
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.9 }}
                      animate={on ? { boxShadow: ['0 0 0px rgba(250, 204, 21, 0)', '0 0 20px rgba(250, 204, 21, 0.6)', '0 0 0px rgba(250, 204, 21, 0)'] } : {}}
                      transition={{ duration: 1.5, repeat: on ? Infinity : 0 }}
                      aria-label={`Cell ${r+1},${c+1} ${on ? 'on' : 'off'}`}
                    />
                  )))}
                </div>
              </div>
              <div className="text-center mt-6">
                <button onClick={startGame} className="btn-secondary">Shuffle</button>
              </div>
            </div>
          )}

          {gameState === 'finished' && (
            <div className="text-center py-16">
              <div className="text-6xl mb-4">🎉</div>
              <h2 className="text-3xl font-bold gradient-text mb-2">All Bright!</h2>
              <p className="text-xl text-gray-300 mb-6">Final Score: <span className="text-primary font-bold">{score}</span></p>
              <div className="flex gap-4 justify-center">
                <button onClick={startGame} className="btn-secondary">Play Again</button>
                <button onClick={() => navigate('/dashboard')} className="btn-primary">Back to Dashboard</button>
              </div>
            </div>
          )}
        </motion.div>
      </div>
    </div>
  );
};

export default Level2;
