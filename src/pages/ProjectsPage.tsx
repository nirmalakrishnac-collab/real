import React, { useState, useMemo } from 'react';
import { motion } from 'motion/react';
import { MapPin, Check, ArrowRight, Eye, Search, X } from 'lucide-react';
import {
  BRAND_ASSETS,
  PROJECTS,
  ALL_PROJECTS,
  type ProjectVenture,
  type PropertyCategory,
} from '../data/properties';
import { SmartImage } from '../components/SmartImage';
import { PlotCostCalculator } from '../components/PlotCostCalculator';

interface ProjectsPageProps {
  onInspectProject: (project: ProjectVenture) => void;
  onLockQuote: (projectName: string, summary: string) => void;
}

type CategoryFilter = 'All' | PropertyCategory;

const CATEGORY_TABS: CategoryFilter[] = [
  'All',
  'Open Plots',
  'Villas',
  'High-Rise Apartments',
  'Commercial Spaces',
];

export function ProjectsPage({ onInspectProject, onLockQuote }: ProjectsPageProps) {
  const [activeCategory, setActiveCategory] = useState<CategoryFilter>('All');
  const [searchQuery, setSearchQuery] = useState('');

  const categoryCounts = useMemo(() => {
    const counts: Record<CategoryFilter, number> = {
      All: ALL_PROJECTS.length,
      'Open Plots': 0,
      Villas: 0,
      'High-Rise Apartments': 0,
      'Commercial Spaces': 0,
    };
    ALL_PROJECTS.forEach((p) => {
      counts[p.category] += 1;
    });
    return counts;
  }, []);

  const filteredProjects = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return ALL_PROJECTS.filter((p) => {
      const matchesCategory = activeCategory === 'All' || p.category === activeCategory;
      if (!matchesCategory) return false;
      if (!q) return true;
      return (
        p.name.toLowerCase().includes(q) ||
        p.location.toLowerCase().includes(q) ||
        p.corridor.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        p.approvalAuthority.toLowerCase().includes(q) ||
        p.reraNumber.toLowerCase().includes(q)
      );
    });
  }, [activeCategory, searchQuery]);

  return (
    <div className="luxury-sapphire-band text-white">
      {/* Cinematic Royal Sapphire Banner with Live Project & Location Search */}
      <section className="relative overflow-hidden border-b border-[#E5C170]/25">
        <div className="absolute inset-0">
          <SmartImage
            src={BRAND_ASSETS.twilightPromenadeAi}
            alt="Luxury twilight villa promenade representing Hyderabad open plots, villas, apartments and commercial spaces"
            priority
            containerClassName="w-full h-full"
            className="w-full h-full object-cover opacity-35"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#081630] via-[#0B1F42]/88 to-[#0B1F42]/60" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20 space-y-6">
          <div className="text-xs font-bold tracking-wider text-[#F4DFAA]">
            Our Projects · Hyderabad Verified Portfolio
          </div>
          <h1 className="font-display text-[clamp(2.25rem,4vw,3.75rem)] font-semibold leading-[1.08] text-white max-w-4xl">
            All Projects — Open Plots, Villas, Apartments &amp; Commercial Spaces
          </h1>
          <p className="text-sm sm:text-lg text-slate-200 leading-relaxed max-w-3xl">
            Explore our complete Hyderabad catalog—featuring{' '}
            <strong className="font-bold text-white">HMDA approved plots in Adibatla</strong> (Chinthapallyguda &amp; Ramdaspally),{' '}
            <strong className="font-bold text-white">plots in Bharat Future City Yacharam</strong> (Kothapalli &amp; Medipally), plus curated ready-to-move villas, high-rise apartments, and commercial destinations across Bachupally, Kollur, Patancheru &amp; ORR Exit 12.
          </p>

          {/* Search by project name or location */}
          <div className="max-w-xl pt-1">
            <div className="relative flex items-center">
              <Search className="h-4 w-4 text-[#F4DFAA] absolute left-4 pointer-events-none" />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search by project name or location (e.g. Adibatla, Yacharam, Bachupally, Kollur)..."
                aria-label="Search by project name or location"
                className="w-full pl-11 pr-10 py-3.5 rounded-xl bg-[#0A1D3E]/95 border border-[#E5C170]/35 text-sm text-white placeholder:text-slate-400 focus:border-[#F4DFAA] focus:bg-[#0E2754] transition-colors"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  aria-label="Clear search"
                  className="absolute right-3 p-1 text-slate-300 hover:text-white cursor-pointer"
                >
                  <X className="h-4 w-4" />
                </button>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Main Royal Sapphire Portfolio Catalog */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 space-y-10">
        {/* Category Filter Tabs */}
        <div className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-[#E5C170]/20">
          <div
            role="tablist"
            aria-label="Filter Hyderabad properties by category"
            className="inline-flex flex-wrap items-center gap-1.5 p-1.5 bg-[#0C2147]/90 border border-[#E5C170]/25 rounded-xl"
          >
            {CATEGORY_TABS.map((cat) => {
              const active = activeCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveCategory(cat)}
                  className={`px-4 py-2 text-xs font-bold rounded-lg transition-all whitespace-nowrap cursor-pointer ${
                    active
                      ? 'gold-sheen-btn text-[#081630] shadow-sm'
                      : 'text-slate-200 hover:text-[#F4DFAA]'
                  }`}
                >
                  {cat} ({categoryCounts[cat]})
                </button>
              );
            })}
          </div>
          <p className="text-xs font-mono tabular-nums text-slate-200">
            <strong className="text-[#F4DFAA]">{filteredProjects.length}</strong>{' '}
            {filteredProjects.length === 1 ? 'project' : 'projects'} found
          </p>
        </div>

        {/* Empty Search State */}
        {filteredProjects.length === 0 ? (
          <div className="sapphire-card rounded-2xl p-10 text-center space-y-4">
            <p className="font-display text-2xl text-white">No matching Hyderabad projects found</p>
            <p className="text-sm text-slate-300">
              Try clearing your search or switching back to All Projects to view all 10 verified listings.
            </p>
            <button
              type="button"
              onClick={() => {
                setActiveCategory('All');
                setSearchQuery('');
              }}
              className="gold-sheen-btn px-6 py-2.5 text-xs font-bold text-[#081630] rounded-lg cursor-pointer"
            >
              Show All Projects
            </button>
          </div>
        ) : (
          /* Luxury Responsive Portfolio Grid */
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-7">
            {filteredProjects.map((project, index) => (
              <motion.article
                key={project.id}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.08 }}
                transition={{
                  duration: 0.4,
                  delay: Math.min(index * 0.04, 0.16),
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="group sapphire-card rounded-2xl overflow-hidden flex flex-col"
              >
                <button
                  type="button"
                  onClick={() => onInspectProject(project)}
                  aria-label={`Inspect ${project.name} full details, location map and brochure`}
                  className="relative w-full text-left cursor-pointer overflow-hidden block"
                >
                  <SmartImage
                    src={project.heroImage}
                    alt={`${project.name} — ${project.location}`}
                    aspectClass="aspect-[16/10]"
                    priority={index < 3}
                    className="group-hover:scale-[1.04] transition-transform duration-600 ease-out"
                  />
                  <div className="absolute top-3 left-3 flex items-center gap-1.5">
                    <span className="px-2.5 py-1 rounded-md bg-[#081630]/92 border border-[#E5C170]/45 text-[11px] font-bold text-[#F4DFAA] backdrop-blur-sm">
                      {project.status}
                    </span>
                  </div>
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#081630] via-[#081630]/55 to-transparent px-4 py-3 flex items-center justify-between text-white">
                    <span className="text-[11px] font-semibold inline-flex items-center gap-1.5 text-[#F4DFAA]">
                      <Eye className="h-3.5 w-3.5" />
                      Details, Amenities &amp; Google Map
                    </span>
                    <span className="font-mono text-[11px] font-bold text-white">
                      {project.approvalAuthority}
                    </span>
                  </div>
                </button>

                <div className="p-5 sm:p-6 flex-1 flex flex-col justify-between space-y-5">
                  <div className="space-y-3">
                    <div className="flex items-center justify-between gap-2 text-[11px]">
                      <span className="font-bold uppercase tracking-wider text-[#F4DFAA]">
                        {project.category}
                      </span>
                      <span className="font-mono text-slate-300 truncate">{project.reraNumber}</span>
                    </div>

                    <div>
                      <h2 className="font-display text-2xl font-semibold text-white group-hover:text-[#F4DFAA] transition-colors">
                        {project.name}
                      </h2>
                      <p className="mt-1 text-xs text-slate-200 flex items-start gap-1.5">
                        <MapPin className="h-3.5 w-3.5 text-[#E5C170] shrink-0 mt-0.5" />
                        <span>{project.location}</span>
                      </p>
                    </div>

                    <div className="font-mono text-xl font-bold tabular-nums text-[#F4DFAA]">
                      {project.priceDisplay}{' '}
                      <span className="text-xs font-sans font-normal text-slate-300">
                        {project.priceUnitLabel}
                      </span>
                    </div>

                    <div className="space-y-1.5 pt-1 text-xs text-slate-200">
                      <div className="flex items-start gap-1.5">
                        <Check className="h-3.5 w-3.5 text-[#E5C170] shrink-0 mt-0.5" />
                        <span>
                          {project.totalArea} · {project.totalUnits}
                        </span>
                      </div>
                      <div className="flex items-start gap-1.5">
                        <Check className="h-3.5 w-3.5 text-[#E5C170] shrink-0 mt-0.5" />
                        <span className="line-clamp-1">{project.plotSizes}</span>
                      </div>
                    </div>
                  </div>

                  <div className="pt-4 border-t border-[#E5C170]/20 flex items-center justify-between gap-2.5">
                    <button
                      type="button"
                      onClick={() => onInspectProject(project)}
                      className="inline-flex items-center gap-1.5 min-h-[40px] text-xs font-bold text-[#F4DFAA] hover:text-white transition-colors whitespace-nowrap cursor-pointer"
                    >
                      View Details
                      <ArrowRight className="h-3.5 w-3.5" />
                    </button>

                    <button
                      type="button"
                      onClick={() =>
                        onLockQuote(
                          project.name,
                          `Booking a private site visit for ${project.name} (${project.location}) — ${project.priceDisplay} ${project.priceUnitLabel}.`
                        )
                      }
                      className="gold-sheen-btn inline-flex items-center gap-1.5 px-3.5 py-2 text-[#081630] text-xs font-bold rounded-lg transition-all whitespace-nowrap cursor-pointer"
                    >
                      Book Visit
                    </button>
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        )}
      </section>

      {/* Warm Champagne-Pearl Marble Interlude: Open Plots Comparison Table + Plot Estimator */}
      <section className="luxury-pearl-band py-16 sm:py-20 text-[#0E2754] border-t border-[#E6DCC7]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
          <div className="space-y-6" aria-labelledby="compare-heading">
            <div className="space-y-2">
              <p className="text-xs font-bold tracking-wider text-[#9C7228]">
                Direct SGD Developers Open Plots Matrix
              </p>
              <h2
                id="compare-heading"
                className="font-display text-3xl sm:text-4xl font-semibold text-[#0E2754]"
              >
                Compare HMDA Approved Plots in Adibatla &amp; Bharat Future City Yacharam
              </h2>
            </div>

            <div className="bg-white border border-[#E6DCC7] rounded-xl overflow-x-auto shadow-[0_14px_40px_rgba(11,31,66,0.08)]">
              <table className="w-full text-left text-sm min-w-[780px]">
                <thead className="bg-[#0B1F42] text-[#F4DFAA] text-xs">
                  <tr>
                    <th className="px-5 py-4 font-semibold">Signature Estate</th>
                    <th className="px-5 py-4 font-semibold">Exact Location</th>
                    <th className="px-5 py-4 font-semibold">Approval &amp; RERA</th>
                    <th className="px-5 py-4 font-semibold">Scale &amp; Plot Sizes</th>
                    <th className="px-5 py-4 font-semibold">Bank Loan</th>
                    <th className="px-5 py-4 font-semibold text-right">Basic Price / Sq.Yd</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#EFE7D8]">
                  {PROJECTS.map((p) => (
                    <tr key={p.id} className="hover:bg-[#FDFBF6] transition-colors">
                      <td className="px-5 py-4">
                        <button
                          type="button"
                          onClick={() => onInspectProject(p)}
                          className="font-bold text-[#0E2754] hover:text-[#9C7228] underline underline-offset-4 decoration-[#C89B3C] cursor-pointer text-left"
                        >
                          {p.name}
                        </button>
                      </td>
                      <td className="px-5 py-4 text-slate-600 text-xs">{p.location}</td>
                      <td className="px-5 py-4 font-mono text-xs tabular-nums text-[#0E2754]">
                        {p.approvalAuthority} · {p.reraNumber}
                      </td>
                      <td className="px-5 py-4 text-slate-600 text-xs">
                        {p.totalArea} · {p.plotSizes}
                      </td>
                      <td className="px-5 py-4 text-slate-600 text-xs">{p.bankLoan}</td>
                      <td className="px-5 py-4 text-right font-mono font-bold tabular-nums text-[#0E2754]">
                        ₹{p.basicPrice.toLocaleString('en-IN')}*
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
