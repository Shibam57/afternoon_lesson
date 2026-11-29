const mongoose = require("mongoose");

const adminSchema = new mongoose.Schema(
  {
    email: {
      type: String,
      required: true,
      trim: true,
      lowercase: true,
      unique: true
    },
    passwordHash: { 
      type: String, 
      required: true 
    },
    role: { 
      type: String, 
      default: "admin" 
    }
  },
  {
    timestamps: true,
    versionKey: false,
    collection: "admin"
  }
);

module.exports = mongoose.model("Admin", adminSchema);
