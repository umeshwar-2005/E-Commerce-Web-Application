const express = require('express');
const router = express.Router();
const db = require('../db');
const authMiddleware = require('../middleware/authMiddleware');

// Place Order
router.post('/', authMiddleware, (req, res) => {
  const { items, total } = req.body;

  db.run(
    `INSERT INTO orders(userId, items, total)
     VALUES(?,?,?)`,
    [req.user.id, JSON.stringify(items), total],
    function (err) {
      if (err) {
        return res.status(400).json({ error: err.message });
      }

      res.json({ message: 'Order Placed' });
    }
  );
});

// User Orders
router.get('/', authMiddleware, (req, res) => {
  db.all(
    `SELECT * FROM orders WHERE userId = ?`,
    [req.user.id],
    (err, rows) => {
      if (err) {
        return res.status(400).json({ error: err.message });
      }

      res.json(rows);
    }
  );
});

module.exports = router;