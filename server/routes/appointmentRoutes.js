const express = require('express');
const router = express.Router();
const Appointment = require('../models/Appointment');

router.get('/', async (req, res) => {
  try {
    const appointments = await Appointment.find();
    res.json(appointments);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

router.post('/', async (req, res) => {
  try {
    const appointment = new Appointment({
      patientName: req.body.name,         // map 'name' → 'patientName'
      mobileNumber: req.body.mobileNumber,
      whatsappAvailable: req.body.whatsappAvailable,
      email: req.body.email,
      doctorName: req.body.doctorName,
      consultationFee: req.body.consultationFee,
      appointmentDate: req.body.appointmentDate,
      appointmentTime: req.body.appointmentTime,
      paymentMethod: req.body.paymentMethod,
    });

    await appointment.save();
    res.status(201).json({ message: 'Appointment booked!', appointment });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;