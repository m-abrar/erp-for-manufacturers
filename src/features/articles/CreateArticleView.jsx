import React, { useState, useMemo } from 'react';
import {
  Trash2,
  Save,
  ArrowLeft,
  Plus,
  AlertCircle,
  Package,
  Layers,
  Users
} from 'lucide-react';
import PrimaryButton from '../../components/ui/PrimaryButton';
import SecondaryButton from '../../components/ui/SecondaryButton';
import SectionHeader from './SectionHeader';

const PRESET_PROCESSES = ['Fabric', 'Cutting', 'Stitching', 'Embroidery', 'Printing', 'Packing'];
const CATEGORIES = ['Apparel', 'Accessories', 'Activewear'];
const CLIENTS = ['Nike Global', 'Adidas Ltd', 'Zara Group'];

const CreateArticleView = ({ onBack, onSave }) => {
  const [article, setArticle] = useState({
    name: '',
    sku: '',
    category: '',
    clients: [],
    processes: [],
    notes: ''
  });

  const totalCost = useMemo(
    () => article.processes.reduce((sum, p) => sum + Number(p.cost || 0), 0),
    [article.processes]
  );

  const handleInputChange = (field, val) => setArticle(prev => ({ ...prev, [field]: val }));

  const addProcess = (name = '') => {
    setArticle(a => ({
      ...a,
      processes: [...a.processes, { id: Date.now(), name, cost: 0 }]
    }));
  };

  const updateProcess = (id, patch) => {
    setArticle(a => ({
      ...a,
      processes: a.processes.map(p => (p.id === id ? { ...p, ...patch } : p))
    }));
  };

  const removeProcess = (id) => {
    setArticle(a => ({
      ...a,
      processes: a.processes.filter(p => p.id !== id)
    }));
  };

  const toggleClient = (client) => {
    setArticle(a => ({
      ...a,
      clients: a.clients.includes(client)
        ? a.clients.filter(c => c !== client)
        : [...a.clients, client]
    }));
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 animate-in slide-in-from-bottom-2 duration-300 max-w-7xl mx-auto">
      
      {/* LEFT: CONFIGURATION */}
      <div className="lg:col-span-8 space-y-6">
        
        {/* BASIC INFO CARD */}
        <div className="bg-white p-8 rounded-2xl border border-slate-200 shadow-sm space-y-6">
          <SectionHeader title="Article Specification" icon={Package} />
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-1">
              <label className="text-[10px] font-black text-slate-400 uppercase ml-1">Article Name</label>
              <input
                placeholder="e.g. Premium Cotton Tee"
                className="w-full px-4 py-3 bg-slate-50 rounded-xl font-bold border border-transparent focus:border-blue-500 focus:bg-white outline-none transition-all"
                value={article.name}
                onChange={e => handleInputChange('name', e.target.value)}
              />
            </div>
            <div className="space-y-1">
              <label className="text-[10px] font-black text-slate-400 uppercase ml-1">SKU / Reference</label>
              <input
                placeholder="SKU-8821"
                className="w-full px-4 py-3 bg-slate-50 rounded-xl font-bold border border-transparent focus:border-blue-500 focus:bg-white outline-none transition-all"
                value={article.sku}
                onChange={e => handleInputChange('sku', e.target.value)}
              />
            </div>
          </div>

          <div className="space-y-1">
            <label className="text-[10px] font-black text-slate-400 uppercase ml-1">Category</label>
            <select
              className="w-full px-4 py-3 bg-slate-50 rounded-xl font-bold border border-transparent focus:border-blue-500 focus:bg-white outline-none appearance-none transition-all"
              value={article.category}
              onChange={e => handleInputChange('category', e.target.value)}
            >
              <option value="">Select a category...</option>
              {CATEGORIES.map(c => <option key={c}>{c}</option>)}
            </select>
          </div>
        </div>

        {/* PROCESSES CARD */}
        <div className="bg-white p-8 rounded-2xl border border-slate-200 shadow-sm space-y-6">
          <div className="flex justify-between items-center">
            <SectionHeader title="Production Roadmap" icon={Layers} />
            <button 
              onClick={() => addProcess()}
              className="text-blue-600 hover:text-blue-700 text-xs font-black flex items-center gap-1.5 bg-blue-50 px-3 py-1.5 rounded-lg transition-colors"
            >
              <Plus size={14} /> Custom Stage
            </button>
          </div>

          {/* PRESETS */}
          <div className="flex flex-wrap gap-2 pb-2">
            {PRESET_PROCESSES.map(p => (
              <button
                key={p}
                onClick={() => addProcess(p)}
                className="px-3 py-1.5 rounded-lg text-[10px] font-black bg-slate-100 text-slate-600 hover:bg-slate-200 transition-colors uppercase"
              >
                + {p}
              </button>
            ))}
          </div>

          <div className="space-y-3">
            {article.processes.length === 0 ? (
              <div className="border-2 border-dashed border-slate-100 rounded-2xl p-8 text-center">
                <p className="text-slate-400 text-sm font-bold">No production stages defined.</p>
              </div>
            ) : (
              article.processes.map((p) => (
                <div key={p.id} className="grid grid-cols-12 gap-4 bg-slate-50 p-4 rounded-xl border border-slate-100 items-center">
                  <div className="col-span-7">
                    <p className="text-[9px] font-black text-slate-400 uppercase mb-1">Process Name</p>
                    <input
                      className="w-full bg-transparent font-bold text-slate-800 focus:outline-none"
                      value={p.name}
                      onChange={e => updateProcess(p.id, { name: e.target.value })}
                    />
                  </div>
                  <div className="col-span-4">
                    <p className="text-[9px] font-black text-slate-400 uppercase mb-1 text-right">Stage Cost</p>
                    <div className="flex items-center justify-end gap-1">
                      <span className="text-sm font-black text-slate-400">$</span>
                      <input
                        type="number"
                        className="w-20 bg-transparent font-black text-right text-blue-600 focus:outline-none"
                        value={p.cost}
                        onChange={e => updateProcess(p.id, { cost: +e.target.value })}
                      />
                    </div>
                  </div>
                  <div className="col-span-1 flex justify-center border-l border-slate-200 ml-2">
                    <button onClick={() => removeProcess(p.id)} className="text-slate-300 hover:text-rose-500 transition-colors pl-2">
                      <Trash2 size={16} />
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>

        {/* CLIENTS CARD */}
        <div className="bg-white p-8 rounded-2xl border border-slate-200 shadow-sm space-y-4">
          <SectionHeader title="Target Clients" icon={Users} />
          <div className="flex flex-wrap gap-2">
            {CLIENTS.map(c => {
              const isActive = article.clients.includes(c);
              return (
                <button
                  key={c}
                  onClick={() => toggleClient(c)}
                  className={`px-4 py-2.5 rounded-xl text-xs font-black transition-all border ${
                    isActive 
                    ? 'bg-blue-600 border-blue-600 text-white shadow-md shadow-blue-100' 
                    : 'bg-white border-slate-200 text-slate-500 hover:bg-slate-50'
                  }`}
                >
                  {c}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* RIGHT: SUMMARY */}
      <div className="lg:col-span-4 space-y-6">
        <div className="bg-slate-900 text-white p-8 rounded-3xl shadow-2xl relative overflow-hidden">
          <div className="relative z-10 space-y-4">
            <h3 className="text-xs font-black text-blue-400 uppercase tracking-widest">Base Production Cost</h3>
            <span className="text-4xl font-black text-white tabular-nums">${totalCost.toLocaleString()}</span>
            <div className="h-px bg-slate-800 my-4" />
            
            <div className="space-y-3 max-h-48 overflow-y-auto scrollbar-hide">
              {article.processes.length > 0 ? (
                article.processes.map(p => (
                  <div key={p.id} className="flex justify-between text-[10px] font-bold">
                    <span className="text-slate-400 uppercase">{p.name || 'Unnamed Process'}</span>
                    <span className="text-white">${Number(p.cost).toLocaleString()}</span>
                  </div>
                ))
              ) : (
                <p className="text-[10px] text-slate-500 italic">No costs calculated</p>
              )}
            </div>
          </div>
          {/* Subtle background decoration */}
          <div className="absolute -bottom-12 -right-12 w-32 h-32 bg-blue-500/10 rounded-full blur-3xl" />
        </div>

        <div className="bg-blue-50 p-6 rounded-2xl border border-blue-100">
          <h4 className="text-[10px] font-black text-blue-800 uppercase tracking-widest mb-3 flex items-center gap-2">
            <AlertCircle size={14} /> Internal Specifications
          </h4>
          <textarea
            rows="4"
            value={article.notes}
            onChange={(e) => handleInputChange('notes', e.target.value)}
            className="w-full bg-transparent text-xs font-bold resize-none focus:outline-none placeholder:text-blue-300/50"
            placeholder="Material specs, weight, or special requirements..."
          />
        </div>

        <div className="space-y-3">
          <PrimaryButton 
            className="w-full py-4 shadow-lg shadow-blue-100" 
            icon={Save} 
            onClick={() => onSave({ ...article, cost: totalCost })}
          >
            Create Article
          </PrimaryButton>
          <SecondaryButton 
            className="w-full py-4" 
            icon={ArrowLeft} 
            onClick={onBack}
          >
            Discard Changes
          </SecondaryButton>
        </div>
      </div>
    </div>
  );
};

export default CreateArticleView;