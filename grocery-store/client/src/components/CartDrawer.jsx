import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { FiX, FiPlus, FiMinus, FiTrash2, FiShoppingBag } from 'react-icons/fi';

const CartDrawer = ({ isOpen, onClose }) => {
  const { cart, addToCart, removeFromCart } = useCart();

  const subtotal = cart.cartItems.reduce((acc, item) => acc + item.price * item.qty, 0);
  const tax = Number((subtotal * 0.05).toFixed(2));
  const total = subtotal + tax;

  const updateQty = (item, newQty) => {
    if (newQty <= 0) {
      removeFromCart(item.product);
    } else if (newQty <= item.countInStock) {
      addToCart(item, newQty);
    }
  };

  return (
    <>
      {/* Overlay */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black/40 z-50 transition-opacity"
          onClick={onClose}
        />
      )}

      {/* Drawer */}
      <div
        className={`fixed top-0 right-0 h-full w-full sm:w-[400px] bg-white z-50 shadow-2xl flex flex-col transition-transform duration-300 ease-in-out ${
          isOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-5 py-4 border-b border-gray-100">
          <div className="flex items-center gap-2">
            <FiShoppingBag size={20} className="text-primary" />
            <h2 className="text-lg font-bold text-gray-800">Your Cart</h2>
            <span className="bg-primary-light text-primary text-xs font-bold px-2 py-0.5 rounded-full">
              {cart.cartItems.reduce((a, i) => a + i.qty, 0)} items
            </span>
          </div>
          <button
            onClick={onClose}
            className="p-2 hover:bg-gray-100 rounded-full transition-colors text-gray-500"
          >
            <FiX size={20} />
          </button>
        </div>

        {/* Items */}
        <div className="flex-1 overflow-y-auto p-4 space-y-3">
          {cart.cartItems.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full text-center">
              <FiShoppingBag size={56} className="text-gray-200 mb-4" />
              <p className="text-gray-400 font-medium mb-1">Your cart is empty</p>
              <p className="text-gray-300 text-sm mb-4">Add items to get started</p>
              <Link
                to="/products"
                onClick={onClose}
                className="bg-primary text-white px-6 py-2 rounded-full text-sm font-semibold hover:bg-primary-dark transition-colors"
              >
                Browse Products
              </Link>
            </div>
          ) : (
            cart.cartItems.map((item) => (
              <div
                key={item.product}
                className="flex gap-3 p-3 bg-gray-50 rounded-xl border border-gray-100 hover:border-primary/20 transition-colors"
              >
                <img
                  src={item.image.startsWith('http') ? item.image : `http://localhost:5000${item.image}`}
                  alt={item.name}
                  className="w-16 h-16 object-cover rounded-lg flex-shrink-0"
                />
                <div className="flex-1 min-w-0">
                  <h3 className="text-sm font-semibold text-gray-800 truncate">{item.name}</h3>
                  <p className="text-primary font-bold text-sm mt-0.5">${item.price.toFixed(2)}</p>
                  <div className="flex items-center justify-between mt-2">
                    <div className="flex items-center gap-1 bg-white border border-gray-200 rounded-full">
                      <button
                        onClick={() => updateQty(item, item.qty - 1)}
                        className="p-1 hover:bg-gray-100 rounded-full transition-colors text-gray-500"
                      >
                        <FiMinus size={14} />
                      </button>
                      <span className="text-sm font-semibold w-6 text-center">{item.qty}</span>
                      <button
                        onClick={() => updateQty(item, item.qty + 1)}
                        className="p-1 hover:bg-primary-light rounded-full transition-colors text-primary"
                      >
                        <FiPlus size={14} />
                      </button>
                    </div>
                    <button
                      onClick={() => removeFromCart(item.product)}
                      className="text-gray-400 hover:text-red-500 p-1 transition-colors"
                    >
                      <FiTrash2 size={16} />
                    </button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Footer */}
        {cart.cartItems.length > 0 && (
          <div className="border-t border-gray-100 px-5 py-4 space-y-3 bg-gray-50/50">
            <div className="flex justify-between text-sm text-gray-500">
              <span>Subtotal</span>
              <span className="font-medium text-gray-700">${subtotal.toFixed(2)}</span>
            </div>
            <div className="flex justify-between text-sm text-gray-500">
              <span>Tax (5%)</span>
              <span className="font-medium text-gray-700">${tax.toFixed(2)}</span>
            </div>
            <div className="flex justify-between text-base font-bold text-gray-800 pt-2 border-t border-gray-200">
              <span>Total</span>
              <span className="text-primary">${total.toFixed(2)}</span>
            </div>
            <Link
              to="/checkout"
              onClick={onClose}
              className="block w-full bg-primary hover:bg-primary-dark text-white text-center py-3 rounded-xl font-semibold transition-colors shadow-sm"
            >
              Proceed to Checkout
            </Link>
          </div>
        )}
      </div>
    </>
  );
};

export default CartDrawer;
