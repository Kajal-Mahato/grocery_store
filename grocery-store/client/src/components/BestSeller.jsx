import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../utils/api';
import ProductCard from './ProductCard';

const BestSeller = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const { data } = await api.get('/api/products');
        // Simulate best sellers by taking top 8
        setProducts(data.slice(0, 8));
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };
    fetchProducts();
  }, []);

  return (
    <div className='px-6 md:px-16 lg:px-24 xl:px-32 py-12'>
      <div className='flex items-center justify-between mb-8'>
        <h2 className='text-3xl font-bold text-gray-800'>Best Sellers</h2>
        <button className='text-primary hover:text-primary-dull font-medium text-sm' onClick={() => navigate('/products')}>See all</button>
      </div>

      {loading ? (
        <div className='grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4 md:gap-6'>
          {[1,2,3,4,5].map((n) => (
            <div key={n} className="bg-white rounded-md p-4 animate-pulse border border-gray-100/50">
              <div className="h-40 bg-gray-100 rounded-lg mb-4"></div>
              <div className="h-3 bg-gray-100 rounded w-1/3 mb-2"></div>
              <div className="h-4 bg-gray-100 rounded w-2/3 mb-3"></div>
            </div>
          ))}
        </div>
      ) : (
        <div className='grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4 md:gap-6'>
          {products.map((product) => (
            <ProductCard key={product._id} product={product} />
          ))}
        </div>
      )}
    </div>
  );
};

export default BestSeller;
