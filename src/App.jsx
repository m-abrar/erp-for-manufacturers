import React, { useState } from 'react';

import Sidebar from './components/layout/Sidebar';
import Header from './components/layout/Header';

import DashboardView from './features/dashboard/DashboardView';
import OrdersIndexCenter from './features/orders/OrdersIndexCenter';
import CreateOrderView from './features/orders/CreateOrderView';
import ArticlesControlCenter from './features/articles/ArticlesControlCenter';
import { MOCK_ARTICLES } from './features/articles/articles.mock';
import CreateArticleView from './features/articles/CreateArticleView';
import ClientsIndexView from './features/clients/ClientsIndexView';
import CreateClientView from './features/clients/CreateClientView';

import { MOCK_ORDERS } from './features/orders/orders.mock';

import { ChevronRight, Plus, Package, History } from 'lucide-react';
import SecondaryButton from './components/ui/SecondaryButton';
import PrimaryButton from './components/ui/PrimaryButton';

export default function App() {
  const [activeTab, setActiveTab] = useState('Dashboard');
  const [clients, setClients] = useState([]);
  const [viewState, setViewState] = useState('list');
  const [isSidebarOpen, setSidebarOpen] = useState(true);

  const handleSaveClient = (clientData) => {
    setClients(prev => [...prev, clientData]);
  };

  const isCreate = viewState === 'create';

  const headerTitle = isCreate
    ? {
        'Production Orders': 'New Order',
        Articles: 'New Article',
        Clients: 'New Client',
      }[activeTab] || 'Create'
    : activeTab;

  const headerSubtitle = isCreate
    ? activeTab === 'Articles'
      ? 'Define article structure, processes, and costing.'
      : activeTab === 'Clients'
        ? 'Register and configure a new client profile.'
        : 'Configure production parameters and item valuation.'
    : 'Operational intelligence and facility management.';

  const renderContent = () => {
    if (activeTab === 'Dashboard') {
      return <DashboardView orders={MOCK_ORDERS} />;
    }

    if (activeTab === 'Production Orders') {
      if (viewState === 'create') {
        return (
          <CreateOrderView
            onBack={() => setViewState('list')}
            onSave={() => setViewState('list')}
          />
        );
      }
      return <OrdersIndexCenter orders={MOCK_ORDERS} onSelectOrder={() => {}} />;
    }

    if (activeTab === 'Articles') {
      if (viewState === 'create') {
        return (
          <CreateArticleView
            onBack={() => setViewState('list')}
            onSave={() => setViewState('list')}
          />
        );
      }
      return (
        <ArticlesControlCenter
          items={MOCK_ARTICLES}
          onAddNew={() => setViewState('create')}
        />
      );
    }

    if (activeTab === 'Clients') {
      if (viewState === 'create') {
        return (
          <CreateClientView
            onBack={() => setViewState('list')}
            onSave={handleSaveClient}
          />
        );
      }
      return (
        <ClientsIndexView
          clients={clients}
          onAddClient={() => setViewState('create')}
        />
      );
    }

    return (
      <div className="h-96 flex flex-col items-center justify-center bg-white border-2 border-dashed border-slate-100 rounded-[40px] animate-pulse">
        <div className="w-20 h-20 bg-slate-50 rounded-3xl flex items-center justify-center text-slate-200 mb-6">
          <Package size={40} />
        </div>
        <p className="text-slate-300 font-black uppercase tracking-[0.3em] text-sm">
          System Component Loading...
        </p>
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-slate-50 flex text-slate-900 antialiased font-sans">
      <Sidebar
        activeTab={activeTab}
        setActiveTab={(id) => {
          setActiveTab(id);
          setViewState('list');
        }}
        isOpen={isSidebarOpen}
      />

      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
        <Header onMenuClick={() => setSidebarOpen(!isSidebarOpen)} />

        <main className="flex-1 overflow-y-auto p-6 sm:p-10 bg-slate-50/50">
          <div className="max-w-7xl mx-auto">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
              <div className="space-y-1">
                <div className="flex items-center gap-2 text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] mb-2">
                  <span>Manufacturing</span>
                  <ChevronRight size={10} />
                  <span className="text-blue-600">{activeTab}</span>
                </div>

                <h1 className="text-4xl font-black text-slate-900 tracking-tighter">
                  {headerTitle}
                </h1>

                <p className="text-slate-500 font-medium opacity-70">
                  {headerSubtitle}
                </p>
              </div>

              <div className="flex gap-3">
                {(activeTab === 'Production Orders') &&
                  viewState === 'list' && (
                    <>
                      <SecondaryButton icon={History}>History</SecondaryButton>
                      <PrimaryButton
                        onClick={() => setViewState('create')}
                        icon={Plus}
                      >
                        Generate PO
                      </PrimaryButton>
                    </>
                  )}

                {activeTab === 'Articles' && viewState === 'list' && (
                  <>
                    <PrimaryButton
                      onClick={() => setViewState('create')}
                      icon={Plus}
                    >
                      Generate Article
                    </PrimaryButton>
                  </>
                )}
              </div>
            </div>

            {renderContent()}

            <footer className="mt-20 py-10 border-t border-slate-200 flex flex-col sm:flex-row justify-between items-center gap-4 opacity-40">
              <div className="flex items-center gap-4">
                <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">
                  Integrity Check: PASS
                </span>
                <div className="w-1 h-1 bg-slate-300 rounded-full" />
                <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">
                  Lebrince OS v2.9.1
                </span>
              </div>
            </footer>
          </div>
        </main>
      </div>
    </div>
  );
}
