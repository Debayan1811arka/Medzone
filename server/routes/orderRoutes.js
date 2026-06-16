const express = require('express');
const router = express.Router();
const Order = require('../models/Order');
const Medicine = require('../models/Medicine');

router.get('/', async (req, res) => {
  try {
    const orders = await Order.find();
    res.json(orders);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

router.post('/', async (req, res) => {

  try {

    // Check stock availability
    for (const item of req.body.medicines) {

      const medicine = await Medicine.findOne({
        name: item.name,
      });

      if (!medicine) {

        return res.status(404).json({
          message: `${item.name} not found`,
        });

      }

      if (medicine.stock < item.quantity) {

        return res.status(400).json({
          message: `${item.name} has only ${medicine.stock} units left`,
        });

      }

    }

    // Deduct stock
    for (const item of req.body.medicines) {

      await Medicine.findOneAndUpdate(
        {
          name: item.name,
        },
        {
          $inc: {
            stock: -item.quantity,
          },
        }
      );

    }

    // Save order
    const order = new Order({
      patientName: req.body.name,
      mobileNumber: req.body.mobileNumber,
      whatsappAvailable: req.body.whatsappAvailable,
      email: req.body.email,
      medicines: req.body.medicines,
      totalAmount: req.body.totalAmount,
      paymentMethod: req.body.paymentMethod,
    });

    await order.save();

    res.status(201).json({
      message: 'Order placed!',
      order,
    });

  } catch (error) {

    res.status(500).json({
      message: error.message,
    });

  }

});

module.exports = router;