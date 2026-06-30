import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../services/authContext';
import { motion, AnimatePresence } from 'framer-motion';
import { FaUser, FaSignOutAlt, FaChartBar, FaMapMarkedAlt, FaBrain, FaExclamationCircle, FaTrophy, FaChartLine, FaFireAlt } from 'react-icons/fa';
import '../../styles/Navbar.css';

const Navbar = () => {
  const { user, isAuthenticated, logout } = useAuth();
  const navigate = useNavigate();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [dashboardMenuOpen, setDashboardMenuOpen] = useState(false);

  const handleLogout = () => {
    logout();
    navigate('/');
    setMobileMenuOpen(false);
  };

  const toggleMobileMenu = () => {
    setMobileMenuOpen(!mobileMenuOpen);
  };

  const dashboardMenuItems = [
    { 
      label: 'My Dashboard', 
      icon: <FaChartBar />, 
      link: '/dashboard',
      description: 'Personal overview'
    },
    { 
      label: 'View Map', 
      icon: <FaMapMarkedAlt />, 
      link: '/map',
      description: 'Interactive issue map'
    },
    { 
      label: 'Heatmap', 
      icon: <FaFireAlt />, 
      link: '/analytics',
      description: 'Problem concentration'
    },
    { 
      label: 'AI Analysis', 
      icon: <FaBrain />, 
      link: '/analytics',
      description: 'Smart insights'
    },
    { 
      label: 'Frequency Analysis', 
      icon: <FaChartLine />, 
      link: '/analytics',
      description: 'Pattern detection'
    },
    { 
      label: 'Leaderboard', 
      icon: <FaTrophy />, 
      link: '/leaderboard',
      description: 'Top contributors'
    }
  ];

  return (
    <nav className="navbar">
      <div className="navbar-container">
        {/* Hamburger Menu - Left Corner */}
        <button className="hamburger-menu" onClick={toggleMobileMenu}>
          <span className="hamburger-line"></span>
          <span className="hamburger-line"></span>
          <span className="hamburger-line"></span>
        </button>

        <Link to="/" className="navbar-logo">
          <span className="logo-icon">🏙️</span>
          Civic Sense
        </Link>

        <div className={`navbar-menu ${mobileMenuOpen ? 'active' : ''}`}>
          <Link to="/" className="nav-link" onClick={() => setMobileMenuOpen(false)}>
            Home
          </Link>
          <Link to="/about" className="nav-link" onClick={() => setMobileMenuOpen(false)}>
            About
          </Link>
          <Link to="/travel-map" className="nav-link" onClick={() => setMobileMenuOpen(false)}>
            🚗 Travel Mode
          </Link>

          {isAuthenticated ? (
            <>
              {/* Dashboard Dropdown */}
              <div 
                className="nav-dropdown"
                onMouseEnter={() => setDashboardMenuOpen(true)}
                onMouseLeave={() => setDashboardMenuOpen(false)}
              >
                <button className="nav-link dropdown-trigger">
                  Dashboard <span className="dropdown-arrow">▼</span>
                </button>
                
                <AnimatePresence>
                  {dashboardMenuOpen && (
                    <motion.div
                      className="dropdown-menu"
                      initial={{ opacity: 0, y: -10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      transition={{ duration: 0.2 }}
                    >
                      {dashboardMenuItems.map((item, index) => (
                        <Link
                          key={index}
                          to={item.link}
                          className="dropdown-item"
                          onClick={() => {
                            setDashboardMenuOpen(false);
                            setMobileMenuOpen(false);
                          }}
                        >
                          <div className="dropdown-icon">{item.icon}</div>
                          <div className="dropdown-content">
                            <span className="dropdown-label">{item.label}</span>
                            <span className="dropdown-description">{item.description}</span>
                          </div>
                        </Link>
                      ))}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              <Link to="/report" className="nav-link" onClick={() => setMobileMenuOpen(false)}>
                <FaExclamationCircle /> Report Issue
              </Link>

              <Link to="/analytics" className="nav-link" onClick={() => setMobileMenuOpen(false)}>
                <FaChartLine /> Frequency Analysis
              </Link>

              {(user?.role === 'admin' || user?.role === 'staff') && (
                <Link to="/admin" className="nav-link" onClick={() => setMobileMenuOpen(false)}>
                  Admin Panel
                </Link>
              )}

              <div className="nav-user">
                <Link to="/profile" className="nav-link user-link" onClick={() => setMobileMenuOpen(false)}>
                  <FaUser /> {user?.name}
                </Link>
                <button onClick={handleLogout} className="nav-link logout-btn">
                  <FaSignOutAlt /> Logout
                </button>
              </div>
            </>
          ) : (
            <div className="nav-auth">
              <Link to="/login" className="nav-link" onClick={() => setMobileMenuOpen(false)}>
                Login
              </Link>
              <Link to="/register" className="btn btn-primary btn-sm" onClick={() => setMobileMenuOpen(false)}>
                Register
              </Link>
            </div>
          )}
        </div>


      </div>
    </nav>
  );
};

export default Navbar;
