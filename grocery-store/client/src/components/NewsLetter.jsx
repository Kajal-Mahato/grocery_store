import React from 'react';

const NewsLetter = () => {
  return (
    <div className='px-6 md:px-16 lg:px-24 xl:px-32 py-20'>
      <div className='bg-gray-800 rounded-3xl p-10 md:p-16 text-center text-white relative overflow-hidden'>
        <div className='relative z-10 max-w-2xl mx-auto'>
          <h2 className='text-3xl md:text-4xl font-bold mb-4'>Never Miss a Deal!</h2>
          <p className='text-gray-300 mb-8'>Subscribe to get the latest offers, new arrivals, and exclusive discounts</p>
          <div className='flex flex-col sm:flex-row gap-4 max-w-md mx-auto'>
            <input 
              type='email' 
              placeholder='Enter your email address' 
              className='flex-1 px-6 py-3.5 rounded-full text-gray-800 outline-none focus:ring-2 focus:ring-primary'
            />
            <button className='bg-primary hover:bg-primary-dull px-8 py-3.5 rounded-full font-bold transition-colors shadow-lg shadow-primary/30'>
              Subscribe
            </button>
          </div>
        </div>
        {/* Background decorations */}
        <div className='absolute top-0 right-0 w-64 h-64 bg-primary/20 rounded-full blur-3xl translate-x-1/2 -translate-y-1/2'></div>
        <div className='absolute bottom-0 left-0 w-64 h-64 bg-blue-500/20 rounded-full blur-3xl -translate-x-1/2 translate-y-1/2'></div>
      </div>
    </div>
  );
};

export default NewsLetter;
