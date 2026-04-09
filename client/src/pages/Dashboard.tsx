import { useEffect, useState } from 'react';
import Card from '../components/Card';
import api from '../services/api';
import { SpendingTrend, CategoryPie } from '../components/Chart';

type Expense = { _id: string; title: string; amount: number; category: string; date: string };

const Dashboard = () => {
  const [expenses, setExpenses] = useState<Expense[]>([]);
  const [insights, setInsights] = useState<string[]>([]);
  const [analytics, setAnalytics] = useState<{ monthlySpending: any[]; categoryBreakdown: any[] }>({
    monthlySpending: [],
    categoryBreakdown: [],
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const load = async () => {
      try {
        const [expRes, insightRes, analyticsRes] = await Promise.all([
          api.get('/expenses'),
          api.get('/ai/insights'),
          api.get('/analytics'),
        ]);
        setExpenses(expRes.data);
        setInsights(insightRes.data.insights || []);
        setAnalytics(analyticsRes.data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    load();
  }, []);

  const total = expenses.reduce((s, e) => s + e.amount, 0);

  if (loading) return <div className="text-slate-300">Loading dashboard...</div>;

  return (
    <div className="space-y-6">
      <div className="grid gap-4 sm:grid-cols-3">
        <Card title="Total Spend" className="shadow-card">
          <div className="text-3xl font-bold text-white">${total.toFixed(2)}</div>
          <p className="text-xs text-slate-400 mt-2">All-time tracked expenses</p>
        </Card>
        <Card title="Entries" className="shadow-card">
          <div className="text-3xl font-bold text-white">{expenses.length}</div>
          <p className="text-xs text-slate-400 mt-2">Expenses recorded</p>
        </Card>
        <Card title="AI Insights" className="shadow-card">
          <ul className="space-y-2 text-sm text-slate-200">
            {insights.map((i, idx) => (
              <li key={idx}>• {i}</li>
            ))}
          </ul>
        </Card>
      </div>

      <div className="grid gap-4 lg:grid-cols-3">
        <Card title="Monthly Spending" className="lg:col-span-2">
          {analytics.monthlySpending.length ? (
            <SpendingTrend data={analytics.monthlySpending} />
          ) : (
            <EmptyState />
          )}
        </Card>
        <Card title="Category Split">
          {analytics.categoryBreakdown.length ? <CategoryPie data={analytics.categoryBreakdown} /> : <EmptyState />}
        </Card>
      </div>

      <Card title="Recent Expenses">
        {expenses.length ? (
          <div className="divide-y divide-white/5">
            {expenses.slice(0, 6).map((e) => (
              <div key={e._id} className="flex items-center justify-between py-2 text-sm">
                <div>
                  <div className="text-white">{e.title}</div>
                  <div className="text-xs text-slate-400">{new Date(e.date).toLocaleDateString()}</div>
                </div>
                <div className="text-right">
                  <div className="font-semibold text-white">${e.amount.toFixed(2)}</div>
                  <div className="text-xs text-secondary">{e.category}</div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <EmptyState />
        )}
      </Card>
    </div>
  );
};

const EmptyState = () => <div className="text-sm text-slate-400">No data yet.</div>;

export default Dashboard;
