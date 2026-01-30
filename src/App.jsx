import React, { useState, useMemo, useEffect } from 'react';
import { 
  LayoutDashboard, 
  Layers, 
  Tag, 
  Users, 
  BarChart3, 
  Search, 
  Plus, 
  DollarSign, 
  Package, 
  Calendar, 
  Settings, 
  X, 
  Trash2, 
  Save, 
  CheckCircle2, 
  Clock, 
  Printer, 
  ChevronRight, 
  ArrowLeft,
  Filter,
  TrendingUp,
  AlertCircle,
  Download,
  Combine,
  MoreHorizontal,
  ExternalLink,
  Activity,
  FileText,
  ChevronDown,
  MapPin,
  User,
  Scissors,
  Wand2,
  Ship,
  ClipboardCheck
} from 'lucide-react';

/**
 * LEBRINCE APPAREL ERP - PRODUCTION ORDERS CONTROL CENTER
 * Location: Hajipura Road, Sialkot, Pakistan
 * Leadership: Hussnain (CEO) | Nouman (Floor Manager)
 */

// --- Shared UI Components ---

const PrimaryButton = ({ children, onClick, icon: Icon, className = "", type = "button" }) => (
  <button 
    type={type}
    onClick={onClick}
    className={`flex items-center justify-center gap-2 px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition-all font-bold text-sm shadow-md shadow-blue-600/10 ${className}`}
  >
    {Icon && <Icon size={18} />}
    {children}
  </button>
);

const SecondaryButton = ({ children, onClick, icon: Icon, className = "", type = "button" }) => (
  <button 
    type={type}
    onClick={onClick}
    className={`flex items-center justify-center gap-2 px-6 py-3 bg-white border border-slate-200 hover:bg-slate-50 text-slate-700 rounded-lg transition-all font-bold text-sm ${className}`}
  >
    {Icon && <Icon size={18} />}
    {children}
  </button>
);

const StatusBadge = ({ status }) => {
  const configs = {
    'Planned': 'bg-slate-100 text-slate-600 border-slate-200',
    'In Progress': 'bg-blue-50 text-blue-700 border-blue-100',
    'Completed': 'bg-emerald-50 text-emerald-700 border-emerald-100',
    'Draft': 'bg-amber-50 text-amber-700 border-amber-100',
    'Delayed': 'bg-rose-50 text-rose-700 border-rose-100'
  };
  const config = configs[status] || configs['Planned'];
  return (
    <span className={`px-3 py-1 rounded-full border text-[10px] font-black uppercase tracking-widest ${config}`}>
      {status}
    </span>
  );
};

// --- Mock Data ---

const MOCK_CLIENTS = ['Nike Global', 'Adidas Ltd', 'Lululemon', 'Zara Group', 'H&M Global', 'Uniqlo'];

const MOCK_ORDERS = [
  { id: 'PO-2024-001', client: 'Nike Global', articlesCount: 4, qty: 5000, status: 'In Progress', stage: 'Cutting', dueDate: '2024-03-15', cost: 42500, lot: 'L-882' },
  { id: 'PO-2024-002', client: 'Adidas Ltd', articlesCount: 2, qty: 2500, status: 'Planned', stage: 'Pending', dueDate: '2024-03-20', cost: 31000, lot: 'L-901' },
  { id: 'PO-2024-003', client: 'Lululemon', articlesCount: 1, qty: 1200, status: 'Completed', stage: 'Shipped', dueDate: '2024-01-30', cost: 18000, lot: 'L-742' },
  { id: 'PO-2024-004', client: 'Zara Group', articlesCount: 8, qty: 12000, status: 'Delayed', stage: 'Finishing', dueDate: '2024-02-10', cost: 98400, lot: 'L-112' },
  { id: 'PO-2024-005', client: 'H&M Global', articlesCount: 3, qty: 8500, status: 'In Progress', stage: 'Stitching', dueDate: '2024-03-25', cost: 56200, lot: 'L-205' },
  { id: 'PO-2024-006', client: 'Uniqlo', articlesCount: 5, qty: 9000, status: 'Planned', stage: 'Pending', dueDate: '2024-04-01', cost: 72000, lot: 'L-310' },
];

// --- Sub-Views ---

const ReportsView = () => {
  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="bg-white p-8 rounded-2xl border border-slate-200 shadow-sm">
          <h3 className="text-sm font-black text-slate-800 uppercase tracking-widest mb-6">Revenue Forecast</h3>
          <div className="h-64 flex items-end justify-between gap-2">
            {[45, 60, 40, 75, 55, 90, 100].map((h, i) => (
              <div key={i} className="flex-1 flex flex-col items-center gap-2">
                <div className="w-full bg-blue-600 rounded-t-lg transition-all duration-700" style={{ height: `${h}%` }}></div>
                <span className="text-[10px] font-bold text-slate-400">Wk {i+1}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-slate-900 p-8 rounded-2xl shadow-xl shadow-slate-900/20 text-white">
          <div className="flex justify-between items-start mb-8">
            <div>
              <h3 className="text-xs font-black text-blue-400 uppercase tracking-[0.2em]">Efficiency Rating</h3>
              <p className="text-3xl font-black mt-2">94.2%</p>
            </div>
            <TrendingUp className="text-emerald-400" size={32} />
          </div>
          <div className="space-y-4">
            <p className="text-xs text-slate-400 font-medium">Top Performing Departments:</p>
            <div className="flex flex-wrap gap-2">
              <span className="px-3 py-1 bg-slate-800 border border-slate-700 rounded-lg text-[10px] font-bold">Stitching Floor A</span>
              <span className="px-3 py-1 bg-slate-800 border border-slate-700 rounded-lg text-[10px] font-bold">Cutting Unit 2</span>
              <span className="px-3 py-1 bg-slate-800 border border-slate-700 rounded-lg text-[10px] font-bold">Final Packing</span>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-white p-8 rounded-2xl border border-slate-200 shadow-sm">
        <div className="flex justify-between items-center mb-6">
          <h3 className="text-sm font-black text-slate-800 uppercase tracking-widest">Client Distribution</h3>
          <SecondaryButton icon={Download}>Export CSV</SecondaryButton>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {MOCK_CLIENTS.map(client => (
            <div key={client} className="p-4 bg-slate-50 rounded-xl border border-slate-100">
              <p className="text-xs font-bold text-slate-500 mb-1">{client}</p>
              <p className="text-lg font-black text-slate-900">{(Math.random() * 50000).toLocaleString('en-US', { style: 'currency', currency: 'USD' })}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

const CreateOrderView = ({ onBack, onSave }) => {
  const [formData, setFormData] = useState({
    client: '',
    orderDate: new Date().toISOString().split('T')[0],
    dueDate: '',
    lotNumber: '',
    notes: '',
    articles: [
      { id: Date.now(), name: '', variant: 'M / Blue', qty: 0, unitCost: 0 }
    ]
  });

  const [clientSearch, setClientSearch] = useState('');
  const [showClientList, setShowClientList] = useState(false);

  const totalCost = useMemo(() => {
    return formData.articles.reduce((acc, art) => acc + (art.qty * art.unitCost), 0);
  }, [formData.articles]);

  const addArticle = () => {
    setFormData({
      ...formData,
      articles: [...formData.articles, { id: Date.now(), name: '', variant: 'M / Blue', qty: 0, unitCost: 0 }]
    });
  };

  const removeArticle = (id) => {
    if (formData.articles.length > 1) {
      setFormData({
        ...formData,
        articles: formData.articles.filter(a => a.id !== id)
      });
    }
  };

  const updateArticle = (id, field, value) => {
    setFormData({
      ...formData,
      articles: formData.articles.map(a => a.id === id ? { ...a, [field]: value } : a)
    });
  };

  const filteredClients = MOCK_CLIENTS.filter(c => 
    c.toLowerCase().includes(clientSearch.toLowerCase())
  );

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 animate-in slide-in-from-bottom-4 duration-500">
      <div className="lg:col-span-8 space-y-6">
        <div className="bg-white p-8 rounded-2xl border border-slate-200 shadow-sm space-y-6">
          <div className="flex items-center gap-2 mb-2">
            <div className="w-1 h-6 bg-blue-600 rounded-full" />
            <h3 className="text-sm font-black text-slate-800 uppercase tracking-widest">Order Information</h3>
          </div>
          
          <div className="grid grid-cols-2 gap-6">
            <div className="space-y-2 relative">
              <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Client Name</label>
              <div className="relative">
                <input 
                  type="text" 
                  placeholder="Search and select client..."
                  value={clientSearch}
                  onChange={(e) => { setClientSearch(e.target.value); setShowClientList(true); }}
                  onFocus={() => setShowClientList(true)}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm font-bold focus:outline-none focus:ring-2 focus:ring-blue-500/10"
                />
                <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-300" size={16} />
                
                {showClientList && clientSearch && (
                  <div className="absolute top-full left-0 right-0 mt-2 bg-white border border-slate-200 rounded-xl shadow-xl z-50 max-h-48 overflow-y-auto">
                    {filteredClients.map(client => (
                      <button 
                        key={client}
                        onClick={() => {
                          setClientSearch(client);
                          setFormData({...formData, client});
                          setShowClientList(false);
                        }}
                        className="w-full text-left px-4 py-3 text-sm font-bold hover:bg-blue-50 transition-colors"
                      >
                        {client}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            </div>
            <div className="space-y-2">
              <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Lot Number</label>
              <input 
                type="text" 
                placeholder="e.g. L-550"
                value={formData.lotNumber}
                onChange={(e) => setFormData({...formData, lotNumber: e.target.value})}
                className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm font-bold focus:outline-none"
              />
            </div>
            <div className="space-y-2">
              <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Order Date</label>
              <input 
                type="date" 
                value={formData.orderDate}
                onChange={(e) => setFormData({...formData, orderDate: e.target.value})}
                className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm font-bold focus:outline-none"
              />
            </div>
            <div className="space-y-2">
              <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Due Date</label>
              <input 
                type="date" 
                value={formData.dueDate}
                onChange={(e) => setFormData({...formData, dueDate: e.target.value})}
                className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm font-bold focus:outline-none"
              />
            </div>
          </div>
        </div>

        <div className="bg-white p-8 rounded-2xl border border-slate-200 shadow-sm space-y-6">
          <div className="flex justify-between items-center mb-2">
            <div className="flex items-center gap-2">
              <div className="w-1 h-6 bg-blue-600 rounded-full" />
              <h3 className="text-sm font-black text-slate-800 uppercase tracking-widest">Articles & Quantities</h3>
            </div>
            <button 
              onClick={addArticle}
              className="flex items-center gap-2 text-xs font-black text-blue-600 hover:text-blue-700 uppercase tracking-widest transition-colors"
            >
              <Plus size={16} /> Add Article
            </button>
          </div>

          <div className="space-y-4">
            {formData.articles.map((art, index) => (
              <div key={art.id} className="grid grid-cols-12 gap-4 items-end bg-slate-50/50 p-4 rounded-xl border border-slate-100 group">
                <div className="col-span-4 space-y-2">
                  <label className="text-[9px] font-black text-slate-400 uppercase">Article Name / Ref</label>
                  <input 
                    type="text" 
                    placeholder="Cotton T-Shirt..."
                    value={art.name}
                    onChange={(e) => updateArticle(art.id, 'name', e.target.value)}
                    className="w-full bg-white border border-slate-200 rounded-lg px-3 py-2 text-xs font-bold focus:outline-none"
                  />
                </div>
                <div className="col-span-2 space-y-2">
                  <label className="text-[9px] font-black text-slate-400 uppercase">Variant</label>
                  <input 
                    type="text" 
                    value={art.variant}
                    onChange={(e) => updateArticle(art.id, 'variant', e.target.value)}
                    className="w-full bg-white border border-slate-200 rounded-lg px-3 py-2 text-xs font-bold focus:outline-none"
                  />
                </div>
                <div className="col-span-2 space-y-2">
                  <label className="text-[9px] font-black text-slate-400 uppercase">Qty</label>
                  <input 
                    type="number" 
                    value={art.qty}
                    onChange={(e) => updateArticle(art.id, 'qty', parseInt(e.target.value) || 0)}
                    className="w-full bg-white border border-slate-200 rounded-lg px-3 py-2 text-xs font-bold focus:outline-none"
                  />
                </div>
                <div className="col-span-2 space-y-2">
                  <label className="text-[9px] font-black text-slate-400 uppercase">Unit Cost ($)</label>
                  <input 
                    type="number" 
                    value={art.unitCost}
                    onChange={(e) => updateArticle(art.id, 'unitCost', parseFloat(e.target.value) || 0)}
                    className="w-full bg-white border border-slate-200 rounded-lg px-3 py-2 text-xs font-bold focus:outline-none"
                  />
                </div>
                <div className="col-span-1 text-center font-black text-xs text-slate-400 pb-3">
                  ${(art.qty * art.unitCost).toLocaleString()}
                </div>
                <div className="col-span-1 pb-1 flex justify-center">
                  <button 
                    onClick={() => removeArticle(art.id)}
                    className="p-2 text-slate-300 hover:text-rose-500 opacity-0 group-hover:opacity-100 transition-all"
                  >
                    <Trash2 size={16} />
                  </button>
                </div>
              </div>
            ))}
          </div>

          <div className="space-y-2 pt-4">
            <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Internal Notes</label>
            <textarea 
              rows="3"
              placeholder="Add any specific manufacturing instructions..."
              value={formData.notes}
              onChange={(e) => setFormData({...formData, notes: e.target.value})}
              className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm font-medium focus:outline-none resize-none"
            />
          </div>
        </div>
      </div>

      <div className="lg:col-span-4 space-y-6">
        <div className="sticky top-28 space-y-6">
          <div className="bg-slate-900 text-white p-8 rounded-3xl shadow-xl shadow-slate-900/20 overflow-hidden relative">
            <div className="absolute -right-4 -top-4 w-24 h-24 bg-blue-600/20 rounded-full blur-3xl" />
            
            <h3 className="text-xs font-black text-blue-400 uppercase tracking-[0.2em] mb-6">Cost Summary</h3>
            
            <div className="space-y-4">
              {formData.articles.map((art, i) => (
                <div key={art.id} className="flex justify-between items-center text-xs">
                  <span className="text-slate-400 font-bold truncate pr-4">Article #{i+1}</span>
                  <span className="font-black">${(art.qty * art.unitCost).toLocaleString()}</span>
                </div>
              ))}
              
              <div className="h-px bg-slate-800 my-4" />
              
              <div className="flex justify-between items-end">
                <span className="text-xs font-black text-slate-400 uppercase tracking-widest">Total Order Cost</span>
                <span className="text-4xl font-black text-white">${totalCost.toLocaleString()}</span>
              </div>
            </div>
          </div>

          <div className="space-y-3">
            <PrimaryButton className="w-full py-4 shadow-xl" icon={Save} onClick={() => onSave(formData)}>
              Save Production Order
            </PrimaryButton>
            <SecondaryButton className="w-full py-4" icon={FileText}>
              Save as Draft
            </SecondaryButton>
            <button 
              onClick={onBack}
              className="w-full py-3 text-xs font-black text-slate-400 hover:text-slate-600 uppercase tracking-[0.2em] transition-colors"
            >
              Cancel & Discard
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

const DashboardView = ({ onCreateOrder, onViewReports }) => {
  const stats = [
    { label: 'Orders in Progress', value: '14', icon: Activity, color: 'text-blue-600', bg: 'bg-blue-50' },
    { label: 'Orders Due Today', value: '03', icon: AlertCircle, color: 'text-rose-600', bg: 'bg-rose-50' },
    { label: 'Monthly Production Cost', value: '$248,400', icon: DollarSign, color: 'text-emerald-600', bg: 'bg-emerald-50' },
  ];

  const productionStages = [
    { label: 'Cutting', value: 85, color: 'bg-blue-500' },
    { label: 'Stitching', value: 62, color: 'bg-indigo-500' },
    { label: 'Finishing', value: 40, color: 'bg-emerald-500' },
    { label: 'Quality Control', value: 15, color: 'bg-amber-500' },
  ];

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {stats.map((stat) => (
          <div key={stat.label} className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm flex items-center gap-5">
            <div className={`w-14 h-14 rounded-xl ${stat.bg} ${stat.color} flex items-center justify-center shadow-inner`}>
              <stat.icon size={28} />
            </div>
            <div>
              <p className="text-[10px] font-black text-slate-400 uppercase tracking-[0.15em] mb-1">{stat.label}</p>
              <p className="text-2xl font-black text-slate-900 tracking-tight">{stat.value}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        <div className="lg:col-span-4 bg-white p-8 rounded-2xl border border-slate-200 shadow-sm flex flex-col">
          <div className="mb-8">
            <h3 className="text-xs font-black text-slate-800 uppercase tracking-widest flex items-center gap-2">
              <TrendingUp size={16} className="text-blue-600" />
              Production by Stage
            </h3>
            <p className="text-slate-400 text-xs mt-1 font-medium">Capacity utilization per department</p>
          </div>
          <div className="flex-1 space-y-7">
            {productionStages.map((stage) => (
              <div key={stage.label} className="space-y-2.5">
                <div className="flex justify-between items-end">
                  <span className="text-xs font-bold text-slate-600">{stage.label}</span>
                  <span className="text-xs font-black text-slate-900">{stage.value}%</span>
                </div>
                <div className="h-3 w-full bg-slate-100 rounded-full overflow-hidden">
                  <div className={`h-full ${stage.color} rounded-full transition-all duration-1000 ease-out`} style={{ width: `${stage.value}%` }} />
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="lg:col-span-8 space-y-8">
          <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
            <div className="px-8 py-5 border-b border-slate-100 flex justify-between items-center">
              <h3 className="text-xs font-black text-slate-800 uppercase tracking-widest">Recent Orders</h3>
            </div>
            <table className="w-full text-left">
              <thead>
                <tr className="text-[10px] font-bold text-slate-400 uppercase tracking-widest bg-slate-50/50">
                  <th className="py-4 px-8">ID</th>
                  <th className="py-4 px-6">Client</th>
                  <th className="py-4 px-8 text-right">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {MOCK_ORDERS.slice(0, 5).map((o) => (
                  <tr key={o.id} className="hover:bg-slate-50/50 transition-colors">
                    <td className="py-4 px-8 font-black text-blue-600 text-xs">{o.id}</td>
                    <td className="py-4 px-6 font-bold text-xs text-slate-800">{o.client}</td>
                    <td className="py-4 px-8 text-right"><StatusBadge status={o.status} /></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <button onClick={onCreateOrder} className="flex items-center justify-between p-6 bg-slate-900 hover:bg-slate-800 text-white rounded-2xl transition-all shadow-lg group">
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-xl bg-blue-600 flex items-center justify-center"><Plus size={20} /></div>
                <div className="text-left">
                  <p className="font-bold text-sm">Create Production Order</p>
                  <p className="text-slate-400 text-[10px] font-medium uppercase tracking-wider">Start new batch</p>
                </div>
              </div>
              <ChevronRight size={18} className="text-slate-600 group-hover:translate-x-1 transition-transform" />
            </button>
            <button onClick={onViewReports} className="flex items-center justify-between p-6 bg-white hover:bg-slate-50 text-slate-900 border border-slate-200 rounded-2xl transition-all shadow-sm group">
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-xl bg-slate-100 flex items-center justify-center text-slate-600"><BarChart3 size={20} /></div>
                <div className="text-left">
                  <p className="font-bold text-sm">View Reports</p>
                  <p className="text-slate-400 text-[10px] font-medium uppercase tracking-wider">Analytics & KPIs</p>
                </div>
              </div>
              <ChevronRight size={18} className="text-slate-300 group-hover:translate-x-1 transition-transform" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

const ProductionBoard = ({ orders }) => {
  const stages = [
    { name: 'Pending', icon: Clock, color: 'bg-slate-400' },
    { name: 'Cutting', icon: Scissors, color: 'bg-blue-500' },
    { name: 'Stitching', icon: Wand2, color: 'bg-indigo-500' },
    { name: 'Finishing', icon: ClipboardCheck, color: 'bg-emerald-500' },
    { name: 'Shipped', icon: Ship, color: 'bg-rose-500' },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-5 gap-4 h-[calc(100vh-300px)] animate-in slide-in-from-right-4 duration-500">
      {stages.map(stage => (
        <div key={stage.name} className="flex flex-col gap-4">
          <div className="flex items-center gap-2 px-2">
            <div className={`w-2 h-2 rounded-full ${stage.color}`} />
            <h3 className="text-[10px] font-black text-slate-500 uppercase tracking-widest">{stage.name}</h3>
            <span className="ml-auto text-[10px] font-black bg-slate-200 text-slate-600 px-2 py-0.5 rounded-full">
              {orders.filter(o => o.stage === stage.name).length}
            </span>
          </div>
          <div className="flex-1 bg-slate-100/50 rounded-2xl p-3 space-y-3 overflow-y-auto border border-slate-200/50">
            {orders.filter(o => o.stage === stage.name).map(order => (
              <div key={order.id} className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm hover:shadow-md transition-shadow cursor-pointer group">
                <div className="flex justify-between items-start mb-2">
                  <span className="text-[10px] font-black text-blue-600">{order.id}</span>
                  <div className="p-1 rounded bg-slate-50 opacity-0 group-hover:opacity-100 transition-opacity">
                    <ExternalLink size={10} className="text-slate-400" />
                  </div>
                </div>
                <p className="text-xs font-bold text-slate-800 line-clamp-1">{order.client}</p>
                <div className="mt-3 pt-3 border-t border-slate-50 flex items-center justify-between">
                  <div className="flex items-center gap-1 text-slate-400">
                    <Package size={10} />
                    <span className="text-[9px] font-bold">{order.qty.toLocaleString()}</span>
                  </div>
                  <span className="text-[9px] font-bold text-slate-400">{order.dueDate}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
};

const OrdersControlCenter = ({ orders, onSelectOrder }) => {
  return (
    <div className="space-y-6 animate-in fade-in duration-300">
      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
        <table className="w-full text-left table-fixed">
          <thead className="bg-slate-50 border-b border-slate-200">
            <tr className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">
              <th className="py-5 px-8 w-40">Order #</th>
              <th className="py-5 px-6">Client / Lot</th>
              <th className="py-5 px-4 text-center w-24">Articles</th>
              <th className="py-5 px-4 text-center w-32">Total Qty</th>
              <th className="py-5 px-6 w-40">Status</th>
              <th className="py-5 px-6 w-40">Due Date</th>
              <th className="py-5 px-8 text-right w-40">Total Cost</th>
              <th className="py-5 px-6 w-16"></th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {orders.map((o) => (
              <tr 
                key={o.id} 
                onClick={() => onSelectOrder(o)}
                className="group cursor-pointer hover:bg-slate-50/80 transition-colors"
              >
                <td className="py-6 px-8 font-black text-blue-600 text-sm">{o.id}</td>
                <td className="py-6 px-6">
                  <p className="font-bold text-sm text-slate-800 group-hover:text-blue-700 transition-colors">{o.client}</p>
                  <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mt-1">Lot: {o.lot}</p>
                </td>
                <td className="py-6 px-4 text-center font-bold text-slate-600 text-sm">{o.articlesCount}</td>
                <td className="py-6 px-4 text-center font-bold text-slate-600 text-sm">{o.qty.toLocaleString()}</td>
                <td className="py-6 px-6"><StatusBadge status={o.status} /></td>
                <td className="py-6 px-6 font-bold text-sm text-slate-600">
                  <div className="flex items-center gap-2">
                    <Calendar size={14} className="text-slate-400" />
                    {o.dueDate}
                  </div>
                </td>
                <td className="py-6 px-8 text-right font-black text-slate-900 text-sm">${o.cost.toLocaleString()}</td>
                <td className="py-6 px-6 text-right">
                  <button className="p-2 text-slate-300 hover:text-slate-600"><MoreHorizontal size={20} /></button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

// --- Main App ---

export default function App() {
  const [activeTab, setActiveTab] = useState('Dashboard');
  const [viewState, setViewState] = useState('list');
  
  const navItems = [
    { id: 'Dashboard', icon: LayoutDashboard },
    { id: 'Production Orders', icon: Layers },
    { id: 'Articles', icon: Tag },
    { id: 'Clients', icon: Users },
    { id: 'Reports', icon: BarChart3 },
  ];

  const handleTabChange = (id) => {
    setActiveTab(id);
    setViewState('list');
  };

  return (
    <div className="min-h-screen bg-slate-50 flex text-slate-900 font-sans antialiased">
      {/* SIDEBAR */}
      <aside className="w-72 bg-slate-900 fixed inset-y-0 z-50 flex flex-col shadow-2xl">
        <div className="p-8 flex items-center gap-3">
          <div className="w-10 h-10 bg-blue-600 rounded-xl flex items-center justify-center text-white shadow-lg">
            <Combine size={24} />
          </div>
          <div className="flex flex-col">
            <span className="text-xl font-black tracking-tight text-white uppercase">Lebrince</span>
            <span className="text-[9px] font-black text-blue-500 uppercase tracking-[0.2em]">Manufacturing</span>
          </div>
        </div>
        
        <nav className="flex-1 px-4 space-y-1 mt-4">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => handleTabChange(item.id)}
              className={`w-full flex items-center gap-4 px-4 py-4 rounded-xl transition-all font-semibold text-base ${activeTab === item.id ? 'bg-blue-600 text-white shadow-lg shadow-blue-600/20' : 'text-slate-400 hover:bg-slate-800 hover:text-white'}`}
            >
              <item.icon size={20} />{item.id}
            </button>
          ))}
        </nav>

        {/* CEO / Company Footer */}
        <div className="p-6 border-t border-slate-800 space-y-4">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-slate-800 flex items-center justify-center text-blue-400 border border-slate-700">
              <User size={14} />
            </div>
            <div>
              <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest">CEO</p>
              <p className="text-xs font-bold text-slate-200">Hussnain</p>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <div className="w-8 h-8 rounded-lg bg-slate-800 flex items-center justify-center text-slate-500 border border-slate-700 mt-1">
              <MapPin size={14} />
            </div>
            <div>
              <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest">Location</p>
              <p className="text-[10px] font-medium text-slate-400 leading-tight">Hajipura Road,<br/>Sialkot, Pakistan</p>
            </div>
          </div>
          <div className="pt-2">
            <div className="p-3 bg-blue-600/10 border border-blue-600/20 rounded-lg">
              <p className="text-[10px] font-black text-blue-400 uppercase tracking-widest text-center">v2.9.0 Enterprise</p>
            </div>
          </div>
        </div>
      </aside>

      <main className="flex-1 ml-72">
        <header className="h-20 bg-white/90 border-b border-slate-200 flex items-center justify-between px-10 sticky top-0 z-40 backdrop-blur-md">
          <h2 className="text-xl font-bold text-slate-800 tracking-tight">{activeTab}</h2>
          <div className="flex items-center gap-4">
            <div className="text-right mr-4 hidden md:block">
              <p className="text-sm font-bold text-slate-800">Nouman</p>
              <p className="text-[10px] text-slate-500 font-bold uppercase tracking-widest">Floor Manager</p>
            </div>
            <div className="w-11 h-11 rounded-xl bg-slate-100 border border-slate-200 flex items-center justify-center text-slate-600 font-bold shadow-sm">
              NM
            </div>
          </div>
        </header>

        <div className="p-10 max-w-7xl mx-auto">
          <div className="flex justify-between items-end mb-10">
            <div>
              <h1 className="text-3xl font-black text-slate-900 tracking-tight">
                {viewState === 'create' ? 'Create Production Order' : 
                 viewState === 'board' ? 'Production Stage Tracker' : activeTab}
              </h1>
              <p className="text-slate-500 text-lg mt-1 font-medium italic">
                {viewState === 'create' ? 'Enter order details and specify article quantities.' : 
                 viewState === 'board' ? 'Live status of garments across the factory floor.' : 
                 `Operational control for Lebrince Manufacturing.`}
              </p>
            </div>
            <div className="flex gap-3">
              {activeTab === 'Production Orders' && (
                <>
                  <SecondaryButton 
                    onClick={() => setViewState(viewState === 'board' ? 'list' : 'board')} 
                    icon={viewState === 'board' ? Layers : LayoutDashboard}
                  >
                    {viewState === 'board' ? 'Table View' : 'Stage Tracker'}
                  </SecondaryButton>
                  <PrimaryButton onClick={() => setViewState('create')} icon={Plus}>
                    New Production
                  </PrimaryButton>
                </>
              )}
            </div>
          </div>

          {activeTab === 'Dashboard' ? (
            <DashboardView 
              onCreateOrder={() => { setActiveTab('Production Orders'); setViewState('create'); }} 
              onViewReports={() => setActiveTab('Reports')} 
            />
          ) : activeTab === 'Reports' ? (
            <ReportsView />
          ) : activeTab === 'Production Orders' && viewState === 'list' ? (
            <OrdersControlCenter orders={MOCK_ORDERS} onSelectOrder={() => setViewState('detail')} />
          ) : activeTab === 'Production Orders' && viewState === 'board' ? (
            <ProductionBoard orders={MOCK_ORDERS} />
          ) : viewState === 'create' ? (
            <CreateOrderView onBack={() => setViewState('list')} onSave={() => setViewState('list')} />
          ) : (
            <div className="p-20 text-center bg-white border border-dashed border-slate-200 rounded-3xl text-slate-300 font-bold uppercase tracking-widest animate-pulse">
              Modular Component Loading...
            </div>
          )}
        </div>
      </main>
    </div>
  );
}