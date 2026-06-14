import { useState, useEffect } from 'react';
import api from '../utils/api';
import toast from 'react-hot-toast';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';

const SellerDashboard = () => {
  const [products, setProducts] = useState([]);
  const [orders, setOrders] = useState([]);
  const [activeTab, setActiveTab] = useState('products');
  const [showAddModal, setShowAddModal] = useState(false);
  const { user } = useAuth();
  const navigate = useNavigate();

  // Create Product Form State
  const [name, setName] = useState('');
  const [price, setPrice] = useState(0);
  const [image, setImage] = useState('');
  const [category, setCategory] = useState('');
  const [countInStock, setCountInStock] = useState(0);
  const [description, setDescription] = useState('');

  useEffect(() => {
    if (!user || (user.role !== 'seller' && user.role !== 'admin')) {
       navigate('/');
       return;
    }
    fetchProducts();
    fetchOrders();
  }, [user, navigate]);

  const fetchProducts = async () => {
    try {
      // For seller, we fetch all and filter client side for demo
      // In production we'd have a specific /api/products/seller route
      const { data } = await api.get('/api/products');
      const myProducts = data.filter(p => p.seller?._id === user._id || p.seller === user._id);
      setProducts(myProducts);
    } catch (e) { console.error(e); }
  };

  const fetchOrders = async () => {
    try {
       // Filter orders containing seller's products
       const { data } = await api.get('/api/orders/myorders'); // For seller, we might need a distinct route
       // Using simple logic for demo
       setOrders(data);
    } catch(e) { console.error(e); }
  };

  const submitProductHandler = async (e) => {
    e.preventDefault();
    try {
       await api.post('/api/products', { name, price, image, category, countInStock, description });
       toast.success('Product created');
       setShowAddModal(false);
       fetchProducts();
    } catch(e) { toast.error('Error creating product'); }
  };

  const uploadFileHandler = async (e) => {
     const file = e.target.files[0];
     const formData = new FormData();
     formData.append('image', file);
     try {
       const { data } = await api.post('/api/upload', formData, {
          headers: {'Content-Type': 'multipart/form-data'}
       });
       setImage(data);
       toast.success('Image uploaded');
     } catch(e) { toast.error('Image upload failed'); }
  };

  const deleteProduct = async (id) => {
     if(window.confirm('Delete product?')) {
        try {
           await api.delete(`/api/products/${id}`);
           toast.success('Deleted');
           fetchProducts();
        } catch(e) { toast.error('Delete failed'); }
     }
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold text-gray-800 mb-8">Seller Dashboard</h1>

      <div className="flex space-x-4 mb-8">
        {['products', 'orders'].map(tab => (
           <button 
             key={tab}
             onClick={() => setActiveTab(tab)}
             className={`px-6 py-2 rounded-lg font-bold capitalize transition-colors ${activeTab === tab ? 'bg-primary text-white' : 'bg-gray-200 text-gray-700 hover:bg-gray-300'}`}
           >
             My {tab}
           </button>
        ))}
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden min-h-[400px]">
         {activeTab === 'products' && (
           <div className="p-6">
              <div className="flex justify-between items-center mb-6">
                 <h2 className="text-xl font-bold">My Products</h2>
                 <button onClick={() => setShowAddModal(true)} className="bg-accent hover:bg-yellow-500 text-white px-4 py-2 rounded-lg font-bold">
                    + Add Product
                 </button>
              </div>

              {products.length === 0 ? (
                 <p className="text-gray-500">No products found. Start selling!</p>
              ) : (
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
                     {products.map(p => (
                        <tr key={p._id} className="hover:bg-gray-50 transition">
                           <td className="p-4 flex items-center gap-3">
                              <img src={p.image.startsWith('http') ? p.image : `http://localhost:5000${p.image}`} alt={p.name} className="w-10 h-10 object-cover rounded" />
                              <span className="font-medium text-sm">{p.name}</span>
                           </td>
                           <td className="p-4 font-bold text-primary">${p.price.toFixed(2)}</td>
                           <td className="p-4">{p.countInStock}</td>
                           <td className="p-4">
                              <button onClick={() => deleteProduct(p._id)} className="text-red-500 hover:text-red-700 font-bold">Delete</button>
                           </td>
                        </tr>
                     ))}
                   </tbody>
                 </table>
              )}
           </div>
         )}

         {activeTab === 'orders' && (
           <div className="p-6">
              <h2 className="text-xl font-bold mb-6">Orders containing my products</h2>
               <p className="text-gray-500">Order management view (to be expanded).</p>
           </div>
         )}
      </div>

      {showAddModal && (
         <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center z-50 p-4">
            <div className="bg-white rounded-xl p-6 w-full max-w-lg max-h-[90vh] overflow-y-auto relative">
               <button onClick={() => setShowAddModal(false)} className="absolute top-4 right-4 text-gray-500 hover:text-gray-800 font-bold text-xl">&times;</button>
               <h2 className="text-2xl font-bold mb-4">Add New Product</h2>
               <form onSubmit={submitProductHandler} className="space-y-4">
                 <div><label className="block text-sm mb-1">Name</label><input type="text" value={name} onChange={e=>setName(e.target.value)} className="w-full border rounded p-2" required /></div>
                 <div className="grid grid-cols-2 gap-4">
                    <div><label className="block text-sm mb-1">Price</label><input type="number" step="0.01" value={price} onChange={e=>setPrice(e.target.value)} className="w-full border rounded p-2" required /></div>
                    <div><label className="block text-sm mb-1">Stock</label><input type="number" value={countInStock} onChange={e=>setCountInStock(e.target.value)} className="w-full border rounded p-2" required /></div>
                 </div>
                 <div>
                    <label className="block text-sm mb-1">Image URL or Upload</label>
                    <input type="text" value={image} onChange={e=>setImage(e.target.value)} className="w-full border rounded p-2 mb-2" placeholder="/images/sample.jpg" />
                    <input type="file" onChange={uploadFileHandler} className="text-sm" />
                 </div>
                 <div>
                    <label className="block text-sm mb-1">Category ID (or Name)</label>
                    <input type="text" value={category} onChange={e=>setCategory(e.target.value)} className="w-full border rounded p-2" required placeholder="Enter category ObjectID" />
                 </div>
                 <div><label className="block text-sm mb-1">Description</label><textarea value={description} onChange={e=>setDescription(e.target.value)} className="w-full border rounded p-2" rows="3" required /></div>
                 
                 <button type="submit" className="w-full bg-primary text-white font-bold py-3 rounded hover:bg-secondary">Create Product</button>
               </form>
            </div>
         </div>
      )}
    </div>
  );
};

export default SellerDashboard;
