import React from 'react';
import { useAuth } from '../services/authContext';

const ProfilePage = () => {
  const { user } = useAuth();

  return (
    <div className="container" style={{ padding: '40px 20px' }}>
      <h1>My Profile</h1>
      <div className="card" style={{ marginTop: '20px' }}>
        <p><strong>Name:</strong> {user?.name}</p>
        <p><strong>Email:</strong> {user?.email}</p>
        <p><strong>Role:</strong> {user?.role}</p>
      </div>
    </div>
  );
};

export default ProfilePage;
