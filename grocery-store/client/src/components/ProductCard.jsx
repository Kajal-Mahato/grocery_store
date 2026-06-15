import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import toast from 'react-hot-toast';

const ProductCard = ({ product }) => {
  const { addToCart } = useCart();

  const handleAdd = (e) => {
    e.preventDefault();
    e.stopPropagation();
    addToCart(product, 1);
    toast.success('Added to Cart');
  };

  return (
    <Link
      to={`/products/${product._id}`}
      className="border border-gray-500/20 rounded-md md:px-4 px-3 py-2 bg-white"
    >
      <div className="group cursor-pointer flex items-center justify-center px-2 py-2 min-h-[140px]">
        <img
          className="group-hover:scale-105 transition max-w-26 md:max-w-36 max-h-[130px] object-contain"
          src={product.image}
          alt={product.name}
          onError={(e) => { e.target.onerror = null; e.target.src = 'https://placehold.co/200x200?text=No+Image'; }}
        />
      </div>
      <div className="text-gray-500/60 text-sm">
        <p>{product.category?.name || 'Grocery'}</p>
        <p className="text-gray-700 font-medium text-lg truncate w-full">{product.name}</p>
        {/* Star Rating */}
        <div className="flex items-center gap-0.5">
          {Array(4).fill(0).map((_, i) => (
            <svg key={i} xmlns="http://www.w3.org/2000/svg" className="h-3.5 w-3.5 text-primary" viewBox="0 0 20 20" fill="currentColor">
              <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
            </svg>
          ))}
          <svg xmlns="http://www.w3.org/2000/svg" className="h-3.5 w-3.5 text-gray-300" viewBox="0 0 20 20" fill="currentColor">
            <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
          </svg>
          <p>(4)</p>
        </div>
        {/* Price & Add Button */}
        <div className="flex items-center justify-between mt-2">
          <div className="flex items-baseline gap-1.5">
            <p className="text-lg font-bold text-gray-800">
              ${product.offerPrice ? product.offerPrice.toFixed(2) : product.price?.toFixed(2)}
            </p>
            {product.offerPrice && product.price && product.offerPrice < product.price && (
              <p className="text-gray-400 text-sm line-through">${product.price.toFixed(2)}</p>
            )}
          </div>
          <button
            onClick={handleAdd}
            disabled={product.countInStock === 0}
            className={`flex items-center justify-center gap-1 ${product.countInStock === 0 ? 'bg-gray-300 cursor-not-allowed' : 'bg-primary hover:bg-primary-dull'} text-white px-3 py-1.5 rounded-md cursor-pointer text-sm font-medium transition-colors`}
          >
            Add +
          </button>
        </div>
      </div>
    </Link>
  );
};

export default ProductCard;
