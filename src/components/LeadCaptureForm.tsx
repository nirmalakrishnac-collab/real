import React, { useState, useEffect, useRef } from 'react';
import { CheckCircle2, AlertCircle, Send, Loader2, ShieldCheck } from 'lucide-react';
import { PROJECTS, EXTENDED_PORTFOLIO } from '../data/properties';
import { useNetwork } from './NetworkContext';

export interface PrefillInquiry {
  projectName?: string;
  plotSummary?: string;
}

interface LeadCaptureFormProps {
  prefill?: PrefillInquiry;
  compact?: boolean;
  variant?: 'dark' | 'light';
  heading?: string;
  subheading?: string;
  sourceLabel?: string;
}

const FORMSUBMIT_EMAIL = 'nirmalakrishnac@gmail.com';
const FORMSUBMIT_AJAX_URL = `https://formsubmit.co/ajax/${FORMSUBMIT_EMAIL}`;
const FORMSUBMIT_FALLBACK_URL = `https://formsubmit.co/${FORMSUBMIT_EMAIL}`;

export function LeadCaptureForm({
  prefill,
  compact = false,
  variant = 'dark',
  heading = 'Request Official Brochure & Private Site Visit',
  subheading = 'Speak directly with an SGD Prime Properties advisor in Hyderabad. Receive LP copies, TG RERA details, and chauffeur-assisted site tours.',
  sourceLabel = 'Website Inquiry',
}: LeadCaptureFormProps) {
  const { isOnline } = useNetwork();
  const isDark = variant === 'dark';
  const bypassAjaxRef = useRef(false);

  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [selectedProject, setSelectedProject] = useState(
    prefill?.projectName || PROJECTS[0].name
  );
  const [plotBudget, setPlotBudget] = useState('₹20L – ₹45L (150–200 Sq.Yds)');
  const [visitDate, setVisitDate] = useState('');
  const [message, setMessage] = useState(prefill?.plotSummary || '');
  const [honeypot, setHoneypot] = useState('');

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitState, setSubmitState] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [serverError, setServerError] = useState('');

  const todayIso = new Date().toISOString().split('T')[0];

  useEffect(() => {
    if (prefill?.projectName) {
      setSelectedProject(prefill.projectName);
    }
    if (prefill?.plotSummary) {
      setMessage(prefill.plotSummary);
    }
  }, [prefill]);

  const validate = () => {
    const nextErrors: Record<string, string> = {};
    if (fullName.trim().length < 2) {
      nextErrors.fullName = 'Please enter your full name.';
    }
    const cleanPhone = phone.replace(/[\s\-+()]/g, '');
    if (!/^(\+?91)?[6-9]\d{9}$/.test(cleanPhone) && !/^\d{10,13}$/.test(cleanPhone)) {
      nextErrors.phone = 'Enter a valid 10-digit mobile number.';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      nextErrors.email = 'Enter a valid email address for brochure delivery.';
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    // Allow true native browser POST fallback to formsubmit.co if user clicks direct gateway
    if (bypassAjaxRef.current) {
      bypassAjaxRef.current = false;
      if (!validate()) {
        e.preventDefault();
      }
      return;
    }

    e.preventDefault();
    if (honeypot) return;
    if (!validate()) return;

    if (!isOnline) {
      setSubmitState('error');
      setServerError('You appear to be offline. Please reconnect to submit your site visit request.');
      return;
    }

    setSubmitState('submitting');
    setServerError('');

    const payload = {
      name: fullName.trim(),
      phone: phone.trim(),
      email: email.trim(),
      project: selectedProject,
      budget_and_size: plotBudget,
      preferred_visit_date: visitDate || 'Flexible / Next Weekend',
      notes: message.trim() || 'Requested official price sheet and private site visit.',
      source: `SGD Prime Properties — ${sourceLabel}`,
      _subject: `New Hyderabad Plot Inquiry: ${selectedProject} (${fullName.trim()})`,
      _template: 'table',
      _captcha: 'false',
    };

    try {
      const response = await fetch(FORMSUBMIT_AJAX_URL, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify(payload),
      });

      if (!response.ok) {
        throw new Error('Submission service returned an unexpected status.');
      }

      setSubmitState('success');
    } catch {
      setSubmitState('error');
      setServerError(
        'Instant submission was blocked by a network rule. Click below to send directly through the FormSubmit.co gateway.'
      );
    }
  };

  const handleReset = () => {
    setFullName('');
    setPhone('');
    setEmail('');
    setVisitDate('');
    setMessage('');
    setErrors({});
    setSubmitState('idle');
    setServerError('');
  };

  const cardSurface = isDark
    ? 'bg-gradient-to-br from-[#0F2650] via-[#0A1B3B] to-[#07142B] border border-[#DFB96E]/35 text-white shadow-[0_28px_72px_rgba(3,10,24,0.6)]'
    : 'bg-white border border-[#E5DCCB] text-[#0A1B3B] shadow-[0_20px_50px_rgba(10,27,59,0.08)]';

  const labelClass = isDark
    ? 'block text-xs font-bold text-[#F1D99F] mb-1.5 tracking-wide'
    : 'block text-xs font-bold text-[#0A1B3B] mb-1.5 tracking-wide';

  const inputBase = isDark
    ? 'w-full px-4 py-3 text-sm bg-[#07142B]/85 border rounded-md text-white placeholder:text-slate-400 focus:bg-[#0D2144] focus:border-[#DFB96E] transition-colors [color-scheme:dark]'
    : 'w-full px-4 py-3 text-sm bg-[#FBF8F1] border rounded-md text-[#0A1B3B] placeholder:text-slate-400 focus:bg-white focus:border-[#C89B3C] transition-colors';

  const inputNormalBorder = isDark ? 'border-[#DFB96E]/25' : 'border-[#D8CEBC]';
  const optionClass = isDark ? 'bg-[#0A1B3B] text-white' : 'bg-white text-[#0A1B3B]';

  if (submitState === 'success') {
    return (
      <div className={`${cardSurface} rounded-xl p-8 sm:p-10 text-center`}>
        <div className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-full bg-[#C89B3C]/20 border border-[#DFB96E]/55 text-[#F1D99F]">
          <CheckCircle2 className="h-7 w-7" />
        </div>
        <h3 className={`font-display text-2xl sm:text-3xl font-semibold ${isDark ? 'text-white' : 'text-[#0A1B3B]'}`}>
          Private Site Visit Confirmed
        </h3>
        <p className={`mt-3 text-sm max-w-md mx-auto leading-relaxed ${isDark ? 'text-slate-200' : 'text-slate-600'}`}>
          Thank you, <span className={`font-bold ${isDark ? 'text-[#F1D99F]' : 'text-[#0A1B3B]'}`}>{fullName}</span>. Your consultation request for{' '}
          <span className={`font-bold ${isDark ? 'text-[#F1D99F]' : 'text-[#0A1B3B]'}`}>{selectedProject}</span> has been delivered via FormSubmit.co to our Hyderabad advisory desk.
        </p>
        <div className="mt-7 pt-6 border-t border-white/10 flex items-center justify-center">
          <button
            type="button"
            onClick={handleReset}
            className="gold-sheen-btn px-6 py-3 text-xs font-bold text-[#061126] rounded-md transition-all whitespace-nowrap cursor-pointer"
          >
            Submit Another Inquiry
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className={`${cardSurface} rounded-xl p-6 sm:p-9`}>
      <div className="mb-7 space-y-2">
        <p className="text-xs font-bold tracking-wider text-[#DFB96E]">
          Private Client Concierge · Direct Developer Desk
        </p>
        <h3 className={`font-display text-2xl sm:text-3xl font-semibold leading-tight ${isDark ? 'text-white' : 'text-[#0A1B3B]'}`}>
          {heading}
        </h3>
        {!compact && (
          <p className={`text-sm leading-relaxed ${isDark ? 'text-slate-200/90' : 'text-slate-600'}`}>
            {subheading}
          </p>
        )}
      </div>

      <form
        action={FORMSUBMIT_FALLBACK_URL}
        method="POST"
        onSubmit={handleSubmit}
        noValidate
        className="space-y-4"
      >
        <input
          type="hidden"
          name="_subject"
          value={`New Hyderabad Plot Inquiry: ${selectedProject}`}
        />
        <input type="hidden" name="_template" value="table" />
        <input type="hidden" name="_captcha" value="false" />
        <input
          type="text"
          name="_honey"
          value={honeypot}
          onChange={(e) => setHoneypot(e.target.value)}
          className="hidden"
          tabIndex={-1}
          autoComplete="off"
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label htmlFor="lead-name" className={labelClass}>
              Full Name *
            </label>
            <input
              id="lead-name"
              name="name"
              type="text"
              required
              value={fullName}
              onChange={(e) => {
                setFullName(e.target.value);
                if (errors.fullName) setErrors((p) => ({ ...p, fullName: '' }));
              }}
              placeholder="e.g. Srinivas Reddy"
              className={`${inputBase} ${errors.fullName ? 'border-red-500' : inputNormalBorder}`}
            />
            {errors.fullName && (
              <p className={`mt-1 text-xs ${isDark ? 'text-red-300' : 'text-red-600'}`}>{errors.fullName}</p>
            )}
          </div>

          <div>
            <label htmlFor="lead-phone" className={labelClass}>
              Mobile / WhatsApp Number *
            </label>
            <input
              id="lead-phone"
              name="phone"
              type="tel"
              required
              value={phone}
              onChange={(e) => {
                setPhone(e.target.value);
                if (errors.phone) setErrors((p) => ({ ...p, phone: '' }));
              }}
              placeholder="+91 98480 XXXXX"
              className={`${inputBase} font-mono tabular-nums ${errors.phone ? 'border-red-500' : inputNormalBorder}`}
            />
            {errors.phone && (
              <p className={`mt-1 text-xs ${isDark ? 'text-red-300' : 'text-red-600'}`}>{errors.phone}</p>
            )}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label htmlFor="lead-email" className={labelClass}>
              Email Address *
            </label>
            <input
              id="lead-email"
              name="email"
              type="email"
              required
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                if (errors.email) setErrors((p) => ({ ...p, email: '' }));
              }}
              placeholder="you@example.com"
              className={`${inputBase} ${errors.email ? 'border-red-500' : inputNormalBorder}`}
            />
            {errors.email && (
              <p className={`mt-1 text-xs ${isDark ? 'text-red-300' : 'text-red-600'}`}>{errors.email}</p>
            )}
          </div>

          <div>
            <label htmlFor="lead-project" className={labelClass}>
              Signature Hyderabad Estate
            </label>
            <select
              id="lead-project"
              name="project"
              value={selectedProject}
              onChange={(e) => setSelectedProject(e.target.value)}
              className={`${inputBase} ${inputNormalBorder}`}
            >
              <optgroup label="SGD Open Plots (Adibatla & Bharat Future City)" className={optionClass}>
                {PROJECTS.map((p) => (
                  <option key={p.id} value={p.name} className={optionClass}>
                    {p.name} — {p.priceDisplay} {p.priceUnitLabel} ({p.location})
                  </option>
                ))}
              </optgroup>
              <optgroup label="Villas, High-Rise Apartments & Commercial Spaces" className={optionClass}>
                {EXTENDED_PORTFOLIO.map((p) => (
                  <option key={p.id} value={p.name} className={optionClass}>
                    {p.name} — {p.priceDisplay} {p.priceUnitLabel} ({p.category} · {p.location})
                  </option>
                ))}
              </optgroup>
              <option value="Compare All Hyderabad Projects" className={optionClass}>
                Compare All Hyderabad Projects
              </option>
            </select>
          </div>
        </div>

        {!compact && (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label htmlFor="lead-budget" className={labelClass}>
                Investment Band &amp; Area
              </label>
              <select
                id="lead-budget"
                name="budget_and_size"
                value={plotBudget}
                onChange={(e) => setPlotBudget(e.target.value)}
                className={`${inputBase} ${inputNormalBorder}`}
              >
                <option value="₹16L – ₹28L (150–200 Sq.Yds · Future City)" className={optionClass}>
                  ₹16L – ₹28L (150–200 Sq.Yds · Future City)
                </option>
                <option value="₹20L – ₹45L (150–200 Sq.Yds)" className={optionClass}>
                  ₹20L – ₹45L (150–200 Sq.Yds)
                </option>
                <option value="₹45L – ₹75L (200–267 Sq.Yds · ORR Exit 12)" className={optionClass}>
                  ₹45L – ₹75L (200–267 Sq.Yds · ORR Exit 12)
                </option>
                <option value="₹75L+ (300–400 Sq.Yds · Corner / 100ft Road)" className={optionClass}>
                  ₹75L+ (300–400 Sq.Yds · Corner / 100ft Road)
                </option>
              </select>
            </div>

            <div>
              <label htmlFor="lead-date" className={labelClass}>
                Preferred Site Visit Date
              </label>
              <input
                id="lead-date"
                name="preferred_visit_date"
                type="date"
                min={todayIso}
                value={visitDate}
                onChange={(e) => setVisitDate(e.target.value)}
                className={`${inputBase} ${inputNormalBorder}`}
              />
            </div>
          </div>
        )}

        <div>
          <label htmlFor="lead-message" className={labelClass}>
            Facing Preference or Questions (Optional)
          </label>
          <textarea
            id="lead-message"
            name="notes"
            rows={compact ? 2 : 3}
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="e.g. Seeking a 200 Sq.Yd East or North-East corner plot with bank loan..."
            className={`${inputBase} ${inputNormalBorder} resize-none`}
          />
        </div>

        {submitState === 'error' && serverError && (
          <div
            role="alert"
            className="flex items-start gap-2.5 p-3.5 rounded-md bg-red-950/70 border border-red-400/40 text-xs text-red-100"
          >
            <AlertCircle className="h-4 w-4 shrink-0 mt-0.5 text-red-300" />
            <div className="space-y-2">
              <p>{serverError}</p>
              <button
                type="submit"
                onClick={() => {
                  bypassAjaxRef.current = true;
                }}
                className="font-bold underline underline-offset-2 text-[#F1D99F] cursor-pointer"
              >
                Send via Direct FormSubmit.co Gateway
              </button>
            </div>
          </div>
        )}

        <button
          type="submit"
          disabled={submitState === 'submitting'}
          className="gold-sheen-btn w-full py-4 px-6 text-[#061126] text-sm font-bold tracking-wide rounded-md transition-all flex items-center justify-center gap-2 whitespace-nowrap disabled:opacity-70 cursor-pointer shadow-[0_12px_34px_rgba(200,155,60,0.34)]"
        >
          {submitState === 'submitting' ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" />
              Sending via FormSubmit.co...
            </>
          ) : (
            <>
              <Send className="h-4 w-4" />
              Get Official Price Sheet &amp; Book Private Visit
            </>
          )}
        </button>

        <div className={`pt-2 flex items-center justify-between gap-2 text-[11px] ${isDark ? 'text-slate-300/80' : 'text-slate-500'}`}>
          <span className="inline-flex items-center gap-1.5">
            <ShieldCheck className="h-3.5 w-3.5 text-[#DFB96E] shrink-0" />
            Zero Brokerage · Direct SGD Developers Pricing
          </span>
          <span className="whitespace-nowrap">FormSubmit.co Verified</span>
        </div>
      </form>
    </div>
  );
}
