import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../services/authContext';
import { motion } from 'framer-motion';
import { FaEnvelope, FaLock, FaUserCircle, FaUser, FaUserTie, FaUserShield, FaEye, FaEyeSlash } from 'react-icons/fa';
import '../styles/LoginPage.css';

const LoginPage = () => {
  const navigate = useNavigate();
  const { login } = useAuth();
  const [selectedRole, setSelectedRole] = useState('citizen');
  const [formData, setFormData] = useState({
    email: '',
    password: ''
  });
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const roles = [
    {
      value: 'citizen',
      label: 'Citizen',
      icon: <FaUser />,
      description: 'Report and track civic issues',
      color: '#3b82f6'
    },
    {
      value: 'authority',
      label: 'Authority',
      icon: <FaUserTie />,
      description: 'Resolve assigned issues',
      color: '#f59e0b'
    },
    {
      value: 'admin',
      label: 'Admin',
      icon: <FaUserShield />,
      description: 'Manage system and analytics',
      color: '#ef4444'
    }
  ];

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    // Pass selected role to login function
    const success = await login(formData.email, formData.password, selectedRole);
    
    if (success) {
      // Navigate based on selected role
      const routes = {
        citizen: '/dashboard',
        authority: '/admin',
        admin: '/admin'
      };
      navigate(routes[selectedRole] || '/dashboard');
    }
    
    setLoading(false);
  };

  return (
    <div className="login-page">
      {/* Animated Background */}
      <div className="login-background">
        <div className="shape shape-1"></div>
        <div className="shape shape-2"></div>
        <div className="shape shape-3"></div>
      </div>

      <div className="login-container">
        {/* Left Side - Illustration */}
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
              
              {/* Particle effects */}
              <motion.div className="particle particle-1" animate={{ y: [-20, 20, -20], opacity: [0.3, 0.8, 0.3] }} transition={{ duration: 4, repeat: Infinity }} />
              <motion.div className="particle particle-2" animate={{ y: [20, -20, 20], opacity: [0.5, 1, 0.5] }} transition={{ duration: 5, repeat: Infinity }} />
              <motion.div className="particle particle-3" animate={{ y: [-15, 15, -15], opacity: [0.4, 0.9, 0.4] }} transition={{ duration: 4.5, repeat: Infinity }} />
            </motion.div>
            
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5, duration: 0.8 }}
            >
              Welcome Back!
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.7, duration: 0.8 }}
            >
              Login to access your Civic Sense dashboard and continue making your city better.
            </motion.p>
            <div className="feature-list">
              {[
                { icon: '📊', text: 'Track your reported issues' },
                { icon: '🔔', text: 'View real-time updates' },
                { icon: '📈', text: 'Access analytics dashboard' }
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
            
            {/* Stats counter animation */}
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
                  1000+
                </motion.span>
                <span className="stat-label">Issues Resolved</span>
              </motion.div>
              <motion.div className="stat-item" whileHover={{ scale: 1.1 }}>
                <motion.span 
                  className="stat-number"
                  initial={{ opacity: 0, scale: 0 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 1.9, type: "spring" }}
                >
                  5000+
                </motion.span>
                <span className="stat-label">Active Users</span>
              </motion.div>
            </motion.div>
          </div>
        </motion.div>

        {/* Right Side - Login Form */}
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

            <motion.h1
              initial={{ y: -20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.3, duration: 0.6 }}
            >
              Sign In
            </motion.h1>
            <motion.p 
              className="form-subtitle"
              initial={{ y: -20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.4, duration: 0.6 }}
            >
              Select your role and enter credentials
            </motion.p>

            {/* Role Selection */}
            <motion.div 
              className="role-selector" 
              style={{ display: 'block', visibility: 'visible' }}
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.5, duration: 0.6 }}
            >
              <p className="role-label" style={{ display: 'block', marginBottom: '15px', fontWeight: '600' }}>Login as:</p>
              <div className="role-options" style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                {roles.map((role, index) => (
                  <motion.div
                    key={role.value}
                    className={`role-option ${selectedRole === role.value ? 'active' : ''}`}
                    onClick={() => setSelectedRole(role.value)}
                    whileHover={{ scale: 1.05, x: 5 }}
                    whileTap={{ scale: 0.95 }}
                    initial={{ x: -50, opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    transition={{ 
                      delay: 0.6 + (index * 0.1),
                      duration: 0.5,
                      type: "spring",
                      stiffness: 100
                    }}
                    style={{ 
                      borderColor: selectedRole === role.value ? role.color : '#e5e7eb'
                    }}
                  >
                    <motion.div 
                      className="role-icon" 
                      style={{ 
                        background: selectedRole === role.value ? role.color : '#f3f4f6',
                        color: selectedRole === role.value ? 'white' : '#6b7280'
                      }}
                      animate={selectedRole === role.value ? { 
                        rotate: [0, 10, -10, 0],
                        scale: [1, 1.1, 1]
                      } : {}}
                      transition={{ duration: 0.5 }}
                    >
                      {role.icon}
                    </motion.div>
                    <div className="role-info">
                      <h4>{role.label}</h4>
                      <p>{role.description}</p>
                    </div>
                    {selectedRole === role.value && (
                      <motion.div 
                        className="role-check"
                        initial={{ scale: 0, rotate: -180 }}
                        animate={{ scale: 1, rotate: 0 }}
                        transition={{ type: "spring", stiffness: 200, damping: 10 }}
                      >
                        ✓
                      </motion.div>
                    )}
                  </motion.div>
                ))}
              </div>
            </motion.div>

            <motion.form 
              onSubmit={handleSubmit} 
              className="auth-form"
              initial={{ y: 30, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.9, duration: 0.6 }}
            >
              <motion.div 
                className="input-group"
                initial={{ x: -20, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ delay: 1.0, duration: 0.5 }}
              >
                <div className="input-icon">
                  <FaEnvelope />
                </div>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="Email Address"
                  required
                />
              </motion.div>

              <motion.div 
                className="input-group"
                initial={{ x: -20, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ delay: 1.1, duration: 0.5 }}
              >
                <div className="input-icon">
                  <FaLock />
                </div>
                <input
                  type={showPassword ? "text" : "password"}
                  name="password"
                  value={formData.password}
                  onChange={handleChange}
                  placeholder="Password"
                  required
                />
                <div 
                  className="password-toggle"
                  onClick={() => setShowPassword(!showPassword)}
                  style={{ cursor: 'pointer', position: 'absolute', right: '15px', color: '#6b7280' }}
                >
                  {showPassword ? <FaEyeSlash /> : <FaEye />}
                </div>
              </motion.div>

              <motion.button
                type="submit"
                className="btn-login"
                disabled={loading}
                whileHover={{ scale: 1.02, y: -2 }}
                whileTap={{ scale: 0.98 }}
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 1.2, duration: 0.5 }}
              >
                {loading ? (
                  <motion.span
                    className="loading-spinner"
                    animate={{ rotate: 360 }}
                    transition={{ duration: 0.8, repeat: Infinity, ease: "linear" }}
                  ></motion.span>
                ) : (
                  `Sign In as ${roles.find(r => r.value === selectedRole)?.label}`
                )}
              </motion.button>

              {/* Forgot Password Link */}
              <motion.div
                className="forgot-password-link-container"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1.3, duration: 0.5 }}
              >
                <Link to="/forgot-password" className="forgot-password-link">Forgot Password?</Link>
              </motion.div>
            </motion.form>

            <div className="form-footer">
              <p>
                Don't have an account?{' '}
                <Link to="/register">Create Account</Link>
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default LoginPage;
