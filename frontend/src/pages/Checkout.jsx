import React, { useState, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import { CartContext } from '../context/CartContext';
import { createOrder } from '../api/api';

const Checkout = () => {
    const { cartItems, cartTotal, clearCart } = useContext(CartContext);
    const navigate = useNavigate();

    const [formData, setFormData] = useState({
        customerName: '',
        customerEmail: '',
        shippingAddress: ''
    });
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);
    const [success, setSuccess] = useState(false);

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError(null);

        try {
            const orderData = {
                ...formData,
                orderItems: cartItems.map(item => ({
                    product: item.product,
                    name: item.name,
                    quantity: item.quantity,
                    price: item.price
                })),
                totalPrice: cartTotal
            };

            await createOrder(orderData);
            setSuccess(true);
            clearCart();
            setLoading(false);
        } catch (err) {
            setError('Failed to place order. Please try again.');
            setLoading(false);
        }
    };

    if (cartItems.length === 0 && !success) {
        return (
            <div className="checkout-container empty">
                <h2>No items to checkout</h2>
                <button className="primary-btn mt-4" onClick={() => navigate('/')}>Return to Shop</button>
            </div>
        );
    }

    if (success) {
        return (
            <div className="checkout-container success">
                <div className="success-icon">✅</div>
                <h2>Order Placed Successfully!</h2>
                <p>Thank you for shopping with FreshGrocer.</p>
                <p>A confirmation email has been sent to {formData.customerEmail}.</p>
                <button className="primary-btn mt-6" onClick={() => navigate('/')}>Continue Shopping</button>
            </div>
        );
    }

    return (
        <div className="checkout-container">
            <div className="checkout-content">
                <div className="checkout-form-section">
                    <h2>Shipping Details</h2>
                    {error && <div className="error-message">{error}</div>}
                    <form onSubmit={handleSubmit} className="checkout-form">
                        <div className="form-group">
                            <label>Full Name</label>
                            <input 
                                type="text" 
                                name="customerName" 
                                value={formData.customerName} 
                                onChange={handleChange} 
                                required 
                                placeholder="John Doe"
                            />
                        </div>
                        <div className="form-group">
                            <label>Email Address</label>
                            <input 
                                type="email" 
                                name="customerEmail" 
                                value={formData.customerEmail} 
                                onChange={handleChange} 
                                required 
                                placeholder="john@example.com"
                            />
                        </div>
                        <div className="form-group">
                            <label>Shipping Address</label>
                            <textarea 
                                name="shippingAddress" 
                                value={formData.shippingAddress} 
                                onChange={handleChange} 
                                required 
                                placeholder="123 Main St, City, Country, ZIP"
                                rows="3"
                            />
                        </div>
                        <button type="submit" className="submit-order-btn" disabled={loading}>
                            {loading ? 'Processing...' : `Pay $${cartTotal.toFixed(2)}`}
                        </button>
                    </form>
                </div>

                <div className="checkout-summary-section">
                    <h2>Order Summary</h2>
                    <div className="checkout-items">
                        {cartItems.map((item) => (
                            <div key={item.product} className="checkout-item">
                                <span className="item-name">{item.name} x {item.quantity}</span>
                                <span className="item-price">${(item.price * item.quantity).toFixed(2)}</span>
                            </div>
                        ))}
                    </div>
                    <div className="checkout-total">
                        <span>Total to Pay</span>
                        <span>${cartTotal.toFixed(2)}</span>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Checkout;
