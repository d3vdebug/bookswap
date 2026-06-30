import { useState, useEffect } from 'react';
import { api } from '../utils/api';
import BookCard from '../components/BookCard';

export default function MyListings({ setPage, setSelectedBook }) {
  const [books, setBooks] = useState([]);
  const [editingId, setEditingId] = useState(null);
  const [editData, setEditData] = useState({});

  useEffect(() => {
    fetchListings();
  }, []);

  const fetchListings = async () => {
    try {
      const res = await api.get('/books/my-listings');
      setBooks(res.data);
    } catch (error) {
      console.error('Error:', error);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this listing?')) {
      try {
        await api.delete(`/books/${id}`);
        setBooks(books.filter(b => b._id !== id));
      } catch (error) {
        console.error('Error:', error);
      }
    }
  };

  const handleUpdate = async (id) => {
    try {
      await api.put(`/books/${id}`, editData);
      setEditingId(null);
      fetchListings();
    } catch (error) {
      console.error('Error:', error);
    }
  };

  const startEdit = (book) => {
    setEditingId(book._id);
    setEditData({ price: book.price, description: book.description, condition: book.condition });
  };

  const cancelEdit = () => setEditingId(null);

  return (
    <div>
      <h2 className="text-2xl font-bold mb-6 text-gray-900">My Listings</h2>
      {books.length === 0 ? (
        <p className="text-center text-gray-400 text-lg">You haven't listed any books yet.</p>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {books.map((book) => (
            <BookCard
              key={book._id}
              book={book}
              showActions
              isEditing={editingId === book._id}
              editData={editData}
              setEditData={setEditData}
              onEdit={() => startEdit(book)}
              onDelete={() => handleDelete(book._id)}
              onSave={() => handleUpdate(book._id)}
              onCancel={cancelEdit}
            />
          ))}
        </div>
      )}
    </div>
  );
}
