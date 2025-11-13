const express = require('express');
const router = express.Router();
const { body, validationResult } = require('express-validator');
const Order = require('../models/Order');
const Product = require('../models/Product');

// @route   GET /api/orders
// @desc    Get all orders
// @access  Public (should be protected in production)
router.get('/', async (req, res) => {
  try {
    const orders = await Order.find()
      .populate('orderItems.product')
      .sort({ createdAt: -1 });
    res.json(orders);
  } catch (error) {
    console.error('Error fetching orders:', error);
    res.status(500).json({ message: 'Server error while fetching orders' });
  }
});

// @route   GET /api/orders/:id
// @desc    Get single order
// @access  Public (should be protected in production)
router.get('/:id', async (req, res) => {
  try {
    const order = await Order.findById(req.params.id).populate('orderItems.product');
    
    if (!order) {
      return res.status(404).json({ message: 'Order not found' });
    }
    
    res.json(order);
  } catch (error) {
    console.error('Error fetching order:', error);
    res.status(500).json({ message: 'Server error while fetching order' });
  }
});

// @route   POST /api/orders
// @desc    Create a new order
// @access  Public
router.post(
  '/',
  [
    body('customerName').trim().notEmpty().withMessage('Customer name is required'),
    body('customerPhone').trim().notEmpty().withMessage('Phone number is required'),
    body('customerAddress').trim().notEmpty().withMessage('Address is required'),
    body('orderItems').isArray({ min: 1 }).withMessage('Order must have at least one item'),
  ],
  async (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    try {
      const { customerName, customerPhone, customerAddress, orderItems, totalAmount } = req.body;

      // Validate that all products exist
      for (let item of orderItems) {
        const product = await Product.findById(item.product);
        if (!product) {
          return res.status(404).json({ message: `Product ${item.product} not found` });
        }
      }

      const order = new Order({
        customerName,
        customerPhone,
        customerAddress,
        orderItems,
        totalAmount,
      });

      const savedOrder = await order.save();
      const populatedOrder = await Order.findById(savedOrder._id).populate('orderItems.product');
      
      res.status(201).json(populatedOrder);
    } catch (error) {
      console.error('Error creating order:', error);
      res.status(500).json({ message: 'Server error while creating order' });
    }
  }
);

// @route   PUT /api/orders/:id
// @desc    Update order status
// @access  Public (should be protected in production)
router.put('/:id', async (req, res) => {
  try {
    const { status } = req.body;
    
    const order = await Order.findById(req.params.id);
    
    if (!order) {
      return res.status(404).json({ message: 'Order not found' });
    }

    if (status) {
      order.status = status;
    }

    const updatedOrder = await order.save();
    res.json(updatedOrder);
  } catch (error) {
    console.error('Error updating order:', error);
    res.status(500).json({ message: 'Server error while updating order' });
  }
});

module.exports = router;
