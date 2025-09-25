const mongoose = require('mongoose');

const patientSchema = new mongoose.Schema({
  name: { type: String, required: true },
  age: { type: Number },
  gender: { type: String, required: true },
  medicalHistory: { type: String },
  contact: { type: String }
});

module.exports = mongoose.model('Patient', patientSchema);
