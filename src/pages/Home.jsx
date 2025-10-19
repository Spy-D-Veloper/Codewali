import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { Sparkles, Trophy, Zap, Users } from 'lucide-react';
import DiwaliParticles from '../components/DiwaliParticles';
import { supabase } from '../supabase/config';
import { useState, useEffect } from 'react';

const Home = () => {
  const navigate = useNavigate();
  const [studentCount, setStudentCount] = useState(0);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Fetch total student count
    const fetchStudentCount = async () => {
      const { count, error } = await supabase
        .from('users')
        .select('*', { count: 'exact', head: true });

      if (!error && count !== null) {
        setStudentCount(count);
      }
      setLoading(false);
    };

    fetchStudentCount();

    // Set up real-time subscription for user count updates
    const channel = supabase
      .channel('user-count-changes')
      .on(
        'postgres_changes',
        {
          event: 'INSERT',
          schema: 'public',
          table: 'users'
        },
        () => {
          fetchStudentCount();
        }
      )
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }, []);

  const features = [
    { icon: <Zap size={32} />, title: '5 Exciting Levels', description: 'Journey through Diwali mythology' },
    { icon: <Trophy size={32} />, title: 'Live Leaderboard', description: 'Compete with fellow students' },
    { icon: <Sparkles size={32} />, title: 'Learn & Play', description: 'Discover Diwali traditions' },
    { icon: <Users size={32} />, title: 'CSE Deepotsav', description: 'RGUKT Nuzvid 2025' }
  ];

  return (
    <div className="min-h-screen relative overflow-hidden">
      <DiwaliParticles />
      
      <div className="content-wrapper">
        {/* Hero Section */}
        <section className="min-h-screen flex items-center justify-center px-4">
          <div className="max-w-4xl mx-auto text-center">
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ duration: 0.5, type: 'spring' }}
              className="text-9xl mb-6"
            >
              🪔
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="text-5xl md:text-7xl font-poppins font-bold mb-4"
            >
              <span className="gradient-text">Codewali Quest</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="text-xl md:text-2xl text-gray-300 mb-8 font-inter"
            >
              Festival of Light & Logic
            </motion.p>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.6 }}
              className="text-lg text-gray-400 mb-12 max-w-2xl mx-auto"
            >
              Celebrate Diwali through interactive games and puzzles. 
              Light your path to victory in this gamified journey celebrating 
              the triumph of light over darkness!
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8 }}
              className="flex flex-col sm:flex-row gap-4 justify-center"
            >
              <button
                onClick={() => navigate('/register')}
                className="btn-primary text-xl"
              >
                Start Your Quest 🚀
              </button>
            </motion.div>

            {/* Features */}
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1 }}
              className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-20"
            >
              {features.map((feature, index) => (
                <motion.div
                  key={index}
                  className="card text-center"
                  whileHover={{ scale: 1.05, y: -5 }}
                  transition={{ delay: index * 0.1 }}
                >
                  <div className="text-primary mb-3 flex justify-center">
                    {feature.icon}
                  </div>
                  <h3 className="font-bold text-lg mb-2">{feature.title}</h3>
                  <p className="text-sm text-gray-400">{feature.description}</p>
                </motion.div>
              ))}
            </motion.div>

            {/* Student Count Section */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 1.2 }}
              className="mt-16"
            >
              <div className="card bg-gradient-to-br from-primary/20 to-secondary/20 border-2 border-primary/30">
                <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
                  <div className="text-6xl animate-bounce">🎓</div>
                  <div className="text-center sm:text-left">
                    <p className="text-gray-300 text-lg mb-1">Total Registered Students</p>
                    <p className="text-5xl font-bold gradient-text">
                      {loading ? '...' : studentCount.toLocaleString()}
                    </p>
                    <p className="text-sm text-gray-400 mt-2">Join the quest today!</p>
                  </div>
                  <div className="text-6xl animate-float">🪔</div>
                </div>
              </div>
            </motion.div>
          </div>
        </section>

        {/* About Section */}
        <section className="py-20 px-4 bg-gradient-to-b from-transparent to-deepPurple/50">
          <div className="max-w-4xl mx-auto text-center">
            <motion.h2
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              className="text-4xl font-poppins font-bold gradient-text mb-8"
            >
              The Journey Awaits
            </motion.h2>
            
            <div className="grid md:grid-cols-2 gap-8 text-left">
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="card"
              >
                <h3 className="text-2xl font-bold mb-4 text-primary">🏰 The Quest</h3>
                <p className="text-gray-300">
                  Navigate through 5 mythological levels, each representing a reason 
                  why Diwali is celebrated. From lighting diyas to defeating demons, 
                  every challenge brings you closer to enlightenment.
                </p>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="card"
              >
                <h3 className="text-2xl font-bold mb-4 text-primary">🏆 The Glory</h3>
                <p className="text-gray-300">
                  Compete on the live leaderboard and prove your prowess! 
                  Earn points for speed, accuracy, and skill. Top players 
                  will be celebrated as Codewali Champions!
                </p>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Footer */}
        <footer className="py-8 px-4 border-t border-primary/30">
          <div className="max-w-4xl mx-auto text-center">
            <p className="text-gray-400">
              Organized by <span className="text-primary font-bold">Department of CSE</span>
            </p>
            <p className="text-gray-500 text-sm mt-2">
              Deepotsav 2025 • RGUKT Nuzvid
            </p>
            <p className="text-gray-600 text-xs mt-4">
              "Where Festivity Meets Technology"
            </p>
          </div>
        </footer>
      </div>
    </div>
  );
};

export default Home;
