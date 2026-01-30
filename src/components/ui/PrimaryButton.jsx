import React from 'react';

export default function PrimaryButton({ children, onClick, icon: Icon, className = "" }) {
  return (
    <button
      onClick={onClick}
      className={`flex items-center justify-center gap-2 px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition-all font-bold text-sm shadow-md shadow-blue-600/10 active:scale-95 ${className}`}
    >
      {Icon && <Icon size={18} />}
      {children}
    </button>
  );
}
