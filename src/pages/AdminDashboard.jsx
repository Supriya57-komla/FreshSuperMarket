import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { Link, useNavigate } from 'react-router-dom';
import { 
  BarChart, Bar, AreaChart, Area, PieChart, Pie, Cell, 
  XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer 
} from 'recharts';
import { 
  LayoutDashboard, ShoppingBag, ClipboardList, Users, DollarSign, 
  TrendingUp, AlertTriangle, Plus, Edit, Trash2, ShieldAlert, 
  Check, X, RefreshCw, Key, ShieldCheck, HelpCircle 
} from 'lucide-react';
import AuthModal from '../components/AuthModal';

export default function AdminDashboard() {
  const { 
    currentUser, 
    products, 
    orders, 
    users, 
    getAnalytics,
    addProduct,
    editProduct,
    deleteProduct,
    updateOrderStatus,
    toggleUserRole
  } = useApp();

  const navigate = useNavigate();
  const [isAuthOpen, setIsAuthOpen] = useState(false);
  
  // Dashboard Sub-panel tab state: 'analytics', 'products', 'orders', 'users'
  const [adminTab, setAdminTab] = useState('analytics');

  // Product CRUD Form Modal state
  const [isProductModalOpen, setIsProductModalOpen] = useState(false);
  const [editingProductId, setEditingProductId] = useState(null);
  const [productForm, setProductForm] = useState({
    name: '',
    description: '',
    price: '',
    originalPrice: '',
    category: 'Electronics',
    imageUrl: '',
    stock: '',
    featuresStr: '',
    colorsStr: '',
    sizesStr: ''
  });
  const [productError, setProductError] = useState('');

  // Access check
  if (!currentUser || currentUser.role !== 'admin') {
    return (
      <div className="max-w-md mx-auto px-6 py-16 text-center space-y-6 bg-white dark:bg-slate-800 border border-gray-150 dark:border-slate-700 rounded-2xl shadow-xl mt-12 mb-16">
        <div className="inline-flex p-3 bg-red-50 dark:bg-red-950/20 text-red-500 rounded-full">
          <ShieldAlert size={40} />
        </div>
        <div className="space-y-2">
          <h1 className="text-xl font-bold font-outfit text-gray-900 dark:text-white">Admin Console Restricted</h1>
          <p className="text-sm text-gray-550 dark:text-slate-400">
            Access denied. You must be signed in as an administrator to view sales analytics, products CRUD, and order schedules.
          </p>
        </div>
        <div className="pt-4 flex gap-3 justify-center">
          <button
            onClick={() => setIsAuthOpen(true)}
            className="px-6 py-2.5 bg-amazon-orange hover:bg-orange-600 text-white rounded-xl text-sm font-bold shadow-md shadow-orange-500/10 cursor-pointer"
          >
            Sign In as Admin
          </button>
          <Link
            to="/"
            className="px-6 py-2.5 bg-gray-100 hover:bg-gray-200 dark:bg-slate-700 dark:hover:bg-slate-650 text-gray-750 dark:text-slate-200 rounded-xl text-sm font-bold"
          >
            Back to Home
          </Link>
        </div>

        <AuthModal isOpen={isAuthOpen} onClose={() => setIsAuthOpen(false)} />
      </div>
    );
  }

  // Load analytics datasets
  const analytics = getAnalytics();
  const COLORS = ['#2874f0', '#ff9900', '#10b981', '#a855f7', '#6b7280'];

  // Handle open Product CRUD Modal
  const handleOpenAddModal = () => {
    setEditingProductId(null);
    setProductForm({
      name: '',
      description: '',
      price: '',
      originalPrice: '',
      category: 'Electronics',
      imageUrl: 'https://images.unsplash.com/photo-1542751371-adc38448a05e?w=800&auto=format&fit=crop&q=60', // Default dummy tech image
      stock: '',
      featuresStr: '',
      colorsStr: '',
      sizesStr: ''
    });
    setProductError('');
    setIsProductModalOpen(true);
  };

  const handleOpenEditModal = (prod) => {
    setEditingProductId(prod.id);
    setProductForm({
      name: prod.name,
      description: prod.description,
      price: prod.price.toString(),
      originalPrice: prod.originalPrice ? prod.originalPrice.toString() : '',
      category: prod.category,
      imageUrl: prod.imageUrl,
      stock: prod.stock.toString(),
      featuresStr: prod.features ? prod.features.join(', ') : '',
      colorsStr: prod.colors ? prod.colors.join(', ') : '',
      sizesStr: prod.sizes ? prod.sizes.join(', ') : ''
    });
    setProductError('');
    setIsProductModalOpen(true);
  };

  const handleProductSubmit = (e) => {
    e.preventDefault();
    setProductError('');

    const { name, description, price, stock, category, imageUrl } = productForm;
    if (!name || !description || !price || !stock || !imageUrl) {
      setProductError('Please fill in all required fields.');
      return;
    }

    const priceNum = Number(price);
    const stockNum = Number(stock);

    if (isNaN(priceNum) || priceNum <= 0) {
      setProductError('Please enter a valid price greater than 0.');
      return;
    }
    if (isNaN(stockNum) || stockNum < 0) {
      setProductError('Please enter a valid stock level.');
      return;
    }

    // Process lists split by comma
    const features = productForm.featuresStr.split(',').map(s => s.trim()).filter(Boolean);
    const colors = productForm.colorsStr.split(',').map(s => s.trim()).filter(Boolean);
    const sizes = productForm.sizesStr.split(',').map(s => s.trim()).filter(Boolean);

    const payload = {
      name,
      description,
      price: priceNum,
      originalPrice: productForm.originalPrice ? Number(productForm.originalPrice) : null,
      stock: stockNum,
      category,
      imageUrl,
      features,
      colors,
      sizes
    };

    if (editingProductId) {
      editProduct(editingProductId, payload);
    } else {
      addProduct(payload);
    }

    setIsProductModalOpen(false);
  };

  return (
    <div className="flex flex-col md:flex-row min-h-screen bg-gray-50 dark:bg-slate-900 text-gray-800 dark:text-slate-100 pb-16">
      
      {/* ================= SIDEBAR MENU ================= */}
      <aside className="w-full md:w-64 bg-white dark:bg-slate-800 border-r border-gray-150 dark:border-slate-700/50 p-6 flex flex-col justify-between shrink-0 h-fit md:h-screen md:sticky md:top-16">
        <div className="space-y-6">
          <div className="flex items-center gap-2.5 pb-4 border-b border-gray-100 dark:border-slate-700">
            <LayoutDashboard className="text-amazon-orange" size={24} />
            <h2 className="font-extrabold text-sm uppercase tracking-wider font-outfit">Admin Panel</h2>
          </div>

          <div className="flex flex-col gap-1.5 text-xs font-bold text-gray-700 dark:text-slate-350">
            <button
              onClick={() => setAdminTab('analytics')}
              className={`flex items-center gap-2.5 py-2.5 px-4 rounded-xl border text-left cursor-pointer transition ${
                adminTab === 'analytics'
                  ? "bg-amazon-orange/5 border-amazon-orange/40 text-amazon-orange dark:bg-orange-500/5 dark:border-orange-500/40 dark:text-orange-400"
                  : "border-transparent hover:bg-gray-50 dark:hover:bg-slate-705"
              }`}
            >
              <TrendingUp size={16} /> Sales Analytics
            </button>

            <button
              onClick={() => setAdminTab('products')}
              className={`flex items-center gap-2.5 py-2.5 px-4 rounded-xl border text-left cursor-pointer transition ${
                adminTab === 'products'
                  ? "bg-amazon-orange/5 border-amazon-orange/40 text-amazon-orange dark:bg-orange-500/5 dark:border-orange-500/40 dark:text-orange-400"
                  : "border-transparent hover:bg-gray-50 dark:hover:bg-slate-705"
              }`}
            >
              <ShoppingBag size={16} /> Product Catalog
            </button>

            <button
              onClick={() => setAdminTab('orders')}
              className={`flex items-center gap-2.5 py-2.5 px-4 rounded-xl border text-left cursor-pointer transition ${
                adminTab === 'orders'
                  ? "bg-amazon-orange/5 border-amazon-orange/40 text-amazon-orange dark:bg-orange-500/5 dark:border-orange-500/40 dark:text-orange-400"
                  : "border-transparent hover:bg-gray-50 dark:hover:bg-slate-705"
              }`}
            >
              <ClipboardList size={16} /> Manage Orders
            </button>

            <button
              onClick={() => setAdminTab('users')}
              className={`flex items-center gap-2.5 py-2.5 px-4 rounded-xl border text-left cursor-pointer transition ${
                adminTab === 'users'
                  ? "bg-amazon-orange/5 border-amazon-orange/40 text-amazon-orange dark:bg-orange-500/5 dark:border-orange-500/40 dark:text-orange-400"
                  : "border-transparent hover:bg-gray-50 dark:hover:bg-slate-705"
              }`}
            >
              <Users size={16} /> Manage Users
            </button>
          </div>
        </div>

        {/* Back to Client Storefront Link */}
        <div className="pt-6 border-t border-gray-100 dark:border-slate-700 hidden md:block">
          <Link 
            to="/"
            className="w-full py-2 bg-gray-100 hover:bg-gray-200 dark:bg-slate-700 dark:hover:bg-slate-650 text-gray-750 dark:text-slate-200 text-center block rounded-lg text-[10px] font-bold uppercase tracking-wider transition"
          >
            Exit Console
          </Link>
        </div>
      </aside>

      {/* ================= MAIN PANEL CONTENT ================= */}
      <main className="flex-1 p-6 md:p-8 lg:p-10 space-y-8 overflow-x-hidden">
        
        {/* 1. SALES ANALYTICS PANEL */}
        {adminTab === 'analytics' && (
          <div className="space-y-8">
            <h1 className="text-2xl font-bold font-outfit text-gray-900 dark:text-white">Sales & Operations Analytics</h1>

            {/* KPI Summary Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              
              {/* Revenue Card */}
              <div className="bg-white dark:bg-slate-800 border border-gray-100 dark:border-slate-700/50 p-6 rounded-2xl shadow-sm flex items-center gap-4">
                <div className="p-3 bg-emerald-50 text-emerald-600 dark:bg-emerald-950/20 dark:text-emerald-400 rounded-xl">
                  <DollarSign size={24} />
                </div>
                <div>
                  <span className="text-[10px] text-gray-400 font-bold uppercase tracking-wider">Total Revenue</span>
                  <p className="text-xl font-black text-gray-900 dark:text-white font-outfit">${analytics.kpis.totalRevenue.toLocaleString()}</p>
                </div>
              </div>

              {/* Active Orders Card */}
              <div className="bg-white dark:bg-slate-800 border border-gray-100 dark:border-slate-700/50 p-6 rounded-2xl shadow-sm flex items-center gap-4">
                <div className="p-3 bg-blue-50 text-blue-600 dark:bg-blue-950/20 dark:text-blue-400 rounded-xl">
                  <ClipboardList size={24} />
                </div>
                <div>
                  <span className="text-[10px] text-gray-400 font-bold uppercase tracking-wider">Active Orders</span>
                  <p className="text-xl font-black text-gray-900 dark:text-white font-outfit">{analytics.kpis.activeOrders}</p>
                </div>
              </div>

              {/* Customers Card */}
              <div className="bg-white dark:bg-slate-800 border border-gray-100 dark:border-slate-700/50 p-6 rounded-2xl shadow-sm flex items-center gap-4">
                <div className="p-3 bg-purple-50 text-purple-600 dark:bg-purple-950/20 dark:text-purple-400 rounded-xl">
                  <Users size={24} />
                </div>
                <div>
                  <span className="text-[10px] text-gray-400 font-bold uppercase tracking-wider">Total Customers</span>
                  <p className="text-xl font-black text-gray-900 dark:text-white font-outfit">{analytics.kpis.totalCustomers}</p>
                </div>
              </div>

              {/* Stock Alerts Card */}
              <div className="bg-white dark:bg-slate-800 border border-gray-100 dark:border-slate-700/50 p-6 rounded-2xl shadow-sm flex items-center gap-4">
                <div className="p-3 bg-red-50 text-red-650 dark:bg-red-950/20 dark:text-red-400 rounded-xl">
                  <AlertTriangle size={24} />
                </div>
                <div>
                  <span className="text-[10px] text-gray-400 font-bold uppercase tracking-wider">Out of Stock</span>
                  <p className="text-xl font-black text-gray-900 dark:text-white font-outfit">{analytics.kpis.outOfStock} Products</p>
                </div>
              </div>

            </div>

            {/* Charts Section */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              
              {/* Monthly Sales Area Chart (Large) */}
              <div className="bg-white dark:bg-slate-800 border border-gray-100 dark:border-slate-700/50 p-6 rounded-2xl shadow-sm lg:col-span-2 space-y-4">
                <h3 className="text-xs font-bold text-gray-400 uppercase tracking-wider">Monthly Revenue Trend ($)</h3>
                <div className="h-[280px] w-full text-xs">
                  <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={analytics.monthlySales}>
                      <defs>
                        <linearGradient id="colorSales" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor="#2874f0" stopOpacity={0.4}/>
                          <stop offset="95%" stopColor="#2874f0" stopOpacity={0}/>
                        </linearGradient>
                      </defs>
                      <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                      <XAxis dataKey="name" stroke="#94a3b8" />
                      <YAxis stroke="#94a3b8" />
                      <Tooltip formatter={(value) => [`$${value}`, "Sales"]} />
                      <Area type="monotone" dataKey="sales" stroke="#2874f0" strokeWidth={2} fillOpacity={1} fill="url(#colorSales)" />
                    </AreaChart>
                  </ResponsiveContainer>
                </div>
              </div>

              {/* Category Sales Bar Chart */}
              <div className="bg-white dark:bg-slate-800 border border-gray-100 dark:border-slate-700/50 p-6 rounded-2xl shadow-sm space-y-4">
                <h3 className="text-xs font-bold text-gray-400 uppercase tracking-wider">Revenue by Category ($)</h3>
                <div className="h-[280px] w-full text-xs">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={analytics.categorySales} layout="vertical">
                      <CartesianGrid strokeDasharray="3 3" horizontal={false} stroke="#f1f5f9" />
                      <XAxis type="number" stroke="#94a3b8" />
                      <YAxis dataKey="name" type="category" stroke="#94a3b8" width={80} />
                      <Tooltip formatter={(value) => [`$${value}`, "Sales"]} />
                      <Bar dataKey="value" fill="#ff9900" radius={[0, 4, 4, 0]} barSize={14} />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </div>

              {/* Payment Methods Pie Chart */}
              <div className="bg-white dark:bg-slate-800 border border-gray-100 dark:border-slate-700/50 p-6 rounded-2xl shadow-sm space-y-4 lg:col-span-3">
                <h3 className="text-xs font-bold text-gray-400 uppercase tracking-wider">Transactions by Payment Method</h3>
                <div className="flex flex-col sm:flex-row items-center justify-around gap-6">
                  
                  {/* Pie wrapper */}
                  <div className="h-[200px] w-[200px] text-xs">
                    <ResponsiveContainer width="100%" height="100%">
                      <PieChart>
                        <Pie
                          data={analytics.paymentData}
                          cx="50%"
                          cy="50%"
                          innerRadius={60}
                          outerRadius={80}
                          paddingAngle={5}
                          dataKey="value"
                        >
                          {analytics.paymentData.map((entry, index) => (
                            <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                          ))}
                        </Pie>
                        <Tooltip formatter={(value) => [`$${value.toFixed(2)}`, "Volume"]} />
                      </PieChart>
                    </ResponsiveContainer>
                  </div>

                  {/* Custom Legend */}
                  <div className="grid grid-cols-2 gap-4 text-xs font-bold">
                    {analytics.paymentData.map((item, index) => (
                      <div key={index} className="flex items-center gap-2">
                        <div className="w-3 h-3 rounded-full" style={{ backgroundColor: COLORS[index % COLORS.length] }} />
                        <span className="text-gray-550 dark:text-slate-400">{item.name}:</span>
                        <span className="text-gray-900 dark:text-white">${item.value.toLocaleString()}</span>
                      </div>
                    ))}
                  </div>

                </div>
              </div>

            </div>
          </div>
        )}

        {/* 2. PRODUCT CRUD CATALOGUE */}
        {adminTab === 'products' && (
          <div className="space-y-6">
            <div className="flex items-center justify-between border-b border-gray-200 dark:border-slate-850 pb-4">
              <div>
                <h1 className="text-2xl font-bold font-outfit text-gray-900 dark:text-white">Product Catalog</h1>
                <p className="text-xs text-gray-500 dark:text-slate-400">Total {products.length} products listed</p>
              </div>
              <button
                onClick={handleOpenAddModal}
                className="px-4 py-2.5 bg-amazon-orange hover:bg-orange-600 text-white rounded-xl text-xs font-bold shadow-md shadow-orange-500/10 transition flex items-center gap-1.5 cursor-pointer"
              >
                <Plus size={16} /> Add New Product
              </button>
            </div>

            {/* Catalog Table */}
            <div className="bg-white dark:bg-slate-800 border border-gray-150 dark:border-slate-700/50 rounded-2xl shadow-sm overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs border-collapse">
                  <thead>
                    <tr className="bg-gray-50 dark:bg-slate-850 text-gray-450 uppercase font-bold tracking-wider border-b border-gray-100 dark:border-slate-700/50">
                      <th className="py-4 px-6">Product</th>
                      <th className="py-4 px-4">Category</th>
                      <th className="py-4 px-4 text-right">Price</th>
                      <th className="py-4 px-4 text-center">Stock</th>
                      <th className="py-4 px-4 text-center">Rating</th>
                      <th className="py-4 px-6 text-center">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100 dark:divide-slate-700 font-semibold text-gray-700 dark:text-slate-300">
                    {products.map(p => (
                      <tr key={p.id} className="hover:bg-gray-50/50 dark:hover:bg-slate-750/30 transition">
                        <td className="py-3 px-6 flex items-center gap-3">
                          <img src={p.imageUrl} alt={p.name} className="w-10 h-10 object-cover rounded-lg border border-gray-100 dark:border-slate-700" />
                          <div className="min-w-0 max-w-[200px]">
                            <p className="text-gray-900 dark:text-white font-bold truncate leading-tight">{p.name}</p>
                            <span className="text-[10px] text-gray-400">ID: {p.id}</span>
                          </div>
                        </td>
                        <td className="py-3 px-4">{p.category}</td>
                        <td className="py-3 px-4 text-right text-gray-900 dark:text-white font-extrabold">${p.price.toFixed(2)}</td>
                        <td className="py-3 px-4 text-center">
                          <span className={`px-2 py-0.5 rounded-lg text-[10px] font-extrabold ${p.stock === 0 ? "bg-red-50 text-red-500" : "bg-emerald-50 text-emerald-500"}`}>
                            {p.stock} pcs
                          </span>
                        </td>
                        <td className="py-3 px-4 text-center">{p.rating} ★</td>
                        <td className="py-3 px-6 text-center">
                          <div className="flex items-center justify-center gap-2">
                            <button
                              onClick={() => handleOpenEditModal(p)}
                              className="p-1.5 text-gray-400 hover:text-flipkart-blue hover:bg-gray-100 dark:hover:bg-slate-700 rounded-lg transition cursor-pointer"
                              title="Edit product"
                            >
                              <Edit size={14} />
                            </button>
                            <button
                              onClick={() => deleteProduct(p.id)}
                              className="p-1.5 text-gray-400 hover:text-red-500 hover:bg-red-50 dark:hover:bg-red-950/20 rounded-lg transition cursor-pointer"
                              title="Delete product"
                            >
                              <Trash2 size={14} />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* 3. MANAGE ORDERS TABLE */}
        {adminTab === 'orders' && (
          <div className="space-y-6">
            <div>
              <h1 className="text-2xl font-bold font-outfit text-gray-900 dark:text-white">Order Schedules</h1>
              <p className="text-xs text-gray-550 dark:text-slate-400">Total {orders.length} transactions placed</p>
            </div>

            <div className="bg-white dark:bg-slate-800 border border-gray-150 dark:border-slate-700/50 rounded-2xl shadow-sm overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs border-collapse">
                  <thead>
                    <tr className="bg-gray-50 dark:bg-slate-850 text-gray-450 uppercase font-bold tracking-wider border-b border-gray-100 dark:border-slate-700/50">
                      <th className="py-4 px-6">Order ID</th>
                      <th className="py-4 px-4">Customer</th>
                      <th className="py-4 px-4">Date</th>
                      <th className="py-4 px-4 text-right">Bill</th>
                      <th className="py-4 px-4 text-center">Items</th>
                      <th className="py-4 px-4">Payment</th>
                      <th className="py-4 px-6 text-center">Dispatch Status</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100 dark:divide-slate-700 font-semibold text-gray-700 dark:text-slate-300">
                    {orders.map(order => (
                      <tr key={order.id} className="hover:bg-gray-50/50 dark:hover:bg-slate-750/30 transition">
                        <td className="py-4 px-6 text-gray-900 dark:text-white font-extrabold">{order.id}</td>
                        <td className="py-4 px-4">
                          <p className="text-gray-900 dark:text-white font-bold">{order.customerName}</p>
                          <span className="text-[10px] text-gray-400">{order.email}</span>
                        </td>
                        <td className="py-4 px-4">{new Date(order.date).toLocaleDateString()}</td>
                        <td className="py-4 px-4 text-right text-gray-900 dark:text-white font-extrabold">${order.total.toFixed(2)}</td>
                        <td className="py-4 px-4 text-center">{order.items.reduce((s, it) => s + it.quantity, 0)}</td>
                        <td className="py-4 px-4">{order.paymentMethod}</td>
                        <td className="py-4 px-6 text-center">
                          <select
                            value={order.status}
                            onChange={(e) => updateOrderStatus(order.id, e.target.value)}
                            className={`px-3 py-1.5 rounded-lg border font-bold focus:outline-none cursor-pointer ${
                              order.status === 'Delivered' 
                                ? "bg-emerald-50 text-emerald-600 border-emerald-100 dark:bg-emerald-950/20 dark:text-emerald-450 dark:border-transparent" 
                                : order.status === 'Shipped' 
                                ? "bg-blue-50 text-blue-600 border-blue-100 dark:bg-blue-950/20 dark:text-blue-450 dark:border-transparent"
                                : order.status === 'Cancelled'
                                ? "bg-red-50 text-red-650 border-red-150 dark:bg-red-900/10 dark:text-red-400 dark:border-transparent"
                                : "bg-amber-50 text-amber-600 border-amber-100 dark:bg-amber-950/20 dark:text-amber-450 dark:border-transparent"
                            }`}
                          >
                            <option value="Pending">Pending</option>
                            <option value="Shipped">Shipped</option>
                            <option value="Delivered">Delivered</option>
                            <option value="Cancelled">Cancelled</option>
                          </select>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* 4. MANAGE USERS TABLE */}
        {adminTab === 'users' && (
          <div className="space-y-6">
            <div>
              <h1 className="text-2xl font-bold font-outfit text-gray-900 dark:text-white">Registered Users</h1>
              <p className="text-xs text-gray-550 dark:text-slate-400">Total {users.length} accounts inside directory</p>
            </div>

            <div className="bg-white dark:bg-slate-800 border border-gray-150 dark:border-slate-700/50 rounded-2xl shadow-sm overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs border-collapse">
                  <thead>
                    <tr className="bg-gray-50 dark:bg-slate-850 text-gray-450 uppercase font-bold tracking-wider border-b border-gray-100 dark:border-slate-700/50">
                      <th className="py-4 px-6">User ID</th>
                      <th className="py-4 px-6">Name</th>
                      <th className="py-4 px-4">Email Address</th>
                      <th className="py-4 px-4">Joined Date</th>
                      <th className="py-4 px-4 text-center">Permissions</th>
                      <th className="py-4 px-6 text-center">Toggle Role</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100 dark:divide-slate-700 font-semibold text-gray-700 dark:text-slate-300">
                    {users.map(u => (
                      <tr key={u.id} className="hover:bg-gray-50/50 dark:hover:bg-slate-750/30 transition">
                        <td className="py-4 px-6 text-gray-900 dark:text-white font-extrabold">{u.id}</td>
                        <td className="py-4 px-6 font-bold">{u.name}</td>
                        <td className="py-4 px-4">{u.email}</td>
                        <td className="py-4 px-4">{u.joinedAt}</td>
                        <td className="py-4 px-4 text-center">
                          <span className={`px-2.5 py-0.5 rounded-lg text-[9px] uppercase font-black ${
                            u.role === 'admin' 
                              ? "bg-red-50 text-red-500 border border-red-150" 
                              : "bg-gray-100 text-gray-500"
                          }`}>
                            {u.role}
                          </span>
                        </td>
                        <td className="py-4 px-6 text-center">
                          <button
                            onClick={() => toggleUserRole(u.id)}
                            className="px-2.5 py-1.5 bg-gray-100 hover:bg-gray-200 dark:bg-slate-700 dark:hover:bg-slate-650 text-gray-750 dark:text-slate-200 text-xs font-bold rounded-lg transition cursor-pointer"
                          >
                            Toggle to {u.role === 'admin' ? 'Customer' : 'Admin'}
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

      </main>

      {/* ================= ADD/EDIT PRODUCT MODAL ================= */}
      {isProductModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs">
          <div className="relative w-full max-w-2xl bg-white dark:bg-slate-800 rounded-2xl shadow-2xl border border-gray-100 dark:border-slate-700 overflow-hidden transition-all">
            <div className="h-1.5 bg-amazon-orange" />
            
            {/* Header */}
            <div className="p-6 border-b border-gray-100 dark:border-slate-700 flex items-center justify-between">
              <h2 className="text-lg font-bold font-outfit text-gray-900 dark:text-white">
                {editingProductId ? 'Edit Product Specifications' : 'List New Product'}
              </h2>
              <button 
                onClick={() => setIsProductModalOpen(false)}
                className="p-1 rounded-full text-gray-400 hover:text-gray-650 dark:hover:text-slate-200 cursor-pointer"
              >
                <X size={20} />
              </button>
            </div>

            {/* Error alerts */}
            {productError && (
              <div className="mx-6 mt-4 flex items-center gap-2 p-3 text-xs bg-red-50 dark:bg-red-900/20 text-red-650 dark:text-red-400 rounded-xl border border-red-100 dark:border-red-900/30">
                <AlertTriangle size={14} />
                <span>{productError}</span>
              </div>
            )}

            {/* Form */}
            <form onSubmit={productProductSubmit => handleProductSubmit(productProductSubmit)} className="p-6 space-y-4 text-xs font-semibold text-gray-750 dark:text-slate-350 max-h-[60vh] overflow-y-auto pr-2">
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block mb-1">Product Title *</label>
                  <input
                    type="text"
                    required
                    value={productForm.name}
                    onChange={(e) => setProductForm(prev => ({ ...prev, name: e.target.value }))}
                    placeholder="e.g. Beats Wireless Noise Earphones"
                    className="w-full px-3 py-2 bg-gray-50 border border-gray-200 dark:bg-slate-900 dark:border-slate-700 dark:text-white rounded-xl focus:outline-none focus:ring-2 focus:ring-amazon-orange/50"
                  />
                </div>
                <div>
                  <label className="block mb-1">Product Category *</label>
                  <select
                    value={productForm.category}
                    onChange={(e) => setProductForm(prev => ({ ...prev, category: e.target.value }))}
                    className="w-full px-3 py-2 bg-gray-50 border border-gray-200 dark:bg-slate-900 dark:border-slate-700 dark:text-white rounded-xl focus:outline-none focus:ring-2 focus:ring-amazon-orange/50 cursor-pointer"
                  >
                    <option>Electronics</option>
                    <option>Fashion</option>
                    <option>Home & Kitchen</option>
                    <option>Books</option>
                    <option>Beauty</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block mb-1">Product Description *</label>
                <textarea
                  rows="3"
                  required
                  value={productForm.description}
                  onChange={(e) => setProductForm(prev => ({ ...prev, description: e.target.value }))}
                  placeholder="Summarize product features, materials, and warranty specifications..."
                  className="w-full p-3 bg-gray-50 border border-gray-200 dark:bg-slate-900 dark:border-slate-700 dark:text-white rounded-xl focus:outline-none focus:ring-2 focus:ring-amazon-orange/50"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label className="block mb-1">Price ($) *</label>
                  <input
                    type="number"
                    step="0.01"
                    required
                    value={productForm.price}
                    onChange={(e) => setProductForm(prev => ({ ...prev, price: e.target.value }))}
                    placeholder="199.99"
                    className="w-full px-3 py-2 bg-gray-50 border border-gray-200 dark:bg-slate-900 dark:border-slate-700 dark:text-white rounded-xl focus:outline-none focus:ring-2 focus:ring-amazon-orange/50"
                  />
                </div>
                <div>
                  <label className="block mb-1">Original Price ($) (Optional)</label>
                  <input
                    type="number"
                    step="0.01"
                    value={productForm.originalPrice}
                    onChange={(e) => setProductForm(prev => ({ ...prev, originalPrice: e.target.value }))}
                    placeholder="249.99"
                    className="w-full px-3 py-2 bg-gray-50 border border-gray-200 dark:bg-slate-900 dark:border-slate-700 dark:text-white rounded-xl focus:outline-none focus:ring-2 focus:ring-amazon-orange/50"
                  />
                </div>
                <div>
                  <label className="block mb-1">Stock Quantity *</label>
                  <input
                    type="number"
                    required
                    value={productForm.stock}
                    onChange={(e) => setProductForm(prev => ({ ...prev, stock: e.target.value }))}
                    placeholder="15"
                    className="w-full px-3 py-2 bg-gray-50 border border-gray-200 dark:bg-slate-900 dark:border-slate-700 dark:text-white rounded-xl focus:outline-none focus:ring-2 focus:ring-amazon-orange/50"
                  />
                </div>
              </div>

              <div>
                <label className="block mb-1">Image URL *</label>
                <input
                  type="text"
                  required
                  value={productForm.imageUrl}
                  onChange={(e) => setProductForm(prev => ({ ...prev, imageUrl: e.target.value }))}
                  placeholder="https://images.unsplash.com/photo-..."
                  className="w-full px-3 py-2 bg-gray-50 border border-gray-200 dark:bg-slate-900 dark:border-slate-700 dark:text-white rounded-xl focus:outline-none focus:ring-2 focus:ring-amazon-orange/50"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label className="block mb-1">Colors (Comma-separated)</label>
                  <input
                    type="text"
                    value={productForm.colorsStr}
                    onChange={(e) => setProductForm(prev => ({ ...prev, colorsStr: e.target.value }))}
                    placeholder="Black, White, Blue"
                    className="w-full px-3 py-2 bg-gray-50 border border-gray-200 dark:bg-slate-900 dark:border-slate-700 dark:text-white rounded-xl focus:outline-none focus:ring-2 focus:ring-amazon-orange/50"
                  />
                </div>
                <div>
                  <label className="block mb-1">Sizes (Comma-separated)</label>
                  <input
                    type="text"
                    value={productForm.sizesStr}
                    onChange={(e) => setProductForm(prev => ({ ...prev, sizesStr: e.target.value }))}
                    placeholder="S, M, L, XL"
                    className="w-full px-3 py-2 bg-gray-50 border border-gray-200 dark:bg-slate-900 dark:border-slate-700 dark:text-white rounded-xl focus:outline-none focus:ring-2 focus:ring-amazon-orange/50"
                  />
                </div>
                <div>
                  <label className="block mb-1">Specs (Comma-separated)</label>
                  <input
                    type="text"
                    value={productForm.featuresStr}
                    onChange={(e) => setProductForm(prev => ({ ...prev, featuresStr: e.target.value }))}
                    placeholder="Bluetooth, Noise Cancelling"
                    className="w-full px-3 py-2 bg-gray-50 border border-gray-200 dark:bg-slate-900 dark:border-slate-700 dark:text-white rounded-xl focus:outline-none focus:ring-2 focus:ring-amazon-orange/50"
                  />
                </div>
              </div>

              {/* Form Actions */}
              <div className="pt-4 border-t border-gray-100 dark:border-slate-700 flex gap-4">
                <button
                  type="button"
                  onClick={() => setIsProductModalOpen(false)}
                  className="flex-1 py-3 bg-gray-105 hover:bg-gray-200 dark:bg-slate-700 dark:text-slate-200 rounded-xl font-bold transition cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="flex-1 py-3 bg-amazon-orange hover:bg-orange-600 text-white font-bold rounded-xl shadow-lg shadow-orange-500/10 active:scale-98 transition cursor-pointer"
                >
                  Save Product details
                </button>
              </div>

            </form>
          </div>
        </div>
      )}

    </div>
  );
}
