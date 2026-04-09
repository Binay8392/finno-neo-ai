import Card from '../components/Card';

const EmployeeDashboard = () => (
  <div className="space-y-4">
    <div className="grid gap-4 sm:grid-cols-3">
      <Card title="Reimbursements Pending">
        <div className="text-3xl font-bold text-white">$1,240</div>
        <p className="text-xs text-slate-400 mt-1">Awaiting approval</p>
      </Card>
      <Card title="Approved This Month">
        <div className="text-3xl font-bold text-white">$3,980</div>
        <p className="text-xs text-slate-400 mt-1">Payroll synced</p>
      </Card>
      <Card title="Policy Compliance">
        <div className="text-3xl font-bold text-secondary">98%</div>
        <p className="text-xs text-slate-400 mt-1">Receipts attached</p>
      </Card>
    </div>
    <Card title="Tips for employees">
      <ul className="list-disc pl-5 space-y-2 text-sm text-slate-200">
        <li>Snap receipts immediately; Finovix matches card transactions in the background.</li>
        <li>Tag trips and clients to get automatic expense routing.</li>
        <li>Set per-diem caps and get alerts before overspending.</li>
      </ul>
    </Card>
  </div>
);

export default EmployeeDashboard;
