import React, { useState } from 'react';
import { Search, Filter, Download, MoreHorizontal, Layers } from 'lucide-react';

import SecondaryButton from '../../components/ui/SecondaryButton';
import StatusBadge from '../../components/ui/StatusBadge';

const ArticlesControlCenter = ({ items, onSelectArticle }) => {
  const [searchTerm, setSearchTerm] = useState('');

  const filteredItems = items.filter(i =>
    i.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    i.sku.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="space-y-6">
      {/* ACTION BAR */}
      <div className="flex flex-col md:flex-row gap-4 items-center bg-white p-4 rounded-2xl border border-slate-200 shadow-sm">
        <div className="relative flex-1 w-full">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
          <input 
            type="text" 
            placeholder="Search by article name or SKU..." 
            className="w-full pl-12 pr-4 py-3 bg-slate-50 border border-slate-100 rounded-xl text-sm font-bold focus:outline-none focus:bg-white transition-all placeholder:text-slate-400"
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        <div className="flex gap-2 w-full md:w-auto">
          <SecondaryButton icon={Filter}>Categories</SecondaryButton>
          <SecondaryButton icon={Download}>Export List</SecondaryButton>
        </div>
      </div>

      {/* DATA TABLE */}
      <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-sm">
        <table className="w-full text-left min-w-[1000px]">
          <thead className="bg-slate-50 border-b">
            <tr className="text-[10px] font-black text-slate-400 uppercase tracking-widest">
              <th className="py-5 px-8">Article Specification</th>
              <th className="py-5 px-6">Production Flow</th>
              <th className="py-5 px-6">Category</th>
              <th className="py-5 px-6">Status</th>
              <th className="py-5 px-8 text-right">Unit Costing</th>
              <th className="py-5 px-4"></th>
            </tr>
          </thead>
          
          <tbody className="divide-y divide-slate-100">
            {filteredItems.map((item) => {
              const totalCost = item.processes.reduce((a, p) => a + (p.cost || 0), 0);
              
              return (
                <tr 
                  key={item.id} 
                  onClick={() => onSelectArticle?.(item)}
                  className="hover:bg-slate-50 transition-colors cursor-pointer group"
                >
                  <td className="py-6 px-8">
                    <p className="font-black text-sm text-slate-800 group-hover:text-blue-600 transition-colors">
                      {item.name}
                    </p>
                    <p className="text-[10px] font-black text-blue-600 uppercase tracking-tighter mt-0.5">
                      {item.sku}
                    </p>
                  </td>

                  <td className="py-6 px-6">
                    <div className="flex items-center gap-3">
                      <div className="flex -space-x-1.5">
                        {item.processes.slice(0, 3).map((_, idx) => (
                          <div key={idx} className="w-5 h-5 rounded-full bg-slate-200 border-2 border-white flex items-center justify-center">
                            <div className="w-1 h-1 bg-slate-400 rounded-full" />
                          </div>
                        ))}
                        {item.processes.length > 3 && (
                          <div className="w-5 h-5 rounded-full bg-blue-50 border-2 border-white flex items-center justify-center">
                            <span className="text-[8px] font-black text-blue-600">+{item.processes.length - 3}</span>
                          </div>
                        )}
                      </div>
                      <span className="text-[10px] font-black text-slate-500 uppercase">
                        {item.processes.length} Stages
                      </span>
                    </div>
                  </td>

                  <td className="py-6 px-6">
                    <span className="text-xs font-bold text-slate-500 bg-slate-100 px-2.5 py-1 rounded-lg">
                      {item.category || 'General'}
                    </span>
                  </td>

                  <td className="py-6 px-6">
                    <StatusBadge status={item.status || "Healthy"} />
                  </td>

                  <td className="py-6 px-8 text-right font-black text-slate-900 tabular-nums">
                    ${totalCost.toLocaleString(undefined, { minimumFractionDigits: 2 })}
                  </td>

                  <td className="py-6 px-4 text-right">
                    <div className="p-2 hover:bg-slate-200 rounded-lg inline-block transition-colors">
                      <MoreHorizontal className="text-slate-300 group-hover:text-slate-500" size={18} />
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>

        {/* EMPTY STATE */}
        {filteredItems.length === 0 && (
          <div className="py-20 text-center">
            <Layers className="mx-auto text-slate-200 mb-4" size={40} />
            <p className="text-sm font-bold text-slate-400">No articles found matching your search.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default ArticlesControlCenter;