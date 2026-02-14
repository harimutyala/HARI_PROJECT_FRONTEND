import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Filter, Search } from 'lucide-react';

export default function ProductList() {
  const [products, setProducts] = useState([]);
  const [filter, setFilter] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");

  useEffect(() => {
    fetch('http://localhost:2004/api/products')
      .then(res => res.json())
      .then(data => setProducts(data))
      .catch(err => console.error(err));
  }, []);

  const filteredProducts = products.filter(product => {
    const matchesCategory = filter === "All" || product.category === filter;
    const matchesSearch = product.name.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const categories = ["All", ...new Set(products.map(p => p.category))];

  return (
    <div className="bg-gray-50 min-h-screen pt-20 pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header & Filter */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-4 md:mb-0">All Products</h1>
          
          <div className="flex items-center space-x-4">
            <div className="relative">
               <span className="absolute inset-y-0 left-0 flex items-center pl-3">
                 <Search className="w-5 h-5 text-gray-400" />
               </span>
               <input 
                 type="text" 
                 placeholder="Search products..."
                 value={searchQuery}
                 onChange={(e) => setSearchQuery(e.target.value)}
                 className="pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 w-64 transition-all" 
                />
            </div>
            
            <div className="flex items-center space-x-2 overflow-x-auto pb-2 md:pb-0">
               <Filter className="w-5 h-5 text-gray-500" />
               {categories.map(cat => (
                 <button
                   key={cat}
                   onClick={() => setFilter(cat)}
                   className={`px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-colors ${
                     filter === cat 
                       ? 'bg-indigo-600 text-white' 
                       : 'bg-white text-gray-700 hover:bg-gray-100 border border-gray-200'
                   }`}
                 >
                   {cat}
                 </button>
               ))}
            </div>
          </div>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {filteredProducts.map(product => (
            <Link to={`/products/${product.id}`} key={product.id} className="group bg-white rounded-xl shadow-sm hover:shadow-md transition-shadow overflow-hidden">
              <div className="aspect-w-1 aspect-h-1 w-full overflow-hidden bg-gray-200">
                <img
                  src={product.image}
                  alt={product.name}
                  onError={(e) => { e.target.src = 'https://images.unsplash.com/photo-1557821552-17105176677c?w=500&auto=format&fit=crop' }} // Generic fallback
                  className="w-full h-64 object-cover object-center group-hover:opacity-75 transition-opacity"
                />
              </div>
              <div className="p-4">
                <p className="text-xs text-indigo-600 font-bold uppercase tracking-wide">{product.category}</p>
                <h3 className="mt-1 text-lg font-medium text-gray-900 truncate">{product.name}</h3>
                <p className="mt-2 text-xl font-bold text-gray-900">${product.price}</p>
                <button className="mt-4 w-full bg-gray-900 text-white py-2 px-4 rounded-lg hover:bg-indigo-600 transition-colors">
                  View Details
                </button>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
