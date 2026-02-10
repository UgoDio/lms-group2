const express = require('express');
const router = express.Router();

router.get('/', (req, res) => {
  res.json({ message: 'Discussions route is working!' });
});

module.exports = router;