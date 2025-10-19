import { useState } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import toast from 'react-hot-toast';
import { Mail, Lock, User, Phone, Building, Calendar } from 'lucide-react';
import DiwaliParticles from '../components/DiwaliParticles';

const Register = () => {
  const navigate = useNavigate();
  const { register, login, currentUser } = useAuth();
  const [isLogin, setIsLogin] = useState(false);
  const [loading, setLoading] = useState(false);
  
  const [formData, setFormData] = useState({
    name: '',
    universityID: '',
    email: '',
    department: '',
    year: '',
    phone: '',
    password: '',
    confirmPassword: ''
  });

  const departments = ['CSE', 'ECE', 'EEE', 'MECH', 'CIVIL', 'CHEM', 'MME'];
  const years = ['1st', '2nd', '3rd', '4th'];

  // Redirect if already logged in
  if (currentUser) {
    navigate('/dashboard');
    return null;
  }

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const validateForm = () => {
    if (!isLogin) {
      if (!formData.name || !formData.universityID || !formData.department || 
          !formData.year || !formData.phone) {
        toast.error('Please fill all required fields');
        return false;
      }
      
      if (formData.password !== formData.confirmPassword) {
        toast.error('Passwords do not match');
        return false;
      }

      if (formData.password.length < 6) {
        toast.error('Password must be at least 6 characters');
        return false;
      }
    }

    if (!formData.email || !formData.password) {
      toast.error('Email and password are required');
      return false;
    }

    return true;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!validateForm()) return;

    setLoading(true);

    try {
      if (isLogin) {
        // Login
        await login(formData.email, formData.password);
        toast.success('Welcome back! 🪔');
        navigate('/dashboard');
      } else {
        // Register
        await register(formData.email, formData.password, {
          name: formData.name,
          universityID: formData.universityID,
          department: formData.department,
          year: formData.year,
          phone: formData.phone
        });
        toast.success('Registration successful! Please verify your email.', {
          duration: 5000
        });
        navigate('/dashboard');
      }
    } catch (error) {
      console.error('Auth error:', error);
      if (error.code === 'auth/email-already-in-use') {
        toast.error('Email already registered. Please login.');
        setIsLogin(true);
      } else if (error.code === 'auth/user-not-found') {
        toast.error('User not found. Please register.');
        setIsLogin(false);
      } else if (error.code === 'auth/wrong-password') {
        toast.error('Invalid password');
      } else {
        toast.error(error.message || 'Authentication failed');
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center px-4 py-12 relative">
      <DiwaliParticles />
      
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="card max-w-2xl w-full content-wrapper"
      >
        <div className="text-center mb-8">
          <div className="text-6xl mb-4 animate-float">🪔</div>
          <h2 className="text-3xl font-poppins font-bold gradient-text mb-2">
            {isLogin ? 'Welcome Back!' : 'Join the Quest'}
          </h2>
          <p className="text-gray-400">
            {isLogin ? 'Login to continue your journey' : 'Register to start your Diwali adventure'}
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          {!isLogin && (
            <>
              {/* Name */}
              <div>
                <label className="block text-sm font-medium mb-2 flex items-center gap-2">
                  <User size={16} /> Full Name *
                </label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  className="input-field"
                  placeholder="Enter your full name"
                  required={!isLogin}
                />
              </div>

              {/* University ID */}
              <div>
                <label className="block text-sm font-medium mb-2">
                  University ID *
                </label>
                <input
                  type="text"
                  name="universityID"
                  value={formData.universityID}
                  onChange={handleChange}
                  className="input-field"
                  placeholder="e.g., N210665"
                  required={!isLogin}
                />
              </div>

              {/* Department and Year */}
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium mb-2 flex items-center gap-2">
                    <Building size={16} /> Department *
                  </label>
                  <select
                    name="department"
                    value={formData.department}
                    onChange={handleChange}
                    className="input-field"
                    required={!isLogin}
                  >
                    <option value="">Select</option>
                    {departments.map(dept => (
                      <option key={dept} value={dept}>{dept}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2 flex items-center gap-2">
                    <Calendar size={16} /> Year *
                  </label>
                  <select
                    name="year"
                    value={formData.year}
                    onChange={handleChange}
                    className="input-field"
                    required={!isLogin}
                  >
                    <option value="">Select</option>
                    {years.map(year => (
                      <option key={year} value={year}>{year}</option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Phone */}
              <div>
                <label className="block text-sm font-medium mb-2 flex items-center gap-2">
                  <Phone size={16} /> Phone Number *
                </label>
                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  className="input-field"
                  placeholder="10-digit phone number"
                  pattern="[0-9]{10}"
                  required={!isLogin}
                />
              </div>
            </>
          )}

          {/* Email */}
          <div>
            <label className="block text-sm font-medium mb-2 flex items-center gap-2">
              <Mail size={16} /> Email *
            </label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              className="input-field"
              placeholder="your.email@rguktn.ac.in"
              required
            />
          </div>

          {/* Password */}
          <div>
            <label className="block text-sm font-medium mb-2 flex items-center gap-2">
              <Lock size={16} /> Password *
            </label>
            <input
              type="password"
              name="password"
              value={formData.password}
              onChange={handleChange}
              className="input-field"
              placeholder="Enter password"
              required
            />
          </div>

          {/* Confirm Password */}
          {!isLogin && (
            <div>
              <label className="block text-sm font-medium mb-2 flex items-center gap-2">
                <Lock size={16} /> Confirm Password *
              </label>
              <input
                type="password"
                name="confirmPassword"
                value={formData.confirmPassword}
                onChange={handleChange}
                className="input-field"
                placeholder="Confirm password"
                required={!isLogin}
              />
            </div>
          )}

          {/* Submit Button */}
          <motion.button
            type="submit"
            disabled={loading}
            className="btn-primary w-full mt-6"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            {loading ? 'Processing...' : (isLogin ? 'Login' : 'Register')}
          </motion.button>

          {/* Toggle Login/Register */}
          <div className="text-center mt-4">
            <button
              type="button"
              onClick={() => setIsLogin(!isLogin)}
              className="text-primary hover:text-gold transition-colors"
            >
              {isLogin ? "Don't have an account? Register" : 'Already registered? Login'}
            </button>
          </div>
        </form>
      </motion.div>
    </div>
  );
};

export default Register;
