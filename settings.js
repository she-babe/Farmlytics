const express = require('express');
const auth = require('../middleware/auth');
const pool = require('../db/pool');

const router = express.Router();

// Update theme
router.put('/theme', auth, async (req, res) => {
  try {
    const { theme } = req.body;
    if (!['light', 'dark', 'system'].includes(theme)) {
      return res.status(400).json({ error: 'Invalid theme. Must be light, dark, or system.' });
    }
    await pool.query('UPDATE users SET theme = $1 WHERE id = $2', [theme, req.user.id]);
    res.json({ message: 'Theme updated.', theme });
  } catch (err) {
    res.status(500).json({ error: 'Server error.' });
  }
});

// Update language
router.put('/language', auth, async (req, res) => {
  try {
    const { language } = req.body;
    if (!['en', 'sw'].includes(language)) {
      return res.status(400).json({ error: 'Invalid language. Must be en or sw.' });
    }
    await pool.query('UPDATE users SET language = $1 WHERE id = $2', [language, req.user.id]);
    res.json({ message: 'Language updated.', language });
  } catch (err) {
    res.status(500).json({ error: 'Server error.' });
  }
});

// Update profile
router.put('/profile', auth, async (req, res) => {
  try {
    const { firstName, lastName, phone, country, county, district, landSize, soilType } = req.body;
    const result = await pool.query(
      `UPDATE users SET 
        first_name = COALESCE($1, first_name),
        last_name = COALESCE($2, last_name),
        phone = COALESCE($3, phone),
        country = COALESCE($4, country),
        county = COALESCE($5, county),
        district = COALESCE($6, district),
        land_size = COALESCE($7, land_size),
        soil_type = COALESCE($8, soil_type)
      WHERE id = $9 RETURNING id, first_name, last_name, email, phone, country, county, district, land_size, soil_type, onboarding_complete, language, theme`,
      [firstName, lastName, phone, country, county, district, landSize, soilType, req.user.id]
    );
    res.json({ user: result.rows[0] });
  } catch (err) {
    res.status(500).json({ error: 'Server error.' });
  }
});

module.exports = router;
