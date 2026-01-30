import React from 'react';
import { Menu, Clock, Bell } from 'lucide-react';


export default function Header({ onMenuClick }) {
  return (
  <header className="h-20 bg-white border-b border-slate-200 flex items-center justify-between px-6 sm:px-10 sticky top-0 z-40">
    <div className="flex items-center gap-6">
      <button onClick={onMenuClick} className="lg:hidden p-2 text-slate-600 hover:bg-slate-100 rounded-lg"><Menu size={24} /></button>
      <div className="hidden md:flex items-center gap-3">
         <div className="px-3 py-1 bg-slate-100 rounded-full text-[10px] font-black text-slate-500 uppercase tracking-widest border border-slate-200">v2.9.1-STABLE</div>
         <div className="flex items-center gap-2 text-[10px] font-black text-emerald-600 uppercase tracking-widest">
           <div className="w-1.5 h-1.5 bg-emerald-500 rounded-full"></div> Server Online
         </div>
      </div>
    </div>
    
    <div className="flex items-center gap-6">
      <div className="hidden lg:flex items-center gap-2 px-4 py-2 bg-slate-50 rounded-xl">
         <Clock size={14} className="text-slate-400" />
         <span className="text-xs font-black text-slate-600 tabular-nums uppercase tracking-wider">01:24 AM GMT+5</span>
      </div>
      <button className="p-2.5 text-slate-400 hover:text-blue-600 relative transition-colors">
        <Bell size={22} />
        <span className="absolute top-2 right-2 w-2.5 h-2.5 bg-rose-500 rounded-full border-2 border-white"></span>
      </button>
      <div className="w-11 h-11 rounded-2xl bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center text-white font-black text-sm shadow-lg shadow-blue-500/20">NM</div>
    </div>
  </header>
);
};