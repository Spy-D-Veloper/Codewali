import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { LogOut, Trophy, Home } from 'lucide-react';
import toast from 'react-hot-toast';

const Navbar = ({ showLeaderboard = true, showHome = true }) => {
  const navigate = useNavigate();
  const { logout, userData } = useAuth();

  const handleLogout = async () => {
    try {
      await logout();
      toast.success('Logged out successfully!');
      navigate('/');
    } catch (error) {
      toast.error('Failed to logout');
    }
  };

  return (
    <nav className="bg-gradient-to-r from-deepPurple to-background border-b-2 border-primary/30 py-4 px-6">
      <div className="max-w-7xl mx-auto flex justify-between items-center">
        <motion.div 
          className="flex items-center gap-3"
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
        >
          <span className="text-4xl animate-float">🪔</span>
          <div>
            <h1 className="text-2xl font-poppins font-bold gradient-text">
              Codewali Quest
            </h1>
            {userData && (
              <p className="text-sm text-gray-300">
                {userData.name} • Score: <span className="text-primary font-bold">{userData.score}</span>
              </p>
            )}
          </div>
        </motion.div>

        <div className="flex items-center gap-3">
          {showHome && (
            <motion.button
              onClick={() => navigate('/dashboard')}
              className="flex items-center gap-2 px-4 py-2 rounded-full bg-primary/20 hover:bg-primary/30 transition-all"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <Home size={20} />
              <span className="hidden sm:inline">Dashboard</span>
            </motion.button>
          )}
          
          {showLeaderboard && (
            <motion.button
              onClick={() => navigate('/leaderboard')}
              className="flex items-center gap-2 px-4 py-2 rounded-full bg-gold/20 hover:bg-gold/30 transition-all"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <Trophy size={20} />
              <span className="hidden sm:inline">Leaderboard</span>
            </motion.button>
          )}

          <motion.button
            onClick={handleLogout}
            className="flex items-center gap-2 px-4 py-2 rounded-full bg-accent/20 hover:bg-accent/30 transition-all"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <LogOut size={20} />
            <span className="hidden sm:inline">Logout</span>
          </motion.button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
