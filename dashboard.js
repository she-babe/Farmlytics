const express = require('express');
const auth = require('../middleware/auth');
const pool = require('../db/pool');
const aiService = require('../services/aiService');
const weatherService = require('../services/weatherService');

const router = express.Router();

// Farm overview
router.get('/overview', auth, async (req, res) => {
  try {
    const result = await pool.query('SELECT * FROM users WHERE id = $1', [req.user.id]);
    if (result.rows.length === 0) return res.status(404).json({ error: 'User not found.' });

    const user = result.rows[0];
    const suggestedCrop = aiService.suggestCrop(user.country, user.soil_type);
    const allSuggestions = aiService.getCropSuggestions(user.country, user.soil_type);
    const cropData = aiService.cropMarketData[suggestedCrop];

    const plantDate = new Date();
    plantDate.setDate(plantDate.getDate() + 15);
    const growthDays = cropData ? cropData.growthDays : 120;
    const daysSincePlanting = 0;
    const growthPercentage = Math.min(100, Math.round((daysSincePlanting / growthDays) * 100));

    let growthStage = 'Preparation';
    if (growthPercentage >= 90) growthStage = 'Ready to Harvest';
    else if (growthPercentage >= 70) growthStage = 'Maturing';
    else if (growthPercentage >= 40) growthStage = 'Growing';
    else if (growthPercentage >= 15) growthStage = 'Seedling';
    else if (growthPercentage >= 5) growthStage = 'Germination';

    res.json({
      farmer: {
        name: `${user.first_name} ${user.last_name}`,
        location: `${user.district}, ${user.county}, ${user.country}`,
        farmSize: user.land_size,
        soilType: user.soil_type,
      },
      suggestedCrop,
      allSuggestions,
      growthStage,
      growthPercentage,
      growthDays,
    });
  } catch (err) {
    console.error('Overview error:', err);
    res.status(500).json({ error: 'Server error.' });
  }
});

// Market insights
router.get('/market-insights', auth, async (req, res) => {
  try {
    const result = await pool.query('SELECT country, soil_type FROM users WHERE id = $1', [req.user.id]);
    if (result.rows.length === 0) return res.status(404).json({ error: 'User not found.' });

    const user = result.rows[0];
    const crop = req.query.crop || aiService.suggestCrop(user.country, user.soil_type);
    const insights = aiService.getMarketInsights(crop);

    res.json(insights);
  } catch (err) {
    console.error('Market insights error:', err);
    res.status(500).json({ error: 'Server error.' });
  }
});

// Weather forecast
router.get('/weather', auth, async (req, res) => {
  try {
    const result = await pool.query('SELECT country, district, soil_type FROM users WHERE id = $1', [req.user.id]);
    if (result.rows.length === 0) return res.status(404).json({ error: 'User not found.' });

    const user = result.rows[0];
    const crop = req.query.crop || aiService.suggestCrop(user.country, user.soil_type);

    const [currentWeather, forecast] = await Promise.all([
      weatherService.getWeatherByLocation(user.district, user.country),
      weatherService.getForecastByLocation(user.district, user.country),
    ]);

    const advice = weatherService.getWeatherAdvice(currentWeather, crop);

    res.json({
      current: currentWeather,
      forecast: forecast.list ? forecast.list.slice(0, 16) : [],
      advice,
      location: `${user.district}, ${user.country}`,
    });
  } catch (err) {
    console.error('Weather error:', err);
    res.status(500).json({ error: 'Server error.' });
  }
});

// Farm planner
router.get('/farm-planner', auth, async (req, res) => {
  try {
    const result = await pool.query('SELECT country, soil_type FROM users WHERE id = $1', [req.user.id]);
    if (result.rows.length === 0) return res.status(404).json({ error: 'User not found.' });

    const user = result.rows[0];
    const crop = req.query.crop || aiService.suggestCrop(user.country, user.soil_type);
    const plan = aiService.getFarmPlan(crop);

    res.json(plan);
  } catch (err) {
    console.error('Farm planner error:', err);
    res.status(500).json({ error: 'Server error.' });
  }
});

// Profit projection
router.get('/profit', auth, async (req, res) => {
  try {
    const result = await pool.query('SELECT country, soil_type, land_size FROM users WHERE id = $1', [req.user.id]);
    if (result.rows.length === 0) return res.status(404).json({ error: 'User not found.' });

    const user = result.rows[0];
    const crop = req.query.crop || aiService.suggestCrop(user.country, user.soil_type);
    const projection = aiService.getProfitProjection(crop, parseFloat(user.land_size) || 1);

    res.json(projection);
  } catch (err) {
    console.error('Profit error:', err);
    res.status(500).json({ error: 'Server error.' });
  }
});

// Risk alerts
router.get('/risks', auth, async (req, res) => {
  try {
    const result = await pool.query('SELECT country, district, soil_type FROM users WHERE id = $1', [req.user.id]);
    if (result.rows.length === 0) return res.status(404).json({ error: 'User not found.' });

    const user = result.rows[0];
    const crop = req.query.crop || aiService.suggestCrop(user.country, user.soil_type);

    let weather;
    try {
      weather = await weatherService.getWeatherByLocation(user.district, user.country);
    } catch (e) {
      weather = null;
    }

    const alerts = aiService.getRiskAlerts(crop, weather);
    res.json({ alerts, crop });
  } catch (err) {
    console.error('Risks error:', err);
    res.status(500).json({ error: 'Server error.' });
  }
});

// Nearby locations
router.get('/nearby', auth, async (req, res) => {
  try {
    const result = await pool.query('SELECT country, district FROM users WHERE id = $1', [req.user.id]);
    if (result.rows.length === 0) return res.status(404).json({ error: 'User not found.' });

    const user = result.rows[0];
    const locations = aiService.getNearbyLocations(user.district, user.country);
    res.json(locations);
  } catch (err) {
    console.error('Nearby error:', err);
    res.status(500).json({ error: 'Server error.' });
  }
});

module.exports = router;
