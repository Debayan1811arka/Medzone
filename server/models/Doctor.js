const mongoose = require('mongoose');

const doctorSchema = new mongoose.Schema({

  name: String,

  speciality: String,

  fee: Number,

  availability: String,

  timeSlot: String,

  note: String,

});

module.exports = mongoose.model('Doctor', doctorSchema);