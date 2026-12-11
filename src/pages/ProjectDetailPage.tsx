import React, { useState, useEffect, useMemo } from 'react';
import {
  ArrowLeft,
  MapPin,
  Check,
  ArrowRight,
  ZoomIn,
  ZoomOut,
  Building2,
  ShieldCheck,
  Award,
  Route,
  Maximize2,
  Compass,
  IndianRupee,
  Sparkles,
  TrainFront,
  GraduationCap,
  HeartPulse,
  Briefcase,
  FerrisWheel,
  ExternalLink,
  ChevronLeft,
  ChevronRight,
} from 'lucide-react';
import {
  ALL_PROJECTS,
  type ProjectVenture,
  type NeighbourhoodCategory,
  type ProjectHighlightCard,
} from '../data/properties';
import { SmartImage } from '../components/SmartImage';
import { ProjectSidebarForm } from '../components/ProjectSidebarForm';

interface ProjectDetailPageProps {
  project: ProjectVenture;
  onBackToProjects: () => void;
  onSelectProject: (project: ProjectVenture) => void;
  onBookVisit: (projectName: string, summary: string) => void;
}

function renderHighlightIcon(icon: ProjectHighlightCard['icon']) {
  const cls = 'h-4 w-4 text-[#9C7228] shrink-0';
  switch (icon) {
    case 'area':
      return <Building2 className={cls} />;
    case 'approval':
      return <ShieldCheck className={cls} />;
    case 'rera':
      return <Award className={cls} />;
    case 'roads':
      return <Route className={cls} />;
    case 'sizes':
      return <Maximize2 className={cls} />;
    case 'facing':
      return <Compass className={cls} />;
    case 'price':
      return <IndianRupee className={cls} />;
    case 'clubhouse':
      return <Sparkles className={cls} />;
  }
}

function renderNeighbourhoodIcon(category: NeighbourhoodCategory) {
  const cls = 'h-4 w-4 text-[#9C7228] shrink-0';
  switch (category) {
    case 'Transport':
      return <TrainFront className={cls} />;
    case 'Education':
      return <GraduationCap className={cls} />;
    case 'Healthcare':
      return <HeartPulse className={cls} />;
    case 'Workplaces':
      return <Briefcase className={cls} />;
    case 'Entertainment':
      return <FerrisWheel className={cls} />;
  }
}

export function ProjectDetailPage({
  project,
  onBackToProjects,
  onSelectProject,
}: ProjectDetailPageProps) {
  const [selectedImageIdx, setSelectedImageIdx] = useState(0);
  const [floorPlanZoomed, setFloorPlanZoomed] = useState(false);
  const [neighbourhoodFilter, setNeighbourhoodFilter] = useState<'All' | NeighbourhoodCategory>('All');

  useEffect(() => {
    setSelectedImageIdx(0);
    setFloorPlanZoomed(false);
    setNeighbourhoodFilter('All');
  }, [project.id]);

  const availableNeighbourhoodCategories = useMemo(() => {
    const order: NeighbourhoodCategory[] = [
      'Transport',
      'Education',
      'Healthcare',
      'Workplaces',
      'Entertainment',
    ];
    return order.filter((cat) => project.neighbourhood.some((n) => n.category === cat));
  }, [project]);

  const filteredNeighbourhood = useMemo(() => {
    if (neighbourhoodFilter === 'All') return project.neighbourhood;
    return project.neighbourhood.filter((n) => n.category === neighbourhoodFilter);
  }, [project, neighbourhoodFilter]);

  const relatedProjects = useMemo(() => {
    const others = ALL_PROJECTS.filter((p) => p.id !== project.id);
    const preferred = [
      ...others.filter((p) => p.category === project.category),
      ...others.filter((p) => p.category !== project.category && p.corridor === project.corridor),
      ...others.filter((p) => p.category !== project.category && p.corridor !== project.corridor),
    ];
    return preferred.slice(0, 3);
  }, [project]);

  const totalGallery = project.galleryImages.length;
  const mapEmbedUrl = `https://maps.google.com/maps?q=${encodeURIComponent(project.mapQuery)}&t=&z=14&ie=UTF8&iwloc=&output=embed`;
  const mapDirectUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(project.mapQuery)}`;

  return (
    <div className="bg-[#FAF7F0] text-[#0E2754]">
      {/* Main 2-Column Editorial Luxury Ivory & Gold Property Page */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 sm:pt-12 pb-16 sm:pb-24">
        {/* Back Breadcrumb */}
        <div className="mb-6">
          <button
            type="button"
            onClick={onBackToProjects}
            className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-slate-600 hover:text-[#0E2754] transition-colors cursor-pointer"
          >
            <ArrowLeft className="h-4 w-4 text-[#9C7228]" />
            Back to projects
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* LEFT MAIN CONTENT COLUMN (8 COLS) */}
          <div className="lg:col-span-8 space-y-10 sm:space-y-12">
            {/* Title, Badges, Location & Price Header */}
            <header className="space-y-3.5">
              <div className="flex flex-wrap items-center gap-2 text-xs font-bold">
                <span className="px-3 py-1 rounded-md bg-[#0B1F42] text-[#F4DFAA]">
                  {project.category}
                </span>
                <span className="px-3 py-1 rounded-md bg-[#F3E9D2] text-[#8B621B] border border-[#E3CFA0]">
                  {project.status}
                </span>
                <span className="font-mono text-slate-500 font-medium text-[11px]">
                  {project.approvalAuthority} · {project.reraNumber}
                </span>
              </div>

              <h1 className="font-display text-[clamp(2.25rem,4.5vw,3.75rem)] font-semibold leading-[1.08] text-[#0B1F42]">
                {project.name}
              </h1>

              <p className="text-sm sm:text-base text-slate-600 flex items-center gap-2">
                <MapPin className="h-4 w-4 text-[#B5852A] shrink-0" />
                <span>{project.location}</span>
              </p>

              <div className="pt-1 font-mono text-2xl sm:text-3xl font-bold tabular-nums text-[#0B1F42]">
                {project.priceDisplay}{' '}
                <span className="text-sm font-sans font-normal text-slate-500">
                  {project.priceUnitLabel}
                </span>
              </div>
            </header>

            {/* Primary Photo Carousel & Thumbnail Strip */}
            <section aria-label={`${project.name} photo gallery`} className="space-y-3.5">
              <div className="relative rounded-2xl overflow-hidden border border-[#E6DCC7] bg-white shadow-[0_18px_46px_rgba(11,31,66,0.1)]">
                <SmartImage
                  src={project.galleryImages[selectedImageIdx]?.src || project.heroImage}
                  alt={project.galleryImages[selectedImageIdx]?.alt || project.name}
                  aspectClass="aspect-[16/10]"
                  priority
                />
                {totalGallery > 1 && (
                  <>
                    <button
                      type="button"
                      onClick={() =>
                        setSelectedImageIdx((prev) => (prev - 1 + totalGallery) % totalGallery)
                      }
                      aria-label="Previous project image"
                      className="absolute left-3 top-1/2 -translate-y-1/2 h-10 w-10 rounded-full bg-white/90 hover:bg-white border border-[#E6DCC7] text-[#0B1F42] shadow-md flex items-center justify-center transition-colors cursor-pointer"
                    >
                      <ChevronLeft className="h-5 w-5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => setSelectedImageIdx((prev) => (prev + 1) % totalGallery)}
                      aria-label="Next project image"
                      className="absolute right-3 top-1/2 -translate-y-1/2 h-10 w-10 rounded-full bg-white/90 hover:bg-white border border-[#E6DCC7] text-[#0B1F42] shadow-md flex items-center justify-center transition-colors cursor-pointer"
                    >
                      <ChevronRight className="h-5 w-5" />
                    </button>
                  </>
                )}
              </div>

              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs text-slate-600">
                <span>{project.galleryImages[selectedImageIdx]?.caption}</span>
                <span className="font-mono tabular-nums font-semibold text-[#9C7228]">
                  {selectedImageIdx + 1} / {totalGallery}
                </span>
              </div>

              <div className="grid grid-cols-3 sm:grid-cols-4 gap-3">
                {project.galleryImages.map((img, idx) => (
                  <button
                    key={`${img.src}-${idx}`}
                    type="button"
                    onClick={() => setSelectedImageIdx(idx)}
                    className={`rounded-xl overflow-hidden border-2 transition-all cursor-pointer bg-white ${
                      idx === selectedImageIdx
                        ? 'border-[#C89B3C] opacity-100 shadow-sm'
                        : 'border-[#E6DCC7] opacity-70 hover:opacity-100'
                    }`}
                  >
                    <SmartImage src={img.src} alt={img.alt} aspectClass="aspect-[4/3]" />
                  </button>
                ))}
              </div>
            </section>

            {/* Overview */}
            <section aria-labelledby="overview-heading" className="space-y-4">
              <h2
                id="overview-heading"
                className="font-display text-2xl sm:text-3xl font-semibold text-[#0B1F42]"
              >
                Overview
              </h2>
              <div className="space-y-4 text-sm sm:text-base leading-relaxed text-slate-700">
                {project.overviewParagraphs.map((para, idx) => (
                  <p key={idx}>{para}</p>
                ))}
              </div>
            </section>

            {/* Project Highlights */}
            <section aria-labelledby="highlights-heading" className="space-y-5">
              <div>
                <p className="text-xs font-bold tracking-wider text-[#9C7228] uppercase">
                  Why This Project
                </p>
                <h2
                  id="highlights-heading"
                  className="font-display text-2xl sm:text-3xl font-semibold text-[#0B1F42] mt-1"
                >
                  Project Highlights
                </h2>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {project.highlightCards.map((card) => (
                  <div
                    key={card.title}
                    className="bg-white border border-[#E6DCC7] hover:border-[#C89B3C] rounded-xl p-5 space-y-2.5 shadow-[0_6px_22px_rgba(11,31,66,0.04)] transition-colors"
                  >
                    <div className="h-9 w-9 rounded-lg bg-[#FAF4E6] border border-[#E6D5AF] flex items-center justify-center">
                      {renderHighlightIcon(card.icon)}
                    </div>
                    <h3 className="text-sm font-bold text-[#0B1F42] leading-snug">{card.title}</h3>
                    <p className="text-xs text-slate-600 leading-relaxed">{card.detail}</p>
                  </div>
                ))}
              </div>
            </section>

            {/* Floor Plans Section (Supports single site layout or multiple villa floor plans) */}
            {((project.floorPlans && project.floorPlans.length > 0) || project.floorPlanImage) && (
              <section
                id="section-floor-plans"
                aria-labelledby="floor-plans-heading"
                className="space-y-4 scroll-mt-24"
              >
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <p className="text-xs font-bold tracking-wider text-[#9C7228] uppercase">
                      Layouts &amp; Blueprints
                    </p>
                    <h2
                      id="floor-plans-heading"
                      className="font-display text-2xl sm:text-3xl font-semibold text-[#0B1F42] mt-1"
                    >
                      Floor Plans
                    </h2>
                  </div>
                  <button
                    type="button"
                    onClick={() => setFloorPlanZoomed((z) => !z)}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-white hover:bg-[#FAF4E6] border border-[#E6DCC7] text-xs font-bold text-[#0B1F42] transition-colors cursor-pointer"
                  >
                    {floorPlanZoomed ? (
                      <>
                        <ZoomOut className="h-3.5 w-3.5 text-[#9C7228]" />
                        Fit Layout
                      </>
                    ) : (
                      <>
                        <ZoomIn className="h-3.5 w-3.5 text-[#9C7228]" />
                        Expand Full View
                      </>
                    )}
                  </button>
                </div>

                {(() => {
                  const plans =
                    project.floorPlans && project.floorPlans.length > 0
                      ? project.floorPlans
                      : project.floorPlanImage
                        ? [
                            {
                              src: project.floorPlanImage,
                              label: project.floorPlanLabel || `${project.name} Floor Plan`,
                            },
                          ]
                        : [];
                  return (
                    <div
                      className={`grid gap-5 ${
                        plans.length > 1 && !floorPlanZoomed
                          ? 'grid-cols-1 md:grid-cols-2'
                          : 'grid-cols-1'
                      }`}
                    >
                      {plans.map((plan) => (
                        <div
                          key={plan.src}
                          onClick={() => setFloorPlanZoomed((z) => !z)}
                          role="button"
                          tabIndex={0}
                          onKeyDown={(e) => {
                            if (e.key === 'Enter' || e.key === ' ') {
                              e.preventDefault();
                              setFloorPlanZoomed((z) => !z);
                            }
                          }}
                          title={floorPlanZoomed ? 'Click to fit view' : 'Click to expand floor plan'}
                          className="bg-white rounded-2xl border border-[#E6DCC7] hover:border-[#C89B3C] p-4 sm:p-5 overflow-auto shadow-[0_10px_28px_rgba(11,31,66,0.06)] transition-colors cursor-pointer"
                        >
                          <img
                            src={plan.src}
                            alt={plan.label}
                            referrerPolicy="no-referrer"
                            className={`mx-auto object-contain transition-all duration-300 ${
                              floorPlanZoomed ? 'w-full max-w-4xl' : 'max-h-[340px] w-full'
                            }`}
                          />
                          {plan.label && (
                            <p className="mt-3 text-center text-xs font-semibold text-slate-600">
                              {plan.label}
                            </p>
                          )}
                        </div>
                      ))}
                    </div>
                  );
                })()}
              </section>
            )}

            {/* Specifications */}
            <section aria-labelledby="specs-heading" className="space-y-4">
              <h2
                id="specs-heading"
                className="font-display text-2xl sm:text-3xl font-semibold text-[#0B1F42]"
              >
                Specifications
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 bg-white border border-[#E6DCC7] rounded-2xl p-6 sm:p-7 shadow-[0_8px_26px_rgba(11,31,66,0.05)]">
                {project.specifications.map((spec) => (
                  <div key={spec.label} className="space-y-1">
                    <div className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-[#9C7228]">
                      <Check className="h-3.5 w-3.5 shrink-0" />
                      <span>{spec.label}</span>
                    </div>
                    <p className="text-sm font-semibold text-[#0B1F42] pl-5">{spec.value}</p>
                  </div>
                ))}
              </div>
            </section>

            {/* Amenities */}
            <section aria-labelledby="amenities-heading" className="space-y-4">
              <h2
                id="amenities-heading"
                className="font-display text-2xl sm:text-3xl font-semibold text-[#0B1F42]"
              >
                Amenities
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5 bg-white border border-[#E6DCC7] rounded-2xl p-6 sm:p-7 shadow-[0_8px_26px_rgba(11,31,66,0.05)]">
                {project.amenities.map((amenity) => (
                  <div key={amenity} className="flex items-start gap-2.5 text-sm text-slate-700">
                    <Check className="h-4 w-4 text-[#B5852A] shrink-0 mt-0.5" />
                    <span>{amenity}</span>
                  </div>
                ))}
              </div>
            </section>

            {/* Published Extra Charges Schedule (Clean Table Only — No Scanned Flyer Image) */}
            {project.extraCharges.length > 0 && (
              <section aria-labelledby="pricing-sheet-heading" className="space-y-4">
                <div>
                  <p className="text-xs font-bold tracking-wider text-[#9C7228] uppercase">
                    Transparent Developer Schedule
                  </p>
                  <h2
                    id="pricing-sheet-heading"
                    className="font-display text-2xl sm:text-3xl font-semibold text-[#0B1F42] mt-1"
                  >
                    Facing &amp; Road Extra Charges
                  </h2>
                </div>

                <div className="bg-white border border-[#E6DCC7] rounded-2xl overflow-hidden shadow-[0_8px_26px_rgba(11,31,66,0.05)]">
                  <div className="px-5 py-3.5 bg-[#0B1F42] text-white flex items-center justify-between">
                    <span className="text-xs font-bold">Published Extra Charges</span>
                    <span className="font-mono text-xs tabular-nums text-[#F4DFAA]">
                      Base: ₹{project.basicPrice.toLocaleString('en-IN')}/Sq.Yd
                    </span>
                  </div>
                  <table className="w-full text-sm">
                    <tbody className="divide-y divide-[#EFE7D8]">
                      {project.extraCharges.map((charge) => (
                        <tr key={charge.label} className="hover:bg-[#FAF7F0]">
                          <td className="px-5 py-3 text-[#0B1F42] font-medium">{charge.label}</td>
                          <td className="px-5 py-3 text-right font-mono font-semibold tabular-nums text-[#9C7228]">
                            +₹{charge.amount.toLocaleString('en-IN')}{' '}
                            <span className="text-xs font-sans font-normal text-slate-500">
                              {charge.unit}
                            </span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                  {project.note && (
                    <p className="px-5 py-3 bg-[#FAF4E6] text-xs font-semibold text-[#8B621B] border-t border-[#E6DCC7]">
                      Note: {project.note}
                    </p>
                  )}
                </div>
              </section>
            )}

            {/* Neighbourhood: Location & Connectivity */}
            <section aria-labelledby="neighbourhood-heading" className="space-y-5">
              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
                <div>
                  <p className="text-xs font-bold tracking-wider text-[#9C7228] uppercase">
                    Neighbourhood
                  </p>
                  <h2
                    id="neighbourhood-heading"
                    className="font-display text-2xl sm:text-3xl font-semibold text-[#0B1F42] mt-1"
                  >
                    Location &amp; Connectivity
                  </h2>
                  <p className="text-xs text-slate-600 mt-1">
                    What&apos;s close to {project.location}.
                  </p>
                </div>

                <div
                  role="tablist"
                  aria-label="Filter nearby landmarks by category"
                  className="inline-flex flex-wrap items-center gap-1.5"
                >
                  {(['All', ...availableNeighbourhoodCategories] as const).map((cat) => {
                    const active = neighbourhoodFilter === cat;
                    return (
                      <button
                        key={cat}
                        type="button"
                        role="tab"
                        aria-selected={active}
                        onClick={() => setNeighbourhoodFilter(cat)}
                        className={`px-3 py-1.5 text-xs font-bold rounded-md border transition-colors cursor-pointer ${
                          active
                            ? 'bg-[#0B1F42] text-[#F4DFAA] border-[#0B1F42]'
                            : 'bg-white text-slate-700 border-[#E6DCC7] hover:border-[#C89B3C]'
                        }`}
                      >
                        {cat}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                {filteredNeighbourhood.map((item) => (
                  <div
                    key={`${item.landmark}-${item.distance}`}
                    className="flex items-center justify-between gap-3 bg-white border border-[#E6DCC7] rounded-xl px-4 py-3.5 shadow-[0_4px_14px_rgba(11,31,66,0.04)]"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <div className="h-9 w-9 rounded-lg bg-[#FAF4E6] border border-[#E6D5AF] flex items-center justify-center shrink-0">
                        {renderNeighbourhoodIcon(item.category)}
                      </div>
                      <div className="min-w-0">
                        <div className="text-sm font-semibold text-[#0B1F42] truncate">
                          {item.landmark}
                        </div>
                        <div className="text-[11px] text-slate-500">{item.category}</div>
                      </div>
                    </div>
                    <span className="px-2.5 py-1 rounded-md bg-[#0B1F42] font-mono text-xs font-bold tabular-nums text-[#F4DFAA] shrink-0">
                      {item.distance}
                    </span>
                  </div>
                ))}
              </div>
            </section>

            {/* On the Map (Embedded Google Maps) */}
            <section aria-labelledby="map-heading" className="space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <h2
                    id="map-heading"
                    className="font-display text-2xl sm:text-3xl font-semibold text-[#0B1F42]"
                  >
                    On the Map
                  </h2>
                  <p className="text-xs text-slate-600 mt-0.5">{project.location}</p>
                </div>
                <a
                  href={mapDirectUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-white hover:bg-[#FAF4E6] border border-[#E6DCC7] text-xs font-bold text-[#0B1F42] transition-colors"
                >
                  Open in Google Maps
                  <ExternalLink className="h-3.5 w-3.5 text-[#9C7228]" />
                </a>
              </div>
              <div className="rounded-2xl overflow-hidden border border-[#E6DCC7] bg-white aspect-[16/10] sm:aspect-[16/9] shadow-[0_12px_34px_rgba(11,31,66,0.08)]">
                <iframe
                  title={`Google Map location for ${project.name} in ${project.location}`}
                  src={mapEmbedUrl}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="w-full h-full border-0"
                  allowFullScreen
                />
              </div>
            </section>
          </div>

          {/* RIGHT STICKY CLEAN ENQUIRE / SITE VISIT SIDEBAR (4 COLS) */}
          <aside
            id="section-enquiry-sidebar"
            className="lg:col-span-4 lg:sticky lg:top-24 scroll-mt-24"
          >
            <ProjectSidebarForm project={project} />
          </aside>
        </div>
      </div>

      {/* RELATED PROJECTS BAND (WARM CHAMPAGNE-STONE ACCENT) */}
      {relatedProjects.length > 0 && (
        <section
          aria-labelledby="related-heading"
          className="bg-[#F3ECE0] py-16 sm:py-20 text-[#0B1F42] border-t border-[#E6DCC7]"
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
              <div>
                <p className="text-xs font-bold tracking-wider text-[#9C7228]">
                  Continue Exploring
                </p>
                <h2
                  id="related-heading"
                  className="font-display text-3xl sm:text-4xl font-semibold text-[#0B1F42] mt-1"
                >
                  Related Projects
                </h2>
              </div>
              <button
                type="button"
                onClick={onBackToProjects}
                className="inline-flex items-center gap-1.5 text-xs font-bold text-[#0B1F42] hover:text-[#9C7228] transition-colors self-start sm:self-auto cursor-pointer"
              >
                View All 10 Projects
                <ArrowRight className="h-3.5 w-3.5 text-[#C89B3C]" />
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {relatedProjects.map((rel) => (
                <article
                  key={rel.id}
                  className="group bg-white border border-[#E6DCC7] hover:border-[#C89B3C] rounded-2xl overflow-hidden flex flex-col shadow-[0_8px_24px_rgba(11,31,66,0.06)] transition-all"
                >
                  <button
                    type="button"
                    onClick={() => onSelectProject(rel)}
                    className="relative w-full text-left overflow-hidden block cursor-pointer"
                  >
                    <SmartImage
                      src={rel.heroImage}
                      alt={`${rel.name} — ${rel.location}`}
                      aspectClass="aspect-[16/10]"
                      className="group-hover:scale-[1.04] transition-transform duration-500"
                    />
                    <span className="absolute top-3 left-3 px-2.5 py-0.5 rounded bg-[#0B1F42]/92 text-[10px] font-bold text-[#F4DFAA] border border-[#E5C170]/40">
                      {rel.status}
                    </span>
                  </button>

                  <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                    <div className="space-y-1.5">
                      <div className="text-[10px] font-bold uppercase tracking-wider text-[#9C7228]">
                        {rel.category}
                      </div>
                      <h3 className="font-display text-2xl font-semibold text-[#0B1F42] group-hover:text-[#9C7228] transition-colors">
                        {rel.name}
                      </h3>
                      <p className="text-xs text-slate-600 flex items-start gap-1.5">
                        <MapPin className="h-3.5 w-3.5 text-[#C89B3C] shrink-0 mt-0.5" />
                        <span>{rel.location}</span>
                      </p>
                      <div className="pt-1 font-mono text-base font-bold tabular-nums text-[#0B1F42]">
                        {rel.priceDisplay}{' '}
                        <span className="text-xs font-sans font-normal text-slate-500">
                          {rel.priceUnitLabel}
                        </span>
                      </div>
                    </div>

                    <div className="pt-3 border-t border-[#EFE7D8] flex items-center justify-between gap-2">
                      <button
                        type="button"
                        onClick={() => onSelectProject(rel)}
                        className="inline-flex items-center gap-1.5 text-xs font-bold text-[#9C7228] hover:text-[#0B1F42] transition-colors cursor-pointer"
                      >
                        View Details
                        <ArrowRight className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
