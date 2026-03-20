const express = require('express');
const auth = require('../middleware/auth');
const pool = require('../db/pool');
const aiService = require('../services/aiService');

const router = express.Router();

router.post('/', auth, async (req, res) => {
  try {
    const { message } = req.body;
    if (!message) return res.status(400).json({ error: 'Message is required.' });

    const result = await pool.query('SELECT country, soil_type FROM users WHERE id = $1', [req.user.id]);
    const user = result.rows[0];
    const crop = aiService.suggestCrop(user?.country, user?.soil_type);

    const response = aiService.getChatResponse(message, { crop, user });
    res.json({ response, crop });
  } catch (err) {
    console.error('Chat error:', err);
    res.status(500).json({ error: 'Server error.' });
  }
});

module.exports = router;
