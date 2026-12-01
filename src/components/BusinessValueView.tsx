import { useState } from 'react';
import { ArrowRight, Calculator, Quote } from 'lucide-react';
import { CUSTOMER_OUTCOMES, ModalType } from '../data/dexData';

interface BusinessValueViewProps {
  onOpenModal: (modal: ModalType) => void;
}

export default function BusinessValueView({ onOpenModal }: BusinessValueViewProps) {
  const [annualDeals, setAnnualDeals] = useState<number>(220);
  const [avgAcv, setAvgAcv] = useState<number>(85000);
  const [quoteDays, setQuoteDays] = useState<number>(8);
  const [leakagePct, setLeakagePct] = useState<number>(2.4);

  const annualRevenue = annualDeals * avgAcv;
  const recoveredLeakage = Math.round(annualRevenue * (leakagePct / 100) * 0.85);
  const hoursSavedPerYear = Math.round(annualDeals * 4.5 + 320);
  const newTurnaroundHours = Math.max(12, Math.round(quoteDays * 24 * 0.2));

  return (
    <div className="w-full">
      <section className="bg-surface pt-14 pb-12 border-b border-outline-variant/30">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <div className="max-w-2xl space-y-3">
            <p className="text-xs font-bold text-primary uppercase tracking-wider">
              Business Value &amp; Earned Revenue Impact
            </p>
            <h1 className="font-display text-3xl sm:text-5xl font-extrabold text-on-surface tracking-tight text-balance">
              Quantified Lead-to-Cash ROI
            </h1>
            <p className="text-base sm:text-lg text-on-surface-variant leading-relaxed">
              Model the direct financial impact of eliminating quote bottlenecks, duplicate lead
              leakage, and manual revenue reconciliation across your enterprise sales organization.
            </p>
          </div>
        </div>
      </section>

      {/* Interactive ROI Calculator */}
      <section className="bg-surface-container-low py-14">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            {/* Inputs */}
            <div className="lg:col-span-6 bg-surface-container-lowest rounded-xl p-6 sm:p-8 shadow-sm border border-outline-variant/40 space-y-6">
              <div className="flex items-center gap-2 text-primary font-semibold text-sm">
                <Calculator className="w-5 h-5" aria-hidden="true" />
                <span>Enterprise Pipeline Parameters</span>
              </div>

              <div>
                <div className="flex justify-between text-sm mb-2">
                  <label htmlFor="roi-deals" className="font-semibold text-on-surface">
                    Annual Closed-Won Deals
                  </label>
                  <span className="font-mono font-semibold text-primary tabular-nums">
                    {annualDeals.toLocaleString()} deals/yr
                  </span>
                </div>
                <input
                  id="roi-deals"
                  type="range"
                  min={25}
                  max={1000}
                  step={5}
                  value={annualDeals}
                  onChange={(e) => setAnnualDeals(Number(e.target.value))}
                  className="w-full accent-primary-container cursor-pointer"
                />
              </div>

              <div>
                <div className="flex justify-between text-sm mb-2">
                  <label htmlFor="roi-acv" className="font-semibold text-on-surface">
                    Average Contract Value (ACV)
                  </label>
                  <span className="font-mono font-semibold text-primary tabular-nums">
                    ${avgAcv.toLocaleString()}
                  </span>
                </div>
                <input
                  id="roi-acv"
                  type="range"
                  min={15000}
                  max={500000}
                  step={5000}
                  value={avgAcv}
                  onChange={(e) => setAvgAcv(Number(e.target.value))}
                  className="w-full accent-primary-container cursor-pointer"
                />
              </div>

              <div>
                <div className="flex justify-between text-sm mb-2">
                  <label htmlFor="roi-turnaround" className="font-semibold text-on-surface">
                    Current Quote-to-Order Turnaround
                  </label>
                  <span className="font-mono font-semibold text-primary tabular-nums">
                    {quoteDays} days
                  </span>
                </div>
                <input
                  id="roi-turnaround"
                  type="range"
                  min={2}
                  max={21}
                  step={1}
                  value={quoteDays}
                  onChange={(e) => setQuoteDays(Number(e.target.value))}
                  className="w-full accent-primary-container cursor-pointer"
                />
              </div>

              <div>
                <div className="flex justify-between text-sm mb-2">
                  <label htmlFor="roi-leakage" className="font-semibold text-on-surface">
                    Estimated Billing &amp; Discount Leakage
                  </label>
                  <span className="font-mono font-semibold text-primary tabular-nums">
                    {leakagePct.toFixed(1)}%
                  </span>
                </div>
                <input
                  id="roi-leakage"
                  type="range"
                  min={0.5}
                  max={6.0}
                  step={0.1}
                  value={leakagePct}
                  onChange={(e) => setLeakagePct(Number(e.target.value))}
                  className="w-full accent-primary-container cursor-pointer"
                />
              </div>
            </div>

            {/* Projected Outputs */}
            <div className="lg:col-span-6 bg-navy-canvas text-on-primary rounded-xl p-6 sm:p-8 shadow-xl flex flex-col justify-between">
              <div>
                <p className="font-mono text-xs text-electric-blue uppercase tracking-wider">
                  Projected Annual DeX Sales Impact
                </p>
                <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-on-primary mt-2 tabular-nums">
                  ${recoveredLeakage.toLocaleString()}
                </h2>
                <p className="text-sm text-inverse-on-surface/80 mt-1">
                  Recovered annual margin &amp; billing leakage across{' '}
                  <strong className="text-on-primary tabular-nums">
                    ${(annualRevenue / 1000000).toFixed(1)}M
                  </strong>{' '}
                  governed ARR.
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-8">
                  <div className="rounded-lg bg-inverse-surface/65 p-4">
                    <p className="font-mono text-xs text-electric-blue">NEW TURNAROUND</p>
                    <p className="font-display text-2xl font-bold text-on-primary mt-1 tabular-nums">
                      &lt; {newTurnaroundHours}h
                    </p>
                    <p className="text-xs text-inverse-on-surface/75 mt-1">
                      Down from {quoteDays} days via Gate 03 CPQ guardrails
                    </p>
                  </div>

                  <div className="rounded-lg bg-inverse-surface/65 p-4">
                    <p className="font-mono text-xs text-amber-accent">OPERATIONAL CAPACITY</p>
                    <p className="font-display text-2xl font-bold text-on-primary mt-1 tabular-nums">
                      {hoursSavedPerYear.toLocaleString()} hrs
                    </p>
                    <p className="text-xs text-inverse-on-surface/75 mt-1">
                      RevOps &amp; Finance Controller close hours saved yearly
                    </p>
                  </div>
                </div>
              </div>

              <div className="pt-8 mt-8 border-t border-inverse-surface/70 flex flex-wrap items-center justify-between gap-4">
                <p className="text-xs text-inverse-on-surface/75">
                  Includes full ASC 606 Earned Revenue Ledger reconciliation.
                </p>
                <button
                  type="button"
                  onClick={() => onOpenModal('schedule-demo')}
                  className="inline-flex items-center gap-2 text-xs font-semibold text-navy-canvas bg-electric-blue hover:bg-on-primary px-4 py-2.5 rounded-lg transition-colors cursor-pointer whitespace-nowrap"
                >
                  <span>Build Custom ROI Model</span>
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Customer Outcomes */}
      <section className="bg-surface py-16">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <div className="max-w-2xl mb-10">
            <span className="text-[11px] font-bold text-primary uppercase tracking-wider">
              Verified Enterprise Outcomes
            </span>
            <h2 className="font-display text-3xl font-bold text-on-surface mt-2 tracking-tight">
              Customer Success Benchmarks
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {CUSTOMER_OUTCOMES.map((item) => (
              <div
                key={item.company}
                className="bg-surface-container-lowest rounded-xl p-6 shadow-sm border border-outline-variant/40 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 text-xs font-semibold text-primary mb-3">
                    <span>{item.company}</span>
                    <span className="font-mono text-tertiary tabular-nums">{item.metric}</span>
                  </div>
                  <h3 className="font-display text-lg font-bold text-on-surface leading-snug">
                    {item.headline}
                  </h3>
                  <p className="text-sm text-on-surface-variant mt-3 leading-relaxed">
                    {item.detail}
                  </p>
                </div>

                <div className="pt-5 mt-5 border-t border-outline-variant/30 flex items-start gap-2.5">
                  <Quote className="w-4 h-4 text-primary shrink-0 mt-0.5" aria-hidden="true" />
                  <div className="text-xs">
                    <p className="font-semibold text-on-surface">{item.author}</p>
                    <p className="text-on-surface-variant">{item.role}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
