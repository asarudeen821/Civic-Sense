import React, { useState, useEffect, useCallback } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useAuth } from '../services/authContext';
import { issueAPI } from '../services/api';
import toast from 'react-hot-toast';
import { FaPlus } from 'react-icons/fa';
import '../styles/Dashboard.css';

const DashboardPage = () => {
  const { user } = useAuth();
  const [myIssues, setMyIssues] = useState([]);
  const [loading, setLoading] = useState(true);
  const [stats, setStats] = useState({
    total: 0,
    pending: 0,
    inProgress: 0,
    resolved: 0
  });

  const fetchMyIssues = useCallback(async () => {
    try {
      const response = await issueAPI.getAll({ status: 'Pending,In Progress,Solved,Resolved,Rejected' });
      const userIssues = response.data.data.filter(
        issue => issue.reportedBy._id === user.id
      );
      setMyIssues(userIssues);

      setStats({
        total: userIssues.length,
        pending: userIssues.filter(i => i.status === 'Pending').length,
        inProgress: userIssues.filter(i => i.status === 'In Progress').length,
        resolved: userIssues.filter(i => i.status === 'Resolved' || i.status === 'Solved').length
      });
    } catch (error) {
      console.error('Error fetching issues:', error);
    } finally {
      setLoading(false);
    }
  }, [user]);

  useEffect(() => {
    fetchMyIssues();
  }, [fetchMyIssues]);

  // Listen for real-time updates
  useEffect(() => {
    const socket = window.io ? window.io() : null;
    if (socket) {
      socket.on('issueUpdated', (updatedIssue) => {
        if (updatedIssue.reportedBy._id === user.id || updatedIssue.reportedBy === user.id) {
          fetchMyIssues();
          toast.success(`Issue "${updatedIssue.title}" status updated to ${updatedIssue.status}`);
        }
      });

      socket.on('notification', (data) => {
        if (data.userId === user.id) {
          toast.info(data.message);
        }
      });

      return () => {
        socket.off('issueUpdated');
        socket.off('notification');
      };
    }
  }, [user, fetchMyIssues]);


  return (
    <div className="dashboard-page">
      <motion.div
        className="dashboard-header"
        initial={{ y: -50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
      >
        <h1>Welcome, {user?.name}!</h1>
        <Link to="/report" className="btn btn-primary">
          <FaPlus /> Report New Issue
        </Link>
      </motion.div>

      <div className="stats-grid">
        <motion.div
          className="stat-card"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.1 }}
        >
          <h3>{stats.total}</h3>
          <p>Total Issues</p>
        </motion.div>
        <motion.div
          className="stat-card warning"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.2 }}
        >
          <h3>{stats.pending}</h3>
          <p>Pending</p>
        </motion.div>
        <motion.div
          className="stat-card info"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.3 }}
        >
          <h3>{stats.inProgress}</h3>
          <p>In Progress</p>
        </motion.div>
        <motion.div
          className="stat-card success"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.4 }}
        >
          <h3>{stats.resolved}</h3>
          <p>Resolved</p>
        </motion.div>
      </div>

      <div className="dashboard-content">
        <h2>My Reported Issues</h2>
        {loading ? (
          <div className="loading">Loading...</div>
        ) : myIssues.length === 0 ? (
          <div className="empty-state">
            <p>You haven't reported any issues yet.</p>
            <Link to="/report" className="btn btn-primary">
              Report Your First Issue
            </Link>
          </div>
        ) : (
          <div className="issues-grid">
            {myIssues.map((issue) => (
              <motion.div
                key={issue._id}
                className="issue-card"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                whileHover={{ scale: 1.02 }}
              >
                <div className="issue-header">
                  <h3>{issue.title}</h3>
                  <span className={`status-badge status-${issue.status.toLowerCase().replace(' ', '-')}`}>
                    {issue.status}
                  </span>
                </div>
                <p className="issue-category">{issue.category}</p>
                <p className="issue-description">{issue.description.substring(0, 100)}...</p>
                <div className="issue-footer">
                  <span className={`priority-badge priority-${issue.priority.level.toLowerCase()}`}>
                    {issue.priority.level} Priority
                  </span>
                  <Link to={`/issues/${issue._id}`} className="view-link">
                    View Details →
                  </Link>
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default DashboardPage;
