import React, { createContext, useState, useContext, useEffect } from 'react';
import axios from 'axios';
import toast from 'react-hot-toast';

const AuthContext = createContext();

const API_URL = '/api';

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within AuthProvider');
  }
  return context;
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(localStorage.getItem('token'));
  const [loading, setLoading] = useState(true);

  // Configure axios defaults
  useEffect(() => {
    axios.defaults.baseURL = API_URL;
  }, []);
  
  useEffect(() => {
    if (token) {
      axios.defaults.headers.common['Authorization'] = `Bearer ${token}`;
      fetchUser();
    } else {
      setLoading(false);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [token]);

  const fetchUser = async () => {
    try {
      const response = await axios.get('/auth/me');
      setUser(response.data.data);
    } catch (error) {
      console.error('Error fetching user:', error);
      // Don't logout on initial load if backend is down
      if (error.response?.status === 401) {
        logout();
      }
    } finally {
      setLoading(false);
    }
  };

  const login = async (email, password, role = 'citizen') => {
    try {
      console.log('🔐 Attempting login...', { email, role, apiUrl: API_URL });
      
      const response = await axios.post('/auth/login', { 
        email: email.trim(), 
        password,
        role
      });
      
      console.log('✅ Login response:', response.data);
      
      if (!response.data.success) {
        throw new Error(response.data.message || 'Login failed');
      }
      
      const { token, user } = response.data.data;
      
      if (!token || !user) {
        throw new Error('Invalid response from server');
      }
      
      localStorage.setItem('token', token);
      localStorage.setItem('user', JSON.stringify(user));
      setToken(token);
      setUser(user);
      axios.defaults.headers.common['Authorization'] = `Bearer ${token}`;
      
      toast.success(`✅ Logged in as ${user.role.toUpperCase()}!`);
      return true;
    } catch (error) {
      console.error('❌ Login error:', error.response?.data || error.message);
      
      let message = 'Login failed. Please check your credentials.';
      
      if (error.code === 'ERR_NETWORK' || error.message.includes('Network Error')) {
        message = '❌ Cannot connect to server. Please ensure backend is running on port 5000.';
      } else if (error.response) {
        message = error.response.data?.message || message;
      } else if (error.message) {
        message = error.message;
      }
      
      toast.error(message);
      return false;
    }
  };

  const register = async (userData) => {
    try {
      console.log('Attempting registration...', { email: userData.email });
      const response = await axios.post('/auth/register', userData);
      console.log('Registration response:', response.data);

      if (!response.data?.success) {
        throw new Error(response.data?.message || 'Registration failed');
      }

      const { token, user } = response.data.data || {};
      if (!token || !user) {
        throw new Error('Invalid response from server');
      }

      localStorage.setItem('token', token);
      localStorage.setItem('user', JSON.stringify(user));
      setToken(token);
      setUser(user);
      axios.defaults.headers.common['Authorization'] = `Bearer ${token}`;

      toast.success('✅ Registration successful!');
      return true;
    } catch (error) {
      console.error('Registration error:', error.response?.data || error.message);
      let message = 'Registration failed. Please try again.';
      
      if (error.code === 'ERR_NETWORK' || error.message.includes('Network Error')) {
        message = '❌ Cannot connect to server. Please ensure backend is running on port 5000.';
      } else if (error.response) {
        message = error.response.data?.message || message;
      } else if (error.message) {
        message = error.message;
      }
      
      toast.error(message);
      return false;
    }
  };

  const logout = () => {
    localStorage.removeItem('token');
    setToken(null);
    setUser(null);
    delete axios.defaults.headers.common['Authorization'];
    toast.success('Logged out successfully');
  };

  const updateProfile = async (profileData) => {
    try {
      const response = await axios.put('/auth/profile', profileData);
      setUser(response.data.data);
      toast.success('Profile updated successfully');
      return true;
    } catch (error) {
      toast.error(error.response?.data?.message || 'Update failed');
      return false;
    }
  };

  const value = {
    user,
    token,
    loading,
    login,
    register,
    logout,
    updateProfile,
    isAuthenticated: !!token,
    isAdmin: user?.role === 'admin',
    isStaff: user?.role === 'authority',
    isCitizen: user?.role === 'citizen'
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

