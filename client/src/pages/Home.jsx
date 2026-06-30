import { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { api } from '../utils/api';
import { Search } from 'lucide-react';
import BookCard from '../components/BookCard';

export default function Home({ setPage, setSelectedBook }) {
  const [books, setBooks] = useState([]);
  const [search, setSearch] = useState('');
  const { user } = useAuth();

  useEffect(() => {
    fetchBooks();
  }, []);

  const fetchBooks = async () => {
    try {
      const res = await api.get(`/books?search=${search}`);
      setBooks(res.data);
    } catch (error) {
      console.error('Error fetching books:', error);
    }
  };

  useEffect(() => {
    const delay = setTimeout(() => {
      fetchBooks();
    }, 500);
    return () => clearTimeout(delay);
  }, [search]);

  const handleOrder = (book) => {
    if (!user) {
      setPage('login');
      return;
    }
    setSelectedBook(book);
    setPage('cart');
  };

  return (
    <div>
      <div className="text-center mb-8">
        <h1 className="text-4xl font-bold text-gray-900 mb-2">Welcome to BookSwap</h1>
        <p className="text-gray-500 text-lg">Buy and sell second-hand books at the best prices</p>
      </div>

      <div className="mb-10 flex justify-center">
        <div className="relative w-full max-w-md">
          <Search className="absolute left-3.5 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
          <input
            type="text"
            placeholder="Search books by title or author..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-11 pr-4 py-3 bg-white border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent shadow-sm"
          />
        </div>
      </div>

      {books.length === 0 ? (
        <p className="text-center text-gray-400 text-lg">No books found. Be the first to list one!</p>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {books.map((book) => (
            <BookCard key={book._id} book={book} onOrder={() => handleOrder(book)} />
          ))}
        </div>
      )}
    </div>
  );
}
