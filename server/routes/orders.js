import express from 'express';
import Order from '../models/Order.js';
import Book from '../models/Book.js';
import { protect } from '../middleware/auth.js';
import { sendOrderEmail } from '../config/db.js';

const router = express.Router();

router.post('/', protect, async (req, res) => {
  try {
    const { bookId, deliveryAddress } = req.body;

    const book = await Book.findById(bookId).populate('sellerId', 'name email');
    if (!book) {
      return res.status(404).json({ message: 'Book not found' });
    }

    if (book.sellerId._id.toString() === req.user._id.toString()) {
      return res.status(400).json({ message: 'Cannot order your own book' });
    }

    const order = await Order.create({
      buyerId: req.user._id,
      buyerName: req.user.name,
      buyerEmail: req.user.email,
      bookId: book._id,
      sellerId: book.sellerId._id,
      sellerName: book.sellerId.name,
      sellerEmail: book.sellerId.email,
      bookTitle: book.title,
      bookAuthor: book.author,
      price: book.price,
      deliveryAddress,
    });

    book.isSold = true;
    await book.save();

    const orderDetails = {
      buyerName: req.user.name,
      buyerEmail: req.user.email,
      bookTitle: book.title,
      bookAuthor: book.author,
      price: book.price,
      sellerName: book.sellerId.name,
      sellerEmail: book.sellerId.email,
    };

    sendOrderEmail(orderDetails);

    const populatedOrder = await Order.findById(order._id).populate('bookId').populate('sellerId', 'name email phone').populate('buyerId', 'name email');
    res.status(201).json(populatedOrder);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

router.get('/my-orders', protect, async (req, res) => {
  const orders = await Order.find({ buyerId: req.user._id }).populate('bookId').populate('sellerId', 'name email phone').populate('buyerId', 'name email');
  res.json(orders);
});

router.get('/seller-orders', protect, async (req, res) => {
  const orders = await Order.find({ sellerId: req.user._id }).populate('bookId').populate('sellerId', 'name email phone').populate('buyerId', 'name email');
  res.json(orders);
});

router.put('/:id', protect, async (req, res) => {
  const order = await Order.findById(req.params.id);

  if (order && order.sellerId.toString() === req.user._id.toString()) {
    Object.assign(order, req.body);
    const updatedOrder = await order.save();
    res.json(updatedOrder);
  } else {
    res.status(403).json({ message: 'Not authorized to update this order' });
  }
});

export default router;
