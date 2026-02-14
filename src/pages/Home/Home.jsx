import React, { useEffect, useState } from 'react';
import { ArrowRight, Star } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Home() {
  const [featuredProducts, setFeaturedProducts] = useState([]);

  useEffect(() => {
    fetch('http://localhost:2004/api/products')
      .then(res => res.json())
      .then(data => setFeaturedProducts(data.slice(0, 3))) // Show first 3 as featured
      .catch(err => console.error(err));
  }, []);

  return (
    <div className="bg-white">
      {/* Hero Section */}
      <div className="relative bg-gray-900 overflow-hidden">
        <div className="absolute inset-0">
          <img
            className="w-full h-full object-cover opacity-40"
            src="https://images.unsplash.com/photo-1483985988355-763728e1935b?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80"
            alt="Fashion background"
          />
        </div>
        <div className="relative max-w-7xl mx-auto py-24 px-4 sm:py-32 sm:px-6 lg:px-8">
          <h1 className="text-4xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-6xl">
            Summer Collection 2024
          </h1>
          <p className="mt-6 text-xl text-gray-300 max-w-3xl">
            Discover the latest trends in fashion and accessories. Elevate your style with our premium selection.
          </p>
          <div className="mt-10">
            <Link
              to="/products"
              className="inline-flex items-center px-8 py-4 border border-transparent text-base font-medium rounded-full text-gray-900 bg-white hover:bg-gray-100 md:text-lg transition-transform transform hover:-translate-y-1"
            >
              Shop Now
              <ArrowRight className="ml-2 w-5 h-5" />
            </Link>
          </div>
        </div>
      </div>

      {/* Categories */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <h2 className="text-3xl font-bold text-gray-900 mb-8">Shop by Category</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {['Electronics', 'Fashion', 'Home'].map((cat) => {
             const categoryImages = {
               'Electronics': 'https://images.unsplash.com/photo-1593359677879-a4bb92f829d1?w=800&auto=format&fit=crop',
               'Fashion': 'https://images.unsplash.com/photo-1483985988355-763728e1935b?w=800&auto=format&fit=crop',
               'Home': 'https://images.unsplash.com/photo-1484101403633-562f891dc89a?w=800&auto=format&fit=crop'
             };
             
             return (
            <div key={cat} className="group relative rounded-2xl overflow-hidden shadow-lg h-64">
              <div className="absolute inset-0 bg-gray-900/30 group-hover:bg-gray-900/20 transition-colors z-10" />
              <img
                src={categoryImages[cat]}
                alt={cat}
                className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700"
              />
              <div className="absolute inset-0 flex items-center justify-center z-20">
                <h3 className="text-3xl font-bold text-white tracking-widest uppercase">{cat}</h3>
              </div>
            </div>
          )})}
        </div>
      </section>

      {/* Featured Products */}
      <section className="bg-gray-50 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-end mb-8">
            <h2 className="text-3xl font-bold text-gray-900">Trending Now</h2>
            <Link to="/products" className="text-indigo-600 font-medium hover:text-indigo-800 flex items-center">
              View all <ArrowRight className="w-4 h-4 ml-1" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {featuredProducts.length > 0 ? (
              featuredProducts.map(product => (
                <Link to={`/products/${product.id}`} key={product.id} className="group bg-white rounded-xl shadow-sm hover:shadow-xl transition-all duration-300">
                   <div className="relative aspect-w-1 aspect-h-1 w-full overflow-hidden rounded-t-xl xl:aspect-w-7 xl:aspect-h-8">
                    <img
                      src={product.image}
                      alt={product.name}
                      onError={(e) => { e.target.src = 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=500&auto=format&fit=crop&q=60' }}
                      className="w-full h-64 object-cover object-center group-hover:opacity-90"
                    />
                  </div>
                  <div className="p-6">
                    <h3 className="mt-1 text-lg font-semibold text-gray-900">{product.name}</h3>
                    <p className="mt-1 text-sm text-gray-500">{product.category}</p>
                    <div className="mt-4 flex items-center justify-between">
                      <span className="text-2xl font-bold text-indigo-600">${product.price}</span>
                      <div className="flex items-center text-yellow-400 text-sm">
                        <Star className="w-4 h-4 fill-current" />
                        <span className="ml-1 text-gray-600">4.8</span>
                      </div>
                    </div>
                  </div>
                </Link>
              ))
            ) : (
              <p className="text-gray-500 col-span-3 text-center">Loading featured products...</p>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
