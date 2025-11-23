import React from 'react';
import { ShoppingCart, Dumbbell } from 'lucide-react';
import { Link } from 'react-router-dom';

const Layout = ({ children, cartCount, onCartClick }) => {
    return (
        <div className="min-h-screen bg-gym-dark text-white flex flex-col">
            <header className="h-20 bg-gym-secondary flex items-center justify-between px-8 shadow-lg z-10">
                <Link to="/" className="flex items-center space-x-3">
                    <Dumbbell className="w-10 h-10 text-gym-primary" />
                    <h1 className="text-3xl font-bold tracking-wider">GYM<span className="text-gym-primary">VEND</span></h1>
                </Link>
                <button
                    onClick={onCartClick}
                    className="relative p-4 bg-gym-primary rounded-full active:scale-95 transition-transform"
                >
                    <ShoppingCart className="w-8 h-8 text-white" />
                    {cartCount > 0 && (
                        <span className="absolute -top-2 -right-2 bg-gym-accent text-black font-bold w-8 h-8 rounded-full flex items-center justify-center text-lg border-2 border-gym-secondary">
                            {cartCount}
                        </span>
                    )}
                </button>
            </header>
            <main className="flex-1 overflow-y-auto p-8">
                {children}
            </main>
        </div>
    );
};

export default Layout;
