import { motion } from 'framer-motion';
import { useAuth } from '../contexts/AuthContext';
import { useGame } from '../contexts/GameContext';
import Navbar from '../components/Navbar';
import LevelCard from '../components/LevelCard';
import DiwaliParticles from '../components/DiwaliParticles';

const Dashboard = () => {
  const { userData } = useAuth();
  const { isLevelUnlocked, isLevelCompleted, getLevelScore, getProgressPercentage } = useGame();

  const levels = [
    {
      number: 1,
      title: 'Light the Diyas',
      description: 'Dispel darkness with the light of knowledge',
      icon: '🪔',
      maxScore: 100
    },
    {
      number: 2,
      title: 'Journey to Ayodhya',
      description: 'Navigate Rama\'s path home after 14 years',
      icon: '🏰',
      maxScore: 150
    },
    {
      number: 3,
      title: 'Battle of Narakasura',
      description: 'Defeat the demon with Krishna\'s power',
      icon: '⚔️',
      maxScore: 200
    },
    {
      number: 4,
      title: 'Lakshmi\'s Blessings',
      description: 'Match symbols to receive prosperity',
      icon: '💰',
      maxScore: 150
    },
    {
      number: 5,
      title: 'Festival of Lights',
      description: 'Celebrate the grand finale!',
      icon: '✨',
      maxScore: 250
    }
  ];

  const progressPercentage = getProgressPercentage();

  return (
    <div className="min-h-screen">
      <DiwaliParticles />
      <Navbar />
      
      <div className="content-wrapper max-w-7xl mx-auto px-4 py-8">
        {/* Welcome Section */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <h1 className="text-4xl md:text-5xl font-poppins font-bold gradient-text mb-4">
            Welcome, {userData?.name}!
          </h1>
          <p className="text-xl text-gray-300 mb-6">
            Choose your next challenge and light up the path to victory
          </p>

          {/* Progress Bar */}
          <div className="max-w-2xl mx-auto">
            <div className="flex justify-between items-center mb-2">
              <span className="text-sm text-gray-400">Quest Progress</span>
              <span className="text-sm font-bold text-primary">{progressPercentage.toFixed(0)}%</span>
            </div>
            <div className="w-full bg-gray-700 rounded-full h-4 overflow-hidden">
              <motion.div
                className="h-full bg-gradient-to-r from-primary to-gold"
                initial={{ width: 0 }}
                animate={{ width: `${progressPercentage}%` }}
                transition={{ duration: 1, ease: 'easeOut' }}
              />
            </div>
          </div>
        </motion.div>

        {/* Player Stats */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-12"
        >
          <div className="card text-center">
            <p className="text-gray-400 text-sm mb-1">Total Score</p>
            <p className="text-3xl font-bold text-primary">{userData?.score || 0}</p>
          </div>
          <div className="card text-center">
            <p className="text-gray-400 text-sm mb-1">Levels Completed</p>
            <p className="text-3xl font-bold text-gold">
              {userData ? Object.values(userData.levels).filter(Boolean).length : 0}/5
            </p>
          </div>
          <div className="card text-center">
            <p className="text-gray-400 text-sm mb-1">Department</p>
            <p className="text-2xl font-bold text-accent">{userData?.department}</p>
          </div>
          <div className="card text-center">
            <p className="text-gray-400 text-sm mb-1">Year</p>
            <p className="text-2xl font-bold text-secondary">{userData?.year}</p>
          </div>
        </motion.div>

        {/* Level Cards */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {levels.map((level, index) => (
            <motion.div
              key={level.number}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
            >
              <LevelCard
                levelNumber={level.number}
                title={level.title}
                description={level.description}
                icon={level.icon}
                isUnlocked={isLevelUnlocked(level.number)}
                isCompleted={isLevelCompleted(level.number)}
                score={getLevelScore(level.number)}
                maxScore={level.maxScore}
              />
            </motion.div>
          ))}
        </div>

        {/* Motivational Message */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8 }}
          className="card text-center max-w-2xl mx-auto"
        >
          <p className="text-lg font-inter text-gray-300 italic">
            "Just as a single lamp can dispel the darkness of a thousand years, 
            your knowledge can illuminate countless minds."
          </p>
          <p className="text-sm text-primary mt-2">— Ancient Wisdom</p>
        </motion.div>
      </div>
    </div>
  );
};

export default Dashboard;
