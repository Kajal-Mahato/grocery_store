import React from 'react';
import { useNavigate } from 'react-router-dom';

const Categories = () => {
  const navigate = useNavigate();

  const categories = [
    { text: "Organic Veggies", path: "Vegetables", bgColor: "#FEF6DA", image: "https://images.pexels.com/photos/128420/pexels-photo-128420.jpeg?auto=compress&cs=tinysrgb&w=120" },
    { text: "Fresh Fruits", path: "Fruits", bgColor: "#FEE0E0", image: "https://images.unsplash.com/photo-1619566636858-adf3ef46400b?w=120&h=120&fit=crop" },
    { text: "Cold Drinks", path: "Drinks", bgColor: "#F0F5DE", image: "https://images.unsplash.com/photo-1625772299848-391b6a87d7b3?w=120&h=120&fit=crop" },
    { text: "Dairy Products", path: "Dairy", bgColor: "#FEE6CD", image: "https://images.unsplash.com/photo-1628088062854-d1870b4553da?w=120&h=120&fit=crop" },
    { text: "Bakery & Breads", path: "Bakery", bgColor: "#E0F6FE", image: "https://images.unsplash.com/photo-1509440159596-0249088772ff?w=120&h=120&fit=crop" },
    { text: "Grains & Cereals", path: "Grains", bgColor: "#F1E3F9", image: "https://images.unsplash.com/photo-1586201375761-83865001e31c?w=120&h=120&fit=crop" },
    { text: "Snacks & Nuts", path: "Snacks", bgColor: "#E1F5EC", image: "https://images.unsplash.com/photo-1621939514649-280e2ee25f60?w=120&h=120&fit=crop" },
  ];

  return (
    <div className='px-6 md:px-16 lg:px-24 xl:px-32 py-12'>
      <div className='flex items-center justify-between mb-8'>
        <h2 className='text-2xl md:text-3xl font-bold text-gray-800'>Categories</h2>
        <button className='text-primary hover:text-primary-dull font-medium text-sm cursor-pointer' onClick={() => navigate('/products')}>See all</button>
      </div>
      
      <div className='grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-7 gap-4'>
        {categories.map((category, index) => (
          <div 
            key={index} 
            onClick={() => navigate(`/products?category=${category.path}`)}
            className='flex flex-col items-center justify-center p-5 rounded-2xl cursor-pointer hover:shadow-lg hover:scale-105 transition-all duration-300 group'
            style={{ backgroundColor: category.bgColor }}
          >
            <img 
              src={category.image} 
              alt={category.text}
              className='w-16 h-16 md:w-20 md:h-20 object-cover rounded-full mb-3 group-hover:scale-110 transition-transform shadow-sm'
            />
            <span className='font-semibold text-gray-700 text-center text-xs md:text-sm'>{category.text}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Categories;
