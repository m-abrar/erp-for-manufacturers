import React from 'react';
import {
  Activity, Clock, DollarSign, TrendingUp, History,
  ChevronRight, Briefcase, FileSpreadsheet
} from 'lucide-react';

import StatusBadge from '../../components/ui/StatusBadge';

export default function DashboardView({ orders }) {
  const stats = [
    { label: 'Active Orders', value: '14', icon: Activity, color: 'text-blue-600', bg: 'bg-blue-50', trend: '+2 this week' },
    { label: 'Critical Deadlines', value: '03', icon: Clock, color: 'text-rose-600', bg: 'bg-rose-50', trend: 'Expiring today' },
    { label: 'Monthly Revenue', value: '$248k', icon: DollarSign, color: 'text-emerald-600', bg: 'bg-emerald-50', trend: '85% of target' },
  ];

  const pipeline = [
    { label: 'Cutting Unit', value: 85, color: 'bg-blue-500' },
    { label: 'Stitching Lab', value: 62, color: 'bg-indigo-500' },
    { label: 'Finishing Line', value: 40, color: 'bg-emerald-500' },
  ];

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {stats.map((stat) => (
          <div key={stat.label} className="bg-white p-6 rounded-2xl border border-slate-200 flex items-center gap-5 hover:shadow-md transition-all group">
            <div className={`w-14 h-14 rounded-xl ${stat.bg} ${stat.color} flex items-center justify-center group-hover:scale-105 transition-transform`}><stat.icon size={28} /></div>
            <div>
              <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">{stat.label}</p>
              <p className="text-2xl font-black text-slate-900 tracking-tight">{stat.value}</p>
              <p className={`text-[9px] font-bold mt-1 ${stat.color}`}>{stat.trend}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        <div className="lg:col-span-4 bg-white p-8 rounded-2xl border border-slate-200 flex flex-col">
          <h3 className="text-xs font-black text-slate-800 uppercase tracking-widest flex items-center gap-2 mb-8">
            <TrendingUp size={16} className="text-blue-600" /> Live Pipeline Load
          </h3>
          <div className="flex-1 space-y-7">
            {pipeline.map((stage) => (
              <div key={stage.label} className="space-y-2.5">
                <div className="flex justify-between items-end">
                  <span className="text-xs font-bold text-slate-600">{stage.label}</span>
                  <span className="text-xs font-black text-slate-900">{stage.value}%</span>
                </div>
                <div className="h-2 w-full bg-slate-100 rounded-full overflow-hidden">
                  <div className={`h-full ${stage.color} transition-all duration-1000`} style={{ width: `${stage.value}%` }} />
                </div>
              </div>
            ))}
          </div>
          <button className="mt-8 text-xs font-black text-blue-600 uppercase py-3 bg-blue-50 rounded-xl hover:bg-blue-100 transition-colors">
            Optimize Workflow
          </button>
        </div>

        <div className="lg:col-span-8 space-y-6">
          <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
            <div className="px-8 py-5 border-b border-slate-100 flex justify-between items-center bg-white">
              <h3 className="text-xs font-black text-slate-800 uppercase tracking-widest">Priority Backlog</h3>
              <History size={16} className="text-slate-400" />
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left">
                <thead>
                  <tr className="text-[10px] font-bold text-slate-400 uppercase bg-slate-50/50">
                    <th className="py-4 px-8">Order ID</th>
                    <th className="py-4 px-6">Client</th>
                    <th className="py-4 px-8 text-right">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {orders.slice(0, 4).map((o) => (
                    <tr key={o.id} className="hover:bg-slate-50/50 transition-colors cursor-pointer">
                      <td className="py-4 px-8 font-black text-blue-600 text-xs">{o.id}</td>
                      <td className="py-4 px-6 font-bold text-xs text-slate-800">{o.client}</td>
                      <td className="py-4 px-8 text-right"><StatusBadge status={o.status} /></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4">
             <div className="bg-indigo-600 p-6 rounded-2xl text-white flex flex-col justify-between h-36 group cursor-pointer overflow-hidden relative">
                <Briefcase size={60} className="absolute -right-2 -top-2 opacity-10 group-hover:scale-110 transition-transform" />
                <h4 className="font-black text-lg">Vendor List</h4>
                <div className="text-[10px] font-bold text-indigo-200 uppercase tracking-widest flex items-center gap-2">12 Updates <ChevronRight size={14}/></div>
             </div>
             <div className="bg-slate-900 p-6 rounded-2xl text-white flex flex-col justify-between h-36 group cursor-pointer overflow-hidden relative">
                <FileSpreadsheet size={60} className="absolute -right-2 -top-2 opacity-10 group-hover:scale-110 transition-transform" />
                <h4 className="font-black text-lg">Export Batch</h4>
                <div className="text-[10px] font-bold text-slate-400 uppercase tracking-widest flex items-center gap-2">Ready <ChevronRight size={14}/></div>
             </div>
          </div>
        </div>
      </div>
    </div>
  );
};