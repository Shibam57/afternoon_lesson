const mongoose = require("mongoose");

const orderItemSchema = new mongoose.Schema(
  {
    lessonId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Lesson",
      required: true
    },
    quantity: { 
      type: Number, 
      required: true, 
      min: 1 
    }
  },
  { 
    _id: false 
  }
);

const orderSchema = new mongoose.Schema(
  {
    name: { 
      type: String, 
      required: true, 
      trim: true 
    },
    phone: { 
      type: String, 
      required: true, 
      trim: true 
    },
    items: { 
      type: [orderItemSchema], 
      required: true 
    }
  },
  {
    timestamps: true,
    versionKey: false,
    collection: "order"
  }
);

module.exports = mongoose.model("Order", orderSchema);
