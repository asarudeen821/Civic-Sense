import React, { useState, useCallback, useRef, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { MapContainer, TileLayer, Marker, useMapEvents } from 'react-leaflet';
import { useDropzone } from 'react-dropzone';
import { motion } from 'framer-motion';
import { issueAPI, travelAPI } from '../services/api';
import toast from 'react-hot-toast';
import { FaMapMarkerAlt, FaCamera, FaTimes, FaMicrophone, FaStop } from 'react-icons/fa';
import SuccessModal from '../components/Common/SuccessModal';
import '../styles/ReportIssuePage.css';

const LocationMarker = ({ position, setPosition }) => {
  useMapEvents({
    click(e) {
      setPosition(e.latlng);
    },
  });

  return position ? <Marker position={position} /> : null;
};

const ReportIssuePage = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    category: 'Pothole',
    address: ''
  });
  const [position, setPosition] = useState(null);
  const [mapCenter, setMapCenter] = useState([13.0827, 80.2707]);
  const [searchQuery, setSearchQuery] = useState('');
  const [searching, setSearching] = useState(false);
  const [cursorPos, setCursorPos] = useState(null);
  const [images, setImages] = useState([]);
  const [loading, setLoading] = useState(false);
  const [isRecording, setIsRecording] = useState(false);
  const [recordingField, setRecordingField] = useState(null);
  const [speechSupported, setSpeechSupported] = useState(true);
  const [showSuccessModal, setShowSuccessModal] = useState(false);
  const [submittedIssueId, setSubmittedIssueId] = useState(null);
  const recognitionRef = useRef(null);
  const mapRef = useRef(null);

  useEffect(() => {
    // Initialize Speech Recognition
    if ('webkitSpeechRecognition' in window || 'SpeechRecognition' in window) {
      const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
      recognitionRef.current = new SpeechRecognition();
      recognitionRef.current.continuous = false;
      recognitionRef.current.interimResults = true;
      recognitionRef.current.lang = 'en-US';
      recognitionRef.current.maxAlternatives = 1;

      recognitionRef.current.onstart = () => {
        console.log('Voice recognition started');
      };

      recognitionRef.current.onresult = (event) => {
        let finalTranscript = '';
        
        for (let i = event.resultIndex; i < event.results.length; i++) {
          const transcript = event.results[i][0].transcript;
          if (event.results[i].isFinal) {
            finalTranscript += transcript + ' ';
          }
        }

        if (recordingField) {
          if (finalTranscript) {
            setFormData(prev => ({
              ...prev,
              [recordingField]: prev[recordingField] + finalTranscript
            }));
          }
        }
      };

      recognitionRef.current.onerror = (event) => {
        console.error('Speech recognition error:', event.error);
        if (event.error === 'no-speech') {
          toast.error('No speech detected. Please try again.');
        } else if (event.error === 'not-allowed') {
          toast.error('Microphone access denied. Please allow microphone access.');
        } else {
          toast.error('Voice recognition error: ' + event.error);
        }
        stopRecording();
      };

      recognitionRef.current.onend = () => {
        console.log('Voice recognition ended');
        if (isRecording) {
          // Restart if still in recording mode
          try {
            recognitionRef.current.start();
          } catch (error) {
            console.error('Error restarting recognition:', error);
            stopRecording();
          }
        }
      };
    } else {
      setSpeechSupported(false);
    }

    return () => {
      if (recognitionRef.current) {
        try {
          recognitionRef.current.stop();
        } catch (error) {
          console.error('Error stopping recognition:', error);
        }
      }
    };
  }, [isRecording, recordingField]);

  const startRecording = (field) => {
    if (!recognitionRef.current || !speechSupported) {
      toast('Voice input is not supported in this browser.', { duration: 2500 });
      return;
    }

    try {
      setRecordingField(field);
      setIsRecording(true);
      recognitionRef.current.start();
      toast.success(`🎤 Recording ${field}... Speak now!`, { 
        duration: 3000,
        style: {
          background: '#10b981',
          color: 'white'
        }
      });
    } catch (error) {
      console.error('Error starting recognition:', error);
      toast.error('Failed to start recording. Please try again.');
      setIsRecording(false);
      setRecordingField(null);
    }
  };

  const stopRecording = () => {
    if (recognitionRef.current) {
      try {
        recognitionRef.current.stop();
      } catch (error) {
        console.error('Error stopping recognition:', error);
      }
    }
    setIsRecording(false);
    setRecordingField(null);
    toast('🛑 Recording stopped', { 
      duration: 2000,
      style: {
        background: '#6b7280',
        color: 'white'
      }
    });
  };

  const onDrop = useCallback((acceptedFiles) => {
    const newImages = acceptedFiles.map(file => ({
      file,
      preview: URL.createObjectURL(file)
    }));
    setImages(prev => [...prev, ...newImages]);
  }, []);

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: {
      'image/*': ['.jpeg', '.jpg', '.png']
    },
    maxFiles: 5
  });

  const removeImage = (index) => {
    setImages(prev => prev.filter((_, i) => i !== index));
  };

  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleLocationSearch = async (e) => {
    e.preventDefault();
    if (!searchQuery.trim()) {
      toast.error('Please enter a state or location.');
      return;
    }
    setSearching(true);
    try {
      const response = await travelAPI.geocode(searchQuery);
      const result = response.data?.data;
      if (!result?.location) {
        toast.error('Location not found. Try a nearby city or state.');
        return;
      }
      const lat = parseFloat(result.location.lat);
      const lng = parseFloat(result.location.lng);
      setMapCenter([lat, lng]);
      setPosition({ lat, lng });
      if (mapRef.current) {
        mapRef.current.setView([lat, lng], 13, { animate: true });
      }
      toast.success(`Location set to ${result.address || searchQuery}`);
    } catch (error) {
      console.error('Location search error:', error);
      const message = error.response?.data?.message || 'Failed to search location. Please try again.';
      toast.error(message);
    } finally {
      setSearching(false);
    }
  };

  const handleMapMouseMove = (event) => {
    const rect = event.currentTarget.getBoundingClientRect();
    setCursorPos({
      x: event.clientX - rect.left,
      y: event.clientY - rect.top
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Validation
    if (!position) {
      toast.error('📍 Please select a location on the map');
      return;
    }

    if (!formData.title || !formData.description) {
      toast.error('⚠️ Please fill in all required fields');
      return;
    }

    setLoading(true);

    try {
      const submitData = new FormData();
      submitData.append('title', formData.title.trim());
      submitData.append('description', formData.description.trim());
      submitData.append('category', formData.category);
      submitData.append('address', formData.address.trim());
      
      // Send location as JSON string
      const locationData = {
        lat: position.lat,
        lng: position.lng
      };
      submitData.append('location', JSON.stringify(locationData));

      // Append images
      images.forEach((img) => {
        submitData.append('images', img.file);
      });

      console.log('Submitting issue:', {
        title: formData.title,
        category: formData.category,
        location: locationData
      });

      const response = await issueAPI.create(submitData);
      
      console.log('Issue created:', response.data);
      
      // Show success modal
      setSubmittedIssueId(response.data.data._id);
      setShowSuccessModal(true);
      
      // Reset form
      setFormData({ title: '', description: '', category: 'Pothole', address: '' });
      setPosition(null);
      setImages([]);
      
    } catch (error) {
      console.error('Error submitting issue:', error);
      
      if (error.response?.status === 401) {
        toast.error('🔒 Please login to report an issue');
        setTimeout(() => navigate('/login'), 2000);
      } else if (error.response?.data?.message) {
        toast.error('❌ ' + error.response.data.message);
      } else if (error.message) {
        toast.error('❌ ' + error.message);
      } else {
        toast.error('❌ Failed to report issue. Please try again.');
      }
    } finally {
      setLoading(false);
    }
  };

  const handleModalClose = () => {
    setShowSuccessModal(false);
    navigate('/dashboard');
  };

  return (
    <>
      <SuccessModal 
        isOpen={showSuccessModal} 
        onClose={handleModalClose}
        issueId={submittedIssueId}
      />
      <div className="report-issue-page">
      <motion.div
        className="report-header"
        initial={{ y: -50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
      >
        <h1><FaMapMarkerAlt /> Report Civic Issue</h1>
        <p>Help improve your community by reporting civic problems</p>
      </motion.div>

      <div className="report-container">
        <motion.div
          className="report-form-section"
          initial={{ x: -50, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ delay: 0.2 }}
        >
          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label>Issue Title *</label>
              <div className="voice-input-wrapper">
                <input
                  type="text"
                  name="title"
                  value={formData.title}
                  onChange={handleInputChange}
                  placeholder="Brief title for the issue"
                  required
                />
                <button
                  type="button"
                  className={`voice-btn ${isRecording && recordingField === 'title' ? 'recording' : ''}`}
                  onClick={() => isRecording && recordingField === 'title' ? stopRecording() : startRecording('title')}
                  title="Voice input"
                  disabled={!speechSupported}
                >
                  {isRecording && recordingField === 'title' ? <FaStop /> : <FaMicrophone />}
                </button>
              </div>
            </div>

            <div className="form-group">
              <label>Category *</label>
              <select
                name="category"
                value={formData.category}
                onChange={handleInputChange}
                required
              >
                <option value="Pothole">🕳️ Pothole</option>
                <option value="Drainage Block">💧 Drainage Block</option>
                <option value="Street Light">💡 Street Light</option>
                <option value="Garbage">🗑️ Garbage</option>
                <option value="Water Supply">💦 Water Supply</option>
                <option value="Road Damage">🛣️ Road Damage</option>
                <option value="Traffic Signal">🚦 Traffic Signal</option>
                <option value="Other">📍 Other</option>
              </select>
            </div>

            <div className="form-group">
              <label>Description *</label>
              <div className="voice-input-wrapper">
                <textarea
                  name="description"
                  value={formData.description}
                  onChange={handleInputChange}
                  placeholder="Describe the issue in detail... (You can use voice input)"
                  rows="4"
                  required
                />
                <button
                  type="button"
                  className={`voice-btn voice-btn-textarea ${isRecording && recordingField === 'description' ? 'recording' : ''}`}
                  onClick={() => isRecording && recordingField === 'description' ? stopRecording() : startRecording('description')}
                  title="Voice input"
                  disabled={!speechSupported}
                >
                  {isRecording && recordingField === 'description' ? <FaStop /> : <FaMicrophone />}
                </button>
              </div>
              {isRecording && recordingField === 'description' && (
                <motion.div
                  className="recording-indicator"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                >
                  <span className="recording-dot"></span>
                  Recording... Speak clearly
                </motion.div>
              )}
            </div>

            <div className="form-group">
              <label>Address/Location Details</label>
              <div className="voice-input-wrapper">
                <input
                  type="text"
                  name="address"
                  value={formData.address}
                  onChange={handleInputChange}
                  placeholder="Street name, landmark, etc."
                />
                <button
                  type="button"
                  className={`voice-btn ${isRecording && recordingField === 'address' ? 'recording' : ''}`}
                  onClick={() => isRecording && recordingField === 'address' ? stopRecording() : startRecording('address')}
                  title="Voice input"
                  disabled={!speechSupported}
                >
                  {isRecording && recordingField === 'address' ? <FaStop /> : <FaMicrophone />}
                </button>
              </div>
            </div>

            <div className="form-group">
              <label><FaCamera /> Upload Images (Optional)</label>
              <div {...getRootProps()} className={`dropzone ${isDragActive ? 'active' : ''}`}>
                <input {...getInputProps()} />
                <p>
                  {isDragActive
                    ? 'Drop images here...'
                    : 'Drag & drop images, or click to select (Max 5)'}
                </p>
              </div>

              {images.length > 0 && (
                <div className="image-preview-grid">
                  {images.map((img, index) => (
                    <div key={index} className="image-preview">
                      <img src={img.preview} alt={`Preview ${index + 1}`} />
                      <button
                        type="button"
                        className="remove-image"
                        onClick={() => removeImage(index)}
                      >
                        <FaTimes />
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>

            <button
              type="submit"
              className="btn btn-primary btn-submit"
              disabled={loading}
            >
              {loading ? 'Submitting...' : 'Submit Report'}
            </button>
          </form>
        </motion.div>

        <motion.div
          className="map-section"
          initial={{ x: 50, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ delay: 0.2 }}
        >
          <div className="map-instructions">
            <h3>Select Location</h3>
            <p>Click on the map to mark the exact location of the issue</p>
            <form className="map-search" onSubmit={handleLocationSearch}>
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search state, city, or area"
              />
              <button type="submit" disabled={searching}>
                {searching ? 'Searching...' : 'Search'}
              </button>
            </form>
            {position && (
              <div className="selected-location">
                Location selected: {position.lat.toFixed(6)}, {position.lng.toFixed(6)}
              </div>
            )}
          </div>

          <div
            className="map-wrapper"
            onMouseMove={handleMapMouseMove}
            onMouseLeave={() => setCursorPos(null)}
          >
            {cursorPos && (
              <div
                className="map-cursor"
                style={{ left: `${cursorPos.x}px`, top: `${cursorPos.y}px` }}
              />
            )}
            <MapContainer
              center={mapCenter}
              zoom={13}
              whenCreated={(mapInstance) => {
                mapRef.current = mapInstance;
              }}
              style={{ height: '500px', width: '100%', borderRadius: '10px' }}
            >
              <TileLayer
                url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                attribution='&copy; OpenStreetMap contributors'
              />
              <LocationMarker position={position} setPosition={setPosition} />
            </MapContainer>
          </div>
        </motion.div>
      </div>
    </div>
    </>
  );
};

export default ReportIssuePage;




