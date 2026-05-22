const express = require('express');
const router = express.Router();
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const db = require('../db');

// Register
router.post('/register', async (req, res) => {
  const { name, email, password } = req.body;

  const hashedPassword = await bcrypt.hash(password, 10);

  db.run(
    `INSERT INTO users(name, email, password) VALUES(?,?,?)`,
    [name, email, hashedPassword],
    function (err) {
      if (err) {
        return res.status(400).json({ error: err.message });
      }

      res.json({ message: 'User Registered' });
    }
  );
});

// Login
router.post('/login', (req, res) => {
  const { email, password } = req.body;

  db.get(
    `SELECT * FROM users WHERE email = ?`,
    [email],
    async (err, user) => {
      if (!user) {
        return res.status(404).json({ message: 'User Not Found' });
      }

      const validPass = await bcrypt.compare(password, user.password);

      if (!validPass) {
        return res.status(400).json({ message: 'Wrong Password' });
      }

      const token = jwt.sign(
        {
          id: user.id,
          role: user.role,
        },
        'secretkey'
      );

      res.json({
        token,
        role: user.role,
      });
    }
  );
});

module.exports = router;