require("dotenv").config();
const bcrypt = require("bcrypt");
const { connectDB, closeDB } = require("../db/mongoDB.js");
const Admin = require("../models/Admin.js");

async function createAdmin() {
  try {
    await connectDB();

    const email = process.env.ADMIN_EMAIL?.trim().toLowerCase();
    const password = process.env.ADMIN_PASSWORD;

    if (!email || !password || password.length < 8) {
      throw new Error(
        "Provide ADMIN_EMAIL and an ADMIN_PASSWORD of at least 8 characters"
      );
    }

    // Ensure the original admin.email unique index exists.
    await Admin.init();

    const existingAdmin = await Admin.findOne({ email }).lean();
    if (existingAdmin) {
      console.log("Admin already exists");
      return;
    }

    const admin = await Admin.create({
      email,
      passwordHash: await bcrypt.hash(password, 12),
      role: "admin"
    });

    console.log("Admin created successfully");
    console.log("Admin ID:", admin._id.toString());
  } catch (error) {
    console.error("Error creating admin:", error.message);
    process.exitCode = 1;
  } finally {
    await closeDB();
  }
}

createAdmin();
