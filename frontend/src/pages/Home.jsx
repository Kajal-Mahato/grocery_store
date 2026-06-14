import React, { useState, useEffect } from 'react';
import { fetchProducts } from '../api/api';
import ProductCard from '../components/ProductCard';

const Home = () => {
    const [products, setProducts] = useState([]);
    const [filteredProducts, setFilteredProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [searchQuery, setSearchQuery] = useState('');
    const [selectedCategory, setSelectedCategory] = useState('All');

    const categories = ['All', 'Fruits', 'Vegetables', 'Dairy', 'Bakery', 'Meat', 'Pantry', 'Beverages'];

    useEffect(() => {
        const loadProducts = async () => {
            try {
                const data = await fetchProducts();
                setProducts(data);
                setFilteredProducts(data);
                setLoading(false);
            } catch (err) {
                setError('Failed to fetch products');
                setLoading(false);
            }
        };

        loadProducts();
    }, []);

    useEffect(() => {
        let result = products;
        
        if (selectedCategory !== 'All') {
            result = result.filter(p => p.category === selectedCategory);
        }
        
        if (searchQuery.trim() !== '') {
            result = result.filter(p => p.name.toLowerCase().includes(searchQuery.toLowerCase()));
        }

        setFilteredProducts(result);
    }, [searchQuery, selectedCategory, products]);

    if (loading) return <div className="loading-state">Loading products...</div>;
    if (error) return <div className="error-state">{error}</div>;

    return (
        <div className="home-container">
            <header className="home-header">
                <h1>FreshGrocer</h1>
                <p>Your one-stop shop for fresh and daily essentials.</p>
                
                <div className="search-filter-container">
                    <input 
                        type="text" 
                        className="search-bar" 
                        placeholder="🔍 Search for fresh groceries..." 
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                    />
                    
                    <div className="category-pills">
                        {categories.map(cat => (
                            <button 
                                key={cat}
                                className={`pill-btn ${selectedCategory === cat ? 'active' : ''}`}
                                onClick={() => setSelectedCategory(cat)}
                            >
                                {cat}
                            </button>
                        ))}
                    </div>
                </div>
            </header>
            
            <section className="products-grid">
                {filteredProducts.length === 0 ? (
                    <div className="empty-state">
                        <p>No products found matching your search.</p>
                        <button className="pill-btn mt-4" onClick={() => {setSearchQuery(''); setSelectedCategory('All');}}>Clear Filters</button>
                    </div>
                ) : (
                    filteredProducts.map((product) => (
                        <ProductCard key={product._id} product={product} />
                    ))
                )}
            </section>
        </div>
    );
};

export default Home;
