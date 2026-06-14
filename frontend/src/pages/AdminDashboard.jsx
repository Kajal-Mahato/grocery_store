import React, { useState, useEffect } from 'react';
import { fetchProducts, createProduct, updateProduct, deleteProduct, fetchOrders, updateOrderStatus } from '../api/api';

const AdminDashboard = () => {
    const [activeTab, setActiveTab] = useState('products');
    const [products, setProducts] = useState([]);
    const [orders, setOrders] = useState([]);
    
    const [formData, setFormData] = useState({
        name: '', description: '', price: '', category: '', stockQuantity: '', imageUrl: ''
    });
    const [editingId, setEditingId] = useState(null);

    useEffect(() => {
        if (activeTab === 'products') {
            loadProducts();
        } else {
            loadOrders();
        }
    }, [activeTab]);

    const loadProducts = async () => {
        const data = await fetchProducts();
        setProducts(data);
    };

    const loadOrders = async () => {
        const data = await fetchOrders();
        setOrders(data);
    };

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            if (editingId) {
                await updateProduct(editingId, formData);
            } else {
                await createProduct(formData);
            }
            setFormData({ name: '', description: '', price: '', category: '', stockQuantity: '', imageUrl: '' });
            setEditingId(null);
            loadProducts();
        } catch (error) {
            alert('Failed to save product');
        }
    };

    const handleEdit = (product) => {
        setFormData(product);
        setEditingId(product._id);
        window.scrollTo(0, 0);
    };

    const handleDelete = async (id) => {
        if(window.confirm('Are you sure you want to delete this product?')) {
            await deleteProduct(id);
            loadProducts();
        }
    };

    const handleStatusChange = async (orderId, newStatus) => {
        try {
            await updateOrderStatus(orderId, { status: newStatus });
            loadOrders();
        } catch (error) {
            alert('Failed to update order status');
        }
    };

    return (
        <div className="admin-dashboard">
            <div className="admin-header">
                <h2>Admin Dashboard</h2>
                <div className="admin-tabs">
                    <button 
                        className={`tab-btn ${activeTab === 'products' ? 'active' : ''}`}
                        onClick={() => setActiveTab('products')}
                    >Products</button>
                    <button 
                        className={`tab-btn ${activeTab === 'orders' ? 'active' : ''}`}
                        onClick={() => setActiveTab('orders')}
                    >Orders</button>
                </div>
            </div>

            {activeTab === 'products' ? (
                <>
                    <form onSubmit={handleSubmit} className="admin-form">
                        <h3>{editingId ? 'Edit Product' : 'Add New Product'}</h3>
                        <div className="form-grid">
                            <input type="text" name="name" placeholder="Name" value={formData.name} onChange={handleChange} required />
                            <input type="text" name="category" placeholder="Category" value={formData.category} onChange={handleChange} required />
                            <input type="number" name="price" placeholder="Price" value={formData.price} onChange={handleChange} required min="0" step="0.01" />
                            <input type="number" name="stockQuantity" placeholder="Stock Quantity" value={formData.stockQuantity} onChange={handleChange} required min="0" />
                            <input type="url" name="imageUrl" placeholder="Image URL" value={formData.imageUrl} onChange={handleChange} required />
                            <textarea name="description" placeholder="Description" value={formData.description} onChange={handleChange} required />
                        </div>
                        <div className="form-actions">
                            <button type="submit" className="submit-btn">{editingId ? 'Update Product' : 'Add Product'}</button>
                            {editingId && <button type="button" className="cancel-btn" onClick={() => { setEditingId(null); setFormData({ name: '', description: '', price: '', category: '', stockQuantity: '', imageUrl: '' }) }}>Cancel</button>}
                        </div>
                    </form>

                    <div className="admin-list">
                        <h3>Manage Products</h3>
                        <div className="table-wrapper">
                            <table>
                                <thead>
                                    <tr>
                                        <th>Name</th>
                                        <th>Category</th>
                                        <th>Price</th>
                                        <th>Stock</th>
                                        <th>Actions</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {products.map(product => (
                                        <tr key={product._id}>
                                            <td>
                                                <div className="flex items-center gap-2">
                                                    <img src={product.imageUrl} alt={product.name} className="product-thumb" />
                                                    {product.name}
                                                </div>
                                            </td>
                                            <td><span className="badge">{product.category}</span></td>
                                            <td>${product.price}</td>
                                            <td>{product.stockQuantity}</td>
                                            <td className="actions-cell">
                                                <button className="edit-btn" onClick={() => handleEdit(product)}>Edit</button>
                                                <button className="delete-btn" onClick={() => handleDelete(product._id)}>Delete</button>
                                            </td>
                                        </tr>
                                    ))}
                                    {products.length === 0 && (
                                        <tr>
                                            <td colSpan="5" className="text-center">No products found.</td>
                                        </tr>
                                    )}
                                </tbody>
                            </table>
                        </div>
                    </div>
                </>
            ) : (
                <div className="admin-list">
                    <h3>Manage Orders</h3>
                    <div className="table-wrapper">
                        <table>
                            <thead>
                                <tr>
                                    <th>Order ID</th>
                                    <th>Customer</th>
                                    <th>Date</th>
                                    <th>Total</th>
                                    <th>Status</th>
                                    <th>Actions</th>
                                </tr>
                            </thead>
                            <tbody>
                                {orders.map(order => (
                                    <tr key={order._id}>
                                        <td className="text-sm font-mono">{order._id.substring(order._id.length - 8)}</td>
                                        <td>
                                            <div className="customer-info">
                                                <strong>{order.customerName}</strong>
                                                <span className="text-sm text-light">{order.customerEmail}</span>
                                            </div>
                                        </td>
                                        <td>{new Date(order.createdAt).toLocaleDateString()}</td>
                                        <td><strong>${order.totalPrice.toFixed(2)}</strong></td>
                                        <td>
                                            <span className={`status-badge status-${order.status.toLowerCase()}`}>
                                                {order.status}
                                            </span>
                                        </td>
                                        <td>
                                            <select 
                                                className="status-select"
                                                value={order.status}
                                                onChange={(e) => handleStatusChange(order._id, e.target.value)}
                                            >
                                                <option value="Pending">Pending</option>
                                                <option value="Processing">Processing</option>
                                                <option value="Shipped">Shipped</option>
                                                <option value="Delivered">Delivered</option>
                                                <option value="Cancelled">Cancelled</option>
                                            </select>
                                        </td>
                                    </tr>
                                ))}
                                {orders.length === 0 && (
                                    <tr>
                                        <td colSpan="6" className="text-center">No orders found.</td>
                                    </tr>
                                )}
                            </tbody>
                        </table>
                    </div>
                </div>
            )}
        </div>
    );
};

export default AdminDashboard;
