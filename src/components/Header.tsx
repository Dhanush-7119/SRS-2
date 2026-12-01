import { useState } from 'react';
import { ArrowRight, Menu, Sparkles, X } from 'lucide-react';
import { ModalType, PageRoute } from '../data/dexData';

interface HeaderProps {
  activeRoute: PageRoute;
  onNavigate: (route: PageRoute) => void;
  onOpenModal: (modal: ModalType) => void;
}

const NAV_ITEMS: { label: string; route: PageRoute }[] = [
  { label: 'Platform', route: 'platform' },
  { label: 'Lead-to-Cash', route: 'lead-to-cash' },
  { label: 'Modules', route: 'modules' },
  { label: 'Governance & Rules', route: 'governance-rules' },
  { label: 'Business Value', route: 'business-value' },
  { label: 'Pricing', route: 'pricing' },
];

export default function Header({ activeRoute, onNavigate, onOpenModal }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleNavClick = (route: PageRoute) => {
    onNavigate(route);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <header className="fixed top-0 left-0 w-full z-50 bg-surface/92 backdrop-blur-xl shadow-[0_1px_8px_rgba(0,0,0,0.04)] border-b border-outline-variant/30">
      {/* Top Announcement Strip */}
      <div className="hidden sm:block w-full bg-navy-canvas text-on-primary py-1.5 px-4 md:px-8 text-center">
        <div className="max-w-7xl mx-auto flex items-center justify-center gap-2.5 text-[11px] font-semibold tracking-wide">
          <span className="text-electric-blue uppercase tracking-wider font-bold">
            Enterprise Release
          </span>
          <span className="text-outline-variant/50" aria-hidden="true">
            ·
          </span>
          <span className="text-inverse-on-surface font-normal">
            DeX Sales v1.0 Lead-to-Cash BRD &amp; Enterprise Release is now live.
          </span>
          <button
            type="button"
            onClick={() => handleNavClick('lead-to-cash')}
            className="inline-flex items-center gap-1 text-electric-blue hover:text-on-primary transition-colors font-semibold ml-1 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-electric-blue rounded"
          >
            <span>Explore BRD</span>
            <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
          </button>
        </div>
      </div>

      {/* Main Navigation Row */}
      <div className="h-16 md:h-20 max-w-7xl mx-auto px-4 md:px-8 flex items-center justify-between gap-4 lg:gap-8">
        {/* Zone 1: Brand Wordmark */}
        <button
          type="button"
          onClick={() => handleNavClick('platform')}
          className="flex items-center gap-1.5 text-left group shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary rounded"
          aria-label="DeX Sales by Colakin home"
        >
          <span className="font-display text-xl text-on-surface tracking-tight font-extrabold whitespace-nowrap">
            DeX
          </span>
          <span
            className="w-2 h-2 rounded-full bg-primary-container inline-block shadow-[0_0_8px_#2563EB]"
            aria-hidden="true"
          />
          <span className="font-display text-xl text-primary tracking-tight font-semibold whitespace-nowrap">
            Sales
          </span>
          <span className="hidden sm:inline text-[11px] text-on-surface-variant font-medium ml-1 whitespace-nowrap">
            by Colakin
          </span>
        </button>

        {/* Zone 2: Navigation Links */}
        <nav
          aria-label="Primary Navigation"
          className="hidden xl:flex items-center gap-6"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = activeRoute === item.route;
            return (
              <button
                key={item.route}
                type="button"
                onClick={() => handleNavClick(item.route)}
                className={`text-sm whitespace-nowrap shrink-0 py-1 border-b-2 transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary ${
                  isActive
                    ? 'text-primary font-semibold border-primary'
                    : 'text-on-surface-variant hover:text-on-surface font-medium border-transparent hover:border-outline-variant'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>

        {/* Zone 3: Actions */}
        <div className="flex items-center gap-2 sm:gap-3 shrink-0">
          <button
            type="button"
            onClick={() => onOpenModal('sign-in')}
            className="hidden md:inline-flex text-sm font-semibold text-on-surface-variant hover:text-on-surface px-3 py-2 transition-colors whitespace-nowrap shrink-0 cursor-pointer rounded-lg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
          >
            Sign In
          </button>
          <button
            type="button"
            onClick={() => onOpenModal('schedule-demo')}
            className="hidden lg:inline-flex items-center text-sm font-semibold text-on-surface bg-surface-container-low hover:bg-surface-container px-4 py-2.5 rounded-lg transition-colors border border-outline-variant/40 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
          >
            Schedule Demo
          </button>
          <button
            type="button"
            onClick={() => onOpenModal('get-started')}
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-on-primary bg-primary-container hover:bg-royal-blue-dark px-4 py-2.5 rounded-lg transition-all shadow-[0_4px_14px_rgba(37,99,235,0.28)] whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
          >
            <Sparkles className="w-4 h-4 text-amber-accent" aria-hidden="true" />
            <span>Get Started</span>
          </button>

          {/* Mobile Menu Toggle */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="xl:hidden inline-flex items-center justify-center w-10 h-10 rounded-lg text-on-surface hover:bg-surface-container-low transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-primary"
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile / Tablet Navigation Drawer */}
      {mobileMenuOpen && (
        <div className="xl:hidden bg-surface-container-lowest border-t border-outline-variant/40 px-4 py-4 shadow-lg">
          <nav aria-label="Mobile Navigation" className="flex flex-col gap-1">
            {NAV_ITEMS.map((item) => {
              const isActive = activeRoute === item.route;
              return (
                <button
                  key={item.route}
                  type="button"
                  onClick={() => handleNavClick(item.route)}
                  className={`w-full text-left px-3 py-2.5 rounded-lg text-sm font-semibold transition-colors cursor-pointer ${
                    isActive
                      ? 'bg-surface-container text-primary'
                      : 'text-on-surface-variant hover:bg-surface-container-low hover:text-on-surface'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>
          <div className="mt-4 pt-4 border-t border-outline-variant/40 flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenModal('sign-in');
              }}
              className="flex-1 min-w-[120px] px-4 py-2.5 rounded-lg text-sm font-semibold text-on-surface bg-surface-container-low hover:bg-surface-container cursor-pointer"
            >
              Sign In
            </button>
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenModal('schedule-demo');
              }}
              className="flex-1 min-w-[140px] px-4 py-2.5 rounded-lg text-sm font-semibold text-on-primary bg-primary-container hover:bg-royal-blue-dark cursor-pointer"
            >
              Schedule Demo
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
