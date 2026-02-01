import React, { useState, useMemo } from 'react';
import {
  Trash2,
  Edit2,
  Save,
  ArrowLeft,
  ChevronDown,
  AlertCircle,
  Plus,
  X,
  Search,
  Check,
  DollarSign,
  TrendingUp
} from 'lucide-react';
import PrimaryButton from '../../components/ui/PrimaryButton';
import SecondaryButton from '../../components/ui/SecondaryButton';
import SectionHeader from './SectionHeader';
import AddArticleModal from './AddArticleModal';
import OrderInformationForm from './OrderInformationForm';

const CreateOrderView = ({ onBack, onSave }) => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingArticle, setEditingArticle] = useState(null); // Tracks article being edited
  const [newExtra, setNewExtra] = useState({ label: '', amount: '' });

  const [formData, setFormData] = useState({
    client: '',
    lot: '',
    orderDate: new Date().toISOString().split('T')[0],
    dueDate: '',
    notes: '',
    articles: [],
    extraCosts: [],
    saleValue: 0
  });

  // --- LOGIC: CALCULATIONS ---
  const totalCost = useMemo(() => {
    const articlesTotal = formData.articles.reduce((acc, a) => acc + (a.qty * a.cost), 0);
    const extrasTotal = formData.extraCosts.reduce((acc, e) => acc + Number(e.amount), 0);
    return articlesTotal + extrasTotal;
  }, [formData.articles, formData.extraCosts]);

  const margin = useMemo(() => {
    return (formData.saleValue || 0) - totalCost;
  }, [formData.saleValue, totalCost]);

  // --- LOGIC: HANDLERS ---
  const handleInputChange = (field, val) => setFormData(p => ({ ...p, [field]: val }));

  const handleSaveArticle = (articleData) => {
    if (editingArticle) {
      // UPDATE existing article
      setFormData(prev => ({
        ...prev,
        articles: prev.articles.map(a => 
          a.id === editingArticle.id ? { ...articleData, id: a.id } : a
        )
      }));
    } else {
      // ADD new article
      setFormData(prev => ({
        ...prev,
        articles: [...prev.articles, { id: Date.now(), ...articleData }]
      }));
    }
    setEditingArticle(null);
    setIsModalOpen(false);
  };

  const handleEditClick = (article) => {
    setEditingArticle(article);
    setIsModalOpen(true);
  };

  const removeRow = (id) => {
    setFormData(prev => ({ ...prev, articles: prev.articles.filter(a => a.id !== id) }));
  };

  const handleAddExtra = () => {
    if (!newExtra.label || !newExtra.amount) return;
    setFormData(prev => ({
      ...prev,
      extraCosts: [...prev.extraCosts, { id: Date.now(), ...newExtra, amount: parseFloat(newExtra.amount) }]
    }));
    setNewExtra({ label: '', amount: '' });
  };

  const removeExtraCost = (id) => {
    setFormData(prev => ({ 
      ...prev, 
      extraCosts: prev.extraCosts.filter(e => e.id !== id) 
    }));
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 animate-in slide-in-from-bottom-2 duration-300 max-w-7xl mx-auto">
      
      {/* LEFT: FORMS */}
      <div className="lg:col-span-8 space-y-6">
        <OrderInformationForm formData={formData} onInputChange={handleInputChange} />

        <div className="bg-white p-8 rounded-2xl border border-slate-200 shadow-sm space-y-6">
          <div className="flex justify-between items-center">
            <SectionHeader title="Configuration" />
            <PrimaryButton 
              onClick={() => {
                setEditingArticle(null);
                setIsModalOpen(true);
              }} 
              className="py-2 px-4 rounded-lg"
            >
              <Plus size={14} /> Add Item
            </PrimaryButton>
          </div>

          <div className="space-y-3">
            {formData.articles.length === 0 ? (
              <div className="border-2 border-dashed border-slate-100 rounded-2xl p-12 text-center">
                <p className="text-slate-400 text-sm font-bold">No articles added yet.</p>
              </div>
            ) : (
              formData.articles.map((a) => (
                <div key={a.id} className="grid grid-cols-12 gap-3 bg-slate-50 p-4 rounded-xl border border-slate-100 items-center group">
                  <div className="col-span-5">
                    <p className="text-[10px] font-black text-slate-400 uppercase">Article</p>
                    <p className="text-sm font-black text-slate-800">{a.name}</p>
                    <div className="grid grid-cols-3 gap-4 border-t border-slate-200 pt-3">
                      <div className="space-y-1">
                        <p className="text-[9px] font-black text-slate-400 uppercase">Front Note</p>
                        <p className="text-xs font-bold text-slate-700">{a.productionNotes?.front || '—'}</p>
                      </div>
                      <div className="space-y-1">
                        <p className="text-[9px] font-black text-slate-400 uppercase">Back Note</p>
                        <p className="text-xs font-bold text-slate-700">{a.productionNotes?.back || '—'}</p>
                      </div>
                      <div className="space-y-1">
                        <p className="text-[9px] font-black text-slate-400 uppercase">Additional</p>
                        <p className="text-xs font-bold text-slate-500 italic truncate">{a.productionNotes?.additional || '—'}</p>
                      </div>
                    </div>
                  </div>
                  <div className="col-span-2 text-center">
                    <p className="text-[10px] font-black text-slate-400 uppercase">Qty</p>
                    <p className="text-sm font-black">{a.qty}</p>
                  </div>
                  <div className="col-span-2 text-center">
                    <p className="text-[10px] font-black text-slate-400 uppercase">Cost</p>
                    <p className="text-sm font-black">${a.cost.toLocaleString()}</p>
                  </div>
                  <div className="col-span-2 text-right">
                    <p className="text-[10px] font-black text-slate-400 uppercase">Subtotal</p>
                    <p className="text-sm font-black text-blue-600">${(a.qty * a.cost).toLocaleString()}</p>
                  </div>
                  
                  {/* ACTIONS: EDIT & DELETE */}
                  <div className="col-span-1 flex flex-col items-center gap-2">
                    <button 
                      onClick={() => handleEditClick(a)}
                      className="text-slate-300 hover:text-blue-500 transition-colors"
                      title="Edit Item"
                    >
                      <Edit2 size={15} />
                    </button>
                    <button 
                      onClick={() => removeRow(a.id)} 
                      className="text-slate-300 hover:text-rose-500 transition-colors"
                      title="Remove Item"
                    >
                      <Trash2 size={15} />
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </div>

      {/* RIGHT: SUMMARY */}
      <div className="lg:col-span-4 space-y-6">
        <div className="bg-slate-900 text-white p-8 rounded-3xl shadow-2xl relative overflow-hidden">
          <div className="relative z-10 space-y-4">
            <h3 className="text-xs font-black text-blue-400 uppercase tracking-widest">Grand Total Cost</h3>
            <span className="text-4xl font-black text-white tabular-nums">${totalCost.toLocaleString()}</span>
            
            <div className="h-px bg-slate-800 my-4" />
            
            <div className="space-y-1">
              <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Expected Invoice/Sale Value</label>
              <div className="relative">
                <span className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500 font-bold">$</span>
                <input 
                  type="number"
                  value={formData.saleValue || ''}
                  onChange={(e) => handleInputChange('saleValue', parseFloat(e.target.value))}
                  placeholder="0.00"
                  className="w-full bg-slate-800/50 border border-slate-700 rounded-xl py-3 pl-8 pr-4 text-xl font-black text-white focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all placeholder:text-slate-600"
                />
              </div>
            </div>

            <div className={`flex justify-between items-center p-3 rounded-xl border ${margin >= 0 ? 'bg-emerald-500/10 border-emerald-500/20' : 'bg-rose-500/10 border-rose-500/20'}`}>
              <div className="flex items-center gap-2">
                <TrendingUp size={14} className={margin >= 0 ? 'text-emerald-400' : 'text-rose-400'} />
                <span className="text-[10px] font-black uppercase">Net Margin</span>
              </div>
              <span className={`text-sm font-black ${margin >= 0 ? 'text-emerald-400' : 'text-rose-400'}`}>
                {margin >= 0 ? '+' : ''}${margin.toLocaleString()}
              </span>
            </div>
          </div>
        </div>

        {/* EXTRA COSTS UI */}
        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-4">
          <h4 className="text-[10px] font-black text-slate-800 uppercase tracking-widest flex items-center gap-2">
            <DollarSign size={14} className="text-blue-600" /> Extra Costs
          </h4>
          
          <div className="flex gap-2">
            <input 
              type="text"
              placeholder="Reason?"
              value={newExtra.label}
              onChange={(e) => setNewExtra(p => ({...p, label: e.target.value}))}
              className="flex-1 bg-slate-50 border border-slate-200 rounded-lg px-3 py-2 text-xs font-bold focus:outline-none focus:ring-1 focus:ring-blue-500"
            />
            <input 
              type="number"
              placeholder="$"
              value={newExtra.amount}
              onChange={(e) => setNewExtra(p => ({...p, amount: e.target.value}))}
              className="w-20 bg-slate-50 border border-slate-200 rounded-lg px-2 py-2 text-xs font-bold focus:outline-none focus:ring-1 focus:ring-blue-500"
            />
            <button 
              onClick={handleAddExtra}
              className="bg-slate-900 text-white p-2 rounded-lg hover:bg-slate-800 transition-colors"
            >
              <Plus size={16} />
            </button>
          </div>

          <div className="space-y-2">
            {formData.extraCosts.map(extra => (
              <div key={extra.id} className="flex justify-between items-center bg-slate-50/50 p-3 rounded-xl border border-slate-100 group">
                <div className="flex flex-col">
                  <span className="text-[10px] font-black text-slate-400 uppercase">Charge</span>
                  <span className="text-xs font-bold text-slate-700">{extra.label}</span>
                </div>
                <div className="flex items-center gap-4">
                  <div className="text-right">
                    <p className="text-[10px] font-black text-slate-400 uppercase">Amount</p>
                    <p className="text-xs font-black text-blue-600">${extra.amount.toLocaleString()}</p>
                  </div>
                  <button 
                    onClick={() => removeExtraCost(extra.id)}
                    className="opacity-0 group-hover:opacity-100 text-slate-300 hover:text-rose-500 transition-all"
                  >
                    <X size={16} />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-blue-50 p-6 rounded-2xl border border-blue-100">
          <h4 className="text-[10px] font-black text-blue-800 uppercase tracking-widest mb-3 flex items-center gap-2">
            <AlertCircle size={14} /> Manufacturing Notes
          </h4>
          <textarea
            rows="3"
            value={formData.notes}
            onChange={(e) => handleInputChange('notes', e.target.value)}
            className="w-full bg-transparent text-xs font-bold resize-none focus:outline-none placeholder:text-blue-300/50"
            placeholder="Special instructions…"
          />
        </div>

        <div className="space-y-3">
          <PrimaryButton className="w-full py-4" icon={Save} onClick={() => onSave(formData)}>Finalize Order</PrimaryButton>
          <SecondaryButton className="w-full py-4" icon={ArrowLeft} onClick={onBack}>Cancel</SecondaryButton>
        </div>
      </div>

      <AddArticleModal 
        isOpen={isModalOpen} 
        onClose={() => {
          setIsModalOpen(false);
          setEditingArticle(null);
        }} 
        onConfirm={handleSaveArticle} 
        initialData={editingArticle} // This prop allows the modal to populate existing data
      />
    </div>
  );
};

export default CreateOrderView;