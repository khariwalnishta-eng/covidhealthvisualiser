import {
  LineChart, Line, XAxis, YAxis,
  CartesianGrid, Tooltip, ResponsiveContainer, Legend
} from 'recharts';

export default function CasesChart({ data }) {
  const chartData = data.map(d => ({
    date: d.date,
    'New Cases': d.new_cases,
    'New Deaths': d.new_deaths,
  }));

  return (
    <div style={{ background: '#1e293b', padding: '1rem', borderRadius: '12px' }}>
      <h3 style={{ color: 'white' }}>Daily Trend</h3>
      <ResponsiveContainer width="100%" height={300}>
        <LineChart data={chartData}>
          <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
          <XAxis dataKey="date" tick={{ fill: '#94a3b8', fontSize: 10 }}
            tickFormatter={v => v.slice(5)} />
          <YAxis tick={{ fill: '#94a3b8', fontSize: 10 }} />
          <Tooltip />
          <Legend />
          <Line type="monotone" dataKey="New Cases" stroke="#f59e0b" dot={false} />
          <Line type="monotone" dataKey="New Deaths" stroke="#ef4444" dot={false} />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}
