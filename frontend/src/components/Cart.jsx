import React from 'react';
import { X, Plus, Minus } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const Cart = ({ isOpen, onClose, cartItems, onUpdateQuantity, onCheckout }) => {
    const total = cartItems.reduce((sum, item) => sum + (item.price * item.quantity), 0);

    return (
        <AnimatePresence>
            {isOpen && (
                <>
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 0.5 }}
                        exit={{ opacity: 0 }}
                        onClick={onClose}
                        className="fixed inset-0 bg-black z-40"
                    />
                    <motion.div
                        initial={{ x: '100%' }}
                        animate={{ x: 0 }}
                        exit={{ x: '100%' }}
                        className="fixed right-0 top-0 bottom-0 w-full max-w-md bg-gym-secondary z-50 shadow-2xl flex flex-col border-l border-gray-800"
                    >
                        <div className="p-6 border-b border-gray-800 flex items-center justify-between">
                            <h2 className="text-2xl font-bold">Your Cart</h2>
                            <button onClick={onClose} className="p-2 bg-gray-800 rounded-full">
                                <X className="w-6 h-6" />
                            </button>
                        </div>

                        <div className="flex-1 overflow-y-auto p-6 space-y-4">
                            {cartItems.length === 0 ? (
                                <div className="text-center text-gray-400 mt-10">
                                    Your cart is empty.
                                </div>
                            ) : (
                                cartItems.map(item => (
                                    <div key={item._id} className="bg-gym-dark p-4 rounded-xl flex items-center justify-between">
                                        <div className="flex items-center space-x-4">
                                            <img src={item.image} alt={item.name} className="w-16 h-16 object-contain bg-white rounded-lg p-1" />
                                            <div>
                                                <h4 className="font-bold">{item.name}</h4>
                                                <p className="text-gym-primary font-bold">₹{item.price}</p>
                                            </div>
                                        </div>
                                        <div className="flex items-center space-x-3 bg-gray-800 rounded-lg p-1">
                                            <button
                                                onClick={() => onUpdateQuantity(item._id, item.quantity - 1)}
                                                className="p-2 hover:bg-gray-700 rounded-lg"
                                            >
                                                <Minus className="w-4 h-4" />
                                            </button>
                                            <span className="font-bold w-4 text-center">{item.quantity}</span>
                                            <button
                                                onClick={() => onUpdateQuantity(item._id, item.quantity + 1)}
                                                className="p-2 hover:bg-gray-700 rounded-lg"
                                            >
                                                <Plus className="w-4 h-4" />
                                            </button>
                                        </div>
                                    </div>
                                ))
                            )}
                        </div>

                        <div className="p-6 border-t border-gray-800 bg-gym-dark">
                            <div className="flex justify-between items-center mb-6">
                                <span className="text-gray-400">Total</span>
                                <span className="text-3xl font-bold text-gym-primary">₹{total}</span>
                            </div>
                            <button
                                onClick={onCheckout}
                                disabled={cartItems.length === 0}
                                className="w-full bg-gym-primary text-white py-4 rounded-xl font-bold text-xl active:scale-95 transition-transform disabled:opacity-50 disabled:cursor-not-allowed"
                            >
                                Checkout
                            </button>
                        </div>
                    </motion.div>
                </>
            )}
        </AnimatePresence>
    );
};

export default Cart;
