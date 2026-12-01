import { useState } from 'react';
import {
  ArrowRight,
  BadgeCheck,
  CheckCircle2,
  Circle,
  Lock,
  PlayCircle,
  ShieldCheck,
  Terminal,
  Zap,
} from 'lucide-react';
import {
  BANT_PILLARS,
  DEX_MODULES,
  ENTERPRISE_PARTNERS,
  EXECUTION_GATES,
  KPI_METRICS,
  ModalType,
  PageRoute,
  RBAC_TIERS,
  READINESS_FEATURES,
} from '../data/dexData';
import { ModuleIcon, PartnerIcon, ReadinessIcon } from './IconHelper';

interface PlatformViewProps {
  onNavigate: (route: PageRoute, contextId?: string) => void;
  onOpenModal: (modal: ModalType) => void;
}

export default function PlatformView({ onNavigate, onOpenModal }: PlatformViewProps) {
  const [activeBant, setActiveBant] = useState<Record<string, boolean>>({
    budget: true,
    authority: true,
    need: true,
    timeline: true,
  });
  const [simScore, setSimScore] = useState<number>(78);
  const [selectedRbacTier, setSelectedRbacTier] = useState<number>(1);

  const toggleBant = (id: string) => {
    setActiveBant((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const totalScore = BANT_PILLARS.reduce(
    (acc, pillar) => (activeBant[pillar.id] ? acc + pillar.points : acc),
    0
  );

  const scoreTier = totalScore >= 60 ? 'HOT' : totalScore >= 30 ? 'WARM' : 'COLD';

  const simTier =
    simScore >= 60
      ? { label: 'HOT (≥ 60)', cls: 'text-amber-accent', key: 'hot' }
      : simScore >= 30
        ? { label: 'WARM (30–59)', cls: 'text-electric-blue', key: 'warm' }
        : { label: 'COLD (< 30)', cls: 'text-inverse-on-surface/70', key: 'cold' };

  const activeTierSpec = RBAC_TIERS.find((t) => t.tier === selectedRbacTier) || RBAC_TIERS[0];

  return (
    <div className="flex flex-col w-full">
      {/* HERO SECTION */}
      <section className="relative overflow-hidden bg-surface pt-14 pb-20 md:pt-16 md:pb-24">
        <div className="absolute inset-0 pointer-events-none opacity-40 dot-grid-bg" />
        <div className="absolute -top-24 -right-24 w-96 h-96 rounded-full bg-primary-container/10 blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 -left-24 w-80 h-80 rounded-full bg-electric-blue/10 blur-3xl pointer-events-none" />

        <div className="relative max-w-7xl mx-auto px-4 md:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            {/* Left Copy & Actions */}
            <div className="lg:col-span-6 space-y-6">
              <p className="text-xs font-bold tracking-wider uppercase text-primary">
                Colakin Enterprise · DeX Sales v1.0
              </p>

              <h1 className="font-display text-4xl sm:text-5xl lg:text-[54px] lg:leading-[1.12] font-extrabold text-on-surface tracking-tight text-balance">
                DeX — The Intelligent Lead-to-Cash Core for Modern Enterprise.
              </h1>

              <p className="text-base sm:text-lg text-on-surface-variant leading-relaxed max-w-xl">
                Unify deterministic lead capture, BANT qualification, CPQ quoting, gapless invoicing,
                and earned revenue settlement in one high-precision autonomous platform.
              </p>

              <div className="flex flex-wrap items-center gap-4 pt-1">
                <button
                  type="button"
                  onClick={() => onOpenModal('get-started')}
                  className="inline-flex items-center gap-2 text-sm font-semibold text-on-primary bg-primary-container hover:bg-royal-blue-dark px-6 py-3.5 rounded-lg transition-all shadow-md hover:shadow-xl cursor-pointer whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
                >
                  <span>Get Started for Free</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => onOpenModal('schedule-demo')}
                  className="inline-flex items-center gap-2 text-sm font-semibold text-on-surface bg-surface-container-lowest hover:bg-surface-container-low px-6 py-3.5 rounded-lg transition-all shadow-sm border border-outline-variant/40 cursor-pointer whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
                >
                  <PlayCircle className="w-4 h-4 text-primary" aria-hidden="true" />
                  <span>Explore Interactive Demo</span>
                </button>
              </div>

              <div className="flex flex-wrap items-center gap-x-6 gap-y-2 pt-2 text-xs font-medium text-on-surface-variant">
                <span className="inline-flex items-center gap-1.5">
                  <BadgeCheck className="w-4 h-4 text-primary" aria-hidden="true" />
                  Deterministic State Engine
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Lock className="w-4 h-4 text-primary" aria-hidden="true" />
                  SOC 2 Type II &amp; ISO 27001
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Zap className="w-4 h-4 text-primary" aria-hidden="true" />
                  Zero-Gap Audit Trail
                </span>
              </div>
            </div>

            {/* Right Interactive Lead-to-Cash Console */}
            <div className="lg:col-span-6">
              <div className="relative rounded-xl bg-navy-canvas text-on-primary p-6 shadow-xl overflow-hidden border border-inverse-surface/60">
                <div className="absolute -top-20 -right-20 w-64 h-64 rounded-full bg-primary-container/25 blur-3xl pointer-events-none" />

                {/* Console Header */}
                <div className="flex items-center justify-between bg-inverse-surface/45 -mx-6 -mt-6 px-6 py-3.5 mb-6 border-b border-inverse-surface/60">
                  <div className="flex items-center gap-2">
                    <Terminal className="w-4 h-4 text-electric-blue" aria-hidden="true" />
                    <span className="font-mono text-xs text-inverse-on-surface tracking-wide">
                      LEAD-TO-CASH CONSOLE · OPP-9482
                    </span>
                  </div>
                  <span className="font-mono text-[11px] font-semibold text-electric-blue">
                    LIVE VERIFICATION
                  </span>
                </div>

                {/* Opportunity Summary */}
                <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 mb-6">
                  <div>
                    <p className="text-[11px] font-bold text-electric-blue uppercase tracking-wider">
                      Enterprise Opportunity
                    </p>
                    <h2 className="font-display text-xl font-semibold text-on-primary mt-0.5">
                      Apex Dynamics Global Rollout
                    </h2>
                    <p className="text-xs text-inverse-on-surface/75 mt-1 tabular-nums">
                      ACV: $420,000 · Gate 02: BANT Qualification
                    </p>
                  </div>
                  <div className="sm:text-right shrink-0">
                    <div
                      className={`inline-flex items-center px-3 py-1.5 rounded-lg font-mono text-xs font-semibold tabular-nums ${
                        totalScore >= 60
                          ? 'bg-amber-accent/20 text-amber-accent'
                          : totalScore >= 30
                            ? 'bg-primary-container/30 text-electric-blue'
                            : 'bg-inverse-surface text-inverse-on-surface/80'
                      }`}
                    >
                      Score: {totalScore} / 100 ({scoreTier})
                    </div>
                  </div>
                </div>

                {/* Clickable BANT Tiles */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-6">
                  {BANT_PILLARS.map((pillar) => {
                    const isActive = activeBant[pillar.id];
                    return (
                      <button
                        key={pillar.id}
                        type="button"
                        onClick={() => toggleBant(pillar.id)}
                        aria-pressed={isActive}
                        className={`text-left p-4 rounded-lg transition-all cursor-pointer border focus-visible:outline-2 focus-visible:outline-electric-blue ${
                          isActive
                            ? 'bg-inverse-surface/75 border-electric-blue/35 hover:bg-inverse-surface'
                            : 'bg-inverse-surface/30 border-inverse-surface/40 opacity-60 hover:opacity-85'
                        }`}
                      >
                        <div className="flex items-center justify-between mb-1">
                          <span className="text-[11px] font-bold text-electric-blue uppercase tracking-wider">
                            {pillar.label} (+{pillar.points})
                          </span>
                          {isActive ? (
                            <CheckCircle2
                              className="w-4 h-4 text-electric-blue"
                              aria-hidden="true"
                            />
                          ) : (
                            <Circle
                              className="w-4 h-4 text-inverse-on-surface/40"
                              aria-hidden="true"
                            />
                          )}
                        </div>
                        <p className="text-sm font-medium text-on-primary">{pillar.detail}</p>
                      </button>
                    );
                  })}
                </div>

                {/* Duplicate & Gate Readiness Footer */}
                <div className="rounded-lg bg-inverse-surface/55 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 border border-inverse-surface/60">
                  <div className="flex items-center gap-3">
                    <ShieldCheck
                      className="w-5 h-5 text-amber-accent shrink-0"
                      aria-hidden="true"
                    />
                    <div>
                      <p className="text-xs font-semibold text-on-primary">
                        Duplicate &amp; Domain Check Passed
                      </p>
                      <p className="font-mono text-xs text-inverse-on-surface/75">
                        {totalScore >= 60
                          ? '0 conflicts · Ready for Gate 03 Quoting'
                          : totalScore >= 30
                            ? '0 conflicts · Route to SDR BANT Enrichment'
                            : '0 conflicts · Held in Marketing Nurture'}
                      </p>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => onNavigate('lead-to-cash', 'GATE 02')}
                    className="font-mono text-xs text-electric-blue hover:text-on-primary transition-colors whitespace-nowrap shrink-0 cursor-pointer text-left sm:text-right"
                  >
                    INSPECT GATE 02 →
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4-CARD KPI STRIP */}
      <section className="w-full bg-surface-container-low py-10 border-y border-outline-variant/30">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {KPI_METRICS.map((kpi) => (
              <div
                key={kpi.title}
                className="bg-surface-container-lowest rounded-xl p-6 shadow-sm border border-outline-variant/30"
              >
                <div className="flex items-baseline justify-between gap-2 mb-2">
                  <span className="font-display text-4xl font-bold text-primary tabular-nums tracking-tight">
                    {kpi.value}
                  </span>
                  <span
                    className={`text-[11px] font-bold uppercase tracking-wider ${
                      kpi.badgeTone === 'amber' ? 'text-tertiary' : 'text-primary'
                    }`}
                  >
                    {kpi.badge}
                  </span>
                </div>
                <p className="text-sm font-semibold text-on-surface">{kpi.title}</p>
                <p className="text-xs text-on-surface-variant mt-1 leading-relaxed">
                  {kpi.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* TRUSTED ENTERPRISE LOGOS */}
      <section className="w-full bg-surface py-12">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <p className="text-center text-[11px] font-bold text-outline uppercase tracking-wider mb-8">
            Trusted by High-Velocity Enterprise Revenue Teams
          </p>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6 items-center justify-items-center opacity-75">
            {ENTERPRISE_PARTNERS.map((partner) => (
              <div
                key={partner.name}
                className="flex items-center gap-2 font-display text-base sm:text-lg font-semibold text-secondary tracking-tight"
              >
                <PartnerIcon name={partner.icon} className="w-5 h-5" />
                <span>{partner.name}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 01: MODULAR ARCHITECTURE */}
      <section className="w-full bg-surface-container-low py-20 md:py-24">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <div className="max-w-2xl mb-14">
            <span className="text-[11px] font-bold text-primary uppercase tracking-wider">
              01. Modular Architecture
            </span>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-on-surface mt-2 tracking-tight text-balance">
              DeX Sales Module Family
            </h2>
            <p className="text-base sm:text-lg text-on-surface-variant mt-3 leading-relaxed">
              Eight tightly coupled enterprise engines sharing a single deterministic data model
              from first touch to earned revenue.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {DEX_MODULES.map((mod) => (
              <button
                key={mod.id}
                type="button"
                onClick={() => onNavigate('modules', mod.id)}
                className="text-left bg-surface-container-lowest rounded-xl p-6 shadow-sm hover:shadow-md transition-all border border-outline-variant/30 hover:border-primary/40 group cursor-pointer focus-visible:outline-2 focus-visible:outline-primary"
              >
                <div className="w-10 h-10 rounded-lg bg-surface-container flex items-center justify-center text-primary mb-4 group-hover:bg-primary-container group-hover:text-on-primary transition-colors">
                  <ModuleIcon name={mod.iconName} className="w-5 h-5" />
                </div>
                <h3 className="font-display text-lg font-semibold text-on-surface mb-1.5 group-hover:text-primary transition-colors">
                  {mod.name}
                </h3>
                <p className="text-xs sm:text-sm text-on-surface-variant leading-relaxed">
                  {mod.shortDesc}
                </p>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 02: 6-GATE EXECUTION BLUEPRINT */}
      <section className="w-full bg-surface py-20 md:py-24">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
            <div>
              <span className="text-[11px] font-bold text-primary uppercase tracking-wider">
                02. Deterministic Pipeline
              </span>
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-on-surface mt-2 tracking-tight">
                6-Gate Execution Blueprint
              </h2>
            </div>
            <p className="text-sm sm:text-base text-on-surface-variant max-w-md leading-relaxed">
              Every deal progresses through six verifiable gates. No skipped approvals, no orphaned
              invoices.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-4">
            {EXECUTION_GATES.map((gate) => {
              const isFinal = Boolean(gate.isFinal);
              return (
                <button
                  key={gate.gateNumber}
                  type="button"
                  onClick={() => onNavigate('lead-to-cash', gate.gateNumber)}
                  className={`text-left rounded-xl p-5 flex flex-col justify-between transition-all cursor-pointer focus-visible:outline-2 focus-visible:outline-primary ${
                    isFinal
                      ? 'bg-primary-container text-on-primary shadow-md hover:bg-royal-blue-dark'
                      : 'bg-surface-container-low hover:bg-surface-container border border-outline-variant/30'
                  }`}
                >
                  <div>
                    <span
                      className={`font-mono text-xs font-semibold ${
                        isFinal ? 'text-electric-blue' : 'text-primary'
                      }`}
                    >
                      {gate.gateNumber}
                    </span>
                    <h3
                      className={`font-display text-base font-semibold mt-1.5 leading-snug ${
                        isFinal ? 'text-on-primary' : 'text-on-surface'
                      }`}
                    >
                      {gate.title}
                    </h3>
                    <p
                      className={`text-xs mt-2 leading-relaxed ${
                        isFinal ? 'text-on-primary/85' : 'text-on-surface-variant'
                      }`}
                    >
                      {gate.shortDesc}
                    </p>
                  </div>
                  <div
                    className={`mt-5 flex items-center gap-1 text-[11px] font-bold tracking-wider ${
                      isFinal ? 'text-amber-accent' : 'text-primary'
                    }`}
                  >
                    <span>{gate.statusLabel}</span>
                    {isFinal ? (
                      <CheckCircle2 className="w-3.5 h-3.5" aria-hidden="true" />
                    ) : (
                      <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                    )}
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* SECTION 03: DEEP-BLUE CONTROL PLANE */}
      <section className="w-full bg-navy-canvas text-on-primary py-20 md:py-24 relative overflow-hidden">
        <div className="absolute top-0 left-1/3 w-96 h-96 rounded-full bg-primary-container/20 blur-3xl pointer-events-none" />

        <div className="relative max-w-7xl mx-auto px-4 md:px-8">
          <div className="max-w-2xl mb-14">
            <span className="text-[11px] font-bold text-electric-blue uppercase tracking-wider">
              03. Deep-Blue Control Plane
            </span>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-on-primary mt-2 tracking-tight">
              Deterministic Governance &amp; Scoring
            </h2>
            <p className="text-base sm:text-lg text-inverse-on-surface/80 mt-3 leading-relaxed">
              Full transparency into how leads are prioritized and how enterprise permissions are
              enforced.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* PANEL A: EXPLAINABLE LEAD SCORING */}
            <div className="rounded-xl bg-inverse-surface/65 backdrop-blur-md p-6 sm:p-8 shadow-xl border border-inverse-surface/70">
              <div className="flex flex-wrap items-start justify-between gap-3 mb-6">
                <div>
                  <span className="font-mono text-xs text-electric-blue">
                    PANEL A · RULEBOOK
                  </span>
                  <h3 className="font-display text-2xl font-bold text-on-primary mt-1">
                    Explainable Lead Scoring
                  </h3>
                </div>
                <span className={`font-mono text-xs font-semibold ${simTier.cls}`}>
                  {simTier.label}
                </span>
              </div>

              <p className="text-sm text-inverse-on-surface/80 mb-6 leading-relaxed">
                Every lead is evaluated on a transparent 0–100 scale. Adjust the simulator below to
                inspect routing thresholds:
              </p>

              <div className="mb-6">
                <div className="flex justify-between font-mono text-xs mb-2.5">
                  <span className="text-inverse-on-surface tabular-nums">
                    Simulated Score:{' '}
                    <strong className="text-electric-blue font-semibold">{simScore}</strong> / 100
                  </span>
                  <span className="text-inverse-on-surface/60">0 — 100</span>
                </div>
                <input
                  type="range"
                  min={0}
                  max={100}
                  value={simScore}
                  aria-label="Simulated lead score from 0 to 100"
                  onChange={(e) => setSimScore(Number(e.target.value))}
                  className="w-full accent-primary-container cursor-pointer h-2 rounded-lg"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div
                  className={`p-4 rounded-lg border transition-colors ${
                    simTier.key === 'hot'
                      ? 'bg-navy-canvas border-amber-accent/60'
                      : 'bg-navy-canvas/65 border-transparent opacity-70'
                  }`}
                >
                  <span className="text-[11px] font-bold text-amber-accent uppercase tracking-wider">
                    Hot ≥ 60
                  </span>
                  <p className="text-xs text-inverse-on-surface/85 mt-1.5 leading-relaxed">
                    Instant AE assignment &amp; SLA timer.
                  </p>
                </div>
                <div
                  className={`p-4 rounded-lg border transition-colors ${
                    simTier.key === 'warm'
                      ? 'bg-navy-canvas border-electric-blue/60'
                      : 'bg-navy-canvas/65 border-transparent opacity-70'
                  }`}
                >
                  <span className="text-[11px] font-bold text-electric-blue uppercase tracking-wider">
                    Warm 30–59
                  </span>
                  <p className="text-xs text-inverse-on-surface/85 mt-1.5 leading-relaxed">
                    SDR nurture &amp; BANT enrichment.
                  </p>
                </div>
                <div
                  className={`p-4 rounded-lg border transition-colors ${
                    simTier.key === 'cold'
                      ? 'bg-navy-canvas border-inverse-on-surface/50'
                      : 'bg-navy-canvas/65 border-transparent opacity-70'
                  }`}
                >
                  <span className="text-[11px] font-bold text-inverse-on-surface/75 uppercase tracking-wider">
                    Cold &lt; 30
                  </span>
                  <p className="text-xs text-inverse-on-surface/85 mt-1.5 leading-relaxed">
                    Automated marketing drip.
                  </p>
                </div>
              </div>
            </div>

            {/* PANEL B: 7-TIER RBAC MATRIX */}
            <div className="rounded-xl bg-inverse-surface/65 backdrop-blur-md p-6 sm:p-8 shadow-xl border border-inverse-surface/70">
              <div className="flex flex-wrap items-start justify-between gap-3 mb-6">
                <div>
                  <span className="font-mono text-xs text-electric-blue">
                    PANEL B · SECURITY
                  </span>
                  <h3 className="font-display text-2xl font-bold text-on-primary mt-1">
                    7-Tier RBAC Matrix
                  </h3>
                </div>
                <span className="font-mono text-xs font-semibold text-electric-blue">
                  ZERO-TRUST
                </span>
              </div>

              <div className="space-y-2">
                {RBAC_TIERS.map((row) => {
                  const isSelected = selectedRbacTier === row.tier;
                  return (
                    <button
                      key={row.tier}
                      type="button"
                      onClick={() => setSelectedRbacTier(row.tier)}
                      className={`w-full flex items-center justify-between gap-3 px-3.5 py-2.5 rounded-lg text-left transition-colors cursor-pointer border ${
                        isSelected
                          ? 'bg-navy-canvas border-electric-blue/50'
                          : 'bg-navy-canvas/60 border-transparent hover:bg-navy-canvas/85'
                      }`}
                    >
                      <span className="text-xs sm:text-sm font-semibold text-on-primary">
                        {row.tier}. {row.role}
                      </span>
                      <span
                        className={`font-mono text-xs text-right ${
                          row.highlight === 'electric'
                            ? 'text-electric-blue'
                            : row.highlight === 'amber'
                              ? 'text-amber-accent'
                              : 'text-inverse-on-surface/80'
                        }`}
                      >
                        {row.scope}
                      </span>
                    </button>
                  );
                })}
              </div>

              <div className="mt-4 pt-3 border-t border-inverse-surface/70 flex flex-wrap items-center justify-between gap-2 text-xs text-inverse-on-surface/80">
                <span>
                  <strong className="text-electric-blue">{activeTierSpec.role}:</strong> CPQ{' '}
                  {activeTierSpec.permissions.cpq} · Ledger {activeTierSpec.permissions.revenueLedger}
                </span>
                <button
                  type="button"
                  onClick={() => onNavigate('governance-rules')}
                  className="font-mono text-xs text-electric-blue hover:text-on-primary cursor-pointer"
                >
                  Full Matrix →
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 04: ENTERPRISE READINESS */}
      <section className="w-full bg-surface-container-low py-20 md:py-24">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <div className="max-w-2xl mb-14">
            <span className="text-[11px] font-bold text-primary uppercase tracking-wider">
              04. Enterprise Readiness
            </span>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-on-surface mt-2 tracking-tight">
              Governed Enterprise Delivery
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {READINESS_FEATURES.map((feat) => (
              <div
                key={feat.title}
                className="bg-surface-container-lowest rounded-xl p-6 shadow-sm border border-outline-variant/30"
              >
                <div className="text-primary mb-3">
                  <ReadinessIcon name={feat.iconName} className="w-7 h-7" />
                </div>
                <h3 className="font-display text-lg font-semibold text-on-surface mb-1.5">
                  {feat.title}
                </h3>
                <p className="text-sm text-on-surface-variant leading-relaxed">
                  {feat.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* BOTTOM GRADIENT CTA BANNER */}
      <section className="w-full pt-20 pb-6 bg-surface">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <div className="relative rounded-xl bg-gradient-to-br from-primary via-primary-container to-deep-cobalt text-on-primary p-10 md:p-16 shadow-xl overflow-hidden text-center">
            <div className="absolute -top-24 -left-24 w-72 h-72 rounded-full bg-electric-blue/20 blur-3xl pointer-events-none" />
            <div className="relative max-w-3xl mx-auto space-y-6">
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-on-primary tracking-tight text-balance">
                Modernize Your Enterprise Lead-to-Cash Operations with DeX Sales
              </h2>
              <p className="text-base sm:text-lg text-on-primary/85 leading-relaxed">
                Deploy a deterministic, audit-ready revenue engine built for high-velocity B2B
                teams.
              </p>
              <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
                <button
                  type="button"
                  onClick={() => onOpenModal('schedule-demo')}
                  className="inline-flex items-center gap-2 text-sm font-semibold text-primary bg-surface-container-lowest hover:bg-surface-container-low px-6 py-3.5 rounded-lg transition-all shadow-md cursor-pointer whitespace-nowrap"
                >
                  <span>Schedule an Executive Demo</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('lead-to-cash')}
                  className="inline-flex items-center gap-2 text-sm font-semibold text-on-primary bg-navy-canvas/40 hover:bg-navy-canvas/60 px-6 py-3.5 rounded-lg transition-all cursor-pointer whitespace-nowrap"
                >
                  <span>Read Technical Specifications</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
