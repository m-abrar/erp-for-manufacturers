import React, { useState } from 'react';
import { 
  Search, 
  Download, 
  Plus, 
  MoreHorizontal, 
  Users, 
  Mail, 
  MapPin 
} from 'lucide-react';

import PrimaryButton from '../../components/ui/PrimaryButton';
import SecondaryButton from '../../components/ui/SecondaryButton';
import StatusBadge from '../../components/ui/StatusBadge';

const ClientsIndexView = ({ clients, onAddClient, onSelectClient }) => {
  const [searchTerm, setSearchTerm] = useState('');
  
  const filteredClients = clients.filter(c => 
    c.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
    c.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
    c.id.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      {/* ACTION BAR */}
      <div className="flex flex-col md:flex-row gap-4 items-center bg-white p-4 rounded-2xl border border-slate-200 shadow-sm">
        <div className="relative flex-1 w-full">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
          <input 
            type="text"
            placeholder="Search clients by name, email or ID..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-12 pr-4 py-3 bg-slate-50 border border-slate-100 rounded-xl text-sm font-bold focus:outline-none focus:bg-white transition-all placeholder:text-slate-400"
          />
        </div>
        <div className="flex gap-2 w-full md:w-auto">
          <SecondaryButton icon={Download}>Export List</SecondaryButton>
          <PrimaryButton onClick={onAddClient} icon={Plus}>Add Client</PrimaryButton>
        </div>
      </div>

      {/* TABLE CONTAINER */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
        <table className="w-full text-left min-w-[1000px]">
          <thead className="bg-slate-50 border-b border-slate-200">
            <tr className="text-[10px] font-black text-slate-400 uppercase tracking-widest">
              <th className="py-5 px-8">Client Name</th>
              <th className="py-5 px-6">Contact & Location</th>
              <th className="py-5 px-6 text-center">Orders</th>
              <th className="py-5 px-6">Status</th>
              <th className="py-5 px-8 text-right">Total Revenue</th>
              <th className="py-5 px-4 w-16"></th>
            </tr>
          </thead>
          
          <tbody className="divide-y divide-slate-100">
            {filteredClients.map((client) => (
              <tr 
                key={client.id} 
                onClick={() => onSelectClient?.(client)}
                className="group hover:bg-slate-50 transition-colors cursor-pointer"
              >
                <td className="py-6 px-8">
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center font-black text-xs border border-blue-100 group-hover:bg-blue-600 group-hover:text-white transition-all">
                      {client.name.split(' ').map(n => n[0]).join('').toUpperCase()}
                    </div>
                    <div>
                      <p className="font-bold text-sm text-slate-800 group-hover:text-blue-600 transition-colors">
                        {client.name}
                      </p>
                      <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mt-0.5">
                        {client.id}
                      </p>
                    </div>
                  </div>
                </td>
                
                <td className="py-6 px-6">
                  <div className="space-y-1.5">
                    <div className="flex items-center gap-2 text-[11px] font-bold text-slate-500">
                      <Mail size={12} className="text-slate-300" /> {client.email}
                    </div>
                    <div className="flex items-center gap-2 text-[11px] font-bold text-slate-400">
                      <MapPin size={12} className="text-slate-300" /> {client.location}
                    </div>
                  </div>
                </td>

                <td className="py-6 px-6 text-center">
                   <span className="inline-flex items-center justify-center px-3 py-1 bg-slate-100 rounded-lg text-xs font-black text-slate-600">
                    {client.orders}
                   </span>
                </td>

                <td className="py-6 px-6">
                  <StatusBadge status={client.status} />
                </td>

                <td className="py-6 px-8 text-right font-black text-slate-900 tabular-nums">
                  ${client.revenue.toLocaleString()}
                </td>

                <td className="py-6 px-4 text-right">
                  <div className="p-2 hover:bg-slate-200 rounded-lg inline-block transition-colors">
                    <MoreHorizontal className="text-slate-300 group-hover:text-slate-500" size={18} />
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        {/* EMPTY STATE */}
        {filteredClients.length === 0 && (
          <div className="py-24 text-center">
            <div className="w-16 h-16 bg-slate-50 rounded-2xl flex items-center justify-center mx-auto mb-4 border border-slate-100">
              <Users size={32} className="text-slate-200" />
            </div>
            <p className="text-slate-400 font-black uppercase text-[10px] tracking-widest">
              No clients found matching your search
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default ClientsIndexView;