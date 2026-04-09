import { Outlet, Link } from 'react-router-dom';

const AuthLayout = () => (
  <div className="min-h-screen flex flex-col items-center justify-center bg-slate-950 px-4">
    <div className="w-full max-w-md space-y-6">
      <Link to="/" className="text-center block text-2xl font-semibold text-white">
        Finno Neo <span className="text-secondary">AI</span>
      </Link>
      <div className="glass gradient-border rounded-2xl p-6">
        <Outlet />
      </div>
    </div>
  </div>
);

export default AuthLayout;
