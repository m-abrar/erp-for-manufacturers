import React, { useState, useMemo } from 'react';
import {
  Trash2, Download,
  Save, Users, 
  ArrowLeft,
  ChevronDown,
  AlertCircle,
  Plus,
  X,
  Search,
  Check
} from 'lucide-react';
import PrimaryButton from '../../components/ui/PrimaryButton';
import SecondaryButton from '../../components/ui/SecondaryButton';
import { Building2, Mail, Phone, Globe, MapPin, CreditCard } from 'lucide-react';
const InputField = ({ label, icon: Icon, ...props }) => (
  <div className="space-y-2">
    <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest px-1">{label}</label>
    <div className="relative">
      {Icon && (
        <Icon className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
      )}
      <input 
        {...props}
        className={`w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 pl-${Icon ? '12' : '4'} text-sm font-bold focus:bg-white focus:border-blue-400 outline-none transition-all`}
      />
    </div>
  </div>
);
const CreateClientView = ({ onBack, onSave }) => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    taxId: '',
    website: '',
    address: '',
    city: '',
    country: '',
    paymentTerms: 'Net 30',
    currency: 'USD',
    notes: ''
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    onSave({ ...formData, id: `CL-${Math.floor(Math.random() * 900) + 100}`, orders: 0, revenue: 0, status: 'Active' });
  };

  return (
    <form onSubmit={handleSubmit} className="grid grid-cols-1 lg:grid-cols-12 gap-8 animate-in slide-in-from-bottom-4 duration-500 pb-20">
      <div className="lg:col-span-8 space-y-6">
        <div className="bg-white p-8 rounded-2xl border border-slate-200 shadow-sm space-y-8">
          <div className="flex items-center gap-3 border-b border-slate-100 pb-6">
            <div className="w-12 h-12 bg-blue-600 rounded-xl flex items-center justify-center text-white shadow-lg">
              <Building2 size={24} />
            </div>
            <div>
              <h3 className="text-lg font-black text-slate-800 uppercase tracking-tight">Company Profile</h3>
              <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">Basic Identification & Logistics</p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <InputField 
              label="Legal Entity Name" 
              placeholder="e.g. Nike Global Inc." 
              value={formData.name}
              onChange={e => setFormData({...formData, name: e.target.value})}
              required
            />
            <InputField 
              label="Tax ID / VAT Registration" 
              placeholder="e.g. US-99203344" 
              value={formData.taxId}
              onChange={e => setFormData({...formData, taxId: e.target.value})}
            />
            <InputField 
              label="Primary Email" 
              icon={Mail}
              type="email"
              placeholder="logistics@company.com" 
              value={formData.email}
              onChange={e => setFormData({...formData, email: e.target.value})}
              required
            />
            <InputField 
              label="Phone Number" 
              icon={Phone}
              placeholder="+1 000 000 000" 
              value={formData.phone}
              onChange={e => setFormData({...formData, phone: e.target.value})}
            />
            <InputField 
              label="Company Website" 
              icon={Globe}
              placeholder="https://company.com" 
              value={formData.website}
              onChange={e => setFormData({...formData, website: e.target.value})}
            />
            <div className="space-y-2">
              <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest px-1">Default Payment Terms</label>
              <select 
                value={formData.paymentTerms}
                onChange={e => setFormData({...formData, paymentTerms: e.target.value})}
                className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm font-bold focus:bg-white focus:border-blue-400 outline-none transition-all appearance-none"
              >
                <option>Net 15</option>
                <option>Net 30</option>
                <option>Net 60</option>
                <option>Due on Receipt</option>
              </select>
            </div>
          </div>

          <div className="space-y-6 pt-6 border-t border-slate-100">
            <h4 className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">Shipping & Billing Address</h4>
            <InputField 
              label="Street Address" 
              icon={MapPin}
              placeholder="123 Production Blvd, Suite 400" 
              value={formData.address}
              onChange={e => setFormData({...formData, address: e.target.value})}
            />
            <div className="grid grid-cols-2 gap-6">
              <InputField 
                label="City / Region" 
                placeholder="New York" 
                value={formData.city}
                onChange={e => setFormData({...formData, city: e.target.value})}
              />
              <InputField 
                label="Country" 
                placeholder="United States" 
                value={formData.country}
                onChange={e => setFormData({...formData, country: e.target.value})}
              />
            </div>
          </div>
        </div>
      </div>

      <div className="lg:col-span-4 space-y-6">
        <div className="bg-slate-900 p-8 rounded-3xl shadow-xl shadow-slate-900/20 text-white space-y-6">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-blue-500 rounded-xl flex items-center justify-center">
              <CreditCard size={20} />
            </div>
            <h3 className="text-sm font-black uppercase tracking-widest">Financial Setup</h3>
          </div>
          
          <div className="space-y-4">
            <div className="p-4 bg-slate-800 rounded-2xl border border-slate-700">
              <p className="text-[10px] font-black text-slate-400 uppercase mb-2">Billing Currency</p>
              <div className="flex gap-2">
                {['USD', 'EUR', 'GBP'].map(curr => (
                  <button 
                    key={curr}
                    type="button"
                    onClick={() => setFormData({...formData, currency: curr})}
                    className={`flex-1 py-2 rounded-lg text-xs font-black transition-all ${formData.currency === curr ? 'bg-blue-600 text-white' : 'bg-slate-700 text-slate-400 hover:bg-slate-650'}`}
                  >
                    {curr}
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest px-1">Internal Notes</label>
              <textarea 
                rows="4"
                placeholder="Credit limits, special preferences..."
                value={formData.notes}
                onChange={e => setFormData({...formData, notes: e.target.value})}
                className="w-full bg-slate-800 border border-slate-700 rounded-2xl p-4 text-xs font-bold text-white focus:border-blue-500 outline-none resize-none transition-all"
              />
            </div>
          </div>
        </div>

        <div className="space-y-3">
          <PrimaryButton type="submit" className="w-full py-4 shadow-xl" icon={Save}>
            Create Client Record
          </PrimaryButton>
          <SecondaryButton onClick={onBack} className="w-full py-4" icon={ArrowLeft}>
            Cancel Registration
          </SecondaryButton>
        </div>
      </div>
    </form>
  );
};
export default CreateClientView;