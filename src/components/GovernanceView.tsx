import { useState } from 'react';
import { AlertTriangle, CheckCircle2, Lock, Search, ShieldCheck } from 'lucide-react';
import { RBAC_TIERS } from '../data/dexData';

const EXISTING_ACCOUNTS = [
  { company: 'Apex Dynamics', domain: 'apexdynamics.com', owner: 'Marcus Chen (AE)' },
  { company: 'Veridian Systems', domain: 'veridian.io', owner: 'Sarah Jenkins (AE)' },
  { company: 'Nexus FinTech', domain: 'nexusfin.com', owner: 'David Alverez (AE)' },
  { company: 'Quantum Logistics', domain: 'quantumlogistics.net', owner: 'Priya Nair (AE)' },
];

type PolicyTab = 'compliance' | 'security' | 'terms' | 'subprocessors';

export default function GovernanceView() {
  const [domainInput, setDomainInput] = useState('apexdynamics.com');
  const [companyInput, setCompanyInput] = useState('Apex Dynamics Corp');
  const [policyTab, setPolicyTab] = useState<PolicyTab>('compliance');

  const normalizedDomain = domainInput.trim().toLowerCase().replace(/^https?:\/\//, '');
  const normalizedCompany = companyInput.trim().toLowerCase();

  const match = EXISTING_ACCOUNTS.find(
    (acc) =>
      (normalizedDomain && acc.domain.includes(normalizedDomain)) ||
      (normalizedCompany &&
        (acc.company.toLowerCase().includes(normalizedCompany) ||
          normalizedCompany.includes(acc.company.toLowerCase().split(' ')[0])))
  );

  return (
    <div className="w-full">
      {/* Header */}
      <section className="bg-surface pt-14 pb-12 border-b border-outline-variant/30">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <div className="max-w-2xl space-y-3">
            <p className="text-xs font-bold text-primary uppercase tracking-wider">
              Governance, Security &amp; Rules
            </p>
            <h1 className="font-display text-3xl sm:text-5xl font-extrabold text-on-surface tracking-tight text-balance">
              Zero-Trust RBAC &amp; Deterministic Rulebooks
            </h1>
            <p className="text-base sm:text-lg text-on-surface-variant leading-relaxed">
              Every commercial action, margin exception, and revenue journal entry is governed by
              strict separation of duties across seven enterprise permission tiers.
            </p>
          </div>
        </div>
      </section>

      {/* 7-Tier RBAC Matrix Table */}
      <section className="bg-surface-container-low py-14">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <div className="mb-8">
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-on-surface">
              Complete 7-Tier RBAC Permissions Matrix
            </h2>
            <p className="text-sm text-on-surface-variant mt-1">
              Auditable role separation between Lead/Opportunity execution and Finance/Ledger
              settlement.
            </p>
          </div>

          <div className="bg-surface-container-lowest rounded-xl shadow-sm border border-outline-variant/40 overflow-x-auto">
            <table className="w-full text-left border-collapse min-w-[820px]">
              <thead>
                <tr className="bg-navy-canvas text-on-primary text-xs uppercase tracking-wider">
                  <th className="py-3.5 px-4 font-semibold">Tier &amp; Role</th>
                  <th className="py-3.5 px-4 font-semibold">Lead Hub</th>
                  <th className="py-3.5 px-4 font-semibold">Opportunities</th>
                  <th className="py-3.5 px-4 font-semibold">CPQ Quoting</th>
                  <th className="py-3.5 px-4 font-semibold">Orders</th>
                  <th className="py-3.5 px-4 font-semibold">Invoicing</th>
                  <th className="py-3.5 px-4 font-semibold">Earned Ledger</th>
                  <th className="py-3.5 px-4 font-semibold">Audit Trail</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-outline-variant/30 text-xs sm:text-sm">
                {RBAC_TIERS.map((tier) => (
                  <tr
                    key={tier.tier}
                    className="hover:bg-surface-container-low/60 transition-colors"
                  >
                    <td className="py-3.5 px-4 font-semibold text-on-surface whitespace-nowrap">
                      <span className="font-mono text-primary mr-1.5">T{tier.tier}</span>
                      {tier.role}
                    </td>
                    <td className="py-3.5 px-4 text-on-surface-variant">{tier.permissions.leads}</td>
                    <td className="py-3.5 px-4 text-on-surface-variant">
                      {tier.permissions.opportunities}
                    </td>
                    <td className="py-3.5 px-4 text-on-surface-variant">{tier.permissions.cpq}</td>
                    <td className="py-3.5 px-4 text-on-surface-variant">
                      {tier.permissions.orders}
                    </td>
                    <td className="py-3.5 px-4 text-on-surface-variant">
                      {tier.permissions.invoicing}
                    </td>
                    <td className="py-3.5 px-4 text-on-surface-variant">
                      {tier.permissions.revenueLedger}
                    </td>
                    <td className="py-3.5 px-4 font-mono text-xs text-primary">
                      {tier.permissions.auditLogs}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Live Duplicate & Domain Protection Tester + Compliance Docs */}
      <section className="bg-surface py-14">
        <div className="max-w-7xl mx-auto px-4 md:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Live Duplicate Protection Tester */}
          <div className="lg:col-span-5 bg-navy-canvas text-on-primary rounded-xl p-6 sm:p-8 shadow-lg">
            <div className="flex items-center gap-2 font-mono text-xs text-electric-blue mb-2">
              <Search className="w-4 h-4" aria-hidden="true" />
              <span>GATE 01 · LIVE DUPLICATE GUARDRAIL TESTER</span>
            </div>
            <h3 className="font-display text-2xl font-bold text-on-primary">
              Domain &amp; Entity Collision Check
            </h3>
            <p className="text-xs text-inverse-on-surface/75 mt-1.5 mb-6 leading-relaxed">
              Test how DeX Sales protects account ownership in real time before a duplicate lead can
              be created.
            </p>

            <div className="space-y-4">
              <div>
                <label
                  htmlFor="dup-company"
                  className="block text-xs font-semibold text-inverse-on-surface mb-1.5"
                >
                  Prospect Company Name
                </label>
                <input
                  id="dup-company"
                  type="text"
                  value={companyInput}
                  onChange={(e) => setCompanyInput(e.target.value)}
                  placeholder="e.g. Acme Global"
                  className="w-full rounded-lg bg-inverse-surface border border-inverse-surface/80 px-3.5 py-2.5 text-sm text-on-primary placeholder:text-inverse-on-surface/40 focus:outline-2 focus:outline-electric-blue"
                />
              </div>
              <div>
                <label
                  htmlFor="dup-domain"
                  className="block text-xs font-semibold text-inverse-on-surface mb-1.5"
                >
                  Corporate Email Domain
                </label>
                <input
                  id="dup-domain"
                  type="text"
                  value={domainInput}
                  onChange={(e) => setDomainInput(e.target.value)}
                  placeholder="e.g. acmeglobal.com"
                  className="w-full rounded-lg bg-inverse-surface border border-inverse-surface/80 px-3.5 py-2.5 text-sm font-mono text-on-primary placeholder:text-inverse-on-surface/40 focus:outline-2 focus:outline-electric-blue"
                />
              </div>
            </div>

            <div
              className={`mt-6 rounded-lg p-4 border ${
                match
                  ? 'bg-amber-accent/15 border-amber-accent/50'
                  : 'bg-primary-container/20 border-electric-blue/40'
              }`}
            >
              {match ? (
                <div className="flex items-start gap-3">
                  <AlertTriangle
                    className="w-5 h-5 text-amber-accent shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="text-xs font-bold uppercase tracking-wider text-amber-accent">
                      Collision Prevented · Existing Account Matched
                    </p>
                    <p className="text-sm text-on-primary mt-1">
                      Matched <strong>{match.company}</strong> ({match.domain}). Routed directly to
                      assigned owner <strong>{match.owner}</strong>.
                    </p>
                  </div>
                </div>
              ) : (
                <div className="flex items-start gap-3">
                  <CheckCircle2
                    className="w-5 h-5 text-electric-blue shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="text-xs font-bold uppercase tracking-wider text-electric-blue">
                      Clear · Zero Conflicts Detected
                    </p>
                    <p className="text-sm text-on-primary mt-1">
                      Domain fingerprint is unique. Ready to ingest into Gate 01 Lead Hub.
                    </p>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Compliance, Security & Legal Reference */}
          <div className="lg:col-span-7 bg-surface-container-lowest rounded-xl p-6 sm:p-8 shadow-sm border border-outline-variant/40">
            <div className="flex flex-wrap items-center gap-2 p-1 bg-surface-container-low rounded-lg mb-6">
              {(
                [
                  ['compliance', 'Compliance Audits'],
                  ['security', 'Security Protocol'],
                  ['terms', 'Terms of Service'],
                  ['subprocessors', 'Sub-processors'],
                ] as [PolicyTab, string][]
              ).map(([key, label]) => (
                <button
                  key={key}
                  type="button"
                  onClick={() => setPolicyTab(key)}
                  className={`px-3.5 py-2 rounded-md text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                    policyTab === key
                      ? 'bg-surface-container-lowest text-primary shadow-sm'
                      : 'text-on-surface-variant hover:text-on-surface'
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>

            {policyTab === 'compliance' && (
              <div className="space-y-4">
                <div className="flex items-center gap-2 text-primary font-semibold text-sm">
                  <ShieldCheck className="w-5 h-5" aria-hidden="true" />
                  <span>SOC 2 Type II, ISO/IEC 27001 &amp; ASC 606 Audit Readiness</span>
                </div>
                <p className="text-sm text-on-surface-variant leading-relaxed">
                  DeX Sales maintains continuous automated evidence collection across all six
                  Lead-to-Cash gates. External Auditors (Tier 7) receive dedicated read-only keys to
                  verify sequential invoice integrity and earned revenue journal traceability.
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                  <div className="p-4 rounded-lg bg-surface-container-low">
                    <p className="font-mono text-xs text-primary font-semibold">ATTESTATION</p>
                    <p className="text-sm font-semibold text-on-surface mt-1">SOC 2 Type II</p>
                    <p className="text-xs text-on-surface-variant mt-1">
                      Annual independent audit covering security, availability, and processing
                      integrity.
                    </p>
                  </div>
                  <div className="p-4 rounded-lg bg-surface-container-low">
                    <p className="font-mono text-xs text-primary font-semibold">ACCESSIBILITY</p>
                    <p className="text-sm font-semibold text-on-surface mt-1">WCAG 2.1 Level AA</p>
                    <p className="text-xs text-on-surface-variant mt-1">
                      Full keyboard navigation, focus indicators, and screen-reader semantic parity.
                    </p>
                  </div>
                </div>
              </div>
            )}

            {policyTab === 'security' && (
              <div className="space-y-4">
                <div className="flex items-center gap-2 text-primary font-semibold text-sm">
                  <Lock className="w-5 h-5" aria-hidden="true" />
                  <span>Cryptographic Document Hashing &amp; Encryption Standards</span>
                </div>
                <p className="text-sm text-on-surface-variant leading-relaxed">
                  All commercial quotes, sales orders, and tax invoices are hashed with SHA-256 at
                  state lock. Data at rest uses AES-256 envelope encryption with tenant-isolated
                  keys, and all client-server traffic requires TLS 1.3.
                </p>
                <ul className="space-y-2 text-sm text-on-surface">
                  <li>· SAML 2.0 &amp; OIDC Enterprise Single Sign-On enforcement</li>
                  <li>· Append-only cryptographic audit event ledger</li>
                  <li>· Automated session timeout and hardware MFA policy support</li>
                </ul>
              </div>
            )}

            {policyTab === 'terms' && (
              <div className="space-y-3 text-sm text-on-surface-variant leading-relaxed">
                <h4 className="font-display text-lg font-bold text-on-surface">
                  Colakin Enterprise Master Subscription Terms
                </h4>
                <p>
                  DeX Sales subscriptions include deterministic uptime SLAs (99.95% standard,
                  99.99% Global Sovereign), full tenant data portability via schema-validated export,
                  and zero lock-in ownership of all customer commercial records.
                </p>
                <p>
                  All audit logs and financial artifacts remain accessible in read-only export
                  format for 90 days following any contract termination window.
                </p>
              </div>
            )}

            {policyTab === 'subprocessors' && (
              <div className="space-y-3">
                <h4 className="font-display text-lg font-bold text-on-surface">
                  Authorized Infrastructure Sub-processors
                </h4>
                <div className="divide-y divide-outline-variant/30 text-sm">
                  <div className="py-2.5 flex justify-between gap-4">
                    <span className="font-semibold text-on-surface">Google Cloud Platform</span>
                    <span className="text-on-surface-variant font-mono text-xs">
                      US / EU Regional Hosting
                    </span>
                  </div>
                  <div className="py-2.5 flex justify-between gap-4">
                    <span className="font-semibold text-on-surface">Cloudflare Enterprise</span>
                    <span className="text-on-surface-variant font-mono text-xs">
                      Edge WAF &amp; TLS 1.3
                    </span>
                  </div>
                  <div className="py-2.5 flex justify-between gap-4">
                    <span className="font-semibold text-on-surface">Stripe / Adyen Treasury</span>
                    <span className="text-on-surface-variant font-mono text-xs">
                      Cash Settlement Webhooks
                    </span>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
