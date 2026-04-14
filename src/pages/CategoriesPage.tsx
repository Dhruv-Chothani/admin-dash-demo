import React, { useState, useEffect } from 'react';
import { Plus, Pencil, Trash2, FolderTree } from 'lucide-react';
import ModalForm from '@/components/ModalForm';
import ConfirmDialog from '@/components/ConfirmDialog';
import { useNotifications } from '@/contexts/NotificationContext';
import { getData, setData, type Category, type Product } from '@/lib/seedData';

export default function CategoriesPage() {
  const { addNotification } = useNotifications();
  const [categories, setCategories] = useState<Category[]>([]);
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState<Category | null>(null);
  const [deleteTarget, setDeleteTarget] = useState<Category | null>(null);
  const [form, setForm] = useState({ name: '', description: '' });

  useEffect(() => {
    const cats = getData<Category>('admin_categories');
    const prods = getData<Product>('admin_products');
    setCategories(cats.map(c => ({ ...c, productCount: prods.filter(p => p.category === c.name).length })));
  }, []);

  const save = (data: Category[]) => { setCategories(data); setData('admin_categories', data); };

  const openAdd = () => { setForm({ name: '', description: '' }); setEditing(null); setModalOpen(true); };
  const openEdit = (c: Category) => { setForm({ name: c.name, description: c.description }); setEditing(c); setModalOpen(true); };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (editing) {
      // Also update products that had the old category name
      if (editing.name !== form.name) {
        const prods = getData<Product>('admin_products');
        setData('admin_products', prods.map(p => p.category === editing.name ? { ...p, category: form.name } : p));
      }
      save(categories.map(c => c.id === editing.id ? { ...c, ...form } : c));
      addNotification(`Category "${form.name}" updated`, 'success');
    } else {
      save([...categories, { ...form, id: Date.now().toString(), productCount: 0 }]);
      addNotification(`Category "${form.name}" created`, 'success');
    }
    setModalOpen(false);
  };

  const handleDelete = () => {
    if (!deleteTarget) return;
    save(categories.filter(c => c.id !== deleteTarget.id));
    addNotification(`Category "${deleteTarget.name}" deleted`, 'warning');
    setDeleteTarget(null);
  };

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold">Categories</h1>
        <button onClick={openAdd} className="flex items-center gap-2 px-4 py-2 rounded-lg bg-primary text-primary-foreground text-sm font-medium hover:opacity-90 transition-opacity">
          <Plus className="w-4 h-4" /> Add Category
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {categories.map(cat => (
          <div key={cat.id} className="bg-card border border-border rounded-xl p-5 hover:shadow-md transition-shadow animate-slide-up">
            <div className="flex items-start justify-between">
              <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                <FolderTree className="w-5 h-5 text-primary" />
              </div>
              <div className="flex gap-1">
                <button onClick={() => openEdit(cat)} className="p-1.5 rounded-md hover:bg-muted transition-colors"><Pencil className="w-4 h-4" /></button>
                <button onClick={() => setDeleteTarget(cat)} className="p-1.5 rounded-md hover:bg-destructive/10 text-destructive transition-colors"><Trash2 className="w-4 h-4" /></button>
              </div>
            </div>
            <h3 className="font-semibold mt-3 text-card-foreground">{cat.name}</h3>
            <p className="text-sm text-muted-foreground mt-1">{cat.description}</p>
            <p className="text-xs text-muted-foreground mt-3">{cat.productCount} product{cat.productCount !== 1 ? 's' : ''}</p>
          </div>
        ))}
      </div>

      <ModalForm open={modalOpen} title={editing ? 'Edit Category' : 'Add Category'} onClose={() => setModalOpen(false)} onSubmit={handleSubmit}>
        <div>
          <label className="block text-sm font-medium mb-1.5">Name</label>
          <input value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} required className="w-full px-4 py-2.5 rounded-lg border border-input bg-background text-sm focus:outline-none focus:ring-2 focus:ring-ring" />
        </div>
        <div>
          <label className="block text-sm font-medium mb-1.5">Description</label>
          <textarea value={form.description} onChange={e => setForm({ ...form, description: e.target.value })} rows={3} className="w-full px-4 py-2.5 rounded-lg border border-input bg-background text-sm focus:outline-none focus:ring-2 focus:ring-ring resize-none" />
        </div>
      </ModalForm>

      <ConfirmDialog open={!!deleteTarget} title="Delete Category" message={`Delete "${deleteTarget?.name}"?`} onConfirm={handleDelete} onCancel={() => setDeleteTarget(null)} />
    </div>
  );
}
