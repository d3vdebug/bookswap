import { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';

export default function Profile({ setPage }) {
  const { user, logout } = useAuth();
  const [formData, setFormData] = useState({ name: '', email: '', phone: '', address: '', password: '' });
  const [message, setMessage] = useState('');

  useEffect(() => {
    if (user) {
      setFormData({ name: user.name || '', email: user.email || '', phone: '', address: '', password: '' });
    }
  }, [user]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await fetch('http://localhost:5000/api/users/profile', {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${localStorage.getItem('token')}`,
        },
        body: JSON.stringify(formData),
      });
      if (res.ok) {
        setMessage('Profile updated successfully');
        const data = await res.json();
        const updatedUser = { ...user, ...data };
        localStorage.setItem('user', JSON.stringify(updatedUser));
      }
    } catch (err) {
      setMessage('Error updating profile');
    }
  };

  const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

  return (
    <div className="max-w-md mx-auto bg-white p-8 rounded-lg shadow-md">
      <h2 className="text-2xl font-bold mb-6">My Profile</h2>
      {message && <p className="mb-4 text-center text-green-600">{message}</p>}
      <form onSubmit={handleSubmit} className="space-y-4">
        {['name', 'email', 'phone', 'address'].map((field) => (
          <div key={field}>
            <label className="block text-gray-700 mb-1 capitalize">{field}</label>
            <input type={field === 'email' ? 'email' : 'text'} name={field} value={formData[field]} onChange={handleChange} className="w-full px-3 py-2 border rounded" required />
          </div>
        ))}
        <div>
          <label className="block text-gray-700 mb-1">New Password (leave blank to keep current)</label>
          <input type="password" name="password" value={formData.password} onChange={handleChange} className="w-full px-3 py-2 border rounded" />
        </div>
        <button type="submit" className="w-full bg-indigo-600 text-white py-2 rounded hover:bg-indigo-700">Update Profile</button>
      </form>
      <button onClick={logout} className="w-full mt-4 bg-red-600 text-white py-2 rounded hover:bg-red-700">Logout</button>
    </div>
  );
}
