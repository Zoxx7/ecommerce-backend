const mongoose = require("mongoose");

const connectDB = async () => {
  try {
    const conn = await mongoose.connect(process.env.MONGO_URI);
    console.log(`MongoDB Connected successfully: ${conn.connection.host}`);
  } catch (error) {
    console.error(`Database connection error caught: ${error.message}`);
    process.exit(1); // Stop the server entirely if database connection breaks
  }
};

module.exports = connectDB;
