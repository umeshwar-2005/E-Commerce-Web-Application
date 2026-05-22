const express = require('express');
const router = express.Router();

router.get('/', (req, res) => {
  res.json([
    {
      id: 1,
      name: 'Laptop',
      price: 50000,
      image: 'https://via.placeholder.com/200',
      description: 'Gaming Laptop'
    }
  ]);
});

module.exports = router;