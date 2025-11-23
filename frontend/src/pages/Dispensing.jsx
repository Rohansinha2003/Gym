import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { CheckCircle, Package } from 'lucide-react';

const Dispensing = ({ onReset }) => {
    const navigate = useNavigate();

    useEffect(() => {
        const timer = setTimeout(() => {
            onReset();
            navigate('/');
        }, 5000); // Reset after 5 seconds

        return () => clearTimeout(timer);
    }, [navigate, onReset]);

    return (
        <div className="min-h-screen bg-gym-dark flex flex-col items-center justify-center text-white p-8 text-center">
            <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ type: "spring", stiffness: 260, damping: 20 }}
                className="mb-8"
            >
                <CheckCircle className="w-32 h-32 text-gym-accent" />
            </motion.div>

            <h1 className="text-4xl font-bold mb-4">Payment Successful!</h1>
            <p className="text-xl text-gray-400 mb-12">Your order is being dispensed.</p>

            <div className="relative w-64 h-64 flex items-center justify-center">
                <motion.div
                    animate={{ rotate: 360 }}
                    transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                    className="absolute inset-0 border-4 border-gym-primary border-t-transparent rounded-full"
                />
                <Package className="w-24 h-24 text-white" />
            </div>

            <p className="mt-8 text-lg animate-pulse">Please collect your items below.</p>
        </div>
    );
};

export default Dispensing;
