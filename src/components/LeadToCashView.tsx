import { useEffect, useState } from 'react';
import { ArrowRight, CheckCircle2, FileText, RotateCcw, ShieldCheck } from 'lucide-react';
import { EXECUTION_GATES, ModalType } from '../data/dexData';

interface LeadToCashViewProps {
  initialGate?: string;
  onOpenModal: (modal: ModalType) => void;
}

export default function LeadToCashView({ initialGate, onOpenModal }: LeadToCashViewProps) {
  const initialIndex = Math.max(
    0,
    EXECUTION_GATES.findIndex((g) => g.gateNumber === initialGate)
  );
  const [selectedIdx, setSelectedIdx] = useState<number>(initialIndex);
  const [simulatedGateIdx, setSimulatedGateIdx] = useState<number>(1);

  useEffect(() => {
    if (initialGate) {
      const idx = EXECUTION_GATES.findIndex((g) => g.gateNumber === initialGate);
      if (idx >= 0) setSelectedIdx(idx);
    }
  }, [initialGate]);

  const activeGate = EXECUTION_GATES[selectedIdx];

  return (
    <div className="w-full">
      {/* Page Header */}
      <section className="bg-surface pt-14 pb-12 border-b border-outline-variant/30">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="max-w-2xl space-y-3">
              <p className="text-xs font-bold text-primary uppercase tracking-wider">
                DeX Sales v1.0 · Technical Specification &amp; BRD
              </p>
              <h1 className="font-display text-3xl sm:text-5xl font-extrabold text-on-surface tracking-tight text-balance">
                6-Gate Lead-to-Cash Execution Blueprint
              </h1>
              <p className="text-base sm:text-lg text-on-surface-variant leading-relaxed">
                Inspect deterministic preconditions, automated guardrails, and cryptographic output
                artifacts governing every opportunity from ingest to earned revenue.
              </p>
            </div>
            <button
              type="button"
              onClick={() => onOpenModal('schedule-demo')}
              className="inline-flex items-center gap-2 text-sm font-semibold text-on-primary bg-primary-container hover:bg-royal-blue-dark px-5 py-3 rounded-lg transition-all shadow-sm cursor-pointer self-start lg:self-auto whitespace-nowrap"
            >
              <span>Request Technical Walkthrough</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </section>

      {/* Interactive Deal Progression Stepper */}
      <section className="bg-navy-canvas text-on-primary py-10">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
            <div>
              <span className="font-mono text-xs text-electric-blue uppercase tracking-wider">
                Live State Machine Simulation · OPP-9482 ($420,000 ACV)
              </span>
              <h2 className="font-display text-xl font-bold text-on-primary mt-1">
                Current Verified Stage: {EXECUTION_GATES[simulatedGateIdx].gateNumber} —{' '}
                {EXECUTION_GATES[simulatedGateIdx].title}
              </h2>
            </div>
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => setSimulatedGateIdx(0)}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-semibold bg-inverse-surface text-inverse-on-surface hover:bg-inverse-surface/80 transition-colors cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Reset Deal</span>
              </button>
              <button
                type="button"
                disabled={simulatedGateIdx >= EXECUTION_GATES.length - 1}
                onClick={() =>
                  setSimulatedGateIdx((prev) => Math.min(EXECUTION_GATES.length - 1, prev + 1))
                }
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg text-xs font-semibold bg-primary-container hover:bg-royal-blue-dark disabled:opacity-45 disabled:cursor-not-allowed text-on-primary transition-colors cursor-pointer"
              >
                <span>
                  {simulatedGateIdx >= EXECUTION_GATES.length - 1
                    ? 'Revenue Settled'
                    : 'Verify & Advance Gate'}
                </span>
                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </button>
            </div>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
            {EXECUTION_GATES.map((gate, idx) => {
              const passed = idx <= simulatedGateIdx;
              const isSelected = idx === selectedIdx;
              return (
                <button
                  key={gate.gateNumber}
                  type="button"
                  onClick={() => setSelectedIdx(idx)}
                  className={`text-left p-3.5 rounded-lg border transition-all cursor-pointer ${
                    isSelected
                      ? 'bg-inverse-surface border-electric-blue'
                      : 'bg-inverse-surface/40 border-inverse-surface/50 hover:bg-inverse-surface/70'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2 mb-1">
                    <span className="font-mono text-[11px] font-semibold text-electric-blue">
                      {gate.gateNumber}
                    </span>
                    <CheckCircle2
                      className={`w-4 h-4 ${
                        passed ? 'text-amber-accent' : 'text-inverse-on-surface/25'
                      }`}
                      aria-hidden="true"
                    />
                  </div>
                  <p className="text-xs font-semibold text-on-primary line-clamp-1">{gate.title}</p>
                  <p className="font-mono text-[11px] text-inverse-on-surface/65 mt-1">
                    {passed ? gate.statusLabel : 'PENDING'}
                  </p>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Gate BRD Inspector */}
      <section className="bg-surface-container-low py-14">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            {/* Gate List */}
            <div className="lg:col-span-4 space-y-2.5">
              {EXECUTION_GATES.map((gate, idx) => {
                const active = idx === selectedIdx;
                return (
                  <button
                    key={gate.gateNumber}
                    type="button"
                    onClick={() => setSelectedIdx(idx)}
                    className={`w-full text-left p-4 rounded-xl border transition-all cursor-pointer ${
                      active
                        ? 'bg-primary-container text-on-primary border-primary-container shadow-md'
                        : 'bg-surface-container-lowest text-on-surface border-outline-variant/40 hover:border-primary/40'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span
                        className={`font-mono text-xs font-semibold ${
                          active ? 'text-electric-blue' : 'text-primary'
                        }`}
                      >
                        {gate.gateNumber}
                      </span>
                      <span
                        className={`text-[11px] font-bold tracking-wider ${
                          active ? 'text-amber-accent' : 'text-on-surface-variant'
                        }`}
                      >
                        {gate.statusLabel}
                      </span>
                    </div>
                    <h3 className="font-display text-base font-semibold mt-1">{gate.title}</h3>
                  </button>
                );
              })}
            </div>

            {/* Gate Detail Spec Card */}
            <div className="lg:col-span-8 bg-surface-container-lowest rounded-xl p-6 sm:p-8 shadow-sm border border-outline-variant/40">
              <div className="flex flex-wrap items-start justify-between gap-4 pb-6 border-b border-outline-variant/30">
                <div>
                  <span className="font-mono text-xs font-semibold text-primary">
                    {activeGate.gateNumber} SPECIFICATION
                  </span>
                  <h2 className="font-display text-2xl sm:text-3xl font-bold text-on-surface mt-1">
                    {activeGate.title}
                  </h2>
                  <p className="text-sm text-on-surface-variant mt-2">{activeGate.shortDesc}</p>
                </div>
                <div className="text-left sm:text-right text-xs space-y-1">
                  <p className="text-on-surface-variant">
                    Owner: <strong className="text-on-surface">{activeGate.ownerRole}</strong>
                  </p>
                  <p className="text-on-surface-variant">
                    SLA Target:{' '}
                    <strong className="font-mono text-primary">{activeGate.slaWindow}</strong>
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 py-6">
                <div>
                  <h3 className="text-xs font-bold uppercase tracking-wider text-on-surface-variant mb-3">
                    Entry Preconditions
                  </h3>
                  <ul className="space-y-2.5">
                    {activeGate.preconditions.map((item) => (
                      <li key={item} className="flex items-start gap-2.5 text-sm text-on-surface">
                        <ShieldCheck
                          className="w-4 h-4 text-primary shrink-0 mt-0.5"
                          aria-hidden="true"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h3 className="text-xs font-bold uppercase tracking-wider text-on-surface-variant mb-3">
                    Automated Guardrail Checks
                  </h3>
                  <ul className="space-y-2.5">
                    {activeGate.automatedChecks.map((check) => (
                      <li key={check} className="flex items-start gap-2.5 text-sm text-on-surface">
                        <CheckCircle2
                          className="w-4 h-4 text-primary shrink-0 mt-0.5"
                          aria-hidden="true"
                        />
                        <span>{check}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="rounded-lg bg-surface-container-low p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 border border-outline-variant/30">
                <div className="flex items-center gap-3">
                  <FileText className="w-5 h-5 text-primary shrink-0" aria-hidden="true" />
                  <div>
                    <p className="text-[11px] font-bold uppercase tracking-wider text-on-surface-variant">
                      Immutable Output Artifact
                    </p>
                    <p className="text-sm font-semibold text-on-surface">
                      {activeGate.outputArtifact}
                    </p>
                  </div>
                </div>
                <span className="font-mono text-xs font-semibold text-primary">
                  STATE: {activeGate.statusLabel}
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
