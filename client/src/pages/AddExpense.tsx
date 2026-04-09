import { useState } from 'react';
import Card from '../components/Card';
import ExpenseForm from '../components/ExpenseForm';
import api from '../services/api';

const AddExpense = () => {
  const [status, setStatus] = useState<{ state: 'idle' | 'saving' | 'done' | 'error'; message?: string }>({ state: 'idle' });

  const saveExpense = async (payload: any) => {
    setStatus({ state: 'saving' });
    try {
      const auto = await api.post('/ai/categorize', { title: payload.title, notes: payload.notes });
      const body = { ...payload, category: payload.category || auto.data.category };
      await api.post('/expenses', body);
      setStatus({ state: 'done', message: 'Expense saved!' });
    } catch (err: any) {
      setStatus({ state: 'error', message: err.response?.data?.message || 'Failed to save' });
    }
  };

  return (
    <Card title="Add new expense" className="max-w-3xl">
      <ExpenseForm onSubmit={saveExpense} submitting={status.state === 'saving'} />
      {status.state !== 'idle' && (
        <div className="mt-3 text-sm">
          <span
            className={
              status.state === 'done'
                ? 'text-green-400'
                : status.state === 'error'
                ? 'text-red-400'
                : 'text-slate-300'
            }
          >
            {status.message}
          </span>
        </div>
      )}
    </Card>
  );
};

export default AddExpense;
