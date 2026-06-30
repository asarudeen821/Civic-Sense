import React from 'react';
import { useAuth } from '../services/authContext';
import { Navigate } from 'react-router-dom';
import DashboardPage from './DashboardPage';
import AdminDashboard from './AdminDashboard';
import StaffDashboard from './StaffDashboard';

const RoleBasedDashboard = () => {
  const { user, loading } = useAuth();

  if (loading) {
    return <div className="loading"><div className="spinner"></div></div>;
  }

  if (!user) {
    return <Navigate to="/login" />;
  }

  // Route based on user role
  switch (user.role) {
    case 'admin':
    case 'authority':
      return <AdminDashboard />;
    case 'staff':
      return <StaffDashboard />;
    case 'citizen':
    default:
      return <DashboardPage />;
  }
};

export default RoleBasedDashboard;
