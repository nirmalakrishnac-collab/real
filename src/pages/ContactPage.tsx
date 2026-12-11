import React, { useState, useEffect } from 'react';
import { MapPin, Mail, Clock, ShieldCheck, ChevronDown } from 'lucide-react';
import { PROJECTS, BRAND_ASSETS } from '../data/properties';
import { SmartImage } from '../components/SmartImage';
import { LeadCaptureForm, type PrefillInquiry } from '../components/LeadCaptureForm';

interface ContactPageProps {
  prefill?: PrefillInquiry;
}

const CONTACT_FAQS = [
  {
    q: 'How does the complimentary Hyderabad private site visit work?',
    a: 'Once you submit the FormSubmit booking form, our SGD Prime Properties advisor confirms your preferred time slot and arranges a guided on-site tour of Adibatla ORR Exit 12 or Bharat Future City Yacharam—including review of original HMDA, DTCP, FCDA, and TG RERA layout approvals.',
  },
  {
    q: 'Are bank loans available across all four SGD ventures?',
    a: 'Yes. SGD Elite (Adibatla), SGD Elevate (Ramdaspally), and Elite Future County (Yacharam) offer bank loan eligibility, and SGD Eon City offers 50% bank loan facility through leading housing finance banks.',
  },
  {
    q: 'Are there any brokerage charges when booking directly here?',
    a: 'No. This is the direct SGD Prime Properties advisory portal—zero brokerage fees and 100% published developer rate-sheet pricing.',
  },
  {
    q: 'Can NRI buyers book open plots in Hyderabad remotely?',
    a: 'Yes. We provide complete digital title verification packs, live video site walkthroughs, Power of Attorney (PoA) guidance, and NRE/NRO payment support for NRI and OCI investors.',
  },
];

export function ContactPage({ prefill }: ContactPageProps) {
  const [localPrefill, setLocalPrefill] = useState<PrefillInquiry | undefined>(prefill);
  const [openFaq, setOpenFaq] = useState<number>(0);

  // Keep local state synchronized whenever a quote or site visit is triggered from another page/modal
  useEffect(() => {
    if (prefill) {
      setLocalPrefill(prefill);
    }
  }, [prefill]);

  return (
    <div className="luxury-sapphire-band text-white">
      {/* Cinematic Royal Sapphire Concierge Header */}
      <section className="relative overflow-hidden border-b border-[#DFB96E]/20">
        <div className="absolute inset-0">
          <SmartImage
            src={BRAND_ASSETS.vipLoungeAi}
            alt="SGD Prime Properties private luxury client advisory lounge"
            priority
            containerClassName="w-full h-full"
            className="w-full h-full object-cover opacity-35"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#061126] via-[#0A1B3B]/88 to-[#07142B]/60" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20 space-y-4">
          <div className="text-xs font-bold tracking-wider text-[#F1D99F]">
            Direct Developer Desk · Zero Brokerage · Instant Callback
          </div>
          <h1 className="font-display text-[clamp(2.2rem,3.8vw,3.5rem)] font-semibold leading-[1.08] text-white max-w-3xl">
            Book a Private Site Visit for Open Plots in Hyderabad
          </h1>
          <p className="text-base text-slate-200 leading-relaxed max-w-2xl">
            Receive verified HMDA, DTCP &amp; FCDA layout copies, available East &amp; Corner plots near ORR Exit 12 or Bharat Future City Yacharam, and direct SGD Developers pricing.
          </p>
        </div>
      </section>

      {/* Main 2-Column Conversion Split */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-16 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        {/* Left: Quick Venture Selector & Contact Crest */}
        <div className="lg:col-span-5 space-y-8">
          <div className="space-y-3.5">
            <h2 className="font-display text-xl font-semibold text-white">
              Tap a Signature Estate to Prefill Your Inquiry
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {PROJECTS.map((project) => {
                const isSelected = localPrefill?.projectName === project.name;
                return (
                  <button
                    key={project.id}
                    type="button"
                    onClick={() =>
                      setLocalPrefill({
                        projectName: project.name,
                        plotSummary: `Requesting official brochure, available facing plots, and private site visit for ${project.name} (${project.location}) at ₹${project.basicPrice.toLocaleString('en-IN')}/Sq.Yd.`,
                      })
                    }
                    className={`p-4 rounded-xl border text-left transition-all cursor-pointer ${
                      isSelected
                        ? 'gold-sheen-btn text-[#07142B] border-[#F1D99F]'
                        : 'bg-[#0C2147]/90 text-white border-[#DFB96E]/25 hover:border-[#DFB96E]/70 hover:bg-[#112B5B]'
                    }`}
                  >
                    <div className="flex items-baseline justify-between gap-2">
                      <span className="text-sm font-bold">{project.name}</span>
                      <span
                        className={`font-mono text-xs tabular-nums ${
                          isSelected ? 'text-[#07142B] font-bold' : 'text-[#F1D99F] font-semibold'
                        }`}
                      >
                        ₹{project.basicPrice.toLocaleString('en-IN')}
                      </span>
                    </div>
                    <p
                      className={`mt-1 text-[11px] truncate ${
                        isSelected ? 'text-[#07142B]/80 font-medium' : 'text-slate-300'
                      }`}
                    >
                      {project.approvalAuthority} · {project.corridor}
                    </p>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Direct Advisory Crest Card */}
          <div className="sapphire-card rounded-2xl p-6 space-y-5">
            <div className="bg-white rounded-xl py-2.5 px-4 flex items-center justify-center border border-[#DFB96E]/35">
              <div className="h-[64px] w-[112px] overflow-hidden flex items-center justify-center">
                <img
                  src={BRAND_ASSETS.logo}
                  alt="SGD Prime Properties Official Emblem"
                  className="h-[92px] w-[92px] max-w-none object-contain object-center mix-blend-multiply select-none"
                  referrerPolicy="no-referrer"
                />
              </div>
            </div>

            <div className="space-y-4 text-sm text-slate-200">
              <div className="flex items-start gap-3">
                <MapPin className="h-4 w-4 text-[#F1D99F] mt-1 shrink-0" />
                <div>
                  <div className="font-semibold text-white">Primary Site Locations</div>
                  <p className="text-xs leading-relaxed text-slate-300">
                    Chinthapallyguda, Ibrahimpatnam (Adibatla) · Ramdaspally, ORR Exit 12 · Kothapalli &amp; Medipally, Yacharam (Bharat Future City) · Bachupally, Kollur &amp; Patancheru
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Mail className="h-4 w-4 text-[#F1D99F] mt-1 shrink-0" />
                <div>
                  <div className="font-semibold text-white">Direct Inquiry Email</div>
                  <a
                    href="mailto:nirmalakrishnac@gmail.com"
                    className="text-xs text-[#F1D99F] hover:underline"
                  >
                    nirmalakrishnac@gmail.com
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Clock className="h-4 w-4 text-[#F1D99F] mt-1 shrink-0" />
                <div>
                  <div className="font-semibold text-white">Private Tour Hours</div>
                  <p className="text-xs text-slate-300">Monday – Sunday · 9:30 AM to 6:30 PM IST</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <ShieldCheck className="h-4 w-4 text-[#F1D99F] mt-1 shrink-0" />
                <div>
                  <div className="font-semibold text-white">Verified Registrations</div>
                  <p className="text-xs font-mono tabular-nums text-[#F1D99F]">
                    TG RERA P02400010237 · P02400006514 · FCDA 008820/2025
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Right: High-CTR FormSubmit.co Contact Form */}
        <div className="lg:col-span-7">
          <LeadCaptureForm
            prefill={localPrefill || prefill}
            variant="dark"
            sourceLabel="Dedicated Contact & Site Visit Page"
            heading="Schedule Your Private Site Visit & Receive Price Sheets"
            subheading="Complete the form below to receive instant FormSubmit confirmation along with LP numbers, layout maps, and available East / Corner plot options."
          />
        </div>
      </section>

      {/* Warm Champagne-Pearl Marble FAQ Band */}
      <section aria-labelledby="contact-faq-heading" className="luxury-pearl-band py-16 sm:py-20 text-[#0A1B3B] border-t border-[#E5DCCB]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <div className="space-y-2">
            <p className="text-xs font-bold tracking-wider text-[#9C7228]">
              Buyer Questions Answered
            </p>
            <h2
              id="contact-faq-heading"
              className="font-display text-3xl sm:text-4xl font-semibold text-[#0A1B3B]"
            >
              Site Visit, Bank Loan &amp; Registration FAQs
            </h2>
          </div>

          <div className="divide-y divide-[#E5DCCB] border-y border-[#E5DCCB]">
            {CONTACT_FAQS.map((item, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div key={item.q} className="py-5">
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                    aria-expanded={isOpen}
                    className="w-full flex items-center justify-between gap-4 text-left font-bold text-sm sm:text-base text-[#0A1B3B] cursor-pointer"
                  >
                    <span>{item.q}</span>
                    <ChevronDown
                      className={`h-4 w-4 text-[#9C7228] shrink-0 transition-transform duration-200 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <p className="mt-3 text-sm leading-relaxed text-slate-600">{item.a}</p>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
