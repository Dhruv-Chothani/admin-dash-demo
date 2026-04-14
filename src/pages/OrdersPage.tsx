import React, { useState, useEffect } from 'react';
import { useOutletContext } from 'react-router-dom';
import { Eye, ChevronDown, ChevronUp } from 'lucide-react';
import DataTable from '@/components/DataTable';
import { useNotifications } from '@/contexts/NotificationContext';
import { getData, setData, type Order } from '@/lib/seedData';

export default function OrdersPage() {
  const { globalSearch } = useOutletContext<{ globalSearch: string }>();
  const { addNotification } = useNotifications();
  const [orders, setOrders] = useState<Order[]>([]);
  const [expanded, setExpanded] = useState<string | null>(null);

  useEffect(() => { setOrders(getData('admin_orders')); }, []);
  const save = (data: Order[]) => { setOrders(data); setData('admin_orders', data); };

  const updateStatus = (id: string, status: Order['status']) => {
    save(orders.map(o => o.id === id ? { ...o, status } : o));
    addNotification(`Order ${id} marked as ${status}`, 'success');
  };

  const columns = [
    { key: 'id', label: 'Order ID', sortable: true },
    { key: 'customer', label: 'Customer', sortable: true },
    { key: 'total', label: 'Total', sortable: true, render: (o: Order) => <span className="font-medium">${o.total.toFixed(2)}</span> },
    { key: 'date', label: 'Date', sortable: true },
    { key: 'status', label: 'Status', render: (o: Order) => (
      <select
        value={o.status}
        onChange={e => updateStatus(o.id, e.target.value as Order['status'])}
        className={`px-2 py-1 rounded-lg text-xs font-medium border-0 cursor-pointer focus:outline-none focus:ring-2 focus:ring-ring ${
          o.status === 'Completed' ? 'bg-success/10 text-success' :
          o.status === 'Pending' ? 'bg-warning/10 text-warning' :
          'bg-destructive/10 text-destructive'
        }`}
      >
        <option value="Pending">Pending</option>
        <option value="Completed">Completed</option>
        <option value="Cancelled">Cancelled</option>
      </select>
    )},
  ];

  return (
    <div className="space-y-6 animate-fade-in">
      <h1 className="text-2xl font-bold">Orders</h1>

      <DataTable data={orders} columns={columns} searchKeys={['id', 'customer']} globalSearch={globalSearch}
        actions={(o: Order) => (
          <button onClick={() => setExpanded(expanded === o.id ? null : o.id)} className="p-1.5 rounded-md hover:bg-muted transition-colors">
            {expanded === o.id ? <ChevronUp className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
          </button>
        )}
      />

      {expanded && (() => {
        const o = orders.find(x => x.id === expanded);
        if (!o) return null;
        return (
          <div className="bg-card border border-border rounded-xl p-5 animate-slide-up">
            <h3 className="font-semibold mb-3">Order Details - {o.id}</h3>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-4 text-sm">
              <div><span className="text-muted-foreground">Customer:</span> <span className="font-medium">{o.customer}</span></div>
              <div><span className="text-muted-foreground">Email:</span> <span className="font-medium">{o.email}</span></div>
              <div><span className="text-muted-foreground">Date:</span> <span className="font-medium">{o.date}</span></div>
            </div>
            <table className="w-full text-sm">
              <thead><tr className="border-b border-border"><th className="text-left py-2 text-muted-foreground font-medium">Item</th><th className="text-right py-2 text-muted-foreground font-medium">Qty</th><th className="text-right py-2 text-muted-foreground font-medium">Price</th><th className="text-right py-2 text-muted-foreground font-medium">Subtotal</th></tr></thead>
              <tbody>
                {o.items.map((item, i) => (
                  <tr key={i} className="border-b border-border last:border-0"><td className="py-2">{item.name}</td><td className="py-2 text-right">{item.qty}</td><td className="py-2 text-right">${item.price.toFixed(2)}</td><td className="py-2 text-right font-medium">${(item.qty * item.price).toFixed(2)}</td></tr>
                ))}
              </tbody>
              <tfoot><tr><td colSpan={3} className="py-2 text-right font-semibold">Total:</td><td className="py-2 text-right font-bold text-primary">${o.total.toFixed(2)}</td></tr></tfoot>
            </table>
          </div>
        );
      })()}
    </div>
  );
}
