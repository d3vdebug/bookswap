import { useState } from 'react';
import { useAuth } from '../context/AuthContext';

export default function AddBook({ setPage }) {
  const { user } = useAuth();
  const [formData, setFormData] = useState({
    title: '', author: '', price: '', condition: 'Good', description: '', imageUrl: '', genre: ''
  });
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await fetch('http://localhost:5000/api/books', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${localStorage.getItem('token')}`,
        },
        body: JSON.stringify(formData),
      });
      if (res.ok) {
        setPage('my-listings');
      } else {
        const data = await res.json();
        setError(data.message);
      }
    } catch (err) {
      setError('Something went wrong');
    }
  };

  const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

  return (
    <div className="max-w-2xl mx-auto bg-white p-8 rounded-lg shadow-md">
      <h2 className="text-2xl font-bold mb-6">List a Book for Sale</h2>
      {error && <p className="text-red-500 mb-4">{error}</p>}
      <form onSubmit={handleSubmit} className="space-y-4">
        {['title', 'author', 'price', 'genre', 'imageUrl', 'description'].map((field) => (
          <div key={field}>
            <label className="block text-gray-700 mb-1 capitalize">{field}</label>
            {field === 'description' ? (
              <textarea name={field} value={formData[field]} onChange={handleChange} className="w-full px-3 py-2 border rounded" rows="3" required />
            ) : (
              <input type="text" name={field} value={formData[field]} onChange={handleChange} className="w-full px-3 py-2 border rounded" required={field !== 'imageUrl'} />
            )}
          </div>
        ))}
        <div>
          <label className="block text-gray-700 mb-1">Condition</label>
          <select name="condition" value={formData.condition} onChange={handleChange} className="w-full px-3 py-2 border rounded">
            <option value="Like New">Like New</option>
            <option value="Good">Good</option>
            <option value="Fair">Fair</option>
          </select>
        </div>
        <button type="submit" className="w-full bg-indigo-600 text-white py-2 rounded hover:bg-indigo-700">List Book</button>
      </form>
    </div>
  );
}
