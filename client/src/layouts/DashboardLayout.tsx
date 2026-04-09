import { Outlet } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Sidebar from '../components/Sidebar';

const DashboardLayout = () => (
  <div className="min-h-screen bg-slate-950 text-slate-100">
    <Navbar />
    <div className="mx-auto flex max-w-7xl gap-6 px-6 py-6">
      <Sidebar />
      <main className="flex-1">
        <Outlet />
      </main>
    </div>
  </div>
);

export default DashboardLayout;
