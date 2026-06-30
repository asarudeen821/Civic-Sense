import axios from 'axios';

const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

export const testConnection = async () => {
  try {
    const response = await axios.get(`${API_BASE_URL.replace('/api', '')}/api/health`);
    console.log('✅ Backend Connection Successful:', response.data);
    return {
      success: true,
      data: response.data,
      message: 'Backend is connected and running'
    };
  } catch (error) {
    console.error('❌ Backend Connection Failed:', error.message);
    return {
      success: false,
      error: error.message,
      message: 'Failed to connect to backend. Please ensure the server is running on port 5000.'
    };
  }
};

export const testDatabase = async () => {
  try {
    const token = localStorage.getItem('token');
    const response = await axios.get(`${API_BASE_URL}/issues`, {
      headers: token ? { Authorization: `Bearer ${token}` } : {}
    });
    console.log('✅ Database Connection Successful');
    return {
      success: true,
      message: 'MongoDB is connected and accessible'
    };
  } catch (error) {
    console.error('❌ Database Connection Failed:', error.message);
    return {
      success: false,
      error: error.message,
      message: 'Database connection issue'
    };
  }
};

export const getConnectionStatus = async () => {
  const backendTest = await testConnection();
  const dbTest = await testDatabase();
  
  return {
    backend: backendTest,
    database: dbTest,
    overall: backendTest.success && dbTest.success
  };
};
