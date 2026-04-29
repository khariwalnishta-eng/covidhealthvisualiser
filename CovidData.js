const mongoose = require('mongoose');

const CovidSchema = new mongoose.Schema({
  location: String,
  date: String,
  new_cases: Number,
  total_cases: Number,
  new_deaths: Number,
  total_deaths: Number,
  total_vaccinations: Number,
  population: Number,
});

module.exports = mongoose.model('CovidData', CovidSchema);