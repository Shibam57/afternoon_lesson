const mongoose = require("mongoose");

/**
 * Connect Mongoose to the same database the native driver used.
 * Collection names are explicitly set in models/ to avoid pluralization.
 */
async function connectDB() {
  if (mongoose.connection.readyState === 1) {
    return mongoose.connection;
  }

  if (!process.env.MONGODB_URI) {
    throw new Error("MONGODB_URI is not configured");
  }

  try {
    await mongoose.connect(process.env.MONGODB_URI, {
      dbName: process.env.DB_NAME || "afterschool"
    });

    await mongoose.connection.db.admin().ping();
    console.log("MongoDB connected successfully (Mongoose)");
    return mongoose.connection;
  } catch (error) {
    await mongoose.disconnect();
    throw error;
  }
}

async function closeDB() {
  await mongoose.disconnect();
}

module.exports = { connectDB, closeDB };
