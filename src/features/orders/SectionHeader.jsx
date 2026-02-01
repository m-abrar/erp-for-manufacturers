const SectionHeader = ({ title }) => (
  <h3 className="text-sm font-black text-slate-800 uppercase tracking-widest flex items-center gap-2">
    <div className="w-1.5 h-4 bg-blue-600 rounded-full" />
    {title}
  </h3>
);
export default SectionHeader;