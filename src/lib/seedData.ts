export interface UserRecord {
  id: string;
  name: string;
  email: string;
  role: 'Admin' | 'Manager' | 'User';
  status: 'Active' | 'Inactive';
  joined: string;
}

export interface Product {
  id: string;
  name: string;
  category: string;
  price: number;
  stock: number;
  status: 'Active' | 'Draft' | 'Archived';
  image?: string;
}

export interface Order {
  id: string;
  customer: string;
  email: string;
  items: { productId: string; name: string; qty: number; price: number }[];
  total: number;
  status: 'Pending' | 'Completed' | 'Cancelled';
  date: string;
}

export interface Category {
  id: string;
  name: string;
  description: string;
  productCount: number;
}

const SEED_KEY = 'admin_seeded';

export function seedIfNeeded() {
  if (localStorage.getItem(SEED_KEY)) return;

  const users: UserRecord[] = [
    { id: '1', name: 'Alice Johnson', email: 'alice@example.com', role: 'Admin', status: 'Active', joined: '2024-01-15' },
    { id: '2', name: 'Bob Smith', email: 'bob@example.com', role: 'Manager', status: 'Active', joined: '2024-02-20' },
    { id: '3', name: 'Carol Davis', email: 'carol@example.com', role: 'User', status: 'Active', joined: '2024-03-10' },
    { id: '4', name: 'Dan Wilson', email: 'dan@example.com', role: 'User', status: 'Inactive', joined: '2024-04-05' },
    { id: '5', name: 'Eva Martinez', email: 'eva@example.com', role: 'Manager', status: 'Active', joined: '2024-05-12' },
    { id: '6', name: 'Frank Brown', email: 'frank@example.com', role: 'User', status: 'Active', joined: '2024-06-18' },
    { id: '7', name: 'Grace Lee', email: 'grace@example.com', role: 'User', status: 'Inactive', joined: '2024-07-22' },
    { id: '8', name: 'Henry Taylor', email: 'henry@example.com', role: 'Admin', status: 'Active', joined: '2024-08-30' },
  ];

  const categories: Category[] = [
    { id: '1', name: 'Electronics', description: 'Electronic devices and gadgets', productCount: 3 },
    { id: '2', name: 'Clothing', description: 'Apparel and fashion items', productCount: 2 },
    { id: '3', name: 'Home & Garden', description: 'Home improvement and garden supplies', productCount: 2 },
    { id: '4', name: 'Books', description: 'Physical and digital books', productCount: 1 },
  ];

  const products: Product[] = [
    { id: '1', name: 'Wireless Headphones', category: 'Electronics', price: 79.99, stock: 150, status: 'Active' },
    { id: '2', name: 'Smart Watch', category: 'Electronics', price: 199.99, stock: 75, status: 'Active' },
    { id: '3', name: 'USB-C Hub', category: 'Electronics', price: 49.99, stock: 200, status: 'Active' },
    { id: '4', name: 'Cotton T-Shirt', category: 'Clothing', price: 24.99, stock: 500, status: 'Active' },
    { id: '5', name: 'Denim Jacket', category: 'Clothing', price: 89.99, stock: 60, status: 'Draft' },
    { id: '6', name: 'Plant Pot Set', category: 'Home & Garden', price: 34.99, stock: 120, status: 'Active' },
    { id: '7', name: 'LED Desk Lamp', category: 'Home & Garden', price: 45.99, stock: 90, status: 'Active' },
    { id: '8', name: 'Programming Guide', category: 'Books', price: 39.99, stock: 300, status: 'Active' },
  ];

  const orders: Order[] = [
    { id: 'ORD-001', customer: 'Alice Johnson', email: 'alice@example.com', items: [{ productId: '1', name: 'Wireless Headphones', qty: 1, price: 79.99 }], total: 79.99, status: 'Completed', date: '2024-12-01' },
    { id: 'ORD-002', customer: 'Bob Smith', email: 'bob@example.com', items: [{ productId: '2', name: 'Smart Watch', qty: 1, price: 199.99 }, { productId: '3', name: 'USB-C Hub', qty: 2, price: 49.99 }], total: 299.97, status: 'Pending', date: '2024-12-05' },
    { id: 'ORD-003', customer: 'Carol Davis', email: 'carol@example.com', items: [{ productId: '4', name: 'Cotton T-Shirt', qty: 3, price: 24.99 }], total: 74.97, status: 'Completed', date: '2024-12-08' },
    { id: 'ORD-004', customer: 'Dan Wilson', email: 'dan@example.com', items: [{ productId: '6', name: 'Plant Pot Set', qty: 1, price: 34.99 }], total: 34.99, status: 'Cancelled', date: '2024-12-10' },
    { id: 'ORD-005', customer: 'Eva Martinez', email: 'eva@example.com', items: [{ productId: '7', name: 'LED Desk Lamp', qty: 2, price: 45.99 }, { productId: '8', name: 'Programming Guide', qty: 1, price: 39.99 }], total: 131.97, status: 'Pending', date: '2024-12-12' },
    { id: 'ORD-006', customer: 'Frank Brown', email: 'frank@example.com', items: [{ productId: '5', name: 'Denim Jacket', qty: 1, price: 89.99 }], total: 89.99, status: 'Completed', date: '2024-12-15' },
  ];

  localStorage.setItem('admin_users', JSON.stringify(users));
  localStorage.setItem('admin_products', JSON.stringify(products));
  localStorage.setItem('admin_orders', JSON.stringify(orders));
  localStorage.setItem('admin_categories', JSON.stringify(categories));
  localStorage.setItem(SEED_KEY, 'true');
}

export function getData<T>(key: string): T[] {
  const raw = localStorage.getItem(key);
  return raw ? JSON.parse(raw) : [];
}

export function setData<T>(key: string, data: T[]) {
  localStorage.setItem(key, JSON.stringify(data));
}
