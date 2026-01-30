import React, { useState } from 'react';
import { Search, Filter, Download, MoreHorizontal } from 'lucide-react';

import SecondaryButton from '../../components/ui/SecondaryButton';
import StatusBadge from '../../components/ui/StatusBadge';

export default function OrdersControlCenter({ orders, onSelectOrder }) {
  const [searchTerm, setSearchTerm] = useState('');
  const filteredOrders = orders.filter(o => 
    o.client.toLowerCase().includes(searchTerm.toLowerCase()) || 
    o.id.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row gap-4 items-center bg-white p-4 rounded-2xl border border-slate-200 shadow-sm">
        <div className="relative flex-1 w-full">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
          <input 
            type="text" placeholder="Search by ID or client..." 
            className="w-full pl-12 pr-4 py-3 bg-slate-50 border border-slate-100 rounded-xl text-sm font-bold focus:outline-none focus:bg-white transition-all"
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        <div className="flex gap-2 w-full md:w-auto">
          <SecondaryButton icon={Filter}>Filters</SecondaryButton>
          <SecondaryButton icon={Download}>Export</SecondaryButton>
        </div>
      </div>

      <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-sm">
        <table className="w-full text-left min-w-[1000px]">
          <thead className="bg-slate-50 border-b">
            <tr className="text-[10px] font-black text-slate-400 uppercase tracking-widest">
              <th className="py-5 px-8">Order #</th>
              <th className="py-5 px-6">Client / Lot</th>
              <th className="py-5 px-6">Stage Progress</th>
              <th className="py-5 px-6">Status</th>
              <th className="py-5 px-6">Deadline</th>
              <th className="py-5 px-8 text-right">Valuation</th>
              <th className="py-5 px-4"></th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {filteredOrders.map((o) => (
              <tr key={o.id} onClick={() => onSelectOrder(o)} className="hover:bg-slate-50 transition-colors cursor-pointer group">
                <td className="py-6 px-8 font-black text-blue-600 text-sm">{o.id}</td>
                <td className="py-6 px-6">
                  <p className="font-bold text-sm text-slate-800">{o.client}</p>
                  <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mt-1">Lot: {o.lot}</p>
                </td>
                <td className="py-6 px-6">
                  <div className="w-32 space-y-1.5">
                    <div className="flex justify-between text-[9px] font-black uppercase text-slate-500">
                      <span>{o.stage}</span>
                      <span className="text-blue-600">65%</span>
                    </div>
                    <div className="h-1.5 w-full bg-slate-100 rounded-full overflow-hidden">
                      <div className="h-full bg-blue-500 w-[65%]"></div>
                    </div>
                  </div>
                </td>
                <td className="py-6 px-6"><StatusBadge status={o.status} /></td>
                <td className="py-6 px-6 font-bold text-xs text-slate-500">{o.dueDate}</td>
                <td className="py-6 px-8 text-right font-black text-slate-900">${o.cost.toLocaleString()}</td>
                <td className="py-6 px-4 text-right"><MoreHorizontal className="text-slate-300" size={18} /></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};
