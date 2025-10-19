import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { useGame } from '../../contexts/GameContext';
import Navbar from '../../components/Navbar';
import toast from 'react-hot-toast';
import Confetti from 'react-confetti';

const Level4 = () => {
  const navigate = useNavigate();
  const { completeLevel, isLevelUnlocked } = useGame();
  
  const [gameState, setGameState] = useState('ready');
  const [score, setScore] = useState(0);
  const [cards, setCards] = useState([]);
  const [flipped, setFlipped] = useState([]);
  const [matched, setMatched] = useState([]);
  const [timeLeft, setTimeLeft] = useState(60);
  const [showConfetti, setShowConfetti] = useState(false);

  const symbols = ['🪔', '💰', '🌺', '🕉️', '✨', '🙏', '🎆', '🪷'];

  useEffect(() => {
    if (!isLevelUnlocked(4)) {
      toast.error('Complete Level 3 first!');
      navigate('/dashboard');
    }
  }, [isLevelUnlocked, navigate]);

  const initializeCards = () => {
    const cardPairs = [...symbols, ...symbols];
    const shuffled = cardPairs
      .map((symbol, index) => ({ id: index, symbol, isFlipped: false, isMatched: false }))
      .sort(() => Math.random() - 0.5);
    setCards(shuffled);
    setFlipped([]);
    setMatched([]);
  };

  useEffect(() => {
    if (gameState === 'playing' && timeLeft > 0) {
      const timer = setTimeout(() => setTimeLeft(timeLeft - 1), 1000);
      return () => clearTimeout(timer);
    } else if (timeLeft === 0 && gameState === 'playing') {
      endGame(false);
    }
  }, [timeLeft, gameState]);

  useEffect(() => {
    if (matched.length === symbols.length * 2 && gameState === 'playing') {
      endGame(true);
    }
  }, [matched, gameState]);

  const startGame = () => {
    setGameState('playing');
    setScore(0);
    setTimeLeft(60);
    initializeCards();
  };

  const handleCardClick = (card) => {
    if (
      gameState !== 'playing' ||
      flipped.length >= 2 ||
      flipped.includes(card.id) ||
      matched.includes(card.id)
    ) {
      return;
    }

    const newFlipped = [...flipped, card.id];
    setFlipped(newFlipped);

    if (newFlipped.length === 2) {
      const [firstId, secondId] = newFlipped;
      const firstCard = cards.find((c) => c.id === firstId);
      const secondCard = cards.find((c) => c.id === secondId);

      if (firstCard.symbol === secondCard.symbol) {
        // Match found!
        setMatched([...matched, firstId, secondId]);
        setScore((prev) => prev + 15);
        toast.success('+15 points!', { icon: '✨', duration: 1000 });
        setFlipped([]);
      } else {
        // No match
        setScore((prev) => Math.max(0, prev - 5));
        toast.error('Not a match! -5', { icon: '❌', duration: 800 });
        setTimeout(() => setFlipped([]), 1000);
      }
    }
  };

  const endGame = async (won = false) => {
    setGameState('finished');

    if (won) {
      const timeBonus = timeLeft * 2;
      const finalScore = Math.min(score + timeBonus + 50, 150);
      setScore(finalScore);
      setShowConfetti(true);
      toast.success('Lakshmi\'s Blessings Received!', { icon: '💰', duration: 3000 });
      await completeLevel(4, finalScore);
      setTimeout(() => navigate('/dashboard'), 3000);
    } else {
      toast.error('Time\'s up! Try again!', { icon: '⏰' });
    }
  };

  return (
    <div className="min-h-screen bg-background">
      {showConfetti && <Confetti recycle={false} numberOfPieces={300} />}
      <Navbar showLeaderboard={false} />
      
      <div className="max-w-5xl mx-auto px-4 py-8">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-8"
        >
          <div className="text-6xl mb-4 animate-float">💰</div>
          <h1 className="text-4xl font-poppins font-bold gradient-text mb-2">
            Level 4: Lakshmi's Blessings
          </h1>
          <p className="text-gray-300 mb-6">
            Match the sacred symbols to receive prosperity!
          </p>

          <div className="flex justify-center gap-6 mb-6">
            <div className="card px-6 py-3">
              <p className="text-sm text-gray-400">Score</p>
              <p className="text-3xl font-bold text-primary">{score}</p>
            </div>
            <div className="card px-6 py-3">
              <p className="text-sm text-gray-400">Time Left</p>
              <p className="text-3xl font-bold text-secondary">{timeLeft}s</p>
            </div>
            <div className="card px-6 py-3">
              <p className="text-sm text-gray-400">Matched</p>
              <p className="text-3xl font-bold text-gold">{matched.length / 2}/8</p>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="card"
        >
          {gameState === 'ready' && (
            <div className="text-center py-20">
              <h2 className="text-2xl font-bold mb-4">How to Play</h2>
              <ul className="text-left max-w-md mx-auto space-y-2 mb-8 text-gray-300">
                <li>• Flip cards to reveal symbols</li>
                <li>• Match identical pairs to score</li>
                <li>• Each match gives +15 points</li>
                <li>• Wrong match costs -5 points</li>
                <li>• Match all 8 pairs within 60 seconds!</li>
                <li>• Time bonus at the end!</li>
              </ul>
              <button onClick={startGame} className="btn-primary">
                Start Matching 💫
              </button>
            </div>
          )}

          {gameState === 'playing' && (
            <div className="grid grid-cols-4 gap-3 sm:gap-4 p-4 max-w-2xl mx-auto">
              <AnimatePresence>
                {cards.map((card) => {
                  const isMatched = matched.includes(card.id);
                  const isFlipped = flipped.includes(card.id);
                  
                  return (
                    <motion.button
                      key={card.id}
                      className={`aspect-square rounded-xl cursor-pointer relative overflow-hidden ${
                        isMatched
                          ? 'bg-green-500/20 border-2 border-green-400'
                          : isFlipped
                          ? 'bg-gradient-to-br from-primary to-gold'
                          : 'bg-gradient-to-br from-deepPurple to-gray-800 border-2 border-primary/30'
                      }`}
                      onClick={() => handleCardClick(card)}
                      whileHover={!isMatched ? { scale: 1.05 } : {}}
                      whileTap={!isMatched ? { scale: 0.95 } : {}}
                      initial={{ opacity: 0, scale: 0.8 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.8 }}
                      transition={{ duration: 0.2 }}
                      disabled={isMatched}
                      aria-label={`Card ${card.id + 1}`}
                    >
                      <motion.div 
                        className="absolute inset-0 flex items-center justify-center"
                        animate={{ rotateY: isFlipped || isMatched ? 0 : 180 }}
                        transition={{ duration: 0.4 }}
                        style={{ backfaceVisibility: 'hidden' }}
                      >
                        {(isFlipped || isMatched) ? (
                          <span className="text-4xl sm:text-5xl">{card.symbol}</span>
                        ) : (
                          <span className="text-3xl sm:text-4xl">🎴</span>
                        )}
                      </motion.div>
                    </motion.button>
                  );
                })}
              </AnimatePresence>
            </div>
          )}

          {gameState === 'finished' && (
            <div className="text-center py-20">
              <div className="text-6xl mb-4">
                {matched.length === symbols.length * 2 ? '🎉' : '⏰'}
              </div>
              <h2 className="text-3xl font-bold gradient-text mb-4">
                {matched.length === symbols.length * 2 ? 'Blessed!' : 'Time Up!'}
              </h2>
              <p className="text-xl text-gray-300 mb-2">
                Final Score: <span className="text-primary font-bold">{score}</span>
              </p>
              <p className="text-gray-400 mb-8">
                Pairs Matched: {matched.length / 2}/8
              </p>
              
              <div className="flex gap-4 justify-center">
                <button onClick={startGame} className="btn-secondary">
                  Play Again
                </button>
                <button onClick={() => navigate('/dashboard')} className="btn-primary">
                  Back to Dashboard
                </button>
              </div>
            </div>
          )}
        </motion.div>

        {gameState === 'playing' && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="mt-6 text-center text-sm text-gray-400"
          >
            <p>💡 Focus and remember the positions!</p>
          </motion.div>
        )}
      </div>
    </div>
  );
};

export default Level4;
