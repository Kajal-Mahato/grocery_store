const mongoose = require('mongoose');
const dotenv = require('dotenv');
const Product = require('./models/Product');
const Category = require('./models/Category');
const User = require('./models/User');
const connectDB = require('./config/db');

dotenv.config();

const run = async () => {
  await connectDB();

  const count = await Product.countDocuments();
  console.log('Current products:', count);

  const cats = await Category.find();
  const catMap = {};
  cats.forEach(c => { catMap[c.name] = c._id; });
  const seller = await User.findOne({ role: 'seller' });

  const newProducts = [
    // ── More Vegetables ──
    { name: 'Baby Spinach 200g', description: 'Tender baby spinach leaves. Perfect for salads and smoothies.', price: 2.80, offerPrice: 2.29, image: 'https://images.pexels.com/photos/2325843/pexels-photo-2325843.jpeg?auto=compress&cs=tinysrgb&w=400', category: catMap['Vegetables'], countInStock: 55, weight: '200g' },
    { name: 'Sweet Potato 1kg', description: 'Orange-fleshed sweet potatoes. Great baked, mashed or in fries.', price: 3.00, offerPrice: 2.49, image: 'https://images.pexels.com/photos/2284166/pexels-photo-2284166.jpeg?auto=compress&cs=tinysrgb&w=400', category: catMap['Vegetables'], countInStock: 70, weight: '1 kg' },
    { name: 'Spring Onion Bunch', description: 'Fresh green spring onions. Adds flavor to any dish.', price: 0.80, offerPrice: 0.59, image: 'https://images.pexels.com/photos/3338681/pexels-photo-3338681.jpeg?auto=compress&cs=tinysrgb&w=400', category: catMap['Vegetables'], countInStock: 90, weight: '100g' },
    { name: 'Green Chili 100g', description: 'Spicy green chilies. Essential for hot sauces and curries.', price: 0.60, offerPrice: 0.49, image: 'https://images.pexels.com/photos/3296398/pexels-photo-3296398.jpeg?auto=compress&cs=tinysrgb&w=400', category: catMap['Vegetables'], countInStock: 120, weight: '100g' },
    { name: 'Celery Sticks 300g', description: 'Crunchy celery stalks. Great for dipping and salads.', price: 1.80, offerPrice: 1.39, image: 'https://images.pexels.com/photos/8446647/pexels-photo-8446647.jpeg?auto=compress&cs=tinysrgb&w=400', category: catMap['Vegetables'], countInStock: 40, weight: '300g' },
    { name: 'Radish Red 500g', description: 'Peppery red radishes. Crisp and refreshing in salads.', price: 1.20, offerPrice: 0.89, image: 'https://images.pexels.com/photos/244393/pexels-photo-244393.jpeg?auto=compress&cs=tinysrgb&w=400', category: catMap['Vegetables'], countInStock: 65, weight: '500g' },
    { name: 'Eggplant 500g', description: 'Purple eggplant. Versatile for grilling, baking and curries.', price: 1.50, offerPrice: 1.19, image: 'https://images.pexels.com/photos/5529580/pexels-photo-5529580.jpeg?auto=compress&cs=tinysrgb&w=400', category: catMap['Vegetables'], countInStock: 50, weight: '500g' },
    { name: 'Cabbage Green 1kg', description: 'Fresh green cabbage. Perfect for coleslaw and stir-fries.', price: 1.00, offerPrice: 0.79, image: 'https://images.pexels.com/photos/2518893/pexels-photo-2518893.jpeg?auto=compress&cs=tinysrgb&w=400', category: catMap['Vegetables'], countInStock: 60, weight: '1 kg' },

    // ── More Fruits ──
    { name: 'Passion Fruit 4pcs', description: 'Aromatic passion fruit with tangy pulp. Tropical delight.', price: 4.50, offerPrice: 3.79, image: 'https://images.pexels.com/photos/2907428/pexels-photo-2907428.jpeg?auto=compress&cs=tinysrgb&w=400', category: catMap['Fruits'], countInStock: 25, weight: '4 pcs' },
    { name: 'Guava 500g', description: 'Sweet pink guava. Rich in Vitamin C and fiber.', price: 2.50, offerPrice: 1.99, image: 'https://images.pexels.com/photos/5946081/pexels-photo-5946081.jpeg?auto=compress&cs=tinysrgb&w=400', category: catMap['Fruits'], countInStock: 40, weight: '500g' },
    { name: 'Plum Red 500g', description: 'Sweet juicy red plums. Great for snacking and jams.', price: 3.80, offerPrice: 3.19, image: 'https://images.pexels.com/photos/4022091/pexels-photo-4022091.jpeg?auto=compress&cs=tinysrgb&w=400', category: catMap['Fruits'], countInStock: 30, weight: '500g' },
    { name: 'Raspberry 150g', description: 'Delicate fresh raspberries. Perfect for desserts and baking.', price: 5.50, offerPrice: 4.49, image: 'https://images.pexels.com/photos/1028714/pexels-photo-1028714.jpeg?auto=compress&cs=tinysrgb&w=400', category: catMap['Fruits'], countInStock: 20, weight: '150g' },
    { name: 'Cherry Red 250g', description: 'Sweet dark cherries. Packed with antioxidants.', price: 6.00, offerPrice: 4.99, image: 'https://images.pexels.com/photos/175727/pexels-photo-175727.jpeg?auto=compress&cs=tinysrgb&w=400', category: catMap['Fruits'], countInStock: 22, weight: '250g' },
    { name: 'Fig Fresh 4pcs', description: 'Soft sweet figs. Delicious with cheese and honey.', price: 5.00, offerPrice: 4.29, image: 'https://images.pexels.com/photos/1759389/pexels-photo-1759389.jpeg?auto=compress&cs=tinysrgb&w=400', category: catMap['Fruits'], countInStock: 18, weight: '4 pcs' },
    { name: 'Grapefruit 2pcs', description: 'Tangy pink grapefruit. Refreshing citrus for breakfast.', price: 2.80, offerPrice: 2.29, image: 'https://images.pexels.com/photos/1120981/pexels-photo-1120981.jpeg?auto=compress&cs=tinysrgb&w=400', category: catMap['Fruits'], countInStock: 35, weight: '2 pcs' },

    // ── More Dairy ──
    { name: 'Almond Milk 1L', description: 'Plant-based almond milk. Creamy dairy-free alternative.', price: 3.50, offerPrice: 2.89, image: 'https://images.pexels.com/photos/3735174/pexels-photo-3735174.jpeg?auto=compress&cs=tinysrgb&w=400', category: catMap['Dairy'], countInStock: 45, weight: '1 L' },
    { name: 'Sour Cream 200g', description: 'Tangy sour cream. Perfect for tacos and baked potatoes.', price: 2.00, offerPrice: 1.59, image: 'https://images.pexels.com/photos/4109902/pexels-photo-4109902.jpeg?auto=compress&cs=tinysrgb&w=400', category: catMap['Dairy'], countInStock: 55, weight: '200g' },
    { name: 'Parmesan Cheese 150g', description: 'Aged Italian Parmesan. Rich umami flavor for pasta.', price: 5.50, offerPrice: 4.49, image: 'https://images.pexels.com/photos/4109943/pexels-photo-4109943.jpeg?auto=compress&cs=tinysrgb&w=400', category: catMap['Dairy'], countInStock: 30, weight: '150g' },
    { name: 'Oat Milk 1L', description: 'Creamy oat milk. Perfect in coffee and smoothies.', price: 3.00, offerPrice: 2.49, image: 'https://images.pexels.com/photos/3735174/pexels-photo-3735174.jpeg?auto=compress&cs=tinysrgb&w=400', category: catMap['Dairy'], countInStock: 50, weight: '1 L' },

    // ── More Bakery ──
    { name: 'Rye Bread Loaf', description: 'Dense earthy rye bread. Rich in fiber and flavor.', price: 3.00, offerPrice: 2.49, image: 'https://images.pexels.com/photos/1775043/pexels-photo-1775043.jpeg?auto=compress&cs=tinysrgb&w=400', category: catMap['Bakery'], countInStock: 25, weight: '400g' },
    { name: 'Apple Pie Slice', description: 'Classic apple pie with cinnamon. Warm and comforting.', price: 3.50, offerPrice: 2.79, image: 'https://images.pexels.com/photos/1291712/pexels-photo-1291712.jpeg?auto=compress&cs=tinysrgb&w=400', category: catMap['Bakery'], countInStock: 20, weight: '150g' },
    { name: 'Bagel Plain 4pcs', description: 'Chewy plain bagels. Toast with cream cheese.', price: 3.00, offerPrice: 2.39, image: 'https://images.pexels.com/photos/2067396/pexels-photo-2067396.jpeg?auto=compress&cs=tinysrgb&w=400', category: catMap['Bakery'], countInStock: 30, weight: '4 pcs' },
    { name: 'Brownie Fudge 4pcs', description: 'Rich fudgy chocolate brownies. Decadent treat.', price: 4.50, offerPrice: 3.69, image: 'https://images.pexels.com/photos/2067436/pexels-photo-2067436.jpeg?auto=compress&cs=tinysrgb&w=400', category: catMap['Bakery'], countInStock: 22, weight: '4 pcs' },

    // ── More Drinks ──
    { name: 'Ginger Ale 500ml', description: 'Refreshing ginger ale soda. Spicy and bubbly.', price: 1.50, offerPrice: 1.19, image: 'https://images.pexels.com/photos/1000084/pexels-photo-1000084.jpeg?auto=compress&cs=tinysrgb&w=400', category: catMap['Drinks'], countInStock: 80, weight: '500ml' },
    { name: 'Herbal Tea Chamomile', description: 'Calming chamomile tea bags. Helps with sleep.', price: 3.00, offerPrice: 2.49, image: 'https://images.pexels.com/photos/1417945/pexels-photo-1417945.jpeg?auto=compress&cs=tinysrgb&w=400', category: catMap['Drinks'], countInStock: 60, weight: '20 bags' },
    { name: 'Cranberry Juice 1L', description: 'Pure cranberry juice. Tart and healthy.', price: 4.00, offerPrice: 3.29, image: 'https://images.pexels.com/photos/1493080/pexels-photo-1493080.jpeg?auto=compress&cs=tinysrgb&w=400', category: catMap['Drinks'], countInStock: 40, weight: '1 L' },
    { name: 'Energy Drink 250ml', description: 'Caffeine energy boost. Stay sharp and focused.', price: 2.50, offerPrice: 1.99, image: 'https://images.pexels.com/photos/3679977/pexels-photo-3679977.jpeg?auto=compress&cs=tinysrgb&w=400', category: catMap['Drinks'], countInStock: 100, weight: '250ml' },

    // ── More Grains ──
    { name: 'Chickpeas Dried 500g', description: 'Dried chickpeas. Soak and cook for hummus and curries.', price: 2.00, offerPrice: 1.59, image: 'https://images.pexels.com/photos/4110255/pexels-photo-4110255.jpeg?auto=compress&cs=tinysrgb&w=400', category: catMap['Grains'], countInStock: 70, weight: '500g' },
    { name: 'Lentils Red 500g', description: 'Quick-cooking red lentils. High protein for dals and soups.', price: 2.50, offerPrice: 1.99, image: 'https://images.pexels.com/photos/4110255/pexels-photo-4110255.jpeg?auto=compress&cs=tinysrgb&w=400', category: catMap['Grains'], countInStock: 65, weight: '500g' },
    { name: 'Muesli Mix 500g', description: 'Crunchy muesli with dried fruits and nuts. Healthy breakfast.', price: 4.50, offerPrice: 3.69, image: 'https://images.pexels.com/photos/135525/pexels-photo-135525.jpeg?auto=compress&cs=tinysrgb&w=400', category: catMap['Grains'], countInStock: 50, weight: '500g' },
    { name: 'Couscous 500g', description: 'Quick-cooking couscous grains. Light side dish alternative.', price: 2.80, offerPrice: 2.29, image: 'https://images.pexels.com/photos/1279330/pexels-photo-1279330.jpeg?auto=compress&cs=tinysrgb&w=400', category: catMap['Grains'], countInStock: 45, weight: '500g' },
    { name: 'Barley Pearl 500g', description: 'Nutritious pearl barley. Great in soups and stews.', price: 2.20, offerPrice: 1.79, image: 'https://images.pexels.com/photos/4110255/pexels-photo-4110255.jpeg?auto=compress&cs=tinysrgb&w=400', category: catMap['Grains'], countInStock: 40, weight: '500g' },

    // ── More Snacks ──
    { name: 'Pistachios Salted 200g', description: 'Roasted salted pistachios. Addictive green gems.', price: 6.50, offerPrice: 5.29, image: 'https://images.pexels.com/photos/1013420/pexels-photo-1013420.jpeg?auto=compress&cs=tinysrgb&w=400', category: catMap['Snacks'], countInStock: 35, weight: '200g' },
    { name: 'Walnuts Raw 200g', description: 'Brain-shaped walnuts. Rich in Omega-3 fatty acids.', price: 5.00, offerPrice: 4.19, image: 'https://images.pexels.com/photos/1295572/pexels-photo-1295572.jpeg?auto=compress&cs=tinysrgb&w=400', category: catMap['Snacks'], countInStock: 30, weight: '200g' },
    { name: 'Fruit Roll-Ups 8pk', description: 'Fruity chewy roll-ups. Fun snack for kids.', price: 3.50, offerPrice: 2.79, image: 'https://images.pexels.com/photos/2291528/pexels-photo-2291528.jpeg?auto=compress&cs=tinysrgb&w=400', category: catMap['Snacks'], countInStock: 55, weight: '8 pcs' },
    { name: 'Nachos Cheese 200g', description: 'Crispy cheese nachos. Ultimate party snack.', price: 3.00, offerPrice: 2.39, image: 'https://images.pexels.com/photos/1893556/pexels-photo-1893556.jpeg?auto=compress&cs=tinysrgb&w=400', category: catMap['Snacks'], countInStock: 65, weight: '200g' },
    { name: 'White Chocolate Bar', description: 'Creamy white chocolate. Smooth and sweet indulgence.', price: 3.00, offerPrice: 2.49, image: 'https://images.pexels.com/photos/230325/pexels-photo-230325.jpeg?auto=compress&cs=tinysrgb&w=400', category: catMap['Snacks'], countInStock: 70, weight: '100g' },
  ];

  const withSeller = newProducts.map(p => ({ ...p, seller: seller._id, inStock: true }));
  const result = await Product.insertMany(withSeller);
  const total = await Product.countDocuments();
  
  // Count by category
  const catCounts = await Product.aggregate([
    { $lookup: { from: 'categories', localField: 'category', foreignField: '_id', as: 'cat' } },
    { $unwind: '$cat' },
    { $group: { _id: '$cat.name', count: { $sum: 1 } } },
    { $sort: { count: -1 } }
  ]);

  console.log('\n✅ Added ' + result.length + ' new products!');
  console.log('📦 Total products: ' + total);
  console.log('\nBy category:');
  catCounts.forEach(c => console.log('  ' + c._id + ': ' + c.count));
  process.exit();
};

run();
