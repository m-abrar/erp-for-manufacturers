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


// // Mocking imported UI components
// const PrimaryButton = ({ children, icon: Icon, className, onClick, disabled }) => (
//   <button 
//     disabled={disabled}
//     onClick={onClick}
//     className={`bg-blue-600 hover:bg-blue-700 disabled:opacity-50 text-white font-black text-xs uppercase tracking-widest py-3 px-6 rounded-xl flex items-center justify-center gap-2 transition-all active:scale-[0.98] ${className}`}
//   >
//     {Icon && <Icon size={16} />}
//     {children}
//   </button>
// );