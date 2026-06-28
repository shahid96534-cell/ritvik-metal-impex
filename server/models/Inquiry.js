const mongoose = require("mongoose");

const InquirySchema = new mongoose.Schema({
  name: { type: String, required: true },
  company: { type: String, default: "" },
  phone: { type: String, required: true },
  email: { type: String, required: true },
  product: { type: String, default: "" },
  quantity: { type: String, default: "" },
  message: { type: String, default: "" },
  status: { type: String, default: "new" },
}, { timestamps: true });

module.exports = mongoose.model("Inquiry", InquirySchema);
