import React, { useState, useEffect } from 'react';
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import { motion } from 'framer-motion';
import L from 'leaflet';
import { issueAPI } from '../services/api';
import toast from 'react-hot-toast';
import { FaFilter, FaMapMarkerAlt } from 'react-icons/fa';
import '../styles/MapPage.css';
import 'leaflet/dist/leaflet.css';

// Fix Leaflet default marker icon issue
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: require('leaflet/dist/images/marker-icon-2x.png'),
  iconUrl: require('leaflet/dist/images/marker-icon.png'),
  shadowUrl: require('leaflet/dist/images/marker-shadow.png'),
});

// Custom marker icons based on status
const getMarkerIcon = (status, category) => {
  const colors = {
    Pending: '#ef4444',      // Red
    'In Progress': '#f97316', // Orange
    Resolved: '#22c55e'       // Green
  };

  const icons = {
    Pothole: '🕳️',
    'Drainage Block': '💧',
    'Street Light': '💡',
    Garbage: '🗑️',
    'Water Supply': '💦',
    'Road Damage': '🛣️',
    'Traffic Signal': '🚦',
    Other: '📍'
  };

  return L.divIcon({
    className: 'custom-marker',
    html: `
      <div style="
        background-color: ${colors[status] || '#6b7280'};
        width: 40px;
        height: 40px;
        border-radius: 50% 50% 50% 0;
        transform: rotate(-45deg);
        border: 3px solid white;
        box-shadow: 0 4px 6px rgba(0,0,0,0.3);
        display: flex;
        align-items: center;
        justify-content: center;
      ">
        <span style="transform: rotate(45deg); font-size: 20px;">${icons[category] || '📍'}</span>
      </div>
    `,
    iconSize: [40, 40],
    iconAnchor: [20, 40],
    popupAnchor: [0, -40]
  });
};

const MapPage = () => {
  const [issues, setIssues] = useState([]);
  const [filteredIssues, setFilteredIssues] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filters, setFilters] = useState({
    category: '',
    status: '',
    priority: ''
  });
  const [showFilters, setShowFilters] = useState(false);
  const [center] = useState([13.0827, 80.2707]); // Default: Chennai

  useEffect(() => {
    fetchIssues();
    
    // Socket.IO disabled for test server
    // Real-time updates will be added when using full backend

    return () => {
      // Cleanup
    };
  }, []);

  useEffect(() => {
    const applyFilters = () => {
      let filtered = [...issues];

      if (filters.category) {
        filtered = filtered.filter(issue => issue.category === filters.category);
      }
      if (filters.status) {
        filtered = filtered.filter(issue => issue.status === filters.status);
      }
      if (filters.priority) {
        filtered = filtered.filter(issue => issue.priority.level === filters.priority);
      }

      setFilteredIssues(filtered);
    };

    applyFilters();
  }, [issues, filters]);

  const fetchIssues = async () => {
    try {
      // Fetch ALL issues without any filters - visible to all users
      const response = await issueAPI.getAll();
      const allIssues = response.data.data || [];
      setIssues(allIssues);
      toast.success(`Loaded ${allIssues.length} public complaints from all users`, {
        duration: 3000,
        icon: '🗺️'
      });
    } catch (error) {
      // Silently handle network errors - backend may not be running
      if (error.code === 'ERR_NETWORK' || error.message?.includes('Network Error')) {
        console.warn('Backend not available - running in offline mode');
        setIssues([]);
      } else {
        console.error('Failed to load issues:', error.message);
        toast.error('Failed to load issues');
      }
    } finally {
      setLoading(false);
    }
  };


  const handleFilterChange = (key, value) => {
    setFilters(prev => ({ ...prev, [key]: value }));
  };

  const clearFilters = () => {
    setFilters({ category: '', status: '', priority: '' });
  };

  return (
    <div className="map-page">
      <motion.div
        className="map-header"
        initial={{ y: -50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5 }}
      >
        <h1><FaMapMarkerAlt /> All Public Complaints Map</h1>
        <p style={{ margin: '10px 0', color: '#6b7280', fontSize: '14px' }}>View all complaints reported by all users in real-time</p>
        <button 
          className="filter-toggle"
          onClick={() => setShowFilters(!showFilters)}
        >
          <FaFilter /> Filters
        </button>
      </motion.div>

      {showFilters && (
        <motion.div
          className="filters-panel"
          initial={{ height: 0, opacity: 0 }}
          animate={{ height: 'auto', opacity: 1 }}
          exit={{ height: 0, opacity: 0 }}
        >
          <div className="filter-group">
            <label>Category:</label>
            <select 
              value={filters.category}
              onChange={(e) => handleFilterChange('category', e.target.value)}
            >
              <option value="">All Categories</option>
              <option value="Pothole">Pothole</option>
              <option value="Drainage Block">Drainage Block</option>
              <option value="Street Light">Street Light</option>
              <option value="Garbage">Garbage</option>
              <option value="Water Supply">Water Supply</option>
              <option value="Road Damage">Road Damage</option>
              <option value="Traffic Signal">Traffic Signal</option>
            </select>
          </div>

          <div className="filter-group">
            <label>Status:</label>
            <select 
              value={filters.status}
              onChange={(e) => handleFilterChange('status', e.target.value)}
            >
              <option value="">All Status</option>
              <option value="Pending">Pending</option>
              <option value="In Progress">In Progress</option>
              <option value="Resolved">Resolved</option>
            </select>
          </div>

          <div className="filter-group">
            <label>Priority:</label>
            <select 
              value={filters.priority}
              onChange={(e) => handleFilterChange('priority', e.target.value)}
            >
              <option value="">All Priorities</option>
              <option value="Critical">Critical</option>
              <option value="High">High</option>
              <option value="Medium">Medium</option>
              <option value="Low">Low</option>
            </select>
          </div>

          <button className="btn-clear" onClick={clearFilters}>Clear Filters</button>
        </motion.div>
      )}

      <div className="map-stats">
        <div className="stat">Total Issues: <strong>{filteredIssues.length}</strong></div>
        <div className="stat">Pending: <strong>{filteredIssues.filter(i => i.status === 'Pending').length}</strong></div>
        <div className="stat">Resolved: <strong>{filteredIssues.filter(i => i.status === 'Resolved').length}</strong></div>
      </div>

      <div className="map-container-wrapper">
        {loading ? (
          <div className="loading">Loading map...</div>
        ) : (
          <MapContainer
            center={center}
            zoom={13}
            style={{ height: '100%', width: '100%' }}
            className="leaflet-map"
          >
            <TileLayer
              attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
              url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
            />
            
            {filteredIssues.map((issue) => (
              <Marker
                key={issue._id}
                position={[issue.location.coordinates[1], issue.location.coordinates[0]]}
                icon={getMarkerIcon(issue.status, issue.category)}
              >
                <Popup>
                  <div className="issue-popup">
                    <h3>{issue.title}</h3>
                    <p><strong>Category:</strong> {issue.category}</p>
                    <p><strong>Status:</strong> <span className={`status-${issue.status.toLowerCase().replace(' ', '-')}`}>{issue.status}</span></p>
                    <p><strong>Priority:</strong> <span className={`priority-${issue.priority.level.toLowerCase()}`}>{issue.priority.level}</span></p>
                    <p><strong>Location:</strong> {issue.location.address}</p>
                    <a href={`/issues/${issue._id}`} className="view-details">View Details →</a>
                  </div>
                </Popup>
              </Marker>
            ))}
          </MapContainer>
        )}
      </div>

      <div className="map-legend">
        <h4>Status Colors</h4>
        <div className="legend-item"><span className="legend-color" style={{background: '#ef4444'}}></span> Pending</div>
        <div className="legend-item"><span className="legend-color" style={{background: '#f97316'}}></span> In Progress</div>
        <div className="legend-item"><span className="legend-color" style={{background: '#22c55e'}}></span> Resolved</div>
      </div>
    </div>
  );
};

export default MapPage;
