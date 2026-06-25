const express = require('express');
const { authenticateToken } = require('../middleware/authMiddleware');

const router = express.Router();

router.get('/profile', authenticateToken, (req, res) => {
  res.json({ message: 'User profile', userId: req.user.userId });
});

router.put('/profile', authenticateToken, (req, res) => {
  res.json({ message: 'Profile updated', userId: req.user.userId });
});

module.exports = router;
