const mongoose = require('mongoose');

const contactSchema = new mongoose.Schema({

  fullName: {
    type: String,
    required: true,
  },

  email: {
    type: String,
    required: true,
  },

  phoneNumber: {
    type: String,
    required: true,
  },

  message: {
    type: String,
    required: true,
  },

  attachments: [String],

  createdAt: {
    type: Date,
    default: Date.now,
  },

});

module.exports = mongoose.model('Contact', contactSchema);