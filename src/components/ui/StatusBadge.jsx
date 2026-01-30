import React from 'react';

export default function StatusBadge({ status }) {
  const configs = {
    Planned: 'bg-slate-100 text-slate-600 border-slate-200',
    'In Progress': 'bg-blue-50 text-blue-700 border-blue-100',
    Completed: 'bg-emerald-50 text-emerald-700 border-emerald-100',
    Draft: 'bg-amber-50 text-amber-700 border-amber-100',
    Delayed: 'bg-rose-50 text-rose-700 border-rose-100'
  };

  return (
    <span className={`px-3 py-1 rounded-full border text-[10px] font-black uppercase tracking-widest ${configs[status]}`}>
      {status}
    </span>
  );
}



// export default function StatusBadge ({ status }) => {
//   const configs = {
//     'Planned': 'bg-slate-100 text-slate-600 border-slate-200',
//     'In Progress': 'bg-blue-50 text-blue-700 border-blue-100',
//     'Completed': 'bg-emerald-50 text-emerald-700 border-emerald-100',
//     'Draft': 'bg-amber-50 text-amber-700 border-amber-100',
//     'Delayed': 'bg-rose-50 text-rose-700 border-rose-100'
//   };
//   const config = configs[status] || configs['Planned'];
//   return (
//     <span className={`px-3 py-1 rounded-full border text-[10px] font-black uppercase tracking-widest ${config}`}>
//       {status}
//     </span>
//   );
// };  