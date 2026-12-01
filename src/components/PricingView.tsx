import { useState } from 'react';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { ModalType, PRICING_TIERS } from '../data/dexData';

interface PricingViewProps {
  onOpenModal: (modal: ModalType) => void;
}

export default function PricingView({ onOpenModal }: PricingViewProps) {
  const [billingCycle, setBillingCycle] = useState<'annual' | 'monthly'>('annual');

  return (
    <div className="w-full">
      <section className="bg-surface pt-14 pb-12 border-b border-outline-variant/30">
        <div className="max-w-7xl mx-auto px-4 md:px-8 flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="max-w-2xl space-y-3">
            <p className="text-xs font-bold text-primary uppercase tracking-wider">
              Commercial Tiers &amp; Licensing
            </p>
            <h1 className="font-display text-3xl sm:text-5xl font-extrabold text-on-surface tracking-tight text-balance">
              Predictable Enterprise Pricing
            </h1>
            <p className="text-base sm:text-lg text-on-surface-variant leading-relaxed">
              License by revenue execution tier with transparent seat caps and zero hidden
              per-invoice or per-quote surcharges.
            </p>
          </div>

          {/* Billing Cycle Segmented Control */}
          <div className="inline-flex items-center gap-1 p-1 bg-surface-container rounded-lg self-start md:self-auto">
            <button
              type="button"
              onClick={() => setBillingCycle('annual')}
              className={`px-4 py-2 rounded-md text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                billingCycle === 'annual'
                  ? 'bg-surface-container-lowest text-primary shadow-sm'
                  : 'text-on-surface-variant hover:text-on-surface'
              }`}
            >
              Annual (Save 19%)
            </button>
            <button
              type="button"
              onClick={() => setBillingCycle('monthly')}
              className={`px-4 py-2 rounded-md text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                billingCycle === 'monthly'
                  ? 'bg-surface-container-lowest text-primary shadow-sm'
                  : 'text-on-surface-variant hover:text-on-surface'
              }`}
            >
              Monthly
            </button>
          </div>
        </div>
      </section>

      <section className="bg-surface-container-low py-16">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-stretch">
            {PRICING_TIERS.map((tier) => {
              const price = billingCycle === 'annual' ? tier.annualPrice : tier.monthlyPrice;
              return (
                <div
                  key={tier.id}
                  className={`rounded-xl p-6 sm:p-8 flex flex-col justify-between transition-all ${
                    tier.highlighted
                      ? 'bg-navy-canvas text-on-primary shadow-xl border border-electric-blue/40'
                      : 'bg-surface-container-lowest text-on-surface shadow-sm border border-outline-variant/40'
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-2">
                      <h2 className="font-display text-2xl font-bold">{tier.name}</h2>
                      {tier.highlighted && (
                        <span className="font-mono text-[11px] font-semibold text-amber-accent uppercase tracking-wider">
                          Recommended
                        </span>
                      )}
                    </div>
                    <p
                      className={`text-sm leading-relaxed ${
                        tier.highlighted ? 'text-inverse-on-surface/80' : 'text-on-surface-variant'
                      }`}
                    >
                      {tier.subtitle}
                    </p>

                    <div className="my-6 pb-6 border-b border-outline-variant/25">
                      {price !== null ? (
                        <div className="flex items-baseline gap-1.5 tabular-nums">
                          <span className="font-display text-4xl font-extrabold">
                            ${price.toLocaleString()}
                          </span>
                          <span
                            className={`text-xs ${
                              tier.highlighted
                                ? 'text-inverse-on-surface/70'
                                : 'text-on-surface-variant'
                            }`}
                          >
                            / month ({billingCycle === 'annual' ? 'billed annually' : 'monthly'})
                          </span>
                        </div>
                      ) : (
                        <div className="font-display text-3xl font-extrabold">Custom Contract</div>
                      )}
                      <p
                        className={`text-xs mt-2 font-mono ${
                          tier.highlighted ? 'text-electric-blue' : 'text-primary'
                        }`}
                      >
                        {tier.seatSummary}
                      </p>
                    </div>

                    <ul className="space-y-3 mb-8">
                      {tier.features.map((feat) => (
                        <li key={feat} className="flex items-start gap-2.5 text-sm">
                          <CheckCircle2
                            className={`w-4 h-4 shrink-0 mt-0.5 ${
                              tier.highlighted ? 'text-electric-blue' : 'text-primary'
                            }`}
                            aria-hidden="true"
                          />
                          <span
                            className={
                              tier.highlighted ? 'text-inverse-on-surface/90' : 'text-on-surface'
                            }
                          >
                            {feat}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <button
                    type="button"
                    onClick={() =>
                      onOpenModal(tier.id === 'growth' ? 'get-started' : 'schedule-demo')
                    }
                    className={`w-full inline-flex items-center justify-center gap-2 py-3 px-5 rounded-lg text-sm font-semibold transition-colors cursor-pointer ${
                      tier.highlighted
                        ? 'bg-primary-container hover:bg-royal-blue-dark text-on-primary'
                        : 'bg-surface-container-low hover:bg-surface-container text-on-surface border border-outline-variant/40'
                    }`}
                  >
                    <span>{tier.ctaLabel}</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
