import React, { useState, useEffect, useRef } from 'react';
import { MapContainer, TileLayer, Marker, Popup, Polyline, useMap } from 'react-leaflet';
import { motion, AnimatePresence } from 'framer-motion';
import { FaRoute, FaExclamationTriangle, FaLocationArrow, FaVolumeUp, FaCompass, FaTachometerAlt, FaShieldAlt, FaFlagCheckered, FaRegClock, FaBullhorn } from 'react-icons/fa';
import L from 'leaflet';
import { issueAPI, travelAPI } from '../services/api';
import toast from 'react-hot-toast';
import '../styles/TravelMapPage.css';

// Auto-center map on user location
const AutoCenter = ({ position, enabled }) => {
  const map = useMap();
  
  useEffect(() => {
    if (enabled && position) {
      map.setView([position.lat, position.lng], map.getZoom(), {
        animate: true,
        duration: 0.5
      });
    }
  }, [position, enabled, map]);
  
  return null;
};

const TravelMapPage = () => {
  const [issues, setIssues] = useState([]);
  const [userLocation, setUserLocation] = useState(null);
  const [heading, setHeading] = useState(0);
  const [speed, setSpeed] = useState(0);
  const [travelMode, setTravelMode] = useState(false);
  const [alertRadius, setAlertRadius] = useState(500);
  const [nearbyIssues, setNearbyIssues] = useState([]);
  const [routeTrail, setRouteTrail] = useState([]);
  const [routePath, setRoutePath] = useState([]);
  const [routeSteps, setRouteSteps] = useState([]);
  const [routeInfo, setRouteInfo] = useState(null);
  const [destination, setDestination] = useState('');
  const [destinationLocation, setDestinationLocation] = useState(null);
  const [trafficLevel, setTrafficLevel] = useState('unknown');
  const [currentStepIndex, setCurrentStepIndex] = useState(0);
  const [voiceEnabled, setVoiceEnabled] = useState(true);
  const [autoCenter, setAutoCenter] = useState(true);
  const [reports, setReports] = useState([]);
  const [reportType, setReportType] = useState('hazard');
  const [reportDescription, setReportDescription] = useState('');
  const [reportFuelPrice, setReportFuelPrice] = useState('');
  const [reporting, setReporting] = useState(false);
  const [eta, setEta] = useState(null);
  const [distanceRemaining, setDistanceRemaining] = useState(null);
  const [navigationLine, setNavigationLine] = useState([]);
  const watchIdRef = useRef(null);
  const alertedIssuesRef = useRef(new Set());
  const alertedReportsRef = useRef(new Set());
  const speechSynthRef = useRef(window.speechSynthesis);
  const rerouteTimerRef = useRef(null);

  useEffect(() => {
    fetchIssues();
    getCurrentLocation();
    fetchReports();
    
    // Refresh issues every 30 seconds for real-time updates
    const intervalId = setInterval(() => {
      fetchIssues();
      fetchReports();
    }, 30000);
    
    return () => {
      clearInterval(intervalId);
      if (watchIdRef.current) {
        navigator.geolocation.clearWatch(watchIdRef.current);
      }
      if (rerouteTimerRef.current) {
        clearInterval(rerouteTimerRef.current);
      }
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    if (travelMode && userLocation) {
      startTracking();
      startRerouteWatcher();
    } else {
      stopTracking();
      stopRerouteWatcher();
    }
    return () => stopTracking();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [travelMode]);

  useEffect(() => {
    if (userLocation && travelMode) {
      checkNearbyIssues();
      checkNearbyReports();
      advanceStepsIfNeeded();
      updateETAAndDistance();
      updateNavigationLine();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [userLocation, issues, reports, travelMode, alertRadius, routeSteps, currentStepIndex, destinationLocation]);

  const handleLocationFallback = (error) => {
    console.warn('High accuracy location error:', error);
    
    navigator.geolocation.getCurrentPosition(
      (position) => {
        const newLocation = {
          lat: position.coords.latitude,
          lng: position.coords.longitude
        };
        setUserLocation(newLocation);
        setRouteTrail([newLocation]);
        toast.success('Using approximate location');
      },
      (lowAccError) => {
        console.error('Low accuracy location error:', lowAccError);
        const defaultLocation = { lat: 13.0827, lng: 80.2707 };
        setUserLocation(defaultLocation);
        setRouteTrail([defaultLocation]);
        toast.error('Location unavailable. Using default location (Chennai).');
      },
      { enableHighAccuracy: false, timeout: 5000 }
    );
  };

  const getCurrentLocation = () => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          const newLocation = {
            lat: position.coords.latitude,
            lng: position.coords.longitude
          };
          setUserLocation(newLocation);
          setRouteTrail([newLocation]);
        },
        handleLocationFallback,
        { enableHighAccuracy: true, timeout: 5000 }
      );
    } else {
      const defaultLocation = { lat: 13.0827, lng: 80.2707 };
      setUserLocation(defaultLocation);
      setRouteTrail([defaultLocation]);
      toast.error('Geolocation not supported. Using default location (Chennai).');
    }
  };

  const startTracking = () => {
    if (!navigator.geolocation) return;

    const successCallback = (position) => {
      const newLocation = {
        lat: position.coords.latitude,
        lng: position.coords.longitude
      };
      
      setUserLocation(newLocation);
      setHeading(position.coords.heading || 0);
      setSpeed(position.coords.speed ? (position.coords.speed * 3.6).toFixed(0) : 0); // m/s to km/h
      
      setRouteTrail(prev => {
        const updated = [...prev, newLocation];
        return updated.slice(-50); // Keep last 50 points
      });
    };

    const errorCallback = (error) => {
      console.warn('Tracking Error (High Accuracy):', error);
      toast.error('GPS tracking error. Falling back to low accuracy.');
      
      if (watchIdRef.current) {
        navigator.geolocation.clearWatch(watchIdRef.current);
      }
      
      watchIdRef.current = navigator.geolocation.watchPosition(
        successCallback,
        (err) => {
          console.error('Tracking Error (Low Accuracy):', err);
          toast.error('Unable to track location. Please check settings.');
          setTravelMode(false);
        },
        { enableHighAccuracy: false, timeout: 10000, maximumAge: 10000 }
      );
    };

    watchIdRef.current = navigator.geolocation.watchPosition(
      successCallback,
      errorCallback,
      {
        enableHighAccuracy: true,
        timeout: 5000,
        maximumAge: 0
      }
    );
  };

  const stopTracking = () => {
    if (watchIdRef.current) {
      navigator.geolocation.clearWatch(watchIdRef.current);
      watchIdRef.current = null;
    }
  };

  const fetchIssues = async () => {
    try {
      // Fetch all pending and in-progress issues from MongoDB
      const response = await issueAPI.getAll({
        status: 'Pending,In Progress',
        limit: 1000 // Get all issues for map display
      });
      const fetchedIssues = (response.data.data || []).filter(
        (issue) => issue.isPublic !== false && issue.status !== 'Resolved'
      );
      setIssues(fetchedIssues);
      console.log(`Loaded ${fetchedIssues.length} issues from database`);

      if (fetchedIssues.length > 0 && travelMode) {
        toast.success(`${fetchedIssues.length} road issues loaded`, {
          duration: 2000,
          icon: '🗺️'
        });
      }
    } catch (error) {
      // Silently handle network errors - backend may not be running
      if (error.code === 'ERR_NETWORK' || error.message?.includes('Network Error')) {
        console.warn('Backend not available - running in offline mode');
      } else {
        console.error('Error fetching issues:', error.message);
        toast.error('Failed to load road issues. Check connection.');
      }
    }
  };

  const fetchReports = async () => {
    if (!userLocation) return;
    try {
      const response = await travelAPI.getReports({
        lat: userLocation.lat,
        lng: userLocation.lng,
        radius: alertRadius * 3
      });
      setReports(response.data.data || []);
    } catch (error) {
      // Silently handle network errors - backend may not be running
      if (error.code === 'ERR_NETWORK' || error.message?.includes('Network Error')) {
        // Don't show error toast for network issues
      } else {
        console.error('Error fetching travel reports:', error.message);
      }
    }
  };

  const startRerouteWatcher = () => {
    if (rerouteTimerRef.current || !destinationLocation) return;
    rerouteTimerRef.current = setInterval(() => {
      if (userLocation && destinationLocation) {
        fetchRoute(userLocation, destinationLocation, true);
      }
    }, 45000);
  };

  const stopRerouteWatcher = () => {
    if (rerouteTimerRef.current) {
      clearInterval(rerouteTimerRef.current);
      rerouteTimerRef.current = null;
    }
  };

  const checkNearbyIssues = () => {
    if (!userLocation) return;

    const nearby = issues.filter(issue => {
      if (!issue.location || !issue.location.coordinates) return false;
      
      const distance = calculateDistance(
        userLocation.lat,
        userLocation.lng,
        issue.location.coordinates[1],
        issue.location.coordinates[0]
      );
      return distance <= alertRadius;
    });

    // Alert for new issues
    nearby.forEach(issue => {
      if (!alertedIssuesRef.current.has(issue._id)) {
        alertedIssuesRef.current.add(issue._id);
        const distance = Math.round(
          calculateDistance(
            userLocation.lat,
            userLocation.lng,
            issue.location.coordinates[1],
            issue.location.coordinates[0]
          )
        );
        
        // Create detailed alert message
        const priorityLevel = getPriorityLevel(issue);
        const priorityEmoji = {
          Critical: '!',
          Major: '!',
          Minor: '!'
        };
        
        const message = `${priorityEmoji[priorityLevel] || '!'} ${priorityLevel} ${issue.category} ahead in ${distance} meters on ${issue.address || 'this road'}`;
        
        // Show toast notification
        toast.error(message, {
          duration: 6000,
          icon: '🚧',
          style: {
            background: priorityLevel === 'Critical' ? '#dc2626' : '#f59e0b',
            color: 'white',
            fontWeight: 'bold',
            fontSize: '14px'
          }
        });
        
        // Voice alert
        if (voiceEnabled) {
          const voiceMessage = `Warning! ${priorityLevel} ${issue.category} ahead in ${distance} meters. Drive carefully.`;
          speak(voiceMessage);
        }
      }
    });

    // Remove alerted issues that are now far away
    alertedIssuesRef.current.forEach(issueId => {
      const issue = issues.find(i => i._id === issueId);
      if (issue && issue.location && issue.location.coordinates) {
        const distance = calculateDistance(
          userLocation.lat,
          userLocation.lng,
          issue.location.coordinates[1],
          issue.location.coordinates[0]
        );
        if (distance > alertRadius * 1.5) {
          alertedIssuesRef.current.delete(issueId);
        }
      }
    });

    setNearbyIssues(nearby);
  };

  const checkNearbyReports = () => {
    if (!userLocation) return;
    const nearby = reports.filter((report) => {
      if (!report.location || !report.location.coordinates) return false;
      const distance = calculateDistance(
        userLocation.lat,
        userLocation.lng,
        report.location.coordinates[1],
        report.location.coordinates[0]
      );
      return distance <= alertRadius;
    });

    nearby.forEach((report) => {
      if (alertedReportsRef.current.has(report._id)) return;
      alertedReportsRef.current.add(report._id);

      const reportLabel = formatReportType(report.type);
      toast.error(`Alert: ${reportLabel} reported nearby`, {
        duration: 4000
      });

      if (voiceEnabled) {
        speak(`Alert: ${reportLabel} reported nearby`);
      }
    });
  };

  const speak = (text) => {
    if (speechSynthRef.current && voiceEnabled) {
      speechSynthRef.current.cancel();
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.rate = 1.0;
      utterance.pitch = 1.0;
      utterance.volume = 1.0;
      speechSynthRef.current.speak(utterance);
    }
  };

  const calculateDistance = (lat1, lon1, lat2, lon2) => {
    const R = 6371e3;
    const φ1 = lat1 * Math.PI / 180;
    const φ2 = lat2 * Math.PI / 180;
    const Δφ = (lat2 - lat1) * Math.PI / 180;
    const Δλ = (lon2 - lon1) * Math.PI / 180;

    const a = Math.sin(Δφ / 2) * Math.sin(Δφ / 2) +
              Math.cos(φ1) * Math.cos(φ2) *
              Math.sin(Δλ / 2) * Math.sin(Δλ / 2);
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));

    return R * c;
  };

  const getPriorityLevel = (issue) => {
    return issue?.priority?.level || issue?.priority || 'Minor';
  };

  const getIssueIcon = (status) => {
    const colors = {
      Pending: '#ef4444',      // Red
      'In Progress': '#f97316', // Orange
      Resolved: '#22c55e'       // Green
    };
    const color = colors[status] || '#6b7280';
    return L.divIcon({
      className: 'custom-icon',
      html: `
        <div style="
          background: ${color};
          width: 35px;
          height: 35px;
          border-radius: 50%;
          border: 4px solid white;
          box-shadow: 0 4px 12px rgba(0,0,0,0.4);
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 18px;
          animation: bounce-marker 2s infinite;
        ">⚠️</div>
      `,
      iconSize: [35, 35],
      iconAnchor: [17, 17]
    });
  };

  const getReportIcon = (type) => {
    const colors = {
      accident: '#dc2626',
      traffic: '#f59e0b',
      hazard: '#f97316',
      closure: '#7c3aed',
      police: '#2563eb',
      speed_camera: '#0f766e',
      red_light_camera: '#0ea5e9',
      fuel_price: '#22c55e'
    };
    const color = colors[type] || '#6b7280';
    return L.divIcon({
      className: 'custom-icon',
      html: `
        <div style="
          background: ${color};
          width: 30px;
          height: 30px;
          border-radius: 50%;
          border: 3px solid white;
          box-shadow: 0 3px 10px rgba(0,0,0,0.35);
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 14px;
        ">!</div>
      `,
      iconSize: [30, 30],
      iconAnchor: [15, 15]
    });
  };

  const formatReportType = (type) => {
    const labels = {
      accident: 'Accident',
      traffic: 'Traffic Jam',
      hazard: 'Road Hazard',
      closure: 'Road Closure',
      police: 'Police',
      speed_camera: 'Speed Camera',
      red_light_camera: 'Red Light Camera',
      fuel_price: 'Fuel Price'
    };
    return labels[type] || 'Report';
  };

  const updateTrafficLevel = (durationValue, trafficValue) => {
    if (!durationValue || !trafficValue) {
      setTrafficLevel('unknown');
      return;
    }
    const ratio = trafficValue / durationValue;
    if (ratio < 1.1) setTrafficLevel('clear');
    else if (ratio < 1.35) setTrafficLevel('moderate');
    else setTrafficLevel('heavy');
  };

  const fetchRoute = async (origin, destinationCoords, silent = false) => {
    try {
      const response = await travelAPI.route({
        origin,
        destination: destinationCoords,
        mode: 'driving'
      });
      const data = response.data.data;
      setRouteInfo({
        distance: data.distance,
        duration: data.duration,
        durationInTraffic: data.duration_in_traffic,
        summary: data.summary,
        startAddress: data.start_address,
        endAddress: data.end_address
      });
      setRouteSteps(data.steps || []);
      setRoutePath(data.polyline_points || []);
      updateTrafficLevel(data.duration_value, data.duration_in_traffic_value);
      if (!silent && voiceEnabled && data.steps?.length) {
        speak(data.steps[0].instruction);
      }
    } catch (error) {
      if (!silent) {
        toast.error('Failed to fetch route. Check destination and connection.');
      }
    }
  };

  const updateNavigationLine = () => {
    if (userLocation && destinationLocation) {
      setNavigationLine([
        [userLocation.lat, userLocation.lng],
        [destinationLocation.lat, destinationLocation.lng]
      ]);
    } else {
      setNavigationLine([]);
    }
  };

  const updateETAAndDistance = () => {
    if (!userLocation || !destinationLocation) {
      setEta(null);
      setDistanceRemaining(null);
      return;
    }

    const distance = calculateDistance(
      userLocation.lat,
      userLocation.lng,
      destinationLocation.lat,
      destinationLocation.lng
    );

    setDistanceRemaining((distance / 1000).toFixed(1)); // km

    // Calculate ETA based on current speed or average speed
    const avgSpeed = speed > 0 ? speed : 50; // Default 50 km/h if stationary
    const timeInHours = (distance / 1000) / avgSpeed;
    const timeInMinutes = Math.round(timeInHours * 60);
    
    const now = new Date();
    const etaTime = new Date(now.getTime() + timeInMinutes * 60000);
    setEta(etaTime.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' }));
  };

  const advanceStepsIfNeeded = () => {
    if (!routeSteps.length || currentStepIndex >= routeSteps.length || !userLocation) return;
    const step = routeSteps[currentStepIndex];
    if (!step?.end_location) return;
    const distance = calculateDistance(
      userLocation.lat,
      userLocation.lng,
      step.end_location.lat,
      step.end_location.lng
    );
    if (distance <= 30) {
      const nextIndex = Math.min(currentStepIndex + 1, routeSteps.length - 1);
      if (nextIndex !== currentStepIndex) {
        setCurrentStepIndex(nextIndex);
        if (voiceEnabled) {
          speak(routeSteps[nextIndex].instruction || 'Continue');
        }
      }
    }
  };

  const handleStartNavigation = async () => {
    if (!destination.trim()) {
      toast.error('Enter a destination.');
      return;
    }
    if (!userLocation) {
      toast.error('Waiting for your location.');
      return;
    }
    
    try {
      const geocodeRes = await travelAPI.geocode(destination);
      const loc = geocodeRes.data.data.location;
      
      // Calculate distance to destination
      const distanceToDestination = calculateDistance(
        userLocation.lat,
        userLocation.lng,
        loc.lat,
        loc.lng
      );
      
      // Check if destination is within 1000km (1000000 meters)
      const maxDistance = 1000000; // 1000 km in meters
      if (distanceToDestination > maxDistance) {
        toast.error(`Destination is ${(distanceToDestination / 1000).toFixed(0)}km away. Maximum distance is 1000km.`, {
          duration: 5000,
          icon: '⚠️'
        });
        return;
      }
      
      setDestinationLocation(loc);
      setCurrentStepIndex(0);
      await fetchRoute(userLocation, loc);
      toast.success(`Navigation started - ${(distanceToDestination / 1000).toFixed(1)}km away`);
    } catch (error) {
      toast.error('Failed to find destination.');
    }
  };

  const handleReportSubmit = async () => {
    if (!userLocation) {
      toast.error('Location is required to report.');
      return;
    }
    setReporting(true);
    try {
      await travelAPI.createReport({
        type: reportType,
        description: reportDescription,
        fuelPrice: reportType === 'fuel_price' ? Number(reportFuelPrice) : null,
        location: {
          type: 'Point',
          coordinates: [userLocation.lng, userLocation.lat]
        }
      });
      toast.success('Report submitted.');
      setReportDescription('');
      setReportFuelPrice('');
      fetchReports();
    } catch (error) {
      toast.error('Failed to submit report. Login may be required.');
    } finally {
      setReporting(false);
    }
  };

  const userIcon = L.divIcon({
    className: 'user-location-icon',
    html: `
      <div style="
        position: relative;
        width: 30px;
        height: 30px;
      ">
        <div style="
          background: #3b82f6;
          width: 30px;
          height: 30px;
          border-radius: 50%;
          border: 4px solid white;
          box-shadow: 0 0 0 12px rgba(59, 130, 246, 0.2), 0 4px 12px rgba(0,0,0,0.3);
          animation: pulse-location 2s infinite;
          display: flex;
          align-items: center;
          justify-content: center;
          transform: rotate(${heading}deg);
        ">
          <div style="
            width: 0;
            height: 0;
            border-left: 6px solid transparent;
            border-right: 6px solid transparent;
            border-bottom: 12px solid white;
            transform: translateY(-3px);
          "></div>
        </div>
      </div>
    `,
    iconSize: [30, 30],
    iconAnchor: [15, 15]
  });

  return (
    <div className="travel-map-page">
      {/* Waze-style Control Panel */}
      <motion.div
        className="waze-controls"
        initial={{ y: -100 }}
        animate={{ y: 0 }}
      >
        <div className="waze-header">
          <FaRoute className="waze-icon" />
          <h2>Travel Mode</h2>
        </div>

        <div className="waze-stats">
          <div className="stat-box">
            <FaTachometerAlt />
            <div>
              <span className="stat-value">{speed}</span>
              <span className="stat-label">km/h</span>
            </div>
          </div>
          <div className="stat-box">
            <FaExclamationTriangle />
            <div>
              <span className="stat-value">{nearbyIssues.length}</span>
              <span className="stat-label">Alerts</span>
            </div>
          </div>
        </div>

        <div className="waze-buttons">
          <button
            className={`waze-btn ${travelMode ? 'active' : ''}`}
            onClick={() => {
              setTravelMode(!travelMode);
              if (!travelMode) {
                toast.success('🚗 Navigation Started', { icon: '🗺️' });
                if (voiceEnabled) speak('Navigation started');
              } else {
                toast('Navigation Stopped');
              }
            }}
          >
            <FaLocationArrow />
            {travelMode ? 'Stop Navigation' : 'Start Navigation'}
          </button>

          <button
            className={`waze-btn-small ${voiceEnabled ? 'active' : ''}`}
            onClick={() => {
              setVoiceEnabled(!voiceEnabled);
              toast(voiceEnabled ? 'Voice Off' : 'Voice On', { icon: '🔊' });
            }}
          >
            <FaVolumeUp />
          </button>

          <button
            className={`waze-btn-small ${autoCenter ? 'active' : ''}`}
            onClick={() => setAutoCenter(!autoCenter)}
          >
            <FaCompass />
          </button>
        </div>

        <div className="waze-route-panel">
          <div className="route-input">
            <FaFlagCheckered />
            <input
              type="text"
              value={destination}
              onChange={(e) => setDestination(e.target.value)}
              placeholder="Enter destination"
            />
            <button onClick={handleStartNavigation} className="route-btn">
              Go
            </button>
          </div>

          {routeInfo && (
            <div className="route-info">
              <div className="route-item">
                <FaRegClock />
                <span>{routeInfo.durationInTraffic || routeInfo.duration}</span>
              </div>
              <div className="route-item">
                <FaRoute />
                <span>{routeInfo.distance}</span>
              </div>
              {eta && (
                <div className="route-item eta-display">
                  <FaFlagCheckered />
                  <span>ETA: {eta}</span>
                </div>
              )}
              {distanceRemaining && (
                <div className="route-item distance-display">
                  <FaLocationArrow />
                  <span>{distanceRemaining} km left</span>
                </div>
              )}
              <div className={`traffic-badge ${trafficLevel}`}>
                {trafficLevel === 'clear' && '🟢 Traffic: Clear'}
                {trafficLevel === 'moderate' && '🟡 Traffic: Moderate'}
                {trafficLevel === 'heavy' && '🔴 Traffic: Heavy'}
                {trafficLevel === 'unknown' && '⚪ Traffic: Unknown'}
              </div>
            </div>
          )}

          {routeSteps.length > 0 && (
            <div className="route-steps">
              <div className="route-steps-header">
                <FaBullhorn />
                <span>Directions</span>
              </div>
              <ol>
                {routeSteps.slice(currentStepIndex, currentStepIndex + 3).map((step, idx) => (
                  <li key={`${currentStepIndex}-${idx}`}>
                    {step.instruction}
                  </li>
                ))}
              </ol>
            </div>
          )}
        </div>

        <div className="waze-report-panel">
          <div className="report-header">
            <FaShieldAlt />
            <span>Community Reporting</span>
          </div>
          <div className="report-controls">
            <select value={reportType} onChange={(e) => setReportType(e.target.value)}>
              <option value="accident">Accident</option>
              <option value="traffic">Traffic Jam</option>
              <option value="hazard">Road Hazard</option>
              <option value="closure">Road Closure</option>
              <option value="police">Police</option>
              <option value="speed_camera">Speed Camera</option>
              <option value="red_light_camera">Red Light Camera</option>
              <option value="fuel_price">Fuel Price</option>
            </select>
            {reportType === 'fuel_price' && (
              <input
                type="number"
                placeholder="Fuel price"
                value={reportFuelPrice}
                onChange={(e) => setReportFuelPrice(e.target.value)}
              />
            )}
            <input
              type="text"
              placeholder="Add details (optional)"
              value={reportDescription}
              onChange={(e) => setReportDescription(e.target.value)}
            />
            <button
              onClick={handleReportSubmit}
              disabled={reporting}
              className="report-btn"
            >
              {reporting ? 'Sending...' : 'Report'}
            </button>
          </div>
        </div>

        <select
          value={alertRadius}
          onChange={(e) => setAlertRadius(Number(e.target.value))}
          className="waze-select"
        >
          <option value={200}>Alert: 200m</option>
          <option value={500}>Alert: 500m</option>
          <option value={1000}>Alert: 1km</option>
          <option value={2000}>Alert: 2km</option>
          <option value={5000}>Alert: 5km</option>
          <option value={10000}>Alert: 10km</option>
          <option value={50000}>Alert: 50km</option>
          <option value={100000}>Alert: 100km</option>
        </select>
      </motion.div>

      {/* Map */}
      <MapContainer
        center={userLocation || [13.0827, 80.2707]}
        zoom={16}
        className="waze-map-container"
        zoomControl={false}
      >
        <TileLayer
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          attribution='&copy; OpenStreetMap'
        />

        {userLocation && (
          <AutoCenter position={userLocation} enabled={autoCenter && travelMode} />
        )}

        {/* Route Trail */}
        {routePath.length > 1 && (
          <Polyline
            positions={routePath.map(p => [p.lat, p.lng])}
            pathOptions={{
              color: '#3b82f6',
              weight: 5,
              opacity: 0.7
            }}
          />
        )}

        {routeTrail.length > 1 && (
          <Polyline
            positions={routeTrail.map(p => [p.lat, p.lng])}
            pathOptions={{
              color: '#93c5fd',
              weight: 3,
              opacity: 0.5
            }}
          />
        )}

        {/* Navigation Line - Direct line from current location to destination */}
        {navigationLine.length === 2 && (
          <Polyline
            positions={navigationLine}
            pathOptions={{
              color: '#10b981',
              weight: 4,
              opacity: 0.6,
              dashArray: '10, 10'
            }}
          />
        )}

        {/* Route Path - Actual driving route */}
        {routePath.length > 1 && (
          <Polyline
            positions={routePath.map(p => [p.lat, p.lng])}
            pathOptions={{
              color: '#3b82f6',
              weight: 6,
              opacity: 0.8
            }}
          />
        )}

        {/* Route Trail - User's traveled path */}
        {routeTrail.length > 1 && (
          <Polyline
            positions={routeTrail.map(p => [p.lat, p.lng])}
            pathOptions={{
              color: '#93c5fd',
              weight: 3,
              opacity: 0.5
            }}
          />
        )}

        {/* Destination Marker */}
        {destinationLocation && (
          <Marker
            position={[destinationLocation.lat, destinationLocation.lng]}
            icon={L.divIcon({
              className: 'destination-icon',
              html: `
                <div style="
                  background: #ef4444;
                  width: 40px;
                  height: 40px;
                  border-radius: 50% 50% 50% 0;
                  transform: rotate(-45deg);
                  border: 4px solid white;
                  box-shadow: 0 4px 12px rgba(0,0,0,0.4);
                  display: flex;
                  align-items: center;
                  justify-content: center;
                  animation: pulse-destination 2s infinite;
                ">
                  <span style="transform: rotate(45deg); font-size: 20px;">🏁</span>
                </div>
              `,
              iconSize: [40, 40],
              iconAnchor: [20, 40]
            })}
          >
            <Popup>
              <div className="waze-popup">
                <h3>🏁 Destination</h3>
                <p>{destination}</p>
                {distanceRemaining && (
                  <p className="distance-info">
                    📍 {distanceRemaining} km away
                  </p>
                )}
              </div>
            </Popup>
          </Marker>
        )}

        {/* User Location */}
        {userLocation && (
          <Marker position={[userLocation.lat, userLocation.lng]} icon={userIcon}>
            <Popup>
              <strong>Your Location</strong>
              <br />Speed: {speed} km/h
              <br />Heading: {heading}°
            </Popup>
          </Marker>
        )}

        {/* Route Trail */}
        {routePath.length > 1 && (
          <Polyline
            positions={routePath.map(p => [p.lat, p.lng])}
            pathOptions={{
              color: '#3b82f6',
              weight: 5,
              opacity: 0.7
            }}
          />
        )}

        {routeTrail.length > 1 && (
          <Polyline
            positions={routeTrail.map(p => [p.lat, p.lng])}
            pathOptions={{
              color: '#93c5fd',
              weight: 3,
              opacity: 0.5
            }}
          />
        )}

        {/* Issue Markers */}
        {issues.map((issue) => {
          const distance = userLocation ? calculateDistance(
            userLocation.lat,
            userLocation.lng,
            issue.location.coordinates[1],
            issue.location.coordinates[0]
          ) : null;

          return (
            <Marker
              key={issue._id}
              position={[issue.location.coordinates[1], issue.location.coordinates[0]]}
              icon={getIssueIcon(issue.status)}
            >
              <Popup>
                <div className="waze-popup">
                  <h3>{issue.category}</h3>
                  <span className={`priority-badge priority-${String(issue.status).toLowerCase().replace(' ', '-')}`}>
                    {issue.status}
                  </span>
                  <p>{issue.description}</p>
                  <p><strong>Priority:</strong> {getPriorityLevel(issue)}</p>
                  {distance && (
                    <p className="distance-info">
                      📍 {Math.round(distance)}m away
                    </p>
                  )}
                </div>
              </Popup>
            </Marker>
          );
        })}

        {reports.map((report) => (
          <Marker
            key={report._id}
            position={[report.location.coordinates[1], report.location.coordinates[0]]}
            icon={getReportIcon(report.type)}
          >
            <Popup>
              <div className="waze-popup">
                <h3>{formatReportType(report.type)}</h3>
                {report.description && <p>{report.description}</p>}
                {report.fuelPrice && (
                  <p><strong>Fuel Price:</strong> {report.fuelPrice}</p>
                )}
                <p><strong>Reported:</strong> {new Date(report.createdAt).toLocaleString()}</p>
              </div>
            </Popup>
          </Marker>
        ))}
      </MapContainer>

      {/* Waze-style Bottom Alert */}
      <AnimatePresence>
        {nearbyIssues.length > 0 && travelMode && (
          <motion.div
            className="waze-alert"
            initial={{ y: 100 }}
            animate={{ y: 0 }}
            exit={{ y: 100 }}
          >
            <FaExclamationTriangle className="alert-icon" />
            <div className="alert-content">
              <strong>{nearbyIssues.length} Issue{nearbyIssues.length > 1 ? 's' : ''} Ahead</strong>
              <p>{nearbyIssues[0]?.category} - {getPriorityLevel(nearbyIssues[0])}</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Legend */}
      <div className="waze-legend">
        <div className="legend-item">
          <span className="legend-dot" style={{ background: '#ef4444' }}></span>
          Pending
        </div>
        <div className="legend-item">
          <span className="legend-dot" style={{ background: '#f97316' }}></span>
          In Progress
        </div>
        <div className="legend-item">
          <span className="legend-dot" style={{ background: '#22c55e' }}></span>
          Resolved
        </div>
      </div>

      {/* Government Notice */}
      <div className="gov-notice">
        <p>🏛️ Government Civic System - GPS for road safety alerts only</p>
      </div>
    </div>
  );
};

export default TravelMapPage;

