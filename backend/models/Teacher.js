const mongoose = require("mongoose");

const teacherSchema = new mongoose.Schema(
  {
    firstName: { 
      type: String, 
      required: true, 
      trim: true 
    },
    lastName: { 
      type: String, 
      required: true, 
      trim: true 
    },
    lessonIDs: [
      { 
        type: mongoose.Schema.Types.ObjectId, 
        ref: "Lesson" 
      }
    ]
  },
  {
    timestamps: true,
    versionKey: false,
    collection: "teacher"
  }
);

module.exports = mongoose.model("Teacher", teacherSchema);
