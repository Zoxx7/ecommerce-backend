const mongoose = require("mongoose");

// Define the blueprint schema for product categories
const categorySchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      unique: true,
      trim: true,
    },
    description: {
      type: String,
      required: true,
    },
  },
  {
    timestamps: true, // This automatically adds createdAt and updatedAt fields for you
  },
);

// Compile and export the model so the controller can use .create(), .find(), etc.
module.exports = mongoose.model("Category", categorySchema);
