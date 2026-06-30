import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, PieChart, Pie, Cell, LineChart, Line } from 'recharts';
import { MapContainer, TileLayer, Circle, Popup } from 'react-leaflet';
import { analyticsAPI } from '../services/api';
import { FaChartBar, FaMapMarkedAlt, FaBrain, FaExclamationTriangle } from 'react-icons/fa';
import '../styles/AnalyticsPage.css';

const processTrendsData = (data) => {
  const grouped = {};
  data.forEach(item => {
    const date = item._id.date;
    if (!grouped[date]) {
      grouped[date] = { date, total: 0 };
    }
    grouped[date].total += item.count;
    grouped[date][item._id.category] = item.count;
  });
  return Object.values(grouped).slice(-14); // Last 14 days
};

const AnalyticsPage = () => {
  const [heatmapData, setHeatmapData] = useState([]);
  const [categoryData, setCategoryData] = useState([]);
  const [priorityData, setPriorityData] = useState([]);
  const [trendsData, setTrendsData] = useState([]);
  const [insights, setInsights] = useState(null);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('overview');

  const COLORS = {
    Minor: '#10b981',
    Major: '#f59e0b',
    Critical: '#ef4444'
  };

  const PIE_COLORS = ['#3b82f6', '#8b5cf6', '#ec4899', '#f59e0b', '#10b981', '#06b6d4'];

  useEffect(() => {
    const fetchAnalytics = async () => {
      try {
        const [heatmap, trends, insightsRes] = await Promise.all([
          analyticsAPI.getHeatmap().catch(() => ({ data: { data: [] } })),
          analyticsAPI.getTrends(30).catch(() => ({ data: { data: [] } })),
          analyticsAPI.getInsights().catch(() => ({ data: { data: null } }))
        ]);

        setHeatmapData(heatmap.data.data || []);
        setTrendsData(processTrendsData(trends.data.data || []));
        setInsights(insightsRes.data?.data || null);

        // Process category data
        const categories = {};
        (heatmap.data.data || []).forEach(item => {
          categories[item.category] = (categories[item.category] || 0) + 1;
        });
        setCategoryData(Object.entries(categories).map(([name, value]) => ({ name, value })));

        // Process priority data
        const priorities = { Minor: 0, Major: 0, Critical: 0 };
        (heatmap.data.data || []).forEach(item => {
          const priority = item.status === 'Resolved' ? 'Minor' :
                          item.intensity > 7 ? 'Critical' :
                          item.intensity > 4 ? 'Major' : 'Minor';
          priorities[priority]++;
        });
        setPriorityData(Object.entries(priorities).map(([name, value]) => ({ name, value })));

      } catch (error) {
        console.error('Error fetching analytics:', error.message);
      } finally {
        setLoading(false);
      }
    };

    fetchAnalytics();
  }, []);

  if (loading) {
    return <div className="loading"><div className="spinner"></div></div>;
  }

  return (
    <div className="analytics-page">
      <motion.div
        className="analytics-header"
        initial={{ y: -50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
      >
        <h1><FaChartBar /> Analytics Dashboard</h1>
        <p>AI-Powered Insights & Data Visualization</p>
      </motion.div>

      {/* Tab Navigation */}
      <div className="analytics-tabs">
        <button
          className={activeTab === 'overview' ? 'active' : ''}
          onClick={() => setActiveTab('overview')}
        >
          <FaChartBar /> Overview
        </button>
        <button
          className={activeTab === 'heatmap' ? 'active' : ''}
          onClick={() => setActiveTab('heatmap')}
        >
          <FaMapMarkedAlt /> Heatmap
        </button>
        <button
          className={activeTab === 'ai-analysis' ? 'active' : ''}
          onClick={() => setActiveTab('ai-analysis')}
        >
          <FaBrain /> AI Analysis
        </button>
      </div>

      {/* Overview Tab */}
      {activeTab === 'overview' && (
        <div className="analytics-content">
          {/* Priority Distribution */}
          <motion.div
            className="chart-card"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <h3>Priority Distribution (AI Categorized)</h3>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={priorityData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" />
                <YAxis />
                <Tooltip />
                <Legend />
                <Bar dataKey="value" fill="#8884d8">
                  {priorityData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[entry.name]} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
            <div className="priority-legend">
              <span className="legend-item minor">🟢 Minor: Low urgency issues</span>
              <span className="legend-item major">🟡 Major: Moderate priority</span>
              <span className="legend-item critical">🔴 Critical: Immediate attention</span>
            </div>
          </motion.div>

          {/* Category Distribution */}
          <motion.div
            className="chart-card"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
          >
            <h3>Issues by Category</h3>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={categoryData}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(0)}%`}
                  outerRadius={100}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {categoryData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={PIE_COLORS[index % PIE_COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </motion.div>

          {/* Trends Chart */}
          <motion.div
            className="chart-card full-width"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            <h3>Issue Trends (Last 14 Days)</h3>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={trendsData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="date" />
                <YAxis />
                <Tooltip />
                <Legend />
                <Line type="monotone" dataKey="total" stroke="#3b82f6" strokeWidth={2} />
              </LineChart>
            </ResponsiveContainer>
          </motion.div>
        </div>
      )}

      {/* Heatmap Tab */}
      {activeTab === 'heatmap' && (
        <motion.div
          className="heatmap-container"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
        >
          <div className="heatmap-info">
            <h3>Problem Detection Heatmap</h3>
            <p>Visualize issue concentration across the city</p>
          </div>
          <MapContainer
            center={[13.0827, 80.2707]}
            zoom={12}
            style={{ height: '600px', width: '100%', borderRadius: '12px' }}
          >
            <TileLayer
              url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
              attribution='&copy; OpenStreetMap contributors'
            />
            {heatmapData.map((point, index) => (
              <Circle
                key={index}
                center={[point.lat, point.lng]}
                radius={point.intensity * 50}
                pathOptions={{
                  color: point.intensity > 7 ? '#ef4444' : point.intensity > 4 ? '#f59e0b' : '#10b981',
                  fillColor: point.intensity > 7 ? '#ef4444' : point.intensity > 4 ? '#f59e0b' : '#10b981',
                  fillOpacity: 0.4
                }}
              >
                <Popup>
                  <strong>{point.category}</strong><br />
                  Intensity: {point.intensity}/10<br />
                  Status: {point.status}
                </Popup>
              </Circle>
            ))}
          </MapContainer>
          <div className="heatmap-legend">
            <h4>Intensity Scale</h4>
            <div className="legend-items">
              <span><span className="dot critical"></span> Critical (8-10)</span>
              <span><span className="dot major"></span> Major (5-7)</span>
              <span><span className="dot minor"></span> Minor (1-4)</span>
            </div>
          </div>
        </motion.div>
      )}

      {/* AI Analysis Tab */}
      {activeTab === 'ai-analysis' && (
        <motion.div
          className="ai-analysis-container"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
        >
          <div className="ai-header">
            <FaBrain className="ai-icon" />
            <div>
              <h3>AI-Powered Problem Detection</h3>
              <p>Natural Language Processing & Predictive Analytics</p>
            </div>
          </div>

          {insights && (
            <>
              {/* Problematic Areas */}
              <div className="insight-card">
                <h4><FaExclamationTriangle /> High-Priority Areas</h4>
                <div className="areas-grid">
                  {insights.problematicAreas?.slice(0, 5).map((area, index) => (
                    <motion.div
                      key={index}
                      className="area-item"
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.1 }}
                    >
                      <div className="area-rank">#{index + 1}</div>
                      <div className="area-info">
                        <h5>{area._id}</h5>
                        <p>{area.count} pending issues</p>
                        <div className="priority-bar">
                          <div 
                            className="priority-fill" 
                            style={{ 
                              width: `${(area.avgPriority / 10) * 100}%`,
                              backgroundColor: area.avgPriority > 7 ? '#ef4444' : area.avgPriority > 4 ? '#f59e0b' : '#10b981'
                            }}
                          ></div>
                        </div>
                        <span className="priority-score">Priority: {area.avgPriority.toFixed(1)}/10</span>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>

              {/* AI Recommendations */}
              <div className="insight-card">
                <h4>🤖 AI Recommendations</h4>
                <div className="recommendations">
                  {insights.recommendations?.map((rec, index) => (
                    <motion.div
                      key={index}
                      className={`recommendation ${rec.priority}`}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: index * 0.1 }}
                    >
                      <div className="rec-icon">
                        {rec.priority === 'high' ? '🔴' : rec.priority === 'medium' ? '🟡' : '🟢'}
                      </div>
                      <div className="rec-content">
                        <span className="rec-type">{rec.type.replace('_', ' ').toUpperCase()}</span>
                        <p>{rec.message}</p>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>

              {/* Common Issues */}
              <div className="insight-card">
                <h4>📊 Most Common Issues</h4>
                <div className="common-issues">
                  {insights.commonIssues?.map((issue, index) => (
                    <div key={index} className="issue-stat">
                      <span className="issue-name">{issue._id}</span>
                      <div className="issue-bar">
                        <div 
                          className="issue-fill" 
                          style={{ width: `${(issue.count / insights.commonIssues[0].count) * 100}%` }}
                        ></div>
                      </div>
                      <span className="issue-count">{issue.count} reports</span>
                    </div>
                  ))}
                </div>
              </div>
            </>
          )}
        </motion.div>
      )}
    </div>
  );
};

export default AnalyticsPage;
