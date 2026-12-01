import { useEffect, useState } from 'react';
import { ArrowRight, CheckCircle2, Database, ShieldAlert } from 'lucide-react';
import { DEX_MODULES, ModalType } from '../data/dexData';
import { ModuleIcon } from './IconHelper';

interface ModulesViewProps {
  initialModuleId?: string;
  onOpenModal: (modal: ModalType) => void;
}

export default function ModulesView({ initialModuleId, onOpenModal }: ModulesViewProps) {
  const [selectedId, setSelectedId] = useState<string>(initialModuleId || DEX_MODULES[0].id);

  useEffect(() => {
    if (initialModuleId && DEX_MODULES.some((m) => m.id === initialModuleId)) {
      setSelectedId(initialModuleId);
    }
  }, [initialModuleId]);

  const activeModule = DEX_MODULES.find((m) => m.id === selectedId) || DEX_MODULES[0];

  return (
    <div className="w-full">
      <section className="bg-surface pt-14 pb-12 border-b border-outline-variant/30">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <div className="max-w-2xl space-y-3">
            <p className="text-xs font-bold text-primary uppercase tracking-wider">
              01. Modular Architecture
            </p>
            <h1 className="font-display text-3xl sm:text-5xl font-extrabold text-on-surface tracking-tight text-balance">
              DeX Sales Module Family
            </h1>
            <p className="text-base sm:text-lg text-on-surface-variant leading-relaxed">
              Explore all eight autonomous enterprise modules sharing one deterministic Lead-to-Cash
              schema, zero duplicate data silos, and unified RBAC enforcement.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-surface-container-low py-14">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Module Selector Rail */}
            <div className="lg:col-span-4 space-y-2.5">
              {DEX_MODULES.map((mod) => {
                const isSelected = mod.id === activeModule.id;
                return (
                  <button
                    key={mod.id}
                    type="button"
                    onClick={() => setSelectedId(mod.id)}
                    className={`w-full flex items-center gap-3.5 p-4 rounded-xl border text-left transition-all cursor-pointer ${
                      isSelected
                        ? 'bg-primary-container text-on-primary border-primary-container shadow-md'
                        : 'bg-surface-container-lowest text-on-surface border-outline-variant/40 hover:border-primary/40'
                    }`}
                  >
                    <div
                      className={`w-10 h-10 rounded-lg flex items-center justify-center shrink-0 ${
                        isSelected
                          ? 'bg-navy-canvas/30 text-electric-blue'
                          : 'bg-surface-container text-primary'
                      }`}
                    >
                      <ModuleIcon name={mod.iconName} className="w-5 h-5" />
                    </div>
                    <div className="min-w-0">
                      <p className="font-display text-sm font-semibold truncate">{mod.name}</p>
                      <p
                        className={`font-mono text-[11px] mt-0.5 ${
                          isSelected ? 'text-electric-blue' : 'text-on-surface-variant'
                        }`}
                      >
                        {mod.gateLink}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Selected Module Architecture Card */}
            <div className="lg:col-span-8 bg-surface-container-lowest rounded-xl p-6 sm:p-8 shadow-sm border border-outline-variant/40 space-y-6">
              <div className="flex flex-wrap items-start justify-between gap-4 pb-6 border-b border-outline-variant/30">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl bg-surface-container flex items-center justify-center text-primary shrink-0">
                    <ModuleIcon name={activeModule.iconName} className="w-6 h-6" />
                  </div>
                  <div>
                    <div className="flex items-center gap-2 text-xs font-mono text-primary font-semibold">
                      <span>{activeModule.gateLink}</span>
                      <span aria-hidden="true">·</span>
                      <span>{activeModule.slaTarget}</span>
                    </div>
                    <h2 className="font-display text-2xl sm:text-3xl font-bold text-on-surface mt-1">
                      {activeModule.name}
                    </h2>
                    <p className="text-sm text-on-surface-variant mt-1.5 max-w-xl">
                      {activeModule.shortDesc}
                    </p>
                  </div>
                </div>
                <div className="text-xs text-on-surface-variant">
                  Primary RBAC Owner:{' '}
                  <strong className="text-on-surface block sm:inline">
                    {activeModule.primaryOwner}
                  </strong>
                </div>
              </div>

              <div>
                <h3 className="text-xs font-bold uppercase tracking-wider text-on-surface-variant mb-3">
                  Core Autonomous Capabilities
                </h3>
                <ul className="space-y-3">
                  {activeModule.capabilities.map((cap) => (
                    <li key={cap} className="flex items-start gap-3 text-sm text-on-surface">
                      <CheckCircle2
                        className="w-4 h-4 text-primary shrink-0 mt-0.5"
                        aria-hidden="true"
                      />
                      <span>{cap}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="rounded-lg bg-surface-container-low p-4 border border-outline-variant/30">
                  <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-primary mb-2">
                    <Database className="w-4 h-4" aria-hidden="true" />
                    <span>Shared Data Model Entities</span>
                  </div>
                  <div className="flex flex-wrap gap-x-3 gap-y-1 font-mono text-xs text-on-surface">
                    {activeModule.entities.map((ent, idx) => (
                      <span key={ent}>
                        {ent}
                        {idx < activeModule.entities.length - 1 ? ' ·' : ''}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="rounded-lg bg-navy-canvas text-on-primary p-4">
                  <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-amber-accent mb-2">
                    <ShieldAlert className="w-4 h-4" aria-hidden="true" />
                    <span>Deterministic Guardrail</span>
                  </div>
                  <p className="text-xs text-inverse-on-surface/85 leading-relaxed">
                    {activeModule.guardrailRule}
                  </p>
                </div>
              </div>

              <div className="pt-2 flex flex-wrap items-center justify-between gap-4">
                <p className="text-xs text-on-surface-variant">
                  Deployed natively inside the Colakin unified data plane with zero ETL lag.
                </p>
                <button
                  type="button"
                  onClick={() => onOpenModal('get-started')}
                  className="inline-flex items-center gap-2 text-sm font-semibold text-on-primary bg-primary-container hover:bg-royal-blue-dark px-5 py-2.5 rounded-lg transition-colors cursor-pointer whitespace-nowrap"
                >
                  <span>Provision Module Sandbox</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
