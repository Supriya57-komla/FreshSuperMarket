import React, { useState, useEffect } from 'react';
import { useLocation, Link, useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { User, ShoppingBag, Heart, ShieldAlert, Key, MapPin, Truck, RefreshCw, Calendar, CheckCircle2, Circle } from 'lucide-react';
import AuthModal from '../components/AuthModal';

export default function Profile() {
  const { 
    currentUser, 
    orders, 
    updateOrderStatus, 
    wishlist, 
    products, 
    toggleWishlist,
    addToCart
  } = useApp();
  
  const location = useLocation();
  const navigate = useNavigate();
  const [isAuthOpen, setIsAuthOpen] = useState(false);

  // Read tab parameter from URL, default to 'profile'
  const queryParams = new URLSearchParams(location.search);
  const initialTab = queryParams.get('tab') || 'profile';
  const [activeTab, setActiveTab] = useState(initialTab);

  // Keep state in sync with URL
  useEffect(() => {
    setActiveTab(initialTab);
  }, [initialTab]);

  // Selected Order for tracking stepper details
  const [selectedTrackOrderId, setSelectedTrackOrderId] = useState('');

  // Password reset mock states
  const [oldPassword, setOldPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [passwordSuccess, setPasswordSuccess] = useState('');

  const handlePasswordReset = (e) => {
    e.preventDefault();
    setPasswordSuccess('');
    if (!oldPassword || !newPassword) return;
    
    // Simulate reset
    setPasswordSuccess('Password updated successfully!');
    setOldPassword('');
    setNewPassword('');
    setTimeout(() => setPasswordSuccess(''), 3000);
  };

  if (!currentUser) {
    return (
      <div className="max-w-md mx-auto px-6 py-16 text-center space-y-6 bg-white dark:bg-slate-800 border border-gray-100 dark:border-slate-700/50 rounded-2xl shadow-xl mt-12 mb-16">
        <div className="inline-flex p-3 bg-amber-50 dark:bg-amber-950/20 text-amber-500 rounded-full">
          <ShieldAlert size={40} />
        </div>
        <div className="space-y-2">
          <h1 className="text-xl font-bold font-outfit text-gray-900 dark:text-white">Authentication Required</h1>
          <p className="text-sm text-gray-550 dark:text-slate-400">
            Please sign in to access your profile account details, order history, and wishlist.
          </p>
        </div>
        <div className="pt-4 flex gap-3 justify-center">
          <button
            onClick={() => setIsAuthOpen(true)}
            className="px-6 py-2.5 bg-flipkart-blue hover:bg-blue-600 text-white rounded-xl text-sm font-bold shadow-md shadow-blue-500/10 cursor-pointer"
          >
            Sign In Now
          </button>
          <Link
            to="/"
            className="px-6 py-2.5 bg-gray-100 hover:bg-gray-200 dark:bg-slate-700 dark:hover:bg-slate-650 text-gray-750 dark:text-slate-200 rounded-xl text-sm font-bold"
          >
            Back to Home
          </Link>
        </div>

        {/* Auth modal portal */}
        <AuthModal isOpen={isAuthOpen} onClose={() => setIsAuthOpen(false)} />
      </div>
    );
  }

  // Filter orders matching logged-in user email/id
  const userOrders = orders.filter(o => o.userId === currentUser.id || o.email === currentUser.email);

  // Filter products matching wishlist
  const wishlistedProducts = products.filter(p => wishlist.includes(p.id));

  // Stepper helper calculation
  const getStepperStep = (status) => {
    switch (status) {
      case 'Pending': return 1;
      case 'Shipped': return 2;
      case 'Delivered': return 4;
      case 'Cancelled': return 0;
      default: return 1;
    }
  };

  const handleCancelOrder = (orderId) => {
    updateOrderStatus(orderId, 'Cancelled');
  };

  const handleQuickAddFromWishlist = (product) => {
    const defaultColor = product.colors && product.colors.length > 0 ? product.colors[0] : "";
    const defaultSize = product.sizes && product.sizes.length > 0 ? product.sizes[0] : "";
    addToCart(product, 1, defaultColor, defaultSize);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 lg:px-6 py-8 bg-gray-50 dark:bg-slate-900 min-h-screen">
      
      {/* Page Layout */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
        
        {/* Left Column Tabs Sidebar */}
        <div className="bg-white dark:bg-slate-800 border border-gray-100 dark:border-slate-700/50 rounded-2xl p-6 shadow-sm space-y-6 h-fit md:sticky md:top-24">
          <div className="flex items-center gap-3 border-b border-gray-100 dark:border-slate-700 pb-4">
            <div className="p-2 bg-flipkart-blue/10 text-flipkart-blue dark:bg-blue-500/10 dark:text-blue-400 rounded-full">
              <User size={24} />
            </div>
            <div className="min-w-0">
              <h2 className="font-extrabold text-sm truncate text-gray-900 dark:text-white leading-tight">{currentUser.name}</h2>
              <span className="text-[10px] text-gray-400 font-bold uppercase tracking-wider">{currentUser.role} Account</span>
            </div>
          </div>

          <div className="flex flex-col gap-1.5 text-xs font-bold text-gray-700 dark:text-slate-300">
            <button
              onClick={() => { setActiveTab('profile'); navigate('/profile?tab=profile'); }}
              className={`flex items-center gap-2.5 py-2 px-3.5 rounded-xl border text-left cursor-pointer transition ${
                activeTab === 'profile'
                  ? "bg-flipkart-blue/5 border-flipkart-blue/40 text-flipkart-blue dark:bg-blue-500/5 dark:border-blue-500/40 dark:text-blue-405"
                  : "border-transparent hover:bg-gray-50 dark:hover:bg-slate-750"
              }`}
            >
              <User size={16} /> Personal Info
            </button>

            <button
              onClick={() => { setActiveTab('orders'); navigate('/profile?tab=orders'); }}
              className={`flex items-center gap-2.5 py-2 px-3.5 rounded-xl border text-left cursor-pointer transition ${
                activeTab === 'orders'
                  ? "bg-flipkart-blue/5 border-flipkart-blue/40 text-flipkart-blue dark:bg-blue-500/5 dark:border-blue-500/40 dark:text-blue-405"
                  : "border-transparent hover:bg-gray-50 dark:hover:bg-slate-750"
              }`}
            >
              <ShoppingBag size={16} /> My Orders ({userOrders.length})
            </button>

            <button
              onClick={() => { setActiveTab('wishlist'); navigate('/profile?tab=wishlist'); }}
              className={`flex items-center gap-2.5 py-2 px-3.5 rounded-xl border text-left cursor-pointer transition ${
                activeTab === 'wishlist'
                  ? "bg-flipkart-blue/5 border-flipkart-blue/40 text-flipkart-blue dark:bg-blue-500/5 dark:border-blue-500/40 dark:text-blue-405"
                  : "border-transparent hover:bg-gray-50 dark:hover:bg-slate-750"
              }`}
            >
              <Heart size={16} /> My Wishlist ({wishlist.length})
            </button>
          </div>
        </div>

        {/* Right Column Content Panel */}
        <div className="md:col-span-3">
          
          {/* ================= TAB 1: PERSONAL INFO ================= */}
          {activeTab === 'profile' && (
            <div className="bg-white dark:bg-slate-800 border border-gray-100 dark:border-slate-700/50 rounded-2xl p-6 md:p-8 shadow-sm space-y-8">
              
              {/* Account summary details */}
              <div className="space-y-4">
                <h3 className="text-base font-bold font-outfit text-gray-900 dark:text-white border-b border-gray-150 dark:border-slate-700 pb-3 flex items-center gap-2">
                  <User size={18} className="text-flipkart-blue" />
                  Personal Information
                </h3>
                
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 text-xs font-semibold text-gray-650 dark:text-slate-350">
                  <div className="space-y-1">
                    <span className="text-[10px] text-gray-400 font-bold uppercase tracking-wider">Full Name</span>
                    <p className="text-sm font-bold text-gray-900 dark:text-white">{currentUser.name}</p>
                  </div>
                  <div className="space-y-1">
                    <span className="text-[10px] text-gray-400 font-bold uppercase tracking-wider">Email Address</span>
                    <p className="text-sm font-bold text-gray-900 dark:text-white">{currentUser.email}</p>
                  </div>
                  <div className="space-y-1">
                    <span className="text-[10px] text-gray-400 font-bold uppercase tracking-wider">Account Role</span>
                    <p className="text-sm font-bold text-gray-900 dark:text-white capitalize">{currentUser.role}</p>
                  </div>
                  <div className="space-y-1">
                    <span className="text-[10px] text-gray-400 font-bold uppercase tracking-wider">Joined Date</span>
                    <p className="text-sm font-bold text-gray-900 dark:text-white flex items-center gap-1.5">
                      <Calendar size={14} className="text-gray-400" />
                      {currentUser.joinedAt}
                    </p>
                  </div>
                </div>
              </div>

              {/* Password update settings */}
              <div className="space-y-4 pt-4 border-t border-gray-100 dark:border-slate-700">
                <h3 className="text-base font-bold font-outfit text-gray-900 dark:text-white pb-1 flex items-center gap-2">
                  <Key size={18} className="text-amazon-orange" />
                  Update Password
                </h3>
                
                {passwordSuccess && (
                  <p className="text-xs font-bold text-emerald-600 bg-emerald-50 dark:bg-emerald-950/20 dark:text-emerald-400 p-2.5 rounded-lg border border-emerald-100 dark:border-emerald-900/30">
                    {passwordSuccess}
                  </p>
                )}

                <form onSubmit={handlePasswordReset} className="max-w-md space-y-4 text-xs font-semibold text-gray-700 dark:text-slate-350">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block mb-1">Current Password</label>
                      <input
                        type="password"
                        required
                        value={oldPassword}
                        onChange={(e) => setOldPassword(e.target.value)}
                        placeholder="••••••••"
                        className="w-full px-4 py-2 bg-gray-50 border border-gray-200 dark:bg-slate-900 dark:border-slate-700 dark:text-white rounded-xl focus:outline-none focus:ring-2 focus:ring-amazon-orange/50"
                      />
                    </div>
                    <div>
                      <label className="block mb-1">New Password</label>
                      <input
                        type="password"
                        required
                        value={newPassword}
                        onChange={(e) => setNewPassword(e.target.value)}
                        placeholder="••••••••"
                        className="w-full px-4 py-2 bg-gray-50 border border-gray-200 dark:bg-slate-900 dark:border-slate-700 dark:text-white rounded-xl focus:outline-none focus:ring-2 focus:ring-amazon-orange/50"
                      />
                    </div>
                  </div>

                  <button
                    type="submit"
                    className="px-5 py-2.5 bg-amazon-orange hover:bg-orange-600 text-white rounded-xl font-bold text-xs shadow-md shadow-orange-500/10 cursor-pointer"
                  >
                    Save Password Changes
                  </button>
                </form>
              </div>

            </div>
          )}

          {/* ================= TAB 2: MY ORDERS & TRACKING ================= */}
          {activeTab === 'orders' && (
            <div className="space-y-6">
              
              {/* Order Stepper Tracker Detail Pane (If selected) */}
              {selectedTrackOrderId && (() => {
                const trOrder = orders.find(o => o.id === selectedTrackOrderId);
                if (!trOrder) return null;
                const activeStep = getStepperStep(trOrder.status);
                
                return (
                  <div className="bg-white dark:bg-slate-800 border border-flipkart-blue/25 dark:border-blue-500/20 rounded-2xl p-6 shadow-md space-y-6">
                    <div className="flex items-center justify-between border-b border-gray-100 dark:border-slate-700 pb-3">
                      <div>
                        <h3 className="font-extrabold text-sm text-gray-900 dark:text-white font-outfit uppercase tracking-wider">
                          Live Package Tracker
                        </h3>
                        <span className="text-[10px] text-gray-400">ORDER {trOrder.id} • {trOrder.items.reduce((s, i) => s + i.quantity, 0)} Items</span>
                      </div>
                      
                      <button
                        onClick={() => setSelectedTrackOrderId('')}
                        className="text-xs font-bold text-gray-400 hover:text-gray-650 dark:hover:text-slate-200"
                      >
                        Minimize Tracker
                      </button>
                    </div>

                    {trOrder.status === 'Cancelled' ? (
                      <div className="p-4 bg-red-50 dark:bg-red-900/10 text-red-650 dark:text-red-400 rounded-xl text-center font-bold text-xs">
                        This order has been cancelled and refunded.
                      </div>
                    ) : (
                      /* 4-Step Stepper Component */
                      <div className="grid grid-cols-4 relative items-center justify-center pt-4">
                        {/* Connecting track line */}
                        <div className="absolute left-[12.5%] right-[12.5%] h-1 bg-gray-100 dark:bg-slate-700 top-1/2 -translate-y-4" />
                        <div 
                          className="absolute left-[12.5%] h-1 bg-emerald-500 top-1/2 -translate-y-4 transition-all duration-500" 
                          style={{ width: activeStep === 1 ? '0%' : activeStep === 2 ? '37.5%' : '75%' }}
                        />

                        {/* Step 1: Placed */}
                        <div className="flex flex-col items-center text-center space-y-2 relative z-10 text-[10px]">
                          <div className={`p-1.5 rounded-full ${activeStep >= 1 ? "bg-emerald-500 text-white" : "bg-gray-250 dark:bg-slate-700 text-gray-400"}`}>
                            {activeStep >= 1 ? <CheckCircle2 size={16} /> : <Circle size={16} />}
                          </div>
                          <span className="font-bold text-gray-800 dark:text-slate-200">Ordered</span>
                          <span className="text-[9px] text-gray-400 font-semibold">{new Date(trOrder.date).toLocaleDateString()}</span>
                        </div>

                        {/* Step 2: Shipped */}
                        <div className="flex flex-col items-center text-center space-y-2 relative z-10 text-[10px]">
                          <div className={`p-1.5 rounded-full ${activeStep >= 2 ? "bg-emerald-500 text-white" : "bg-gray-250 dark:bg-slate-700 text-gray-400"}`}>
                            {activeStep >= 2 ? <CheckCircle2 size={16} /> : <Circle size={16} />}
                          </div>
                          <span className="font-bold text-gray-800 dark:text-slate-200">Shipped</span>
                          <span className="text-[9px] text-gray-450 font-semibold">{activeStep >= 2 ? "Package Dispatched" : "Awaiting Carrier"}</span>
                        </div>

                        {/* Step 3: Out for Delivery */}
                        <div className="flex flex-col items-center text-center space-y-2 relative z-10 text-[10px]">
                          <div className={`p-1.5 rounded-full ${activeStep >= 3 ? "bg-emerald-500 text-white" : "bg-gray-250 dark:bg-slate-700 text-gray-400"}`}>
                            {activeStep >= 3 ? <CheckCircle2 size={16} /> : <Circle size={16} />}
                          </div>
                          <span className="font-bold text-gray-800 dark:text-slate-200">Out for Delivery</span>
                          <span className="text-[9px] text-gray-450 font-semibold">{activeStep >= 3 ? "On Courier Van" : "Nearest Hub"}</span>
                        </div>

                        {/* Step 4: Delivered */}
                        <div className="flex flex-col items-center text-center space-y-2 relative z-10 text-[10px]">
                          <div className={`p-1.5 rounded-full ${activeStep >= 4 ? "bg-emerald-500 text-white" : "bg-gray-250 dark:bg-slate-700 text-gray-400"}`}>
                            {activeStep >= 4 ? <CheckCircle2 size={16} /> : <Circle size={16} />}
                          </div>
                          <span className="font-bold text-gray-800 dark:text-slate-200">Delivered</span>
                          <span className="text-[9px] text-gray-450 font-semibold">{activeStep >= 4 ? "Signed & Handed" : "Estimated 3 Days"}</span>
                        </div>
                      </div>
                    )}
                  </div>
                );
              })()}

              {/* List of Orders */}
              <div className="bg-white dark:bg-slate-800 border border-gray-100 dark:border-slate-700/50 rounded-2xl p-6 md:p-8 shadow-sm space-y-4">
                <h3 className="text-base font-bold font-outfit text-gray-900 dark:text-white border-b border-gray-150 dark:border-slate-700 pb-3 flex items-center gap-2">
                  <ShoppingBag size={18} className="text-flipkart-blue" />
                  Order Purchase History
                </h3>

                {userOrders.length > 0 ? (
                  <div className="space-y-6">
                    {userOrders.map(order => (
                      <div 
                        key={order.id}
                        className="border border-gray-150 dark:border-slate-700 rounded-2xl p-4 md:p-5 flex flex-col md:flex-row md:items-center justify-between gap-4 hover:border-gray-300 transition"
                      >
                        {/* Order Header / Details */}
                        <div className="space-y-3 flex-1">
                          <div className="flex flex-wrap items-center gap-3 text-xs font-bold">
                            <span className="text-gray-900 dark:text-white font-black">{order.id}</span>
                            <span className="text-gray-400">{new Date(order.date).toLocaleDateString()}</span>
                            
                            {/* Status badge */}
                            <span className={`px-2 py-0.5 rounded-lg text-[10px] uppercase font-extrabold ${
                              order.status === 'Delivered' 
                                ? "bg-emerald-50 text-emerald-600 dark:bg-emerald-950/20 dark:text-emerald-450" 
                                : order.status === 'Shipped' 
                                ? "bg-blue-50 text-blue-600 dark:bg-blue-950/20 dark:text-blue-450"
                                : order.status === 'Cancelled'
                                ? "bg-red-50 text-red-600 dark:bg-red-950/20 dark:text-red-450"
                                : "bg-amber-50 text-amber-600 dark:bg-amber-950/20 dark:text-amber-450"
                            }`}>
                              {order.status}
                            </span>
                          </div>

                          {/* Items thumbnails list */}
                          <div className="flex flex-wrap gap-2 pt-1">
                            {order.items.map((it, i) => (
                              <div key={i} className="flex items-center gap-2 bg-gray-50 dark:bg-slate-900 p-1.5 rounded-lg border border-gray-100 dark:border-slate-700">
                                <img 
                                  src={it.product.imageUrl} 
                                  alt={it.product.name} 
                                  className="w-8 h-8 object-cover rounded-md"
                                />
                                <span className="text-[10px] text-gray-500 font-semibold">{it.product.name.slice(0, 18)}... (x{it.quantity})</span>
                              </div>
                            ))}
                          </div>
                        </div>

                        {/* Prices & Actions */}
                        <div className="flex flex-row md:flex-col md:items-end justify-between items-center gap-3 md:border-l md:border-gray-100 md:dark:border-slate-700 md:pl-6 min-w-[120px]">
                          <div className="text-left md:text-right">
                            <span className="text-xs text-gray-450 font-bold">Total Bill</span>
                            <p className="text-base font-extrabold text-gray-900 dark:text-white">${order.total.toFixed(2)}</p>
                          </div>
                          
                          <div className="flex gap-2">
                            {/* Cancel Button */}
                            {order.status === 'Pending' && (
                              <button
                                onClick={() => handleCancelOrder(order.id)}
                                className="px-2.5 py-1.5 bg-red-50 hover:bg-red-100 text-red-650 dark:bg-red-950/20 dark:text-red-400 dark:hover:bg-red-950/40 border border-transparent rounded-lg text-xs font-bold transition cursor-pointer"
                              >
                                Cancel
                              </button>
                            )}

                            {/* Track Button */}
                            {order.status !== 'Cancelled' && (
                              <button
                                onClick={() => {
                                  setSelectedTrackOrderId(order.id);
                                  window.scrollTo({ top: 0, behavior: 'smooth' });
                                }}
                                className="px-2.5 py-1.5 bg-flipkart-blue hover:bg-blue-600 text-white rounded-lg text-xs font-bold shadow-md shadow-blue-500/10 hover:shadow-lg transition cursor-pointer"
                              >
                                Track Package
                              </button>
                            )}
                          </div>
                        </div>

                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="text-center py-8 text-gray-500">
                    <p className="text-xs">No orders placed yet. Shop some items to see details!</p>
                  </div>
                )}
              </div>

            </div>
          )}

          {/* ================= TAB 3: MY WISHLIST ================= */}
          {activeTab === 'wishlist' && (
            <div className="bg-white dark:bg-slate-800 border border-gray-100 dark:border-slate-700/50 rounded-2xl p-6 md:p-8 shadow-sm space-y-4">
              <h3 className="text-base font-bold font-outfit text-gray-900 dark:text-white border-b border-gray-150 dark:border-slate-700 pb-3 flex items-center gap-2">
                <Heart size={18} className="text-red-500 fill-red-500" />
                My Wishlist Favorites
              </h3>

              {wishlistedProducts.length > 0 ? (
                <div className="grid grid-cols-1 min-[480px]:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6 pt-2">
                  {wishlistedProducts.map(product => (
                    <div key={product.id} className="relative group border border-gray-150 dark:border-slate-700 rounded-2xl overflow-hidden flex flex-col justify-between">
                      {/* Product Thumbnail */}
                      <div className="aspect-square bg-gray-50 dark:bg-slate-900 overflow-hidden relative border-b border-gray-100 dark:border-slate-750">
                        <img src={product.imageUrl} alt={product.name} className="w-full h-full object-cover transform group-hover:scale-103 transition" />
                        
                        {/* Remove Heart Toggle */}
                        <button
                          onClick={() => toggleWishlist(product.id)}
                          className="absolute top-2 right-2 p-1.5 rounded-full bg-white/80 dark:bg-slate-800/80 shadow text-red-500 cursor-pointer"
                        >
                          <Heart size={14} className="fill-red-500" />
                        </button>
                      </div>

                      {/* Summary info */}
                      <div className="p-4 space-y-2">
                        <h4 className="text-xs font-bold text-gray-900 dark:text-white line-clamp-1">{product.name}</h4>
                        <div className="flex justify-between items-center">
                          <span className="text-sm font-extrabold text-gray-900 dark:text-white">${product.price.toFixed(2)}</span>
                          <button
                            onClick={() => handleQuickAddFromWishlist(product)}
                            className="px-2 py-1 bg-flipkart-blue hover:bg-blue-600 text-white rounded-lg text-[10px] font-bold shadow-md shadow-blue-500/10 cursor-pointer"
                          >
                            Add to Cart
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-12 text-gray-550 dark:text-slate-400 space-y-2">
                  <p className="text-xs">Your wishlist is currently empty.</p>
                  <Link to="/search" className="text-xs text-flipkart-blue hover:underline font-bold dark:text-blue-400">Browse and add items to favorites</Link>
                </div>
              )}
            </div>
          )}

        </div>

      </div>

    </div>
  );
}
