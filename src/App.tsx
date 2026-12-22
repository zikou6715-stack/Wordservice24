/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { ErrorBoundary } from './components/ErrorBoundary';
import { AppProvider, useApp } from './context/AppContext';
import { Header } from './components/Header';
import { BottomNav } from './components/BottomNav';
import { Footer } from './components/Footer';
import { ToastContainer } from './components/ToastContainer';
import { HomeView } from './components/HomeView';
import { ServicesView } from './components/ServicesView';
import { ServiceDetailView } from './components/ServiceDetailView';
import { ProvidersView } from './components/ProvidersView';
import { ProviderProfileView } from './components/ProviderProfileView';
import { GovernoratesView } from './components/GovernoratesView';
import { AccountView } from './components/AccountView';
import { SettingsView } from './components/SettingsView';
import { AdminView } from './components/AdminView';

function AppShell() {
  const { view } = useApp();

  return (
    <div className="min-h-screen flex flex-col bg-white text-[#0B1E3D]">
      <Header />
      <main className="flex-1">
        {view === 'home' && <HomeView />}
        {view === 'services' && <ServicesView />}
        {view === 'service-detail' && <ServiceDetailView />}
        {view === 'providers' && <ProvidersView />}
        {view === 'provider-detail' && <ProviderProfileView />}
        {view === 'governorates' && <GovernoratesView />}
        {view === 'account' && <AccountView />}
        {view === 'settings' && <SettingsView />}
        {view === 'admin' && <AdminView />}
      </main>
      {view !== 'account' && view !== 'services' && view !== 'settings' && <Footer />}
      <BottomNav />
      <ToastContainer />
    </div>
  );
}

export default function App() {
  return (
    <ErrorBoundary>
      <AppProvider>
        <AppShell />
      </AppProvider>
    </ErrorBoundary>
  );
}
