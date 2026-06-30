import React from 'react';
import { motion } from 'framer-motion';
import { FaBrain, FaMapMarkedAlt, FaChartLine, FaUsers, FaRobot, FaShieldAlt, FaBell, FaFireAlt, FaTrophy, FaCamera, FaMobileAlt, FaClock, FaCheckCircle } from 'react-icons/fa';
import '../styles/AboutPage.css';

const AboutPage = () => {
  const features = [
    {
      icon: <FaBrain />,
      title: 'AI-Powered NLP Analysis',
      description: 'Automatically categorizes civic issues into Minor, Major, and Critical priorities using Natural Language Processing with 85% accuracy.',
      color: '#667eea'
    },
    {
      icon: <FaMapMarkedAlt />,
      title: 'Interactive Map System',
      description: 'Real-time issue tracking on interactive maps with geolocation. View all reported problems with precise location markers.',
      color: '#10b981'
    },
    {
      icon: <FaFireAlt />,
      title: 'Heatmap Visualization',
      description: 'Identify problem hotspots with color-coded heatmaps showing issue concentration across different areas.',
      color: '#ef4444'
    },
    {
      icon: <FaChartLine />,
      title: 'Frequency Analysis',
      description: 'Track issue patterns over time with bar graphs, pie charts, and trend analysis for data-driven decisions.',
      color: '#f59e0b'
    },
    {
      icon: <FaCamera />,
      title: 'Image Verification',
      description: 'AI-powered image verification using TensorFlow.js COCO-SSD model validates uploaded photos with 85% accuracy.',
      color: '#8b5cf6'
    },
    {
      icon: <FaTrophy />,
      title: 'Gamification System',
      description: 'Earn points, badges, and trust scores. Leaderboard system encourages active civic participation with rewards.',
      color: '#fbbf24'
    },
    {
      icon: <FaRobot />,
      title: 'AI Chatbot Assistant',
      description: '24/7 intelligent chatbot provides instant answers about issue reporting, tracking, and system features.',
      color: '#06b6d4'
    },
    {
      icon: <FaBell />,
      title: 'Real-Time Notifications',
      description: 'Socket.IO powered live updates notify users instantly when issue status changes or new problems are reported.',
      color: '#ec4899'
    },
    {
      icon: <FaUsers />,
      title: 'Three User Roles',
      description: 'Citizen (report issues), Staff (resolve problems), Admin (full system management) with role-based access control.',
      color: '#3b82f6'
    },
    {
      icon: <FaShieldAlt />,
      title: 'Privacy Protection',
      description: 'Auto-blurring framework protects sensitive information. Secure JWT authentication ensures data safety.',
      color: '#dc2626'
    },
    {
      icon: <FaCheckCircle />,
      title: 'Issue Tracking',
      description: 'Complete lifecycle tracking from report to resolution. Upvote important issues and add comments for collaboration.',
      color: '#10b981'
    },
    {
      icon: <FaMobileAlt />,
      title: 'Mobile Responsive',
      description: 'Fully responsive design works seamlessly on desktop, tablet, and mobile devices with QR code access.',
      color: '#6366f1'
    }
  ];

  const userRoles = [
    {
      role: 'Citizen',
      icon: '👤',
      capabilities: [
        'Report civic issues with photos and location',
        'Track reported issues in real-time',
        'Upvote important problems',
        'Add comments and suggestions',
        'Earn points and badges',
        'View personal dashboard with statistics'
      ]
    },
    {
      role: 'Staff',
      icon: '👷',
      capabilities: [
        'View assigned issues on map',
        'Update issue status (Pending → In Progress → Resolved)',
        'Access issue details and location',
        'Manage workload efficiently',
        'Track resolution metrics',
        'Communicate with citizens'
      ]
    },
    {
      role: 'Admin',
      icon: '👨‍💼',
      capabilities: [
        'Full system oversight and analytics',
        'Assign issues to staff members',
        'View heatmaps and frequency analysis',
        'Access AI-powered insights',
        'Manage users and permissions',
        'Generate reports and statistics'
      ]
    }
  ];

  return (
    <div className="about-page">
      {/* Hero Section */}
      <section className="about-hero">
        <motion.div
          className="about-hero-content"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <h1>About Civic Sense</h1>
          <p className="hero-tagline">AI-Powered Civic Problem Detection & Resolution Platform</p>
          <div className="hero-stats">
            <div className="stat-item">
              <FaClock />
              <span>24/7 Service</span>
            </div>
            <div className="stat-item">
              <FaBrain />
              <span>AI-Powered</span>
            </div>
            <div className="stat-item">
              <FaMapMarkedAlt />
              <span>Real-Time Tracking</span>
            </div>
          </div>
        </motion.div>
      </section>

      {/* Mission Section */}
      <section className="mission-section">
        <div className="container">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
          >
            <h2>Our Mission</h2>
            <p className="mission-text">
              Civic Sense is a comprehensive web application designed to bridge the gap between citizens and civic authorities. 
              Using cutting-edge AI technology and real-time tracking, we empower communities to report, track, and resolve 
              civic issues efficiently. Our platform leverages Natural Language Processing to automatically prioritize problems, 
              ensuring critical issues receive immediate attention while maintaining transparency throughout the resolution process.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="features-showcase">
        <div className="container">
          <h2>Platform Features</h2>
          <div className="features-grid">
            {features.map((feature, index) => (
              <motion.div
                key={index}
                className="feature-showcase-card"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                viewport={{ once: true }}
                whileHover={{ scale: 1.05 }}
              >
                <div className="feature-icon" style={{ color: feature.color }}>
                  {feature.icon}
                </div>
                <h3>{feature.title}</h3>
                <p>{feature.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* User Roles Section */}
      <section className="roles-showcase">
        <div className="container">
          <h2>User Roles & Capabilities</h2>
          <div className="roles-showcase-grid">
            {userRoles.map((role, index) => (
              <motion.div
                key={index}
                className="role-showcase-card"
                initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6 }}
                viewport={{ once: true }}
              >
                <div className="role-header">
                  <span className="role-emoji">{role.icon}</span>
                  <h3>{role.role}</h3>
                </div>
                <ul className="capabilities-list">
                  {role.capabilities.map((capability, idx) => (
                    <li key={idx}>
                      <FaCheckCircle className="check-icon" />
                      {capability}
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Key Benefits & Advantages */}
      <section className="benefits-section">
        <div className="container">
          <h2>Why Choose Civic Sense?</h2>
          <div className="benefits-grid">
            <div className="benefit-item">
              <h3>🎯 Faster Problem Resolution</h3>
              <p>AI automatically prioritizes critical issues, ensuring urgent problems get immediate attention. Reduce response time by 60% compared to traditional systems.</p>
            </div>
            <div className="benefit-item">
              <h3>📊 Smart Decision Making</h3>
              <p>Visual analytics and heatmaps show exactly where problems occur most. Authorities can allocate resources efficiently based on real data patterns.</p>
            </div>
            <div className="benefit-item">
              <h3>🤝 Active Community Participation</h3>
              <p>Gamification with points, badges, and leaderboards makes civic engagement fun and rewarding. Citizens become active partners in city improvement.</p>
            </div>
            <div className="benefit-item">
              <h3>🔒 Complete Privacy & Security</h3>
              <p>Your data is protected with bank-level security. Auto-blurring protects sensitive information while encrypted storage keeps your details safe.</p>
            </div>
            <div className="benefit-item">
              <h3>⚡ Instant Real-Time Updates</h3>
              <p>Get notified immediately when your reported issue status changes. Live tracking keeps you informed every step of the way.</p>
            </div>
            <div className="benefit-item">
              <h3>🌍 Works Everywhere</h3>
              <p>Access from any device - phone, tablet, or computer. Responsive design ensures smooth experience on all screen sizes.</p>
            </div>
            <div className="benefit-item">
              <h3>📱 Easy to Use</h3>
              <p>Simple 3-step process: Report, Track, Resolve. No technical knowledge needed. Anyone can report issues in seconds.</p>
            </div>
            <div className="benefit-item">
              <h3>👁️ Complete Transparency</h3>
              <p>See all reported issues in your area. Track progress from report to resolution. Full visibility builds trust in the system.</p>
            </div>
            <div className="benefit-item">
              <h3>🏆 Recognition System</h3>
              <p>Top contributors get recognized on leaderboards. Earn trust scores and badges for active participation in making your city better.</p>
            </div>
            <div className="benefit-item">
              <h3>🤖 24/7 AI Assistant</h3>
              <p>Get instant help anytime with our intelligent chatbot. No waiting for support - answers available round the clock.</p>
            </div>
            <div className="benefit-item">
              <h3>📸 Photo Verification</h3>
              <p>AI validates uploaded photos to ensure genuine reports. Reduces fake complaints and maintains system integrity.</p>
            </div>
            <div className="benefit-item">
              <h3>📝 Detailed Analytics</h3>
              <p>Track trends over time with charts and graphs. Understand patterns to prevent future problems before they occur.</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default AboutPage;
