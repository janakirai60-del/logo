const mongoose = require('mongoose');

// Fail fast instead of buffering queries for 10s when MongoDB is unreachable
mongoose.set('bufferCommands', false);

const connectDB = async () => {
  try {
    const uri = process.env.MONGODB_URI;
    if (!uri) {
      console.warn('Warning: MONGODB_URI not set. Running without database.');
      return null;
    }
    const conn = await mongoose.connect(uri, {
      serverSelectionTimeoutMS: 3000,
    });

    console.log(`MongoDB Connected: ${conn.connection.host}`);
    return conn;
  } catch (error) {
    console.error(`MongoDB connection error: ${error.message}`);
    console.warn('Running without database - some features will be unavailable.');
    return null;
  }
};

module.exports = connectDB;
