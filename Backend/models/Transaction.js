const mongoose = require("mongoose");

const transactionSchema = new mongoose.Schema({
  userid: { type: String, required: true }, // Linked via Middleware
  amount: { type: Number, required: true },
  type: { type: String, required: true },
  category: { type: String, required: true },
  date: { type: Date, required: true },
  desc: { type: String }, // Optional description
}, { timestamps: true });

module.exports = mongoose.model("transactions", transactionSchema);