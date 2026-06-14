import React from 'react';
import { Link } from 'react-router-dom';
import { FiArrowRight } from 'react-icons/fi';

const MainBanner = () => {
  return (
    <div className='px-6 md:px-16 lg:px-24 xl:px-32 py-8'>
      <div className='bg-primary/10 rounded-3xl p-8 md:p-16 flex flex-col md:flex-row items-center justify-between gap-8 h-full min-h-[400px] relative overflow-hidden'>
        <div className='flex flex-col gap-6 md:w-1/2 z-10'>
          <h1 className='text-4xl md:text-5xl lg:text-6xl font-extrabold text-gray-800 leading-tight'>
            Freshness <span className='text-primary'>You Can Trust</span>,<br /> Savings You will Love!
          </h1>
          <p className='text-gray-600 text-lg'>
            Discover the freshest produce, dairy, and grocery items delivered right to your doorstep.
          </p>
          <Link to='/products' className='bg-primary hover:bg-primary-dull text-white px-8 py-3.5 rounded-full font-semibold w-max flex items-center gap-2 transition-colors'>
            Shop Now <FiArrowRight />
          </Link>
        </div>
        <div className='md:w-1/2 flex justify-center z-10'>
          <img src='https://images.unsplash.com/photo-1542838132-92c53300491e?w=600&h=400&fit=crop' alt='Fresh Groceries' className='rounded-2xl shadow-lg object-cover w-full max-w-lg h-[300px]' />
        </div>
        
        {/* Decorative elements */}
        <div className='absolute -top-20 -right-20 w-64 h-64 bg-primary/20 rounded-full blur-3xl'></div>
        <div className='absolute -bottom-20 -left-20 w-64 h-64 bg-green-200/40 rounded-full blur-3xl'></div>
      </div>
    </div>
  );
};

export default MainBanner;
