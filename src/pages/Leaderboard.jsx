import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { supabase } from '../supabase/config';
import { Trophy, Medal, Award, Crown } from 'lucide-react';
import Navbar from '../components/Navbar';
import DiwaliParticles from '../components/DiwaliParticles';
import LoadingSpinner from '../components/LoadingSpinner';
import Confetti from 'react-confetti';
import { useAuth } from '../contexts/AuthContext';

const Leaderboard = () => {
  const [players, setPlayers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showConfetti, setShowConfetti] = useState(false);
  const { userData } = useAuth();

  useEffect(() => {
    // Fetch initial leaderboard data
    const fetchLeaderboard = async () => {
      const { data, error } = await supabase
        .from('users')
        .select('id, user_id, name, email, department, score')
        .order('score', { ascending: false })
        .limit(50);

      if (error) {
        console.error('Error fetching leaderboard:', error);
        setLoading(false);
        return;
      }

      setPlayers(data || []);
      setLoading(false);

      // Show confetti if current user is in top 3
      if (userData && data && data.length > 0) {
        const userPosition = data.findIndex(p => p.user_id === userData.userID);
        if (userPosition >= 0 && userPosition < 3) {
          setShowConfetti(true);
          setTimeout(() => setShowConfetti(false), 5000);
        }
      }
    };

    fetchLeaderboard();

    // Set up real-time subscription for leaderboard updates
    const channel = supabase
      .channel('leaderboard-changes')
      .on(
        'postgres_changes',
        {
          event: '*',
          schema: 'public',
          table: 'users'
        },
        () => {
          // Refetch leaderboard when any user data changes
          fetchLeaderboard();
        }
      )
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }, [userData]);

  const getRankIcon = (rank) => {
    switch (rank) {
      case 0:
        return <Crown className="text-gold" size={32} />;
      case 1:
        return <Trophy className="text-gray-300" size={28} />;
      case 2:
        return <Medal className="text-orange-400" size={24} />;
      default:
        return <Award className="text-primary" size={20} />;
    }
  };

  const getRankBadge = (rank) => {
    const badges = ['🥇', '🥈', '🥉'];
    return badges[rank] || `#${rank + 1}`;
  };

  if (loading) {
    return <LoadingSpinner message="Loading Leaderboard..." />;
  }

  return (
    <div className="min-h-screen">
      {showConfetti && <Confetti recycle={false} numberOfPieces={500} />}
      <DiwaliParticles />
      <Navbar showLeaderboard={false} />
      
      <div className="content-wrapper max-w-6xl mx-auto px-4 py-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <div className="text-6xl mb-4 animate-bounce">🏆</div>
          <h1 className="text-4xl md:text-5xl font-poppins font-bold gradient-text mb-4">
            Hall of Champions
          </h1>
          <p className="text-xl text-gray-300">
            Top Codewali Quest Players
          </p>
        </motion.div>

        {/* Top 3 Podium */}
        {players.length >= 3 && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="grid grid-cols-3 gap-4 mb-12 max-w-4xl mx-auto"
          >
            {/* 2nd Place */}
            <div className="flex flex-col items-center pt-12">
              <motion.div
                whileHover={{ scale: 1.05 }}
                className="card text-center w-full"
              >
                <div className="text-4xl mb-2">🥈</div>
                <Trophy className="text-gray-300 mx-auto mb-2" size={32} />
                <h3 className="font-bold text-lg mb-1 truncate">{players[1].name}</h3>
                <p className="text-sm text-gray-400 mb-2">{players[1].department}</p>
                <p className="text-2xl font-bold text-gray-300">{players[1].score}</p>
              </motion.div>
            </div>

            {/* 1st Place */}
            <div className="flex flex-col items-center">
              <motion.div
                whileHover={{ scale: 1.05 }}
                className="card text-center w-full border-4 border-gold"
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 2, repeat: Infinity }}
              >
                <div className="text-5xl mb-2">🥇</div>
                <Crown className="text-gold mx-auto mb-2 animate-pulse" size={40} />
                <h3 className="font-bold text-xl mb-1 truncate gradient-text">{players[0].name}</h3>
                <p className="text-sm text-gray-400 mb-2">{players[0].department}</p>
                <p className="text-3xl font-bold text-gold">{players[0].score}</p>
              </motion.div>
            </div>

            {/* 3rd Place */}
            <div className="flex flex-col items-center pt-12">
              <motion.div
                whileHover={{ scale: 1.05 }}
                className="card text-center w-full"
              >
                <div className="text-4xl mb-2">🥉</div>
                <Medal className="text-orange-400 mx-auto mb-2" size={28} />
                <h3 className="font-bold text-lg mb-1 truncate">{players[2].name}</h3>
                <p className="text-sm text-gray-400 mb-2">{players[2].department}</p>
                <p className="text-2xl font-bold text-orange-400">{players[2].score}</p>
              </motion.div>
            </div>
          </motion.div>
        )}

        {/* Full Leaderboard Table */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="card"
        >
          <h2 className="text-2xl font-bold mb-6 gradient-text">Complete Rankings</h2>
          
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="border-b-2 border-primary/30">
                <tr className="text-left">
                  <th className="pb-4 pl-4">Rank</th>
                  <th className="pb-4">Player</th>
                  <th className="pb-4 hidden md:table-cell">Department</th>
                  <th className="pb-4 hidden sm:table-cell">Year</th>
                  <th className="pb-4 text-right pr-4">Score</th>
                </tr>
              </thead>
              <tbody>
                {players.map((player, index) => {
                  const isCurrentUser = userData && player.user_id === userData.userID;
                  return (
                    <motion.tr
                      key={player.id}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.05 }}
                      className={`border-b border-gray-700 hover:bg-primary/10 transition-colors ${
                        isCurrentUser ? 'bg-primary/20' : ''
                      }`}
                    >
                      <td className="py-4 pl-4">
                        <div className="flex items-center gap-2">
                          {index < 3 ? (
                            <span className="text-2xl">{getRankBadge(index)}</span>
                          ) : (
                            <span className="font-bold text-gray-400">#{index + 1}</span>
                          )}
                        </div>
                      </td>
                      <td className="py-4">
                        <div className="font-semibold">
                          {player.name}
                          {isCurrentUser && (
                            <span className="ml-2 text-xs bg-primary/30 px-2 py-1 rounded">YOU</span>
                          )}
                        </div>
                        <div className="text-xs text-gray-400">{player.user_id}</div>
                      </td>
                      <td className="py-4 hidden md:table-cell">
                        <span className="bg-accent/20 px-3 py-1 rounded-full text-sm">
                          {player.department}
                        </span>
                      </td>
                      <td className="py-4 hidden sm:table-cell text-gray-400">
                        {player.year || 'N/A'}
                      </td>
                      <td className="py-4 pr-4 text-right">
                        <span className="text-xl font-bold text-primary">{player.score}</span>
                      </td>
                    </motion.tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          {players.length === 0 && (
            <div className="text-center py-12 text-gray-400">
              <p>No players yet. Be the first to join the quest!</p>
            </div>
          )}
        </motion.div>

        {/* Stats Summary */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-8"
        >
          <div className="card text-center">
            <p className="text-gray-400 text-sm mb-1">Total Players</p>
            <p className="text-2xl font-bold text-primary">{players.length}</p>
          </div>
          <div className="card text-center">
            <p className="text-gray-400 text-sm mb-1">Highest Score</p>
            <p className="text-2xl font-bold text-gold">
              {players.length > 0 ? players[0].score : 0}
            </p>
          </div>
          <div className="card text-center">
            <p className="text-gray-400 text-sm mb-1">Your Rank</p>
            <p className="text-2xl font-bold text-accent">
              {userData ? (players.findIndex(p => p.userID === userData.userID) + 1 || '-') : '-'}
            </p>
          </div>
          <div className="card text-center">
            <p className="text-gray-400 text-sm mb-1">Your Score</p>
            <p className="text-2xl font-bold text-secondary">{userData?.score || 0}</p>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default Leaderboard;
