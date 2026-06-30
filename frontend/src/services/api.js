import axios from 'axios';

const API_BASE_URL = process.env.REACT_APP_API_URL || '/api';
const BACKEND_URL = process.env.REACT_APP_BACKEND_URL || 'http://localhost:5000';

const api = axios.create({
  baseURL: API_BASE_URL
});

// Add token to requests
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Add response interceptor for better error handling
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('token');
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

// Issue APIs
export const issueAPI = {
  getAll: (params) => api.get('/issues', { params }),
  getById: (id) => api.get(`/issues/${id}`),
  create: (formData) => api.post('/issues', formData, {
    headers: { 'Content-Type': 'multipart/form-data' }
  }),
  updateStatus: (id, data) => api.put(`/issues/${id}/status`, data),
  upvote: (id) => api.post(`/issues/${id}/upvote`),
  addComment: (id, text) => api.post(`/issues/${id}/comment`, { text })
};

// Analytics APIs
export const analyticsAPI = {
  getFrequency: (lat, lng, radius) => api.get('/analytics/frequency', {
    params: { lat, lng, radius }
  }),
  getHeatmap: (params) => api.get('/analytics/heatmap', { params }),
  getTrends: (days) => api.get('/analytics/trends', { params: { days } }),
  getInsights: () => api.get('/analytics/insights')
};

// Admin APIs
export const adminAPI = {
  getDashboard: () => api.get('/admin/dashboard'),
  getAlerts: () => api.get('/admin/alerts'),
  assignIssue: (id, authorityId) => api.put(`/admin/issues/${id}/assign`, { authorityId }),
  getUsers: (role) => api.get('/admin/users', { params: { role } }),
  updateUserRole: (id, role) => api.put(`/admin/users/${id}/role`, { role }),
  recalculatePriorities: () => api.post('/admin/recalculate-priorities')
};

// Chatbot APIs
export const chatbotAPI = {
  query: (message, history = []) => api.post('/chatbot/query', { message, history }),
  getFAQ: () => api.get('/chatbot/faq')
};

// Travel APIs
export const travelAPI = {
  geocode: (address) => api.get('/travel/geocode', { params: { address } }),
  route: (payload) => api.post('/travel/route', payload),
  getReports: (params) => api.get('/travel/reports', { params }),
  createReport: (payload) => api.post('/travel/reports', payload)
};

// Innovative/Gamification APIs
export const innovativeAPI = {
  getLeaderboard: (limit = 20) => api.get('/innovative/leaderboard', { params: { limit } }),
  getBadges: () => api.get('/innovative/badges'),
  getMyScore: () => api.get('/innovative/my-score')
};

export default api;
export { API_BASE_URL, BACKEND_URL };
