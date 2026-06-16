const mongoose = require('mongoose');

const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log('Connected to MongoDB');
  } catch (error) {
    console.error(`MongoDB Error: ${error.message}`);
    // process.exit(1) removed temporarily
  }
};

module.exports = connectDB;