const mongoose = require("mongoose");

const itemSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true },
    category: {
      type: String,
      enum: ["movie", "music", "tvshow", "ebook", "game"],
      required: true,
    },
    description: { type: String, default: "" },
    imageUrl: { type: String, default: "" },
    rating: { type: Number, default: 0, min: 0, max: 5 },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Item", itemSchema);
