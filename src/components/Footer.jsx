import React from 'react';
import { Facebook, Twitter, Instagram, Github, Heart } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-white border-t border-gray-100 pt-12 pb-6">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          <div className="col-span-1 md:col-span-1">
            <h4 className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-indigo-600 to-purple-600 mb-4">
              LuxeMarket
            </h4>
            <p className="text-gray-500 text-sm leading-relaxed">
              Premium quality products for the modern lifestyle. Curated with care, delivered with love.
            </p>
          </div>
          
          <div>
            <h5 className="font-bold text-gray-900 mb-4">Shop</h5>
            <ul className="space-y-2 text-sm text-gray-600">
              <li><a href="#" className="hover:text-indigo-600 transition-colors">New Arrivals</a></li>
              <li><a href="#" className="hover:text-indigo-600 transition-colors">Best Sellers</a></li>
              <li><a href="#" className="hover:text-indigo-600 transition-colors">Accessories</a></li>
              <li><a href="#" className="hover:text-indigo-600 transition-colors">Sale</a></li>
            </ul>
          </div>

          <div>
            <h5 className="font-bold text-gray-900 mb-4">Support</h5>
            <ul className="space-y-2 text-sm text-gray-600">
              <li><a href="#" className="hover:text-indigo-600 transition-colors">Help Center</a></li>
              <li><a href="#" className="hover:text-indigo-600 transition-colors">Shipping Info</a></li>
              <li><a href="#" className="hover:text-indigo-600 transition-colors">Returns</a></li>
              <li><a href="#" className="hover:text-indigo-600 transition-colors">Contact Us</a></li>
            </ul>
          </div>

          <div>
            <h5 className="font-bold text-gray-900 mb-4">Connect</h5>
            <div className="flex space-x-4">
              <a href="#" className="p-2 bg-gray-100 rounded-full hover:bg-indigo-100 hover:text-indigo-600 transition-colors"><Facebook className="w-5 h-5" /></a>
              <a href="#" className="p-2 bg-gray-100 rounded-full hover:bg-indigo-100 hover:text-indigo-600 transition-colors"><Twitter className="w-5 h-5" /></a>
              <a href="#" className="p-2 bg-gray-100 rounded-full hover:bg-indigo-100 hover:text-indigo-600 transition-colors"><Instagram className="w-5 h-5" /></a>
              <a href="#" className="p-2 bg-gray-100 rounded-full hover:bg-indigo-100 hover:text-indigo-600 transition-colors"><Github className="w-5 h-5" /></a>
            </div>
          </div>
        </div>

        <hr className="border-gray-100 my-8" />

        <div className="flex flex-col md:flex-row justify-between items-center text-sm text-gray-500">
          <p>© {new Date().getFullYear()} LuxeMarket. All rights reserved.</p>
          <div className="flex items-center gap-1 mt-2 md:mt-0">
            <span>Made with</span>
            <Heart className="w-4 h-4 text-red-500 fill-current" />
            <span>for you</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
