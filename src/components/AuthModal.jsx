import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { X, Mail, Lock, User, AlertCircle, Sparkles } from 'lucide-react';

export default function AuthModal({ isOpen, onClose }) {
  const { login, register } = useApp();
  const [isLogin, setIsLogin] = useState(true);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');

    if (!email || !password) {
      setError('Please fill in all fields');
      return;
    }

    if (!isLogin && !name) {
      setError('Please enter your name');
      return;
    }

    if (isLogin) {
      const res = login(email, password);
      if (res.success) {
        onClose();
        resetForm();
      } else {
        setError(res.message);
      }
    } else {
      const res = register(name, email, password);
      if (res.success) {
        onClose();
        resetForm();
      } else {
        setError(res.message);
      }
    }
  };

  const handleQuickLogin = (role) => {
    setError('');
    const res = role === 'admin' 
      ? login('admin@example.com', 'admin') 
      : login('user@example.com', 'password');
    
    if (res.success) {
      onClose();
      resetForm();
    }
  };

  const resetForm = () => {
    setName('');
    setEmail('');
    setPassword('');
    setError('');
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
      <div className="relative w-full max-w-md overflow-hidden bg-white rounded-2xl shadow-2xl dark:bg-slate-800 border border-gray-100 dark:border-slate-700 transition-all duration-300">
        
        {/* Brand Accent Bar */}
        <div className="h-2 bg-gradient-to-r from-amazon-orange via-flipkart-blue to-amazon-yellow" />
        
        {/* Close Button */}
        <button 
          onClick={onClose} 
          className="absolute top-4 right-4 p-1 rounded-full hover:bg-gray-100 dark:hover:bg-slate-700 text-gray-400 hover:text-gray-600 dark:hover:text-slate-200"
        >
          <X size={20} />
        </button>

        <div className="p-8">
          <div className="text-center mb-6">
            <h2 className="text-3xl font-bold font-outfit text-gray-900 dark:text-white mb-2">
              {isLogin ? 'Welcome Back' : 'Create Account'}
            </h2>
            <p className="text-sm text-gray-500 dark:text-slate-400">
              {isLogin ? 'Access your cart, tracking & wishlist' : 'Start your premium shopping journey'}
            </p>
          </div>

          {error && (
            <div className="flex items-center gap-2 p-3 mb-4 text-sm bg-red-50 dark:bg-red-900/30 text-red-600 dark:text-red-400 rounded-lg border border-red-100 dark:border-red-900/40">
              <AlertCircle size={16} className="shrink-0" />
              <span>{error}</span>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            {!isLogin && (
              <div>
                <label className="block text-sm font-semibold text-gray-700 dark:text-slate-300 mb-1">Full Name</label>
                <div className="relative">
                  <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-gray-400">
                    <User size={18} />
                  </span>
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="John Doe"
                    className="w-full pl-10 pr-4 py-2 text-sm bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-flipkart-blue/50 focus:border-flipkart-blue dark:bg-slate-900 dark:border-slate-700 dark:text-white"
                  />
                </div>
              </div>
            )}

            <div>
              <label className="block text-sm font-semibold text-gray-700 dark:text-slate-300 mb-1">Email Address</label>
              <div className="relative">
                <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-gray-400">
                  <Mail size={18} />
                </span>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="name@example.com"
                  className="w-full pl-10 pr-4 py-2 text-sm bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-flipkart-blue/50 focus:border-flipkart-blue dark:bg-slate-900 dark:border-slate-700 dark:text-white"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 dark:text-slate-300 mb-1">Password</label>
              <div className="relative">
                <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-gray-400">
                  <Lock size={18} />
                </span>
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full pl-10 pr-4 py-2 text-sm bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-flipkart-blue/50 focus:border-flipkart-blue dark:bg-slate-900 dark:border-slate-700 dark:text-white"
                />
              </div>
            </div>

            <button
              type="submit"
              className="w-full py-3 mt-2 font-semibold text-white bg-flipkart-blue hover:bg-blue-600 rounded-xl shadow-lg shadow-flipkart-blue/20 transition duration-200 text-sm"
            >
              {isLogin ? 'Sign In' : 'Sign Up'}
            </button>
          </form>

          <div className="mt-4 text-center">
            <button
              onClick={() => { setIsLogin(!isLogin); setError(''); }}
              className="text-sm font-medium text-flipkart-blue hover:underline dark:text-blue-400"
            >
              {isLogin ? "Don't have an account? Sign Up" : 'Already have an account? Sign In'}
            </button>
          </div>

          {/* Quick Login Section */}
          <div className="mt-6 pt-6 border-t border-gray-100 dark:border-slate-700">
            <div className="flex items-center justify-center gap-1 mb-3 text-xs font-semibold text-gray-400 dark:text-slate-500 uppercase tracking-wider">
              <Sparkles size={12} />
              <span>Quick Test Logins</span>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => handleQuickLogin('customer')}
                className="px-3 py-2 text-xs font-medium text-gray-700 bg-gray-100 hover:bg-gray-200 rounded-lg dark:bg-slate-700 dark:text-slate-200 dark:hover:bg-slate-650 transition duration-150"
              >
                Customer Account
              </button>
              <button
                type="button"
                onClick={() => handleQuickLogin('admin')}
                className="px-3 py-2 text-xs font-medium text-white bg-amazon-orange hover:bg-orange-600 rounded-lg shadow-md shadow-orange-500/10 transition duration-150"
              >
                Admin Account
              </button>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
