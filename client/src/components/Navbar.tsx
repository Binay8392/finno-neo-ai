import { useAuthStore } from '../hooks/useAuth';
import { Link, useNavigate } from 'react-router-dom';

const Navbar = () => {
  const navigate = useNavigate();
  const { user, logout } = useAuthStore();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <header className="glass sticky top-0 z-30 border-b border-white/5">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-3">
        <Link to="/" className="text-lg font-semibold text-white">
          Finno Neo <span className="text-secondary">AI</span>
        </Link>
        <div className="flex items-center gap-4 text-sm text-slate-200">
          {user && (
            <>
              <span className="px-3 py-1 rounded-full bg-white/5 border border-white/10">
                {user.role.toUpperCase()}
              </span>
              <span>{user.name}</span>
            </>
          )}
          <button
            onClick={handleLogout}
            className="rounded-lg bg-primary px-4 py-2 text-sm font-semibold text-white shadow-card hover:bg-indigo-500 transition"
          >
            Logout
          </button>
        </div>
      </div>
    </header>
  );
};

export default Navbar;
