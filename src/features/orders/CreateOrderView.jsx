import React, { useState, useMemo } from 'react';
import {
  Trash2,
  Save,
  ArrowLeft,
  ChevronDown,
  AlertCircle,
  Plus
} from 'lucide-react';

import PrimaryButton from '../../components/ui/PrimaryButton';
import SecondaryButton from '../../components/ui/SecondaryButton';

const MOCK_CLIENTS = [
  'Nike Global',
  'Adidas Ltd',
  'Lululemon',
  'Zara Group',
  'H&M Global',
  'Uniqlo'
];

const CreateOrderView = ({ onBack, onSave }) => {
  const [clientSearch, setClientSearch] = useState('');
  const [showClients, setShowClients] = useState(false);

  const [formData, setFormData] = useState({
    client: '',
    lot: '',
    orderDate: new Date().toISOString().split('T')[0],
    dueDate: '',
    notes: '',
    articles: [
      { id: Date.now(), name: '', variant: 'M / Blue', qty: 0, cost: 0 }
    ]
  });

  const filteredClients = MOCK_CLIENTS.filter(c =>
    c.toLowerCase().includes(clientSearch.toLowerCase())
  );

  const total = useMemo(
    () => formData.articles.reduce((acc, a) => acc + a.qty * a.cost, 0),
    [formData.articles]
  );

  const updateArticle = (id, field, val) => {
    setFormData({
      ...formData,
      articles: formData.articles.map(a =>
        a.id === id ? { ...a, [field]: val } : a
      )
    });
  };

  const addRow = () => {
    setFormData({
      ...formData,
      articles: [
        ...formData.articles,
        { id: Date.now(), name: '', variant: 'M / Blue', qty: 0, cost: 0 }
      ]
    });
  };

  const removeRow = (id) => {
    if (formData.articles.length === 1) return;
    setFormData({
      ...formData,
      articles: formData.articles.filter(a => a.id !== id)
    });
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 animate-in slide-in-from-bottom-2 duration-300">
      {/* LEFT */}
      <div className="lg:col-span-8 space-y-6">
        {/* Order Info */}
        <div className="bg-white p-8 rounded-2xl border border-slate-200 shadow-sm space-y-6">
          <h3 className="text-sm font-black text-slate-800 uppercase tracking-widest flex items-center gap-2">
            <div className="w-1.5 h-4 bg-blue-600 rounded-full" />
            Order Information
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Client */}
            <div className="space-y-2 relative">
              <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">
                Client Name
              </label>
              <div className="relative">
                <input
                  value={clientSearch}
                  onChange={(e) => {
                    setClientSearch(e.target.value);
                    setShowClients(true);
                  }}
                  onFocus={() => setShowClients(true)}
                  placeholder="Search client..."
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm font-bold focus:bg-white outline-none"
                />
                <ChevronDown
                  size={16}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-300"
                />

                {showClients && clientSearch && (
                  <div className="absolute z-50 mt-2 w-full bg-white border border-slate-200 rounded-xl shadow-xl max-h-48 overflow-y-auto">
                    {filteredClients.map(c => (
                      <button
                        key={c}
                        onClick={() => {
                          setClientSearch(c);
                          setFormData({ ...formData, client: c });
                          setShowClients(false);
                        }}
                        className="w-full text-left px-4 py-3 text-sm font-bold hover:bg-blue-50"
                      >
                        {c}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            </div>

            {/* Lot */}
            <div className="space-y-2">
              <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">
                Lot Number
              </label>
              <input
                value={formData.lot}
                onChange={(e) => setFormData({ ...formData, lot: e.target.value })}
                placeholder="L-450"
                className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm font-bold"
              />
            </div>

            {/* Dates */}
            <div className="space-y-2">
              <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">
                Order Date
              </label>
              <input
                type="date"
                value={formData.orderDate}
                onChange={(e) =>
                  setFormData({ ...formData, orderDate: e.target.value })
                }
                className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm font-bold"
              />
            </div>

            <div className="space-y-2">
              <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">
                Due Date
              </label>
              <input
                type="date"
                value={formData.dueDate}
                onChange={(e) =>
                  setFormData({ ...formData, dueDate: e.target.value })
                }
                className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm font-bold"
              />
            </div>
          </div>
        </div>

        {/* Batch Config */}
        <div className="bg-white p-8 rounded-2xl border border-slate-200 shadow-sm space-y-6">
          <div className="flex justify-between items-center">
            <h3 className="text-sm font-black text-slate-800 uppercase tracking-widest flex items-center gap-2">
              <div className="w-1.5 h-4 bg-blue-600 rounded-full" />
              Batch Configuration
            </h3>
            <button
              onClick={addRow}
              className="flex items-center gap-2 text-[10px] font-black text-blue-600 uppercase bg-blue-50 px-3 py-1.5 rounded-lg"
            >
              <Plus size={14} /> Add Row
            </button>
          </div>

          <div className="space-y-4">
            {formData.articles.map(a => (
              <div
                key={a.id}
                className="grid grid-cols-12 gap-3 bg-slate-50 p-4 rounded-xl border border-slate-100"
              >
                <div className="col-span-4">
                  <input
                    placeholder="Article Ref"
                    value={a.name}
                    onChange={(e) => updateArticle(a.id, 'name', e.target.value)}
                    className="w-full bg-white border border-slate-200 p-2 rounded-lg text-xs font-bold"
                  />
                </div>
                <div className="col-span-3">
                  <input
                    placeholder="Variant"
                    value={a.variant}
                    onChange={(e) => updateArticle(a.id, 'variant', e.target.value)}
                    className="w-full bg-white border border-slate-200 p-2 rounded-lg text-xs font-bold"
                  />
                </div>
                <div className="col-span-2">
                  <input
                    type="number"
                    placeholder="Qty"
                    onChange={(e) =>
                      updateArticle(a.id, 'qty', parseInt(e.target.value) || 0)
                    }
                    className="w-full bg-white border border-slate-200 p-2 rounded-lg text-xs font-bold"
                  />
                </div>
                <div className="col-span-2">
                  <input
                    type="number"
                    placeholder="Cost"
                    onChange={(e) =>
                      updateArticle(a.id, 'cost', parseFloat(e.target.value) || 0)
                    }
                    className="w-full bg-white border border-slate-200 p-2 rounded-lg text-xs font-bold"
                  />
                </div>
                <div className="col-span-1 flex justify-center">
                  <button
                    onClick={() => removeRow(a.id)}
                    className="text-slate-300 hover:text-rose-500"
                  >
                    <Trash2 size={16} />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* RIGHT */}
      <div className="lg:col-span-4 space-y-6">
        <div className="bg-slate-900 text-white p-8 rounded-3xl shadow-2xl shadow-slate-900/40 overflow-hidden relative">
            <div className="absolute -right-4 -top-4 w-24 h-24 bg-blue-600/20 rounded-full blur-3xl" />

            <div className="relative z-10">
              <h3 className="text-xs font-black text-blue-400 uppercase tracking-[0.2em] mb-6">
                Total Valuation
              </h3>

              <div className="space-y-4">
                {formData.articles.map((art, idx) => {
                  const lineTotal = art.qty * art.cost;

                  return (
                    <div
                      key={art.id}
                      className="flex justify-between items-center text-xs"
                    >
                      <span className="text-slate-400 font-bold truncate pr-4">
                        Item {idx + 1}
                      </span>
                      <span className="font-black text-blue-200 tabular-nums">
                        ${lineTotal.toLocaleString()}
                      </span>
                    </div>
                  );
                })}

                <div className="h-px bg-slate-800 my-4" />

                <div className="flex justify-between items-end">
                  <span className="text-xs font-black text-slate-400 uppercase tracking-widest">
                    Grand Total
                  </span>
                  <span className="text-3xl font-black text-white tabular-nums">
                    ${total.toLocaleString()}
                  </span>
                </div>
              </div>
            </div>
          </div>


        <div className="bg-blue-50 p-6 rounded-2xl border border-blue-100">
          <h4 className="text-[10px] font-black text-blue-800 uppercase tracking-widest mb-3 flex items-center gap-2">
            <AlertCircle size={14} /> Manufacturing Notes
          </h4>
          <textarea
            rows="3"
            onChange={(e) =>
              setFormData({ ...formData, notes: e.target.value })
            }
            className="w-full bg-transparent text-xs font-bold resize-none focus:outline-none"
            placeholder="Special instructions…"
          />
        </div>

        <div className="space-y-3">
          <PrimaryButton
            className="w-full py-4"
            icon={Save}
            onClick={() => onSave(formData)}
          >
            Finalize Batch
          </PrimaryButton>
          <SecondaryButton
            className="w-full py-4"
            icon={ArrowLeft}
            onClick={onBack}
          >
            Cancel
          </SecondaryButton>
        </div>
      </div>
    </div>
  );
};

export default CreateOrderView;
