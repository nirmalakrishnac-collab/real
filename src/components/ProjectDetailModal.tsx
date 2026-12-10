import React, { useState, useEffect } from 'react';
import { X, MapPin, Check, FileText, Images, ArrowRight, ZoomIn, ZoomOut } from 'lucide-react';
import type { ProjectVenture } from '../data/properties';
import { SmartImage } from './SmartImage';

interface ProjectDetailModalProps {
  project: ProjectVenture | null;
  onClose: () => void;
  onBookVisit: (projectName: string, summary: string) => void;
}

export function ProjectDetailModal({ project, onClose, onBookVisit }: ProjectDetailModalProps) {
  const [activeTab, setActiveTab] = useState<'gallery' | 'brochure' | 'pricing'>('gallery');
  const [selectedImageIdx, setSelectedImageIdx] = useState(0);
  const [brochureZoomed, setBrochureZoomed] = useState(false);

  useEffect(() => {
    setActiveTab('gallery');
    setSelectedImageIdx(0);
    setBrochureZoomed(false);
  }, [project?.id]);

  // Lock background page scroll while modal is open and support Escape key
  useEffect(() => {
    if (!project) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-project-title"
      className="fixed inset-0 z-[80] flex items-center justify-center bg-[#040B1A]/90 backdrop-blur-md p-4 sm:p-6 overflow-y-auto"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-5xl max-h-[90vh] overflow-y-auto bg-gradient-to-b from-[#0E234A] to-[#07142B] text-white rounded-2xl border border-[#DFB96E]/40 shadow-[0_30px_90px_rgba(0,0,0,0.75)]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Sticky Top Header */}
        <div className="sticky top-0 z-10 flex items-center justify-between gap-4 bg-[#0A1B3B]/95 backdrop-blur px-6 py-4 border-b border-[#DFB96E]/20">
          <div className="min-w-0">
            <p className="text-xs text-[#F1D99F] truncate font-mono tabular-nums">
              {project.approvalAuthority} Approved · {project.reraNumber} · {project.corridor}
            </p>
            <h2
              id="modal-project-title"
              className="font-display text-2xl sm:text-3xl font-semibold text-white truncate"
            >
              {project.name}
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close project details"
            className="h-10 w-10 rounded-md border border-white/20 flex items-center justify-center text-white hover:bg-white/10 transition-colors shrink-0 cursor-pointer"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="p-6 sm:p-8 space-y-8">
          {/* View Tabs + Price */}
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="inline-flex flex-wrap items-center gap-1 p-1 bg-[#07142B] border border-[#DFB96E]/25 rounded-lg">
              <button
                type="button"
                onClick={() => setActiveTab('gallery')}
                className={`inline-flex items-center gap-1.5 px-4 py-2 text-xs font-bold rounded-md transition-colors whitespace-nowrap cursor-pointer ${
                  activeTab === 'gallery'
                    ? 'bg-[#DFB96E] text-[#061126]'
                    : 'text-slate-200 hover:text-white'
                }`}
              >
                <Images className="h-3.5 w-3.5" />
                Site &amp; Drone Gallery
              </button>
              <button
                type="button"
                onClick={() => setActiveTab('brochure')}
                className={`inline-flex items-center gap-1.5 px-4 py-2 text-xs font-bold rounded-md transition-colors whitespace-nowrap cursor-pointer ${
                  activeTab === 'brochure'
                    ? 'bg-[#DFB96E] text-[#061126]'
                    : 'text-slate-200 hover:text-white'
                }`}
              >
                <FileText className="h-3.5 w-3.5" />
                Official Price Sheet
              </button>
              <button
                type="button"
                onClick={() => setActiveTab('pricing')}
                className={`inline-flex items-center gap-1.5 px-4 py-2 text-xs font-bold rounded-md transition-colors whitespace-nowrap cursor-pointer ${
                  activeTab === 'pricing'
                    ? 'bg-[#DFB96E] text-[#061126]'
                    : 'text-slate-200 hover:text-white'
                }`}
              >
                Rate Schedule &amp; Proximity
              </button>
            </div>

            <div className="text-right">
              <span className="text-xs text-slate-300">Basic Price</span>
              <div className="font-mono text-2xl font-semibold tabular-nums text-[#F1D99F]">
                ₹{project.basicPrice.toLocaleString('en-IN')}{' '}
                <span className="text-xs font-sans font-normal text-slate-300">/ Sq.Yd</span>
              </div>
            </div>
          </div>

          {/* Tab 1: Gallery */}
          {activeTab === 'gallery' && (
            <div className="space-y-4">
              <div className="rounded-xl overflow-hidden border border-[#DFB96E]/25">
                <SmartImage
                  src={project.galleryImages[selectedImageIdx]?.src || project.heroImage}
                  alt={project.galleryImages[selectedImageIdx]?.alt || project.name}
                  aspectClass="aspect-[16/9]"
                  priority
                />
              </div>
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs text-slate-200">
                <span>{project.galleryImages[selectedImageIdx]?.caption}</span>
                <span className="font-mono tabular-nums text-[#F1D99F]">
                  {selectedImageIdx + 1} / {project.galleryImages.length}
                </span>
              </div>
              <div className="grid grid-cols-4 gap-3">
                {project.galleryImages.map((img, idx) => (
                  <button
                    key={img.src}
                    type="button"
                    onClick={() => setSelectedImageIdx(idx)}
                    className={`rounded-lg overflow-hidden border-2 transition-all cursor-pointer ${
                      idx === selectedImageIdx
                        ? 'border-[#DFB96E] opacity-100'
                        : 'border-transparent opacity-60 hover:opacity-100'
                    }`}
                  >
                    <SmartImage src={img.src} alt={img.alt} aspectClass="aspect-[4/3]" />
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Tab 2: Official Brochure with Interactive Zoom */}
          {activeTab === 'brochure' && (
            <div className="bg-[#FBF8F1] text-[#0A1B3B] rounded-xl p-5 sm:p-7 flex flex-col items-center space-y-4">
              <div className="w-full flex flex-wrap items-center justify-between gap-3">
                <p className="text-xs font-semibold text-[#3B4C68]">
                  Original SGD Developers Official Rate Sheet — {project.name}
                </p>
                <button
                  type="button"
                  onClick={() => setBrochureZoomed((z) => !z)}
                  className="inline-flex items-center gap-1.5 px-3.5 py-1.5 bg-[#0A1B3B] text-[#F1D99F] text-xs font-bold rounded-md hover:bg-[#102854] transition-colors cursor-pointer"
                >
                  {brochureZoomed ? (
                    <>
                      <ZoomOut className="h-3.5 w-3.5" />
                      Fit to View
                    </>
                  ) : (
                    <>
                      <ZoomIn className="h-3.5 w-3.5" />
                      Zoom Full Resolution
                    </>
                  )}
                </button>
              </div>
              <div className="w-full overflow-auto rounded-lg border border-[#E5DCCB] bg-white p-2 flex justify-center">
                <img
                  src={project.brochureImage}
                  alt={`Official SGD Developers brochure and price sheet for ${project.name}`}
                  referrerPolicy="no-referrer"
                  className={`object-contain transition-all duration-300 ${
                    brochureZoomed ? 'w-full max-w-3xl' : 'max-h-[580px] w-auto'
                  }`}
                />
              </div>
            </div>
          )}

          {/* Tab 3: Rate Table & Proximity */}
          {activeTab === 'pricing' && (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
              <div className="lg:col-span-7 bg-[#07142B]/80 border border-[#DFB96E]/25 rounded-xl overflow-hidden">
                <div className="px-5 py-3.5 bg-[#061126] border-b border-white/10 flex items-center justify-between">
                  <span className="text-xs font-bold text-white">Published Extra Charges Schedule</span>
                  <span className="font-mono text-xs tabular-nums text-[#F1D99F]">
                    Base: ₹{project.basicPrice.toLocaleString('en-IN')}/Sq.Yd
                  </span>
                </div>
                <table className="w-full text-sm">
                  <tbody className="divide-y divide-white/10">
                    {project.extraCharges.map((charge) => (
                      <tr key={charge.label} className="hover:bg-white/5">
                        <td className="px-5 py-3 text-slate-100 font-medium">{charge.label}</td>
                        <td className="px-5 py-3 text-right font-mono tabular-nums text-[#F1D99F]">
                          +₹{charge.amount.toLocaleString('en-IN')}{' '}
                          <span className="text-xs font-sans text-slate-300">{charge.unit}</span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
                {project.note && (
                  <p className="px-5 py-3 bg-[#061126]/80 text-xs font-medium text-[#DFB96E] border-t border-white/10">
                    Note: {project.note}
                  </p>
                )}
              </div>

              <div className="lg:col-span-5 space-y-6">
                <div className="bg-[#07142B]/80 border border-[#DFB96E]/25 rounded-xl p-5 space-y-3">
                  <h3 className="font-display text-lg font-semibold text-white">
                    Location Proximity
                  </h3>
                  <ul className="space-y-2.5 text-sm">
                    {project.connectivity.map((c) => (
                      <li
                        key={c.landmark}
                        className="flex items-center justify-between gap-2 pb-2 border-b border-white/10 last:border-0 last:pb-0"
                      >
                        <span className="text-slate-200 flex items-center gap-2">
                          <MapPin className="h-3.5 w-3.5 text-[#DFB96E] shrink-0" />
                          {c.landmark}
                        </span>
                        <span className="font-mono text-xs font-semibold tabular-nums text-[#F1D99F] shrink-0">
                          {c.time}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="bg-[#07142B]/80 border border-[#DFB96E]/25 rounded-xl p-5 space-y-2">
                  <h3 className="font-display text-lg font-semibold text-white">
                    Verified Legal &amp; Infrastructure
                  </h3>
                  <p className="text-xs font-mono text-[#F1D99F]">{project.approvalCode}</p>
                  <p className="text-xs font-mono text-slate-200">{project.reraNumber}</p>
                  <p className="text-xs text-slate-200">Roads: {project.roadWidths}</p>
                  <p className="text-xs text-slate-200">Financing: {project.bankLoan}</p>
                </div>
              </div>
            </div>
          )}

          {/* Overview & CTA */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 pt-6 border-t border-white/10 items-center">
            <div className="lg:col-span-8 space-y-3">
              <p className="text-sm leading-relaxed text-slate-200">{project.summary}</p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-2">
                {project.highlights.map((item) => (
                  <div key={item} className="flex items-start gap-2 text-xs text-slate-100">
                    <Check className="h-4 w-4 text-[#DFB96E] shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-4 flex flex-col gap-3">
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onBookVisit(
                    project.name,
                    `Interested in ${project.name} (${project.location}) — Basic Price ₹${project.basicPrice.toLocaleString('en-IN')}/Sq.Yd. Please share layout map and schedule a private site visit.`
                  );
                }}
                className="gold-sheen-btn w-full py-3.5 px-5 text-[#061126] text-sm font-bold rounded-md transition-all inline-flex items-center justify-center gap-2 whitespace-nowrap cursor-pointer"
              >
                Book Private Site Visit
                <ArrowRight className="h-4 w-4" />
              </button>
              <p className="text-[11px] text-center text-slate-300">
                Includes complimentary pickup &amp; verified LP document review
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
