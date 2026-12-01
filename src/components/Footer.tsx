import { Accessibility, Lock, ShieldCheck } from 'lucide-react';
import { ModalType, PageRoute } from '../data/dexData';

interface FooterProps {
  onNavigate: (route: PageRoute) => void;
  onOpenModal: (modal: ModalType) => void;
}

export default function Footer({ onNavigate, onOpenModal }: FooterProps) {
  const go = (route: PageRoute) => {
    onNavigate(route);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="w-full bg-surface-container-low mt-20 pt-16 pb-12 border-t border-outline-variant/40">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-10 pb-12 border-b border-outline-variant/40">
          {/* Brand Summary */}
          <div className="lg:col-span-2 flex flex-col justify-between pr-0 lg:pr-8">
            <div className="space-y-4">
              <div className="flex items-center gap-1.5">
                <span className="font-display text-xl text-on-surface tracking-tight font-extrabold">
                  DeX
                </span>
                <span
                  className="w-2 h-2 rounded-full bg-primary-container inline-block shadow-[0_0_8px_#2563EB]"
                  aria-hidden="true"
                />
                <span className="font-display text-xl text-primary tracking-tight font-semibold">
                  Sales
                </span>
                <span className="text-xs text-on-surface-variant font-medium ml-1">
                  by Colakin
                </span>
              </div>
              <p className="text-sm text-on-surface-variant leading-relaxed max-w-sm">
                One deterministic system from intent to revenue. Colakin&apos;s clean corporate
                engine powering modern enterprise sales workflows.
              </p>
              <div className="flex flex-wrap items-center gap-x-4 gap-y-2 pt-1 text-xs font-semibold text-secondary">
                <span className="inline-flex items-center gap-1.5">
                  <ShieldCheck className="w-3.5 h-3.5 text-primary" aria-hidden="true" />
                  SOC 2 Type II Certified
                </span>
                <span className="text-outline-variant" aria-hidden="true">
                  ·
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Lock className="w-3.5 h-3.5 text-primary" aria-hidden="true" />
                  ISO/IEC 27001
                </span>
                <span className="text-outline-variant" aria-hidden="true">
                  ·
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Accessibility className="w-3.5 h-3.5 text-primary" aria-hidden="true" />
                  WCAG 2.1 AA
                </span>
              </div>
            </div>
          </div>

          {/* Column 1 */}
          <div className="space-y-4">
            <h4 className="text-[11px] uppercase tracking-wider text-on-surface font-bold">
              Lead to Cash
            </h4>
            <ul className="space-y-2 text-sm">
              <li>
                <button
                  type="button"
                  onClick={() => go('lead-to-cash')}
                  className="text-on-surface-variant hover:text-primary transition-colors cursor-pointer"
                >
                  Pipeline Matrix
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => go('modules')}
                  className="text-on-surface-variant hover:text-primary transition-colors cursor-pointer"
                >
                  Deal Orchestration
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => go('governance-rules')}
                  className="text-on-surface-variant hover:text-primary transition-colors cursor-pointer"
                >
                  Approval Chains
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => go('business-value')}
                  className="text-on-surface-variant hover:text-primary transition-colors cursor-pointer"
                >
                  Earned Revenue Engine
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => go('pricing')}
                  className="text-on-surface-variant hover:text-primary transition-colors cursor-pointer"
                >
                  Commercial Tiers
                </button>
              </li>
            </ul>
          </div>

          {/* Column 2 */}
          <div className="space-y-4">
            <h4 className="text-[11px] uppercase tracking-wider text-on-surface font-bold">
              Platform Architecture
            </h4>
            <ul className="space-y-2 text-sm">
              <li>
                <button
                  type="button"
                  onClick={() => go('platform')}
                  className="text-on-surface-variant hover:text-primary transition-colors cursor-pointer"
                >
                  Core Intelligence
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => go('modules')}
                  className="text-on-surface-variant hover:text-primary transition-colors cursor-pointer"
                >
                  Autonomous Modules
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => go('governance-rules')}
                  className="text-on-surface-variant hover:text-primary transition-colors cursor-pointer"
                >
                  Deterministic Governance
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => go('business-value')}
                  className="text-on-surface-variant hover:text-primary transition-colors cursor-pointer"
                >
                  ROI Impact Models
                </button>
              </li>
            </ul>
          </div>

          {/* Column 3 */}
          <div className="space-y-4">
            <h4 className="text-[11px] uppercase tracking-wider text-on-surface font-bold">
              Governance &amp; Trust
            </h4>
            <ul className="space-y-2 text-sm">
              <li>
                <button
                  type="button"
                  onClick={() => go('governance-rules')}
                  className="text-on-surface-variant hover:text-primary transition-colors cursor-pointer"
                >
                  Compliance Audits
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => go('governance-rules')}
                  className="text-on-surface-variant hover:text-primary transition-colors cursor-pointer"
                >
                  Security Protocol
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => go('business-value')}
                  className="text-on-surface-variant hover:text-primary transition-colors cursor-pointer"
                >
                  Value Benchmarks
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onOpenModal('schedule-demo')}
                  className="text-on-surface-variant hover:text-primary transition-colors cursor-pointer"
                >
                  Request Pilot
                </button>
              </li>
            </ul>
          </div>

          {/* Column 4 */}
          <div className="space-y-4">
            <h4 className="text-[11px] uppercase tracking-wider text-on-surface font-bold">
              Company
            </h4>
            <ul className="space-y-2 text-sm">
              <li>
                <button
                  type="button"
                  onClick={() => go('platform')}
                  className="text-on-surface-variant hover:text-primary transition-colors cursor-pointer"
                >
                  About Colakin
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => go('business-value')}
                  className="text-on-surface-variant hover:text-primary transition-colors cursor-pointer"
                >
                  Customer Success
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => go('pricing')}
                  className="text-on-surface-variant hover:text-primary transition-colors cursor-pointer"
                >
                  Pricing Overview
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onOpenModal('sign-in')}
                  className="text-on-surface-variant hover:text-primary transition-colors cursor-pointer"
                >
                  Partner Portal
                </button>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-6 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-outline">
          <p>© 2026 DeX Sales by Colakin Inc. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <button
              type="button"
              onClick={() => go('governance-rules')}
              className="text-on-surface-variant hover:text-on-surface transition-colors cursor-pointer"
            >
              Terms of Service
            </button>
            <button
              type="button"
              onClick={() => go('governance-rules')}
              className="text-on-surface-variant hover:text-on-surface transition-colors cursor-pointer"
            >
              Security Overview
            </button>
            <button
              type="button"
              onClick={() => go('governance-rules')}
              className="text-on-surface-variant hover:text-on-surface transition-colors cursor-pointer"
            >
              Sub-processors
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
