import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { Trash2, Plus, Minus, Ticket, ShoppingBag, ArrowRight, ShieldCheck, Tag } from 'lucide-react';
import AuthModal from '../components/AuthModal';

export default function Cart() {
  const { 
    cart, 
    updateCartQuantity, 
    removeFromCart, 
    currentUser, 
    validateCoupon 
  } = useApp();
  
  const navigate = useNavigate();

  // Coupon State
  const [couponCode, setCouponCode] = useState('');
  const [appliedCoupon, setAppliedCoupon] = useState(null);
  const [couponError, setCouponError] = useState('');
  const [couponSuccess, setCouponSuccess] = useState('');
  const [isAuthOpen, setIsAuthOpen] = useState(false);

  // Calculations
  const subtotal = cart.reduce((sum, item) => sum + (item.product.price * item.quantity), 0);
  const shippingFee = subtotal > 99 || subtotal === 0 ? 0 : 9.99;
  const discountAmount = appliedCoupon 
    ? Number(((subtotal * appliedCoupon.discountPercent) / 100).toFixed(2))
    : 0;
  const total = Number((subtotal + shippingFee - discountAmount).toFixed(2));

  const handleApplyCoupon = (e) => {
    e.preventDefault();
    setCouponError('');
    setCouponSuccess('');

    if (!couponCode.trim()) {
      setCouponError('Please enter a coupon code.');
      return;
    }

    const res = validateCoupon(couponCode.trim());
    if (res.valid) {
      setAppliedCoupon(res);
      setCouponSuccess(`Coupon "${couponCode.toUpperCase()}" applied! ${res.discountPercent}% off saved.`);
      setCouponCode('');
    } else {
      setCouponError(res.message);
      setAppliedCoupon(null);
    }
  };

  const handleRemoveCoupon = () => {
    setAppliedCoupon(null);
    setCouponSuccess('');
    setCouponError('');
  };

  const handleCheckout = () => {
    if (!currentUser) {
      // Force Login Modal
      setIsAuthOpen(true);
    } else {
      // Navigate to Checkout with discount details
      navigate('/checkout', { state: { discountAmount } });
    }
  };

  if (cart.length === 0) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-16 text-center space-y-6 dark:bg-slate-900 min-h-[70vh] flex flex-col items-center justify-center">
        <div className="p-4 bg-gray-100 dark:bg-slate-800 rounded-full text-gray-400">
          <ShoppingBag size={48} />
        </div>
        <div className="space-y-2">
          <h2 className="text-2xl font-bold font-outfit text-gray-900 dark:text-white">Your Shopping Cart is Empty</h2>
          <p className="text-sm text-gray-550 dark:text-slate-400 max-w-sm mx-auto">
            Before you can checkout, you must add some products to your shopping cart.
          </p>
        </div>
        <Link 
          to="/search" 
          className="px-6 py-2.5 bg-flipkart-blue hover:bg-blue-600 text-white rounded-xl text-sm font-bold shadow-md shadow-blue-500/10 inline-flex items-center gap-2"
        >
          Browse Products
          <ArrowRight size={16} />
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 lg:px-6 py-8 bg-gray-50 dark:bg-slate-900 min-h-screen">
      <h1 className="text-2xl font-bold font-outfit text-gray-900 dark:text-white mb-6">Shopping Cart</h1>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
        
        {/* Left Side: Items list */}
        <div className="lg:col-span-2 space-y-4">
          {cart.map((item, idx) => (
            <div 
              key={idx}
              className="bg-white dark:bg-slate-800 border border-gray-100 dark:border-slate-700/50 rounded-2xl p-4 flex gap-4 shadow-sm hover:shadow-md transition"
            >
              {/* Product Thumbnail */}
              <img 
                src={item.product.imageUrl} 
                alt={item.product.name}
                className="w-20 h-20 md:w-24 md:h-24 object-cover rounded-xl border border-gray-100 dark:border-slate-700"
              />

              {/* Product Details */}
              <div className="flex-1 flex flex-col justify-between">
                <div>
                  <div className="flex items-start justify-between gap-4">
                    <h3 className="text-sm md:text-base font-bold text-gray-900 dark:text-white line-clamp-2 leading-tight">
                      <Link to={`/product/${item.product.id}`} className="hover:text-flipkart-blue dark:hover:text-blue-400 transition">
                        {item.product.name}
                      </Link>
                    </h3>
                    
                    {/* Delete button */}
                    <button
                      onClick={() => removeFromCart(item.product.id, item.selectedColor, item.selectedSize)}
                      className="p-1 rounded-lg text-gray-400 hover:text-red-500 hover:bg-red-50 dark:hover:bg-red-950/20 transition cursor-pointer"
                      title="Remove Item"
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>

                  {/* Attributes */}
                  <div className="flex flex-wrap gap-x-4 gap-y-1 mt-1 text-[10px] uppercase font-bold text-gray-400">
                    <span>Category: {item.product.category}</span>
                    {item.selectedColor && <span>Color: {item.selectedColor}</span>}
                    {item.selectedSize && <span>Size: {item.selectedSize}</span>}
                  </div>
                </div>

                {/* Price and Adjusters */}
                <div className="flex items-center justify-between mt-3 pt-3 border-t border-gray-50 dark:border-slate-700/40">
                  <div className="flex items-center border border-gray-200 dark:border-slate-700 rounded-lg">
                    <button
                      onClick={() => updateCartQuantity(item.product.id, item.selectedColor, item.selectedSize, item.quantity - 1)}
                      className="p-1.5 hover:bg-gray-50 dark:hover:bg-slate-700 text-gray-550 rounded-l-lg transition"
                    >
                      <Minus size={12} />
                    </button>
                    <span className="px-3 text-xs font-bold text-gray-800 dark:text-slate-100">{item.quantity}</span>
                    <button
                      onClick={() => updateCartQuantity(item.product.id, item.selectedColor, item.selectedSize, item.quantity + 1)}
                      disabled={item.quantity >= item.product.stock}
                      className="p-1.5 hover:bg-gray-50 dark:hover:bg-slate-700 text-gray-550 rounded-r-lg transition disabled:opacity-30"
                    >
                      <Plus size={12} />
                    </button>
                  </div>

                  <span className="text-sm md:text-base font-extrabold text-gray-900 dark:text-white">
                    ${(item.product.price * item.quantity).toFixed(2)}
                  </span>
                </div>

              </div>

            </div>
          ))}
        </div>

        {/* Right Side: Price summary */}
        <div className="space-y-6">
          
          {/* Coupon Code Panel */}
          <div className="bg-white dark:bg-slate-800 border border-gray-100 dark:border-slate-700/50 rounded-2xl p-6 shadow-sm space-y-4">
            <h3 className="text-sm font-bold text-gray-900 dark:text-white font-outfit uppercase tracking-wider flex items-center gap-1.5">
              <Ticket size={16} className="text-amazon-orange" />
              Apply Coupon
            </h3>

            {couponSuccess && (
              <div className="flex items-center justify-between gap-2 p-2.5 bg-emerald-50 dark:bg-emerald-950/20 text-emerald-600 dark:text-emerald-400 text-xs font-bold rounded-lg border border-emerald-100 dark:border-emerald-900/30">
                <div className="flex items-center gap-1">
                  <Tag size={12} />
                  <span>{couponSuccess}</span>
                </div>
                <button onClick={handleRemoveCoupon} className="text-[10px] underline hover:no-underline font-extrabold">Remove</button>
              </div>
            )}

            {couponError && (
              <p className="text-xs text-red-500 bg-red-50 dark:bg-red-950/20 p-2 rounded-lg border border-red-100 dark:border-red-900/30 font-semibold">{couponError}</p>
            )}

            {!appliedCoupon && (
              <form onSubmit={handleApplyCoupon} className="flex gap-2 h-10">
                <input
                  type="text"
                  value={couponCode}
                  onChange={(e) => setCouponCode(e.target.value)}
                  placeholder="Promo Code (e.g. AMAZON20)"
                  className="flex-1 px-3 text-xs bg-gray-50 border border-gray-200 dark:bg-slate-900 dark:border-slate-700 dark:text-white rounded-xl focus:outline-none focus:ring-2 focus:ring-amazon-orange/50 uppercase font-semibold"
                />
                <button
                  type="submit"
                  className="px-4 bg-amazon-orange hover:bg-orange-600 text-white rounded-xl text-xs font-bold transition cursor-pointer"
                >
                  Apply
                </button>
              </form>
            )}

            <div className="text-[10px] text-gray-400 font-bold space-y-1">
              <p>💡 TRY THESE CODES:</p>
              <div className="flex flex-wrap gap-1.5 pt-1">
                <span className="px-2 py-0.5 bg-gray-100 dark:bg-slate-700 rounded-md">AMAZON20 (20% Off)</span>
                <span className="px-2 py-0.5 bg-gray-100 dark:bg-slate-700 rounded-md">WELCOME50 (50% Off)</span>
              </div>
            </div>
          </div>

          {/* Pricing breakdown summary */}
          <div className="bg-white dark:bg-slate-800 border border-gray-100 dark:border-slate-700/50 rounded-2xl p-6 shadow-sm space-y-4">
            <h3 className="text-sm font-bold text-gray-900 dark:text-white font-outfit uppercase tracking-wider border-b border-gray-100 dark:border-slate-700 pb-3">
              Order Summary
            </h3>

            <div className="space-y-2.5 text-xs text-gray-650 dark:text-slate-350 font-semibold">
              <div className="flex justify-between">
                <span>Subtotal</span>
                <span className="text-gray-900 dark:text-white font-bold">${subtotal.toFixed(2)}</span>
              </div>
              
              <div className="flex justify-between">
                <span>Shipping Fee</span>
                {shippingFee === 0 ? (
                  <span className="text-emerald-500 font-bold uppercase">Free</span>
                ) : (
                  <span className="text-gray-900 dark:text-white font-bold">${shippingFee.toFixed(2)}</span>
                )}
              </div>

              {discountAmount > 0 && (
                <div className="flex justify-between text-emerald-600 dark:text-emerald-400 font-bold">
                  <span>Coupon Discount</span>
                  <span>-${discountAmount.toFixed(2)}</span>
                </div>
              )}

              {shippingFee > 0 && (
                <p className="text-[10px] text-gray-400 pt-1">
                  💡 Add <span className="font-bold text-amazon-orange">${(100 - subtotal).toFixed(2)}</span> more to qualify for FREE shipping!
                </p>
              )}

              <hr className="border-gray-100 dark:border-slate-700 my-2" />

              <div className="flex justify-between text-sm font-extrabold text-gray-900 dark:text-white">
                <span>Estimated Total</span>
                <span className="text-lg font-black">${total.toFixed(2)}</span>
              </div>
            </div>

            {/* Checkout CTA */}
            <button
              onClick={handleCheckout}
              className="w-full py-3 bg-flipkart-blue hover:bg-blue-600 text-white font-bold rounded-xl shadow-lg shadow-blue-500/10 hover:shadow-xl hover:shadow-blue-500/20 active:scale-98 transition flex items-center justify-center gap-1.5 text-sm cursor-pointer"
            >
              Proceed to Checkout
              <ArrowRight size={16} />
            </button>

            {/* Secure tags */}
            <div className="pt-2 flex items-center justify-center gap-1.5 text-[10px] text-gray-400 font-bold uppercase tracking-wider">
              <ShieldCheck size={14} className="text-emerald-500" />
              <span>100% Secure Transaction</span>
            </div>

          </div>

        </div>

      </div>

      {/* Auth Modal Portal for guest checkout */}
      <AuthModal isOpen={isAuthOpen} onClose={() => setIsAuthOpen(false)} />
    </div>
  );
}
