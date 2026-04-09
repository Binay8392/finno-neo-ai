import { useEffect, useState } from 'react';
import Card from '../components/Card';
import { SpendingTrend, CategoryPie } from '../components/Chart';
import api from '../services/api';

const Analytics = () => {
  const [data, setData] = useState<{ monthlySpending: any[]; categoryBreakdown: any[] }>({
    monthlySpending: [],
    categoryBreakdown: [],
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const load = async () => {
      try {
        const res = await api.get('/analytics');
        setData(res.data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    load();
  }, []);

  if (loading) return <div className="text-slate-300">Crunching numbers...</div>;

  return (
    <div className="grid gap-4 lg:grid-cols-3">
      <Card title="Spending Trend" className="lg:col-span-2">
        {data.monthlySpending.length ? <SpendingTrend data={data.monthlySpending} /> : <Empty />}
      </Card>
      <Card title="Category Breakdown">{data.categoryBreakdown.length ? <CategoryPie data={data.categoryBreakdown} /> : <Empty />}</Card>
    </div>
  );
};

const Empty = () => <div className="text-sm text-slate-400">Add expenses to see analytics.</div>;

export default Analytics;
