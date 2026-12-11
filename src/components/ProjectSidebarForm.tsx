import React, { useState, useEffect, useRef } from 'react';
import { CheckCircle2, AlertCircle, Loader2 } from 'lucide-react';
import type { ProjectVenture } from '../data/properties';
import { useNetwork } from './NetworkContext';

interface ProjectSidebarFormProps {
  project: ProjectVenture;
}

const FORMSUBMIT_EMAIL = 'nirmalakrishnac@gmail.com';
const FORMSUBMIT_AJAX_URL = `https://formsubmit.co/ajax/${FORMSUBMIT_EMAIL}`;
const FORMSUBMIT_FALLBACK_URL = `https://formsubmit.co/${FORMSUBMIT_EMAIL}`;

export function ProjectSidebarForm({ project }: ProjectSidebarFormProps) {
  const { isOnline } = useNetwork();
  const bypassAjaxRef = useRef(false);

  const [mode, setMode] = useState<'enquire' | 'visit'>('enquire');
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [visitDate, setVisitDate] = useState('');
  const [message, setMessage] = useState('');
  const [agreed, setAgreed] = useState(true);
  const [honeypot, setHoneypot] = useState('');

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitState, setSubmitState] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [serverError, setServerError] = useState('');

  const todayIso = new Date().toISOString().split('T')[0];

  useEffect(() => {
    setMode('enquire');
    setSubmitState('idle');
    setErrors({});
    setServerError('');
  }, [project.id]);

  const validate = () => {
    const nextErrors: Record<string, string> = {};
    if (fullName.trim().length < 2) {
      nextErrors.fullName = 'Please enter your full name.';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      nextErrors.email = 'Enter a valid email address.';
    }
    const cleanPhone = phone.replace(/[\s\-+()]/g, '');
    if (!/^(\+?91)?[6-9]\d{9}$/.test(cleanPhone) && !/^\d{10,13}$/.test(cleanPhone)) {
      nextErrors.phone = 'Enter a valid 10-digit phone number.';
    }
    if (!agreed) {
      nextErrors.agreed = 'Please agree to be contacted.';
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    if (bypassAjaxRef.current) {
      bypassAjaxRef.current = false;
      if (!validate()) e.preventDefault();
      return;
    }

    e.preventDefault();
    if (honeypot) return;
    if (!validate()) return;

    if (!isOnline) {
      setSubmitState('error');
      setServerError('You appear to be offline. Please reconnect to send your request.');
      return;
    }

    setSubmitState('submitting');
    setServerError('');

    const inquiryType = mode === 'visit' ? 'Site Visit' : 'Enquiry';
    const payload = {
      name: fullName.trim(),
      email: email.trim(),
      phone: phone.trim(),
      project: project.name,
      location: project.location,
      inquiry_type: inquiryType,
      preferred_visit_date: mode === 'visit' ? visitDate || 'Flexible' : 'N/A',
      message: message.trim() || `Requested ${inquiryType.toLowerCase()} for ${project.name}.`,
      _subject: `${inquiryType}: ${project.name} (${fullName.trim()})`,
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
        throw new Error('Submission failed.');
      }
      setSubmitState('success');
    } catch {
      setSubmitState('error');
      setServerError('Could not submit automatically. Click below to send directly.');
    }
  };

  const handleReset = () => {
    setFullName('');
    setEmail('');
    setPhone('');
    setVisitDate('');
    setMessage('');
    setErrors({});
    setSubmitState('idle');
    setServerError('');
  };

  return (
    <div className="bg-white text-[#0E2754] rounded-2xl border border-[#E6DCC7] shadow-[0_14px_40px_rgba(11,31,66,0.08)] p-5 sm:p-6">
      {/* Top Segmented Toggle: Enquire | Site Visit */}
      <div className="grid grid-cols-2 gap-1 p-1 bg-[#F5F1E8] rounded-xl mb-5">
        <button
          type="button"
          onClick={() => setMode('enquire')}
          className={`py-2.5 text-xs font-bold rounded-lg transition-all cursor-pointer ${
            mode === 'enquire'
              ? 'bg-[#0B1F42] text-[#F4DFAA] shadow-sm'
              : 'text-[#44546F] hover:text-[#0B1F42]'
          }`}
        >
          Enquire
        </button>
        <button
          type="button"
          onClick={() => setMode('visit')}
          className={`py-2.5 text-xs font-bold rounded-lg transition-all cursor-pointer ${
            mode === 'visit'
              ? 'bg-[#0B1F42] text-[#F4DFAA] shadow-sm'
              : 'text-[#44546F] hover:text-[#0B1F42]'
          }`}
        >
          Site Visit
        </button>
      </div>

      {submitState === 'success' ? (
        <div className="py-6 text-center space-y-4">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-[#F5EFE2] border border-[#C89B3C]/40 text-[#9C7228]">
            <CheckCircle2 className="h-6 w-6" />
          </div>
          <div className="space-y-1.5">
            <h3 className="font-display text-xl font-semibold text-[#0E2754]">
              {mode === 'visit' ? 'Site Visit Requested' : 'Enquiry Sent'}
            </h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              Thank you, <strong className="text-[#0E2754]">{fullName}</strong>. Our SGD Prime Properties advisor will contact you shortly regarding{' '}
              <strong className="text-[#0E2754]">{project.name}</strong>.
            </p>
          </div>
          <button
            type="button"
            onClick={handleReset}
            className="gold-sheen-btn w-full py-2.5 px-4 text-xs font-bold text-[#081630] rounded-lg cursor-pointer"
          >
            Send Another Enquiry
          </button>
        </div>
      ) : (
        <form
          action={FORMSUBMIT_FALLBACK_URL}
          method="POST"
          onSubmit={handleSubmit}
          noValidate
          className="space-y-4"
        >
          <input type="hidden" name="project" value={project.name} />
          <input type="hidden" name="inquiry_type" value={mode === 'visit' ? 'Site Visit' : 'Enquiry'} />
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

          {/* Clean 1-line Project Label */}
          <p className="text-xs text-slate-500">
            Project: <strong className="font-bold text-[#0E2754]">{project.name}</strong>
          </p>

          {/* Full Name (Full Width) */}
          <div>
            <label htmlFor="sidebar-name" className="block text-xs font-semibold text-[#0E2754] mb-1.5">
              Full name <span className="text-[#B88424]">*</span>
            </label>
            <input
              id="sidebar-name"
              name="name"
              type="text"
              required
              value={fullName}
              onChange={(e) => {
                setFullName(e.target.value);
                if (errors.fullName) setErrors((p) => ({ ...p, fullName: '' }));
              }}
              placeholder="Your full name"
              className={`w-full px-3.5 py-2.5 text-sm bg-white border rounded-lg text-[#0E2754] placeholder:text-slate-400 focus:border-[#C89B3C] focus:outline-none transition-colors ${
                errors.fullName ? 'border-red-500' : 'border-slate-200'
              }`}
            />
            {errors.fullName && <p className="mt-1 text-[11px] text-red-600">{errors.fullName}</p>}
          </div>

          {/* Email & Phone (Side by Side) */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label htmlFor="sidebar-email" className="block text-xs font-semibold text-[#0E2754] mb-1.5">
                Email <span className="text-[#B88424]">*</span>
              </label>
              <input
                id="sidebar-email"
                name="email"
                type="email"
                required
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  if (errors.email) setErrors((p) => ({ ...p, email: '' }));
                }}
                placeholder="you@email.com"
                className={`w-full px-3 py-2.5 text-sm bg-white border rounded-lg text-[#0E2754] placeholder:text-slate-400 focus:border-[#C89B3C] focus:outline-none transition-colors ${
                  errors.email ? 'border-red-500' : 'border-slate-200'
                }`}
              />
              {errors.email && <p className="mt-1 text-[11px] text-red-600">{errors.email}</p>}
            </div>

            <div>
              <label htmlFor="sidebar-phone" className="block text-xs font-semibold text-[#0E2754] mb-1.5">
                Phone <span className="text-[#B88424]">*</span>
              </label>
              <input
                id="sidebar-phone"
                name="phone"
                type="tel"
                required
                value={phone}
                onChange={(e) => {
                  setPhone(e.target.value);
                  if (errors.phone) setErrors((p) => ({ ...p, phone: '' }));
                }}
                placeholder="+91 98480..."
                className={`w-full px-3 py-2.5 text-sm bg-white border rounded-lg text-[#0E2754] placeholder:text-slate-400 focus:border-[#C89B3C] focus:outline-none transition-colors ${
                  errors.phone ? 'border-red-500' : 'border-slate-200'
                }`}
              />
              {errors.phone && <p className="mt-1 text-[11px] text-red-600">{errors.phone}</p>}
            </div>
          </div>

          {/* Preferred Date (Only shown when Site Visit tab is active) */}
          {mode === 'visit' && (
            <div>
              <label htmlFor="sidebar-date" className="block text-xs font-semibold text-[#0E2754] mb-1.5">
                Preferred Visit Date
              </label>
              <input
                id="sidebar-date"
                name="preferred_visit_date"
                type="date"
                min={todayIso}
                value={visitDate}
                onChange={(e) => setVisitDate(e.target.value)}
                className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-200 rounded-lg text-[#0E2754] focus:border-[#C89B3C] focus:outline-none transition-colors"
              />
            </div>
          )}

          {/* Message */}
          <div>
            <label htmlFor="sidebar-message" className="block text-xs font-semibold text-[#0E2754] mb-1.5">
              Message
            </label>
            <textarea
              id="sidebar-message"
              name="message"
              rows={3}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Write your question or preferred plot / unit size..."
              className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-200 rounded-lg text-[#0E2754] placeholder:text-slate-400 focus:border-[#C89B3C] focus:outline-none resize-none transition-colors"
            />
          </div>

          {/* Consent Checkbox */}
          <div>
            <label className="flex items-start gap-2.5 cursor-pointer select-none">
              <input
                type="checkbox"
                checked={agreed}
                onChange={(e) => {
                  setAgreed(e.target.checked);
                  if (errors.agreed) setErrors((p) => ({ ...p, agreed: '' }));
                }}
                className="mt-0.5 h-4 w-4 rounded border-slate-300 accent-[#0B1F42]"
              />
              <span className="text-xs leading-relaxed text-slate-600">
                I agree to be contacted by SGD Prime Properties and accept the privacy policy.
              </span>
            </label>
            {errors.agreed && <p className="mt-1 text-[11px] text-red-600">{errors.agreed}</p>}
          </div>

          {submitState === 'error' && serverError && (
            <div className="flex items-start gap-2 p-3 rounded-lg bg-red-50 border border-red-200 text-xs text-red-700">
              <AlertCircle className="h-4 w-4 shrink-0 mt-0.5" />
              <div className="space-y-1">
                <p>{serverError}</p>
                <button
                  type="submit"
                  onClick={() => {
                    bypassAjaxRef.current = true;
                  }}
                  className="font-bold underline cursor-pointer"
                >
                  Send Directly
                </button>
              </div>
            </div>
          )}

          {/* Primary Submit CTA */}
          <button
            type="submit"
            disabled={submitState === 'submitting'}
            className="gold-sheen-btn w-full py-3 px-4 text-[#081630] text-sm font-bold rounded-lg transition-all flex items-center justify-center gap-2 disabled:opacity-70 cursor-pointer shadow-[0_8px_22px_rgba(200,155,60,0.28)]"
          >
            {submitState === 'submitting' ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" />
                Sending...
              </>
            ) : mode === 'visit' ? (
              'Book Site Visit'
            ) : (
              'Send Enquiry'
            )}
          </button>
        </form>
      )}
    </div>
  );
}
