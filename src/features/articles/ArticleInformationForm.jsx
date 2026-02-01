import React, { useState, useMemo } from 'react';
import { AlertCircle } from 'lucide-react';
import SectionHeader from './SectionHeader';
import FormField from './FormField';

const Input = (props) => (
  <input
    {...props}
    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm font-bold"
  />
);

const MOCK_CLIENTS = ['Nike Global', 'Adidas Ltd', 'Zara Group'];

const ArticleInformationForm = ({ formData, onInputChange }) => {
  const [clientSearch, setClientSearch] = useState(formData.client || '');
  const [showClients, setShowClients] = useState(false);

  const filteredClients = useMemo(
    () => MOCK_CLIENTS.filter(c => c.toLowerCase().includes(clientSearch.toLowerCase())),
    [clientSearch]
  );

  return (
    <div className="bg-white p-8 rounded-2xl border shadow-sm space-y-6">
      <SectionHeader title="Order Information" />

      <FormField label="Client">
        <Input
          value={clientSearch}
          onChange={(e) => { setClientSearch(e.target.value); setShowClients(true); }}
        />
        {showClients && (
          <div className="mt-2 border rounded-xl bg-white">
            {filteredClients.map(c => (
              <button
                key={c}
                onClick={() => { onInputChange('client', c); setClientSearch(c); setShowClients(false); }}
                className="block w-full px-4 py-2 text-left hover:bg-blue-50"
              >
                {c}
              </button>
            ))}
          </div>
        )}
      </FormField>
    </div>
  );
};

export default ArticleInformationForm;
