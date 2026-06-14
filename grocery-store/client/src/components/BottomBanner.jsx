import React from 'react';
import { FiTruck, FiShield, FiCreditCard, FiHeadphones } from 'react-icons/fi';

const BottomBanner = () => {
  const features = [
    { icon: FiTruck, title: 'Free Delivery', desc: 'On orders over $50' },
    { icon: FiShield, title: '100% Secure', desc: 'Secure payment gateway' },
    { icon: FiCreditCard, title: 'Easy Returns', desc: 'Within 7 days of purchase' },
    { icon: FiHeadphones, title: '24/7 Support', desc: 'Dedicated support team' }
  ];

  return (
    <div className='px-6 md:px-16 lg:px-24 xl:px-32 py-16 bg-gray-50'>
      <div className='text-center mb-12'>
        <h2 className='text-3xl font-bold text-gray-800 mb-2'>Why We Are the Best?</h2>
        <p className='text-gray-500'>We provide the best grocery shopping experience</p>
      </div>
      <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8'>
        {features.map((item, index) => (
          <div key={index} className='bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex flex-col items-center text-center hover:border-primary/30 hover:shadow-md transition-all'>
            <div className='w-16 h-16 bg-primary/10 text-primary rounded-full flex items-center justify-center mb-4'>
              <item.icon size={28} />
            </div>
            <h3 className='text-lg font-bold text-gray-800 mb-1'>{item.title}</h3>
            <p className='text-gray-500 text-sm'>{item.desc}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default BottomBanner;
