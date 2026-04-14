import React, { useState, useEffect } from 'react';
import { useOutletContext } from 'react-router-dom';
import { Plus, Pencil, Trash2 } from 'lucide-react';
import DataTable from '@/components/DataTable';
import ModalForm from '@/components/ModalForm';
import ConfirmDialog from '@/components/ConfirmDialog';
import { useNotifications } from '@/contexts/NotificationContext';
import { getData, setData, type UserRecord } from '@/lib/seedData';

export default function UsersPage() {
  const { globalSearch } = useOutletContext<{ globalSearch: string }>();
  const { addNotification } = useNotifications();
  const [users, setUsers] = useState<UserRecord[]>([]);
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState<UserRecord | null>(null);
  const [deleteTarget, setDeleteTarget] = useState<UserRecord | null>(null);
  const [form, setForm] = useState({ name: '', email: '', role: 'User' as UserRecord['role'], status: 'Active' as UserRecord['status'] });

  useEffect(() => { setUsers(getData('admin_users')); }, []);
  const save = (data: UserRecord[]) => { setUsers(data); setData('admin_users', data); };

  const openAdd = () => { setForm({ name: '', email: '', role: 'User', status: 'Active' }); setEditing(null); setModalOpen(true); };
  const openEdit = (u: UserRecord) => { setForm({ name: u.name, email: u.email, role: u.role, status: u.status }); setEditing(u); setModalOpen(true); };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (editing) {
      save(users.map(u => u.id === editing.id ? { ...u, ...form } : u));
      addNotification(`User "${form.name}" updated`, 'success');
    } else {
      save([...users, { ...form, id: Date.now().toString(), joined: new Date().toISOString().split('T')[0] }]);
      addNotification(`User "${form.name}" created`, 'success');
    }
    setModalOpen(false);
  };

  const handleDelete = () => {
    if (!deleteTarget) return;
    save(users.filter(u => u.id !== deleteTarget.id));
    addNotification(`User "${deleteTarget.name}" deleted`, 'warning');
    setDeleteTarget(null);
  };

  const toggleStatus = (u: UserRecord) => {
    const newStatus = u.status === 'Active' ? 'Inactive' : 'Active';
    save(users.map(x => x.id === u.id ? { ...x, status: newStatus } : x));
    addNotification(`User "${u.name}" set to ${newStatus}`, 'info');
  };

  const columns = [
    { key: 'name', label: 'Name', sortable: true },
    { key: 'email', label: 'Email', sortable: true },
    { key: 'role', label: 'Role', render: (u: UserRecord) => (
      <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${u.role === 'Admin' ? 'bg-primary/10 text-primary' : u.role === 'Manager' ? 'bg-info/10 text-info' : 'bg-muted text-muted-foreground'}`}>{u.role}</span>
    )},
    { key: 'status', label: 'Status', render: (u: UserRecord) => (
      <button onClick={() => toggleStatus(u)} className={`px-2 py-0.5 rounded-full text-xs font-medium cursor-pointer transition-colors ${u.status === 'Active' ? 'bg-success/10 text-success' : 'bg-muted text-muted-foreground'}`}>{u.status}</button>
    )},
    { key: 'joined', label: 'Joined', sortable: true },
  ];

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold">Users</h1>
        <button onClick={openAdd} className="flex items-center gap-2 px-4 py-2 rounded-lg bg-primary text-primary-foreground text-sm font-medium hover:opacity-90 transition-opacity">
          <Plus className="w-4 h-4" /> Add User
        </button>
      </div>

      <DataTable
        data={users}
        columns={columns}
        searchKeys={['name', 'email', 'role']}
        globalSearch={globalSearch}
        actions={(u: UserRecord) => (
          <div className="flex items-center gap-1 justify-end">
            <button onClick={() => openEdit(u)} className="p-1.5 rounded-md hover:bg-muted transition-colors"><Pencil className="w-4 h-4" /></button>
            <button onClick={() => setDeleteTarget(u)} className="p-1.5 rounded-md hover:bg-destructive/10 text-destructive transition-colors"><Trash2 className="w-4 h-4" /></button>
          </div>
        )}
      />

      <ModalForm open={modalOpen} title={editing ? 'Edit User' : 'Add User'} onClose={() => setModalOpen(false)} onSubmit={handleSubmit}>
        <div>
          <label className="block text-sm font-medium mb-1.5">Name</label>
          <input value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} required className="w-full px-4 py-2.5 rounded-lg border border-input bg-background text-sm focus:outline-none focus:ring-2 focus:ring-ring" />
        </div>
        <div>
          <label className="block text-sm font-medium mb-1.5">Email</label>
          <input type="email" value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} required className="w-full px-4 py-2.5 rounded-lg border border-input bg-background text-sm focus:outline-none focus:ring-2 focus:ring-ring" />
        </div>
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium mb-1.5">Role</label>
            <select value={form.role} onChange={e => setForm({ ...form, role: e.target.value as UserRecord['role'] })} className="w-full px-4 py-2.5 rounded-lg border border-input bg-background text-sm focus:outline-none focus:ring-2 focus:ring-ring">
              <option>Admin</option><option>Manager</option><option>User</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium mb-1.5">Status</label>
            <select value={form.status} onChange={e => setForm({ ...form, status: e.target.value as UserRecord['status'] })} className="w-full px-4 py-2.5 rounded-lg border border-input bg-background text-sm focus:outline-none focus:ring-2 focus:ring-ring">
              <option>Active</option><option>Inactive</option>
            </select>
          </div>
        </div>
      </ModalForm>

      <ConfirmDialog open={!!deleteTarget} title="Delete User" message={`Are you sure you want to delete "${deleteTarget?.name}"?`} onConfirm={handleDelete} onCancel={() => setDeleteTarget(null)} />
    </div>
  );
}
