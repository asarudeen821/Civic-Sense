import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { FaMicrophone, FaDatabase, FaCheckCircle, FaTimesCircle } from 'react-icons/fa';
import { issueAPI } from '../services/api';
import toast from 'react-hot-toast';
import '../styles/TestPage.css';

const TestPage = () => {
  const [voiceSupported, setVoiceSupported] = useState(false);
  const [dbConnected, setDbConnected] = useState(false);
  const [issueCount, setIssueCount] = useState(0);
  const [transcript, setTranscript] = useState('');
  const [isRecording, setIsRecording] = useState(false);

  useEffect(() => {
    checkVoiceSupport();
    testDatabaseConnection();
  }, []);

  const checkVoiceSupport = () => {
    const supported = 'webkitSpeechRecognition' in window || 'SpeechRecognition' in window;
    setVoiceSupported(supported);
    if (supported) {
      toast.success('Voice recognition is supported!');
    } else {
      toast.error('Voice recognition not supported. Use Chrome or Edge.');
    }
  };

  const testDatabaseConnection = async () => {
    try {
      const response = await issueAPI.getAll({ limit: 10 });
      setDbConnected(true);
      setIssueCount(response.data.count);
      toast.success(`Database connected! ${response.data.count} issues found.`);
    } catch (error) {
      setDbConnected(false);
      toast.error('Database connection failed!');
    }
  };

  const testVoiceRecognition = () => {
    if (!voiceSupported) {
      toast.error('Voice recognition not supported');
      return;
    }

    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    const recognition = new SpeechRecognition();
    recognition.continuous = false;
    recognition.interimResults = true;
    recognition.lang = 'en-US';

    recognition.onstart = () => {
      setIsRecording(true);
      setTranscript('Listening...');
      toast.success('🎤 Speak now!');
    };

    recognition.onresult = (event) => {
      let finalTranscript = '';
      for (let i = 0; i < event.results.length; i++) {
        if (event.results[i].isFinal) {
          finalTranscript += event.results[i][0].transcript + ' ';
        }
      }
      if (finalTranscript) {
        setTranscript(finalTranscript);
      }
    };

    recognition.onerror = (event) => {
      toast.error('Error: ' + event.error);
      setIsRecording(false);
    };

    recognition.onend = () => {
      setIsRecording(false);
      toast('Recording stopped');
    };

    recognition.start();
  };

  return (
    <div className="test-page">
      <motion.div
        className="test-container"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <h1>🔧 System Test Page</h1>
        <p>Test voice recognition and database connectivity</p>

        <div className="test-grid">
          {/* Voice Recognition Test */}
          <div className={`test-card ${voiceSupported ? 'success' : 'error'}`}>
            <div className="test-icon">
              {voiceSupported ? <FaCheckCircle /> : <FaTimesCircle />}
            </div>
            <h3>Voice Recognition</h3>
            <p>{voiceSupported ? 'Supported ✓' : 'Not Supported ✗'}</p>
            {voiceSupported && (
              <button
                className={`test-btn ${isRecording ? 'recording' : ''}`}
                onClick={testVoiceRecognition}
              >
                <FaMicrophone />
                {isRecording ? 'Recording...' : 'Test Voice'}
              </button>
            )}
            {transcript && (
              <div className="transcript-box">
                <strong>Transcript:</strong>
                <p>{transcript}</p>
              </div>
            )}
          </div>

          {/* Database Connection Test */}
          <div className={`test-card ${dbConnected ? 'success' : 'error'}`}>
            <div className="test-icon">
              {dbConnected ? <FaCheckCircle /> : <FaTimesCircle />}
            </div>
            <h3>Database Connection</h3>
            <p>{dbConnected ? 'Connected ✓' : 'Disconnected ✗'}</p>
            <p className="issue-count">Issues in DB: {issueCount}</p>
            <button className="test-btn" onClick={testDatabaseConnection}>
              <FaDatabase />
              Test Connection
            </button>
          </div>
        </div>

        <div className="test-info">
          <h3>Browser Information</h3>
          <p><strong>User Agent:</strong> {navigator.userAgent}</p>
          <p><strong>Language:</strong> {navigator.language}</p>
          <p><strong>Online:</strong> {navigator.onLine ? 'Yes' : 'No'}</p>
        </div>

        <div className="test-instructions">
          <h3>Troubleshooting</h3>
          <ul>
            <li>✓ Use Chrome or Edge browser for voice recognition</li>
            <li>✓ Allow microphone permissions when prompted</li>
            <li>✓ Ensure backend server is running on port 5000</li>
            <li>✓ Check MongoDB is running and connected</li>
            <li>✓ Speak clearly and close to microphone</li>
          </ul>
        </div>
      </motion.div>
    </div>
  );
};

export default TestPage;
