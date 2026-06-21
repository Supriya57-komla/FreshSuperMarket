import React, { useState } from 'react';
import { useLocation, Link, useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { CreditCard, Truck, AlertCircle, ShoppingBag, CheckCircle, RefreshCw, ChevronRight } from 'lucide-react';

export default function Checkout() {
  const { cart, placeOrder } = useApp();
  const location = useLocation();
  const navigate = useNavigate();

  // Retrieve discount from Cart page state
  const discountAmount = location.state?.discountAmount || 0;

  // Checkout Steps: 1 = Shipping, 2 = Payment, 3 = Success
  const [step, setStep] = useState(1);
  const [isProcessing, setIsProcessing] = useState(false);
  const [placedOrderId, setPlacedOrderId] = useState('');

  // Shipping form fields
  const [fullName, setFullName] = useState('');
  const [address, setAddress] = useState('');
  const [city, setCity] = useState('');
  const [stateName, setStateName] = useState('');
  const [zipCode, setZipCode] = useState('');
  const [country, setCountry] = useState('USA');
  const [shippingError, setShippingError] = useState('');

  // Payment form fields
  const [paymentMethod, setPaymentMethod] = useState('Credit Card');
  const [cardNumber, setCardNumber] = useState('');
  const [cardExpiry, setCardExpiry] = useState('');
  const [cardCvv, setCardCvv] = useState('');
  const [paymentError, setPaymentError] = useState('');

  // Price calculations
  const subtotal = cart.reduce((sum, item) => sum + (item.product.price * item.quantity), 0);
  const shippingFee = subtotal > 99 ? 0 : 9.99;
  const total = Number((subtotal + shippingFee - discountAmount).toFixed(2));

  const handleShippingSubmit = (e) => {
    e.preventDefault();
    setShippingError('');
    if (!fullName || !address || !city || !stateName || !zipCode) {
      setShippingError('Please fill in all shipping fields.');
      return;
    }
    setStep(2);
  };

  const handlePlaceOrder = (e) => {
    e.preventDefault();
    setPaymentError('');

    if (paymentMethod === 'Credit Card') {
      if (!cardNumber || !cardExpiry || !cardCvv) {
        setPaymentError('Please enter your card details.');
        return;
      }
    }

    // Process order simulation
    setIsProcessing(true);
    setTimeout(() => {
      const shippingAddress = { fullName, address, city, state: stateName, zipCode, country };
      const res = placeOrder(shippingAddress, paymentMethod, discountAmount);
      
      setIsProcessing(false);
      if (res.success) {
        setPlacedOrderId(res.orderId);
        setStep(3);
      } else {
        setPaymentError(res.message);
      }
    }, 1800); // Premium loader simulation
  };

  // Step 3: Success Component
  if (step === 3) {
    return (
      <div className="max-w-md mx-auto px-6 py-16 text-center space-y-6 bg-white dark:bg-slate-800 border border-gray-100 dark:border-slate-700/50 rounded-2xl shadow-xl mt-12 mb-16">
        <div className="inline-flex p-3 bg-emerald-50 dark:bg-emerald-950/20 text-emerald-500 rounded-full animate-bounce">
          <CheckCircle size={56} className="fill-emerald-500/10" />
        </div>
        <div className="space-y-2">
          <h1 className="text-2xl font-black font-outfit text-gray-900 dark:text-white">Order Placed Successfully!</h1>
          <p className="text-sm text-gray-500 dark:text-slate-400">
            Thank you for your purchase. Your payment was verified and processed securely.
          </p>
        </div>

        <div className="p-4 bg-gray-50 dark:bg-slate-900/60 border border-gray-100 dark:border-slate-700/50 rounded-xl space-y-2 text-left text-xs font-semibold">
          <div className="flex justify-between">
            <span className="text-gray-400">Order ID:</span>
            <span className="text-gray-900 dark:text-white font-extrabold">{placedOrderId}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-gray-400">Estimated Delivery:</span>
            <span className="text-gray-900 dark:text-white font-bold">3-5 Business Days</span>
          </div>
          <div className="flex justify-between">
            <span className="text-gray-400">Total Paid:</span>
            <span className="text-gray-900 dark:text-white font-black">${total.toFixed(2)}</span>
          </div>
        </div>

        <div className="pt-4 flex flex-col gap-3">
          <Link
            to="/profile?tab=orders"
            className="w-full py-3 bg-flipkart-blue hover:bg-blue-600 text-white font-bold rounded-xl text-sm shadow-lg shadow-blue-500/10 transition"
          >
            Track Your Order
          </Link>
          <Link
            to="/search"
            className="w-full py-3 bg-gray-100 hover:bg-gray-200 dark:bg-slate-700 dark:hover:bg-slate-650 text-gray-750 dark:text-slate-200 font-bold rounded-xl text-sm transition"
          >
            Continue Shopping
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 lg:px-6 py-8 bg-gray-50 dark:bg-slate-900 min-h-screen">
      
      {/* Stepper Header */}
      <div className="mb-8 flex items-center justify-center gap-4 text-xs font-bold uppercase tracking-wider text-gray-400">
        <span className={`${step === 1 ? "text-flipkart-blue dark:text-blue-400 font-extrabold" : "text-gray-500"}`}>1. Shipping Info</span>
        <ChevronRight size={14} />
        <span className={`${step === 2 ? "text-flipkart-blue dark:text-blue-400 font-extrabold" : "text-gray-450"}`}>2. Payment Setup</span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
        
        {/* Left Side: Step Forms */}
        <div className="lg:col-span-2">
          
          {/* STEP 1: SHIPPING ADDRESS */}
          {step === 1 && (
            <div className="bg-white dark:bg-slate-800 border border-gray-100 dark:border-slate-700/50 rounded-2xl p-6 md:p-8 shadow-sm space-y-6">
              <h2 className="text-lg font-bold font-outfit text-gray-900 dark:text-white flex items-center gap-2 border-b border-gray-100 dark:border-slate-700 pb-3">
                <Truck className="text-flipkart-blue" size={20} />
                Shipping Information
              </h2>

              {shippingError && (
                <div className="flex items-center gap-2 p-3 text-sm bg-red-50 dark:bg-red-900/20 text-red-650 dark:text-red-400 rounded-xl border border-red-100 dark:border-red-900/30">
                  <AlertCircle size={16} />
                  <span>{shippingError}</span>
                </div>
              )}

              <form onSubmit={handleShippingSubmit} className="space-y-4 text-xs font-semibold text-gray-700 dark:text-slate-350">
                <div>
                  <label className="block text-gray-700 dark:text-slate-300 mb-1">Full Name</label>
                  <input
                    type="text"
                    required
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="John Customer"
                    className="w-full px-4 py-2.5 bg-gray-50 border border-gray-200 dark:bg-slate-900 dark:border-slate-700 dark:text-white rounded-xl focus:outline-none focus:ring-2 focus:ring-flipkart-blue/50"
                  />
                </div>

                <div>
                  <label className="block text-gray-700 dark:text-slate-300 mb-1">Street Address</label>
                  <input
                    type="text"
                    required
                    value={address}
                    onChange={(e) => setAddress(e.target.value)}
                    placeholder="128 Web Developer Lane"
                    className="w-full px-4 py-2.5 bg-gray-50 border border-gray-200 dark:bg-slate-900 dark:border-slate-700 dark:text-white rounded-xl focus:outline-none focus:ring-2 focus:ring-flipkart-blue/50"
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-gray-700 dark:text-slate-300 mb-1">City</label>
                    <input
                      type="text"
                      required
                      value={city}
                      onChange={(e) => setCity(e.target.value)}
                      placeholder="San Francisco"
                      className="w-full px-4 py-2.5 bg-gray-50 border border-gray-200 dark:bg-slate-900 dark:border-slate-700 dark:text-white rounded-xl focus:outline-none focus:ring-2 focus:ring-flipkart-blue/50"
                    />
                  </div>
                  <div>
                    <label className="block text-gray-700 dark:text-slate-300 mb-1">State / Province</label>
                    <input
                      type="text"
                      required
                      value={stateName}
                      onChange={(e) => setStateName(e.target.value)}
                      placeholder="CA"
                      className="w-full px-4 py-2.5 bg-gray-50 border border-gray-200 dark:bg-slate-900 dark:border-slate-700 dark:text-white rounded-xl focus:outline-none focus:ring-2 focus:ring-flipkart-blue/50"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-gray-700 dark:text-slate-300 mb-1">ZIP / Postal Code</label>
                    <input
                      type="text"
                      required
                      value={zipCode}
                      onChange={(e) => setZipCode(e.target.value)}
                      placeholder="94103"
                      className="w-full px-4 py-2.5 bg-gray-50 border border-gray-200 dark:bg-slate-900 dark:border-slate-700 dark:text-white rounded-xl focus:outline-none focus:ring-2 focus:ring-flipkart-blue/50"
                    />
                  </div>
                  <div>
                    <label className="block text-gray-700 dark:text-slate-300 mb-1">Country</label>
                    <select
                      value={country}
                      onChange={(e) => setCountry(e.target.value)}
                      className="w-full px-4 py-2.5 bg-gray-50 border border-gray-200 dark:bg-slate-900 dark:border-slate-700 dark:text-white rounded-xl focus:outline-none focus:ring-2 focus:ring-flipkart-blue/50 cursor-pointer"
                    >
                      <option>USA</option>
                      <option>Canada</option>
                      <option>United Kingdom</option>
                      <option>India</option>
                      <option>Germany</option>
                    </select>
                  </div>
                </div>

                <button
                  type="submit"
                  className="w-full py-3 bg-flipkart-blue hover:bg-blue-600 text-white font-bold rounded-xl text-sm shadow-md shadow-blue-500/10 active:scale-98 transition flex items-center justify-center gap-1.5 cursor-pointer"
                >
                  Continue to Payment
                  <ChevronRight size={16} />
                </button>
              </form>
            </div>
          )}

          {/* STEP 2: PAYMENT SETUP */}
          {step === 2 && (
            <div className="bg-white dark:bg-slate-800 border border-gray-100 dark:border-slate-700/50 rounded-2xl p-6 md:p-8 shadow-sm space-y-6">
              <h2 className="text-lg font-bold font-outfit text-gray-900 dark:text-white flex items-center gap-2 border-b border-gray-100 dark:border-slate-700 pb-3">
                <CreditCard className="text-flipkart-blue" size={20} />
                Payment Method
              </h2>

              {paymentError && (
                <div className="flex items-center gap-2 p-3 text-sm bg-red-50 dark:bg-red-900/20 text-red-650 dark:text-red-400 rounded-xl border border-red-100 dark:border-red-900/30">
                  <AlertCircle size={16} />
                  <span>{paymentError}</span>
                </div>
              )}

              {/* Payment Methods Tabs */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-xs font-bold text-gray-700 dark:text-slate-350">
                {['Credit Card', 'PayPal', 'Google Pay', 'Cash on Delivery'].map((method) => (
                  <button
                    key={method}
                    type="button"
                    onClick={() => setPaymentMethod(method)}
                    className={`py-3 px-2 rounded-xl border transition cursor-pointer text-center ${
                      paymentMethod === method
                        ? "bg-flipkart-blue/5 border-flipkart-blue text-flipkart-blue dark:bg-blue-500/5 dark:border-blue-500 dark:text-blue-450"
                        : "bg-white dark:bg-slate-800 border-gray-250 dark:border-slate-700 hover:bg-gray-50"
                    }`}
                  >
                    {method}
                  </button>
                ))}
              </div>

              <form onSubmit={handlePlaceOrder} className="space-y-4 text-xs font-semibold text-gray-700 dark:text-slate-300">
                {paymentMethod === 'Credit Card' ? (
                  <div className="space-y-4">
                    <div>
                      <label className="block mb-1">Cardholder Name</label>
                      <input
                        type="text"
                        required
                        defaultValue={fullName}
                        placeholder="John Customer"
                        className="w-full px-4 py-2.5 bg-gray-50 border border-gray-200 dark:bg-slate-900 dark:border-slate-700 dark:text-white rounded-xl focus:outline-none focus:ring-2 focus:ring-flipkart-blue/50"
                      />
                    </div>
                    <div>
                      <label className="block mb-1">Card Number</label>
                      <input
                        type="text"
                        required
                        value={cardNumber}
                        onChange={(e) => setCardNumber(e.target.value.replace(/\s?/g, '').replace(/(\d{4})/g, '$1 ').trim().slice(0, 19))}
                        placeholder="4111 2222 3333 4444"
                        className="w-full px-4 py-2.5 bg-gray-50 border border-gray-200 dark:bg-slate-900 dark:border-slate-700 dark:text-white rounded-xl focus:outline-none focus:ring-2 focus:ring-flipkart-blue/50"
                      />
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="block mb-1">Expiry Date</label>
                        <input
                          type="text"
                          required
                          value={cardExpiry}
                          onChange={(e) => setCardExpiry(e.target.value.replace(/\D/g, '').replace(/(\d{2})/, '$1/').slice(0, 5))}
                          placeholder="MM/YY"
                          className="w-full px-4 py-2.5 bg-gray-50 border border-gray-200 dark:bg-slate-900 dark:border-slate-700 dark:text-white rounded-xl focus:outline-none focus:ring-2 focus:ring-flipkart-blue/50"
                        />
                      </div>
                      <div>
                        <label className="block mb-1">CVV</label>
                        <input
                          type="password"
                          required
                          value={cardCvv}
                          onChange={(e) => setCardCvv(e.target.value.replace(/\D/g, '').slice(0, 3))}
                          placeholder="•••"
                          className="w-full px-4 py-2.5 bg-gray-50 border border-gray-200 dark:bg-slate-900 dark:border-slate-700 dark:text-white rounded-xl focus:outline-none focus:ring-2 focus:ring-flipkart-blue/50"
                        />
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="p-6 bg-gray-50 dark:bg-slate-900 text-center rounded-xl border border-gray-150 dark:border-slate-700/50">
                    <p className="text-gray-500 font-medium">
                      Redirecting to <span className="font-bold text-gray-900 dark:text-white">{paymentMethod}</span> sandbox portal upon placement.
                    </p>
                  </div>
                )}

                <div className="pt-4 flex gap-4">
                  <button
                    type="button"
                    onClick={() => setStep(1)}
                    disabled={isProcessing}
                    className="flex-1 py-3 bg-gray-100 hover:bg-gray-200 dark:bg-slate-700 dark:hover:bg-slate-650 text-gray-750 dark:text-slate-200 font-bold rounded-xl transition cursor-pointer"
                  >
                    Back to Shipping
                  </button>
                  
                  <button
                    type="submit"
                    disabled={isProcessing}
                    className="flex-2 py-3 bg-amazon-orange hover:bg-orange-600 disabled:bg-orange-400 text-white font-bold rounded-xl shadow-lg shadow-orange-500/10 active:scale-98 transition flex items-center justify-center gap-2 cursor-pointer"
                  >
                    {isProcessing ? (
                      <>
                        <RefreshCw size={16} className="animate-spin" />
                        Verifying Transaction...
                      </>
                    ) : (
                      `Place Order ($${total.toFixed(2)})`
                    )}
                  </button>
                </div>
              </form>
            </div>
          )}

        </div>

        {/* Right Side: Items summary */}
        <div className="bg-white dark:bg-slate-800 border border-gray-100 dark:border-slate-700/50 rounded-2xl p-6 shadow-sm space-y-6">
          <h3 className="text-sm font-bold text-gray-900 dark:text-white font-outfit uppercase tracking-wider border-b border-gray-100 dark:border-slate-700 pb-3 flex items-center gap-1.5">
            <ShoppingBag size={16} className="text-flipkart-blue" />
            In Your Package
          </h3>

          {/* Items checklist */}
          <div className="space-y-3 max-h-[200px] overflow-y-auto pr-1">
            {cart.map((item, idx) => (
              <div key={idx} className="flex gap-3 text-xs font-semibold">
                <img 
                  src={item.product.imageUrl} 
                  alt={item.product.name}
                  className="w-10 h-10 object-cover rounded-lg border border-gray-150 dark:border-slate-700" 
                />
                <div className="flex-1 min-w-0">
                  <p className="text-gray-900 dark:text-white font-bold truncate leading-tight">{item.product.name}</p>
                  <p className="text-gray-400 text-[10px]">Qty: {item.quantity} {item.selectedColor && `• ${item.selectedColor}`}</p>
                </div>
                <span className="text-gray-900 dark:text-white font-bold shrink-0">${(item.product.price * item.quantity).toFixed(2)}</span>
              </div>
            ))}
          </div>

          <hr className="border-gray-100 dark:border-slate-700" />

          {/* Totals */}
          <div className="space-y-2 text-xs font-bold text-gray-650 dark:text-slate-350">
            <div className="flex justify-between">
              <span>Items Subtotal</span>
              <span className="text-gray-900 dark:text-white">${subtotal.toFixed(2)}</span>
            </div>
            <div className="flex justify-between">
              <span>Shipping & Handling</span>
              <span>{shippingFee === 0 ? "FREE" : `$${shippingFee.toFixed(2)}`}</span>
            </div>
            {discountAmount > 0 && (
              <div className="flex justify-between text-emerald-600 dark:text-emerald-400 font-bold">
                <span>Applied Coupons</span>
                <span>-${discountAmount.toFixed(2)}</span>
              </div>
            )}
            <hr className="border-gray-100 dark:border-slate-700 my-1" />
            <div className="flex justify-between text-sm font-extrabold text-gray-900 dark:text-white">
              <span>Grand Total</span>
              <span className="text-base font-black">${total.toFixed(2)}</span>
            </div>
          </div>
        </div>

      </div>

    </div>
  );
}
