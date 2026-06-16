require('dotenv').config({ path: __dirname + '/.env' });

const express = require('express');
const cors = require('cors');

const doctorRoutes = require('./routes/doctorRoutes');
const medicineRoutes = require('./routes/medicineRoutes');
const appointmentRoutes = require('./routes/appointmentRoutes');
const orderRoutes = require('./routes/orderRoutes');
const contactRoutes = require('./routes/contactRoutes');

// ADD THIS - tells us exactly which one is broken
console.log('doctorRoutes:', doctorRoutes);
console.log('medicineRoutes:', medicineRoutes);
console.log('appointmentRoutes:', appointmentRoutes);
console.log('orderRoutes:', orderRoutes);
console.log('contactRoutes:', contactRoutes);

const app = express();

app.use(cors());
app.use(express.json());

app.get('/', (req, res) => {
  res.send('MedZone API Running');
});

app.use('/api/doctors', doctorRoutes);
app.use('/api/medicines', medicineRoutes);
app.use('/api/appointments', appointmentRoutes);
app.use('/api/orders', orderRoutes);
app.use('/api/contact', contactRoutes);

module.exports = app;