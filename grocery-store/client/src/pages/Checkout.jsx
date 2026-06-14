import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import api from '../utils/api';
import toast from 'react-hot-toast';
import { FiMapPin, FiCreditCard, FiShoppingBag } from 'react-icons/fi';

const Checkout = () => {
  const { cart, saveShippingAddress, savePaymentMethod, clearCart } = useCart();
  const { user } = useAuth();
  const navigate = useNavigate();

  const [address, setAddress] = useState(cart.shippingAddress?.address || '');
  const [city, setCity] = useState(cart.shippingAddress?.city || '');
  const [pincode, setPincode] = useState(cart.shippingAddress?.pincode || '');
  const [paymentMethod, setLocalPaymentMethod] = useState(cart.paymentMethod || 'COD');

  useEffect(() => { if (!user) navigate('/login?redirect=checkout'); }, [user, navigate]);

  const itemsPrice = cart.cartItems.reduce((acc, item) => acc + item.price * item.qty, 0);
  const shippingPrice = itemsPrice > 50 ? 0 : 10;
  const taxPrice = Number((0.05 * itemsPrice).toFixed(2));
  const totalPrice = itemsPrice + shippingPrice + taxPrice;

  const handlePlaceOrder = async (e) => {
    e.preventDefault();
    if (!address || !city || !pincode) { toast.error('Please fill in all fields'); return; }

    try {
      saveShippingAddress({ address, city, pincode });
      savePaymentMethod(paymentMethod);

      await api.post('/api/orders', {
        orderItems: cart.cartItems,
        shippingAddress: { address, city, pincode },
        paymentMethod,
        itemsPrice,
        shippingPrice,
        taxPrice,
        totalPrice,
      });

      toast.success('Order placed successfully!');
      clearCart();
      navigate('/');
    } catch (error) {
      toast.error(error.response?.data?.message || 'Error placing order');
    }
  };

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8 animate-fade-in">
      <h1 className="text-3xl font-bold text-gray-900 mb-8">Checkout</h1>

      <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
        {/* Left Side */}
        <div className="lg:col-span-3 space-y-6">
          {/* Shipping */}
          <div className="bg-white rounded-2xl border border-gray-100 p-6">
            <div className="flex items-center gap-2 mb-5">
              <div className="p-2 bg-primary-light rounded-lg text-primary"><FiMapPin size={18} /></div>
              <h2 className="text-lg font-bold text-gray-900">Shipping Address</h2>
            </div>
            <form className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-600 mb-1">Address</label>
                <input type="text" value={address} onChange={(e) => setAddress(e.target.value)} className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none" placeholder="123 Main Street" required />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-600 mb-1">City</label>
                  <input type="text" value={city} onChange={(e) => setCity(e.target.value)} className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none" placeholder="City" required />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-600 mb-1">Pincode</label>
                  <input type="text" value={pincode} onChange={(e) => setPincode(e.target.value)} className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none" placeholder="Pincode" required />
                </div>
              </div>
            </form>
          </div>

          {/* Payment */}
          <div className="bg-white rounded-2xl border border-gray-100 p-6">
            <div className="flex items-center gap-2 mb-5">
              <div className="p-2 bg-primary-light rounded-lg text-primary"><FiCreditCard size={18} /></div>
              <h2 className="text-lg font-bold text-gray-900">Payment Method</h2>
            </div>
            <div className="space-y-3">
              <label className="flex items-center gap-3 p-3 rounded-xl border border-gray-200 hover:border-primary/30 cursor-pointer transition-colors">
                <input type="radio" value="COD" checked={paymentMethod === 'COD'} onChange={(e) => setLocalPaymentMethod(e.target.value)} className="text-primary focus:ring-primary h-4 w-4" />
                <span className="text-sm font-medium text-gray-700">Cash On Delivery</span>
              </label>
              <label className="flex items-center gap-3 p-3 rounded-xl border border-gray-200 hover:border-primary/30 cursor-pointer transition-colors">
                <input type="radio" value="Stripe" checked={paymentMethod === 'Stripe'} onChange={(e) => setLocalPaymentMethod(e.target.value)} className="text-primary focus:ring-primary h-4 w-4" />
                <span className="text-sm font-medium text-gray-700">Online Payment (Stripe)</span>
              </label>
            </div>
          </div>
        </div>

        {/* Order Summary */}
        <div className="lg:col-span-2">
          <div className="bg-white rounded-2xl border border-gray-100 p-6 sticky top-24">
            <div className="flex items-center gap-2 mb-5">
              <div className="p-2 bg-primary-light rounded-lg text-primary"><FiShoppingBag size={18} /></div>
              <h2 className="text-lg font-bold text-gray-900">Order Summary</h2>
            </div>

            <div className="space-y-3 mb-4 max-h-48 overflow-y-auto">
              {cart.cartItems.map(item => (
                <div key={item.product} className="flex justify-between text-sm">
                  <span className="text-gray-600 truncate max-w-[65%]">{item.name} × {item.qty}</span>
                  <span className="font-medium text-gray-800">${(item.price * item.qty).toFixed(2)}</span>
                </div>
              ))}
            </div>

            <div className="space-y-2 text-sm text-gray-500 border-t border-gray-100 pt-4">
              <div className="flex justify-between"><span>Subtotal</span><span>${itemsPrice.toFixed(2)}</span></div>
              <div className="flex justify-between"><span>Shipping</span><span>{shippingPrice === 0 ? 'Free' : '$' + shippingPrice.toFixed(2)}</span></div>
              <div className="flex justify-between"><span>Tax (5%)</span><span>${taxPrice.toFixed(2)}</span></div>
            </div>

            <div className="flex justify-between text-lg font-bold text-gray-900 border-t border-gray-200 mt-4 pt-4 mb-6">
              <span>Total</span>
              <span className="text-primary">${totalPrice.toFixed(2)}</span>
            </div>

            <button
              onClick={handlePlaceOrder}
              disabled={cart.cartItems.length === 0}
              className={`w-full py-3.5 rounded-xl font-bold transition-all ${cart.cartItems.length === 0 ? 'bg-gray-100 text-gray-400' : 'bg-primary hover:bg-primary-dark text-white shadow-sm'}`}
            >
              Place Order
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Checkout;
