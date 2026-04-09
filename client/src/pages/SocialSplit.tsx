import { useEffect, useState } from 'react';
import Card from '../components/Card';
import api from '../services/api';

type Split = { _id: string; friendName: string; amount: number; status: string };

const SocialSplit = () => {
  const [splits, setSplits] = useState<Split[]>([]);
  const [form, setForm] = useState({ friendName: '', amount: '', notes: '' });

  const load = async () => {
    const res = await api.get('/splits');
    setSplits(res.data);
  };

  useEffect(() => {
    load();
  }, []);

  const add = async (e: React.FormEvent) => {
    e.preventDefault();
    await api.post('/splits', { ...form, amount: Number(form.amount) });
    setForm({ friendName: '', amount: '', notes: '' });
    load();
  };

  const settle = async (id: string) => {
    await api.put(`/splits/${id}`, { status: 'settled' });
    load();
  };

  return (
    <div className="grid gap-4 lg:grid-cols-2">
      <Card title="Create Split">
        <form onSubmit={add} className="space-y-3">
          <input
            required
            placeholder="Friend name"
            value={form.friendName}
            onChange={(e) => setForm({ ...form, friendName: e.target.value })}
            className="w-full rounded-lg border border-white/10 bg-white/5 px-3 py-2 text-slate-100"
          />
          <input
            required
            type="number"
            placeholder="Amount"
            value={form.amount}
            onChange={(e) => setForm({ ...form, amount: e.target.value })}
            className="w-full rounded-lg border border-white/10 bg-white/5 px-3 py-2 text-slate-100"
          />
          <textarea
            placeholder="Notes"
            value={form.notes}
            onChange={(e) => setForm({ ...form, notes: e.target.value })}
            className="w-full rounded-lg border border-white/10 bg-white/5 px-3 py-2 text-slate-100"
          />
          <button className="rounded-lg bg-primary px-4 py-2 text-sm font-semibold text-white">Create split</button>
        </form>
      </Card>
      <Card title="Balances">
        {splits.length ? (
          <div className="space-y-3">
            {splits.map((s) => (
              <div key={s._id} className="flex items-center justify-between rounded-lg border border-white/10 bg-white/5 px-3 py-2">
                <div>
                  <div className="text-white font-semibold">{s.friendName}</div>
                  <div className="text-xs text-slate-400">${s.amount.toFixed(2)}</div>
                </div>
                <button
                  onClick={() => settle(s._id)}
                  className={`rounded-lg px-3 py-1 text-xs ${
                    s.status === 'settled' ? 'bg-green-600 text-white' : 'bg-primary text-white'
                  }`}
                >
                  {s.status === 'settled' ? 'Settled' : 'Settle'}
                </button>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-sm text-slate-400">No splits yet.</div>
        )}
      </Card>
    </div>
  );
};

export default SocialSplit;
