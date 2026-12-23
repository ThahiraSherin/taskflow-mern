const mongoose = require('mongoose');
require('dotenv').config();

module.exports = {
  MONGODB_URI: process.env.MONGO_URI || process.env.MONGODB_URI,
  PORT: process.env.PORT || 5000,
  connectDB: async () => {
    await mongoose.connect(module.exports.MONGODB_URI);
  },
};