const mongoose = require("mongoose");

const connectDB = async () => {
  try {
    const connectionInst = await mongoose.connect(process.env.MONGODB_URI);
    console.log(`MongoDB connected: ${connectionInst.connection.host}`);
  } catch (error) {
    console.error("Error connecting to MongoDB:", error.message);
    process.exit(1);
  }
};

module.exports = connectDB;
