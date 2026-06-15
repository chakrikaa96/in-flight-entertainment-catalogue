const mongoose = require("mongoose");

const itemSchema = new mongoose.Schema({
  title: { type: String, required: true },

  category: {
    type: String,
    enum: ["movie", "music", "tvshow", "ebook", "game"],
    required: true
  },

  description: String,
  imageUrl: String,
  rating: { type: Number, default: 0 }
});

module.exports = mongoose.model("Item", itemSchema);