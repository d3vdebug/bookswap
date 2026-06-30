import { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';

export default function Cart({ setPage, selectedBook, setSelectedBook }) {
  const { user } = useAuth();
  const [deliveryAddress, setDeliveryAddress] = useState('');
  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (user) {
      setDeliveryAddress(user.address || '');
    }
  }, [user]);

  const handleOrder = async (e) => {
    e.preventDefault();
    if (!selectedBook) return;
    setLoading(true);
    try {
      const res = await fetch('http://localhost:5000/api/orders', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${localStorage.getItem('token')}`,
        },
        body: JSON.stringify({ bookId: selectedBook._id, deliveryAddress }),
      });
      const data = await res.json();
      if (res.ok) {
        setMessage('Order placed successfully! Check your email for confirmation.');
        setSelectedBook(null);
        setTimeout(() => setPage('my-orders'), 2000);
      } else {
        setMessage(data.message);
      }
    } catch (err) {
      setMessage('Something went wrong');
    }
    setLoading(false);
  };

  if (!selectedBook) {
    return (
      <div className="text-center">
        <h2 className="text-2xl font-bold mb-4">No Book Selected</h2>
        <button onClick={() => setPage('home')} className="bg-indigo-600 text-white px-4 py-2 rounded hover:bg-indigo-700">Browse Books</button>
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto bg-white p-8 rounded-lg shadow-md">
      <h2 className="text-2xl font-bold mb-6">Complete Your Order</h2>
      {message && <p className={`mb-4 text-center ${message.includes('successfully') ? 'text-green-600' : 'text-red-500'}`}>{message}</p>}
      <div className="mb-6 p-4 border rounded">
        <h3 className="font-bold text-lg mb-2">{selectedBook.title}</h3>
        <p className="text-gray-600 mb-1">by {selectedBook.author}</p>
        <p className="text-indigo-600 font-bold text-xl">₹{selectedBook.price}</p>
        <p className="text-gray-500 text-sm">Seller: {selectedBook.sellerName}</p>
      </div>
      <form onSubmit={handleOrder} className="space-y-4">
        <div>
          <label className="block text-gray-700 mb-1">Delivery Address</label>
          <textarea value={deliveryAddress} onChange={(e) => setDeliveryAddress(e.target.value)} className="w-full px-3 py-2 border rounded" rows="2" required />
        </div>
        <button type="submit" disabled={loading} className="w-full bg-indigo-600 text-white py-2 rounded hover:bg-indigo-700 disabled:bg-gray-400">
          {loading ? 'Placing Order...' : 'Place Order'}
        </button>
      </form>
    </div>
  );
}
