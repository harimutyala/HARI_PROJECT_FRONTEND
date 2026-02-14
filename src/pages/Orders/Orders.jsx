import React, { useEffect, useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { Package } from 'lucide-react';

export default function Orders() {
  const { user } = useAuth();
  const [orders, setOrders] = useState([]);
  
  useEffect(() => {
    if (user) {
        fetch(`http://localhost:2004/api/orders/user/${user.username}`)
            .then(res => {
                if (!res.ok) throw new Error("Failed to fetch orders");
                return res.json();
            })
            .then(data => {
                if (Array.isArray(data)) {
                    setOrders(data);
                } else {
                    console.error("Expected array but got:", data);
                    setOrders([]);
                }
            })
            .catch(err => {
                console.error("Error fetching orders:", err);
                setOrders([]);
            });
    }
  }, [user]);

  return (
    <div className="bg-gray-50 min-h-screen pt-20 pb-12">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-8">My Orders</h1>

        {orders.length === 0 ? (
           <div className="bg-white rounded-2xl p-12 text-center shadow-sm">
             <div className="inline-flex items-center justify-center w-16 h-16 bg-indigo-100 rounded-full mb-4">
                <Package className="w-8 h-8 text-indigo-600" />
             </div>
             <h2 className="text-xl text-gray-600 mb-2">No orders yet</h2>
             <p className="text-gray-500">Looks like you haven't placed an order yet.</p>
           </div>
        ) : (
          <div className="space-y-6">
            {orders.map(order => (
              <div key={order.id} className="bg-white rounded-xl shadow-sm overflow-hidden">
                 <div className="bg-gray-50 px-6 py-4 border-b border-gray-100 flex justify-between items-center">
                    <div>
                       <p className="text-sm text-gray-500">Order #{order.id}</p>
                       <p className="font-bold text-gray-900">{new Date(order.orderDate).toLocaleDateString()}</p>
                    </div>
                    <div>
                    <span className={`px-3 py-1 rounded-full text-xs font-bold ${
                        order.status === 'PENDING' ? 'bg-yellow-100 text-yellow-800' : 'bg-green-100 text-green-800'
                    }`}>
                        {order.status}
                    </span>
                    </div>
                 </div>
                 <div className="p-6">
                    {order.items.map(item => (
                       <div key={item.id} className="flex justify-between py-2 border-b border-gray-50 last:border-0">
                          <div className="flex gap-4">
                             <span className="font-medium text-gray-900">{item.productName}</span>
                             <span className="text-gray-500">x{item.quantity}</span>
                          </div>
                          <span className="font-medium text-gray-900">${item.price}</span>
                       </div>
                    ))}
                    <div className="mt-4 flex justify-between pt-4 border-t border-gray-100">
                       <span className="font-bold">Total</span>
                       <span className="font-bold text-indigo-600">${order.totalAmount.toFixed(2)}</span>
                    </div>
                 </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
