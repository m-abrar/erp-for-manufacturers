import React, { useState, useMemo } from 'react';
import SectionHeader from './SectionHeader';  
import FormField from './FormField';

const Input = ({ className = "", ...props }) => (
  <input
    {...props}
    className={`w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm font-bold focus:bg-white focus:border-blue-400 outline-none transition-all ${className}`}
  />
);

const MOCK_CLIENTS = ['Nike Global', 'Adidas Ltd', 'Lululemon', 'Zara Group', 'H&M Global', 'Uniqlo'];

const OrderInformationForm = ({ formData, onInputChange }) => {
  const [clientSearch, setClientSearch] = useState(formData.client || '');
  const [showClients, setShowClients] = useState(false);

  const filteredClients = useMemo(() => 
    MOCK_CLIENTS.filter(c => c.toLowerCase().includes(clientSearch.toLowerCase())),
    [clientSearch]
  );

  return (
    <div className="bg-white p-8 rounded-3xl border border-slate-200 shadow-sm space-y-8">
      <div className="flex items-center justify-between border-b border-slate-100 pb-5">
        <SectionHeader title="Order Information" />
        <div className="px-3 py-1 bg-blue-50 rounded-full">
           <span className="text-[10px] font-black text-blue-600 uppercase tracking-wider">Draft Mode</span>
        </div>
      </div>

      <div className="space-y-8">
        {/* Group 1: Logistics & Reference */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <FormField label="Client Name" className="relative md:col-span-1">
            <Input 
              value={clientSearch} 
              onChange={(e) => { setClientSearch(e.target.value); setShowClients(true); }}
              onFocus={() => setShowClients(true)}
              placeholder="Search..." 
            />
            {showClients && clientSearch && (
              <div className="absolute z-50 mt-2 w-full bg-white border border-slate-200 rounded-xl shadow-xl overflow-hidden">
                {filteredClients.map(c => (
                  <button 
                    key={c}
                    onClick={() => { setClientSearch(c); onInputChange('client', c); setShowClients(false); }}
                    className="w-full text-left px-4 py-3 text-sm font-bold hover:bg-blue-50 transition-colors"
                  >{c}</button>
                ))}
              </div>
            )}
          </FormField>

          <FormField label="PO Number">
            <Input 
              value={formData.poNumber} 
              onChange={(e) => onInputChange('poNumber', e.target.value)} 
              placeholder="PO-0000" 
            />
          </FormField>

          <FormField label="Lot Number">
            <Input 
              value={formData.lot} 
              onChange={(e) => onInputChange('lot', e.target.value)} 
              placeholder="L-000" 
            />
          </FormField>
        </div>

        {/* Separator Line with Icon */}
        <div className="relative">
          <div className="absolute inset-0 flex items-center"><div className="w-full border-t border-slate-100"></div></div>
          <div className="relative flex justify-center text-xs uppercase"><span className="bg-white px-2 text-slate-300 font-bold tracking-widest">Schedule</span></div>
        </div>

        {/* Group 2: Timeline */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <FormField label="Order Date">
            <Input 
              type="date" 
              value={formData.orderDate} 
              onChange={(e) => onInputChange('orderDate', e.target.value)} 
              className="text-slate-500"
            />
          </FormField>

          <FormField label="Due Date">
            <Input 
              type="date" 
              value={formData.dueDate} 
              onChange={(e) => onInputChange('dueDate', e.target.value)}
              className="text-blue-600" 
            />
          </FormField>
        </div>
      </div>
    </div>
  );
};

export default OrderInformationForm;