const mongoose = require('mongoose');
const dotenv = require('dotenv');
const bcrypt = require('bcryptjs');
const User = require('./models/User');
const Product = require('./models/Product');
const Category = require('./models/Category');
const Order = require('./models/Order');
const connectDB = require('./config/db');

dotenv.config();
connectDB();

const seedData = async () => {
  try {
    await Order.deleteMany();
    await Product.deleteMany();
    await User.deleteMany();
    await Category.deleteMany();

    const salt = await bcrypt.genSalt(10);

    const createdUsers = await User.insertMany([
      { name: 'Admin', email: 'admin@example.com', password: await bcrypt.hash('password', salt), role: 'admin' },
      { name: 'Fresh Farms', email: 'seller@example.com', password: await bcrypt.hash('password', salt), role: 'seller' },
      { name: 'John Doe', email: 'user@example.com', password: await bcrypt.hash('password', salt), role: 'user' }
    ]);

    const sellerUser = createdUsers[1]._id;

    const cats = await Category.insertMany([
      { name: 'Vegetables', description: 'Farm fresh organic vegetables', image: 'https://images.pexels.com/photos/128420/pexels-photo-128420.jpeg?auto=compress&cs=tinysrgb&w=300' },
      { name: 'Fruits', description: 'Sweet and juicy seasonal fruits', image: 'https://images.pexels.com/photos/1132047/pexels-photo-1132047.jpeg?auto=compress&cs=tinysrgb&w=300' },
      { name: 'Dairy', description: 'Fresh milk, cheese, butter & more', image: 'https://images.pexels.com/photos/248412/pexels-photo-248412.jpeg?auto=compress&cs=tinysrgb&w=300' },
      { name: 'Bakery', description: 'Freshly baked breads and pastries', image: 'https://images.pexels.com/photos/1359326/pexels-photo-1359326.jpeg?auto=compress&cs=tinysrgb&w=300' },
      { name: 'Drinks', description: 'Refreshing beverages and juices', image: 'https://images.pexels.com/photos/338713/pexels-photo-338713.jpeg?auto=compress&cs=tinysrgb&w=300' },
      { name: 'Grains', description: 'Rice, wheat, oats and cereals', image: 'https://images.pexels.com/photos/4110255/pexels-photo-4110255.jpeg?auto=compress&cs=tinysrgb&w=300' },
      { name: 'Snacks', description: 'Chips, nuts and munchies', image: 'https://images.pexels.com/photos/189296/pexels-photo-189296.jpeg?auto=compress&cs=tinysrgb&w=300' }
    ]);

    const catMap = {};
    cats.forEach(c => catMap[c.name] = c._id);

    const products = [
      // ── Vegetables ──
      { name: 'Fresh Potato 1kg', description: 'Farm fresh organic potatoes, perfect for curries and fries.', price: 2.50, offerPrice: 1.99, image: 'https://images.pexels.com/photos/144248/potatoes-vegetables-erdfrucht-bio-144248.jpeg?auto=compress&cs=tinysrgb&w=400', category: catMap['Vegetables'], countInStock: 150, weight: '1 kg' },
      { name: 'Ripe Tomato 500g', description: 'Juicy red tomatoes, ideal for salads and sauces.', price: 1.80, offerPrice: 1.49, image: 'https://images.pexels.com/photos/533280/pexels-photo-533280.jpeg?auto=compress&cs=tinysrgb&w=400', category: catMap['Vegetables'], countInStock: 120, weight: '500g' },
      { name: 'Fresh Carrot 500g', description: 'Sweet, crunchy orange carrots. Good for juices and salads.', price: 1.50, offerPrice: 1.29, image: 'https://images.pexels.com/photos/143133/pexels-photo-143133.jpeg?auto=compress&cs=tinysrgb&w=400', category: catMap['Vegetables'], countInStock: 100, weight: '500g' },
      { name: 'Green Spinach Bunch', description: 'Rich in iron and vitamins. Perfect for smoothies and soups.', price: 1.20, offerPrice: 0.99, image: 'https://images.pexels.com/photos/2325843/pexels-photo-2325843.jpeg?auto=compress&cs=tinysrgb&w=400', category: catMap['Vegetables'], countInStock: 80, weight: '250g' },
      { name: 'Red Onion 1kg', description: 'Pungent and flavorful red onions. A kitchen staple.', price: 2.00, offerPrice: 1.69, image: 'https://images.pexels.com/photos/4197444/pexels-photo-4197444.jpeg?auto=compress&cs=tinysrgb&w=400', category: catMap['Vegetables'], countInStock: 200, weight: '1 kg' },
      { name: 'Broccoli Fresh', description: 'Nutrient-dense green broccoli florets. Great steamed.', price: 2.80, offerPrice: 2.39, image: 'https://images.pexels.com/photos/1351238/pexels-photo-1351238.jpeg?auto=compress&cs=tinysrgb&w=400', category: catMap['Vegetables'], countInStock: 60, weight: '350g' },
      { name: 'Bell Pepper Mix', description: 'Colorful red, yellow, and green bell peppers.', price: 3.50, offerPrice: 2.99, image: 'https://images.pexels.com/photos/2893635/pexels-photo-2893635.jpeg?auto=compress&cs=tinysrgb&w=400', category: catMap['Vegetables'], countInStock: 50, weight: '500g' },
      
      // ── Fruits ──
      { name: 'Red Apple 1kg', description: 'Crisp and juicy red apples. Perfect for snacking.', price: 4.50, offerPrice: 3.99, image: 'https://images.pexels.com/photos/2487443/pexels-photo-2487443.jpeg?auto=compress&cs=tinysrgb&w=400', category: catMap['Fruits'], countInStock: 90, weight: '1 kg' },
      { name: 'Fresh Banana Bunch', description: 'Naturally sweet bananas. Great pre-workout snack.', price: 1.80, offerPrice: 1.49, image: 'https://images.pexels.com/photos/61127/pexels-photo-61127.jpeg?auto=compress&cs=tinysrgb&w=400', category: catMap['Fruits'], countInStock: 130, weight: '6 pcs' },
      { name: 'Juicy Orange 1kg', description: 'Sweet and tangy oranges. Perfect for juices.', price: 3.50, offerPrice: 2.99, image: 'https://images.pexels.com/photos/2294471/pexels-photo-2294471.jpeg?auto=compress&cs=tinysrgb&w=400', category: catMap['Fruits'], countInStock: 110, weight: '1 kg' },
      { name: 'Fresh Strawberries', description: 'Sweet red strawberries. Great for desserts and smoothies.', price: 5.00, offerPrice: 4.29, image: 'https://images.pexels.com/photos/82433/pexels-photo-82433.jpeg?auto=compress&cs=tinysrgb&w=400', category: catMap['Fruits'], countInStock: 40, weight: '250g' },
      { name: 'Alphonso Mango', description: 'Sweet, aromatic, and rich in Vitamin A. Seasonal delicacy.', price: 6.00, offerPrice: 4.99, image: 'https://images.pexels.com/photos/2294477/pexels-photo-2294477.jpeg?auto=compress&cs=tinysrgb&w=400', category: catMap['Fruits'], countInStock: 35, weight: '500g' },
      { name: 'Green Grapes 500g', description: 'Seedless green grapes. Sweet, juicy, and perfect for salads.', price: 3.80, offerPrice: 3.29, image: 'https://images.pexels.com/photos/708777/pexels-photo-708777.jpeg?auto=compress&cs=tinysrgb&w=400', category: catMap['Fruits'], countInStock: 70, weight: '500g' },
      { name: 'Watermelon Whole', description: 'Large, sweet watermelon. Perfect summer refreshment.', price: 5.50, offerPrice: 4.49, image: 'https://images.pexels.com/photos/1313267/pexels-photo-1313267.jpeg?auto=compress&cs=tinysrgb&w=400', category: catMap['Fruits'], countInStock: 25, weight: '3-4 kg' },

      // ── Dairy ──
      { name: 'Full Cream Milk 1L', description: 'Farm fresh full cream milk. Pasteurized.', price: 1.80, offerPrice: 1.49, image: 'https://images.pexels.com/photos/248412/pexels-photo-248412.jpeg?auto=compress&cs=tinysrgb&w=400', category: catMap['Dairy'], countInStock: 200, weight: '1 L' },
      { name: 'Cheddar Cheese 200g', description: 'Aged cheddar cheese block. Rich, sharp flavor.', price: 4.50, offerPrice: 3.69, image: 'https://images.pexels.com/photos/8205007/pexels-photo-8205007.jpeg?auto=compress&cs=tinysrgb&w=400', category: catMap['Dairy'], countInStock: 50, weight: '200g' },
      { name: 'Fresh Paneer 250g', description: 'Soft, fresh Indian cottage cheese. Ideal for curries.', price: 3.00, offerPrice: 2.49, image: 'https://images.pexels.com/photos/9551322/pexels-photo-9551322.jpeg?auto=compress&cs=tinysrgb&w=400', category: catMap['Dairy'], countInStock: 45, weight: '250g' },
      { name: 'Greek Yogurt 400g', description: 'Thick, creamy Greek yogurt. Great with granola.', price: 3.50, offerPrice: 2.99, image: 'https://images.pexels.com/photos/414262/pexels-photo-414262.jpeg?auto=compress&cs=tinysrgb&w=400', category: catMap['Dairy'], countInStock: 60, weight: '400g' },
      { name: 'Butter 500g', description: 'Creamy salted butter. Perfect for baking and cooking.', price: 3.80, offerPrice: 3.29, image: 'https://images.pexels.com/photos/4109965/pexels-photo-4109965.jpeg?auto=compress&cs=tinysrgb&w=400', category: catMap['Dairy'], countInStock: 80, weight: '500g' },
      { name: 'Farm Eggs 12pcs', description: 'Free-range eggs, rich in protein. Perfect for breakfast.', price: 4.00, offerPrice: 3.49, image: 'https://images.pexels.com/photos/162712/egg-white-food-protein-162712.jpeg?auto=compress&cs=tinysrgb&w=400', category: catMap['Dairy'], countInStock: 100, weight: '12 pcs' },

      // ── Bakery ──
      { name: 'Whole Wheat Bread', description: 'Freshly baked whole wheat bread. High in fiber.', price: 2.50, offerPrice: 1.99, image: 'https://images.pexels.com/photos/1775043/pexels-photo-1775043.jpeg?auto=compress&cs=tinysrgb&w=400', category: catMap['Bakery'], countInStock: 40, weight: '400g' },
      { name: 'Butter Croissant 4pcs', description: 'Flaky, golden butter croissants.', price: 4.50, offerPrice: 3.79, image: 'https://images.pexels.com/photos/2135/food-france-morning-breakfast.jpg?auto=compress&cs=tinysrgb&w=400', category: catMap['Bakery'], countInStock: 30, weight: '4 pcs' },
      { name: 'Chocolate Cake', description: 'Rich, moist chocolate cake layered with fudge frosting.', price: 12.00, offerPrice: 9.99, image: 'https://images.pexels.com/photos/2144112/pexels-photo-2144112.jpeg?auto=compress&cs=tinysrgb&w=400', category: catMap['Bakery'], countInStock: 15, weight: '500g' },
      { name: 'Vanilla Muffins 6pcs', description: 'Soft vanilla muffins with sugar topping.', price: 5.00, offerPrice: 3.99, image: 'https://images.pexels.com/photos/1055272/pexels-photo-1055272.jpeg?auto=compress&cs=tinysrgb&w=400', category: catMap['Bakery'], countInStock: 25, weight: '6 pcs' },
      { name: 'Garlic Bread Loaf', description: 'Soft bread infused with garlic butter and herbs.', price: 3.50, offerPrice: 2.79, image: 'https://images.pexels.com/photos/175415/pexels-photo-175415.jpeg?auto=compress&cs=tinysrgb&w=400', category: catMap['Bakery'], countInStock: 35, weight: '300g' },

      // ── Drinks ──
      { name: 'Coca Cola 1.5L', description: 'Classic refreshing cola. Ice cold.', price: 2.00, offerPrice: 1.59, image: 'https://images.pexels.com/photos/50593/coca-cola-cold-drink-soft-drink-coke-50593.jpeg?auto=compress&cs=tinysrgb&w=400', category: catMap['Drinks'], countInStock: 200, weight: '1.5 L' },
      { name: 'Fresh Orange Juice 1L', description: '100% pure squeezed orange juice.', price: 4.50, offerPrice: 3.79, image: 'https://images.pexels.com/photos/158053/fresh-orange-juice-squeezed-refreshing-citrus-158053.jpeg?auto=compress&cs=tinysrgb&w=400', category: catMap['Drinks'], countInStock: 60, weight: '1 L' },
      { name: 'Green Tea 25 Bags', description: 'Premium green tea bags. Antioxidant-rich.', price: 3.00, offerPrice: 2.49, image: 'https://images.pexels.com/photos/1417945/pexels-photo-1417945.jpeg?auto=compress&cs=tinysrgb&w=400', category: catMap['Drinks'], countInStock: 80, weight: '25 bags' },
      { name: 'Mineral Water 6-Pack', description: 'Pure natural mineral water. Stay hydrated.', price: 3.50, offerPrice: 2.99, image: 'https://images.pexels.com/photos/932401/pexels-photo-932401.jpeg?auto=compress&cs=tinysrgb&w=400', category: catMap['Drinks'], countInStock: 150, weight: '6 x 500ml' },
      { name: 'Mango Smoothie Mix', description: 'Tropical mango smoothie mix. Just blend with milk.', price: 5.50, offerPrice: 4.49, image: 'https://images.pexels.com/photos/4055274/pexels-photo-4055274.jpeg?auto=compress&cs=tinysrgb&w=400', category: catMap['Drinks'], countInStock: 40, weight: '300g' },

      // ── Grains ──
      { name: 'Basmati Rice 5kg', description: 'Premium long-grain basmati rice. Aromatic and fluffy.', price: 8.00, offerPrice: 6.99, image: 'https://images.pexels.com/photos/4110255/pexels-photo-4110255.jpeg?auto=compress&cs=tinysrgb&w=400', category: catMap['Grains'], countInStock: 70, weight: '5 kg' },
      { name: 'Rolled Oats 1kg', description: 'Heart-healthy whole grain oats.', price: 3.50, offerPrice: 2.79, image: 'https://images.pexels.com/photos/10309990/pexels-photo-10309990.jpeg?auto=compress&cs=tinysrgb&w=400', category: catMap['Grains'], countInStock: 90, weight: '1 kg' },
      { name: 'Wheat Flour 2kg', description: 'Fine ground whole wheat flour. Perfect for baking.', price: 3.00, offerPrice: 2.49, image: 'https://images.pexels.com/photos/4110301/pexels-photo-4110301.jpeg?auto=compress&cs=tinysrgb&w=400', category: catMap['Grains'], countInStock: 100, weight: '2 kg' },
      { name: 'Quinoa 500g', description: 'Superfood grain packed with protein and fiber.', price: 5.50, offerPrice: 4.49, image: 'https://images.pexels.com/photos/5223307/pexels-photo-5223307.jpeg?auto=compress&cs=tinysrgb&w=400', category: catMap['Grains'], countInStock: 45, weight: '500g' },

      // ── Snacks ──
      { name: 'Mixed Nuts 250g', description: 'Premium mix of almonds, cashews, walnuts, and pistachios.', price: 6.00, offerPrice: 4.99, image: 'https://images.pexels.com/photos/189296/pexels-photo-189296.jpeg?auto=compress&cs=tinysrgb&w=400', category: catMap['Snacks'], countInStock: 55, weight: '250g' },
      { name: 'Dark Chocolate Bar', description: '70% cocoa dark chocolate. Rich and smooth.', price: 3.50, offerPrice: 2.79, image: 'https://images.pexels.com/photos/2088018/pexels-photo-2088018.jpeg?auto=compress&cs=tinysrgb&w=400', category: catMap['Snacks'], countInStock: 100, weight: '100g' },
      { name: 'Granola Energy Bar 6pk', description: 'Crunchy granola bars. On-the-go energy.', price: 4.50, offerPrice: 3.69, image: 'https://images.pexels.com/photos/8963509/pexels-photo-8963509.jpeg?auto=compress&cs=tinysrgb&w=400', category: catMap['Snacks'], countInStock: 70, weight: '6 bars' },
      { name: 'Salted Chips 200g', description: 'Crispy, thinly sliced potato chips with sea salt.', price: 2.50, offerPrice: 1.99, image: 'https://images.pexels.com/photos/1583852/pexels-photo-1583852.jpeg?auto=compress&cs=tinysrgb&w=400', category: catMap['Snacks'], countInStock: 120, weight: '200g' },
      { name: 'Trail Mix 300g', description: 'Healthy trail mix with nuts, seeds, and dried berries.', price: 5.00, offerPrice: 4.29, image: 'https://images.pexels.com/photos/4033324/pexels-photo-4033324.jpeg?auto=compress&cs=tinysrgb&w=400', category: catMap['Snacks'], countInStock: 50, weight: '300g' },
    ];

    // Add seller ref & inStock
    const productsWithSeller = products.map(p => ({
      ...p,
      seller: sellerUser,
      inStock: true
    }));

    await Product.insertMany(productsWithSeller);

    console.log('✅ Data Imported Successfully!');
    console.log(`   → ${createdUsers.length} Users`);
    console.log(`   → ${cats.length} Categories`);
    console.log(`   → ${productsWithSeller.length} Products`);
    process.exit();
  } catch (error) {
    console.error('❌ Error:', error.message);
    process.exit(1);
  }
};

seedData();
