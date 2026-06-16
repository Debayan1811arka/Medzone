const mongoose = require('mongoose');

const appointmentSchema = new mongoose.Schema({
  patientName: String,
  mobileNumber: String,
  whatsappAvailable: Boolean,
  email: String,
  doctorName: String,
  appointmentDate: String,
  appointmentTime: String,
  consultationFee: Number,
  paymentMethod: String,
});

module.exports = mongoose.model('Appointment', appointmentSchema);