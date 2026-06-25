const express = require('express');
const { authenticateToken } = require('../middleware/authMiddleware');

const router = express.Router();

router.get('/', (req, res) => {
  res.json({ message: 'Get all posts', posts: [] });
});

router.post('/', authenticateToken, (req, res) => {
  res.status(201).json({ message: 'Post created', userId: req.user.userId });
});

router.get('/:id', (req, res) => {
  res.json({ message: 'Get post by ID', postId: req.params.id });
});

module.exports = router;
