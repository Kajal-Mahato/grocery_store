import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import api from '../utils/api';
import { useCart } from '../context/CartContext';
import toast from 'react-hot-toast';
import { FiArrowLeft, FiMinus, FiPlus, FiShoppingCart } from 'react-icons/fi';

const ProductDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [product, setProduct] = useState(null);
  const [qty, setQty] = useState(1);
  const [loading, setLoading] = useState(true);
  const { addToCart } = useCart();

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const { data } = await api.get(`/api/products/${id}`);
        setProduct(data);
      } catch (error) {
        toast.error('Product not found');
        navigate('/products');
      } finally {
        setLoading(false);
      }
    };
    fetchProduct();
  }, [id, navigate]);

  const handleAddToCart = () => {
    addToCart(product, qty);
    toast.success(`${product.name} added to cart!`);
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center h-[60vh]">
        <div className="w-10 h-10 border-4 border-primary/20 border-t-primary rounded-full animate-spin"></div>
      </div>
    );
  }

  if (!product) return null;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 animate-fade-in">
      <button onClick={() => navigate(-1)} className="inline-flex items-center gap-2 text-gray-500 hover:text-primary transition-colors font-medium text-sm mb-6">
        <FiArrowLeft size={18} /> Back
      </button>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-10 bg-white rounded-2xl border border-gray-100 p-6 md:p-10">
        <div className="bg-gray-50 rounded-2xl p-8 flex items-center justify-center">
          <img
            src={product.image.startsWith('http') ? product.image : `http://localhost:5000${product.image}`}
            alt={product.name}
            className="w-full max-w-sm h-auto object-contain hover:scale-105 transition-transform duration-500"
          />
        </div>

        <div className="space-y-5">
          <div>
            <p className="text-xs text-primary font-semibold uppercase tracking-wider mb-1">{product.category?.name || 'Grocery'}</p>
            <h1 className="text-3xl font-extrabold text-gray-900">{product.name}</h1>
          </div>

          <div className="flex items-center gap-3">
            <span className="text-3xl font-extrabold text-primary">${product.price.toFixed(2)}</span>
            <span className={`text-xs font-bold px-3 py-1 rounded-full ${product.countInStock > 0 ? 'bg-primary-light text-primary' : 'bg-red-50 text-red-500'}`}>
              {product.countInStock > 0 ? `${product.countInStock} In Stock` : 'Out of Stock'}
            </span>
          </div>

          <p className="text-gray-500 leading-relaxed border-t border-gray-100 pt-5">{product.description}</p>

          {product.countInStock > 0 && (
            <div className="flex items-center gap-4 pt-2">
              <span className="text-sm font-medium text-gray-600">Quantity:</span>
              <div className="flex items-center border border-gray-200 rounded-full">
                <button onClick={() => setQty(Math.max(1, qty - 1))} className="p-2 hover:bg-gray-100 rounded-full transition-colors"><FiMinus size={16} /></button>
                <span className="w-10 text-center font-semibold">{qty}</span>
                <button onClick={() => setQty(Math.min(product.countInStock, qty + 1))} className="p-2 hover:bg-primary-light rounded-full transition-colors text-primary"><FiPlus size={16} /></button>
              </div>
            </div>
          )}

          <button
            onClick={handleAddToCart}
            disabled={product.countInStock === 0}
            className={`w-full py-4 rounded-xl font-bold text-lg transition-all flex items-center justify-center gap-2 ${product.countInStock === 0 ? 'bg-gray-100 text-gray-400 cursor-not-allowed' : 'bg-primary hover:bg-primary-dark text-white shadow-lg shadow-primary/25 active:scale-[0.98]'}`}
          >
            <FiShoppingCart size={20} />
            {product.countInStock === 0 ? 'Out of Stock' : 'Add to Cart'}
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductDetails;
