import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useCart } from '../../context/CartContext';
import { ShoppingCart, ArrowLeft, Truck, Shield } from 'lucide-react';

export default function ProductDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart } = useCart();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch(`http://localhost:2004/api/products`) // In real app, endpoint would be /api/products/{id}
      .then(res => res.json())
      .then(data => {
        const found = data.find(p => p.id === parseInt(id));
        setProduct(found);
        setLoading(false);
      })
      .catch(err => setLoading(false));
  }, [id]);

  if (loading) return <div className="text-center py-20">Loading...</div>;
  if (!product) return <div className="text-center py-20">Product not found</div>;

  return (
    <div className="bg-white min-h-screen pt-20 pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <button onClick={() => navigate(-1)} className="flex items-center text-gray-600 hover:text-indigo-600 mb-8">
          <ArrowLeft className="w-5 h-5 mr-2" /> Back to Shop
        </button>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-start">
          {/* Image */}
          <div className="rounded-2xl overflow-hidden shadow-lg bg-gray-100">
            <img 
              src={product.image} 
              alt={product.name} 
              className="w-full h-full object-cover max-h-[600px]"
            />
          </div>

          {/* Info */}
          <div className="space-y-8">
            <div>
              <p className="text-sm font-bold text-indigo-600 uppercase tracking-wider">{product.category}</p>
              <h1 className="text-4xl font-extrabold text-gray-900 mt-2">{product.name}</h1>
              <p className="text-3xl font-bold text-gray-900 mt-4">${product.price}</p>
            </div>

            <p className="text-gray-600 text-lg leading-relaxed">
              Experience premium quality with this {product.name}. Designed for durability and style, it's the perfect addition to your collection. 
              (This is a placeholder description since the DB only has basic fields).
            </p>

            <div className="border-t border-b border-gray-100 py-6 grid grid-cols-2 gap-4">
              <div className="flex items-center text-gray-600">
                <Truck className="w-5 h-5 mr-3 text-indigo-600" />
                <span>Free Shipping</span>
              </div>
              <div className="flex items-center text-gray-600">
                <Shield className="w-5 h-5 mr-3 text-indigo-600" />
                <span>2 Year Warranty</span>
              </div>
            </div>

            <div className="flex gap-4">
              <button 
                onClick={() => addToCart(product)}
                className="flex-1 bg-indigo-600 text-white py-4 px-8 rounded-xl font-bold text-lg hover:bg-indigo-700 transition-all transform hover:translate-y-[-2px] shadow-lg flex items-center justify-center"
              >
                <ShoppingCart className="w-6 h-6 mr-2" />
                Add to Cart
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
