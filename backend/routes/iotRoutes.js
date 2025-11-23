const express = require('express');
const router = express.Router();
const iotController = require('../controllers/iotController');

router.get('/pending', iotController.getPendingDispense);
router.post('/confirm', iotController.confirmDispense);

module.exports = router;
