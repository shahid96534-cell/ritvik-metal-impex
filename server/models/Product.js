const mongoose = require("mongoose");

const ProductSchema = new mongoose.Schema({
  name: { type: String, required: true },
  category: { type: String, required: true },
  description: { type: String, default: "" },
  specifications: { type: mongoose.Schema.Types.Mixed, default: {} },
  image: { type: String, default: null },
}, { timestamps: true });

module.exports = mongoose.model("Product", ProductSchema);
