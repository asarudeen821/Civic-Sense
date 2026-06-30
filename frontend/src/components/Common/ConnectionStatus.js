import React, { useState, useEffect } from 'react';
import { testConnection } from '../../utils/connectionTest';
import './ConnectionStatus.css';

const ConnectionStatus = () => {
  const [status, setStatus] = useState({ connected: false, checking: true });

  useEffect(() => {
    checkConnection();
    const interval = setInterval(checkConnection, 30000); // Check every 30 seconds
    return () => clearInterval(interval);
  }, []);

  const checkConnection = async () => {
    const result = await testConnection();
    setStatus({
      connected: result.success,
      checking: false,
      message: result.message
    });
  };

  if (status.checking) return null;

  return (
    <div className={`connection-status ${status.connected ? 'connected' : 'disconnected'}`}>
      <span className="status-dot"></span>
      <span className="status-text">
        {status.connected ? 'Backend Connected' : 'Backend Offline'}
      </span>
    </div>
  );
};

export default ConnectionStatus;
