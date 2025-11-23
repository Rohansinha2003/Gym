import React from 'react';
import { motion } from 'framer-motion';

const ProductCard = ({ product, onAdd }) => {
    return (
        <motion.div
            whileTap={{ scale: 0.95 }}
            className="bg-gym-secondary rounded-2xl overflow-hidden shadow-xl flex flex-col h-full border border-gray-800"
        >
            <div className="h-48 bg-white p-4 flex items-center justify-center relative">
                <img
                    src={product.image || 'https://via.placeholder.com/150'}
                    alt={product.name}
                    className="max-h-full object-contain"
                />
                <div className="absolute top-2 right-2 bg-gym-accent text-black text-xs font-bold px-2 py-1 rounded">
                    {product.category}
                </div>
            </div>
            <div className="p-6 flex-1 flex flex-col justify-between">
                <div>
                    <h3 className="text-2xl font-bold mb-2">{product.name}</h3>
                    <p className="text-gray-400 text-sm mb-4 line-clamp-2">{product.description}</p>
                </div>
                <div className="flex items-center justify-between mt-4">
                    <span className="text-3xl font-bold text-gym-primary">₹{product.price}</span>
                    <button
                        onClick={() => onAdd(product)}
                        className="bg-white text-black px-6 py-3 rounded-xl font-bold text-lg active:bg-gray-200 transition-colors"
                    >
                        ADD
                    </button>
                </div>
            </div>
        </motion.div>
    );
};

export default ProductCard;
