import React from 'react';
import { Mail, MapPin, ArrowUpRight } from 'lucide-react';
import { BRAND_ASSETS, PROJECTS } from '../data/properties';
import type { RoutePath } from '../utils/seo';

interface FooterProps {
  onNavigate: (path: RoutePath, preselectProject?: string) => void;
}

export function Footer({ onNavigate }: FooterProps) {
  const handleNav = (e: React.MouseEvent, path: RoutePath, project?: string) => {
    e.preventDefault();
    onNavigate(path, project);
  };

  return (
    <footer className="bg-[#061126] text-white border-t border-[#DFB96E]/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 pb-12 border-b border-white/10">
          {/* Brand Column */}
          <div className="md:col-span-5 space-y-6">
            <div className="inline-flex items-center justify-center bg-white rounded-lg h-[76px] w-[124px] overflow-hidden shadow-[0_10px_30px_rgba(0,0,0,0.45)]">
              <img
                src={BRAND_ASSETS.logo}
                alt="SGD Prime Properties Official Logo"
                className="h-[108px] w-[108px] max-w-none object-contain object-center"
                referrerPolicy="no-referrer"
              />
            </div>
            <p className="text-sm leading-relaxed text-slate-300 max-w-md tracking-[0.01em]">
              SGD Prime Properties by SGD Developers crafts clear-title HMDA, DTCP, FCDA, and TG RERA approved luxury gated community open plots in Hyderabad across Adibatla ORR Exit 12, Ramdaspally, and Bharat Future City Yacharam.
            </p>
            <div className="space-y-2.5 text-sm text-slate-300">
              <p className="flex items-start gap-2.5">
                <MapPin className="h-4 w-4 text-[#DFB96E] mt-0.5 shrink-0" />
                <span>Adibatla (GHMC), Sagar Road, ORR Exit 12 &amp; Bharat Future City, Yacharam, Hyderabad, Telangana</span>
              </p>
              <p className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 text-[#DFB96E] shrink-0" />
                <a
                  href="mailto:nirmalakrishnac@gmail.com"
                  className="hover:text-[#DFB96E] transition-colors underline-offset-4 hover:underline"
                >
                  nirmalakrishnac@gmail.com
                </a>
              </p>
            </div>
          </div>

          {/* Navigation */}
          <div className="md:col-span-3 space-y-4">
            <h3 className="font-display text-lg font-semibold text-[#EDD298]">Navigation</h3>
            <ul className="space-y-3 text-sm text-slate-300">
              {[
                { label: 'Home', path: '/' as RoutePath },
                { label: 'Signature Estates', path: '/projects' as RoutePath },
                { label: 'Why Hyderabad & SGD', path: '/about' as RoutePath },
                { label: 'Real Estate Journal', path: '/blog' as RoutePath },
                { label: 'Book Private Visit', path: '/contact' as RoutePath },
              ].map((link) => (
                <li key={link.path}>
                  <a
                    href={link.path}
                    onClick={(e) => handleNav(e, link.path)}
                    className="hover:text-[#EDD298] transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Featured Ventures */}
          <div className="md:col-span-4 space-y-4">
            <h3 className="font-display text-lg font-semibold text-[#EDD298]">
              Hyderabad Estates
            </h3>
            <ul className="space-y-3.5 text-sm text-slate-300">
              {PROJECTS.map((project) => (
                <li key={project.id}>
                  <a
                    href="/projects"
                    onClick={(e) => handleNav(e, '/projects', project.id)}
                    className="group flex items-baseline justify-between gap-2 hover:text-[#EDD298] transition-colors"
                  >
                    <span>
                      {project.name} <span className="text-slate-500">· {project.approvalAuthority}</span>
                    </span>
                    <span className="font-mono text-xs tabular-nums text-[#DFB96E] inline-flex items-center gap-1 shrink-0">
                      ₹{project.basicPrice.toLocaleString('en-IN')}/sq.yd
                      <ArrowUpRight className="h-3.5 w-3.5 opacity-70 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Legal & RERA Transparency Row */}
        <div className="pt-8 flex flex-col md:flex-row md:items-center justify-between gap-4 text-xs text-slate-400">
          <p>
            © {new Date().getFullYear()} SGD Prime Properties · SGD Developers Hyderabad. All rights reserved.
          </p>
          <p className="font-mono text-[11px] tabular-nums text-slate-400">
            TG RERA: P02400010237 (SGD Elite) · P02400006514 (Elite Future County) · FCDA 008820/2025 (SGD Eon City)
          </p>
        </div>
        <p className="mt-4 text-[11px] leading-relaxed text-slate-500">
          Disclaimer: Prices, facing charges, and availability are indicative as per current SGD Developers official rate sheets and subject to final allotment terms. Architectural visuals are paired with actual on-site drone and layout photography. Verify LP and TG RERA documentation during site inspection.
        </p>
      </div>
    </footer>
  );
}
