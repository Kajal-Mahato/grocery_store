import { Link, useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { FiTrash2, FiPlus, FiMinus, FiArrowRight, FiShoppingBag } from 'react-icons/fi';

const Cart = () => {
  const { cart, addToCart, removeFromCart } = useCart();
  const { user } = useAuth();
  const navigate = useNavigate();

  const handleCheckout = () => {
    if (!user) navigate('/login?redirect=checkout');
    else navigate('/checkout');
  };

  const subtotal = cart.cartItems.reduce((acc, item) => acc + item.qty * item.price, 0);
  const tax = Number((subtotal * 0.05).toFixed(2));
  const total = subtotal + tax;

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8 animate-fade-in">
      <h1 className="text-3xl font-bold text-gray-900 mb-8">Shopping Cart</h1>

      {cart.cartItems.length === 0 ? (
        <div className="text-center py-20 bg-white rounded-2xl border border-gray-100">
          <FiShoppingBag className="mx-auto text-gray-200 mb-4" size={56} />
          <h2 className="text-xl text-gray-400 font-medium mb-2">Your cart is empty</h2>
          <Link to="/products" className="inline-flex items-center gap-2 bg-primary text-white px-6 py-2.5 rounded-full font-semibold hover:bg-primary-dark transition-colors mt-2">
            Start Shopping <FiArrowRight />
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
          <div className="lg:col-span-3 space-y-3">
            {cart.cartItems.map((item) => (
              <div key={item.product} className="flex gap-4 p-4 bg-white rounded-2xl border border-gray-100">
                <img src={item.image.startsWith('http') ? item.image : `http://localhost:5000${item.image}`} alt={item.name} className="w-20 h-20 object-cover rounded-xl flex-shrink-0" />
                <div className="flex-1 min-w-0">
                  <Link to={`/products/${item.product}`} className="font-semibold text-gray-800 hover:text-primary text-sm">{item.name}</Link>
                  <p className="text-primary font-bold mt-1">${item.price.toFixed(2)}</p>
                  <div className="flex items-center justify-between mt-2">
                    <div className="flex items-center gap-1 border border-gray-200 rounded-full">
                      <button onClick={() => addToCart(item, Math.max(1, item.qty - 1))} className="p-1.5 hover:bg-gray-100 rounded-full"><FiMinus size={14} /></button>
                      <span className="w-8 text-center text-sm font-semibold">{item.qty}</span>
                      <button onClick={() => addToCart(item, Math.min(item.countInStock, item.qty + 1))} className="p-1.5 hover:bg-primary-light rounded-full text-primary"><FiPlus size={14} /></button>
                    </div>
                    <button onClick={() => removeFromCart(item.product)} className="text-gray-400 hover:text-red-500 p-1.5 transition-colors">
                      <FiTrash2 size={16} />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="lg:col-span-2">
            <div className="bg-white rounded-2xl border border-gray-100 p-6 sticky top-24">
              <h2 className="text-lg font-bold text-gray-900 mb-4">Summary</h2>
              <div className="space-y-2 text-sm text-gray-500 mb-4">
                <div className="flex justify-between"><span>Items ({cart.cartItems.reduce((a, i) => a + i.qty, 0)})</span><span>${subtotal.toFixed(2)}</span></div>
                <div className="flex justify-between"><span>Tax (5%)</span><span>${tax.toFixed(2)}</span></div>
              </div>
              <div className="flex justify-between text-lg font-bold text-gray-900 border-t border-gray-100 pt-4 mb-6">
                <span>Total</span>
                <span className="text-primary">${total.toFixed(2)}</span>
              </div>
              <button onClick={handleCheckout} className="w-full bg-primary hover:bg-primary-dark text-white font-bold py-3 rounded-xl transition-colors shadow-sm">
                Checkout
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Cart;
