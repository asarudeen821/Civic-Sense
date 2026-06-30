import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../services/authContext';
import { motion } from 'framer-motion';
import { FaUser, FaEnvelope, FaLock, FaPhone, FaUserCircle, FaEye, FaEyeSlash } from 'react-icons/fa';
import '../styles/LoginPage.css';

const RegisterPage = () => {
  const navigate = useNavigate();
  const { register } = useAuth();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
    phone: '',
    role: 'citizen'
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
    setError('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (formData.password !== formData.confirmPassword) {
      setError('⚠️ Passwords do not match');
      return;
    }

    if (formData.password.length < 6) {
      setError('⚠️ Password must be at least 6 characters');
      return;
    }

    setLoading(true);
    const { confirmPassword, ...registerData } = formData;
    const success = await register(registerData);
    
    if (success) {
      navigate('/dashboard');
    }
    setLoading(false);
  };

  return (
    <div className="login-page">
      <div className="login-background">
        <div className="shape shape-1"></div>
        <div className="shape shape-2"></div>
        <div className="shape shape-3"></div>
      </div>

      <div className="login-container">
        <motion.div
          className="login-illustration"
          initial={{ x: -100, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ duration: 0.8 }}
        >
          <div className="illustration-content">
            <motion.div className="earth-orbit-container">
              <motion.div
                className="earth-center"
                animate={{ rotate: 360 }}
                transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
              >
                🌍
              </motion.div>
              <motion.div
                className="orbit-ring ring-1"
                animate={{ rotate: -360 }}
                transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
              >
                <div className="orbit-icon">🏙️</div>
              </motion.div>
              <motion.div
                className="orbit-ring ring-2"
                animate={{ rotate: 360 }}
                transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
              >
                <div className="orbit-icon">🚧</div>
              </motion.div>
              <motion.div
                className="orbit-ring ring-3"
                animate={{ rotate: -360 }}
                transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
              >
                <div className="orbit-icon">💡</div>
              </motion.div>
              
              <motion.div className="particle particle-1" animate={{ y: [-20, 20, -20], opacity: [0.3, 0.8, 0.3] }} transition={{ duration: 4, repeat: Infinity }} />
              <motion.div className="particle particle-2" animate={{ y: [20, -20, 20], opacity: [0.5, 1, 0.5] }} transition={{ duration: 5, repeat: Infinity }} />
              <motion.div className="particle particle-3" animate={{ y: [-15, 15, -15], opacity: [0.4, 0.9, 0.4] }} transition={{ duration: 4.5, repeat: Infinity }} />
            </motion.div>
            
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5, duration: 0.8 }}
            >
              Join Our Community!
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.7, duration: 0.8 }}
            >
              Create your account and start making a difference in your city today.
            </motion.p>
            <div className="feature-list">
              {[
                { icon: '⚡', text: 'Report civic issues instantly' },
                { icon: '📍', text: 'Track resolution progress' },
                { icon: '🌟', text: 'Contribute to your community' }
              ].map((feature, index) => (
                <motion.div
                  key={index}
                  className="feature-item"
                  initial={{ opacity: 0, x: -30 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.9 + (index * 0.15), duration: 0.6 }}
                  whileHover={{ x: 10, scale: 1.05 }}
                >
                  <motion.span 
                    className="check"
                    whileHover={{ rotate: 360, scale: 1.2 }}
                    transition={{ duration: 0.5 }}
                  >
                    ✓
                  </motion.span>
                  <span className="feature-icon">{feature.icon}</span>
                  <span>{feature.text}</span>
                </motion.div>
              ))}
            </div>
            
            <motion.div 
              className="stats-mini"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.5, duration: 0.8 }}
            >
              <motion.div className="stat-item" whileHover={{ scale: 1.1 }}>
                <motion.span 
                  className="stat-number"
                  initial={{ opacity: 0, scale: 0 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 1.7, type: "spring" }}
                >
                  95%
                </motion.span>
                <span className="stat-label">Success Rate</span>
              </motion.div>
              <motion.div className="stat-item" whileHover={{ scale: 1.1 }}>
                <motion.span 
                  className="stat-number"
                  initial={{ opacity: 0, scale: 0 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 1.9, type: "spring" }}
                >
                  24/7
                </motion.span>
                <span className="stat-label">Support</span>
              </motion.div>
            </motion.div>
          </div>
        </motion.div>

        <motion.div
          className="login-form-section"
          initial={{ x: 100, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ duration: 0.8 }}
        >
          <div className="form-wrapper">
            <motion.div
              className="form-icon"
              animate={{ 
                rotate: [0, 360],
                scale: [1, 1.1, 1]
              }}
              transition={{ 
                rotate: { duration: 20, repeat: Infinity, ease: "linear" },
                scale: { duration: 2, repeat: Infinity, ease: "easeInOut" }
              }}
            >
              <FaUserCircle />
            </motion.div>

            <h1>Create Account</h1>
            <p className="form-subtitle">Fill in your details to get started</p>

            <form onSubmit={handleSubmit} className="auth-form">
              {error && (
                <motion.div 
                  style={{
                    padding: '12px',
                    background: '#fee2e2',
                    color: '#dc2626',
                    borderRadius: '8px',
                    marginBottom: '20px',
                    fontSize: '0.9rem'
                  }}
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                >
                  {error}
                </motion.div>
              )}

              <div className="input-group">
                <div className="input-icon"><FaUser /></div>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Full Name"
                  required
                />
              </div>

              <div className="input-group">
                <div className="input-icon"><FaEnvelope /></div>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="Email Address"
                  required
                />
              </div>

              <div className="input-group">
                <div className="input-icon"><FaPhone /></div>
                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  placeholder="Phone Number"
                  required
                />
              </div>

              <div className="input-group">
                <div className="input-icon"><FaUser /></div>
                <select
                  name="role"
                  value={formData.role}
                  onChange={handleChange}
                  required
                  style={{ paddingLeft: '55px' }}
                >
                  <option value="citizen">👤 Citizen</option>
                  <option value="authority">👷 Authority</option>
                  <option value="admin">👨‍💼 Admin</option>
                </select>
              </div>

              <div className="input-group">
                <div className="input-icon"><FaLock /></div>
                <input
                  type={showPassword ? "text" : "password"}
                  name="password"
                  value={formData.password}
                  onChange={handleChange}
                  placeholder="Password (min 6 characters)"
                  required
                />
                <div 
                  className="password-toggle"
                  onClick={() => setShowPassword(!showPassword)}
                  style={{ cursor: 'pointer', position: 'absolute', right: '15px', color: '#6b7280' }}
                >
                  {showPassword ? <FaEyeSlash /> : <FaEye />}
                </div>
              </div>

              <div className="input-group">
                <div className="input-icon"><FaLock /></div>
                <input
                  type={showConfirmPassword ? "text" : "password"}
                  name="confirmPassword"
                  value={formData.confirmPassword}
                  onChange={handleChange}
                  placeholder="Confirm Password"
                  required
                />
                <div 
                  className="password-toggle"
                  onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                  style={{ cursor: 'pointer', position: 'absolute', right: '15px', color: '#6b7280' }}
                >
                  {showConfirmPassword ? <FaEyeSlash /> : <FaEye />}
                </div>
              </div>

              <motion.button
                type="submit"
                className="btn-login"
                disabled={loading}
                whileHover={{ scale: 1.02, y: -2 }}
                whileTap={{ scale: 0.98 }}
              >
                {loading ? (
                  <motion.span 
                    className="loading-spinner"
                    animate={{ rotate: 360 }}
                    transition={{ duration: 0.8, repeat: Infinity, ease: "linear" }}
                  ></motion.span>
                ) : (
                  'Create Account'
                )}
              </motion.button>
            </form>

            <div className="form-footer">
              <p>
                Already have an account?{' '}
                <Link to="/login">Sign In</Link>
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default RegisterPage;
