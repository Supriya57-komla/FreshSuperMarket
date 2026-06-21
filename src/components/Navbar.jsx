import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { Search, ShoppingCart, Heart, User, Sun, Moon, LogOut, LayoutDashboard, Menu, X, ArrowRight } from 'lucide-react';
import AuthModal from './AuthModal';

export default function Navbar() {
  const { 
    theme, 
    toggleTheme, 
    currentUser, 
    logout, 
    cart, 
    wishlist 
  } = useApp();
  
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState('');
  const [isAuthOpen, setIsAuthOpen] = useState(false);
  const [isProfileDropdownOpen, setIsProfileDropdownOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState('All');

  // Compute total items in cart
  const cartItemCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/search?q=${encodeURIComponent(searchQuery.trim())}&category=${selectedCategory}`);
      setIsMobileMenuOpen(false);
    } else {
      navigate(`/search?category=${selectedCategory}`);
    }
  };

  const handleCategoryChange = (e) => {
    const cat = e.target.value;
    setSelectedCategory(cat);
    navigate(`/search?category=${cat}`);
  };

  return (
    <>
      <nav className="sticky top-0 z-40 bg-amazon-blue text-white shadow-md">
        {/* Top Header bar */}
        <div className="max-w-7xl mx-auto px-4 lg:px-6">
          <div className="flex items-center justify-between h-16 gap-4">
            
            {/* Logo */}
            <Link to="/" className="flex items-center gap-1 shrink-0">
              <span className="text-2xl font-black tracking-tight font-outfit text-white">
                Ama<span className="text-amazon-orange">cart</span>
              </span>
            </Link>

            {/* Global Search Bar - Hidden on mobile */}
            <form onSubmit={handleSearchSubmit} className="hidden md:flex flex-1 max-w-2xl h-10 rounded-lg overflow-hidden bg-white text-gray-900 focus-within:ring-2 focus-within:ring-amazon-orange">
              <select 
                value={selectedCategory}
                onChange={handleCategoryChange}
                className="px-3 bg-gray-100 hover:bg-gray-200 border-r border-gray-200 text-xs font-semibold text-gray-650 cursor-pointer focus:outline-none"
              >
                <option>All</option>
                <option>Electronics</option>
                <option>Fashion</option>
                <option>Home & Kitchen</option>
                <option>Books</option>
                <option>Beauty</option>
              </select>
              <input 
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search products, brands and categories..."
                className="flex-1 px-4 py-2 text-sm focus:outline-none dark:bg-slate-900 dark:text-white"
              />
              <button type="submit" className="px-5 bg-amazon-yellow hover:bg-amazon-yellowHover text-amazon-blue flex items-center justify-center transition">
                <Search size={18} />
              </button>
            </form>

            {/* Right-side Icons */}
            <div className="flex items-center gap-2 lg:gap-4">
              
              {/* Dark Mode Toggle */}
              <button 
                onClick={toggleTheme}
                className="p-2 rounded-full hover:bg-amazon-lightBlue transition text-gray-200 hover:text-white"
                title="Toggle Theme"
              >
                {theme === 'dark' ? <Sun size={20} className="text-yellow-400" /> : <Moon size={20} />}
              </button>

              {/* Wishlist Link */}
              <Link 
                to="/profile?tab=wishlist" 
                className="relative p-2 rounded-full hover:bg-amazon-lightBlue transition text-gray-200 hover:text-white hidden sm:block"
                title="Wishlist"
              >
                <Heart size={20} />
                {wishlist.length > 0 && (
                  <span className="absolute top-0 right-0 inline-flex items-center justify-center px-1.5 py-0.5 text-[10px] font-bold leading-none text-white bg-red-500 rounded-full">
                    {wishlist.length}
                  </span>
                )}
              </Link>

              {/* Cart Link */}
              <Link 
                to="/cart" 
                className="relative p-2 rounded-full hover:bg-amazon-lightBlue transition text-gray-200 hover:text-white flex items-center gap-1.5"
                title="Cart"
              >
                <div className="relative">
                  <ShoppingCart size={20} />
                  {cartItemCount > 0 && (
                    <span className="absolute -top-1.5 -right-1.5 inline-flex items-center justify-center px-1.5 py-0.5 text-[10px] font-bold leading-none text-white bg-amazon-orange rounded-full">
                      {cartItemCount}
                    </span>
                  )}
                </div>
                <span className="text-sm font-bold hidden lg:block">Cart</span>
              </Link>

              {/* User Account / Profile Dropdown */}
              {currentUser ? (
                <div className="relative">
                  <button 
                    onClick={() => setIsProfileDropdownOpen(!isProfileDropdownOpen)}
                    onBlur={() => setTimeout(() => setIsProfileDropdownOpen(false), 200)}
                    className="flex items-center gap-1 px-3 py-1.5 rounded-lg hover:bg-amazon-lightBlue transition text-sm font-semibold cursor-pointer"
                  >
                    <User size={18} />
                    <span className="max-w-[80px] truncate hidden sm:block">{currentUser.name.split(' ')[0]}</span>
                  </button>

                  {isProfileDropdownOpen && (
                    <div className="absolute right-0 mt-2 w-48 bg-white dark:bg-slate-800 text-gray-800 dark:text-slate-100 rounded-xl shadow-xl border border-gray-100 dark:border-slate-700 py-2 z-50">
                      <div className="px-4 py-2 border-b border-gray-100 dark:border-slate-700">
                        <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider">Signed in as</p>
                        <p className="text-sm font-bold truncate">{currentUser.name}</p>
                        <p className="text-xs text-gray-550 dark:text-slate-400 truncate">{currentUser.email}</p>
                      </div>

                      {currentUser.role === 'admin' && (
                        <Link 
                          to="/admin" 
                          className="flex items-center gap-2 px-4 py-2 text-sm hover:bg-gray-100 dark:hover:bg-slate-700 transition w-full text-left font-semibold text-amazon-orange"
                        >
                          <LayoutDashboard size={16} />
                          Admin Console
                        </Link>
                      )}

                      <Link 
                        to="/profile" 
                        className="flex items-center gap-2 px-4 py-2 text-sm hover:bg-gray-100 dark:hover:bg-slate-700 transition w-full text-left"
                      >
                        <User size={16} />
                        My Profile
                      </Link>

                      <Link 
                        to="/profile?tab=orders" 
                        className="flex items-center gap-2 px-4 py-2 text-sm hover:bg-gray-100 dark:hover:bg-slate-700 transition w-full text-left"
                      >
                        <ArrowRight size={16} />
                        Track Orders
                      </Link>

                      <button 
                        onClick={logout}
                        className="flex items-center gap-2 px-4 py-2 text-sm text-red-650 hover:bg-red-50 dark:hover:bg-red-900/10 transition w-full text-left border-t border-gray-100 dark:border-slate-700"
                      >
                        <LogOut size={16} />
                        Sign Out
                      </button>
                    </div>
                  )}
                </div>
              ) : (
                <button 
                  onClick={() => setIsAuthOpen(true)}
                  className="px-4 py-1.5 bg-amazon-orange hover:bg-orange-600 text-white rounded-lg text-sm font-bold shadow-md shadow-orange-500/10 transition"
                >
                  Sign In
                </button>
              )}

              {/* Mobile Menu Toggle button */}
              <button 
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className="p-2 md:hidden hover:bg-amazon-lightBlue rounded-lg transition"
              >
                {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
              </button>

            </div>
          </div>
        </div>

        {/* Subheader bar - categories list (Flipkart style sub-navigation) */}
        <div className="bg-amazon-lightBlue text-xs text-gray-250 py-2 border-t border-amazon-lightBlue px-4 hidden md:block">
          <div className="max-w-7xl mx-auto flex items-center justify-start gap-6 font-semibold">
            <Link to="/search" className="hover:text-amazon-orange transition">All Products</Link>
            <Link to="/search?category=Electronics" className="hover:text-amazon-orange transition">Electronics</Link>
            <Link to="/search?category=Fashion" className="hover:text-amazon-orange transition">Fashion</Link>
            <Link to="/search?category=Home%20%26%20Kitchen" className="hover:text-amazon-orange transition">Home & Kitchen</Link>
            <Link to="/search?category=Books" className="hover:text-amazon-orange transition">Books</Link>
            <Link to="/search?category=Beauty" className="hover:text-amazon-orange transition">Beauty & Cosmetics</Link>
            <span className="ml-auto text-gray-400">⚡ Exclusive Deals inside. Apply coupon codes at checkout!</span>
          </div>
        </div>

        {/* Mobile menu panel */}
        {isMobileMenuOpen && (
          <div className="md:hidden bg-amazon-blue border-t border-amazon-lightBlue p-4 space-y-4">
            <form onSubmit={handleSearchSubmit} className="flex h-10 rounded-lg overflow-hidden bg-white text-gray-900">
              <input 
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search products..."
                className="flex-1 px-4 py-2 text-sm focus:outline-none dark:bg-slate-900 dark:text-white"
              />
              <button type="submit" className="px-4 bg-amazon-orange text-white flex items-center justify-center">
                <Search size={18} />
              </button>
            </form>

            <div className="flex flex-col gap-2.5 font-semibold text-sm">
              <Link to="/search" onClick={() => setIsMobileMenuOpen(false)} className="px-3 py-2 rounded-lg hover:bg-amazon-lightBlue">All Products</Link>
              <Link to="/search?category=Electronics" onClick={() => setIsMobileMenuOpen(false)} className="px-3 py-2 rounded-lg hover:bg-amazon-lightBlue">Electronics</Link>
              <Link to="/search?category=Fashion" onClick={() => setIsMobileMenuOpen(false)} className="px-3 py-2 rounded-lg hover:bg-amazon-lightBlue">Fashion</Link>
              <Link to="/search?category=Home%20%26%20Kitchen" onClick={() => setIsMobileMenuOpen(false)} className="px-3 py-2 rounded-lg hover:bg-amazon-lightBlue">Home & Kitchen</Link>
              <Link to="/search?category=Books" onClick={() => setIsMobileMenuOpen(false)} className="px-3 py-2 rounded-lg hover:bg-amazon-lightBlue">Books</Link>
              <Link to="/search?category=Beauty" onClick={() => setIsMobileMenuOpen(false)} className="px-3 py-2 rounded-lg hover:bg-amazon-lightBlue">Beauty & Cosmetics</Link>
              
              <hr className="border-amazon-lightBlue my-1" />
              
              <Link to="/profile?tab=wishlist" onClick={() => setIsMobileMenuOpen(false)} className="flex items-center gap-2 px-3 py-2 rounded-lg hover:bg-amazon-lightBlue text-red-400">
                <Heart size={16} /> Wishlist ({wishlist.length})
              </Link>
            </div>
          </div>
        )}
      </nav>

      {/* Auth Modal Portal */}
      <AuthModal isOpen={isAuthOpen} onClose={() => setIsAuthOpen(false)} />
    </>
  );
}
