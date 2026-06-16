const mongoose = require('mongoose');

const orderSchema = new mongoose.Schema({
  patientName: String,
  mobileNumber: String,
  whatsappAvailable: Boolean,
  email: String,
  medicines: [
    {
      name: String,
      price: Number,
      quantity: Number,
    }
  ],
  totalAmount: Number,
  paymentMethod: String,
}, { timestamps: true });

module.exports = mongoose.model('Order', orderSchema);