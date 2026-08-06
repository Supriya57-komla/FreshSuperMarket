import React, { useState } from 'react';
import { Store, ShieldCheck, Lock, CheckCircle2, AlertCircle, Send, BarChart2, Megaphone, FileSpreadsheet } from 'lucide-react';

// Complete dictionary of 70 Store IDs and Passwords from PDF
export const TCW_STORE_CREDENTIALS = {
  "TCW01": "X7KPA", "TCW02": "M4QTR", "TCW03": "Z8NLP", "TCW04": "H5WXC", "TCW05": "R2JMV",
  "TCW06": "B9QKF", "TCW07": "L3TYN", "TCW08": "P6DZR", "TCW09": "C8VHJ", "TCW10": "F2XLM",
  "TCW11": "G7QWP", "TCW12": "N5KTR", "TCW13": "Y3BXC", "TCW14": "D8PLM", "TCW15": "T6VQN",
  "TCW16": "J4HFK", "TCW17": "W9ZRC", "TCW18": "A5XTP", "TCW19": "U7LDM", "TCW20": "E3QNV",
  "TCW21": "K8YFH", "TCW22": "V2MJP", "TCW23": "S6RXT", "TCW24": "Q4LWC", "TCW25": "I9PZN",
  "TCW26": "O5DKR", "TCW27": "X3HVM", "TCW28": "B7QYT", "TCW29": "C2NLP", "TCW30": "M8WZF",
  "TCW31": "T4KXJ", "TCW32": "L6RQP", "TCW33": "F9YDM", "TCW34": "Z5HNC", "TCW35": "J3VTR",
  "TCW36": "P8QXL", "TCW37": "G2MKW", "TCW38": "D7LZF", "TCW39": "R5XHN", "TCW40": "U9CVP",
  "TCW41": "H4QJM", "TCW42": "N6YTK", "TCW43": "W8RLP", "TCW44": "A3DXF", "TCW45": "E7ZQN",
  "TCW46": "K5VMC", "TCW47": "O2TJR", "TCW48": "S9LPX", "TCW49": "Y4HWD", "TCW50": "I6QKF",
  "TCW51": "X8JRM", "TCW52": "B3VTN", "TCW53": "C5PLQ", "TCW54": "M7YXF", "TCW55": "T2HWC",
  "TCW56": "L9DKP", "TCW57": "F4ZRM", "TCW58": "G6QXT", "TCW59": "P3NVK", "TCW60": "D8LWF",
  "TCW61": "R5YJP", "TCW62": "U2XHN", "TCW63": "J7QMC", "TCW64": "V9TRK", "TCW65": "Z4LPD",
  "TCW66": "H6WQF", "TCW67": "N3XJT", "TCW68": "A8KRM", "TCW69": "E5VLP", "TCW70": "Q7YDN"
};

export default function StoreOperationsForms() {
  const [activeTab, setActiveTab] = useState('marketing'); // 'marketing' | 'daily' | 'ops'
  const [selectedStore, setSelectedStore] = useState('TCW01');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [successMessage, setSuccessMessage] = useState('');

  // Form Field State
  const [formData, setFormData] = useState({
    managerName: '',
    marketingCampaign: 'Social Media Local Ads',
    dailySalesCount: '',
    dailyRevenue: '',
    inventoryNotes: ''
  });

  const handleInputChange = (field, val) => {
    setFormData(prev => ({ ...prev, [field]: val }));
  };

  const handleFormSubmit = (e) => {
    e.preventDefault();
    setError('');
    setSuccessMessage('');

    if (!selectedStore) {
      setError('Please select your Store ID (TCW01 - TCW70).');
      return;
    }

    if (!password) {
      setError('Please enter your Store Security Password.');
      return;
    }

    // 🔒 PURE FRONTEND PASSWORD VALIDATION
    const expectedPassword = TCW_STORE_CREDENTIALS[selectedStore];

    if (!expectedPassword || password.trim() !== expectedPassword) {
      setError(`Invalid password for ${selectedStore}. Password does not match PDF records.`);
      return;
    }

    // Success!
    const formTitle = activeTab === 'marketing' 
      ? 'Store Digital Marketing Implementation'
      : activeTab === 'daily'
      ? 'Daily Store Update & Performance'
      : 'Store Operations Report';

    setSuccessMessage(`✓ Validation Successful! "${formTitle}" submitted for Store ${selectedStore}.`);
    
    // Reset inputs
    setPassword('');
    setFormData({
      managerName: '',
      marketingCampaign: 'Social Media Local Ads',
      dailySalesCount: '',
      dailyRevenue: '',
      inventoryNotes: ''
    });
  };

  return (
    <div className="w-full max-w-2xl mx-auto bg-white rounded-3xl shadow-2xl border border-gray-200 overflow-hidden font-sans text-gray-900 my-6">
      
      {/* Header Banner - Pure White Theme */}
      <div className="bg-white px-8 py-6 border-b border-gray-100 text-center">
        <div className="w-14 h-14 mx-auto mb-3 bg-blue-50 text-blue-600 rounded-2xl flex items-center justify-center border border-blue-100 shadow-sm">
          <Store className="w-7 h-7" />
        </div>
        <h1 className="text-2xl font-black text-gray-900 tracking-tight">
          Team Cycle World Store Portal
        </h1>
        <p className="text-xs text-gray-500 mt-1">
          Pure Frontend Form Validation for TCW01 - TCW70 Stores
        </p>
      </div>

      {/* Form Navigation Tabs (White Theme) */}
      <div className="flex border-b border-gray-200 bg-gray-50 p-2 gap-2">
        <button
          onClick={() => { setActiveTab('marketing'); setError(''); setSuccessMessage(''); }}
          className={`flex-1 py-3 px-3 rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-2 cursor-pointer ${
            activeTab === 'marketing' 
              ? 'bg-white text-blue-600 shadow-sm border border-gray-200' 
              : 'text-gray-600 hover:text-gray-900 hover:bg-gray-100'
          }`}
        >
          <Megaphone className="w-4 h-4" />
          <span>Digital Marketing</span>
        </button>

        <button
          onClick={() => { setActiveTab('daily'); setError(''); setSuccessMessage(''); }}
          className={`flex-1 py-3 px-3 rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-2 cursor-pointer ${
            activeTab === 'daily' 
              ? 'bg-white text-blue-600 shadow-sm border border-gray-200' 
              : 'text-gray-600 hover:text-gray-900 hover:bg-gray-100'
          }`}
        >
          <BarChart2 className="w-4 h-4" />
          <span>Daily Performance</span>
        </button>

        <button
          onClick={() => { setActiveTab('ops'); setError(''); setSuccessMessage(''); }}
          className={`flex-1 py-3 px-3 rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-2 cursor-pointer ${
            activeTab === 'ops' 
              ? 'bg-white text-blue-600 shadow-sm border border-gray-200' 
              : 'text-gray-600 hover:text-gray-900 hover:bg-gray-100'
          }`}
        >
          <FileSpreadsheet className="w-4 h-4" />
          <span>Store Ops</span>
        </button>
      </div>

      {/* Form Body - White Background */}
      <div className="p-8 bg-white space-y-6">

        {/* Alerts */}
        {error && (
          <div className="flex items-center gap-3 p-4 text-xs font-semibold bg-red-50 text-red-700 rounded-2xl border border-red-200">
            <AlertCircle className="w-5 h-5 shrink-0 text-red-500" />
            <span>{error}</span>
          </div>
        )}

        {successMessage && (
          <div className="flex items-center gap-3 p-4 text-xs font-semibold bg-emerald-50 text-emerald-700 rounded-2xl border border-emerald-200">
            <CheckCircle2 className="w-5 h-5 shrink-0 text-emerald-500" />
            <span>{successMessage}</span>
          </div>
        )}

        <form onSubmit={handleFormSubmit} className="space-y-5">
          
          {/* Section 1: Store Security Credentials */}
          <div className="bg-gray-50 p-5 rounded-2xl border border-gray-200 space-y-4">
            <h3 className="text-xs font-extrabold uppercase tracking-wider text-gray-700 flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-blue-600" />
              <span>Step 1: Store Authentication</span>
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {/* Store ID Select */}
              <div>
                <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-1.5">
                  Store ID (TCW01 - TCW70)
                </label>
                <select
                  value={selectedStore}
                  onChange={(e) => setSelectedStore(e.target.value)}
                  className="w-full p-3 bg-white border border-gray-300 rounded-xl text-xs font-bold text-gray-900 focus:ring-2 focus:ring-blue-500 focus:outline-none cursor-pointer shadow-sm"
                >
                  {Object.keys(TCW_STORE_CREDENTIALS).map((id) => (
                    <option key={id} value={id}>
                      {id} (Team Cycle World Store {id.replace('TCW', '')})
                    </option>
                  ))}
                </select>
              </div>

              {/* Store Security Password */}
              <div>
                <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-1.5">
                  Store Security Password
                </label>
                <div className="relative">
                  <span className="absolute inset-y-0 left-0 pl-3 flex items-center text-gray-400">
                    <Lock className="w-4 h-4" />
                  </span>
                  <input
                    type="password"
                    placeholder="Enter security password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full pl-9 pr-3 py-3 bg-white border border-gray-300 rounded-xl text-xs text-gray-900 focus:ring-2 focus:ring-blue-500 focus:outline-none shadow-sm"
                    required
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Section 2: Form Content Depending on Selected Tab */}
          <div className="space-y-4">
            <h3 className="text-xs font-extrabold uppercase tracking-wider text-gray-700">
              Step 2: Form Information
            </h3>

            <div>
              <label className="block text-xs font-bold text-gray-700 mb-1">Store Manager Name</label>
              <input
                type="text"
                placeholder="Enter manager full name"
                value={formData.managerName}
                onChange={(e) => handleInputChange('managerName', e.target.value)}
                className="w-full p-3 bg-gray-50 border border-gray-300 rounded-xl text-xs text-gray-900 focus:ring-2 focus:ring-blue-500 focus:outline-none"
                required
              />
            </div>

            {/* Dynamic Fields per Tab */}
            {activeTab === 'marketing' && (
              <div>
                <label className="block text-xs font-bold text-gray-700 mb-1">Marketing Campaign Type</label>
                <select
                  value={formData.marketingCampaign}
                  onChange={(e) => handleInputChange('marketingCampaign', e.target.value)}
                  className="w-full p-3 bg-gray-50 border border-gray-300 rounded-xl text-xs text-gray-900 focus:ring-2 focus:ring-blue-500 focus:outline-none"
                >
                  <option value="Social Media Local Ads">Social Media Local Ads</option>
                  <option value="Local Newspaper & Pamphlets">Local Newspaper & Pamphlets</option>
                  <option value="Influencer & Community Rides">Influencer & Community Rides</option>
                  <option value="Google Maps Local Business Setup">Google Maps Local Business Setup</option>
                </select>
              </div>
            )}

            {activeTab === 'daily' && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-gray-700 mb-1">Daily Bicycle Sales Count</label>
                  <input
                    type="number"
                    placeholder="e.g. 5"
                    value={formData.dailySalesCount}
                    onChange={(e) => handleInputChange('dailySalesCount', e.target.value)}
                    className="w-full p-3 bg-gray-50 border border-gray-300 rounded-xl text-xs text-gray-900 focus:ring-2 focus:ring-blue-500 focus:outline-none"
                    required
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-gray-700 mb-1">Daily Revenue (₹)</label>
                  <input
                    type="number"
                    placeholder="e.g. 75000"
                    value={formData.dailyRevenue}
                    onChange={(e) => handleInputChange('dailyRevenue', e.target.value)}
                    className="w-full p-3 bg-gray-50 border border-gray-300 rounded-xl text-xs text-gray-900 focus:ring-2 focus:ring-blue-500 focus:outline-none"
                    required
                  />
                </div>
              </div>
            )}

            {activeTab === 'ops' && (
              <div>
                <label className="block text-xs font-bold text-gray-700 mb-1">Inventory & Stock Update Notes</label>
                <textarea
                  rows="3"
                  placeholder="Mention any out-of-stock models or maintenance notes..."
                  value={formData.inventoryNotes}
                  onChange={(e) => handleInputChange('inventoryNotes', e.target.value)}
                  className="w-full p-3 bg-gray-50 border border-gray-300 rounded-xl text-xs text-gray-900 focus:ring-2 focus:ring-blue-500 focus:outline-none"
                ></textarea>
              </div>
            )}
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            className="w-full py-3.5 bg-blue-600 hover:bg-blue-700 text-white font-bold text-sm rounded-2xl shadow-lg hover:shadow-xl transition-all duration-200 flex items-center justify-center gap-2 cursor-pointer"
          >
            <Send className="w-4 h-4" />
            <span>Validate & Submit Form</span>
          </button>
        </form>

        <div className="text-center pt-3 border-t border-gray-100">
          <span className="text-[11px] text-gray-400 font-mono">
            Pure Frontend Verification • All 70 TCW Store Credentials Loaded
          </span>
        </div>
      </div>
    </div>
  );
}
