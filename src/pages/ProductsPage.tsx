import React, { useState, useEffect } from 'react';
import { useOutletContext } from 'react-router-dom';
import { Plus, Pencil, Trash2, ImageIcon } from 'lucide-react';
import DataTable from '@/components/DataTable';
import ModalForm from '@/components/ModalForm';
import ConfirmDialog from '@/components/ConfirmDialog';
import { useNotifications } from '@/contexts/NotificationContext';
import { getData, setData, type Product, type Category } from '@/lib/seedData';

export default function ProductsPage() {
  const { globalSearch } = useOutletContext<{ globalSearch: string }>();
  const { addNotification } = useNotifications();
  const [products, setProducts] = useState<Product[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState<Product | null>(null);
  const [deleteTarget, setDeleteTarget] = useState<Product | null>(null);
  const [form, setForm] = useState({ name: '', category: '', price: '', stock: '', status: 'Active' as Product['status'], image: '' });

  useEffect(() => {
    setProducts(getData('admin_products'));
    setCategories(getData('admin_categories'));
  }, []);

  const save = (data: Product[]) => { setProducts(data); setData('admin_products', data); };

  const openAdd = () => { setForm({ name: '', category: categories[0]?.name || '', price: '', stock: '', status: 'Active', image: '' }); setEditing(null); setModalOpen(true); };
  const openEdit = (p: Product) => { setForm({ name: p.name, category: p.category, price: p.price.toString(), stock: p.stock.toString(), status: p.status, image: p.image || '' }); setEditing(p); setModalOpen(true); };

  const handleImage = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => setForm(f => ({ ...f, image: reader.result as string }));
    reader.readAsDataURL(file);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const prod = { name: form.name, category: form.category, price: parseFloat(form.price), stock: parseInt(form.stock), status: form.status, image: form.image || undefined };
    if (editing) {
      save(products.map(p => p.id === editing.id ? { ...p, ...prod } : p));
      addNotification(`Product "${form.name}" updated`, 'success');
    } else {
      save([...products, { ...prod, id: Date.now().toString() }]);
      addNotification(`Product "${form.name}" created`, 'success');
    }
    setModalOpen(false);
  };

  const handleDelete = () => {
    if (!deleteTarget) return;
    save(products.filter(p => p.id !== deleteTarget.id));
    addNotification(`Product "${deleteTarget.name}" deleted`, 'warning');
    setDeleteTarget(null);
  };

  const columns = [
    { key: 'image', label: '', render: (p: Product) => (
      p.image ? <img src={p.image} className="w-10 h-10 rounded-lg object-cover" alt="" /> : <div className="w-10 h-10 rounded-lg bg-muted flex items-center justify-center"><ImageIcon className="w-4 h-4 text-muted-foreground" /></div>
    )},
    { key: 'name', label: 'Name', sortable: true },
    { key: 'category', label: 'Category', sortable: true },
    { key: 'price', label: 'Price', sortable: true, render: (p: Product) => <span>${p.price.toFixed(2)}</span> },
    { key: 'stock', label: 'Stock', sortable: true },
    { key: 'status', label: 'Status', render: (p: Product) => (
      <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${p.status === 'Active' ? 'bg-success/10 text-success' : p.status === 'Draft' ? 'bg-warning/10 text-warning' : 'bg-muted text-muted-foreground'}`}>{p.status}</span>
    )},
  ];

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold">Products</h1>
        <button onClick={openAdd} className="flex items-center gap-2 px-4 py-2 rounded-lg bg-primary text-primary-foreground text-sm font-medium hover:opacity-90 transition-opacity">
          <Plus className="w-4 h-4" /> Add Product
        </button>
      </div>

      <DataTable data={products} columns={columns} searchKeys={['name', 'category']} globalSearch={globalSearch}
        actions={(p: Product) => (
          <div className="flex items-center gap-1 justify-end">
            <button onClick={() => openEdit(p)} className="p-1.5 rounded-md hover:bg-muted transition-colors"><Pencil className="w-4 h-4" /></button>
            <button onClick={() => setDeleteTarget(p)} className="p-1.5 rounded-md hover:bg-destructive/10 text-destructive transition-colors"><Trash2 className="w-4 h-4" /></button>
          </div>
        )}
      />

      <ModalForm open={modalOpen} title={editing ? 'Edit Product' : 'Add Product'} onClose={() => setModalOpen(false)} onSubmit={handleSubmit}>
        <div>
          <label className="block text-sm font-medium mb-1.5">Name</label>
          <input value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} required className="w-full px-4 py-2.5 rounded-lg border border-input bg-background text-sm focus:outline-none focus:ring-2 focus:ring-ring" />
        </div>
        <div>
          <label className="block text-sm font-medium mb-1.5">Category</label>
          <select value={form.category} onChange={e => setForm({ ...form, category: e.target.value })} className="w-full px-4 py-2.5 rounded-lg border border-input bg-background text-sm focus:outline-none focus:ring-2 focus:ring-ring">
            {categories.map(c => <option key={c.id} value={c.name}>{c.name}</option>)}
          </select>
        </div>
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium mb-1.5">Price</label>
            <input type="number" step="0.01" value={form.price} onChange={e => setForm({ ...form, price: e.target.value })} required className="w-full px-4 py-2.5 rounded-lg border border-input bg-background text-sm focus:outline-none focus:ring-2 focus:ring-ring" />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1.5">Stock</label>
            <input type="number" value={form.stock} onChange={e => setForm({ ...form, stock: e.target.value })} required className="w-full px-4 py-2.5 rounded-lg border border-input bg-background text-sm focus:outline-none focus:ring-2 focus:ring-ring" />
          </div>
        </div>
        <div>
          <label className="block text-sm font-medium mb-1.5">Status</label>
          <select value={form.status} onChange={e => setForm({ ...form, status: e.target.value as Product['status'] })} className="w-full px-4 py-2.5 rounded-lg border border-input bg-background text-sm focus:outline-none focus:ring-2 focus:ring-ring">
            <option>Active</option><option>Draft</option><option>Archived</option>
          </select>
        </div>
        <div>
          <label className="block text-sm font-medium mb-1.5">Image</label>
          <input type="file" accept="image/*" onChange={handleImage} className="w-full text-sm file:mr-3 file:px-3 file:py-2 file:rounded-lg file:border-0 file:bg-muted file:text-sm file:font-medium hover:file:bg-muted/80 file:cursor-pointer" />
          {form.image && <img src={form.image} className="mt-2 w-20 h-20 rounded-lg object-cover" alt="" />}
        </div>
      </ModalForm>

      <ConfirmDialog open={!!deleteTarget} title="Delete Product" message={`Delete "${deleteTarget?.name}"?`} onConfirm={handleDelete} onCancel={() => setDeleteTarget(null)} />
    </div>
  );
}
