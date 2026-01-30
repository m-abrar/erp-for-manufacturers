import React from 'react';

export default function SecondaryButton({ children, onClick, icon: Icon, className = "" }) {
  return (
    <button
      onClick={onClick}
      className={`flex items-center justify-center gap-2 px-6 py-3 bg-white border border-slate-200 hover:bg-slate-50 text-slate-700 rounded-lg transition-all font-bold text-sm active:scale-95 ${className}`}
    >
      {Icon && <Icon size={18} />}
      {children}
    </button>
  );
}
