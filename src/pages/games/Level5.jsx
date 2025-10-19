import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { useGame } from '../../contexts/GameContext';
import Navbar from '../../components/Navbar';
import toast from 'react-hot-toast';
import Confetti from 'react-confetti';

const Level5 = () => {
  const navigate = useNavigate();
  const { completeLevel, isLevelUnlocked } = useGame();
  
  const [gameState, setGameState] = useState('ready'); // ready, quiz, firecracker, finished
  const [score, setScore] = useState(0);
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [quizScore, setQuizScore] = useState(0);
  const [crackerScore, setCrackerScore] = useState(0);
  const [crackers, setCrackers] = useState([]);
  const [timeLeft, setTimeLeft] = useState(20);
  const [showConfetti, setShowConfetti] = useState(false);

  const quizQuestions = [
    {
      question: 'Why do we celebrate Diwali?',
      options: [
        'Return of Lord Rama to Ayodhya',
        'Birthday of Krishna',
        'New Year celebration',
        'Harvest festival'
      ],
      correct: 0
    },
    {
      question: 'What does "Diwali" mean?',
      options: [
        'Festival of Colors',
        'Row of Lights',
        'Victory Day',
        'Dance Festival'
      ],
      correct: 1
    },
    {
      question: 'Which demon did Krishna defeat on Diwali?',
      options: [
        'Ravana',
        'Mahishasura',
        'Narakasura',
        'Hiranyakashipu'
      ],
      correct: 2
    },
    {
      question: 'Which goddess is worshipped on Diwali?',
      options: [
        'Saraswati',
        'Lakshmi',
        'Durga',
        'Parvati'
      ],
      correct: 1
    },
    {
      question: 'What symbolizes the triumph of light over darkness?',
      options: [
        'Knowledge over ignorance',
        'Good over evil',
        'Both A and B',
        'None'
      ],
      correct: 2
    }
  ];

  useEffect(() => {
    if (!isLevelUnlocked(5)) {
      toast.error('Complete Level 4 first!');
      navigate('/dashboard');
    }
  }, [isLevelUnlocked, navigate]);

  // Firecracker game timer
  useEffect(() => {
    if (gameState === 'firecracker' && timeLeft > 0) {
      const timer = setTimeout(() => setTimeLeft(timeLeft - 1), 1000);
      return () => clearTimeout(timer);
    } else if (timeLeft === 0 && gameState === 'firecracker') {
      finishGame();
    }
  }, [timeLeft, gameState]);

  // Generate crackers
  useEffect(() => {
    if (gameState === 'firecracker') {
      const interval = setInterval(() => {
        if (crackers.length < 8) {
          setCrackers((prev) => [
            ...prev,
            {
              id: Date.now(),
              x: Math.random() * 90,
              y: Math.random() * 90,
              emoji: ['🎆', '🎇', '✨', '🎉'][Math.floor(Math.random() * 4)]
            }
          ]);
        }
      }, 1500);

      return () => clearInterval(interval);
    }
  }, [gameState, crackers.length]);

  const startQuiz = () => {
    setGameState('quiz');
    setCurrentQuestion(0);
    setQuizScore(0);
    setScore(0);
  };

  const handleQuizAnswer = (selectedIndex) => {
    const isCorrect = selectedIndex === quizQuestions[currentQuestion].correct;
    
    if (isCorrect) {
      const points = 20;
      setQuizScore((prev) => prev + points);
      setScore((prev) => prev + points);
      toast.success('Correct! +20 points', { icon: '✅', duration: 1500 });
    } else {
      toast.error('Wrong answer!', { icon: '❌', duration: 1500 });
    }

    setTimeout(() => {
      if (currentQuestion + 1 < quizQuestions.length) {
        setCurrentQuestion(currentQuestion + 1);
      } else {
        startFirecrackerGame();
      }
    }, 1000);
  };

  const startFirecrackerGame = () => {
    setGameState('firecracker');
    setCrackers([]);
    setTimeLeft(20);
    setCrackerScore(0);
    toast.success('Quiz Complete! Now burst crackers safely!', { icon: '🎆', duration: 2000 });
  };

  const burstCracker = (crackerId) => {
    setCrackers((prev) => prev.filter((c) => c.id !== crackerId));
    const points = 10;
    setCrackerScore((prev) => prev + points);
    setScore((prev) => prev + points);
    toast.success('+10!', { icon: '💥', duration: 500 });
  };

  const finishGame = async () => {
    setGameState('finished');
    const completionBonus = 100;
    const finalScore = Math.min(score + completionBonus, 250);
    setScore(finalScore);
    setShowConfetti(true);
    
    toast.success('🎉 CODEWALI QUEST COMPLETED! 🎉', { 
      icon: '🏆', 
      duration: 5000 
    });
    
    await completeLevel(5, finalScore);
    
    setTimeout(() => {
      navigate('/leaderboard');
    }, 4000);
  };

  return (
    <div className="min-h-screen bg-background">
      {showConfetti && <Confetti recycle={true} numberOfPieces={500} />}
      <Navbar showLeaderboard={false} />
      
      <div className="max-w-5xl mx-auto px-4 py-8">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-8"
        >
          <div className="text-6xl mb-4 animate-bounce">✨</div>
          <h1 className="text-4xl font-poppins font-bold gradient-text mb-2">
            Level 5: Festival of Lights
          </h1>
          <p className="text-gray-300 mb-6">
            The Grand Finale! Quiz your knowledge and celebrate!
          </p>

          <div className="flex justify-center gap-4 mb-6">
            <div className="card px-6 py-3">
              <p className="text-sm text-gray-400">Total Score</p>
              <p className="text-3xl font-bold text-primary">{score}</p>
            </div>
            {gameState === 'quiz' && (
              <div className="card px-6 py-3">
                <p className="text-sm text-gray-400">Question</p>
                <p className="text-3xl font-bold text-gold">{currentQuestion + 1}/5</p>
              </div>
            )}
            {gameState === 'firecracker' && (
              <div className="card px-6 py-3">
                <p className="text-sm text-gray-400">Time Left</p>
                <p className="text-3xl font-bold text-secondary">{timeLeft}s</p>
              </div>
            )}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="card"
        >
          {/* Ready State */}
          {gameState === 'ready' && (
            <div className="text-center py-20">
              <h2 className="text-2xl font-bold mb-4">The Final Challenge!</h2>
              <ul className="text-left max-w-md mx-auto space-y-2 mb-8 text-gray-300">
                <li>• <strong>Stage 1:</strong> Answer 5 Diwali quiz questions (+20 each)</li>
                <li>• <strong>Stage 2:</strong> Burst crackers safely (+10 each)</li>
                <li>• Complete both stages for massive bonus!</li>
                <li>• This is the ultimate test of knowledge and skill!</li>
              </ul>
              <button onClick={startQuiz} className="btn-primary text-xl">
                Begin Final Challenge 🏆
              </button>
            </div>
          )}

          {/* Quiz State */}
          {gameState === 'quiz' && (
            <div className="py-8 sm:py-12 px-4 sm:px-6">
              <div className="max-w-2xl mx-auto">
                <h2 className="text-xl sm:text-2xl font-bold mb-4 sm:mb-6 text-center">
                  {quizQuestions[currentQuestion].question}
                </h2>
                
                <div className="grid gap-3 sm:gap-4">
                  {quizQuestions[currentQuestion].options.map((option, index) => (
                    <motion.button
                      key={index}
                      onClick={() => handleQuizAnswer(index)}
                      className="w-full p-3 sm:p-4 text-left rounded-xl bg-gradient-to-r from-deepPurple to-gray-800 border-2 border-primary/30 hover:border-primary hover:scale-105 transition-all text-sm sm:text-base"
                      whileHover={{ x: 10 }}
                      whileTap={{ scale: 0.98 }}
                      aria-label={`Answer ${String.fromCharCode(65 + index)}: ${option}`}
                    >
                      <span className="font-semibold text-primary mr-2 sm:mr-3">
                        {String.fromCharCode(65 + index)}.
                      </span>
                      {option}
                    </motion.button>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* Firecracker Game State */}
          {gameState === 'firecracker' && (
            <div className="relative bg-gradient-to-b from-deepPurple via-black to-deepPurple rounded-xl overflow-hidden" style={{ minHeight: '400px', height: '60vh', maxHeight: '600px' }}>
              <div className="absolute top-4 left-1/2 transform -translate-x-1/2 text-xl sm:text-2xl font-bold gradient-text z-10">
                Burst the Crackers!
              </div>

              {crackers.map((cracker) => (
                <motion.button
                  key={cracker.id}
                  className="absolute cursor-pointer text-5xl sm:text-6xl hover:scale-125 active:scale-90 transition-transform"
                  style={{ left: `${cracker.x}%`, top: `${cracker.y}%` }}
                  onClick={() => burstCracker(cracker.id)}
                  initial={{ scale: 0, rotate: 0 }}
                  animate={{ scale: 1, rotate: 360 }}
                  exit={{ scale: 0, opacity: 0 }}
                  whileHover={{ scale: 1.3 }}
                  whileTap={{ scale: 0.9 }}
                  transition={{ duration: 0.3 }}
                  aria-label={`Burst cracker ${cracker.emoji}`}
                >
                  {cracker.emoji}
                </motion.button>
              ))}

              <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 text-center z-10">
                <p className="text-base sm:text-lg text-gray-300">
                  Crackers Burst: <span className="text-gold font-bold">{crackerScore / 10}</span>
                </p>
              </div>
            </div>
          )}

          {/* Finished State */}
          {gameState === 'finished' && (
            <div className="text-center py-20">
              <div className="text-8xl mb-6 animate-bounce">🏆</div>
              <h2 className="text-4xl font-bold gradient-text mb-6">
                🎉 QUEST COMPLETED! 🎉
              </h2>
              <p className="text-2xl text-gray-300 mb-4">
                Congratulations, Champion!
              </p>
              <p className="text-xl text-gray-300 mb-2">
                Final Score: <span className="text-gold font-bold text-3xl">{score}</span>
              </p>
              
              <div className="grid grid-cols-3 gap-4 max-w-2xl mx-auto my-8">
                <div className="card">
                  <p className="text-sm text-gray-400">Quiz</p>
                  <p className="text-2xl font-bold text-primary">{quizScore}</p>
                </div>
                <div className="card">
                  <p className="text-sm text-gray-400">Crackers</p>
                  <p className="text-2xl font-bold text-secondary">{crackerScore}</p>
                </div>
                <div className="card">
                  <p className="text-sm text-gray-400">Bonus</p>
                  <p className="text-2xl font-bold text-gold">+100</p>
                </div>
              </div>

              <p className="text-lg text-gray-300 mb-8 italic max-w-2xl mx-auto">
                "You have spread the light of knowledge and celebrated the spirit of Diwali! 
                May your path always be illuminated with wisdom."
              </p>
              
              <div className="flex gap-4 justify-center">
                <button onClick={() => navigate('/leaderboard')} className="btn-primary text-xl">
                  View Leaderboard 🏆
                </button>
                <button onClick={() => navigate('/dashboard')} className="btn-secondary">
                  Dashboard
                </button>
              </div>
            </div>
          )}
        </motion.div>
      </div>
    </div>
  );
};

export default Level5;
