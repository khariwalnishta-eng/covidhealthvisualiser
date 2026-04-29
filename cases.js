const express = require('express');
const router = express.Router();
const CovidData = require('../models/CovidData');

router.get('/', async (req, res) => {
  try {
    const { country, limit = 100 } = req.query;
    const filter = country ? { location: country } : {};
    const data = await CovidData.find(filter)
      .sort({ date: 1 })
      .limit(Number(limit));
    res.json(data);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.get('/countries', async (req, res) => {
  try {
    const countries = await CovidData.distinct('location');
    res.json(countries);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;