import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { ArrowRight, MapPin, FileText, ShieldCheck, Landmark, Check } from 'lucide-react';
import {
  BRAND_ASSETS,
  PROJECTS,
  EXTENDED_PORTFOLIO,
  CLIENT_STORIES,
  type ProjectVenture,
} from '../data/properties';
import { BLOG_ARTICLES } from '../data/blogs';
import { SmartImage } from '../components/SmartImage';
import { PlotCostCalculator } from '../components/PlotCostCalculator';
import { LeadCaptureForm, type PrefillInquiry } from '../components/LeadCaptureForm';
import type { RoutePath } from '../utils/seo';

interface HomePageProps {
  onNavigate: (path: RoutePath, preselectProject?: string) => void;
  onInspectProject: (project: ProjectVenture) => void;
  onLockQuote: (projectName: string, summary: string) => void;
  onOpenArticle: (slug: string) => void;
  prefill?: PrefillInquiry;
}

const HERO_SLIDES = [
  {
    src: BRAND_ASSETS.heroAi,
    alt: 'Golden hour aerial view of luxury gated community open plots in Hyderabad',
  },
  {
    src: BRAND_ASSETS.sgdGrandArch,
    alt: 'SGD Prime Properties grand entrance archway for HMDA approved plots in Adibatla',
  },
  {
    src: BRAND_ASSETS.twilightPromenadeAi,
    alt: 'Twilight palm-lined luxury villa promenade near ORR Exit 12 Hyderabad',
  },
];

export function HomePage({
  onNavigate,
  onInspectProject,
  onLockQuote,
  onOpenArticle,
  prefill,
}: HomePageProps) {
  const [activeHeroIdx, setActiveHeroIdx] = useState(0);

  // Smoothly cycle all 3 preloaded widescreen hero scenes every 10 seconds
  useEffect(() => {
    if (typeof window === 'undefined') return;
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const timer = window.setInterval(() => {
      setActiveHeroIdx((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 10000);

    return () => window.clearInterval(timer);
  }, []);

  return (
    <div className="bg-[#0B1F42] text-white">
      {/* BAND 1: FULL-BLEED CINEMATIC IMPERIAL SAPPHIRE & GOLDEN HOUR HERO (3-IMAGE 10s CROSSFADE) */}
      <section className="relative min-h-[76vh] sm:min-h-[84vh] flex flex-col justify-between overflow-hidden bg-[#0B1F42]">
        <div className="absolute inset-0 bg-[#0B1F42]">
          {HERO_SLIDES.map((slide, idx) => {
            const isActive = idx === activeHeroIdx;
            return (
              <img
                key={slide.src}
                src={slide.src}
                alt={slide.alt}
                loading="eager"
                decoding="async"
                fetchPriority={idx === 0 ? 'high' : 'auto'}
                referrerPolicy="no-referrer"
                aria-hidden={!isActive}
                className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-700 ease-in-out will-change-[opacity] ${
                  isActive ? 'opacity-100 z-[1]' : 'opacity-0 z-0'
                }`}
              />
            );
          })}
          <div className="absolute inset-0 z-[2] bg-gradient-to-r from-[#0A1D3E]/90 via-[#102A58]/68 to-[#0B1F42]/24 pointer-events-none" />
          <div className="absolute inset-0 z-[2] bg-gradient-to-t from-[#0B1F42]/92 via-transparent to-[#0A1D3E]/30 pointer-events-none" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 pt-12 sm:pt-22 pb-12 sm:pb-16 flex-1 flex flex-col justify-center">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="max-w-3xl space-y-5 sm:space-y-7"
          >
            <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs font-bold tracking-wider text-[#F4DFAA]">
              <span>SGD Developers · Hyderabad</span>
              <span aria-hidden="true" className="text-white/40">·</span>
              <span className="text-slate-100 font-medium">HMDA, DTCP &amp; FCDA Approved</span>
              <span aria-hidden="true" className="text-white/40">·</span>
              <span className="text-slate-100 font-medium">TG RERA Registered</span>
            </div>

            <h1 className="font-display text-[clamp(2.15rem,4.8vw,4.3rem)] font-semibold leading-[1.08] tracking-tight text-white">
              Luxury Open Plots in Hyderabad Crafted for{' '}
              <span className="italic font-normal text-[#F4DFAA]">Generational Wealth</span>
            </h1>

            <p className="text-sm sm:text-lg leading-relaxed text-slate-100/95 max-w-2xl">
              Own clear-title residential villa estates across South-East Hyderabad’s flagship growth corridors—from{' '}
              <strong className="font-bold text-white">HMDA approved plots in Adibatla</strong> near ORR Exit 12 to{' '}
              <strong className="font-bold text-white">plots in Bharat Future City Yacharam</strong>—engineered with finished concrete avenues and bank loan eligibility.
            </p>

            <div className="flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-6 pt-2">
              <button
                type="button"
                onClick={() => onNavigate('/projects')}
                className="gold-sheen-btn w-full sm:w-auto min-h-[48px] inline-flex items-center justify-center gap-2.5 px-7 sm:px-8 py-3.5 text-[#0B1F42] text-sm font-bold tracking-wide rounded-lg transition-all whitespace-nowrap cursor-pointer shadow-[0_14px_38px_rgba(200,155,60,0.42)]"
              >
                Explore Signature Estates
                <ArrowRight className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => onNavigate('/contact')}
                className="inline-flex items-center justify-center sm:justify-start gap-2 min-h-[44px] text-sm font-bold text-white hover:text-[#F4DFAA] underline underline-offset-8 decoration-[#E5C170] transition-colors whitespace-nowrap cursor-pointer"
              >
                Schedule Private Site Visit
              </button>
            </div>

            <div className="pt-2 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-slate-100">
              <span className="inline-flex items-center gap-2">
                <ShieldCheck className="h-4 w-4 text-[#E5C170] shrink-0" />
                100% Clear Title &amp; Spot Registration
              </span>
              <span className="inline-flex items-center gap-2">
                <Landmark className="h-4 w-4 text-[#E5C170] shrink-0" />
                Approved Bank Loan Facility Available
              </span>
            </div>
          </motion.div>
        </div>

        {/* Anchored Bottom Imperial Sapphire Glass Benchmark Strip */}
        <div className="relative z-10 border-t border-[#E5C170]/30 bg-[#0B1F42]/85 backdrop-blur-md">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-2 lg:grid-cols-4 divide-y lg:divide-y-0 lg:divide-x divide-white/15">
            {[
              { value: '₹11,000 – ₹29,000', label: 'Open Plots Price / Sq.Yd' },
              { value: '10 Verified Projects', label: 'Plots · Villas · Apartments · Mall' },
              { value: 'HMDA · DTCP · FCDA', label: 'Verified LP & TG RERA Numbers' },
              { value: '5 – 22 Mins', label: 'ORR Exit 12, TCS SEZ & RGIA Airport' },
            ].map((stat) => (
              <div key={stat.label} className="py-4 sm:py-5 px-3 sm:px-6 first:pl-0">
                <div className="font-mono text-sm sm:text-xl font-semibold tabular-nums text-[#F4DFAA]">
                  {stat.value}
                </div>
                <div className="mt-1 text-[11px] sm:text-xs text-slate-200">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* BAND 2: WARM CHAMPAGNE-IVORY MARBLE GALLERY — 4 SIGNATURE HYDERABAD ESTATES */}
      <section
        aria-labelledby="ventures-heading"
        className="luxury-pearl-band py-16 sm:py-24 text-[#0E2754] border-b border-[#E6DCC7]"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10 sm:space-y-12">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-5">
            <div className="max-w-2xl space-y-3">
              <p className="text-xs font-bold tracking-wider text-[#9C7228]">
                Curated Hyderabad Portfolio
              </p>
              <h2
                id="ventures-heading"
                className="font-display text-3xl sm:text-5xl font-semibold text-[#0E2754] leading-[1.12]"
              >
                HMDA Approved Plots in Adibatla &amp; Plots in Bharat Future City Yacharam
              </h2>
              <div className="h-[2.5px] w-24 bg-gradient-to-r from-[#C89B3C] to-transparent" />
            </div>
            <button
              type="button"
              onClick={() => onNavigate('/projects')}
              className="inline-flex items-center gap-2 text-sm font-bold text-[#0E2754] hover:text-[#9C7228] transition-colors whitespace-nowrap self-start md:self-auto cursor-pointer"
            >
              View All 10 Hyderabad Projects
              <ArrowRight className="h-4 w-4 text-[#C89B3C]" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
            {PROJECTS.map((project, idx) => (
              <motion.article
                key={project.id}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.08 }}
                transition={{ duration: 0.38, delay: Math.min(idx * 0.05, 0.15), ease: [0.22, 1, 0.36, 1] }}
                className="group pearl-card rounded-2xl overflow-hidden flex flex-col"
              >
                <button
                  type="button"
                  onClick={() => onInspectProject(project)}
                  aria-label={`Inspect ${project.name} official gallery and rate sheet`}
                  className="relative cursor-pointer overflow-hidden text-left block w-full"
                >
                  <SmartImage
                    src={project.heroImage}
                    alt={`${project.name} — ${project.targetKeyword}`}
                    aspectClass="aspect-[16/10]"
                    className="group-hover:scale-[1.04] transition-transform duration-500 ease-out"
                  />
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#0B1F42]/92 via-[#0B1F42]/45 to-transparent px-5 sm:px-6 py-4 flex items-end justify-between gap-3">
                    <span className="text-xs font-medium text-white flex items-center gap-1.5">
                      <MapPin className="h-3.5 w-3.5 text-[#F4DFAA] shrink-0" />
                      <span className="truncate">{project.location}</span>
                    </span>
                    <span className="font-mono text-xs font-bold tabular-nums text-[#F4DFAA] shrink-0">
                      {project.approvalAuthority}
                    </span>
                  </div>
                </button>

                <div className="p-5 sm:p-8 flex-1 flex flex-col justify-between space-y-5 sm:space-y-6">
                  <div className="space-y-3">
                    <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-slate-600">
                      <span className="font-mono font-semibold tabular-nums text-[#9C7228]">
                        {project.reraNumber}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>{project.roadWidths}</span>
                      <span aria-hidden="true">·</span>
                      <span>{project.bankLoan}</span>
                    </div>

                    <div className="flex items-baseline justify-between gap-3">
                      <h3 className="font-display text-2xl sm:text-3xl font-semibold text-[#0E2754] group-hover:text-[#9C7228] transition-colors">
                        {project.name}
                      </h3>
                      <div className="text-right shrink-0">
                        <span className="font-mono text-xl sm:text-2xl font-bold tabular-nums text-[#0E2754]">
                          ₹{project.basicPrice.toLocaleString('en-IN')}
                        </span>
                        <span className="text-xs text-slate-500"> / Sq.Yd</span>
                      </div>
                    </div>

                    <p className="text-sm leading-relaxed text-slate-600">{project.summary}</p>
                  </div>

                  <div className="pt-4 sm:pt-5 border-t border-[#EFE7D8] flex flex-wrap items-center justify-between gap-3">
                    <button
                      type="button"
                      onClick={() => onInspectProject(project)}
                      className="inline-flex items-center gap-2 min-h-[40px] text-xs font-bold text-[#0E2754] hover:text-[#9C7228] transition-colors whitespace-nowrap cursor-pointer"
                    >
                      <FileText className="h-4 w-4 text-[#C89B3C]" />
                      Details, Connectivity &amp; Map
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        onLockQuote(
                          project.name,
                          `Requesting layout map and private site visit for ${project.name} (${project.location}) at ${project.priceDisplay} ${project.priceUnitLabel}.`
                        )
                      }
                      className="gold-sheen-btn min-h-[42px] px-5 py-2.5 text-[#0B1F42] text-xs font-bold rounded-lg transition-all whitespace-nowrap cursor-pointer shadow-sm"
                    >
                      Book Site Visit
                    </button>
                  </div>
                </div>
              </motion.article>
            ))}
          </div>

          {/* Curated Villas, High-Rise Apartments & Commercial Spaces Strip */}
          <div className="pt-8 border-t border-[#E6DCC7] space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
              <div>
                <p className="text-xs font-bold tracking-wider text-[#9C7228]">
                  Expanded Hyderabad Portfolio
                </p>
                <h3 className="font-display text-2xl sm:text-3xl font-semibold text-[#0E2754] mt-1">
                  Luxury Villas, High-Rise Apartments &amp; Commercial Spaces
                </h3>
              </div>
              <button
                type="button"
                onClick={() => onNavigate('/projects')}
                className="inline-flex items-center gap-1.5 text-xs font-bold text-[#0E2754] hover:text-[#9C7228] transition-colors self-start sm:self-auto cursor-pointer"
              >
                Search &amp; Filter All Categories
                <ArrowRight className="h-3.5 w-3.5 text-[#C89B3C]" />
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {EXTENDED_PORTFOLIO.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => onInspectProject(item)}
                  className="group pearl-card rounded-xl overflow-hidden text-left flex flex-col cursor-pointer"
                >
                  <div className="relative overflow-hidden">
                    <SmartImage
                      src={item.heroImage}
                      alt={`${item.name} — ${item.location}`}
                      aspectClass="aspect-[16/10]"
                      className="group-hover:scale-[1.04] transition-transform duration-500"
                    />
                    <span className="absolute top-3 left-3 px-2.5 py-0.5 rounded bg-[#0B1F42]/92 text-[10px] font-bold text-[#F4DFAA] border border-[#E5C170]/40">
                      {item.status}
                    </span>
                  </div>
                  <div className="p-5 flex-1 flex flex-col justify-between space-y-3">
                    <div className="space-y-1.5">
                      <div className="text-[10px] font-bold uppercase tracking-wider text-[#9C7228]">
                        {item.category}
                      </div>
                      <h4 className="font-display text-xl font-semibold text-[#0E2754] group-hover:text-[#9C7228] transition-colors">
                        {item.name}
                      </h4>
                      <p className="text-xs text-slate-600 flex items-center gap-1.5">
                        <MapPin className="h-3.5 w-3.5 text-[#C89B3C] shrink-0" />
                        <span className="truncate">{item.location}</span>
                      </p>
                    </div>
                    <div className="pt-3 border-t border-[#EFE7D8] flex items-center justify-between gap-2">
                      <span className="font-mono text-sm font-bold tabular-nums text-[#0E2754]">
                        {item.priceDisplay}{' '}
                        <span className="text-[11px] font-sans font-normal text-slate-500">
                          {item.priceUnitLabel}
                        </span>
                      </span>
                      <span className="text-xs font-bold text-[#9C7228] inline-flex items-center gap-1">
                        View Details
                        <ArrowRight className="h-3.5 w-3.5" />
                      </span>
                    </div>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* BAND 3: LUMINOUS IMPERIAL ROYAL SAPPHIRE — PLOT ESTIMATOR & REAL INFRASTRUCTURE */}
      <section className="luxury-sapphire-band py-16 sm:py-24 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16 sm:space-y-24">
          <PlotCostCalculator onLockQuote={onLockQuote} />

          {/* Clean Asymmetric On-Ground Civil Readiness & Twilight Lifestyle Showcase */}
          <div className="space-y-10 sm:space-y-12" aria-labelledby="corridor-heading">
            <div className="max-w-3xl space-y-3">
              <p className="text-xs font-bold tracking-wider text-[#F4DFAA]">
                On-Ground Civil Readiness &amp; Twilight Architectural Vision
              </p>
              <h2
                id="corridor-heading"
                className="font-display text-3xl sm:text-5xl font-semibold text-white leading-[1.12]"
              >
                Luxury Gated Community Plots near ORR Exit 12 Engineered Before Handover
              </h2>
              <p className="text-sm sm:text-base text-slate-200 leading-relaxed">
                Experience the harmony of finished concrete roads and aerial-verified layouts built today with the bespoke villa-avenue lifestyle designed for tomorrow.
              </p>
            </div>

            {/* Full-Width Twilight Boulevard Panorama Feature */}
            <div className="relative rounded-2xl overflow-hidden border border-[#E5C170]/35 shadow-[0_24px_60px_rgba(5,14,34,0.45)]">
              <SmartImage
                src={BRAND_ASSETS.twilightPromenadeAi}
                alt="Twilight palm-lined luxury villa boulevard vision for Hyderabad open plot estates"
                aspectClass="aspect-[16/10] sm:aspect-[21/9]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#081833]/92 via-[#0B1F42]/28 to-transparent flex items-end p-5 sm:p-10">
                <div className="max-w-2xl space-y-1.5 sm:space-y-2 text-white">
                  <p className="text-[11px] sm:text-xs font-mono text-[#F4DFAA]">
                    Signature Villa Boulevard Ambience · 40ft, 60ft &amp; 100ft Master Roads
                  </p>
                  <h3 className="font-display text-xl sm:text-3xl font-semibold text-white">
                    Designed for Peaceful Dusk Drives &amp; Enduring Community Prestige
                  </h3>
                </div>
              </div>
            </div>

            {/* 3-Card Real Site + Drone + Clubhouse Proof Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-7">
              <div className="lg:col-span-7 sapphire-card rounded-2xl overflow-hidden flex flex-col">
                <SmartImage
                  src={BRAND_ASSETS.siteCcRoad1}
                  alt="Completed cement concrete internal roads at SGD Adibatla and Ramdaspally open plots in Hyderabad"
                  aspectClass="aspect-[16/10]"
                />
                <div className="p-6 sm:p-7 space-y-2.5">
                  <p className="text-xs font-mono text-[#F4DFAA]">
                    Actual On-Site Photography · Adibatla &amp; Ramdaspally
                  </p>
                  <h3 className="font-display text-xl sm:text-2xl font-semibold text-white">
                    01. Ready 40ft &amp; 100ft Concrete Road Avenues
                  </h3>
                  <p className="text-sm text-slate-200 leading-relaxed">
                    Wide reinforced concrete streets, painted curbing, avenue palm plantation, and underground drainage ready for immediate villa construction.
                  </p>
                </div>
              </div>

              <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-6 sm:gap-7">
                <div className="sapphire-card rounded-2xl overflow-hidden flex flex-col">
                  <SmartImage
                    src={BRAND_ASSETS.droneOverview}
                    alt="Drone aerial view of DTCP and FCDA approved plots in Bharat Future City Yacharam"
                    aspectClass="aspect-[16/9]"
                  />
                  <div className="p-5 sm:p-6 space-y-1.5">
                    <p className="text-xs font-mono text-[#F4DFAA]">
                      Actual Drone Survey · Bharat Future City
                    </p>
                    <h3 className="font-display text-lg sm:text-xl font-semibold text-white">
                      02. Full Aerial Grid &amp; Water Infrastructure
                    </h3>
                    <p className="text-xs leading-relaxed text-slate-200">
                      Finished blacktop grid, streetlights, compound wall, overhead tank, and park gazebo at Yacharam.
                    </p>
                  </div>
                </div>

                <div className="sapphire-card rounded-2xl overflow-hidden flex flex-col">
                  <SmartImage
                    src={BRAND_ASSETS.clubhouseAi}
                    alt="Luxury gated community clubhouse and palm promenade architectural vision"
                    aspectClass="aspect-[16/9]"
                  />
                  <div className="p-5 sm:p-6 space-y-1.5">
                    <p className="text-xs font-mono text-[#F4DFAA]">
                      Architectural Lifestyle Standard
                    </p>
                    <h3 className="font-display text-lg sm:text-xl font-semibold text-white">
                      03. Curated Palm Promenades &amp; Park Sanctuaries
                    </h3>
                    <p className="text-xs leading-relaxed text-slate-200">
                      10% statutory green park zones designed for quiet family mornings and sustained estate appreciation.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* BAND 4: WARM CHAMPAGNE-IVORY — VERIFIED OWNER PROOF, VIP LOUNGE & FORMSUBMIT CONCIERGE */}
      <section
        aria-labelledby="trust-heading"
        className="luxury-pearl-band py-16 sm:py-24 text-[#0E2754] border-y border-[#E6DCC7]"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          <div className="lg:col-span-6 space-y-7 sm:space-y-8">
            <div className="space-y-3">
              <p className="text-xs font-bold tracking-wider text-[#9C7228]">
                Verified Owner Confidence &amp; Private Advisory
              </p>
              <h2
                id="trust-heading"
                className="font-display text-3xl sm:text-4xl font-semibold text-[#0E2754] leading-tight"
              >
                DTCP &amp; RERA Approved Plots in Hyderabad Backed by Clear Legal Documentation
              </h2>
              <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                Every SGD Prime Properties owner receives verified 30-year EC records, link deeds, HMDA/DTCP/FCDA LP sanctions, and Telangana RERA certificates prior to registration.
              </p>
            </div>

            {/* Royal Sapphire & Travertine VIP Lounge Visual */}
            <div className="rounded-2xl overflow-hidden border border-[#E6DCC7] shadow-[0_16px_42px_rgba(11,31,66,0.12)]">
              <SmartImage
                src={BRAND_ASSETS.vipLoungeAi}
                alt="SGD Prime Properties luxury private client advisory lounge in royal sapphire and travertine marble"
                aspectClass="aspect-[16/9]"
              />
            </div>

            <div className="space-y-4">
              {CLIENT_STORIES.map((story) => (
                <blockquote
                  key={story.name}
                  className="bg-white border border-[#E6DCC7] rounded-xl p-5 sm:p-6 space-y-3 shadow-[0_8px_24px_rgba(11,31,66,0.05)]"
                >
                  <p className="text-sm leading-relaxed text-slate-700">“{story.quote}”</p>
                  <footer className="pt-3 border-t border-[#EFE7D8] text-xs">
                    <span className="font-bold text-[#0E2754]">{story.name}</span>
                    <span className="text-slate-500"> · {story.role}</span>
                    <div className="mt-0.5 text-[#9C7228] font-semibold">{story.project}</div>
                  </footer>
                </blockquote>
              ))}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs text-[#0E2754] font-medium">
              {[
                'Direct SGD Developers Allotment',
                'Instant Bank Loan Assistance',
                'NRI & OCI Remote Legal Desk',
                'Complimentary Chauffeur Site Pickup',
              ].map((benefit) => (
                <div key={benefit} className="flex items-center gap-2">
                  <Check className="h-4 w-4 text-[#C89B3C] shrink-0" />
                  <span>{benefit}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-6 lg:sticky lg:top-24">
            <LeadCaptureForm
              prefill={prefill}
              variant="dark"
              sourceLabel="Home Page Private Concierge"
              heading="Book Your Free Private Site Visit"
              subheading="Receive official HMDA, DTCP & FCDA layout maps, current plot availability, and direct developer pricing straight to your inbox."
            />
          </div>
        </div>
      </section>

      {/* BAND 5: LUMINOUS IMPERIAL ROYAL SAPPHIRE EDITORIAL JOURNAL PREVIEW */}
      <section
        aria-labelledby="journal-heading"
        className="luxury-sapphire-band py-16 sm:py-24 text-white"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div className="space-y-2">
              <p className="text-xs font-bold tracking-wider text-[#F4DFAA]">
                Market Intelligence &amp; Legal Guides
              </p>
              <h2
                id="journal-heading"
                className="font-display text-3xl sm:text-4xl font-semibold text-white"
              >
                The Hyderabad Real Estate Journal
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('/blog')}
              className="inline-flex items-center gap-1.5 text-sm font-bold text-[#F4DFAA] hover:text-white transition-colors whitespace-nowrap self-start sm:self-auto cursor-pointer"
            >
              Read All 5 Guides
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-7">
            {BLOG_ARTICLES.slice(0, 3).map((post) => (
              <article
                key={post.id}
                onClick={() => onOpenArticle(post.slug)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    onOpenArticle(post.slug);
                  }
                }}
                tabIndex={0}
                role="button"
                className="group sapphire-card rounded-2xl overflow-hidden flex flex-col cursor-pointer text-left"
              >
                <div className="overflow-hidden">
                  <SmartImage
                    src={post.coverImage}
                    alt={post.coverAlt}
                    aspectClass="aspect-[4/3]"
                    className="group-hover:scale-[1.04] transition-transform duration-500 ease-out"
                  />
                </div>
                <div className="p-5 sm:p-6 flex-1 flex flex-col justify-between space-y-4">
                  <div className="space-y-2.5">
                    <div className="text-xs text-slate-300">
                      <span className="font-bold text-[#F4DFAA]">{post.category}</span>
                      <span className="mx-1.5" aria-hidden="true">·</span>
                      <span>{post.publishedDate}</span>
                      <span className="mx-1.5" aria-hidden="true">·</span>
                      <span>{post.readTime}</span>
                    </div>
                    <h3 className="font-display text-xl font-semibold text-white group-hover:text-[#F4DFAA] transition-colors leading-snug">
                      {post.title}
                    </h3>
                    <p className="text-xs leading-relaxed text-slate-200">{post.excerpt}</p>
                  </div>
                  <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[#F4DFAA]">
                    Read Complete Guide
                    <ArrowRight className="h-3.5 w-3.5" />
                  </span>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
