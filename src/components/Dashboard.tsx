import React from 'react';
import { LayoutDashboard, BarChart3, Boxes, Users, ShieldCheck, TrendingUp, AlertTriangle, Settings } from 'lucide-react';

const Dashboard: React.FC = () => {
  return (
    <section className="w-full grid grid-cols-1 lg:grid-cols-12 gap-6">
      {/* Sidebar (desktop) */}
      <aside className="hidden lg:block lg:col-span-3 bg-white rounded-xl border shadow-sm p-4 h-max sticky top-20">
        <div className="flex items-center gap-2 text-gray-800 font-semibold mb-3">
          <LayoutDashboard className="w-4 h-4 text-blue-600" />
          <span>Workspace</span>
        </div>
        <ul className="space-y-1">
          {[{icon: LayoutDashboard, label:'Home'}, {icon: BarChart3, label:'Analytics'}, {icon: Boxes, label:'Inventory'}, {icon: Users, label:'CRM'}, {icon: TrendingUp, label:'Pricing'}, {icon: ShieldCheck, label:'Compliance'}, {icon: Settings, label:'Settings'}].map(({icon:Icon,label}) => (
            <li key={label}>
              <button className="w-full flex items-center gap-2 text-left px-3 py-2 rounded-md hover:bg-gray-50 text-gray-700">
                <Icon className="w-4 h-4 text-gray-500" />
                {label}
              </button>
            </li>
          ))}
        </ul>
        <div className="mt-4 p-3 rounded-lg bg-gradient-to-br from-blue-50 to-indigo-50 border">
          <p className="text-sm text-gray-700 font-medium">Quick Tip</p>
          <p className="text-xs text-gray-600 mt-1">Automate replenishment to avoid low-stock surprises.</p>
        </div>
      </aside>

      {/* Main content */}
      <div className="lg:col-span-9 space-y-6">
        {/* Mobile nav (hidden on lg) */}
        <div className="lg:hidden -mt-2">
          <div className="bg-white rounded-xl border shadow-sm p-3 overflow-x-auto">
            <div className="flex items-center gap-2 min-w-max">
              {[{icon: LayoutDashboard, label:'Home'}, {icon: BarChart3, label:'Analytics'}, {icon: Boxes, label:'Inventory'}, {icon: Users, label:'CRM'}, {icon: TrendingUp, label:'Pricing'}, {icon: ShieldCheck, label:'Compliance'}, {icon: Settings, label:'Settings'}].map(({icon:Icon,label}) => (
                <button key={label} className="flex items-center gap-2 px-3 py-2 rounded-lg border bg-white hover:bg-gray-50 text-sm">
                  <Icon className="w-4 h-4 text-gray-500" />
                  {label}
                </button>
              ))}
            </div>
          </div>
        </div>
        {/* Header */}
        <div className="bg-white rounded-xl border shadow-sm p-4 flex flex-col sm:flex-row sm:items-center gap-3 justify-between">
          <div>
            <h2 className="text-xl font-semibold text-gray-900">Overview</h2>
            <p className="text-sm text-gray-600">Today’s summary and recent performance</p>
          </div>
          <div className="flex items-center gap-2">
            <button className="px-3 py-2 rounded-lg border hover:bg-gray-50 text-sm">Export</button>
            <button className="px-3 py-2 rounded-lg bg-blue-600 text-white hover:bg-blue-700 text-sm">Create Report</button>
          </div>
        </div>

        {/* KPI Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
          <div className="bg-white rounded-xl border shadow-sm p-4">
            <div className="flex items-center justify-between">
              <p className="text-sm text-gray-500">Inventory Status</p>
              <Boxes className="w-4 h-4 text-gray-400" />
            </div>
            <div className="mt-2 flex items-end gap-2">
              <p className="text-3xl font-semibold text-gray-900">1,248</p>
              <span className="text-xs text-green-600">in-stock</span>
            </div>
            <div className="mt-3 h-1.5 w-full bg-gray-100 rounded">
              <div className="h-1.5 bg-green-500 rounded" style={{width:'78%'}} />
            </div>
            <p className="mt-1 text-xs text-amber-600 flex items-center gap-1"><AlertTriangle className="w-3 h-3" /> 12 low-stock alerts</p>
          </div>

          <div className="bg-white rounded-xl border shadow-sm p-4">
            <div className="flex items-center justify-between">
              <p className="text-sm text-gray-500">Sales Trends</p>
              <BarChart3 className="w-4 h-4 text-gray-400" />
            </div>
            <div className="mt-2 flex items-baseline gap-2">
              <p className="text-3xl font-semibold text-gray-900">+14%</p>
              <span className="text-xs text-gray-500">vs last week</span>
            </div>
            <div className="mt-3 h-24 rounded-md bg-gray-100 flex items-center justify-center text-gray-400 text-xs">Chart Placeholder</div>
          </div>

          <div className="bg-white rounded-xl border shadow-sm p-4">
            <div className="flex items-center justify-between">
              <p className="text-sm text-gray-500">Customer Engagement</p>
              <Users className="w-4 h-4 text-gray-400" />
            </div>
            <p className="mt-2 text-3xl font-semibold text-gray-900">82%</p>
            <p className="text-xs text-gray-500">CRM snapshot this week</p>
            <div className="mt-3 h-1.5 w-full bg-gray-100 rounded">
              <div className="h-1.5 bg-indigo-500 rounded" style={{width:'82%'}} />
            </div>
          </div>

          <div className="bg-white rounded-xl border shadow-sm p-4">
            <div className="flex items-center justify-between">
              <p className="text-sm text-gray-500">Compliance</p>
              <ShieldCheck className="w-4 h-4 text-gray-400" />
            </div>
            <p className="mt-2 text-3xl font-semibold text-gray-900">OK</p>
            <p className="text-xs text-gray-500">No critical alerts</p>
            <div className="mt-3 flex items-center gap-2 text-xs">
              <span className="px-2 py-0.5 rounded bg-green-100 text-green-700">SOC 2</span>
              <span className="px-2 py-0.5 rounded bg-green-100 text-green-700">GDPR</span>
              <span className="px-2 py-0.5 rounded bg-green-100 text-green-700">ISO</span>
            </div>
          </div>
        </div>

        {/* Table / Activity */}
        <div className="bg-white rounded-xl border shadow-sm p-6">
          <div className="flex items-center justify-between">
            <h4 className="font-semibold text-gray-900">Top Products</h4>
            <button className="text-sm text-blue-600 hover:underline">View all</button>
          </div>
          <div className="mt-4 overflow-x-auto">
            <table className="min-w-full text-sm">
              <thead className="text-gray-500">
                <tr>
                  <th className="text-left font-medium pb-2">SKU</th>
                  <th className="text-left font-medium pb-2">Name</th>
                  <th className="text-left font-medium pb-2">Stock</th>
                  <th className="text-left font-medium pb-2">7d Sales</th>
                </tr>
              </thead>
              <tbody className="divide-y">
                {[
                  { sku: 'ST-001', name: 'Smart Widget', stock: 320, sales: 85 },
                  { sku: 'ST-002', name: 'Pro Module', stock: 118, sales: 64 },
                  { sku: 'ST-003', name: 'Cloud Add-on', stock: 56, sales: 42 },
                ].map((r) => (
                  <tr key={r.sku} className="hover:bg-gray-50">
                    <td className="py-2">{r.sku}</td>
                    <td className="py-2">{r.name}</td>
                    <td className="py-2">{r.stock}</td>
                    <td className="py-2">{r.sales}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="bg-white rounded-xl border shadow-sm p-6">
          <h4 className="font-semibold text-gray-900">Recent Activity</h4>
          <ul className="mt-3 space-y-2 text-sm text-gray-600">
            <li>• PO-1024 approved - Inventory restocked</li>
            <li>• New CRM segment created - High LTV customers</li>
            <li>• Price list V3 published for Q3</li>
          </ul>
        </div>
      </div>
    </section>
  );
};

export default Dashboard;
