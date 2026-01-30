import React from 'react';
import {
  LayoutDashboard, Layers, Tag, Users, BarChart3, Settings,
  Package, User as UserIcon, MapPin
} from 'lucide-react';
export default function Sidebar({ activeTab, setActiveTab, isOpen }) {
  const navItems = [
    { id: 'Dashboard', icon: LayoutDashboard },
    { id: 'Production Orders', icon: Layers },
    { id: 'Articles', icon: Tag },
    { id: 'Clients', icon: Users },
    { id: 'Reports', icon: BarChart3 },
    { id: 'Settings', icon: Settings },
  ];

  return (
    <aside className={`fixed inset-y-0 left-0 z-50 w-64 bg-slate-900 text-white transform transition-transform duration-300 ease-in-out ${isOpen ? 'translate-x-0' : '-translate-x-full'} lg:relative lg:translate-x-0`}>
      <div className="h-full flex flex-col">
        <div className="p-8 border-b border-slate-800">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-blue-600 rounded-xl flex items-center justify-center font-bold text-white shadow-xl rotate-3">
              <Package size={22} />
            </div>
            <span className="font-black text-xl tracking-tighter uppercase italic">Lebrince<span className="text-blue-500 font-normal">Mfg</span></span>
          </div>
        </div>
        
        <nav className="flex-1 px-4 py-6 space-y-1 overflow-y-auto">
          <p className="text-[10px] font-black text-slate-500 uppercase tracking-[0.2em] px-4 mb-4">Main Menu</p>
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`w-full flex items-center gap-4 px-4 py-3.5 rounded-xl transition-all font-bold text-sm relative group ${activeTab === item.id ? 'bg-blue-600 text-white shadow-lg shadow-blue-600/20' : 'text-slate-400 hover:bg-slate-800/50 hover:text-white'}`}
            >
              <item.icon size={18} />
              {item.id}
            </button>
          ))}

          <div className="pt-8 px-4">
            <p className="text-[10px] font-black text-slate-500 uppercase tracking-[0.2em] mb-4">Active Lab</p>
            <div className="bg-slate-800/40 p-4 rounded-2xl border border-slate-800/50">
               <div className="flex items-center gap-2 mb-3">
                 <div className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse"></div>
                 <span className="text-[10px] font-black uppercase text-slate-300">Stitching Line A</span>
               </div>
               <div className="h-1 bg-slate-700 rounded-full overflow-hidden">
                 <div className="h-full bg-emerald-500 w-[92%]"></div>
               </div>
            </div>
          </div>
        </nav>

        <div className="p-4 border-t border-slate-800 bg-slate-900/50">
          <div className="bg-slate-800/50 p-4 rounded-2xl space-y-3">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 bg-slate-700 rounded-xl flex items-center justify-center text-slate-300 border border-slate-600"><UserIcon size={18} /></div>
              <div className="min-w-0">
                <p className="text-xs font-black text-white truncate">Hussnain</p>
                <p className="text-[9px] text-slate-500 font-bold uppercase tracking-widest">Administrator</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <div className="w-9 h-9 bg-slate-700 rounded-xl flex items-center justify-center text-slate-300 border border-slate-600 shrink-0"><MapPin size={18} /></div>
              <p className="text-[9px] text-slate-400 leading-tight font-bold uppercase">Hajipura Road,<br />Sialkot, PK</p>
            </div>
          </div>
        </div>
      </div>
    </aside>
  );
};
