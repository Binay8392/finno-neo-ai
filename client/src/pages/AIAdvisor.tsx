import { useEffect, useState } from 'react';
import Card from '../components/Card';
import api from '../services/api';

const AIAdvisor = () => {
  const [insights, setInsights] = useState<string[]>([]);
  const [prompt, setPrompt] = useState('');
  const [category, setCategory] = useState('');

  useEffect(() => {
    api
      .get('/ai/insights')
      .then((res) => setInsights(res.data.insights || []))
      .catch(console.error);
  }, []);

  const categorize = async () => {
    try {
      const res = await api.post('/ai/categorize', { title: prompt, notes: '' });
      setCategory(res.data.category);
    } catch (err) {
      setCategory('Could not categorize');
    }
  };

  return (
    <div className="grid gap-4 lg:grid-cols-2">
      <Card title="AI Insights">
        <ul className="space-y-2 text-sm text-slate-200">
          {insights.length ? insights.map((i, idx) => <li key={idx}>• {i}</li>) : <li>No insights yet.</li>}
        </ul>
      </Card>
      <Card title="Categorize an expense">
        <div className="space-y-3">
          <input
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            placeholder="e.g., Uber ride to airport"
            className="w-full rounded-lg border border-white/10 bg-white/5 px-3 py-2 text-slate-100"
          />
          <button onClick={categorize} className="rounded-lg bg-primary px-4 py-2 text-sm font-semibold text-white">
            Ask AI
          </button>
          {category && <div className="text-sm text-secondary">Suggested category: {category}</div>}
        </div>
      </Card>
    </div>
  );
};

export default AIAdvisor;
