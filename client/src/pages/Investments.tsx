import { useEffect, useState } from 'react';
import Card from '../components/Card';
import api from '../services/api';

type Investment = {
  _id: string;
  type: string;
  amount: number;
  returns: number;
  date: string;
};

const Investments = () => {
  const [items, setItems] = useState<Investment[]>([]);
  const [summary, setSummary] = useState({ totalInvested: 0, totalReturns: 0 });
  const [form, setForm] = useState({ type: '', amount: '', returns: '', date: new Date().toISOString().slice(0, 10) });

  const load = async () => {
    const res = await api.get('/investments');
    setItems(res.data.investments);
    setSummary(res.data.summary);
  };

  useEffect(() => {
    load();
  }, []);

  const add = async (e: React.FormEvent) => {
    e.preventDefault();
    await api.post('/investments', {
      ...form,
      amount: Number(form.amount),
      returns: Number(form.returns || 0),
    });
    setForm({ ...form, type: '', amount: '', returns: '' });
    load();
  };

  return (
    <div className="grid gap-4 lg:grid-cols-3">
      <Card title="Portfolio Summary">
        <div className="text-sm space-y-2">
          <div className="flex justify-between">
            <span>Total Invested</span>
            <span className="font-semibold text-white">${summary.totalInvested.toFixed(2)}</span>
          </div>
          <div className="flex justify-between">
            <span>Total Returns</span>
            <span className="font-semibold text-secondary">${summary.totalReturns.toFixed(2)}</span>
          </div>
        </div>
      </Card>
      <Card title="Add Investment" className="lg:col-span-2">
        <form onSubmit={add} className="grid gap-3 sm:grid-cols-2">
          <input
            required
            placeholder="Type (ETF, Stock, Crypto)"
            value={form.type}
            onChange={(e) => setForm({ ...form, type: e.target.value })}
            className="rounded-lg border border-white/10 bg-white/5 px-3 py-2 text-slate-100"
          />
          <input
            required
            type="number"
            placeholder="Amount"
            value={form.amount}
            onChange={(e) => setForm({ ...form, amount: e.target.value })}
            className="rounded-lg border border-white/10 bg-white/5 px-3 py-2 text-slate-100"
          />
          <input
            type="number"
            placeholder="Returns"
            value={form.returns}
            onChange={(e) => setForm({ ...form, returns: e.target.value })}
            className="rounded-lg border border-white/10 bg-white/5 px-3 py-2 text-slate-100"
          />
          <input
            type="date"
            value={form.date}
            onChange={(e) => setForm({ ...form, date: e.target.value })}
            className="rounded-lg border border-white/10 bg-white/5 px-3 py-2 text-slate-100"
          />
          <button className="rounded-lg bg-primary px-4 py-2 text-sm font-semibold text-white sm:col-span-2">
            Save
          </button>
        </form>
      </Card>
      <Card title="Holdings" className="lg:col-span-3">
        {items.length ? (
          <div className="overflow-auto">
            <table className="w-full text-sm">
              <thead className="text-slate-400">
                <tr>
                  <th className="py-2 text-left">Type</th>
                  <th className="py-2 text-right">Amount</th>
                  <th className="py-2 text-right">Returns</th>
                  <th className="py-2 text-right">Date</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5">
                {items.map((i) => (
                  <tr key={i._id}>
                    <td className="py-2">{i.type}</td>
                    <td className="py-2 text-right">${i.amount.toFixed(2)}</td>
                    <td className="py-2 text-right text-secondary">${i.returns.toFixed(2)}</td>
                    <td className="py-2 text-right">{new Date(i.date).toLocaleDateString()}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <div className="text-sm text-slate-400">Add your first investment.</div>
        )}
      </Card>
    </div>
  );
};

export default Investments;
