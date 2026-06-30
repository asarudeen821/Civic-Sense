import React from 'react';
import { Navigate } from 'react-router-dom';
import { useAuth } from '../../services/authContext';

const ProtectedRoute = ({ children, adminOnly = false }) => {
  const { isAuthenticated, user, loading } = useAuth();

  if (loading) {
    return (
      <div className="loading">
        <div className="spinner"></div>
      </div>
    );
  }

  if (!isAuthenticated) {
    return <Navigate to="/login" />;
  }

  if (adminOnly && user?.role !== 'admin' && user?.role !== 'authority') {
    return <Navigate to="/dashboard" />;
  }

  return children;
};

export default ProtectedRoute;
