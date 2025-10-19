import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { useGame } from '../../contexts/GameContext';
import Navbar from '../../components/Navbar';
import toast from 'react-hot-toast';
import Confetti from 'react-confetti';

// Level 3: Sweet Sort (constraints ordering)
const ALL_SWEETS = ['Laddu', 'Jalebi', 'Barfi', 'Gulab Jamun'];

const constraints = [
  (arr) => arr.indexOf('Laddu') < arr.indexOf('Jalebi'), // Laddu before Jalebi
  (arr) => Math.abs(arr.indexOf('Barfi') - arr.indexOf('Gulab Jamun')) !== 1, // Barfi not next to Gulab Jamun
  (arr) => arr[arr.length - 1] === 'Jalebi', // Jalebi last
];

function shuffle(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

const Level3 = () => {
  const navigate = useNavigate();
  const { completeLevel, isLevelUnlocked } = useGame();

  const [order, setOrder] = useState(shuffle(ALL_SWEETS));
  const [gameState, setGameState] = useState('ready'); // ready | playing | finished
  const [score, setScore] = useState(0);
  const [showConfetti, setShowConfetti] = useState(false);

  useEffect(() => {
    if (!isLevelUnlocked(3)) {
      toast.error('Complete Level 2 first!');
      navigate('/dashboard');
    }
  }, [isLevelUnlocked, navigate]);

  const startGame = () => {
    setOrder(shuffle(ALL_SWEETS));
    setScore(0);
    setGameState('playing');
  };

  const swap = (i, j) => {
    setOrder((prev) => {
      const next = [...prev];
      [next[i], next[j]] = [next[j], next[i]];
      return next;
    });
  };

  const checkConstraints = (arr) => constraints.every((fn) => fn(arr));

  useEffect(() => {
    if (gameState !== 'playing') return;
    if (checkConstraints(order)) {
      const finalScore = Math.min(10 * ALL_SWEETS.length + 50, 100); // +10 per correct placement +50 bonus
      finish(finalScore);
    }
  }, [order, gameState]);

  const finish = async (finalScore) => {
    setGameState('finished');
    setScore(finalScore);
    setShowConfetti(true);
    toast.success('Perfect order!');
    await completeLevel(3, finalScore);
  };

  return (
    <div className="min-h-screen bg-background">
      {showConfetti && <Confetti recycle={false} numberOfPieces={250} />}
      <Navbar showLeaderboard={false} />

      <div className="max-w-5xl mx-auto px-4 py-8">
        <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} className="text-center mb-8">
          <div className="text-6xl mb-4 animate-float">🍬</div>
          <h1 className="text-4xl font-poppins font-bold gradient-text mb-2">Level 3: Sweet Sort</h1>
          <p className="text-gray-300 mb-6">Arrange the sweets to satisfy all the hints.</p>
        </motion.div>

        <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="card">
          {gameState === 'ready' && (
            <div className="text-center py-16">
              <h2 className="text-2xl font-bold mb-4">Hints</h2>
              <ul className="text-left max-w-md mx-auto space-y-2 mb-8 text-gray-300">
                <li>• Laddu comes before Jalebi</li>
                <li>• Barfi is not next to Gulab Jamun</li>
                <li>• Jalebi comes last</li>
              </ul>
              <button onClick={startGame} className="btn-primary">Start Sorting 🍭</button>
            </div>
          )}

          {gameState === 'playing' && (
            <div className="py-10">
              <div className="max-w-md mx-auto grid grid-cols-1 gap-4">
                {order.map((item, i) => (
                  <motion.div
                    key={item}
                    layout
                    className="flex items-center gap-3 bg-gray-800 rounded-lg p-3"
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ type: 'spring', stiffness: 300, damping: 30 }}
                  >
                    <div className="text-3xl select-none" aria-hidden>🍥</div>
                    <div className="flex-1 font-semibold">{item}</div>
                    <div className="flex gap-2">
                      <motion.button
                        className="btn-secondary px-3 py-1"
                        disabled={i === 0}
                        onClick={() => swap(i, i - 1)}
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.9 }}
                      >
                        ↑
                      </motion.button>
                      <motion.button
                        className="btn-secondary px-3 py-1"
                        disabled={i === order.length - 1}
                        onClick={() => swap(i, i + 1)}
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.9 }}
                      >
                        ↓
                      </motion.button>
                    </div>
                  </motion.div>
                ))}
              </div>
              <div className="text-center text-sm text-gray-400 mt-6">Move items up/down to satisfy all hints.</div>
            </div>
          )}

          {gameState === 'finished' && (
            <div className="text-center py-16">
              <div className="text-6xl mb-4">🎉</div>
              <h2 className="text-3xl font-bold gradient-text mb-2">Sweet Success!</h2>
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

export default Level3;
