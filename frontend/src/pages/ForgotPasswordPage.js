import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FaEnvelope, FaLock, FaUserCircle, FaUser, FaUserTie, FaUserShield, FaEye, FaEyeSlash, FaArrowLeft, FaCheckCircle } from 'react-icons/fa';
import { useAuth } from '../services/authContext';
import axios from 'axios';
import toast from 'react-hot-toast';
import '../styles/ForgotPasswordPage.css';

const ForgotPasswordPage = () => {
  const navigate = useNavigate();
  const { login } = useAuth();
  const [step, setStep] = useState(1); // 1: Role & Email, 2: Reset Password, 3: Success
  const [selectedRole, setSelectedRole] = useState('citizen');
  const [formData, setFormData] = useState({
    email: '',
    newPassword: '',
    confirmPassword: ''
  });
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const roles = [
    {
      value: 'citizen',
      label: 'Citizen',
      icon: <FaUser />,
      description: 'Reset your citizen account password',
      color: '#3b82f6'
    },
    {
      value: 'authority',
      label: 'Authority',
      icon: <FaUserTie />,
      description: 'Reset your authority account password',
      color: '#f59e0b'
    },
    {
      value: 'admin',
      label: 'Admin',
      icon: <FaUserShield />,
      description: 'Reset your admin account password',
      color: '#ef4444'
    }
  ];

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleRoleSubmit = (e) => {
    e.preventDefault();
    if (!formData.email.trim()) {
      toast.error('Please enter your email address');
      return;
    }
    setStep(2);
  };

  const handleResetPassword = async (e) => {
    e.preventDefault();

    if (formData.newPassword !== formData.confirmPassword) {
      toast.error('Passwords do not match!');
      return;
    }

    if (formData.newPassword.length < 6) {
      toast.error('Password must be at least 6 characters long');
      return;
    }

    setLoading(true);

    try {
      const response = await axios.post('/auth/reset-password-simple', {
        email: formData.email.trim(),
        role: selectedRole,
        newPassword: formData.newPassword
      });

      if (response.data.success) {
        setStep(3);
        toast.success('Password reset successfully!');
        
        // Auto-login with new password after 2 seconds
        setTimeout(async () => {
          const loginSuccess = await login(formData.email, formData.newPassword, selectedRole);
          if (loginSuccess) {
            const routes = {
              citizen: '/dashboard',
              authority: '/admin',
              admin: '/admin'
            };
            navigate(routes[selectedRole] || '/dashboard');
          } else {
            navigate('/login');
          }
        }, 2000);
      }
    } catch (error) {
      console.error('Error resetting password:', error);
      toast.error(error.response?.data?.message || 'Failed to reset password. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleBack = () => {
    if (step > 1) {
      setStep(step - 1);
    } else {
      navigate('/login');
    }
  };

  return (
    <div className="forgot-password-page">
      {/* Animated Background */}
      <div className="forgot-password-background">
        <div className="shape shape-1"></div>
        <div className="shape shape-2"></div>
        <div className="shape shape-3"></div>
      </div>

      <div className="forgot-password-container">
        {/* Left Side - Illustration */}
        <motion.div
          className="forgot-password-illustration"
          initial={{ x: -100, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ duration: 0.8 }}
        >
          <div className="illustration-content">
            <motion.div className="lock-animation-container">
              <motion.div
                className="lock-icon-large"
                animate={{ 
                  y: [0, -10, 0],
                  rotate: [0, 5, -5, 0]
                }}
                transition={{ 
                  y: { duration: 2, repeat: Infinity, ease: "easeInOut" },
                  rotate: { duration: 3, repeat: Infinity, ease: "easeInOut" }
                }}
              >
                🔒
              </motion.div>
              <motion.div
                className="unlock-icon"
                initial={{ opacity: 0, scale: 0 }}
                animate={{ 
                  opacity: [0, 1, 0],
                  scale: [0, 1.2, 1]
                }}
                transition={{ 
                  delay: 1,
                  duration: 2,
                  repeat: Infinity,
                  repeatDelay: 3
                }}
              >
                🔓
              </motion.div>
              <motion.div
                className="key-icon"
                animate={{ 
                  rotate: [-10, 10, -10],
                  x: [0, 5, -5, 0]
                }}
                transition={{ 
                  duration: 2,
                  repeat: Infinity,
                  ease: "easeInOut"
                }}
              >
                🔑
              </motion.div>
            </motion.div>

            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5, duration: 0.8 }}
            >
              Forgot Password?
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.7, duration: 0.8 }}
            >
              No worries! Select your account type and we'll help you reset your password.
            </motion.p>

            <div className="steps-visual">
              {[
                { icon: '👤', text: 'Select Account Type', step: 1 },
                { icon: '🔐', text: 'Set New Password', step: 2 },
                { icon: '✅', text: 'Done', step: 3 }
              ].map((item, index) => (
                <motion.div
                  key={index}
                  className={`step-item ${step >= item.step ? 'active' : ''} ${step === item.step ? 'current' : ''}`}
                  initial={{ opacity: 0, x: -30 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.9 + (index * 0.15), duration: 0.6 }}
                >
                  <motion.div
                    className="step-icon"
                    animate={step === item.step ? { 
                      scale: [1, 1.2, 1],
                      rotate: [0, 360]
                    } : {}}
                    transition={{ duration: 1.5, repeat: Infinity }}
                  >
                    {item.icon}
                  </motion.div>
                  <span className="step-text">{item.text}</span>
                  {step > item.step && (
                    <motion.div
                      className="step-check"
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ type: "spring", stiffness: 200 }}
                    >
                      ✓
                    </motion.div>
                  )}
                </motion.div>
              ))}
            </div>

            {/* Security badges */}
            <motion.div
              className="security-badges"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.5, duration: 0.8 }}
            >
              <motion.div className="badge-item" whileHover={{ scale: 1.1, rotate: 5 }}>
                <span>🔒</span>
                <span>Secure</span>
              </motion.div>
              <motion.div className="badge-item" whileHover={{ scale: 1.1, rotate: -5 }}>
                <span>⚡</span>
                <span>Fast</span>
              </motion.div>
              <motion.div className="badge-item" whileHover={{ scale: 1.1, rotate: 5 }}>
                <span>✓</span>
                <span>Verified</span>
              </motion.div>
            </motion.div>
          </div>
        </motion.div>

        {/* Right Side - Form */}
        <motion.div
          className="forgot-password-form-section"
          initial={{ x: 100, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ duration: 0.8 }}
        >
          <div className="form-wrapper">
            {/* Back Button */}
            <motion.button
              className="back-button"
              onClick={handleBack}
              whileHover={{ x: -5, scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              initial={{ x: -20, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ delay: 0.2, duration: 0.3 }}
            >
              <FaArrowLeft /> Back to Login
            </motion.button>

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
              {step === 1 && 'Select Account Type'}
              {step === 2 && 'Reset Password'}
              {step === 3 && 'Password Reset!'}
            </motion.h1>
            <motion.p
              className="form-subtitle"
              initial={{ y: -20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.4, duration: 0.6 }}
            >
              {step === 1 && 'Choose your account type and enter email'}
              {step === 2 && 'Create a new strong password'}
              {step === 3 && 'You can now login with your new password'}
            </motion.p>

            {/* Step 1: Role Selection & Email */}
            {step === 1 && (
              <motion.form
                onSubmit={handleRoleSubmit}
                className="auth-form"
                initial={{ y: 30, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.5, duration: 0.6 }}
              >
                <motion.div
                  className="input-group"
                  initial={{ x: -20, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  transition={{ delay: 0.6, duration: 0.5 }}
                >
                  <div className="input-icon">
                    <FaEnvelope />
                  </div>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="Enter your email address"
                    required
                  />
                </motion.div>

                <div className="role-options" style={{ display: 'flex', flexDirection: 'column', gap: '12px', marginTop: '20px' }}>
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
                        delay: 0.7 + (index * 0.1),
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

                <motion.button
                  type="submit"
                  className="btn-continue"
                  whileHover={{ scale: 1.02, y: -2 }}
                  whileTap={{ scale: 0.98 }}
                  initial={{ y: 20, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 1.2, duration: 0.5 }}
                >
                  Continue →
                </motion.button>
              </motion.form>
            )}

            {/* Step 2: Reset Password */}
            {step === 2 && (
              <motion.form
                onSubmit={handleResetPassword}
                className="auth-form"
                initial={{ y: 30, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.5, duration: 0.6 }}
              >
                <motion.div
                  className="input-group"
                  initial={{ x: -20, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  transition={{ delay: 0.6, duration: 0.5 }}
                >
                  <div className="input-icon">
                    <FaLock />
                  </div>
                  <input
                    type={showPassword ? "text" : "password"}
                    name="newPassword"
                    value={formData.newPassword}
                    onChange={handleChange}
                    placeholder="New Password"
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

                <motion.div
                  className="input-group"
                  initial={{ x: -20, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  transition={{ delay: 0.7, duration: 0.5 }}
                >
                  <div className="input-icon">
                    <FaLock />
                  </div>
                  <input
                    type={showConfirmPassword ? "text" : "password"}
                    name="confirmPassword"
                    value={formData.confirmPassword}
                    onChange={handleChange}
                    placeholder="Confirm New Password"
                    required
                  />
                  <div
                    className="password-toggle"
                    onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                    style={{ cursor: 'pointer', position: 'absolute', right: '15px', color: '#6b7280' }}
                  >
                    {showConfirmPassword ? <FaEyeSlash /> : <FaEye />}
                  </div>
                </motion.div>

                {/* Password strength indicator */}
                <motion.div
                  className="password-strength"
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.8, duration: 0.5 }}
                >
                  <div className="strength-label">Password Strength:</div>
                  <div className="strength-bar">
                    <div 
                      className={`strength-fill ${
                        formData.newPassword.length === 0 ? 'empty' :
                        formData.newPassword.length < 6 ? 'weak' :
                        formData.newPassword.length < 10 ? 'medium' : 'strong'
                      }`}
                      style={{ 
                        width: formData.newPassword.length === 0 ? '0%' :
                          formData.newPassword.length < 6 ? '33%' :
                          formData.newPassword.length < 10 ? '66%' : '100%'
                      }}
                    ></div>
                  </div>
                  <div className="strength-text">
                    {formData.newPassword.length === 0 ? '' :
                     formData.newPassword.length < 6 ? 'Weak (min 6 characters)' :
                     formData.newPassword.length < 10 ? 'Medium' : 'Strong'}
                  </div>
                </motion.div>

                <motion.button
                  type="submit"
                  className="btn-reset-password"
                  disabled={loading || formData.newPassword !== formData.confirmPassword || formData.newPassword.length < 6}
                  whileHover={{ scale: 1.02, y: -2 }}
                  whileTap={{ scale: 0.98 }}
                  initial={{ y: 20, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 0.9, duration: 0.5 }}
                >
                  {loading ? (
                    <motion.span
                      className="loading-spinner"
                      animate={{ rotate: 360 }}
                      transition={{ duration: 0.8, repeat: Infinity, ease: "linear" }}
                    ></motion.span>
                  ) : (
                    '🔐 Reset Password'
                  )}
                </motion.button>
              </motion.form>
            )}

            {/* Step 3: Success */}
            {step === 3 && (
              <motion.div
                className="success-message"
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ delay: 0.3, duration: 0.5 }}
              >
                <motion.div
                  className="success-icon"
                  animate={{ 
                    scale: [1, 1.2, 1],
                    rotate: [0, 360]
                  }}
                  transition={{ 
                    scale: { duration: 0.5 },
                    rotate: { duration: 1, repeat: Infinity, ease: "linear" }
                  }}
                >
                  <FaCheckCircle />
                </motion.div>
                <h3>Password Reset Successful!</h3>
                <p>Redirecting to login...</p>
                <div className="success-actions">
                  <Link to="/login" className="btn-login-now">
                    Login Now
                  </Link>
                </div>
              </motion.div>
            )}

            <div className="form-footer">
              <p>
                Remember your password?{' '}
                <Link to="/login">Back to Login</Link>
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default ForgotPasswordPage;
