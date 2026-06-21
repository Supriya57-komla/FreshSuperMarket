import React from 'react';
import { Link } from 'react-router-dom';
import { ShieldCheck, Truck, RotateCcw, HeartHandshake } from 'lucide-react';

export default function Footer() {
  const handleScrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-amazon-blue text-gray-350 mt-auto">
      {/* Back to Top */}
      <button 
        onClick={handleScrollToTop} 
        className="w-full py-4 text-center bg-amazon-lightBlue hover:bg-slate-750 text-xs font-semibold text-gray-200 border-b border-gray-800 transition"
      >
        Back to top
      </button>

      {/* Trust Badges */}
      <div className="border-b border-gray-800 bg-slate-900/40 py-8 px-4 text-gray-300">
        <div className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-6 text-center text-xs lg:text-sm">
          <div className="flex flex-col items-center gap-2">
            <Truck className="text-amazon-orange" size={28} />
            <span className="font-bold text-white">Free & Fast Delivery</span>
            <span className="text-gray-400">On all orders over $99</span>
          </div>
          <div className="flex flex-col items-center gap-2">
            <RotateCcw className="text-amazon-orange" size={28} />
            <span className="font-bold text-white">30 Days Return Policy</span>
            <span className="text-gray-400">100% money back guarantee</span>
          </div>
          <div className="flex flex-col items-center gap-2">
            <ShieldCheck className="text-amazon-orange" size={28} />
            <span className="font-bold text-white">Secure Checkout</span>
            <span className="text-gray-400">Encrypted payment gateway</span>
          </div>
          <div className="flex flex-col items-center gap-2">
            <HeartHandshake className="text-amazon-orange" size={28} />
            <span className="font-bold text-white">24/7 Dedicated Support</span>
            <span className="text-gray-400">Connect with experts anytime</span>
          </div>
        </div>
      </div>

      {/* Main Directory Links */}
      <div className="max-w-7xl mx-auto px-6 py-12 grid grid-cols-2 md:grid-cols-4 gap-8 text-sm">
        <div className="space-y-3">
          <h4 className="font-bold text-white font-outfit uppercase tracking-wider text-xs">Get to Know Us</h4>
          <ul className="space-y-2">
            <li><a href="#" className="hover:underline hover:text-white transition">About Amacart</a></li>
            <li><a href="#" className="hover:underline hover:text-white transition">Careers</a></li>
            <li><a href="#" className="hover:underline hover:text-white transition">Press Releases</a></li>
            <li><a href="#" className="hover:underline hover:text-white transition">Amacart Science</a></li>
          </ul>
        </div>
        
        <div className="space-y-3">
          <h4 className="font-bold text-white font-outfit uppercase tracking-wider text-xs">Connect with Us</h4>
          <ul className="space-y-2">
            <li><a href="#" className="hover:underline hover:text-white transition">Facebook</a></li>
            <li><a href="#" className="hover:underline hover:text-white transition">Twitter / X</a></li>
            <li><a href="#" className="hover:underline hover:text-white transition">Instagram</a></li>
            <li><a href="#" className="hover:underline hover:text-white transition">LinkedIn</a></li>
          </ul>
        </div>

        <div className="space-y-3">
          <h4 className="font-bold text-white font-outfit uppercase tracking-wider text-xs">Shop Categories</h4>
          <ul className="space-y-2">
            <li><Link to="/search?category=Electronics" className="hover:underline hover:text-white transition">Consumer Electronics</Link></li>
            <li><Link to="/search?category=Fashion" className="hover:underline hover:text-white transition">Fashion Clothing</Link></li>
            <li><Link to="/search?category=Home%20%26%20Kitchen" className="hover:underline hover:text-white transition">Home & Kitchen Tools</Link></li>
            <li><Link to="/search?category=Beauty" className="hover:underline hover:text-white transition">Beauty Care Products</Link></li>
          </ul>
        </div>

        <div className="space-y-3">
          <h4 className="font-bold text-white font-outfit uppercase tracking-wider text-xs">Let Us Help You</h4>
          <ul className="space-y-2">
            <li><Link to="/profile" className="hover:underline hover:text-white transition">Your Account</Link></li>
            <li><Link to="/profile?tab=orders" className="hover:underline hover:text-white transition">Your Orders & Tracking</Link></li>
            <li><a href="#" className="hover:underline hover:text-white transition">Shipping Rates & Policies</a></li>
            <li><a href="#" className="hover:underline hover:text-white transition">Help Center / FAQ</a></li>
          </ul>
        </div>
      </div>

      {/* Copyright */}
      <div className="bg-slate-950/70 py-6 text-center text-xs border-t border-gray-900">
        <p className="max-w-7xl mx-auto px-4 flex flex-col md:flex-row items-center justify-between gap-4 text-gray-500">
          <span>© 2026 Amacart Premium E-Commerce Inc. All rights reserved.</span>
          <span className="flex gap-4">
            <a href="#" className="hover:underline">Conditions of Use</a>
            <a href="#" className="hover:underline">Privacy Notice</a>
            <a href="#" className="hover:underline">Consumer Interest Disclosures</a>
          </span>
        </p>
      </div>
    </footer>
  );
}
