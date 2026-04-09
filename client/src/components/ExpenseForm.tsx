import { useState } from 'react';

type Props = {
  onSubmit: (payload: any) => Promise<void> | void;
  submitting?: boolean;
};

const ExpenseForm = ({ onSubmit, submitting }: Props) => {
  const [form, setForm] = useState({
    title: '',
    amount: '',
    category: '',
    date: new Date().toISOString().slice(0, 10),
    notes: '',
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit({ ...form, amount: Number(form.amount) });
  };

  return (
    <form onSubmit={submit} className="space-y-3">
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        <input
          name="title"
          value={form.title}
          onChange={handleChange}
          required
          placeholder="Title"
          className="w-full rounded-lg border border-white/10 bg-white/5 px-3 py-2 text-slate-100"
        />
        <input
          name="amount"
          type="number"
          value={form.amount}
          onChange={handleChange}
          required
          placeholder="Amount"
          className="w-full rounded-lg border border-white/10 bg-white/5 px-3 py-2 text-slate-100"
        />
        <select
          name="category"
          value={form.category}
          onChange={handleChange}
          className="w-full rounded-lg border border-white/10 bg-white/5 px-3 py-2 text-slate-100"
        >
          <option value="">Auto category</option>
          <option>food</option>
          <option>transport</option>
          <option>housing</option>
          <option>shopping</option>
          <option>entertainment</option>
          <option>health</option>
          <option>education</option>
          <option>travel</option>
        </select>
        <input
          name="date"
          type="date"
          value={form.date}
          onChange={handleChange}
          required
          className="w-full rounded-lg border border-white/10 bg-white/5 px-3 py-2 text-slate-100"
        />
      </div>
      <textarea
        name="notes"
        value={form.notes}
        onChange={handleChange}
        rows={3}
        placeholder="Notes"
        className="w-full rounded-lg border border-white/10 bg-white/5 px-3 py-2 text-slate-100"
      />
      <button
        disabled={submitting}
        className="rounded-lg bg-primary px-4 py-2 text-sm font-semibold text-white hover:bg-indigo-500 transition disabled:opacity-60"
      >
        {submitting ? 'Saving...' : 'Save Expense'}
      </button>
    </form>
  );
};

export default ExpenseForm;
