import { useState, useEffect } from 'react';
import { api } from '../utils/api';

export default function MyOrders() {
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    fetchOrders();
  }, []);

  const fetchOrders = async () => {
    try {
      const res = await api.get('/orders/my-orders');
      setOrders(res.data);
    } catch (error) {
      console.error('Error:', error);
    }
  };

  return (
    <div>
      <h2 className="text-2xl font-bold mb-6">My Orders</h2>
      {orders.length === 0 ? (
        <p className="text-center text-gray-500">You haven't ordered any books yet.</p>
      ) : (
        <div className="space-y-4">
          {orders.map((order) => (
            <div key={order._id} className="bg-white p-4 rounded-lg shadow-md">
              <div className="flex justify-between items-start mb-2">
                <div>
                  <h3 className="font-bold text-lg">{order.bookTitle}</h3>
                  <p className="text-gray-600">Seller: {order.sellerName}</p>
                  <p className="text-gray-600">Seller Contact: {order.sellerEmail}</p>
                </div>
                <span className="text-indigo-600 font-bold text-xl">₹{order.price}</span>
              </div>
              <p className="text-gray-500 text-sm">Ordered on: {new Date(order.createdAt).toLocaleDateString()}</p>
              <p className="text-gray-500 text-sm">Status: <span className={`font-semibold ${order.status === 'pending' ? 'text-yellow-600' : order.status === 'confirmed' ? 'text-blue-600' : order.status === 'shipped' ? 'text-purple-600' : order.status === 'delivered' ? 'text-green-600' : 'text-red-600'}`}>{order.status}</span></p>
              <p className="text-gray-500 text-sm">Address: {order.deliveryAddress}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
