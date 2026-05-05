const mongoose = require("mongoose");

const leadSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    trim: true
  },

  email: {
    type: String,
    required: true,
    trim: true
  },

  source: {
    type: String,
    enum: ["Website", "Referral"],
    default: "Website"
  },

  status: {
    type: String,
    enum: ["new", "contacted", "converted"],
    default: "new"
  },

  notes: {
    type: String,
    default: ""
  },

  followUpDate: {
    type: Date,
    default: null
  }

}, { timestamps: true });

module.exports = mongoose.model("Lead", leadSchema);