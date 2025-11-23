const Razorpay = require('razorpay');
const crypto = require('crypto');
const Order = require('../models/Order');
const Product = require('../models/Product');
const iotController = require('./iotController');

const razorpay = new Razorpay({
    key_id: process.env.RAZORPAY_KEY_ID,
    key_secret: process.env.RAZORPAY_KEY_SECRET
});

// Create Order
exports.createOrder = async (req, res) => {
    const { products } = req.body; // Array of { productId, quantity }

    try {
        let totalAmount = 0;
        const productDetails = [];

        for (const item of products) {
            const product = await Product.findById(item.product);
            if (!product) return res.status(404).json({ message: `Product ${item.product} not found` });
            if (product.stock < item.quantity) return res.status(400).json({ message: `Insufficient stock for ${product.name}` });

            totalAmount += product.price * item.quantity;
            productDetails.push({ product: product._id, quantity: item.quantity });
        }

        const options = {
            amount: totalAmount * 100, // Amount in paise
            currency: 'INR',
            receipt: `receipt_${Date.now()}`
        };

        const order = await razorpay.orders.create(options);

        const newOrder = new Order({
            transactionId: order.id,
            products: productDetails,
            totalAmount: totalAmount,
            razorpayOrderId: order.id,
            status: 'Pending'
        });

        await newOrder.save();

        res.json(order);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// Verify Payment
exports.verifyPayment = async (req, res) => {
    const { razorpay_order_id, razorpay_payment_id, razorpay_signature } = req.body;

    const body = razorpay_order_id + "|" + razorpay_payment_id;

    const expectedSignature = crypto
        .createHmac('sha256', process.env.RAZORPAY_KEY_SECRET)
        .update(body.toString())
        .digest('hex');

    const isAuthentic = expectedSignature === razorpay_signature;

    if (isAuthentic) {
        try {
            const order = await Order.findOne({ razorpayOrderId: razorpay_order_id });
            if (!order) return res.status(404).json({ message: 'Order not found' });

            order.status = 'Paid';
            order.razorpayPaymentId = razorpay_payment_id;
            await order.save();

            // Trigger IoT Dispense
            await iotController.dispenseProduct(order);

            res.json({ message: 'Payment success', orderId: razorpay_order_id });
        } catch (error) {
            res.status(500).json({ message: error.message });
        }
    } else {
        res.status(400).json({ message: 'Invalid signature' });
    }
};
