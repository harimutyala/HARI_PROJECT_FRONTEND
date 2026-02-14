import React, { useState } from 'react';
import { useCart } from '../../context/CartContext';
import { useAuth } from '../../context/AuthContext';
import { useNavigate } from 'react-router-dom';

export default function Checkout() {
  const { cart, cartTotal, clearCart } = useCart();
  const { user } = useAuth();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);

  const [formData, setFormData] = useState({
    fullName: '',
    address: '',
    city: '',
    zip: '',
    card: ''
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    const orderData = {
      fullName: formData.fullName,
      address: formData.address,
      city: formData.city,
      zip: formData.zip,
      totalAmount: cartTotal * 1.1, // Including tax
      status: "PENDING",
      userUsername: user.username,
      items: cart.map(item => ({
        productId: item.id,
        productName: item.name,
        price: item.price,
        quantity: item.quantity
      }))
    };

    try {
      const res = await fetch('http://localhost:2004/api/orders', {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(orderData),
      });

      if (!res.ok) throw new Error("Failed to place order");

      alert("Order Placed Successfully!");
      clearCart();
      setLoading(false);
      navigate('/orders');
    } catch (err) {
      console.error(err);
      alert("Error placing order: " + err.message);
      setLoading(false);
    }
  };

  if (cart.length === 0) {
    return <div className="text-center py-20">Your cart is empty.</div>;
  }

  return (
    <div className="bg-gray-50 min-h-screen pt-20 pb-12">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-8">Checkout</h1>

        <div className="bg-white rounded-2xl shadow-sm overflow-hidden">
          <div className="p-8">
             <h2 className="text-xl font-bold mb-6">Shipping Information</h2>
             <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700">Full Name</label>
                  <input required name="fullName" onChange={handleChange} className="mt-1 block w-full px-4 py-2 border border-gray-300 rounded-lg" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700">Address</label>
                  <input required name="address" onChange={handleChange} className="mt-1 block w-full px-4 py-2 border border-gray-300 rounded-lg" />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700">City</label>
                    <input required name="city" onChange={handleChange} className="mt-1 block w-full px-4 py-2 border border-gray-300 rounded-lg" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700">ZIP Code</label>
                    <input required name="zip" onChange={handleChange} className="mt-1 block w-full px-4 py-2 border border-gray-300 rounded-lg" />
                  </div>
                </div>

                <div className="border-t border-gray-100 pt-6">
                   <h2 className="text-xl font-bold mb-6">Payment</h2>
                   <div>
                      <label className="block text-sm font-medium text-gray-700">Card Number (Fake)</label>
                      <input required name="card" placeholder="0000 0000 0000 0000" onChange={handleChange} className="mt-1 block w-full px-4 py-2 border border-gray-300 rounded-lg" />
                   </div>
                </div>

                <div className="border-t border-gray-100 pt-6">
                   <div className="flex justify-between text-lg font-bold text-gray-900 mb-6">
                      <span>Total</span>
                      <span>${(cartTotal * 1.1).toFixed(2)}</span>
                   </div>
                   
                   <button 
                     disabled={loading}
                     className="w-full bg-indigo-600 text-white py-4 rounded-xl font-bold text-lg hover:bg-indigo-700 transition-colors disabled:opacity-50"
                   >
                     {loading ? 'Processing...' : 'Place Order'}
                   </button>
                </div>
             </form>
          </div>
        </div>
      </div>
    </div>
  );
}
