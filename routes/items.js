const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');

router.get('/', auth, async (req, res) => {
  res.json({ message: 'Protected GET success', user: req.user });
});

router.delete('/:id', auth, async (req, res) => {
  res.json({ message: `Protected DELETE success for id ${req.params.id}`, user: req.user });
});

module.exports = router;
