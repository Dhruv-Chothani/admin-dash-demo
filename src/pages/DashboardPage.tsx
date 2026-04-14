import React from 'react';
import { useOutletContext } from 'react-router-dom';
import { Users, ShoppingCart, DollarSign, Package, Activity, ArrowUpRight } from 'lucide-react';
import { Chart as ChartJS, CategoryScale, LinearScale, BarElement, LineElement, PointElement, ArcElement, Title, Tooltip, Legend, Filler } from 'chart.js';
import { Bar, Doughnut, Line } from 'react-chartjs-2';
import StatCard from '@/components/StatCard';
import { getData, type UserRecord, type Order, type Product } from '@/lib/seedData';

ChartJS.register(CategoryScale, LinearScale, BarElement, LineElement, PointElement, ArcElement, Title, Tooltip, Legend, Filler);

export default function DashboardPage() {
  const users = getData<UserRecord>('admin_users');
  const orders = getData<Order>('admin_orders');
  const products = getData<Product>('admin_products');
  const revenue = orders.filter(o => o.status === 'Completed').reduce((s, o) => s + o.total, 0);

  const revenueData = {
    labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
    datasets: [{
      label: 'Revenue',
      data: [3200, 4100, 3800, 5200, 4800, revenue || 6200],
      borderColor: 'hsl(262, 83%, 58%)',
      backgroundColor: 'hsla(262, 83%, 58%, 0.1)',
      fill: true,
      tension: 0.4,
      borderWidth: 3,
      pointBackgroundColor: 'hsl(262, 83%, 58%)',
      pointBorderColor: '#fff',
      pointBorderWidth: 2,
      pointRadius: 6,
      pointHoverRadius: 8,
    }],
  };

  const orderStatusData = {
    labels: ['Completed', 'Pending', 'Cancelled'],
    datasets: [{
      data: [
        orders.filter(o => o.status === 'Completed').length,
        orders.filter(o => o.status === 'Pending').length,
        orders.filter(o => o.status === 'Cancelled').length,
      ],
      backgroundColor: ['hsl(152, 69%, 40%)', 'hsl(38, 92%, 50%)', 'hsl(0, 84%, 60%)'],
      borderWidth: 0,
      hoverOffset: 8,
    }],
  };

  const categoryData = {
    labels: ['Electronics', 'Clothing', 'Home', 'Books'],
    datasets: [{
      label: 'Products',
      data: [3, 2, 2, 1],
      backgroundColor: ['hsl(262, 83%, 58%)', 'hsl(167, 84%, 47%)', 'hsl(38, 92%, 50%)', 'hsl(280, 60%, 50%)'],
      borderRadius: 8,
      borderSkipped: false,
    }],
  };

  const chartOpts = { 
    responsive: true, 
    maintainAspectRatio: false, 
    plugins: { 
      legend: { display: false },
      tooltip: {
        backgroundColor: 'hsla(240, 10%, 3.9%, 0.9)',
        titleColor: 'hsl(210, 20%, 98%)',
        bodyColor: 'hsl(210, 20%, 98%)',
        borderColor: 'hsl(262, 83%, 58%)',
        borderWidth: 1,
        padding: 12,
        cornerRadius: 8,
        displayColors: false,
      }
    }, 
    scales: { 
      x: { 
        grid: { display: false },
        ticks: { color: 'hsl(215, 20%, 65%)' }
      }, 
      y: { 
        grid: { color: 'hsla(215, 20%, 65%, 0.1)' },
        ticks: { color: 'hsl(215, 20%, 65%)' }
      } 
    } 
  };

  const recentOrders = orders.slice(-5).reverse();

  return (
    <div className="space-y-8 animate-fade-in">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold gradient-text">Dashboard</h1>
        <div className="text-sm text-muted-foreground">
          Last updated: {new Date().toLocaleDateString()}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard title="Total Users" value={users.length} icon={Users} trend={12} color="gradient-secondary" />
        <StatCard title="Total Orders" value={orders.length} icon={ShoppingCart} trend={8} color="gradient-primary" />
        <StatCard title="Revenue" value={`$${revenue.toFixed(2)}`} icon={DollarSign} trend={15} />
        <StatCard title="Products" value={products.length} icon={Package} trend={-3} color="gradient-secondary" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 glass premium-shadow rounded-2xl p-6">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-semibold gradient-text">Revenue Overview</h3>
            <div className="text-xs text-muted-foreground bg-muted/50 px-3 py-1 rounded-full">Last 6 months</div>
          </div>
          <div className="h-72"><Line data={revenueData} options={{ ...chartOpts }} /></div>
        </div>
        <div className="glass premium-shadow rounded-2xl p-6">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-semibold gradient-text">Order Status</h3>
            <Activity className="w-4 h-4 text-muted-foreground" />
          </div>
          <div className="h-72 flex items-center justify-center"><Doughnut data={orderStatusData} options={{ 
            responsive: true, 
            maintainAspectRatio: false, 
            plugins: { 
              legend: { 
                position: 'bottom',
                labels: {
                  color: 'hsl(215, 20%, 65%)',
                  padding: 15,
                  font: { size: 12 }
                }
              },
              tooltip: {
                backgroundColor: 'hsla(240, 10%, 3.9%, 0.9)',
                titleColor: 'hsl(210, 20%, 98%)',
                bodyColor: 'hsl(210, 20%, 98%)',
                borderColor: 'hsl(262, 83%, 58%)',
                borderWidth: 1,
                padding: 12,
                cornerRadius: 8,
              }
            } 
          }} /></div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 glass premium-shadow rounded-2xl p-6">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-semibold gradient-text">Products by Category</h3>
            <Package className="w-4 h-4 text-muted-foreground" />
          </div>
          <div className="h-72"><Bar data={categoryData} options={chartOpts} /></div>
        </div>
        <div className="glass premium-shadow rounded-2xl p-6">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-semibold gradient-text">Recent Orders</h3>
            <Activity className="w-4 h-4 text-muted-foreground" />
          </div>
          <div className="space-y-4">
            {recentOrders.map(order => (
              <div key={order.id} className="flex items-center justify-between py-3 px-3 rounded-xl hover:bg-muted/30 transition-all duration-200 border-b border-border/30 last:border-0">
                <div className="flex-1">
                  <p className="text-sm font-semibold text-card-foreground">{order.customer}</p>
                  <p className="text-xs text-muted-foreground mt-1">{order.id}</p>
                </div>
                <div className="text-right">
                  <p className="text-sm font-bold text-card-foreground">${order.total.toFixed(2)}</p>
                  <span className={`text-xs px-2 py-1 rounded-full font-medium inline-block mt-1 ${
                    order.status === 'Completed' ? 'bg-success/10 text-success' :
                    order.status === 'Pending' ? 'bg-warning/10 text-warning' :
                    'bg-destructive/10 text-destructive'
                  }`}>{order.status}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
