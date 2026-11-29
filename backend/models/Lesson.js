const mongoose = require("mongoose");

const lessonSchema = new mongoose.Schema(
  {
    topic: { 
      type: String, 
      required: true, 
      trim: true 
    },
    location: { 
      type: String, 
      required: true, 
      trim: true 
    },
    price: { 
      type: Number, 
      required: true, 
      min: 0 
    },
    space: { 
      type: Number, 
      required: true, 
      min: 0 
    },
    image: { 
      type: String, 
      default: "" 
    }
  },
  {
    timestamps: true,
    versionKey: false,
    collection: "lesson"
  }
);

module.exports = mongoose.model("Lesson", lessonSchema);
