import React, { useState } from 'react';
import { Megaphone, Lock, ShieldCheck, CheckCircle2, AlertCircle, Send } from 'lucide-react';
import { TCW_STORE_CREDENTIALS } from './StoreOperationsForms';

export default function DigitalMarketingFormView() {
  const [selectedStore, setSelectedStore] = useState('TCW01');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [managerName, setManagerName] = useState('');
  const [channel, setChannel] = useState('Meta Ads (Facebook & Instagram Local Hyper-Targeting)');
  const [budget, setBudget] = useState('');
  const [leads, setLeads] = useState('');
  const [notes, setNotes] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    const expectedPass = TCW_STORE_CREDENTIALS[selectedStore];
    if (!expectedPass || password.trim() !== expectedPass) {
      setError(`Incorrect password for ${selectedStore}. Please check TCW credential PDF.`);
      return;
    }

    setSuccess(`✓ Validation Passed! Store Digital Marketing Implementation submitted for Store ${selectedStore}.`);
    setPassword('');
  };

  return (
    <div className="w-full max-w-2xl mx-auto bg-white rounded-3xl shadow-2xl border border-gray-200 overflow-hidden text-gray-900 font-sans my-6">
      <div className="bg-gradient-to-r from-blue-600 via-indigo-600 to-sky-500 p-6 text-white text-center">
        <div className="w-12 h-12 mx-auto mb-2 bg-white/10 backdrop-blur-md rounded-2xl flex items-center justify-center border border-white/20">
          <Megaphone className="w-6 h-6 text-white" />
        </div>
        <h1 className="text-2xl font-black uppercase tracking-tight">Store Digital Marketing Implementation</h1>
        <p class="text-xs text-blue-100 mt-1">Official Store Digital Campaign & Promotion Reporting Form</p>
      </div>

      <div className="p-6 sm:p-8 space-y-6 bg-white">
        {error && (
          <div className="flex items-center gap-3 p-4 text-xs font-semibold bg-red-50 text-red-700 rounded-2xl border border-red-200">
            <AlertCircle className="w-5 h-5 shrink-0 text-red-500" />
            <span>{error}</span>
          </div>
        )}

        {success && (
          <div className="flex items-center gap-3 p-4 text-xs font-semibold bg-emerald-50 text-emerald-700 rounded-2xl border border-emerald-200">
            <CheckCircle2 className="w-5 h-5 shrink-0 text-emerald-500" />
            <span>{success}</span>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-5">
          <div className="bg-gray-50 p-5 rounded-2xl border border-gray-200 space-y-4">
            <h2 className="text-xs font-extrabold uppercase text-blue-600 flex items-center gap-1.5">
              <ShieldCheck className="w-4 h-4" />
              <span>Step 1: Store Authentication</span>
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-gray-700 uppercase mb-1">Select Store ID (TCW01 - TCW70) *</label>
                <select value={selectedStore} onChange={(e) => setSelectedStore(e.target.value)} className="w-full p-3 bg-white border border-gray-300 rounded-xl text-xs font-bold focus:ring-2 focus:ring-blue-500 focus:outline-none">
                  {Object.keys(TCW_STORE_CREDENTIALS).map((id) => (
                    <option key={id} value={id}>{id} (TCW Store {id.replace('TCW', '')})</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-xs font-bold text-gray-700 uppercase mb-1">Store Password *</label>
                <div className="relative">
                  <span className="absolute inset-y-0 left-0 pl-3 flex items-center text-gray-400"><Lock className="w-4 h-4" /></span>
                  <input type="password" placeholder="Enter password..." value={password} onChange={(e) => setPassword(e.target.value)} required className="w-full pl-9 pr-3 py-3 bg-white border border-gray-300 rounded-xl text-xs focus:ring-2 focus:ring-blue-500 focus:outline-none" />
                </div>
              </div>
            </div>
          </div>

          <div className="space-y-4">
            <h2 className="text-xs font-extrabold uppercase text-gray-700">Step 2: Marketing Input</h2>
            <div>
              <label className="block text-xs font-bold text-gray-700 mb-1">Store Manager Name *</label>
              <input type="text" placeholder="e.g. Rajesh Kumar" value={managerName} onChange={(e) => setManagerName(e.target.value)} required className="w-full p-3 bg-gray-50 border border-gray-300 rounded-xl text-xs focus:ring-2 focus:ring-blue-500 focus:outline-none" />
            </div>
            <div>
              <label className="block text-xs font-bold text-gray-700 mb-1">Marketing Channel *</label>
              <select value={channel} onChange={(e) => setChannel(e.target.value)} className="w-full p-3 bg-gray-50 border border-gray-300 rounded-xl text-xs focus:ring-2 focus:ring-blue-500 focus:outline-none">
                <option>Meta Ads (Facebook & Instagram Local Hyper-Targeting)</option>
                <option>Google My Business & Maps Local SEO Setup</option>
                <option>WhatsApp Business Broadcast & Offers Campaign</option>
                <option>Local Influencer & Cycling Community Ride Event</option>
              </select>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-gray-700 mb-1">Budget Spent (₹) *</label>
                <input type="number" placeholder="e.g. 5000" value={budget} onChange={(e) => setBudget(e.target.value)} required className="w-full p-3 bg-gray-50 border border-gray-300 rounded-xl text-xs focus:ring-2 focus:ring-blue-500 focus:outline-none" />
              </div>
              <div>
                <label className="block text-xs font-bold text-gray-700 mb-1">Inquiries Count *</label>
                <input type="number" placeholder="e.g. 45" value={leads} onChange={(e) => setLeads(e.target.value)} required className="w-full p-3 bg-gray-50 border border-gray-300 rounded-xl text-xs focus:ring-2 focus:ring-blue-500 focus:outline-none" />
              </div>
            </div>
            <div>
              <label className="block text-xs font-bold text-gray-700 mb-1">Campaign Notes</label>
              <textarea rows="3" placeholder="Provide notes..." value={notes} onChange={(e) => setNotes(e.target.value)} className="w-full p-3 bg-gray-50 border border-gray-300 rounded-xl text-xs focus:ring-2 focus:ring-blue-500 focus:outline-none"></textarea>
            </div>
          </div>

          <button type="submit" className="w-full py-4 bg-gradient-to-r from-blue-600 via-indigo-600 to-sky-600 hover:opacity-95 text-white font-black text-sm uppercase tracking-wider rounded-2xl shadow-lg transition duration-200 flex items-center justify-center gap-2 cursor-pointer">
            <Send className="w-4 h-4" />
            <span>Validate & Submit Marketing Form</span>
          </button>
        </form>
      </div>
    </div>
  );
}
