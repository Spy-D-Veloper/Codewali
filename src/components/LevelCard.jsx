import { motion } from 'framer-motion';
import { Lock, CheckCircle, Play } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const LevelCard = ({ 
  levelNumber, 
  title, 
  description, 
  icon, 
  isUnlocked, 
  isCompleted,
  score,
  maxScore 
}) => {
  const navigate = useNavigate();

  const handleClick = () => {
    if (isUnlocked) {
      navigate(`/level/${levelNumber}`);
    }
  };

  return (
    <motion.div
      className={`relative ${isUnlocked ? 'card level-card-glow cursor-pointer' : 'card-locked'}`}
      onClick={handleClick}
      whileHover={isUnlocked ? { scale: 1.05, y: -5 } : {}}
      whileTap={isUnlocked ? { scale: 0.98 } : {}}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
    >
      {/* Level Number Badge */}
      <div className="absolute -top-4 -left-4 w-12 h-12 bg-gradient-to-br from-primary to-secondary rounded-full flex items-center justify-center text-2xl font-bold shadow-lg">
        {levelNumber}
      </div>

      {/* Completion Badge */}
      {isCompleted && (
        <div className="absolute -top-3 -right-3">
          <CheckCircle className="text-green-400 animate-pulse" size={32} />
        </div>
      )}

      {/* Lock Icon */}
      {!isUnlocked && (
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 z-10">
          <Lock className="text-gray-400" size={48} />
        </div>
      )}

      <div className={`${!isUnlocked && 'blur-sm'}`}>
        {/* Icon */}
        <div className="text-6xl mb-4 text-center animate-float">
          {icon}
        </div>

        {/* Title */}
        <h3 className="text-xl font-poppins font-bold text-center mb-2 gradient-text">
          {title}
        </h3>

        {/* Description */}
        <p className="text-sm text-gray-300 text-center mb-4">
          {description}
        </p>

        {/* Score */}
        <div className="flex justify-between items-center pt-4 border-t border-primary/30">
          <div>
            <p className="text-xs text-gray-400">Score</p>
            <p className="text-lg font-bold text-primary">{score} / {maxScore}</p>
          </div>
          
          {isUnlocked && !isCompleted && (
            <motion.div
              className="flex items-center gap-2 bg-primary/20 px-4 py-2 rounded-full"
              whileHover={{ scale: 1.1 }}
            >
              <Play size={16} />
              <span className="text-sm font-semibold">Play</span>
            </motion.div>
          )}
          
          {isCompleted && (
            <div className="flex items-center gap-2 bg-green-500/20 px-4 py-2 rounded-full">
              <span className="text-sm font-semibold text-green-400">Completed!</span>
            </div>
          )}
        </div>
      </div>
    </motion.div>
  );
};

export default LevelCard;
