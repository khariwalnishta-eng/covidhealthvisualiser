const express = require('express');
const router = express.Router();
const CovidData = require('../models/CovidData');

router.get('/', async (req, res) => {
  try {
    const { country = 'India' } = req.query;
    const latest = await CovidData.findOne({ location: country })
      .sort({ date: -1 });
    res.json({
      country: latest.location,
      total_cases: latest.total_cases,
      total_deaths: latest.total_deaths,
      total_vaccinations: latest.total_vaccinations,
      last_updated: latest.date,
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;