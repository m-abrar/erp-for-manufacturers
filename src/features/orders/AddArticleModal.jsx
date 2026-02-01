import React, { useState, useEffect } from 'react';
import {
  Trash2,
  Save,
  ArrowLeft,
  ChevronDown,
  AlertCircle,
  Plus,
  X,
  Search,
  Check,
  Type,
  Edit2
} from 'lucide-react';

/** --- UI Components --- **/
const FormField = ({ label, children, className = "" }) => (
  <div className={`space-y-2 ${className}`}>
    <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest px-1">
      {label}
    </label>
    {children}
  </div>
);

const PrimaryButton = ({ children, icon: Icon, className, onClick, disabled }) => (
  <button
    disabled={disabled}
    onClick={onClick}
    className={`bg-blue-600 hover:bg-blue-700 disabled:opacity-50 text-white font-black text-xs uppercase tracking-widest py-3 px-6 rounded-xl flex items-center justify-center gap-2 transition-all active:scale-[0.98] ${className}`}
  >
    {children}
    {Icon && <Icon size={16} />}
  </button>
);

const SecondaryButton = ({ children, icon: Icon, className, onClick }) => (
  <button
    onClick={onClick}
    className={`bg-white border border-slate-200 hover:bg-slate-50 text-slate-600 font-black text-xs uppercase tracking-widest py-3 px-6 rounded-xl flex items-center justify-center gap-2 transition-all ${className}`}
  >
    {Icon && <Icon size={16} />}
    {children}
  </button>
);

const Input = ({ className = "", ...props }) => (
  <input
    {...props}
    className={`w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm font-bold focus:bg-white focus:border-blue-400 outline-none transition-all ${className}`}
  />
);

const Textarea = ({ className = "", ...props }) => (
  <textarea
    {...props}
    className={`w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm font-bold focus:bg-white focus:border-blue-400 outline-none transition-all min-h-[60px] resize-none ${className}`}
  />
);

/** --- Data --- **/
const ARTICLE_CATEGORIES = [
  { id: 'tops', name: 'Tops', items: ['Essential Tee', 'Oversized Hoodie', 'Polo Shirt', 'Tank Top'] },
  { id: 'bottoms', name: 'Bottoms', items: ['Cargo Pants', 'Chino Shorts', 'Slim Jeans', 'Joggers'] },
  { id: 'outerwear', name: 'Outerwear', items: ['Windbreaker', 'Denim Jacket', 'Puffer Vest'] }
];

const ARTICLE_COSTS = {
  'Essential Tee': {
    basePrice: 10,
    steps: [
      { name: 'Fabric', cost: 4 },
      { name: 'Printing', cost: 3 },
      { name: 'Packaging', cost: 3 }
    ]
  },
  'Oversized Hoodie': {
    basePrice: 25,
    steps: [
      { name: 'Fabric', cost: 10 },
      { name: 'Embroidery', cost: 8 },
      { name: 'Packaging', cost: 7 }
    ]
  },
  'Polo Shirt': {
    basePrice: 15,
    steps: [
      { name: 'Fabric', cost: 6 },
      { name: 'Buttons', cost: 2 },
      { name: 'Packaging', cost: 7 }
    ]
  }
};

/** --- Modal Component --- **/
const AddArticleModal = ({ isOpen, onClose, onConfirm, initialData }) => {
  const [step, setStep] = useState(1);
  const [search, setSearch] = useState('');
  const [selectedArticle, setSelectedArticle] = useState(null);
  
  const [frontNote, setFrontNote] = useState('');
  const [backNote, setBackNote] = useState('');
  const [additionalNotes, setAdditionalNotes] = useState('');
  
  const [breakdown, setBreakdown] = useState({ qty: 1, steps: [] });
  
  const [manualTotal, setManualTotal] = useState(null);
  const [isOverridden, setIsOverridden] = useState(false);

  // --- EDIT MODE LOGIC ---
  useEffect(() => {
    if (isOpen) {
      if (initialData) {
        // If initialData exists, we are EDITING
        setSelectedArticle(initialData.name);
        setFrontNote(initialData.productionNotes?.front || '');
        setBackNote(initialData.productionNotes?.back || '');
        setAdditionalNotes(initialData.productionNotes?.additional || '');
        setBreakdown({
          qty: initialData.qty || 1,
          steps: initialData.steps || []
        });
        setIsOverridden(initialData.isManualOverride || false);
        setManualTotal(initialData.isManualOverride ? initialData.cost : null);
        setStep(2); // Jump straight to configuration
      } else {
        // RESET for new article
        setStep(1);
        setSearch('');
        setSelectedArticle(null);
        setFrontNote('');
        setBackNote('');
        setAdditionalNotes('');
        setBreakdown({ qty: 1, steps: [] });
        setIsOverridden(false);
        setManualTotal(null);
      }
    }
  }, [isOpen, initialData]);

  if (!isOpen) return null;

  const filteredCategories = ARTICLE_CATEGORIES
    .map(cat => ({
      ...cat,
      items: cat.items.filter(item => item.toLowerCase().includes(search.toLowerCase()))
    }))
    .filter(cat => cat.items.length > 0);

  const handleArticleSelect = (article) => {
    setSelectedArticle(article);
    const defaults = ARTICLE_COSTS[article] || { basePrice: 0, steps: [] };
    setBreakdown({
      qty: 1,
      steps: defaults.steps.map(s => ({ ...s }))
    });
    setIsOverridden(false);
    setManualTotal(null);
    setStep(2);
  };

  const calculatedCost = breakdown.steps.reduce((acc, s) => acc + Number(s.cost || 0), 0) * breakdown.qty;
  const finalCostDisplay = isOverridden ? manualTotal : calculatedCost;

  const handleConfirm = () => {
    onConfirm({
      name: selectedArticle,
      variant: 'Standard',
      qty: breakdown.qty,
      cost: Number(finalCostDisplay),
      steps: breakdown.steps,
      isManualOverride: isOverridden,
      productionNotes: {
        front: frontNote,
        back: backNote,
        additional: additionalNotes
      }
    });
    onClose();
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="bg-white w-full max-w-lg rounded-3xl shadow-2xl overflow-hidden border border-slate-200">

        {/* Header */}
        <div className="p-6 border-b border-slate-100 flex justify-between items-center bg-slate-50/50">
          <div>
            <h2 className="text-lg font-black text-slate-800">
              {initialData ? 'Edit Article' : (step === 1 ? 'Add New Article' : 'Configure Production')}
            </h2>
            <p className="text-[10px] text-slate-400 uppercase font-black tracking-widest">
              {initialData ? 'Update Specifications' : `Step ${step} of 2`}
            </p>
          </div>
          <button
            onClick={onClose}
            className="p-2 hover:bg-slate-200 rounded-full transition-colors text-slate-400"
          >
            <X size={20} />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 max-h-[70vh] overflow-y-auto">
          {step === 1 ? (
            <div className="space-y-6">
              <div className="relative">
                <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
                <input
                  autoFocus
                  className="w-full pl-12 pr-4 py-4 bg-slate-100 rounded-2xl text-sm font-bold focus:bg-white border-2 border-transparent focus:border-blue-500 transition-all outline-none"
                  placeholder="Search articles..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                />
              </div>

              <div className="space-y-6">
                {filteredCategories.map(cat => (
                  <div key={cat.id} className="space-y-3">
                    <h4 className="text-[10px] font-black text-blue-500 uppercase tracking-widest px-2">
                      {cat.name}
                    </h4>
                    <div className="grid grid-cols-2 gap-2">
                      {cat.items.map(item => (
                        <button
                          key={item}
                          onClick={() => handleArticleSelect(item)}
                          className="p-4 rounded-xl text-left border-2 border-slate-100 hover:border-blue-400 hover:bg-blue-50 transition-all group"
                        >
                          <p className="text-sm font-black text-slate-600 group-hover:text-blue-700">
                            {item}
                          </p>
                        </button>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ) : (
            <div className="space-y-6 animate-in slide-in-from-right-4 duration-300">
              <div className="bg-slate-900 p-6 rounded-2xl text-white flex justify-between items-end">
                <div>
                  <p className="text-[10px] font-black uppercase opacity-60 tracking-widest mb-1">
                    Selected Article
                  </p>
                  <h3 className="text-xl font-black">{selectedArticle}</h3>
                </div>
                <div className="text-right">
                   <p className="text-[10px] font-black uppercase opacity-60 tracking-widest mb-1">
                    Override Final Cost
                  </p>
                  <div className="relative">
                    <span className="absolute left-3 top-1/2 -translate-y-1/2 text-white/50 font-bold">$</span>
                    <input 
                      type="number"
                      placeholder={calculatedCost}
                      className="bg-white/10 border border-white/20 rounded-lg py-1 pl-6 pr-2 w-28 text-sm font-black focus:outline-none focus:bg-white/20"
                      value={manualTotal || ''}
                      onChange={(e) => {
                        setIsOverridden(true);
                        setManualTotal(e.target.value);
                      }}
                    />
                  </div>
                </div>
              </div>

              {/* Split Production Notes Section */}
              <div className="space-y-4">
                <div className="bg-slate-50 p-5 rounded-2xl border border-slate-100 space-y-4">
                  <h4 className="flex items-center gap-2 text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2">
                    <Type size={14} className="text-blue-500" /> Production Details
                  </h4>
                  
                  <div className="grid grid-cols-2 gap-4">
                    <FormField label="Front Note">
                      <Input
                        placeholder="Chest logo, etc."
                        className="text-xs"
                        value={frontNote}
                        onChange={e => setFrontNote(e.target.value)}
                      />
                    </FormField>
                    <FormField label="Back Note">
                      <Input
                        placeholder="Back graphic, etc."
                        className="text-xs"
                        value={backNote}
                        onChange={e => setBackNote(e.target.value)}
                      />
                    </FormField>
                  </div>

                  <FormField label="Additional Notes">
                    <Textarea
                      placeholder="Special handling, sizing ratio, or tags..."
                      className="text-xs"
                      value={additionalNotes}
                      onChange={e => setAdditionalNotes(e.target.value)}
                    />
                  </FormField>
                </div>

                <FormField label="Quantity">
                  <Input
                    type="number"
                    min="1"
                    value={breakdown.qty}
                    onChange={e => setBreakdown({ ...breakdown, qty: parseInt(e.target.value) || 0 })}
                  />
                </FormField>

                <div className="space-y-3">
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest px-1">
                    Cost Breakdown per Unit {isOverridden && <span className="text-rose-500 ml-2">(Manual Override Active)</span>}
                  </label>
                  {breakdown.steps.map((stepItem, idx) => (
                    <div key={idx} className="flex gap-3 items-center bg-slate-50 p-3 rounded-xl border border-slate-100">
                      <span className="flex-1 text-xs font-bold text-slate-600">{stepItem.name}</span>
                      <div className="w-24">
                        <Input
                          type="number"
                          className="py-1 px-2 text-xs"
                          value={stepItem.cost}
                          onChange={e => {
                            const newSteps = [...breakdown.steps];
                            newSteps[idx].cost = parseFloat(e.target.value) || 0;
                            setBreakdown({ ...breakdown, steps: newSteps });
                          }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="p-6 bg-slate-50 border-t border-slate-100 flex gap-3">
          {step === 1 ? (
            <SecondaryButton onClick={onClose} className="w-full">
              Cancel
            </SecondaryButton>
          ) : (
            <>
              {/* Only show Back button if we are NOT in edit mode */}
              {!initialData && (
                <SecondaryButton onClick={() => setStep(1)} className="flex-1" icon={ArrowLeft}>
                  Back
                </SecondaryButton>
              )}
              <PrimaryButton onClick={handleConfirm} className="flex-1" icon={initialData ? Save : Check}>
                {initialData ? 'Update Item' : `Add — $${Number(finalCostDisplay).toLocaleString()}`}
              </PrimaryButton>
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default AddArticleModal;