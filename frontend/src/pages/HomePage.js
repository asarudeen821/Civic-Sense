import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FaMapMarkedAlt, FaBrain, FaChartLine, FaMobileAlt, FaPhone, FaAmbulance, FaFireExtinguisher, FaShieldAlt, FaMoon, FaSun, FaExclamationCircle, FaChartBar, FaInfoCircle, FaFileAlt } from 'react-icons/fa';
import QRCode from 'qrcode.react';
import '../styles/HomePage.css';

const HomePage = () => {
  const appUrl = window.location.origin;
  const [darkMode, setDarkMode] = useState(false);
  const [showEmergency, setShowEmergency] = useState(false);

  useEffect(() => {
    const savedMode = localStorage.getItem('darkMode') === 'true';
    setDarkMode(savedMode);
    if (savedMode) {
      document.body.classList.add('dark-mode');
    }
  }, []);

  const toggleDarkMode = () => {
    const newMode = !darkMode;
    setDarkMode(newMode);
    localStorage.setItem('darkMode', newMode);
    document.body.classList.toggle('dark-mode');
  };

  const emergencyContacts = [
    { name: 'Police', number: '100', icon: <FaShieldAlt />, color: '#3b82f6' },
    { name: 'Fire Service', number: '101', icon: <FaFireExtinguisher />, color: '#ef4444' },
    { name: 'Ambulance', number: '108', icon: <FaAmbulance />, color: '#10b981' },
    { name: 'Quick Response', number: '8056694908', icon: <FaPhone />, color: '#8b5cf6' },
    { name: 'Disaster Management', number: '1078', icon: <FaPhone />, color: '#f59e0b' }
  ];

  const governmentContacts = [
    { dept: 'Municipal Corporation', number: '1800-425-1234' },
    { dept: 'Public Works Department', number: '1800-425-5678' },
    { dept: 'Water Supply Board', number: '1800-425-9012' },
    { dept: 'Electricity Board', number: '1800-425-3456' },
    { dept: 'Road Maintenance', number: '1800-425-7890' },
    { dept: 'Sanitation Department', number: '1800-425-2468' }
  ];

  const quickActions = [
    { 
      title: 'View Map', 
      icon: <FaMapMarkedAlt />, 
      link: '/map', 
      color: '#3b82f6',
      description: 'Interactive issue map'
    },
    { 
      title: 'Travel Mode', 
      icon: <FaMobileAlt />, 
      link: '/travel-map', 
      color: '#8b5cf6',
      description: 'GPS road alerts'
    },
    { 
      title: 'Report Issue', 
      icon: <FaExclamationCircle />, 
      link: '/report', 
      color: '#ef4444',
      description: 'Report civic problems'
    },
    { 
      title: 'Frequency Analysis', 
      icon: <FaChartLine />, 
      link: '/analytics', 
      color: '#10b981',
      description: 'View problem patterns'
    },
    { 
      title: 'Dashboard', 
      icon: <FaChartBar />, 
      link: '/dashboard', 
      color: '#f59e0b',
      description: 'Your personal dashboard'
    }
  ];

  const menuItems = [
    { title: 'Dashboard', icon: <FaChartBar />, link: '/dashboard' },
    { title: 'About Application', icon: <FaInfoCircle />, link: '/about' },
    { title: 'View Map', icon: <FaMapMarkedAlt />, link: '/map' },
    { title: 'Issue Map', icon: <FaMapMarkedAlt />, link: '/map' },
    { title: 'AI Analysis', icon: <FaBrain />, link: '/analytics' },
    { title: 'Problem Detection', icon: <FaExclamationCircle />, link: '/analytics' },
    { title: 'Reports', icon: <FaFileAlt />, link: '/dashboard' }
  ];

  return (
    <div className={`home-page ${darkMode ? 'dark' : ''}`}>
      {/* Dark Mode Toggle */}
      <motion.button
        className="dark-mode-toggle"
        onClick={toggleDarkMode}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
      >
        {darkMode ? <FaSun /> : <FaMoon />}
      </motion.button>

      {/* Emergency Button */}
      <motion.button
        className="emergency-button"
        onClick={() => setShowEmergency(!showEmergency)}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
      >
        🚨 EMERGENCY
      </motion.button>

      {/* Emergency Contacts Panel */}
      {showEmergency && (
        <motion.div
          className="emergency-panel"
          initial={{ y: 100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 100, opacity: 0 }}
        >
          <div className="emergency-header">
            <h3>Emergency Contacts</h3>
            <button onClick={() => setShowEmergency(false)}>✕</button>
          </div>
          <div className="emergency-grid">
            {emergencyContacts.map((contact, index) => (
              <motion.a
                key={index}
                href={`tel:${contact.number}`}
                className="emergency-card"
                style={{ borderLeftColor: contact.color }}
                whileHover={{ scale: 1.05 }}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.1 }}
              >
                <div className="emergency-icon" style={{ color: contact.color }}>
                  {contact.icon}
                </div>
                <div>
                  <h4>{contact.name}</h4>
                  <p className="emergency-number">{contact.number}</p>
                </div>
              </motion.a>
            ))}
          </div>
          <div className="govt-contacts">
            <h4>Government Helplines</h4>
            {governmentContacts.map((contact, index) => (
              <div key={index} className="govt-contact-item">
                <span>{contact.dept}</span>
                <a href={`tel:${contact.number}`}>{contact.number}</a>
              </div>
            ))}
          </div>
        </motion.div>
      )}

      {/* Hero Section */}
      <motion.section
        className="hero-section"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8 }}
      >
        <div className="hero-content">
          <motion.h1
            initial={{ y: -50, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.2, duration: 0.8 }}
          >
            Civic Sense
          </motion.h1>
          <motion.p
            className="hero-subtitle"
            initial={{ y: -30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.4, duration: 0.8 }}
          >
            AI-Powered Civic Problem Detection & Resolution
          </motion.p>
          <motion.p
            className="hero-description"
            initial={{ y: -20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.6, duration: 0.8 }}
          >
            Smart NLP Analysis • Real-time Tracking • Multi-User Dashboard
          </motion.p>
          <motion.div
            className="hero-buttons"
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.8, duration: 0.8 }}
          >
            <Link to="/register" className="btn btn-primary">Get Started</Link>
            <Link to="/map" className="btn btn-secondary">View Map</Link>
          </motion.div>
        </div>

        <motion.div 
          className="hero-animation"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 1, duration: 1 }}
        >
          <motion.div 
            className="city-illustration"
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
          >
            <div className="building building-1">
              <div className="window"></div>
              <div className="window"></div>
              <div className="window"></div>
            </div>
            <div className="building building-2">
              <div className="window"></div>
              <div className="window"></div>
            </div>
            <div className="building building-3">
              <div className="window"></div>
              <div className="window"></div>
              <div className="window"></div>
              <div className="window"></div>
            </div>
            <div className="building building-4">
              <div className="window"></div>
              <div className="window"></div>
            </div>
          </motion.div>
          <motion.div className="floating-icon icon-1" animate={{ y: [0, -20, 0], rotate: [0, 10, 0] }} transition={{ duration: 4, repeat: Infinity }}>🏙️</motion.div>
          <motion.div className="floating-icon icon-2" animate={{ y: [0, -15, 0], rotate: [0, -10, 0] }} transition={{ duration: 3.5, repeat: Infinity, delay: 0.5 }}>🚧</motion.div>
          <motion.div className="floating-icon icon-3" animate={{ y: [0, -25, 0], rotate: [0, 15, 0] }} transition={{ duration: 4.5, repeat: Infinity, delay: 1 }}>💡</motion.div>
          <motion.div className="floating-icon icon-4" animate={{ y: [0, -18, 0], rotate: [0, -15, 0] }} transition={{ duration: 3.8, repeat: Infinity, delay: 1.5 }}>🗑️</motion.div>
        </motion.div>
      </motion.section>

      {/* Quick Actions with Iconic Buttons */}
      <section className="quick-actions-section">
        <h2>Quick Access</h2>
        <div className="quick-actions-grid">
          {quickActions.map((action, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ delay: index * 0.1 }}
              viewport={{ once: true }}
            >
              <Link to={action.link} className="quick-action-card">
                <motion.div 
                  className="action-icon"
                  style={{ background: action.color }}
                  whileHover={{ scale: 1.1, rotate: 360 }}
                  transition={{ duration: 0.5 }}
                >
                  {action.icon}
                </motion.div>
                <h3>{action.title}</h3>
                <p>{action.description}</p>
              </Link>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Feature Menu */}
      <section className="feature-menu-section">
        <h2>Explore Features</h2>
        <div className="feature-menu-grid">
          {menuItems.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.05 }}
              viewport={{ once: true }}
            >
              <Link to={item.link} className="menu-item">
                <div className="menu-icon">{item.icon}</div>
                <span>{item.title}</span>
                <div className="menu-arrow">→</div>
              </Link>
            </motion.div>
          ))}
        </div>
      </section>

      {/* User Roles Section */}
      <section className="roles-section">
        <h2>Three User Types</h2>
        <div className="roles-grid">
          <motion.div
            className="role-card citizen"
            whileHover={{ scale: 1.05, rotateY: 5 }}
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <div className="role-icon">👤</div>
            <h3>Citizen</h3>
            <p>Report civic issues, track status, and contribute to community improvement</p>
            <ul>
              <li>Report problems with photos</li>
              <li>Track issue resolution</li>
              <li>Upvote important issues</li>
            </ul>
          </motion.div>

          <motion.div
            className="role-card staff"
            whileHover={{ scale: 1.05, rotateY: 5 }}
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
          >
            <div className="role-icon">👷</div>
            <h3>Staff</h3>
            <p>View assigned issues, update status, and resolve problems efficiently</p>
            <ul>
              <li>View assigned tasks</li>
              <li>Update issue status</li>
              <li>Access problem locations</li>
            </ul>
          </motion.div>

          <motion.div
            className="role-card admin"
            whileHover={{ scale: 1.05, rotateY: 5 }}
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4 }}
          >
            <div className="role-icon">👨💼</div>
            <h3>Admin</h3>
            <p>Complete oversight with analytics, user management, and system control</p>
            <ul>
              <li>Dashboard analytics</li>
              <li>Assign issues to staff</li>
              <li>View heatmaps & graphs</li>
            </ul>
          </motion.div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="about-section">
        <motion.div
          className="about-content"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <h2>About Civic Sense</h2>
          <div className="about-grid">
            <div className="about-card">
              <FaBrain className="about-icon" />
              <h3>AI-Powered</h3>
              <p>Uses Natural Language Processing to automatically categorize and prioritize civic issues into Minor, Major, and Critical levels.</p>
            </div>
            <div className="about-card">
              <FaMapMarkedAlt className="about-icon" />
              <h3>Real-Time Tracking</h3>
              <p>Track issues on interactive maps with live updates. See problem concentration through heatmaps and frequency analysis.</p>
            </div>
            <div className="about-card">
              <FaChartLine className="about-icon" />
              <h3>Smart Analytics</h3>
              <p>View bar graphs, pie charts, and trend analysis. Get AI-powered recommendations for resource allocation.</p>
            </div>
          </div>
        </motion.div>
      </section>

      {/* QR Code Section */}
      <section className="qr-section">
        <motion.div
          className="qr-container"
          initial={{ opacity: 0, scale: 0.8 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <h2>Access on Mobile</h2>
          <p>Scan this QR code to access Civic Sense on your mobile device</p>
          <div className="qr-code-wrapper">
            <QRCode
              value={appUrl}
              size={200}
              level="H"
              includeMargin={true}
              fgColor="#2563eb"
            />
          </div>
          <p className="qr-url">{appUrl}</p>
        </motion.div>
      </section>

      {/* Stats Section */}
      <section className="stats-section">
        <div className="stats-grid">
          <motion.div
            className="stat-card"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
          >
            <h3>1000+</h3>
            <p>Issues Resolved</p>
          </motion.div>
          <motion.div
            className="stat-card"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ delay: 0.2, duration: 0.5 }}
            viewport={{ once: true }}
          >
            <h3>5000+</h3>
            <p>Active Citizens</p>
          </motion.div>
          <motion.div
            className="stat-card"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ delay: 0.4, duration: 0.5 }}
            viewport={{ once: true }}
          >
            <h3>95%</h3>
            <p>Resolution Rate</p>
          </motion.div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="cta-section">
        <motion.div
          className="cta-content"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <h2>Ready to Make a Difference?</h2>
          <p>Join thousands of citizens working together to improve our communities</p>
          <Link to="/register" className="btn btn-large">Join Now</Link>
        </motion.div>
      </section>
    </div>
  );
};

export default HomePage;
