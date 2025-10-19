import { createContext, useContext, useState } from 'react';
import { supabase } from '../supabase/config';
import { useAuth } from './AuthContext';
import toast from 'react-hot-toast';

const GameContext = createContext({});

export const useGame = () => {
  const context = useContext(GameContext);
  if (!context) {
    throw new Error('useGame must be used within GameProvider');
  }
  return context;
};

export const GameProvider = ({ children }) => {
  const { currentUser, fetchUserData, userData } = useAuth();
  const [gameState, setGameState] = useState({
    currentLevel: null,
    isPaused: false,
    timeElapsed: 0
  });

  // Update level completion and score
  const completeLevel = async (levelNumber, score) => {
    if (!currentUser) return;

    try {
      // Prepare the update object
      const updateData = {
        [`level_${levelNumber}`]: true,
        [`level_score_${levelNumber}`]: score,
        last_played: new Date().toISOString()
      };

      // Update user data in Supabase
      const { error } = await supabase
        .from('users')
        .update(updateData)
        .eq('id', currentUser.id);

      if (error) throw error;

      // Increment total score separately
      const { error: scoreError } = await supabase.rpc('increment_score', {
        user_id: currentUser.id,
        score_increment: score
      });

      if (scoreError) {
        console.warn('Score increment RPC not available, using direct update');
        // Fallback: fetch current score and update
        const { data: currentData } = await supabase
          .from('users')
          .select('score')
          .eq('id', currentUser.id)
          .single();
        
        if (currentData) {
          await supabase
            .from('users')
            .update({ score: currentData.score + score })
            .eq('id', currentUser.id);
        }
      }

      // Refresh user data
      await fetchUserData(currentUser.id);

      toast.success(`Level ${levelNumber} completed! +${score} points!`, {
        icon: '🪔',
        duration: 4000
      });

      return true;
    } catch (error) {
      console.error('Error completing level:', error);
      toast.error('Failed to save progress. Please try again.');
      return false;
    }
  };

  // Check if level is unlocked
  const isLevelUnlocked = (levelNumber) => {
    if (!userData) return false;
    
    // Level 1 is always unlocked
    if (levelNumber === 1) return true;
    
    // Other levels require previous level completion
    return userData.levels[levelNumber - 1] === true;
  };

  // Get level score
  const getLevelScore = (levelNumber) => {
    if (!userData) return 0;
    return userData.levelScores[levelNumber] || 0;
  };

  // Check if level is completed
  const isLevelCompleted = (levelNumber) => {
    if (!userData) return false;
    return userData.levels[levelNumber] === true;
  };

  // Get total progress percentage
  const getProgressPercentage = () => {
    if (!userData) return 0;
    const completedLevels = Object.values(userData.levels).filter(Boolean).length;
    return (completedLevels / 5) * 100;
  };

  const value = {
    gameState,
    setGameState,
    completeLevel,
    isLevelUnlocked,
    getLevelScore,
    isLevelCompleted,
    getProgressPercentage
  };

  return (
    <GameContext.Provider value={value}>
      {children}
    </GameContext.Provider>
  );
};
