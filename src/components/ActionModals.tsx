import { FormEvent, useEffect, useState } from 'react';
import { CalendarClock, CheckCircle2, Lock, Sparkles, X } from 'lucide-react';
import { ModalType } from '../data/dexData';

interface ActionModalsProps {
  modal: ModalType;
  onClose: () => void;
}

export default function ActionModals({ modal, onClose }: ActionModalsProps) {
  const [email, setEmail] = useState('');
  const [fullName, setFullName] = useState('');
  const [company, setCompany] = useState('');
  const [teamSize, setTeamSize] = useState('50-200 seats');
  const [slot, setSlot] = useState('Thu · 10:00 AM EST');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [submittedMessage, setSubmittedMessage] = useState('');

  useEffect(() => {
    setError('');
    setSubmittedMessage('');
  }, [modal]);

  useEffect(() => {
    if (!modal) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [modal, onClose]);

  if (!modal) return null;

  const isValidEmail = (val: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val.trim());

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setError('');

    if (!isValidEmail(email)) {
      setError('Please enter a valid corporate email address.');
      return;
    }

    if (modal === 'sign-in') {
      if (password.trim().length < 6) {
        setError('Please enter your SSO token or password (minimum 6 characters).');
        return;
      }
      setSubmittedMessage(
        `Authentication verified for ${email}. Partner & Enterprise tenant routing is ready.`
      );
      return;
    }

    if (!fullName.trim() || !company.trim()) {
      setError('Please complete your full name and organization name.');
      return;
    }

    if (modal === 'schedule-demo') {
      setSubmittedMessage(
        `Executive Demo confirmed for ${fullName} (${company}) on ${slot}. Calendar invite dispatched to ${email}.`
      );
      return;
    }

    const slug = company
      .trim()
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-|-$/g, '');
    setSubmittedMessage(
      `Sandbox provisioned at ${slug || 'enterprise'}.dexsales.colakin.com for ${email}.`
    );
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-navy-canvas/65 backdrop-blur-sm p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="w-full max-w-lg rounded-xl bg-surface-container-lowest text-on-surface shadow-2xl border border-outline-variant/40 overflow-hidden">
        {/* Header */}
        <div className="bg-navy-canvas text-on-primary px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            {modal === 'get-started' && (
              <Sparkles className="w-4 h-4 text-amber-accent" aria-hidden="true" />
            )}
            {modal === 'schedule-demo' && (
              <CalendarClock className="w-4 h-4 text-electric-blue" aria-hidden="true" />
            )}
            {modal === 'sign-in' && (
              <Lock className="w-4 h-4 text-electric-blue" aria-hidden="true" />
            )}
            <h2 id="modal-title" className="font-display text-lg font-bold">
              {modal === 'get-started' && 'Launch DeX Sales Sandbox'}
              {modal === 'schedule-demo' && 'Schedule an Executive Demo'}
              {modal === 'sign-in' && 'Sign In to DeX Sales'}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="w-8 h-8 rounded-lg flex items-center justify-center text-inverse-on-surface/75 hover:text-on-primary hover:bg-inverse-surface transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Body */}
        <div className="p-6">
          {submittedMessage ? (
            <div className="space-y-4 py-2">
              <div className="flex items-start gap-3 rounded-lg bg-surface-container-low p-4 border border-primary/25">
                <CheckCircle2 className="w-5 h-5 text-primary shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <p className="text-sm font-semibold text-on-surface">Request Confirmed</p>
                  <p className="text-sm text-on-surface-variant mt-1 leading-relaxed">
                    {submittedMessage}
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={onClose}
                className="w-full py-2.5 px-4 rounded-lg bg-primary-container hover:bg-royal-blue-dark text-on-primary text-sm font-semibold transition-colors cursor-pointer"
              >
                Return to DeX Sales
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4" noValidate>
              {modal !== 'sign-in' && (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="modal-name"
                      className="block text-xs font-semibold text-on-surface mb-1.5"
                    >
                      Full Name
                    </label>
                    <input
                      id="modal-name"
                      type="text"
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      placeholder="Jordan Mercer"
                      className="w-full rounded-lg border border-outline-variant bg-surface px-3.5 py-2.5 text-sm text-on-surface focus:outline-2 focus:outline-primary"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="modal-company"
                      className="block text-xs font-semibold text-on-surface mb-1.5"
                    >
                      Organization
                    </label>
                    <input
                      id="modal-company"
                      type="text"
                      value={company}
                      onChange={(e) => setCompany(e.target.value)}
                      placeholder="Apex Dynamics"
                      className="w-full rounded-lg border border-outline-variant bg-surface px-3.5 py-2.5 text-sm text-on-surface focus:outline-2 focus:outline-primary"
                    />
                  </div>
                </div>
              )}

              <div>
                <label
                  htmlFor="modal-email"
                  className="block text-xs font-semibold text-on-surface mb-1.5"
                >
                  Work Email
                </label>
                <input
                  id="modal-email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="name@company.com"
                  className="w-full rounded-lg border border-outline-variant bg-surface px-3.5 py-2.5 text-sm text-on-surface focus:outline-2 focus:outline-primary"
                />
              </div>

              {modal === 'sign-in' && (
                <div>
                  <label
                    htmlFor="modal-password"
                    className="block text-xs font-semibold text-on-surface mb-1.5"
                  >
                    Password or Enterprise SSO Key
                  </label>
                  <input
                    id="modal-password"
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="••••••••"
                    className="w-full rounded-lg border border-outline-variant bg-surface px-3.5 py-2.5 text-sm text-on-surface focus:outline-2 focus:outline-primary"
                  />
                </div>
              )}

              {modal === 'schedule-demo' && (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="modal-team"
                      className="block text-xs font-semibold text-on-surface mb-1.5"
                    >
                      Revenue Team Size
                    </label>
                    <select
                      id="modal-team"
                      value={teamSize}
                      onChange={(e) => setTeamSize(e.target.value)}
                      className="w-full rounded-lg border border-outline-variant bg-surface px-3 py-2.5 text-sm text-on-surface focus:outline-2 focus:outline-primary"
                    >
                      <option>10-50 seats</option>
                      <option>50-200 seats</option>
                      <option>200+ global enterprise</option>
                    </select>
                  </div>
                  <div>
                    <label
                      htmlFor="modal-slot"
                      className="block text-xs font-semibold text-on-surface mb-1.5"
                    >
                      Clash-Free Executive Slot
                    </label>
                    <select
                      id="modal-slot"
                      value={slot}
                      onChange={(e) => setSlot(e.target.value)}
                      className="w-full rounded-lg border border-outline-variant bg-surface px-3 py-2.5 text-sm text-on-surface focus:outline-2 focus:outline-primary"
                    >
                      <option>Thu · 10:00 AM EST</option>
                      <option>Thu · 2:30 PM EST</option>
                      <option>Fri · 11:00 AM EST</option>
                    </select>
                  </div>
                </div>
              )}

              {error && (
                <p className="text-xs font-semibold text-error bg-error-container px-3 py-2 rounded-lg">
                  {error}
                </p>
              )}

              <button
                type="submit"
                className="w-full py-3 px-4 rounded-lg bg-primary-container hover:bg-royal-blue-dark text-on-primary text-sm font-semibold transition-colors shadow-sm cursor-pointer"
              >
                {modal === 'get-started' && 'Provision Free Enterprise Sandbox'}
                {modal === 'schedule-demo' && 'Confirm Executive Walkthrough'}
                {modal === 'sign-in' && 'Continue to Workspace'}
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
