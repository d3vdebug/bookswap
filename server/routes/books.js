import express from 'express';
import Book from '../models/Book.js';
import { protect } from '../middleware/auth.js';

const router = express.Router();

router.get('/', async (req, res) => {
  const { search, genre, condition } = req.query;
  let query = {};

  if (search) {
    query.$or = [
      { title: { $regex: search, $options: 'i' } },
      { author: { $regex: search, $options: 'i' } },
    ];
  }
  if (genre) query.genre = genre;
  if (condition) query.condition = condition;

  const books = await Book.find(query).populate('sellerId', 'name email');
  res.json(books);
});

router.get('/my-listings', protect, async (req, res) => {
  const books = await Book.find({ sellerId: req.user._id });
  res.json(books);
});

router.get('/:id', async (req, res) => {
  const book = await Book.findById(req.params.id).populate('sellerId', 'name email phone');
  if (book) {
    res.json(book);
  } else {
    res.status(404).json({ message: 'Book not found' });
  }
});

router.post('/', protect, async (req, res) => {
  const { title, author, price, condition, description, imageUrl, genre } = req.body;

  const book = await Book.create({
    title,
    author,
    price,
    condition,
    description,
    imageUrl,
    genre,
    sellerId: req.user._id,
    sellerName: req.user.name,
  });

  res.status(201).json(book);
});

router.put('/:id', protect, async (req, res) => {
  const book = await Book.findById(req.params.id);

  if (book && book.sellerId.toString() === req.user._id.toString()) {
    Object.assign(book, req.body);
    const updatedBook = await book.save();
    res.json(updatedBook);
  } else {
    res.status(403).json({ message: 'Not authorized to edit this book' });
  }
});

router.delete('/:id', protect, async (req, res) => {
  const book = await Book.findById(req.params.id);

  if (book && book.sellerId.toString() === req.user._id.toString()) {
    await Book.deleteOne({ _id: book._id });
    res.json({ message: 'Book removed' });
  } else {
    res.status(403).json({ message: 'Not authorized to delete this book' });
  }
});

export default router;
