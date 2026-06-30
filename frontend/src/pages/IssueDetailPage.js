import React, { useState, useEffect, useCallback } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { issueAPI } from '../services/api';
import { useAuth } from '../services/authContext';
import toast from 'react-hot-toast';
import { FaMapMarkerAlt, FaClock, FaUser } from 'react-icons/fa';

const IssueDetailPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { isAdmin } = useAuth();
  const [issue, setIssue] = useState(null);
  const [loading, setLoading] = useState(true);
  const [updating, setUpdating] = useState(false);
  const [newStatus, setNewStatus] = useState('');
  const [statusMessage, setStatusMessage] = useState('');

  const fetchIssue = useCallback(async () => {
    try {
      const response = await issueAPI.getById(id);
      setIssue(response.data.data);
      setNewStatus(response.data.data.status);
    } catch (error) {
      toast.error('Failed to load issue');
      navigate('/dashboard');
    } finally {
      setLoading(false);
    }
  }, [id, navigate]);

  useEffect(() => {
    fetchIssue();
  }, [fetchIssue]);

  const handleStatusUpdate = async (e) => {
    e.preventDefault();
    
    if (!isAdmin) {
      toast.error('Only admin can update status');
      return;
    }

    setUpdating(true);
    try {
      await issueAPI.updateStatus(id, {
        status: newStatus,
        message: statusMessage || `Status updated to ${newStatus}`
      });
      toast.success('Status updated successfully');
      fetchIssue();
      setStatusMessage('');
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to update status');
    } finally {
      setUpdating(false);
    }
  };

  if (loading) return <div className="loading">Loading...</div>;
  if (!issue) return <div className="container">Issue not found</div>;

  return (
    <div className="container" style={{ padding: '40px 20px', maxWidth: '1000px' }}>
      <div className="card">
        <h1>{issue.title}</h1>
        <div style={{ display: 'flex', gap: '20px', marginTop: '20px', flexWrap: 'wrap' }}>
          <span className={`status-${issue.status.toLowerCase().replace(' ', '-')}`}>
            Status: {issue.status}
          </span>
          <span className={`priority-${issue.priority?.level?.toLowerCase()}`}>
            Priority: {issue.priority?.level || 'Minor'}
          </span>
          <span><FaClock /> {new Date(issue.createdAt).toLocaleDateString()}</span>
        </div>

        <div style={{ marginTop: '30px' }}>
          <h3>Description</h3>
          <p>{issue.description}</p>
        </div>

        <div style={{ marginTop: '20px' }}>
          <h3><FaMapMarkerAlt /> Location</h3>
          <p>{issue.location?.address || 'No address provided'}</p>
        </div>

        <div style={{ marginTop: '20px' }}>
          <h3><FaUser /> Reported By</h3>
          <p>{issue.reportedBy?.name || 'Anonymous'}</p>
        </div>

        {issue.images && issue.images.length > 0 && (
          <div style={{ marginTop: '20px' }}>
            <h3>Images</h3>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))', gap: '10px' }}>
              {issue.images.map((img, idx) => (
                <img key={idx} src={`http://localhost:5000/${img.url}`} alt="Issue" style={{ width: '100%', borderRadius: '8px' }} />
              ))}
            </div>
          </div>
        )}

        {/* ADMIN ONLY - Status Update Section */}
        {isAdmin && (
          <div style={{ marginTop: '40px', padding: '20px', background: '#f3f4f6', borderRadius: '8px' }}>
            <h3 style={{ color: '#667eea' }}>🔐 Admin Controls</h3>
            <form onSubmit={handleStatusUpdate}>
              <div className="form-group">
                <label>Update Status</label>
                <select
                  value={newStatus}
                  onChange={(e) => setNewStatus(e.target.value)}
                  required
                >
                  <option value="Pending">Pending</option>
                  <option value="In Progress">In Progress</option>
                  <option value="Resolved">Resolved</option>
                  <option value="Rejected">Rejected</option>
                </select>
              </div>
              <div className="form-group">
                <label>Update Message (Optional)</label>
                <textarea
                  value={statusMessage}
                  onChange={(e) => setStatusMessage(e.target.value)}
                  placeholder="Add a message about this status update..."
                  rows="3"
                />
              </div>
              <button type="submit" className="btn btn-primary" disabled={updating}>
                {updating ? 'Updating...' : 'Update Status'}
              </button>
            </form>
          </div>
        )}

        {/* Status Updates History */}
        {issue.updates && issue.updates.length > 0 && (
          <div style={{ marginTop: '30px' }}>
            <h3>Status Updates</h3>
            {issue.updates.map((update, idx) => (
              <div key={idx} style={{ padding: '10px', background: '#f9fafb', borderRadius: '5px', marginTop: '10px' }}>
                <p>{update.message}</p>
                <small>{new Date(update.timestamp).toLocaleString()}</small>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default IssueDetailPage;
