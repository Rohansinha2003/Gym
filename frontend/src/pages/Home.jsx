import React, { useState, useEffect } from 'react';
import axios from 'axios';
import ProductCard from '../components/ProductCard';

const Home = ({ onAddToCart }) => {
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [category, setCategory] = useState('All');

    useEffect(() => {
        const fetchProducts = async () => {
            try {
                // In a real app, use environment variable for API URL
                const res = await axios.get('http://localhost:5001/api/products');
                setProducts(res.data);
            } catch (error) {
                console.error("Error fetching products:", error);
                // Mock data if backend fails/not running
                setProducts([
                    { _id: '1', name: 'Whey Protein', price: 250, category: 'Protein', description: '25g Protein per serving', image: 'https://placehold.co/200x200/png?text=Whey' },
                    { _id: '2', name: 'Protein Bar', price: 100, category: 'Snack', description: 'Chocolate Peanut Butter', image: 'https://placehold.co/200x200/png?text=Bar' },
                    { _id: '3', name: 'Creatine Monohydrate', price: 150, category: 'Creatine', description: '5g Pure Creatine', image: 'https://placehold.co/200x200/png?text=Creatine' },
                    { _id: '4', name: 'Pre-Workout Shot', price: 80, category: 'Pre-Workout', description: 'High Caffeine', image: 'https://placehold.co/200x200/png?text=Pre' },
                ]);
            } finally {
                setLoading(false);
            }
        };

        fetchProducts();
    }, []);

    const categories = ['All', 'Protein', 'Snack', 'Creatine', 'Pre-Workout', 'Drink'];

    const filteredProducts = category === 'All'
        ? products
        : products.filter(p => p.category === category);

    return (
        <div className="space-y-8 pb-20">
            {/* Category Filter */}
            <div className="flex space-x-4 overflow-x-auto pb-4 no-scrollbar">
                {categories.map(cat => (
                    <button
                        key={cat}
                        onClick={() => setCategory(cat)}
                        className={`px-6 py-3 rounded-full font-bold whitespace-nowrap transition-colors ${category === cat
                            ? 'bg-gym-primary text-white'
                            : 'bg-gym-secondary text-gray-400 hover:bg-gray-800'
                            }`}
                    >
                        {cat}
                    </button>
                ))}
            </div>

            {/* Product Grid */}
            {loading ? (
                <div className="text-center text-xl mt-20">Loading products...</div>
            ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                    {filteredProducts.map(product => (
                        <ProductCard
                            key={product._id}
                            product={product}
                            onAdd={onAddToCart}
                        />
                    ))}
                </div>
            )}
        </div>
    );
};

export default Home;
