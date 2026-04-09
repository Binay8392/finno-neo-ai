import { ResponsiveContainer, LineChart, Line, XAxis, YAxis, Tooltip, PieChart, Pie, Cell } from 'recharts';

const colors = ['#6366f1', '#22d3ee', '#a855f7', '#f59e0b', '#10b981', '#ef4444'];

type LineProps = { data: { month: string; total: number }[] };
type PieProps = { data: { category: string; total: number }[] };

export const SpendingTrend = ({ data }: LineProps) => (
  <ResponsiveContainer width="100%" height={260}>
    <LineChart data={data}>
      <XAxis dataKey="month" stroke="#94a3b8" />
      <YAxis stroke="#94a3b8" />
      <Tooltip />
      <Line type="monotone" dataKey="total" stroke="#6366f1" strokeWidth={3} dot={false} />
    </LineChart>
  </ResponsiveContainer>
);

export const CategoryPie = ({ data }: PieProps) => (
  <ResponsiveContainer width="100%" height={240}>
    <PieChart>
      <Pie data={data} dataKey="total" nameKey="category" outerRadius={90} innerRadius={50} label>
        {data.map((_, idx) => (
          <Cell key={idx} fill={colors[idx % colors.length]} />
        ))}
      </Pie>
      <Tooltip />
    </PieChart>
  </ResponsiveContainer>
);
