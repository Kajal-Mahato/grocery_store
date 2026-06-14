const mongoose = require('mongoose');
require('dotenv').config();
const Product = require('./models/Product');

const seedProducts = [
    {
        name: "Fresh Organic Bananas",
        category: "Fruits",
        price: 2.99,
        stockQuantity: 150,
        imageUrl: "https://images.unsplash.com/photo-1603833665858-e61d17a86224?w=500&auto=format&fit=crop&q=60",
        description: "A bunch of 5-6 fresh, naturally sweet organic bananas. Perfect for quick snacks or smoothies."
    },
    {
        name: "Red Apples (1 lb)",
        category: "Fruits",
        price: 3.49,
        stockQuantity: 100,
        imageUrl: "https://images.unsplash.com/photo-1560806887-1e4cd0b6bcc6?w=500&auto=format&fit=crop&q=60",
        description: "Crisp and juicy sweet red apples. Great for baking or eating fresh."
    },
    {
        name: "Fresh Spinach (8 oz)",
        category: "Vegetables",
        price: 2.49,
        stockQuantity: 50,
        imageUrl: "https://images.unsplash.com/photo-1576045057995-568f588f82fb?w=500&auto=format&fit=crop&q=60",
        description: "Pre-washed fresh baby spinach leaves. Rich in iron and perfect for salads."
    },
    {
        name: "Broccoli Crowns",
        category: "Vegetables",
        price: 1.99,
        stockQuantity: 60,
        imageUrl: "https://images.unsplash.com/photo-1459411621453-7b03977f4bfc?w=500&auto=format&fit=crop&q=60",
        description: "Fresh green broccoli crowns. Harvested at the peak of freshness."
    },
    {
        name: "Whole Milk (1 Gallon)",
        category: "Dairy",
        price: 3.89,
        stockQuantity: 80,
        imageUrl: "https://images.unsplash.com/photo-1563636619-e9143da7973b?w=500&auto=format&fit=crop&q=60",
        description: "Farm fresh whole milk, pasteurized for safety and enriched with Vitamin D."
    },
    {
        name: "Large Free-Range Eggs (1 Dozen)",
        category: "Dairy",
        price: 4.99,
        stockQuantity: 40,
        imageUrl: "https://images.unsplash.com/photo-1506976785307-8732eca01d51?w=500&auto=format&fit=crop&q=60",
        description: "Grade A large brown eggs from free-ranging hens."
    },
    {
        name: "Cheddar Cheese Block (8 oz)",
        category: "Dairy",
        price: 4.49,
        stockQuantity: 30,
        imageUrl: "https://plus.unsplash.com/premium_photo-1675237625695-1f6cc9bc087f?w=500&auto=format&fit=crop&q=60",
        description: "Sharp, aged cheddar cheese. Excellent for snacking or cooking."
    },
    {
        name: "Artisan Sourdough Bread",
        category: "Bakery",
        price: 5.99,
        stockQuantity: 25,
        imageUrl: "https://images.unsplash.com/photo-1585478259715-876acc5be8eb?w=500&auto=format&fit=crop&q=60",
        description: "Freshly baked artisan sourdough loaf with a crispy crust and chewy center."
    },
    {
        name: "Butter Croissants (4 pack)",
        category: "Bakery",
        price: 6.49,
        stockQuantity: 30,
        imageUrl: "https://images.unsplash.com/photo-1549931319-a545dcf3bc73?w=500&auto=format&fit=crop&q=60",
        description: "Flaky, buttery, authentic French-style croissants."
    },
    {
        name: "Boneless Skinless Chicken Breasts (1 lb)",
        category: "Meat",
        price: 7.99,
        stockQuantity: 45,
        imageUrl: "https://images.unsplash.com/photo-1604503468506-a8da13d82791?w=500&auto=format&fit=crop&q=60",
        description: "Premium quality, hormone-free chicken breasts ready for cooking."
    },
    {
        name: "Extra Virgin Olive Oil (500ml)",
        category: "Pantry",
        price: 8.99,
        stockQuantity: 60,
        imageUrl: "https://images.unsplash.com/photo-1474979266404-7eaacbcd87c5?w=500&auto=format&fit=crop&q=60",
        description: "Cold-pressed extra virgin olive oil from Italy."
    },
    {
        name: "Spaghetti Pasta (16 oz)",
        category: "Pantry",
        price: 1.79,
        stockQuantity: 120,
        imageUrl: "https://images.unsplash.com/photo-1551462147-ff29053bfc14?w=500&auto=format&fit=crop&q=60",
        description: "Classic Italian-style dry spaghetti pasta made from durum wheat."
    },
    {
        name: "Organic Tomato Sauce (24 oz)",
        category: "Pantry",
        price: 3.29,
        stockQuantity: 90,
        imageUrl: "https://images.unsplash.com/photo-1528654366650-8484dd52d197?w=500&auto=format&fit=crop&q=60",
        description: "Rich, slow-simmered tomato marinara sauce made from sweet organic tomatoes."
    },
    {
        name: "Ground Beef 80/20 (1 lb)",
        category: "Meat",
        price: 6.99,
        stockQuantity: 35,
        imageUrl: "https://images.unsplash.com/photo-1588168333986-5078d3ae3976?w=500&auto=format&fit=crop&q=60",
        description: "Freshly ground 80% lean beef, ideal for burgers or meatballs."
    },
    {
        name: "Sparkling Mineral Water (6 pack)",
        category: "Beverages",
        price: 4.99,
        stockQuantity: 80,
        imageUrl: "https://images.unsplash.com/photo-1497534446932-c925b458314e?w=500&auto=format&fit=crop&q=60",
        description: "Naturally carbonated mineral water sourced from pristine natural springs."
    }
];

const seedDB = async () => {
    try {
        await mongoose.connect(process.env.MONGODB_URI);
        console.log('MongoDB connected successfully!');

        await Product.deleteMany({});
        console.log('Existing products cleared');

        await Product.insertMany(seedProducts);
        console.log('New grocery products inserted successfully!');

        process.exit(0);
    } catch (error) {
        console.error('Error seeding data:', error);
        process.exit(1);
    }
};

seedDB();
