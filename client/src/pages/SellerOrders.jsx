import { useState, useEffect } from 'react';
import { api } from '../utils/api';

export default function SellerOrders() {
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    fetchOrders();
  }, []);

  const fetchOrders = async () => {
    try {
      const res = await api.get('/orders/seller-orders');
      setOrders(res.data);
    } catch (error) {
      console.error('Error:', error);
    }
  };

  const updateStatus = async (id, status) => {
    try {
      await api.put(`/orders/${id}`, { status });
      fetchOrders();
    } catch (error) {
      console.error('Error:', error);
    }
  };

  return (
    <div>
      <h2 className="text-2xl font-bold mb-6">Seller Orders</h2>
      {orders.length === 0 ? (
        <p className="text-center text-gray-500">No orders received yet.</p>
      ) : (
        <div className="space-y-4">
          {orders.map((order) => (
            <div key={order._id} className="bg-white p-4 rounded-lg shadow-md">
              <div className="flex justify-between items-start mb-2">
                <div>
                  <h3 className="font-bold text-lg">{order.bookTitle}</h3>
                  <p className="text-gray-600">Buyer: {order.buyerName}</p>
                  <p className="text-gray-600">Buyer Contact: {order.buyerEmail}</p>
                </div>
                <span className="text-indigo-600 font-bold text-xl">₹{order.price}</span>
              </div>
              <p className="text-gray-500 text-sm mb-2">Status: <span className={`font-semibold ${order.status === 'pending' ? 'text-yellow-600' : order.status === 'confirmed' ? 'text-blue-600' : order.status === 'shipped' ? 'text-purple-600' : order.status === 'delivered' ? 'text-green-600' : 'text-red-600'}`}>{order.status}</span></p>
              <p className="text-gray-500 text-sm">Address: {order.deliveryAddress}</p>
              <div className="mt-3 flex gap-2">
                <button onClick={() => updateStatus(order._id, 'confirmed')} className="bg-blue-600 text-white px-3 py-1 rounded text-sm hover:bg-blue-700">Confirm</button>
                <button onClick={() => updateStatus(order._id, 'shipped')} className="bg-purple-600 text-white px-3 py-1 rounded text-sm hover:bg-purple-700">Ship</button>
                <button onClick={() => updateStatus(order._id, 'delivered')} className="bg-green-600 text-white px-3 py-1 rounded text-sm hover:bg-green-700">Deliver</button>
                <button onClick={() => updateStatus(order._id, 'cancelled')} className="bg-red-600 text-white px-3 py-1 rounded text-sm hover:bg-red-700">Cancel</button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
