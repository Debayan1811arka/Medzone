const express = require('express');
const router = express.Router();

router.get('/', async (req, res) => {
  res.json({
    message: 'Get all doctors'
  });
});

router.post('/', async (req, res) => {
  res.json({
    message: 'Create doctor'
  });
});

router.put('/:id', async (req, res) => {
  res.json({
    message: 'Update doctor'
  });
});

router.delete('/:id', async (req, res) => {
  res.json({
    message: 'Delete doctor'
  });
});

module.exports = router;