const mongoose = require('mongoose');

const travelReportSchema = new mongoose.Schema({
  type: {
    type: String,
    enum: [
      'accident',
      'traffic',
      'hazard',
      'closure',
      'police',
      'speed_camera',
      'red_light_camera',
      'fuel_price'
    ],
    required: true
  },
  description: {
    type: String,
    default: ''
  },
  severity: {
    type: String,
    enum: ['low', 'medium', 'high'],
    default: 'medium'
  },
  fuelPrice: {
    type: Number,
    default: null
  },
  location: {
    type: {
      type: String,
      enum: ['Point'],
      default: 'Point'
    },
    coordinates: {
      type: [Number],
      required: true
    }
  },
  address: {
    type: String,
    default: ''
  },
  reportedBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    default: null
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
});

travelReportSchema.index({ location: '2dsphere' });
travelReportSchema.index({ type: 1, createdAt: -1 });

module.exports = mongoose.model('TravelReport', travelReportSchema);
