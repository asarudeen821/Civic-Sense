import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { issueAPI, adminAPI } from '../services/api';
import toast from 'react-hot-toast';
import { FaExclamationTriangle, FaCheckCircle, FaClock, FaChartBar } from 'react-icons/fa';

const AdminDashboard = () => {
  const navigate = useNavigate();
  const [issues, setIssues] = useState([]);
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [updatingId, setUpdatingId] = useState(null);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const [issuesRes, statsRes] = await Promise.all([
        issueAPI.getAll({ status: 'Pending,In Progress,Solved,Resolved,Rejected' }),
        adminAPI.getDashboard()
      ]);
      setIssues(issuesRes.data.data);
      setStats(statsRes.data.data.overview);
    } catch (error) {
      toast.error('Failed to load dashboard data');
    } finally {
      setLoading(false);
    }
  };

  const handleStatusUpdate = async (issueId, newStatus) => {
    setUpdatingId(issueId);
    try {
      await issueAPI.updateStatus(issueId, { status: newStatus });
      toast.success(`Status updated to ${newStatus}`);
      fetchData();
    } catch (error) {
      toast.error('Failed to update status');
    } finally {
      setUpdatingId(null);
    }
  };

  if (loading) return <div className="loading">Loading...</div>;

  return (
    <div className="container" style={{ padding: '40px 20px', minHeight: 'calc(100vh - 70px)' }}>
      <motion.div 
        initial={{ y: -50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        style={{ background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)', padding: '30px', borderRadius: '16px', color: 'white', marginBottom: '30px', boxShadow: '0 10px 30px rgba(0,0,0,0.2)' }}
      >
        <h1 style={{ margin: 0, fontSize: '2.5rem' }}>🔐 Admin Dashboard</h1>
        <p style={{ margin: '10px 0 0 0', opacity: 0.9 }}>Manage and monitor all complaints</p>
      </motion.div>

      {stats && (
        <>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '20px', marginBottom: '30px' }}>
            <motion.div 
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: 0.1 }}
              whileHover={{ scale: 1.05, y: -5 }}
              className="card" style={{ textAlign: 'center', background: 'linear-gradient(135deg, #f59e0b 0%, #d97706 100%)', color: 'white', boxShadow: '0 8px 20px rgba(245, 158, 11, 0.3)' }}
            >
              <FaClock size={40} style={{ marginBottom: '10px' }} />
              <h2 style={{ fontSize: '3rem', margin: '10px 0' }}>{stats.pendingIssues || 0}</h2>
              <p style={{ margin: 0, fontSize: '1.1rem' }}>Pending</p>
            </motion.div>
            <motion.div 
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: 0.2 }}
              whileHover={{ scale: 1.05, y: -5 }}
              className="card" style={{ textAlign: 'center', background: 'linear-gradient(135deg, #3b82f6 0%, #2563eb 100%)', color: 'white', boxShadow: '0 8px 20px rgba(59, 130, 246, 0.3)' }}
            >
              <FaChartBar size={40} style={{ marginBottom: '10px' }} />
              <h2 style={{ fontSize: '3rem', margin: '10px 0' }}>{stats.inProgressIssues || 0}</h2>
              <p style={{ margin: 0, fontSize: '1.1rem' }}>In Progress</p>
            </motion.div>
            <motion.div 
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: 0.3 }}
              whileHover={{ scale: 1.05, y: -5 }}
              className="card" style={{ textAlign: 'center', background: 'linear-gradient(135deg, #10b981 0%, #059669 100%)', color: 'white', boxShadow: '0 8px 20px rgba(16, 185, 129, 0.3)' }}
            >
              <FaCheckCircle size={40} style={{ marginBottom: '10px' }} />
              <h2 style={{ fontSize: '3rem', margin: '10px 0' }}>{stats.resolvedIssues || 0}</h2>
              <p style={{ margin: 0, fontSize: '1.1rem' }}>Resolved/Solved</p>
            </motion.div>
            <motion.div 
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: 0.4 }}
              whileHover={{ scale: 1.05, y: -5 }}
              className="card" style={{ textAlign: 'center', background: 'linear-gradient(135deg, #ef4444 0%, #dc2626 100%)', color: 'white', boxShadow: '0 8px 20px rgba(239, 68, 68, 0.3)' }}
            >
              <FaExclamationTriangle size={40} style={{ marginBottom: '10px' }} />
              <h2 style={{ fontSize: '3rem', margin: '10px 0' }}>{stats.criticalIssues || 0}</h2>
              <p style={{ margin: 0, fontSize: '1.1rem' }}>Critical Issues</p>
            </motion.div>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '20px', marginBottom: '30px' }}>
            <div className="card" style={{ textAlign: 'center' }}>
              <h3 style={{ color: '#667eea', marginBottom: '10px' }}>Total Complaints</h3>
              <h1 style={{ fontSize: '3rem', margin: '10px 0', color: '#1f2937' }}>{stats.totalIssues || 0}</h1>
              <p style={{ color: '#6b7280' }}>All time</p>
            </div>
            <div className="card" style={{ textAlign: 'center' }}>
              <h3 style={{ color: '#10b981', marginBottom: '10px' }}>Resolution Rate</h3>
              <h1 style={{ fontSize: '3rem', margin: '10px 0', color: '#1f2937' }}>{stats.totalIssues > 0 ? ((stats.resolvedIssues / stats.totalIssues) * 100).toFixed(1) : 0}%</h1>
              <p style={{ color: '#6b7280' }}>Success rate</p>
            </div>
            <div className="card" style={{ textAlign: 'center' }}>
              <h3 style={{ color: '#f59e0b', marginBottom: '10px' }}>Avg Resolution Time</h3>
              <h1 style={{ fontSize: '2rem', margin: '10px 0', color: '#1f2937' }}>{stats.avgResolutionTime || 'N/A'}</h1>
              <p style={{ color: '#6b7280' }}>Average time</p>
            </div>
            <div className="card" style={{ textAlign: 'center' }}>
              <h3 style={{ color: '#8b5cf6', marginBottom: '10px' }}>Recent Issues</h3>
              <h1 style={{ fontSize: '3rem', margin: '10px 0', color: '#1f2937' }}>{stats.recentIssues || 0}</h1>
              <p style={{ color: '#6b7280' }}>Last 7 days</p>
            </div>
          </div>
        </>
      )}

      <div className="card">
        <h2>Manage Complaints</h2>
        <p style={{ color: '#6b7280', marginBottom: '20px' }}>Update status for reported issues</p>
        
        {issues.length === 0 ? (
          <p>No pending issues</p>
        ) : (
          <div style={{ overflowX: 'auto' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse' }}>
              <thead>
                <tr style={{ background: '#f3f4f6', textAlign: 'left' }}>
                  <th style={{ padding: '12px' }}>Title</th>
                  <th style={{ padding: '12px' }}>Category</th>
                  <th style={{ padding: '12px' }}>Current Status</th>
                  <th style={{ padding: '12px' }}>Priority</th>
                  <th style={{ padding: '12px' }}>Update Status</th>
                  <th style={{ padding: '12px' }}>Actions</th>
                </tr>
              </thead>
              <tbody>
                {issues.map((issue) => (
                  <tr key={issue._id} style={{ borderBottom: '1px solid #e5e7eb' }}>
                    <td style={{ padding: '12px' }}>{issue.title}</td>
                    <td style={{ padding: '12px' }}>{issue.category}</td>
                    <td style={{ padding: '12px' }}>
                      <span className={`status-${issue.status.toLowerCase().replace(' ', '-')}`}>
                        {issue.status}
                      </span>
                    </td>
                    <td style={{ padding: '12px' }}>
                      <span className={`priority-${issue.priority?.level?.toLowerCase()}`}>
                        {issue.priority?.level || 'Minor'}
                      </span>
                    </td>
                    <td style={{ padding: '12px' }}>
                      <select
                        value={issue.status}
                        onChange={(e) => handleStatusUpdate(issue._id, e.target.value)}
                        disabled={updatingId === issue._id}
                        style={{ padding: '8px', borderRadius: '5px', border: '2px solid #667eea' }}
                      >
                        <option value="Pending">Pending</option>
                        <option value="In Progress">In Progress</option>
                        <option value="Solved">Solved</option>
                        <option value="Resolved">Resolved</option>
                        <option value="Rejected">Rejected</option>
                      </select>
                    </td>
                    <td style={{ padding: '12px' }}>
                      <button
                        onClick={() => navigate(`/issues/${issue._id}`)}
                        className="btn btn-secondary"
                        style={{ padding: '8px 16px', fontSize: '14px' }}
                      >
                        View Details
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};

export default AdminDashboard;
