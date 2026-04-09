import { useEffect, useState } from 'react';
import Card from '../components/Card';
import api from '../services/api';

type Goal = { _id: string; goalName: string; targetAmount: number; savedAmount: number };

const Savings = () => {
  const [goals, setGoals] = useState<Goal[]>([]);
  const [form, setForm] = useState({ goalName: '', targetAmount: '', savedAmount: '' });

  const load = async () => {
    const res = await api.get('/savings');
    setGoals(res.data);
  };
  useEffect(() => {
    load();
  }, []);

  const add = async (e: React.FormEvent) => {
    e.preventDefault();
    await api.post('/savings', {
      ...form,
      targetAmount: Number(form.targetAmount),
      savedAmount: Number(form.savedAmount || 0),
    });
    setForm({ goalName: '', targetAmount: '', savedAmount: '' });
    load();
  };

  return (
    <div className="grid gap-4 lg:grid-cols-2">
      <Card title="Create Goal">
        <form onSubmit={add} className="space-y-3">
          <input
            required
            placeholder="Goal name"
            value={form.goalName}
            onChange={(e) => setForm({ ...form, goalName: e.target.value })}
            className="w-full rounded-lg border border-white/10 bg-white/5 px-3 py-2 text-slate-100"
          />
          <input
            required
            type="number"
            placeholder="Target amount"
            value={form.targetAmount}
            onChange={(e) => setForm({ ...form, targetAmount: e.target.value })}
            className="w-full rounded-lg border border-white/10 bg-white/5 px-3 py-2 text-slate-100"
          />
          <input
            type="number"
            placeholder="Already saved"
            value={form.savedAmount}
            onChange={(e) => setForm({ ...form, savedAmount: e.target.value })}
            className="w-full rounded-lg border border-white/10 bg-white/5 px-3 py-2 text-slate-100"
          />
          <button className="rounded-lg bg-primary px-4 py-2 text-sm font-semibold text-white">Save goal</button>
        </form>
      </Card>
      <Card title="Goals">
        {goals.length ? (
          <div className="space-y-3">
            {goals.map((g) => {
              const progress = Math.min(100, Math.round((g.savedAmount / g.targetAmount) * 100));
              return (
                <div key={g._id} className="space-y-1">
                  <div className="flex justify-between text-sm">
                    <span className="text-white">{g.goalName}</span>
                    <span className="text-secondary">{progress}%</span>
                  </div>
                  <div className="h-2 rounded-full bg-white/10">
                    <div className="h-full rounded-full bg-primary" style={{ width: `${progress}%` }} />
                  </div>
                  <div className="text-xs text-slate-400">
                    ${g.savedAmount.toFixed(2)} saved / ${g.targetAmount.toFixed(2)}
                  </div>
                </div>
              );
            })}
          </div>
        ) : (
          <div className="text-sm text-slate-400">Create a goal to get started.</div>
        )}
      </Card>
    </div>
  );
};

export default Savings;
