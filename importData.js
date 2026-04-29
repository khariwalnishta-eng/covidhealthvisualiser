const mongoose = require('mongoose');
const csv = require('csvtojson');
const path = require('path');
require('dotenv').config();
const CovidData = require('./models/CovidData');

const ALLOWED_COUNTRIES = ['India', 'United States', 'United Kingdom', 'Brazil', 'Germany'];

async function importData() {
  await mongoose.connect(process.env.MONGO_URI);
  console.log('✅ Connected to MongoDB');

  console.log('⏳ Reading local CSV file...');
  const filePath = path.join(__dirname, 'owid-covid-data.csv');
  const records = await csv().fromFile(filePath);

  const filtered = records
    .filter(r => ALLOWED_COUNTRIES.includes(r.location) && r.new_cases)
    .map(r => ({
      location: r.location,
      date: r.date,
      new_cases: Number(r.new_cases) || 0,
      total_cases: Number(r.total_cases) || 0,
      new_deaths: Number(r.new_deaths) || 0,
      total_deaths: Number(r.total_deaths) || 0,
      total_vaccinations: Number(r.total_vaccinations) || 0,
      population: Number(r.population) || 0,
    }));

  await CovidData.deleteMany({});
  await CovidData.insertMany(filtered);
  console.log(`✅ Imported ${filtered.length} records into MongoDB!`);
  process.exit();
}

importData().catch(console.error);
