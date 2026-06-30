const axios = require('axios');
const TravelReport = require('../models/TravelReport');

const GOOGLE_API_KEY = process.env.GOOGLE_MAPS_API_KEY;

const stripHtml = (value) => value.replace(/<[^>]*>/g, '').trim();

const normalizeLocation = (loc) => {
  if (!loc) return null;
  if (typeof loc === 'string') return loc;
  if (typeof loc.lat === 'number' && typeof loc.lng === 'number') {
    return `${loc.lat},${loc.lng}`;
  }
  return null;
};

const decodePolyline = (encoded) => {
  let index = 0;
  const len = encoded.length;
  let lat = 0;
  let lng = 0;
  const coordinates = [];

  while (index < len) {
    let b = 0;
    let shift = 0;
    let result = 0;
    do {
      b = encoded.charCodeAt(index++) - 63;
      result |= (b & 0x1f) << shift;
      shift += 5;
    } while (b >= 0x20);
    const dlat = (result & 1) ? ~(result >> 1) : result >> 1;
    lat += dlat;

    shift = 0;
    result = 0;
    do {
      b = encoded.charCodeAt(index++) - 63;
      result |= (b & 0x1f) << shift;
      shift += 5;
    } while (b >= 0x20);
    const dlng = (result & 1) ? ~(result >> 1) : result >> 1;
    lng += dlng;

    coordinates.push({ lat: lat / 1e5, lng: lng / 1e5 });
  }

  return coordinates;
};

exports.geocode = async (req, res) => {
  try {
    const { address } = req.query;
    
    console.log('Geocode request for:', address);
    
    if (!address || address.trim() === '') {
      return res.status(400).json({
        success: false,
        message: 'Address is required'
      });
    }

    // Use OpenStreetMap Nominatim as fallback if Google API key not configured
    if (!GOOGLE_API_KEY) {
      console.log('Using OpenStreetMap Nominatim for geocoding');
      try {
        const response = await axios.get('https://nominatim.openstreetmap.org/search', {
          params: {
            q: address.trim(),
            format: 'json',
            limit: 1,
            addressdetails: 1
          },
          headers: {
            'User-Agent': 'CivicSenseApp/1.0'
          },
          timeout: 10000
        });

        console.log('Nominatim response:', response.data);

        const result = response.data?.[0];
        if (!result) {
          return res.status(404).json({
            success: false,
            message: 'Location not found. Try a nearby city or state.'
          });
        }

        return res.status(200).json({
          success: true,
          data: {
            address: result.display_name,
            location: {
              lat: parseFloat(result.lat),
              lng: parseFloat(result.lon)
            }
          }
        });
      } catch (error) {
        console.error('Nominatim error:', error.message);
        return res.status(500).json({
          success: false,
          message: 'Failed to geocode address',
          error: error.message
        });
      }
    }

    // Use Google Maps API if key is available
    const response = await axios.get('https://maps.googleapis.com/maps/api/geocode/json', {
      params: { address: address.trim(), key: GOOGLE_API_KEY },
      timeout: 10000
    });

    const result = response.data?.results?.[0];
    if (!result) {
      return res.status(404).json({
        success: false,
        message: 'Location not found'
      });
    }

    res.status(200).json({
      success: true,
      data: {
        address: result.formatted_address,
        location: result.geometry.location
      }
    });
  } catch (error) {
    console.error('Geocode error:', error.message);
    res.status(500).json({
      success: false,
      message: 'Failed to geocode address',
      error: error.message
    });
  }
};

exports.route = async (req, res) => {
  try {
    if (!GOOGLE_API_KEY) {
      return res.status(400).json({
        success: false,
        message: 'Google Maps API key is not configured'
      });
    }

    const { origin, destination, mode = 'driving', avoid } = req.body;
    const normalizedOrigin = normalizeLocation(origin);
    const normalizedDestination = normalizeLocation(destination);

    if (!normalizedOrigin || !normalizedDestination) {
      return res.status(400).json({
        success: false,
        message: 'Origin and destination are required'
      });
    }

    const response = await axios.get('https://maps.googleapis.com/maps/api/directions/json', {
      params: {
        origin: normalizedOrigin,
        destination: normalizedDestination,
        mode,
        avoid,
        departure_time: 'now',
        traffic_model: 'best_guess',
        key: GOOGLE_API_KEY
      },
      timeout: 10000
    });

    const route = response.data?.routes?.[0];
    const leg = route?.legs?.[0];

    if (!route || !leg) {
      return res.status(404).json({
        success: false,
        message: 'Route not found'
      });
    }

    const steps = (leg.steps || []).map((step) => ({
      instruction: stripHtml(step.html_instructions || ''),
      distance: step.distance?.text || '',
      duration: step.duration?.text || '',
      start_location: step.start_location,
      end_location: step.end_location,
      maneuver: step.maneuver || ''
    }));

    const polyline = route.overview_polyline?.points || '';

    res.status(200).json({
      success: true,
      data: {
        summary: route.summary,
        distance: leg.distance?.text || '',
        duration: leg.duration?.text || '',
        duration_in_traffic: leg.duration_in_traffic?.text || leg.duration?.text || '',
        duration_in_traffic_value: leg.duration_in_traffic?.value || leg.duration?.value || 0,
        duration_value: leg.duration?.value || 0,
        start_address: leg.start_address,
        end_address: leg.end_address,
        steps,
        polyline,
        polyline_points: decodePolyline(polyline)
      }
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Failed to fetch route',
      error: error.message
    });
  }
};

exports.createReport = async (req, res) => {
  try {
    const { type, description, severity, fuelPrice, location, address } = req.body;
    if (!type || !location || !Array.isArray(location.coordinates)) {
      return res.status(400).json({
        success: false,
        message: 'Report type and location are required'
      });
    }

    const report = await TravelReport.create({
      type,
      description: description || '',
      severity: severity || 'medium',
      fuelPrice: fuelPrice ?? null,
      location,
      address: address || '',
      reportedBy: req.user?.id || null
    });

    res.status(201).json({
      success: true,
      data: report
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Failed to create report',
      error: error.message
    });
  }
};

exports.getReports = async (req, res) => {
  try {
    const { lat, lng, radius = 2000, types, since } = req.query;
    const query = {};

    if (types) {
      query.type = { $in: types.split(',').map((t) => t.trim()) };
    }

    if (since) {
      query.createdAt = { $gte: new Date(since) };
    }

    if (lat && lng) {
      query.location = {
        $near: {
          $geometry: {
            type: 'Point',
            coordinates: [Number(lng), Number(lat)]
          },
          $maxDistance: Number(radius)
        }
      };
    }

    const reports = await TravelReport.find(query).sort({ createdAt: -1 }).limit(500);

    res.status(200).json({
      success: true,
      data: reports
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Failed to fetch reports',
      error: error.message
    });
  }
};
