import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { innovativeAPI } from '../services/api';
import { useAuth } from '../services/authContext';
import { FaTrophy, FaMedal, FaStar, FaAward } from 'react-icons/fa';
import '../styles/GamificationPage.css';

const GamificationPage = () => {
  const { user } = useAuth();
  const [leaderboard, setLeaderboard] = useState([]);
  const [myScore, setMyScore] = useState(null);
  const [badges, setBadges] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchData = async () => {
      try {
        setError('');
        const [leaderboardRes, badgesRes] = await Promise.all([
          innovativeAPI.getLeaderboard(20),
          innovativeAPI.getBadges()
        ]);

        setLeaderboard(leaderboardRes.data?.data || []);
        setBadges(badgesRes.data?.data || []);

        if (user) {
          const scoreRes = await innovativeAPI.getMyScore();
          setMyScore(scoreRes.data?.data || null);
        }
      } catch (err) {
        console.error('Error fetching gamification data:', err);
        setError('Failed to load gamification data. Please try again later.');
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [user]);

  const getRankIcon = (rank) => {
    if (rank === 1) return <FaTrophy style={{ color: '#FFD700' }} />;
    if (rank === 2) return <FaMedal style={{ color: '#C0C0C0' }} />;
    if (rank === 3) return <FaMedal style={{ color: '#CD7F32' }} />;
    return <FaStar style={{ color: '#9ca3af' }} />;
  };

  if (loading) {
    return <div className="loading"><div className="spinner"></div></div>;
  }

  return (
    <div className="gamification-page">
      <motion.div
        className="gamification-header"
        initial={{ y: -50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
      >
        <h1><FaTrophy /> Civic Champions Leaderboard</h1>
        <p>Compete, Contribute, and Earn Rewards!</p>
      </motion.div>

      {/* My Score Card */}
      {myScore && (
        <motion.div
          className="my-score-card"
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ delay: 0.2 }}
        >
          <div className="score-header">
            <h2>Your Civic Score</h2>
            <div className="badge-display">
              <span className="badge-icon">{myScore.badge.icon}</span>
              <span className="badge-name">{myScore.badge.name}</span>
            </div>
          </div>
          
          <div className="score-stats">
            <div className="stat-item">
              <h3>{myScore.totalScore}</h3>
              <p>Total Points</p>
            </div>
            <div className="stat-item">
              <h3>#{myScore.rank.rank}</h3>
              <p>Global Rank</p>
            </div>
            <div className="stat-item">
              <h3>{myScore.rank.percentile}%</h3>
              <p>Top Percentile</p>
            </div>
            <div className="stat-item">
              <h3>{myScore.breakdown.trustScore.toFixed(0)}%</h3>
              <p>Trust Score</p>
            </div>
          </div>

          <div className="score-breakdown">
            <h4>Points Breakdown</h4>
            <div className="breakdown-grid">
              <div className="breakdown-item">
                <span>Reports Submitted</span>
                <strong>{myScore.breakdown.reportsSubmitted}</strong>
              </div>
              <div className="breakdown-item">
                <span>Verified Reports</span>
                <strong>{myScore.breakdown.verifiedReports}</strong>
              </div>
              <div className="breakdown-item">
                <span>Resolved Issues</span>
                <strong>{myScore.breakdown.resolvedIssues}</strong>
              </div>
              <div className="breakdown-item">
                <span>Upvotes Received</span>
                <strong>{myScore.breakdown.upvotesReceived}</strong>
              </div>
            </div>
          </div>

          {myScore.rewardEligibility && (
            <div className={`reward-status ${myScore.rewardEligibility.eligible ? 'eligible' : 'not-eligible'}`}>
              <FaAward />
              <span>{myScore.rewardEligibility.message}</span>
            </div>
          )}
        </motion.div>
      )}

      {error && <div className="error-message">{error}</div>}

      {/* Badges Section */}
      <section className="badges-section">
        <h2>Achievement Badges</h2>
        <div className="badges-grid">
          {badges.length === 0 && (
            <div className="empty-state">No badges available yet.</div>
          )}
          {badges.map((badge, index) => (
            <motion.div
              key={index}
              className={`badge-card ${myScore && myScore.totalScore >= badge.points ? 'unlocked' : 'locked'}`}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ scale: 1.05 }}
            >
              <div className="badge-icon-large">{badge.icon}</div>
              <h3>{badge.name}</h3>
              <p>{badge.points} points required</p>
              {myScore && myScore.totalScore >= badge.points && (
                <div className="unlocked-badge">✓ Unlocked</div>
              )}
            </motion.div>
          ))}
        </div>
      </section>

      {/* Leaderboard */}
      <section className="leaderboard-section">
        <h2>Top Contributors</h2>
        <div className="leaderboard-table">
          {leaderboard.length === 0 && (
            <div className="empty-state">No leaderboard data yet.</div>
          )}
          {leaderboard.map((entry, index) => (
            <motion.div
              key={entry.userId}
              className={`leaderboard-row ${user && entry.userId === user.id ? 'current-user' : ''}`}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.05 }}
              whileHover={{ scale: 1.02 }}
            >
              <div className="rank">
                {getRankIcon(index + 1)}
                <span className="rank-number">#{index + 1}</span>
              </div>
              
              <div className="user-info">
                <div className="avatar">{entry.name.charAt(0).toUpperCase()}</div>
                <div className="user-details">
                  <h4>{entry.name}</h4>
                  <div className="user-badge">
                    <span>{entry.badge.icon}</span>
                    <span>{entry.badge.name}</span>
                  </div>
                </div>
              </div>

              <div className="score-display">
                <h3>{entry.score}</h3>
                <p>points</p>
              </div>

              <div className="trust-score">
                <div className="trust-bar">
                  <div 
                    className="trust-fill" 
                    style={{ width: `${entry.trustScore}%` }}
                  ></div>
                </div>
                <span>{entry.trustScore.toFixed(0)}% Trust</span>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* How to Earn Points */}
      <section className="earn-points-section">
        <h2>How to Earn Points</h2>
        <div className="points-grid">
          <div className="point-card">
            <h3>+10</h3>
            <p>Report an Issue</p>
          </div>
          <div className="point-card">
            <h3>+25</h3>
            <p>AI Verified Report</p>
          </div>
          <div className="point-card">
            <h3>+50</h3>
            <p>Issue Resolved</p>
          </div>
          <div className="point-card">
            <h3>+5</h3>
            <p>Upvote Received</p>
          </div>
          <div className="point-card">
            <h3>+20</h3>
            <p>Monthly Active</p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default GamificationPage;
