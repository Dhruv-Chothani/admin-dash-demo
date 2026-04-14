import React, { useMemo } from 'react';
import { Download } from 'lucide-react';
import { Chart as ChartJS, CategoryScale, LinearScale, BarElement, LineElement, PointElement, ArcElement, Title, Tooltip, Legend, Filler } from 'chart.js';
import { Bar, Doughnut, Line } from 'react-chartjs-2';
import { getData, type Order, type Product, type UserRecord } from '@/lib/seedData';

ChartJS.register(CategoryScale, LinearScale, BarElement, LineElement, PointElement, ArcElement, Title, Tooltip, Legend, Filler);

export default function ReportsPage() {
  const orders = getData<Order>('admin_orders');
  const products = getData<Product>('admin_products');
  const users = getData<UserRecord>('admin_users');

  const monthlyRevenue = useMemo(() => {
    const months: Record<string, number> = {};
    orders.filter(o => o.status === 'Completed').forEach(o => {
      const m = o.date.substring(0, 7);
      months[m] = (months[m] || 0) + o.total;
    });
    return months;
  }, [orders]);

  const revenueChart = {
    labels: Object.keys(monthlyRevenue).length ? Object.keys(monthlyRevenue) : ['No data'],
    datasets: [{
      label: 'Revenue',
      data: Object.values(monthlyRevenue).length ? Object.values(monthlyRevenue) : [0],
      backgroundColor: 'hsla(168, 80%, 36%, 0.8)',
      borderRadius: 6,
    }],
  };

  const roleChart = {
    labels: ['Admin', 'Manager', 'User'],
    datasets: [{
      data: [users.filter(u => u.role === 'Admin').length, users.filter(u => u.role === 'Manager').length, users.filter(u => u.role === 'User').length],
      backgroundColor: ['hsl(168, 80%, 36%)', 'hsl(205, 80%, 50%)', 'hsl(38, 92%, 50%)'],
      borderWidth: 0,
    }],
  };

  const stockChart = {
    labels: products.map(p => p.name),
    datasets: [{
      label: 'Stock',
      data: products.map(p => p.stock),
      borderColor: 'hsl(205, 80%, 50%)',
      backgroundColor: 'hsla(205, 80%, 50%, 0.1)',
      fill: true,
      tension: 0.4,
    }],
  };

  const exportCSV = (type: string) => {
    let csv = '';
    if (type === 'orders') {
      csv = 'ID,Customer,Total,Status,Date\n' + orders.map(o => `${o.id},${o.customer},${o.total},${o.status},${o.date}`).join('\n');
    } else if (type === 'users') {
      csv = 'Name,Email,Role,Status,Joined\n' + users.map(u => `${u.name},${u.email},${u.role},${u.status},${u.joined}`).join('\n');
    } else {
      csv = 'Name,Category,Price,Stock,Status\n' + products.map(p => `${p.name},${p.category},${p.price},${p.stock},${p.status}`).join('\n');
    }
    const blob = new Blob([csv], { type: 'text/csv' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = `${type}_export.csv`;
    a.click();
  };

  const chartOpts = { responsive: true, maintainAspectRatio: false, plugins: { legend: { display: false } }, scales: { x: { grid: { display: false } }, y: { grid: { color: 'hsla(220,10%,50%,0.1)' } } } };

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold">Reports</h1>
        <div className="flex gap-2">
          <button onClick={() => exportCSV('orders')} className="flex items-center gap-2 px-3 py-2 rounded-lg border border-input text-sm font-medium hover:bg-muted transition-colors">
            <Download className="w-4 h-4" /> Orders CSV
          </button>
          <button onClick={() => exportCSV('users')} className="flex items-center gap-2 px-3 py-2 rounded-lg border border-input text-sm font-medium hover:bg-muted transition-colors">
            <Download className="w-4 h-4" /> Users CSV
          </button>
          <button onClick={() => exportCSV('products')} className="flex items-center gap-2 px-3 py-2 rounded-lg border border-input text-sm font-medium hover:bg-muted transition-colors">
            <Download className="w-4 h-4" /> Products CSV
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <div className="bg-card border border-border rounded-xl p-5">
          <h3 className="font-semibold mb-4 text-card-foreground">Monthly Revenue</h3>
          <div className="h-64"><Bar data={revenueChart} options={chartOpts} /></div>
        </div>
        <div className="bg-card border border-border rounded-xl p-5">
          <h3 className="font-semibold mb-4 text-card-foreground">Users by Role</h3>
          <div className="h-64 flex items-center justify-center"><Doughnut data={roleChart} options={{ responsive: true, maintainAspectRatio: false, plugins: { legend: { position: 'bottom' } } }} /></div>
        </div>
        <div className="lg:col-span-2 bg-card border border-border rounded-xl p-5">
          <h3 className="font-semibold mb-4 text-card-foreground">Product Stock Levels</h3>
          <div className="h-64"><Line data={stockChart} options={chartOpts} /></div>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="bg-card border border-border rounded-xl p-5 text-center">
          <p className="text-3xl font-bold text-primary">${orders.filter(o => o.status === 'Completed').reduce((s, o) => s + o.total, 0).toFixed(2)}</p>
          <p className="text-sm text-muted-foreground mt-1">Total Revenue</p>
        </div>
        <div className="bg-card border border-border rounded-xl p-5 text-center">
          <p className="text-3xl font-bold text-info">{orders.length}</p>
          <p className="text-sm text-muted-foreground mt-1">Total Orders</p>
        </div>
        <div className="bg-card border border-border rounded-xl p-5 text-center">
          <p className="text-3xl font-bold text-warning">{users.filter(u => u.status === 'Active').length}</p>
          <p className="text-sm text-muted-foreground mt-1">Active Users</p>
        </div>
      </div>
    </div>
  );
}
