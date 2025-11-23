import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, useNavigate } from 'react-router-dom';
import axios from 'axios';
import Layout from './components/Layout';
import Cart from './components/Cart';
import Home from './pages/Home';
import Dispensing from './pages/Dispensing';

// Razorpay Script Loader
const loadRazorpay = () => {
  return new Promise((resolve) => {
    const script = document.createElement('script');
    script.src = 'https://checkout.razorpay.com/v1/checkout.js';
    script.onload = () => resolve(true);
    script.onerror = () => resolve(false);
    document.body.appendChild(script);
  });
};

const AppContent = () => {
  const [cartItems, setCartItems] = useState([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const navigate = useNavigate();

  const addToCart = (product) => {
    setCartItems(prev => {
      const existing = prev.find(item => item._id === product._id);
      if (existing) {
        return prev.map(item =>
          item._id === product._id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [...prev, { ...product, quantity: 1 }];
    });
    setIsCartOpen(true);
  };

  const updateQuantity = (id, newQty) => {
    if (newQty < 1) {
      setCartItems(prev => prev.filter(item => item._id !== id));
    } else {
      setCartItems(prev => prev.map(item =>
        item._id === id ? { ...item, quantity: newQty } : item
      ));
    }
  };

  const handleCheckout = async () => {
    const res = await loadRazorpay();
    if (!res) {
      alert('Razorpay SDK failed to load. Are you online?');
      return;
    }

    try {
      // 1. Create Order
      const orderData = {
        products: cartItems.map(item => ({ product: item._id, quantity: item.quantity }))
      };
      const { data: order } = await axios.post('http://localhost:5001/api/payment/create-order', orderData);

      // 2. Open Razorpay
      const options = {
        key: "placeholder_key_id", // Replace with env var in real app
        amount: order.amount,
        currency: order.currency,
        name: "Gym Vending",
        description: "Vending Machine Transaction",
        order_id: order.id,
        handler: async function (response) {
          // 3. Verify Payment
          try {
            await axios.post('http://localhost:5001/api/payment/verify-payment', {
              razorpay_order_id: response.razorpay_order_id,
              razorpay_payment_id: response.razorpay_payment_id,
              razorpay_signature: response.razorpay_signature
            });
            setCartItems([]);
            setIsCartOpen(false);
            navigate('/dispensing');
          } catch (error) {
            alert('Payment verification failed');
          }
        },
        prefill: {
          name: "Gym User",
          email: "user@gym.com",
          contact: "9999999999"
        },
        theme: {
          color: "#FF4500"
        }
      };
      const paymentObject = new window.Razorpay(options);
      paymentObject.open();

    } catch (error) {
      console.error(error);
      alert('Error creating order. Check console.');
    }
  };

  return (
    <>
      <Routes>
        <Route path="/" element={
          <Layout cartCount={cartItems.reduce((a, c) => a + c.quantity, 0)} onCartClick={() => setIsCartOpen(true)}>
            <Home onAddToCart={addToCart} />
          </Layout>
        } />
        <Route path="/dispensing" element={<Dispensing onReset={() => setCartItems([])} />} />
      </Routes>

      <Cart
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        cartItems={cartItems}
        onUpdateQuantity={updateQuantity}
        onCheckout={handleCheckout}
      />
    </>
  );
};

const App = () => {
  return (
    <Router>
      <AppContent />
    </Router>
  );
};

export default App;
