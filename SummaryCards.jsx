export default function SummaryCards({ data }) {
  const cards = [
    { label: 'Total Cases', value: data.total_cases?.toLocaleString(), color: '#f59e0b' },
    { label: 'Total Deaths', value: data.total_deaths?.toLocaleString(), color: '#ef4444' },
    { label: 'Vaccinations', value: data.total_vaccinations?.toLocaleString(), color: '#10b981' },
  ];

  return (
    <div style={{ display: 'flex', gap: '1rem', margin: '1rem 0' }}>
      {cards.map(c => (
        <div key={c.label} style={{
          flex: 1, padding: '1.5rem', borderRadius: '12px',
          background: c.color, color: 'white', textAlign: 'center'
        }}>
          <h2 style={{ margin: 0 }}>{c.value ?? '—'}</h2>
          <p style={{ margin: 0 }}>{c.label}</p>
        </div>
      ))}
    </div>
  );
}