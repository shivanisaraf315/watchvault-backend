'use strict';

const express = require('express');
const {
  createOrder,
  getCustomerOrders,
  getVendorOrders,
  updateOrderStatus,
} = require('./order.controller');   // ✅ IMPORTANT: ./ not ../

const router = express.Router();

router.post('/create', createOrder);
router.get('/customer/:id', getCustomerOrders);
router.get('/vendor/:id', getVendorOrders);
router.put('/update/:id', updateOrderStatus);

module.exports = router;