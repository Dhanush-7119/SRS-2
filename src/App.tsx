import { useState } from 'react';
import ActionModals from './components/ActionModals';
import BusinessValueView from './components/BusinessValueView';
import Footer from './components/Footer';
import GovernanceView from './components/GovernanceView';
import Header from './components/Header';
import LeadToCashView from './components/LeadToCashView';
import ModulesView from './components/ModulesView';
import PlatformView from './components/PlatformView';
import PricingView from './components/PricingView';
import { ModalType, PageRoute } from './data/dexData';

export default function App() {
  const [activeRoute, setActiveRoute] = useState<PageRoute>('platform');
  const [focusedGate, setFocusedGate] = useState<string | undefined>(undefined);
  const [focusedModuleId, setFocusedModuleId] = useState<string | undefined>(undefined);
  const [activeModal, setActiveModal] = useState<ModalType>(null);

  const handleNavigate = (route: PageRoute, contextId?: string) => {
    if (route === 'lead-to-cash') {
      setFocusedGate(contextId);
    } else if (route === 'modules') {
      setFocusedModuleId(contextId);
    }
    setActiveRoute(route);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen flex flex-col bg-surface text-on-surface">
      <Header
        activeRoute={activeRoute}
        onNavigate={(route) => handleNavigate(route)}
        onOpenModal={setActiveModal}
      />

      <main className="flex-1 w-full pt-16 sm:pt-24 md:pt-28">
        {activeRoute === 'platform' && (
          <PlatformView onNavigate={handleNavigate} onOpenModal={setActiveModal} />
        )}
        {activeRoute === 'lead-to-cash' && (
          <LeadToCashView initialGate={focusedGate} onOpenModal={setActiveModal} />
        )}
        {activeRoute === 'modules' && (
          <ModulesView initialModuleId={focusedModuleId} onOpenModal={setActiveModal} />
        )}
        {activeRoute === 'governance-rules' && <GovernanceView />}
        {activeRoute === 'business-value' && (
          <BusinessValueView onOpenModal={setActiveModal} />
        )}
        {activeRoute === 'pricing' && <PricingView onOpenModal={setActiveModal} />}
      </main>

      <Footer onNavigate={(route) => handleNavigate(route)} onOpenModal={setActiveModal} />

      <ActionModals modal={activeModal} onClose={() => setActiveModal(null)} />
    </div>
  );
}
