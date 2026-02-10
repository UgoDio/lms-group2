const express = require('express');
const router = express.Router();

// Simple test route for courses (you'll add real code later)
router.get('/', (req, res) => {
  res.json({ message: 'Courses route is working!' });
});

module.exports = router;