import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { issueAPI } from '../services/api';
import toast from 'react-hot-toast';
import { FaCheckCircle, FaTimes, FaClock, FaTag } from 'react-icons/fa';
import '../styles/StaffDashboard.css';

const StaffDashboard = () => {
  const navigate = useNavigate();
  const [issues, setIssues] = useState([]);
  const [loading, setLoading] = useState(true);
  const [updatingId, setUpdatingId] = useState(null);

  useEffect(() => {
    fetchIssues();
  }, []);

  const fetchIssues = async () => {
    try {
      const response = await issueAPI.getAll({ status: 'Pending,In Progress' });
      setIssues(response.data.data);
    } catch (error) {
      toast.error('Failed to load issues');
    } finally {
      setLoading(false);
    }
  };

  const handleMarkResolved = async (issueId) => {
    setUpdatingId(issueId);
    try {
      await issueAPI.updateStatus(issueId, { 
        status: 'Resolved',
        message: 'Issue marked as resolved by staff'
      });
      toast.success('Issue marked as resolved');
      fetchIssues();
    } catch (error) {
      toast.error('Failed to update status');
    } finally {
      setUpdatingId(null);
    }
  };

  const handleMarkNotResolved = async (issueId) => {
    setUpdatingId(issueId);
    try {
      await issueAPI.updateStatus(issueId, { 
        status: 'In Progress',
        message: 'Issue marked as not resolved by staff'
      });
      toast.success('Issue marked as not resolved');
      fetchIssues();
    } catch (error) {
      toast.error('Failed to update status');
    } finally {
      setUpdatingId(null);
    }
  };

  if (loading) return <div className="loading">Loading...</div>;

  return (
    <div className="container" style={{ padding: '40px 20px' }}>
      <div style={{ background: 'linear-gradient(135deg, #3b82f6 0%, #2563eb 100%)', padding: '30px', borderRadius: '12px', color: 'white', marginBottom: '30px' }}>
        <h1 style={{ margin: 0 }}>👷 Staff Dashboard</h1>
        <p style={{ margin: '10px 0 0 0', opacity: 0.9 }}>View and resolve reported issues</p>
      </div>

      <div className="card">
        <h2>Reported Issues</h2>
        <p style={{ color: '#6b7280', marginBottom: '20px' }}>Mark issues as resolved or not resolved</p>
        
        {issues.length === 0 ? (
          <p>No pending issues</p>
        ) : (
          <div style={{ overflowX: 'auto' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse' }}>
              <thead>
                <tr style={{ background: '#f3f4f6', textAlign: 'left' }}>
                  <th style={{ padding: '12px' }}>Title</th>
                  <th style={{ padding: '12px' }}>Category</th>
                  <th style={{ padding: '12px' }}>Location</th>
                  <th style={{ padding: '12px' }}>Status</th>
                  <th style={{ padding: '12px' }}>Priority</th>
                  <th style={{ padding: '12px' }}>Actions</th>
                </tr>
              </thead>
              <tbody>
                {issues.map((issue) => (
                  <tr key={issue._id} style={{ borderBottom: '1px solid #e5e7eb' }}>
                    <td style={{ padding: '12px' }}>{issue.title}</td>
                    <td style={{ padding: '12px' }}>{issue.category}</td>
                    <td style={{ padding: '12px', fontSize: '0.9rem' }}>{issue.location?.address || 'N/A'}</td>
                    <td style={{ padding: '12px' }}>
                      <span className={`status-pill status-${issue.status.toLowerCase().replace(' ', '-')}`}>
                        <FaClock /> {issue.status}
                      </span>
                    </td>
                    <td style={{ padding: '12px' }}>
                      <span className={`priority-pill priority-${issue.priority?.level?.toLowerCase()}`}>
                        <FaTag /> {issue.priority?.level || 'Minor'}
                      </span>
                    </td>
                    <td style={{ padding: '12px' }}>
                      <div style={{ display: 'flex', gap: '10px' }}>
                        <button
                          onClick={() => handleMarkResolved(issue._id)}
                          disabled={updatingId === issue._id}
                          className="btn btn-primary"
                          style={{ 
                            padding: '8px 16px', 
                            fontSize: '14px',
                            background: '#10b981',
                            display: 'flex',
                            alignItems: 'center',
                            gap: '5px'
                          }}
                        >
                          <FaCheckCircle /> Solved
                        </button>
                        <button
                          onClick={() => handleMarkNotResolved(issue._id)}
                          disabled={updatingId === issue._id}
                          className="btn btn-secondary"
                          style={{ 
                            padding: '8px 16px', 
                            fontSize: '14px',
                            background: '#ef4444',
                            color: 'white',
                            display: 'flex',
                            alignItems: 'center',
                            gap: '5px'
                          }}
                        >
                          <FaTimes /> Not Solved
                        </button>
                        <button
                          onClick={() => navigate(`/issues/${issue._id}`)}
                          className="btn btn-secondary"
                          style={{ padding: '8px 16px', fontSize: '14px' }}
                        >
                          View
                        </button>
                      </div>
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

export default StaffDashboard;
