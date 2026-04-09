import { useNavigate } from 'react-router-dom';
import { useAuthStore } from '../hooks/useAuth';

const roles = [
  { key: 'student', desc: 'Track stipends, tuition and shared dorm bills.' },
  { key: 'employee', desc: 'Manage payroll, expenses, and reimbursements.' },
  { key: 'personal', desc: 'Stay on top of daily spending and savings.' },
];

const RoleSelection = () => {
  const navigate = useNavigate();
  const { user, setAuth, token } = useAuthStore();

  const choose = (role: string) => {
    if (user && token) setAuth(token, { ...user, role: role as any });
    navigate('/');
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-xl font-semibold text-white">Choose your mode</h1>
        <p className="text-sm text-slate-400">We’ll tailor dashboards to your goals.</p>
      </div>
      <div className="grid gap-3">
        {roles.map((role) => (
          <button
            key={role.key}
            onClick={() => choose(role.key)}
            className="flex items-center justify-between rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-left hover:border-primary/50 transition"
          >
            <div>
              <div className="text-white font-semibold capitalize">{role.key}</div>
              <div className="text-xs text-slate-400">{role.desc}</div>
            </div>
            <span className="text-secondary text-sm">Select</span>
          </button>
        ))}
      </div>
    </div>
  );
};

export default RoleSelection;
