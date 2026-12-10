import React, { useState, useMemo } from 'react';
import { motion } from 'motion/react';
import { MapPin, FileText, Check, ArrowRight, Eye } from 'lucide-react';
import { BRAND_ASSETS, PROJECTS, type ProjectVenture } from '../data/properties';
import { SmartImage } from '../components/SmartImage';
import { PlotCostCalculator } from '../components/PlotCostCalculator';

interface ProjectsPageProps {
  onInspectProject: (project: ProjectVenture) => void;
  onLockQuote: (projectName: string, summary: string) => void;
}

type FilterKey = 'all' | 'HMDA' | 'DTCP_FCDA' | 'ORR Exit 12' | 'Bharat Future City';

const FILTERS: { key: FilterKey; label: string }[] = [
  { key: 'all', label: 'All Estates (4)' },
  { key: 'HMDA', label: 'HMDA Approved' },
  { key: 'DTCP_FCDA', label: 'DTCP & FCDA' },
  { key: 'ORR Exit 12', label: 'ORR Exit 12' },
  { key: 'Bharat Future City', label: 'Bharat Future City' },
];

export function ProjectsPage({ onInspectProject, onLockQuote }: ProjectsPageProps) {
  const [activeFilter, setActiveFilter] = useState<FilterKey>('all');

  const filteredProjects = useMemo(() => {
    if (activeFilter === 'all') return PROJECTS;
    if (activeFilter === 'HMDA') return PROJECTS.filter((p) => p.approvalAuthority === 'HMDA');
    if (activeFilter === 'DTCP_FCDA') {
      return PROJECTS.filter(
        (p) => p.approvalAuthority === 'DTCP' || p.approvalAuthority === 'FCDA'
      );
    }
    return PROJECTS.filter((p) => p.corridor === activeFilter);
  }, [activeFilter]);

  return (
    <div className="luxury-sapphire-band text-white">
      {/* Cinematic Royal Sapphire Banner */}
      <section className="relative overflow-hidden border-b border-[#DFB96E]/20">
        <div className="absolute inset-0">
          <SmartImage
            src={BRAND_ASSETS.twilightPromenadeAi}
            alt="Luxury twilight villa promenade representing Hyderabad gated open plot estates"
            priority
            containerClassName="w-full h-full"
            className="w-full h-full object-cover opacity-40"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#061126] via-[#0A1B3B]/85 to-[#07142B]/55" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24 space-y-5">
          <div className="text-xs font-bold tracking-wider text-[#F1D99F]">
            SGD Developers · Official Hyderabad Inventory
          </div>
          <h1 className="font-display text-[clamp(2.25rem,4vw,3.75rem)] font-semibold leading-[1.08] text-white max-w-4xl">
            HMDA, DTCP &amp; FCDA Approved Open Plots in Hyderabad
          </h1>
          <p className="text-base sm:text-lg text-slate-200 leading-relaxed max-w-3xl">
            Compare our signature residential estates across{' '}
            <strong className="font-bold text-white">HMDA approved plots in Adibatla</strong>,{' '}
            <strong className="font-bold text-white">luxury gated community plots near ORR Exit 12</strong>, and{' '}
            <strong className="font-bold text-white">plots in Bharat Future City Yacharam</strong>. Inspect original developer rate sheets and real site photography on every estate.
          </p>
        </div>
      </section>

      {/* Main Royal Sapphire Estate Catalog */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-16 space-y-12">
        {/* Interactive Filter Segmented Bar */}
        <div className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-[#DFB96E]/15">
          <div
            role="tablist"
            aria-label="Filter Hyderabad real estate ventures"
            className="inline-flex flex-wrap items-center gap-1.5 p-1.5 bg-[#0C2147]/90 border border-[#DFB96E]/25 rounded-lg"
          >
            {FILTERS.map((f) => {
              const active = activeFilter === f.key;
              return (
                <button
                  key={f.key}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveFilter(f.key)}
                  className={`px-4 py-2 text-xs font-bold rounded-md transition-all whitespace-nowrap cursor-pointer ${
                    active
                      ? 'gold-sheen-btn text-[#07142B] shadow-sm'
                      : 'text-slate-200 hover:text-[#F1D99F]'
                  }`}
                >
                  {f.label}
                </button>
              );
            })}
          </div>
          <p className="text-xs font-mono tabular-nums text-slate-300">
            Showing {filteredProjects.length} of {PROJECTS.length} Approved Estates
          </p>
        </div>

        {/* Full-Width Luxury Showcase Rows */}
        <div className="space-y-10">
          {filteredProjects.map((project, index) => (
            <motion.article
              key={project.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.12 }}
              transition={{ duration: 0.45, delay: Math.min(index * 0.06, 0.18), ease: [0.22, 1, 0.36, 1] }}
              className="sapphire-card rounded-2xl overflow-hidden grid grid-cols-1 lg:grid-cols-12 items-stretch"
            >
              <div className="lg:col-span-5 relative flex flex-col">
                <button
                  type="button"
                  onClick={() => onInspectProject(project)}
                  aria-label={`Inspect ${project.name} site gallery and official rate sheet`}
                  className="relative flex-1 min-h-[280px] w-full text-left cursor-pointer group overflow-hidden block"
                >
                  <SmartImage
                    src={project.heroImage}
                    alt={`${project.name} — ${project.targetKeyword}`}
                    priority={index === 0}
                    containerClassName="w-full h-full lg:h-full"
                    className="lg:h-full group-hover:scale-[1.04] transition-transform duration-700 ease-out"
                  />
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#07142B] via-[#07142B]/55 to-transparent p-5 flex items-center justify-between text-white">
                    <span className="text-xs font-semibold inline-flex items-center gap-1.5 text-[#F1D99F]">
                      <Eye className="h-3.5 w-3.5" />
                      View {project.galleryImages.length} Site Photos &amp; Brochure
                    </span>
                  </div>
                </button>
              </div>

              <div className="lg:col-span-7 p-6 sm:p-9 flex flex-col justify-between space-y-6">
                <div className="space-y-4">
                  <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs text-slate-300">
                    <span className="font-bold text-[#F1D99F]">
                      {project.approvalAuthority} Approved
                    </span>
                    <span aria-hidden="true">·</span>
                    <span className="font-mono tabular-nums">{project.approvalCode}</span>
                    <span aria-hidden="true">·</span>
                    <span className="font-mono tabular-nums">{project.reraNumber}</span>
                  </div>

                  <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2">
                    <div>
                      <h2 className="font-display text-2xl sm:text-3xl font-semibold text-white">
                        {project.name}
                      </h2>
                      <p className="mt-1 text-xs font-medium text-slate-200 flex items-center gap-1.5">
                        <MapPin className="h-3.5 w-3.5 text-[#DFB96E] shrink-0" />
                        {project.location}
                      </p>
                    </div>
                    <div className="sm:text-right shrink-0">
                      <div className="text-[11px] text-slate-300">Basic Price</div>
                      <div className="font-mono text-2xl sm:text-3xl font-bold tabular-nums text-[#F1D99F]">
                        ₹{project.basicPrice.toLocaleString('en-IN')}
                        <span className="text-xs font-sans font-normal text-slate-300"> / Sq.Yd</span>
                      </div>
                    </div>
                  </div>

                  <p className="text-sm leading-relaxed text-slate-200">{project.summary}</p>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-1">
                    {project.highlights.map((h) => (
                      <div key={h} className="flex items-start gap-2 text-xs text-slate-100">
                        <Check className="h-4 w-4 text-[#DFB96E] shrink-0 mt-0.5" />
                        <span>{h}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="pt-5 border-t border-[#DFB96E]/15 space-y-5">
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
                    {project.connectivity.map((c) => (
                      <div key={c.landmark}>
                        <div className="font-mono font-bold tabular-nums text-[#F1D99F]">
                          {c.time}
                        </div>
                        <div className="text-slate-300 truncate" title={c.landmark}>
                          {c.landmark}
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="flex flex-wrap items-center gap-3">
                    <button
                      type="button"
                      onClick={() =>
                        onLockQuote(
                          project.name,
                          `Booking private site visit for ${project.name} (${project.location}) — Basic Price ₹${project.basicPrice.toLocaleString('en-IN')}/Sq.Yd.`
                        )
                      }
                      className="gold-sheen-btn inline-flex items-center justify-center gap-2 px-6 py-3 text-[#07142B] text-xs font-bold rounded-md whitespace-nowrap cursor-pointer"
                    >
                      Book Private Visit
                      <ArrowRight className="h-4 w-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => onInspectProject(project)}
                      className="inline-flex items-center justify-center gap-1.5 px-5 py-3 bg-[#102652]/80 hover:bg-[#17346E] text-white border border-[#DFB96E]/30 text-xs font-semibold rounded-md transition-colors whitespace-nowrap cursor-pointer"
                    >
                      <FileText className="h-3.5 w-3.5 text-[#F1D99F]" />
                      Official Price Sheet &amp; Gallery
                    </button>
                  </div>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </section>

      {/* Warm Champagne-Pearl Marble Interlude: Comparison Table + Estimator */}
      <section className="luxury-pearl-band py-20 text-[#0A1B3B] border-t border-[#E5DCCB]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
          <div className="space-y-6" aria-labelledby="compare-heading">
            <div className="space-y-2">
              <p className="text-xs font-bold tracking-wider text-[#9C7228]">
                Direct Specification Matrix
              </p>
              <h2
                id="compare-heading"
                className="font-display text-3xl sm:text-4xl font-semibold text-[#0A1B3B]"
              >
                Compare HMDA Approved Plots in Adibatla &amp; Bharat Future City Yacharam
              </h2>
            </div>

            <div className="bg-white border border-[#E5DCCB] rounded-xl overflow-x-auto shadow-[0_14px_40px_rgba(10,27,59,0.08)]">
              <table className="w-full text-left text-sm min-w-[760px]">
                <thead className="bg-[#0A1B3B] text-[#F1D99F] text-xs">
                  <tr>
                    <th className="px-5 py-4 font-semibold">Signature Estate</th>
                    <th className="px-5 py-4 font-semibold">Location Corridor</th>
                    <th className="px-5 py-4 font-semibold">Approval &amp; RERA</th>
                    <th className="px-5 py-4 font-semibold">Road Infrastructure</th>
                    <th className="px-5 py-4 font-semibold">Bank Loan</th>
                    <th className="px-5 py-4 font-semibold text-right">Basic Price / Sq.Yd</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#EFE8DA]">
                  {PROJECTS.map((p) => (
                    <tr key={p.id} className="hover:bg-[#FBF8F1] transition-colors">
                      <td className="px-5 py-4">
                        <button
                          type="button"
                          onClick={() => onInspectProject(p)}
                          className="font-bold text-[#0A1B3B] hover:text-[#9C7228] underline underline-offset-4 decoration-[#C89B3C] cursor-pointer text-left"
                        >
                          {p.name}
                        </button>
                      </td>
                      <td className="px-5 py-4 text-slate-600">{p.location}</td>
                      <td className="px-5 py-4 font-mono text-xs tabular-nums text-[#0A1B3B]">
                        {p.approvalAuthority} · {p.reraNumber}
                      </td>
                      <td className="px-5 py-4 text-slate-600 text-xs">{p.roadWidths}</td>
                      <td className="px-5 py-4 text-slate-600 text-xs">{p.bankLoan}</td>
                      <td className="px-5 py-4 text-right font-mono font-bold tabular-nums text-[#0A1B3B]">
                        ₹{p.basicPrice.toLocaleString('en-IN')}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <PlotCostCalculator onLockQuote={onLockQuote} />
        </div>
      </section>
    </div>
  );
}
