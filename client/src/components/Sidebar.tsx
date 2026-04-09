import { NavLink } from 'react-router-dom';
import { ReactNode } from 'react';
import clsx from 'clsx';

type Item = { to: string; label: string; icon?: ReactNode };

const navItems: Item[] = [
  { to: '/', label: 'Dashboard' },
  { to: '/employee', label: 'Employee' },
  { to: '/analytics', label: 'Analytics' },
  { to: '/add-expense', label: 'Add Expense' },
  { to: '/ai-advisor', label: 'AI Advisor' },
  { to: '/investments', label: 'Investments' },
  { to: '/savings', label: 'Savings' },
  { to: '/social-splits', label: 'Social Splits' },
];

const Sidebar = () => (
  <aside className="glass h-full w-64 border-r border-white/5 p-4 hidden md:block">
    <div className="mb-6 text-sm uppercase tracking-wide text-slate-400">Navigation</div>
    <nav className="space-y-2">
      {navItems.map((item) => (
        <NavLink
          key={item.to}
          to={item.to}
          className={({ isActive }) =>
            clsx(
              'block rounded-lg px-3 py-2 text-sm font-medium transition',
              isActive
                ? 'bg-primary/20 text-white border border-primary/40'
                : 'text-slate-300 hover:bg-white/5 hover:text-white'
            )
          }
        >
          {item.label}
        </NavLink>
      ))}
    </nav>
  </aside>
);

export default Sidebar;
