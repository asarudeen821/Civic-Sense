const connectDB = async () => {
  const mongoose = require('mongoose');

  // Ensure Mongo URI exists (development fallback)
  const MONGODB_URI = process.env.MONGODB_URI;
  if (!MONGODB_URI) {
    if (process.env.NODE_ENV === 'production') {
      console.error('❌ Missing required env var: MONGODB_URI');
      process.exit(1);
    }

    process.env.MONGODB_URI = 'mongodb://localhost:27017';
    console.warn('⚠️ MONGODB_URI is not set. Falling back to mongodb://localhost:27017 (development only).');
  }

  try {
    const conn = await mongoose.connect(process.env.MONGODB_URI, {
      useNewUrlParser: true,
      useUnifiedTopology: true
    });

    console.log(`MongoDB Connected: ${conn.connection.host}`);
    
    // Handle connection events
    mongoose.connection.on('error', (err) => {
      console.error('MongoDB connection error:', err);
    });

    mongoose.connection.on('disconnected', () => {
      console.log('MongoDB disconnected');
    });

    process.on('SIGINT', async () => {
      await mongoose.connection.close();
      console.log('MongoDB connection closed through app termination');
      process.exit(0);
    });

  } catch (error) {
    console.error(`Error: ${error.message}`);

    // In development, don't hard-crash if DB isn't available yet
    if (process.env.NODE_ENV !== 'production') {
      console.warn('⚠️ Continuing without MongoDB connection (development only).');
      return;
    }

    process.exit(1);
  }
};

module.exports = connectDB;
