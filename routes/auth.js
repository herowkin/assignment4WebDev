const express = require('express');
const jwt = require('jsonwebtoken');
const router = express.Router();

router.post('/login', async (req, res) => {
  const { email } = req.body;
  const userPayload = { userId: '12345', email, role: 'admin' };
  const token = jwt.sign(userPayload, process.env.JWT_SECRET, { expiresIn: '1h' });
  res.json({ token });
});

module.exports = router;
