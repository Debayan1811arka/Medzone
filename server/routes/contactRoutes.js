const express = require('express');
const router = express.Router();

const Contact = require('../models/Contact');

// Get all messages
router.get('/', async (req, res) => {

  try {

    const messages = await Contact.find()
      .sort({ createdAt: -1 });

    res.json(messages);

  } catch (error) {

    res.status(500).json({
      message: error.message,
    });

  }

});

// Create message
router.post('/', async (req, res) => {

  try {

    const contact = new Contact({
      fullName: req.body.fullName,
      email: req.body.email,
      phoneNumber: req.body.phoneNumber,
      message: req.body.message,
      attachments: req.body.attachments || [],
    });

    await contact.save();

    res.status(201).json({
      message: 'Message sent successfully!',
      contact,
    });

  } catch (error) {

    res.status(500).json({
      message: error.message,
    });

  }

});

module.exports = router;