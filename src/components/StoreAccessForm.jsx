import React, { useState } from 'react';
import { ShieldCheck, Lock, AlertCircle, CheckCircle2, Store } from 'lucide-react';

// Complete dictionary of 70 Store IDs and Passwords from PDF
export const STORE_CREDENTIALS = {
  "TCW01": "X7KPA",
  "TCW02": "M4QTR",
  "TCW03": "Z8NLP",
  "TCW04": "H5WXC",
  "TCW05": "R2JMV",
  "TCW06": "B9QKF",
  "TCW07": "L3TYN",
  "TCW08": "P6DZR",
  "TCW09": "C8VHJ",
  "TCW10": "F2XLM",
  "TCW11": "G7QWP",
  "TCW12": "N5KTR",
  "TCW13": "Y3BXC",
  "TCW14": "D8PLM",
  "TCW15": "T6VQN",
  "TCW16": "J4HFK",
  "TCW17": "W9ZRC",
  "TCW18": "A5XTP",
  "TCW19": "U7LDM",
  "TCW20": "E3QNV",
  "TCW21": "K8YFH",
  "TCW22": "V2MJP",
  "TCW23": "S6RXT",
  "TCW24": "Q4LWC",
  "TCW25": "I9PZN",
  "TCW26": "O5DKR",
  "TCW27": "X3HVM",
  "TCW28": "B7QYT",
  "TCW29": "C2NLP",
  "TCW30": "M8WZF",
  "TCW31": "T4KXJ",
  "TCW32": "L6RQP",
  "TCW33": "F9YDM",
  "TCW34": "Z5HNC",
  "TCW35": "J3VTR",
  "TCW36": "P8QXL",
  "TCW37": "G2MKW",
  "TCW38": "D7LZF",
  "TCW39": "R5XHN",
  "TCW40": "U9CVP",
  "TCW41": "H4QJM",
  "TCW42": "N6YTK",
  "TCW43": "W8RLP",
  "TCW44": "A3DXF",
  "TCW45": "E7ZQN",
  "TCW46": "K5VMC",
  "TCW47": "O2TJR",
  "TCW48": "S9LPX",
  "TCW49": "Y4HWD",
  "TCW50": "I6QKF",
  "TCW51": "X8JRM",
  "TCW52": "B3VTN",
  "TCW53": "C5PLQ",
  "TCW54": "M7YXF",
  "TCW55": "T2HWC",
  "TCW56": "L9DKP",
  "TCW57": "F4ZRM",
  "TCW58": "G6QXT",
  "TCW59": "P3NVK",
  "TCW60": "D8LWF",
  "TCW61": "R5YJP",
  "TCW62": "U2XHN",
  "TCW63": "J7QMC",
  "TCW64": "V9TRK",
  "TCW65": "Z4LPD",
  "TCW66": "H6WQF",
  "TCW67": "N3XJT",
  "TCW68": "A8KRM",
  "TCW69": "E5VLP",
  "TCW70": "Q7YDN"
};

export default function StoreAccessForm({ onVerified }) {
  const [selectedStore, setSelectedStore] = useState('TCW01');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    if (!selectedStore) {
      setError('Please select a Store ID.');
      return;
    }

    if (!password) {
      setError('Please enter the password for this store.');
      return;
    }

    const expectedPassword = STORE_CREDENTIALS[selectedStore];

    if (expectedPassword && password.trim() === expectedPassword) {
      setSuccess(`Store ${selectedStore} successfully verified!`);
      setTimeout(() => {
        if (onVerified) onVerified(selectedStore);
      }, 600);
    } else {
      setError(`Invalid password for ${selectedStore}. Please check the PDF credential list.`);
    }
  };

  return (
    <div className="w-full max-w-md mx-auto bg-white rounded-2xl shadow-xl border border-gray-200 overflow-hidden text-gray-900">
      {/* Header Banner - Clean White Theme */}
      <div className="bg-white px-6 py-6 border-b border-gray-100 text-center relative">
        <div className="w-14 h-14 mx-auto mb-3 rounded-2xl bg-blue-50 border border-blue-100 flex items-center justify-center text-blue-600 shadow-sm">
          <Store className="w-7 h-7" />
        </div>
        <h2 className="text-2xl font-black text-gray-900 tracking-tight">
          TCW Store Login
        </h2>
        <p className="text-xs text-gray-500 mt-1">
          Select your Store ID and enter your password to gain access
        </p>
      </div>

      {/* Form Content */}
      <div className="p-6 bg-white space-y-5">
        {error && (
          <div className="flex items-center gap-2.5 p-3.5 text-xs font-semibold bg-red-50 text-red-700 rounded-xl border border-red-200 animate-in fade-in">
            <AlertCircle className="w-4 h-4 shrink-0 text-red-500" />
            <span>{error}</span>
          </div>
        )}

        {success && (
          <div className="flex items-center gap-2.5 p-3.5 text-xs font-semibold bg-emerald-50 text-emerald-700 rounded-xl border border-emerald-200 animate-in fade-in">
            <CheckCircle2 className="w-4 h-4 shrink-0 text-emerald-500" />
            <span>{success}</span>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Store ID Selection Dropdown */}
          <div>
            <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-1.5">
              Select Store ID (TCW01 - TCW70)
            </label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-gray-400">
                <ShieldCheck className="w-4 h-4" />
              </div>
              <select
                value={selectedStore}
                onChange={(e) => setSelectedStore(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 bg-gray-50 border border-gray-300 text-gray-900 rounded-xl text-sm font-semibold focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all cursor-pointer"
              >
                {Object.keys(STORE_CREDENTIALS).map((storeId) => (
                  <option key={storeId} value={storeId}>
                    {storeId} (Team Cycle World Store {storeId.replace('TCW', '')})
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Password Input */}
          <div>
            <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-1.5">
              Password
            </label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-gray-400">
                <Lock className="w-4 h-4" />
              </div>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter password..."
                className="w-full pl-10 pr-4 py-2.5 bg-gray-50 border border-gray-300 text-gray-900 rounded-xl text-sm font-medium focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all"
                required
              />
            </div>
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            className="w-full py-3 px-4 bg-blue-600 hover:bg-blue-700 text-white font-bold text-sm rounded-xl shadow-md hover:shadow-lg transition-all duration-200 cursor-pointer active:scale-[0.99]"
          >
            Verify & Unlock Presentation
          </button>
        </form>

        <div className="pt-3 text-center border-t border-gray-100">
          <span className="text-[11px] text-gray-400 font-mono">
            Authorized TCW Partner & Store Verification System
          </span>
        </div>
      </div>
    </div>
  );
}
