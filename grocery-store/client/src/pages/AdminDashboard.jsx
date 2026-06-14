import { useState, useEffect } from 'react';
import api from '../utils/api';
import toast from 'react-hot-toast';

const AdminDashboard = () => {
  const [activeTab, setActiveTab] = useState('orders'); // 'orders', 'products', 'users'
  const [orders, setOrders] = useState([]);
  const [products, setProducts] = useState([]);
  const [users, setUsers] = useState([]);

  useEffect(() => {
    fetchOrders();
    fetchProducts();
    fetchUsers();
  }, []);

  const fetchOrders = async () => {
    try { const { data } = await api.get('/api/orders'); setOrders(data); } catch (e) { console.error(e); }
  };
  const fetchProducts = async () => {
    try { const { data } = await api.get('/api/products'); setProducts(data); } catch (e) { console.error(e); }
  };
  const fetchUsers = async () => {
    try { const { data } = await api.get('/api/admin/users'); setUsers(data); } catch (e) { console.error(e); }
  };

  const updateOrderStatus = async (id, status) => {
    try {
      await api.put(`/api/orders/${id}/status`, { status });
      toast.success(`Order marked as ${status}`);
      fetchOrders();
    } catch (e) { toast.error('Error updating order'); }
  };

  const deleteProduct = async (id) => {
     if(window.confirm('Are you sure you want to delete this product?')) {
        try {
           await api.delete(`/api/products/${id}`);
           toast.success('Product deleted');
           fetchProducts();
        } catch(e) { toast.error('Error deleting product'); }
     }
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold text-gray-800 mb-8">Admin Dashboard</h1>
      
      <div className="flex space-x-4 mb-8">
        {['orders', 'products', 'users'].map(tab => (
           <button 
             key={tab}
             onClick={() => setActiveTab(tab)}
             className={`px-6 py-2 rounded-lg font-bold capitalize transition-colors ${activeTab === tab ? 'bg-primary text-white' : 'bg-gray-200 text-gray-700 hover:bg-gray-300'}`}
           >
             {tab}
           </button>
        ))}
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
        {activeTab === 'orders' && (
           <div className="overflow-x-auto">
             <table className="w-full text-left border-collapse">
               <thead>
                 <tr className="bg-gray-50 border-b">
                   <th className="p-4 font-semibold text-gray-600">ID</th>
                   <th className="p-4 font-semibold text-gray-600">USER</th>
                   <th className="p-4 font-semibold text-gray-600">TOTAL</th>
                   <th className="p-4 font-semibold text-gray-600">STATUS</th>
                   <th className="p-4 font-semibold text-gray-600">ACTIONS</th>
                 </tr>
               </thead>
               <tbody className="divide-y divide-gray-100">
                 {orders.map(order => (
                    <tr key={order._id} className="hover:bg-gray-50 transition">
                       <td className="p-4 text-sm font-mono">{order._id.substring(0, 8)}...</td>
                       <td className="p-4 text-sm font-medium">{order.user?.name || 'N/A'}</td>
                       <td className="p-4 font-bold text-primary">${order.totalPrice.toFixed(2)}</td>
                       <td className="p-4">
                          <span className={`px-2 py-1 text-xs font-bold rounded-full ${order.status === 'delivered' ? 'bg-green-100 text-green-800' : 'bg-yellow-100 text-yellow-800'}`}>
                             {order.status}
                          </span>
                       </td>
                       <td className="p-4 flex gap-2">
                          {order.status !== 'delivered' && (
                             <button onClick={() => updateOrderStatus(order._id, 'delivered')} className="bg-primary text-white text-xs px-3 py-1 rounded hover:bg-secondary">Mark Delivered</button>
                          )}
                          {order.status === 'pending' && (
                             <button onClick={() => updateOrderStatus(order._id, 'shipped')} className="bg-blue-500 text-white text-xs px-3 py-1 rounded hover:bg-blue-600">Mark Shipped</button>
                          )}
                       </td>
                    </tr>
                 ))}
               </tbody>
             </table>
           </div>
        )}

        {activeTab === 'products' && (
           <div className="overflow-x-auto p-4">
             <h2 className="text-xl font-bold mb-4">Manage Products (Total: {products.length})</h2>
             <table className="w-full text-left border-collapse">
               <thead>
                 <tr className="bg-gray-50 border-b">
                   <th className="p-4 font-semibold text-gray-600">NAME</th>
                   <th className="p-4 font-semibold text-gray-600">PRICE</th>
                   <th className="p-4 font-semibold text-gray-600">STOCK</th>
                   <th className="p-4 font-semibold text-gray-600">ACTIONS</th>
                 </tr>
               </thead>
               <tbody className="divide-y divide-gray-100">
                 {products.map(product => (
                    <tr key={product._id} className="hover:bg-gray-50 transition">
                       <td className="p-4 text-sm">{product.name}</td>
                       <td className="p-4 font-bold text-primary">${product.price.toFixed(2)}</td>
                       <td className="p-4 text-sm">{product.countInStock}</td>
                       <td className="p-4">
                          <button onClick={() => deleteProduct(product._id)} className="bg-red-500 text-white text-xs px-3 py-1 rounded hover:bg-red-600">Delete</button>
                       </td>
                    </tr>
                 ))}
               </tbody>
             </table>
           </div>
        )}

        {activeTab === 'users' && (
           <div className="overflow-x-auto p-4">
             <h2 className="text-xl font-bold mb-4">Manage Users</h2>
             <table className="w-full text-left border-collapse">
               <thead>
                 <tr className="bg-gray-50 border-b">
                   <th className="p-4 font-semibold text-gray-600">NAME</th>
                   <th className="p-4 font-semibold text-gray-600">EMAIL</th>
                   <th className="p-4 font-semibold text-gray-600">ROLE</th>
                 </tr>
               </thead>
               <tbody className="divide-y divide-gray-100">
                 {users.map(u => (
                    <tr key={u._id} className="hover:bg-gray-50 transition">
                       <td className="p-4 text-sm font-medium">{u.name}</td>
                       <td className="p-4 text-sm text-gray-500">{u.email}</td>
                       <td className="p-4">
                          <span className={`px-2 py-1 text-xs uppercase font-bold rounded-full ${u.role === 'admin' ? 'bg-purple-100 text-purple-800' : u.role === 'seller' ? 'bg-blue-100 text-blue-800' : 'bg-gray-100 text-gray-800'}`}>
                             {u.role}
                          </span>
                       </td>
                    </tr>
                 ))}
               </tbody>
             </table>
           </div>
        )}
      </div>
    </div>
  );
};

export default AdminDashboard;
