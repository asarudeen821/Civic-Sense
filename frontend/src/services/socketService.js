import { io } from 'socket.io-client';

const SOCKET_URL = process.env.REACT_APP_SOCKET_URL || 'http://localhost:5000';

class SocketService {
  constructor() {
    this.socket = null;
    this.enabled = true; // Enable socket for production use
    this.reconnectAttempts = 0;
    this.maxReconnectAttempts = 5;
    this.reconnectDelay = 3000;
  }

  connect() {
    if (!this.enabled) {
      console.log('⚠️ Socket.IO disabled');
      return null;
    }

    if (this.socket && this.socket.connected) {
      return this.socket;
    }

    try {
      this.socket = io(SOCKET_URL, {
        transports: ['websocket', 'polling'],
        autoConnect: true,
        reconnection: true,
        reconnectionDelay: this.reconnectDelay,
        reconnectionDelayMax: 10000,
        reconnectionAttempts: this.maxReconnectAttempts,
        timeout: 10000
      });

      this.socket.on('connect', () => {
        console.log('✅ Socket connected:', this.socket.id);
        this.reconnectAttempts = 0;
      });

      this.socket.on('disconnect', (reason) => {
        console.log('❌ Socket disconnected:', reason);
        if (reason === 'io server disconnect') {
          console.log('🔄 Server disconnected, attempting to reconnect...');
        }
      });

      this.socket.on('connect_error', (error) => {
        console.warn('⚠️ Socket connection error:', error.message);
        this.reconnectAttempts++;
        
        if (this.reconnectAttempts >= this.maxReconnectAttempts) {
          console.warn('⚠️ Max reconnect attempts reached. Running in offline mode.');
          this.enabled = false;
        }
      });

      this.socket.on('reconnect_failed', () => {
        console.warn('⚠️ Socket reconnection failed. Running in offline mode.');
        this.enabled = false;
      });
    } catch (error) {
      console.error('❌ Failed to initialize socket:', error.message);
      this.enabled = false;
    }

    return this.socket;
  }

  disconnect() {
    if (this.socket) {
      this.socket.disconnect();
      this.socket = null;
      this.reconnectAttempts = 0;
    }
  }

  // Listen for new issues
  onNewIssue(callback) {
    if (this.socket && this.enabled) {
      this.socket.on('newIssue', callback);
    }
  }

  // Listen for issue updates
  onIssueUpdated(callback) {
    if (this.socket && this.enabled) {
      this.socket.on('issueUpdated', callback);
    }
  }

  // Listen for issue assignments
  onIssueAssigned(callback) {
    if (this.socket && this.enabled) {
      this.socket.on('issueAssigned', callback);
    }
  }

  // Remove listeners
  off(event) {
    if (this.socket && this.enabled) {
      this.socket.off(event);
    }
  }

  // Check if socket is connected
  isConnected() {
    return this.socket && this.socket.connected;
  }
}

const socketService = new SocketService();
export default socketService;
