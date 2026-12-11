import React from 'react';
import { motion } from 'motion/react';
import { ArrowRight, Check } from 'lucide-react';
import { BRAND_ASSETS } from '../data/properties';
import { SmartImage } from '../components/SmartImage';
import type { RoutePath } from '../utils/seo';

interface AboutPageProps {
  onNavigate: (path: RoutePath) => void;
}

export function AboutPage({ onNavigate }: AboutPageProps) {
  return (
    <div className="luxury-sapphire-band text-white">
      {/* Royal Sapphire Editorial Hero Banner */}
      <section className="relative overflow-hidden border-b border-[#DFB96E]/25">
        <div className="absolute inset-0">
          <SmartImage
            src={BRAND_ASSETS.clubhouseAi}
            alt="Luxury gated community avenue and clubhouse architecture in Hyderabad"
            priority
            containerClassName="w-full h-full"
            className="w-full h-full object-cover opacity-35"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#061126] via-[#0A1B3B]/85 to-[#07142B]/55" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-7 space-y-6">
            <div className="text-xs font-bold tracking-wider text-[#F1D99F]">
              About SGD Prime Properties · Hyderabad Growth Corridors
            </div>
            <h1 className="font-display text-[clamp(2.25rem,4vw,3.75rem)] font-semibold leading-[1.08] text-white">
              Why South-East Hyderabad &amp; SGD Developers Lead Open Plot Appreciation
            </h1>
            <p className="text-base sm:text-lg leading-relaxed text-slate-200">
              SGD Prime Properties represents the premier residential land division of SGD Developers—dedicated exclusively to legally airtight{' '}
              <strong className="font-bold text-white">open plots in Hyderabad</strong>. We engineer ready-to-construct gated estates right beside verified economic engines: Adibatla Aerospace SEZ, ORR Exit 12 Bongulooru, and Telangana’s Bharat Future City at Yacharam.
            </p>
            <div className="pt-2">
              <button
                type="button"
                onClick={() => onNavigate('/projects')}
                className="gold-sheen-btn inline-flex items-center gap-2.5 px-7 py-3.5 text-[#07142B] text-sm font-bold rounded-md whitespace-nowrap cursor-pointer"
              >
                Explore Our 4 Approved Estates
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="bg-white rounded-2xl p-8 border border-[#DFB96E]/45 shadow-[0_24px_60px_rgba(4,12,28,0.55)] text-center space-y-5">
              <div className="h-[104px] w-[176px] mx-auto overflow-hidden flex items-center justify-center">
                <img
                  src={BRAND_ASSETS.logo}
                  alt="SGD Prime Properties Official Emblem"
                  className="h-[148px] w-[148px] max-w-none object-contain object-center mix-blend-multiply select-none"
                  referrerPolicy="no-referrer"
                />
              </div>
              <p className="text-xs font-medium text-slate-600 leading-relaxed pt-4 border-t border-slate-200">
                Clear-Title HMDA, DTCP, FCDA &amp; TG RERA Plotted Developments Across Adibatla ORR Exit 12 and Bharat Future City
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Imperial Royal Sapphire 4 Pillars */}
      <section
        aria-labelledby="pillars-heading"
        className="luxury-sapphire-band text-white py-16 sm:py-20"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="max-w-3xl space-y-3">
            <p className="text-xs font-bold tracking-wider text-[#F1D99F]">
              Strategic Land Selection
            </p>
            <h2
              id="pillars-heading"
              className="font-display text-3xl sm:text-5xl font-semibold text-white leading-[1.12]"
            >
              Four Growth Pillars Behind Luxury Gated Community Plots near ORR Exit 12
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {[
              {
                title: '01. Adibatla Aerospace & IT Corridor (GHMC)',
                body: 'Anchored by TCS Adibatla, Tata Boeing Aerospace, Tata Lockheed Martin, and Foxconn’s Kongara Kalan electronics campus, Adibatla generates resilient residential demand for HMDA approved plots in Adibatla with direct 40-feet and 100-feet approach roads.',
                metric: '5 Mins to ORR Exit 12 · 6 Mins to TCS Adibatla',
              },
              {
                title: '02. Bharat Future City at Yacharam',
                body: 'Positioned as Telangana’s fourth planned urban nucleus—uniting AI campuses, Young India Skills University, clean life sciences, and Regional Ring Road (RRR) access—plots in Bharat Future City Yacharam offer early-cycle entry from ₹11,000 to ₹16,000 per Sq.Yd.',
                metric: 'DTCP L.P. 230/2021/H & FCDA 008820/2025',
              },
              {
                title: '03. Engineering-First Civil Infrastructure',
                body: 'We build cement concrete (CC) and heavy-duty BT roads, stormwater drains, underground electrical lines, overhead water tanks, and grand secured entrance arches upfront—so buyers inspect tangible ground progress before registration.',
                metric: '100% Vaastu Demarcated Layouts',
              },
              {
                title: '04. Transparent Developer Pricing & Bank Loans',
                body: 'Every estate publishes its exact base rate per Sq.Yd alongside facing, road width, corpus fund, and bank loan schedules. Zero hidden brokerage fees, full link-document review, and smooth nationalized/private bank loan approvals.',
                metric: 'Up to 75% Bank Loan Eligibility',
              },
            ].map((pillar, idx) => (
              <motion.div
                key={pillar.title}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.45, delay: idx * 0.06, ease: [0.22, 1, 0.36, 1] }}
                className="sapphire-card rounded-2xl p-8 flex flex-col justify-between space-y-6"
              >
                <div className="space-y-3">
                  <h3 className="font-display text-2xl font-semibold text-white">
                    {pillar.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-slate-300">{pillar.body}</p>
                </div>
                <div className="pt-4 border-t border-[#DFB96E]/20 font-mono text-xs tabular-nums text-[#F1D99F] font-bold">
                  {pillar.metric}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Warm Champagne-Pearl Marble Legal Verification & Drone Proof */}
      <section aria-labelledby="verification-heading" className="luxury-pearl-band py-20 text-[#0A1B3B] border-t border-[#E5DCCB]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-5 space-y-5">
              <p className="text-xs font-bold tracking-wider text-[#9C7228]">
                Legal &amp; Civil Verification
              </p>
              <h2
                id="verification-heading"
                className="font-display text-3xl sm:text-4xl font-semibold text-[#0A1B3B] leading-tight"
              >
                DTCP &amp; RERA Approved Plots in Hyderabad — Our 4-Step Verification Standard
              </h2>
              <p className="text-sm sm:text-base leading-relaxed text-slate-600">
                Buying residential land in Telangana demands clarity across title history, statutory layout permits, and physical boundaries. Every SGD Prime Properties transaction completes four transparent checkpoints:
              </p>
              <ul className="space-y-3.5 text-sm text-[#0A1B3B]">
                {[
                  'Verify HMDA, DTCP, or FCDA Layout Permit (LP) number & official Telangana RERA registration.',
                  'Inspect 30-year Encumbrance Certificate (EC), pattadar link deeds, and NALA land conversion.',
                  'Walk the physical site roads, plot corner stones, drainage lines, and overhead water infrastructure.',
                  'Complete bank loan legal scrutiny or direct sub-registrar spot registration with full sale deed handover.',
                ].map((step) => (
                  <li key={step} className="flex items-start gap-2.5">
                    <Check className="h-4 w-4 text-[#C89B3C] shrink-0 mt-1" />
                    <span className="leading-relaxed">{step}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="lg:col-span-7 grid grid-cols-2 gap-5">
              <div className="rounded-xl overflow-hidden shadow-[0_14px_34px_rgba(10,27,59,0.12)] border border-[#E5DCCB]">
                <SmartImage
                  src={BRAND_ASSETS.droneAmenity}
                  alt="Overhead water tank and park gazebo at SGD Developers Hyderabad venture"
                  aspectClass="aspect-[4/3]"
                />
              </div>
              <div className="rounded-xl overflow-hidden shadow-[0_14px_34px_rgba(10,27,59,0.12)] border border-[#E5DCCB]">
                <SmartImage
                  src={BRAND_ASSETS.siteCcRoad2}
                  alt="Concrete road intersection at SGD Adibatla and Ramdaspally plots"
                  aspectClass="aspect-[4/3]"
                />
              </div>
              <div className="col-span-2 rounded-xl overflow-hidden shadow-[0_18px_44px_rgba(10,27,59,0.14)] border border-[#E5DCCB]">
                <SmartImage
                  src={BRAND_ASSETS.eliteCountyArch}
                  alt="Elite Future County entrance arch at Bharat Future City Yacharam"
                  aspectClass="aspect-[16/8]"
                />
              </div>
            </div>
          </div>

          {/* High-Contrast Royal Sapphire Luxury Conversion Banner */}
          <div className="bg-gradient-to-br from-[#0F2650] via-[#0A1B3B] to-[#061126] text-white rounded-2xl p-8 sm:p-12 border border-[#DFB96E]/35 flex flex-col lg:flex-row lg:items-center justify-between gap-8 shadow-[0_24px_60px_rgba(10,27,59,0.22)]">
            <div className="max-w-2xl space-y-3">
              <p className="text-xs font-bold tracking-wider text-[#F1D99F]">
                Private Chauffeur-Assisted Tour
              </p>
              <h2 className="font-display text-2xl sm:text-4xl font-semibold text-white">
                Inspect Our Hyderabad Estates in Person This Weekend
              </h2>
              <p className="text-sm text-slate-200 leading-relaxed">
                Book a complimentary guided tour of SGD Elite (Adibatla), SGD Elevate (Ramdaspally), Elite Future County, or SGD Eon City (Bharat Future City) with complete LP &amp; RERA files ready for inspection.
              </p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('/contact')}
              className="gold-sheen-btn inline-flex items-center justify-center gap-2 px-7 py-4 text-[#07142B] text-sm font-bold rounded-md whitespace-nowrap shrink-0 cursor-pointer"
            >
              Schedule Private Visit
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
