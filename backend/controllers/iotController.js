const Order = require('../models/Order');

// Trigger Dispense (Internal or Manual)
exports.dispenseProduct = async (order) => {
    console.log(`Dispensing products for Order: ${order.transactionId}`);

    // Simulate hardware communication
    // In a real scenario, this might send a signal to an MQTT topic or HTTP endpoint on the machine

    try {
        order.status = 'Dispensed';
        await order.save();
        console.log(`Order ${order.transactionId} status updated to Dispensed`);
        return true;
    } catch (error) {
        console.error(`Failed to update order status: ${error.message}`);
        return false;
    }
};

// Endpoint for Hardware to poll for pending dispenses (Optional)
exports.getPendingDispense = async (req, res) => {
    try {
        const pendingOrders = await Order.find({ status: 'Paid' });
        res.json(pendingOrders);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// Endpoint to mark as dispensed (called by hardware)
exports.confirmDispense = async (req, res) => {
    const { transactionId } = req.body;
    try {
        const order = await Order.findOne({ transactionId });
        if (!order) return res.status(404).json({ message: 'Order not found' });

        order.status = 'Dispensed';
        await order.save();
        res.json({ message: 'Dispense confirmed' });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};
