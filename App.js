import { useState, useEffect } from 'react';
import axios from 'axios';
import CasesChart from './components/CasesChart';
import SummaryCards from './components/SummaryCards';
import CountryPicker from './components/CountryPicker';
import './App.css';

const API = 'http://localhost:4000/api';

function App() {
  const [country, setCountry] = useState('India');
  const [summary, setSummary] = useState(null);
  const [cases, setCases] = useState([]);

  useEffect(() => {
    axios.get(`${API}/summary?country=${country}`)
      .then(r => setSummary(r.data));
    axios.get(`${API}/cases?country=${country}&limit=200`)
      .then(r => setCases(r.data));
  }, [country]);

  return (
    <div className="app">
      <h1>🦠 COVID-19 Health Dashboard</h1>
      <CountryPicker selected={country} onChange={setCountry} />
      {summary && <SummaryCards data={summary} />}
      {cases.length > 0 && <CasesChart data={cases} />}
    </div>
  );
}

export default App;
