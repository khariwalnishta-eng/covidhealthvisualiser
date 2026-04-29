import { useState, useEffect } from 'react';
import axios from 'axios';

export default function CountryPicker({ selected, onChange }) {
  const [countries, setCountries] = useState([]);

  useEffect(() => {
  axios.get('http://localhost:4000/api/cases/countries')
      .then(r => setCountries(r.data));
  }, []);

  return (
    <select
      value={selected}
      onChange={e => onChange(e.target.value)}
      style={{
        padding: '0.5rem 1rem', borderRadius: '8px',
        fontSize: '1rem', marginBottom: '1rem',
        background: '#1e293b', color: 'white', border: '1px solid #334155'
      }}
    >
      {countries.map(c => <option key={c} value={c}>{c}</option>)}
    </select>
  );
}