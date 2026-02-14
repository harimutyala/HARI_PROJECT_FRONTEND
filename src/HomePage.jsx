import React, { useState, useEffect } from 'react';

export default function HomePage({ onLogout }) {
  const [cartCount, setCartCount] = useState(0);
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetch('http://localhost:8080/api/products')
      .then(res => {
        if (!res.ok) throw new Error('Failed to fetch products');
        return res.json();
      })
      .then(data => {
        setProducts(data);
        setLoading(false);
      })
      .catch(err => {
        console.error("Error fetching products:", err);
        setError(err.message);
        setLoading(false);
      });
  }, []);


  return (
    <div className="min-h-screen bg-gray-50 font-sans">
      {/* Navigation */}
      <nav className="fixed w-full z-50 bg-white/80 backdrop-blur-md shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center">
              <span className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-indigo-600 to-purple-600">
                LuxeMarket
              </span>
            </div>
            
            <div className="hidden md:flex items-center space-x-8">
              <a href="#" className="text-gray-700 hover:text-indigo-600 font-medium transition-colors">Home</a>
              <a href="#shop" className="text-gray-700 hover:text-indigo-600 font-medium transition-colors">Shop</a>
              <a href="#new" className="text-gray-700 hover:text-indigo-600 font-medium transition-colors">New Arrivals</a>
            </div>

            <div className="flex items-center space-x-4">
              <button className="relative p-2 text-gray-600 hover:text-indigo-600 transition-colors">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
                </svg>
                {cartCount > 0 && (
                  <span className="absolute top-0 right-0 inline-flex items-center justify-center px-2 py-1 text-xs font-bold leading-none text-red-100 transform translate-x-1/4 -translate-y-1/4 bg-red-600 rounded-full">
                    {cartCount}
                  </span>
                )}
              </button>
              
              <button 
                onClick={onLogout}
                className="hidden md:block px-6 py-2 bg-gray-900 text-white rounded-full font-medium hover:bg-gray-800 transition-all transform hover:scale-105 shadow-lg"
              >
                Logout
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <div className="relative pt-16 pb-32 flex content-center items-center justify-center min-h-[75vh]">
        <div className="absolute top-0 w-full h-full bg-center bg-cover" style={{
            backgroundImage: "url('https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=1600&auto=format&fit=crop&q=80')"
          }}>
          <span className="w-full h-full absolute opacity-50 bg-black"></span>
        </div>
        <div className="container relative mx-auto">
          <div className="items-center flex flex-wrap">
            <div className="w-full lg:w-6/12 px-4 ml-auto mr-auto text-center">
              <div className="pr-12">
                <h1 className="text-white font-bold text-5xl sm:text-6xl mb-6 shadow-sm">
                  Elevate Your Lifestyle.
                </h1>
                <p className="mt-4 text-lg text-gray-200 mb-8 font-light">
                  Discover our curated collection of premium products designed for the modern connoisseur. Quality, style, and innovation in every detail.
                </p>
                <div className="flex gap-4 justify-center">
                  <a href="#shop" className="bg-white text-gray-900 font-bold py-4 px-8 rounded-full shadow-xl hover:shadow-2xl hover:bg-gray-100 transition-all transform hover:-translate-y-1">
                    Start Shopping
                  </a>
                  <button className="bg-transparent border-2 border-white text-white font-bold py-4 px-8 rounded-full hover:bg-white hover:text-gray-900 transition-all">
                    Learn More
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Product Grid Section */}
      <section id="shop" className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="flex flex-wrap justify-center text-center mb-16">
            <div className="w-full lg:w-6/12 px-4">
              <h2 className="text-4xl font-bold text-gray-900 mb-4">Featured Collection</h2>
              <p className="text-lg leading-relaxed m-4 text-gray-600">
                Handpicked items just for you. Browse our latest arrivals and top-rated products.
              </p>
              <div className="w-24 h-1 bg-indigo-600 mx-auto rounded"></div>
            </div>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10">
            {loading ? (
               <div className="w-full text-center py-20 text-xl text-gray-500">Loading products...</div>
            ) : error ? (
               <div className="w-full text-center py-20 text-xl text-red-500">Error: {error}</div>
            ) : products.length === 0 ? (
               <div className="w-full text-center py-20 text-xl text-gray-500">No products found.</div>
            ) : (
              products.map((product) => (
              <div key={product.id} className="group bg-white rounded-2xl shadow-sm hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 overflow-hidden border border-gray-100">
                <div className="relative h-64 overflow-hidden">
                  <img src={product.image} alt={product.name} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" />
                  <div className="absolute top-4 right-4 bg-white px-3 py-1 rounded-full text-xs font-bold text-indigo-600 shadow-md uppercase tracking-wide">
                    {product.category}
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-bold text-gray-900 mb-2">{product.name}</h3>
                  <div className="flex justify-between items-center mt-4">
                    <span className="text-2xl font-bold text-indigo-600">${product.price}</span>
                    <button 
                      onClick={() => setCartCount(c => c + 1)}
                      className="px-4 py-2 bg-gray-900 text-white rounded-lg hover:bg-indigo-600 transition-colors flex items-center gap-2"
                    >
                      <span>Add to Cart</span>
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
                      </svg>
                    </button>
                  </div>
                </div>
              </div>
            )))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer bg-white pt-10 pb-6 border-t border-gray-100">
        <div className="container mx-auto px-4">
          <div className="flex flex-wrap text-left lg:text-left">
            <div className="w-full lg:w-6/12 px-4">
              <h4 className="text-3xl font-bold text-gray-700">LuxeMarket</h4>
              <h5 className="text-lg mt-0 mb-2 text-gray-600">
                Your destination for premium goods.
              </h5>
            </div>
            <div className="w-full lg:w-6/12 px-4">
              <div className="flex flex-wrap items-top mb-6">
                <div className="w-full lg:w-4/12 px-4 ml-auto">
                  <span className="block uppercase text-gray-500 text-sm font-bold mb-2">Useful Links</span>
                  <ul className="list-unstyled">
                    <li><a className="text-gray-600 hover:text-gray-800 font-semibold block pb-2 text-sm" href="#">About Us</a></li>
                    <li><a className="text-gray-600 hover:text-gray-800 font-semibold block pb-2 text-sm" href="#">Blog</a></li>
                    <li><a className="text-gray-600 hover:text-gray-800 font-semibold block pb-2 text-sm" href="#">Github</a></li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
          <hr className="my-6 border-gray-200" />
          <div className="flex flex-wrap items-center md:justify-between justify-center">
            <div className="w-full md:w-4/12 px-4 mx-auto text-center">
              <div className="text-sm text-gray-500 font-semibold py-1">
                © {new Date().getFullYear()} LuxeMarket. All rights reserved.
              </div>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
