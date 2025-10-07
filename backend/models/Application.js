// backend/models/Application.js
const mongoose = require('mongoose');

const ApplicationSchema = new mongoose.Schema({
  company: { type: String, required: true },
  role: { type: String, required: true },
  status: { type: String, default: 'Applied' },
  dateApplied: { type: Date, default: Date.now },
  notes: { type: String }
});

module.exports = mongoose.model('Application', ApplicationSchema);
