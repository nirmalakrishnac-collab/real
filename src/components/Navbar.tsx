import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { BRAND_ASSETS } from '../data/properties';
import type { RoutePath } from '../utils/seo';

interface NavbarProps {
  currentPath: RoutePath;
  onNavigate: (path: RoutePath, preselectProject?: string) => void;
}

const NAV_ITEMS: { label: string; path: RoutePath }[] = [
  { label: 'Home', path: '/' },
  { label: 'Projects', path: '/projects' },
  { label: 'Hyderabad', path: '/about' },
  { label: 'Blog', path: '/blog' },
  { label: 'Contact', path: '/contact' },
];

export function Navbar({ currentPath, onNavigate }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleLinkClick = (e: React.MouseEvent, path: RoutePath) => {
    e.preventDefault();
    setMobileOpen(false);
    onNavigate(path);
  };

  return (
    <header className="sticky top-0 z-50 bg-white border-b border-[#E6DCC7] shadow-[0_4px_20px_rgba(11,31,66,0.07)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-[72px] sm:h-20 flex items-center justify-between gap-4 sm:gap-8">
        {/* Zone 1: Balanced medium-sized SGD Prime Properties logo with exact non-clipping crop */}
        <a
          href="/"
          onClick={(e) => handleLinkClick(e, '/')}
          className="flex items-center justify-center h-[60px] w-[100px] sm:h-[68px] sm:w-[112px] overflow-hidden whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 rounded"
          aria-label="SGD Prime Properties Home"
        >
          <img
            src={BRAND_ASSETS.logo}
            alt="SGD Prime Properties Official Logo"
            className="h-[84px] w-[84px] sm:h-[96px] sm:w-[96px] max-w-none object-contain object-center mix-blend-multiply select-none"
            referrerPolicy="no-referrer"
          />
        </a>

        {/* Zone 2: 5 clean single-line navigation links in Roboto */}
        <nav aria-label="Main navigation" className="hidden md:flex items-center gap-8">
          {NAV_ITEMS.map((item) => {
            const isActive = currentPath === item.path;
            return (
              <a
                key={item.path}
                href={item.path}
                onClick={(e) => handleLinkClick(e, item.path)}
                aria-current={isActive ? 'page' : undefined}
                className={`relative py-1.5 text-sm font-medium tracking-wide transition-colors whitespace-nowrap shrink-0 ${
                  isActive
                    ? 'text-[#0E2754] font-bold'
                    : 'text-[#334155] hover:text-[#0E2754]'
                }`}
              >
                {item.label}
                <span
                  className={`absolute left-0 right-0 -bottom-0.5 h-[2px] bg-[#C89B3C] transition-transform duration-200 origin-left ${
                    isActive ? 'scale-x-100' : 'scale-x-0'
                  }`}
                />
              </a>
            );
          })}
        </nav>

        {/* Zone 3: Single Primary Action */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => {
              setMobileOpen(false);
              onNavigate('/contact');
            }}
            className="hidden sm:inline-flex items-center justify-center px-6 py-3 bg-[#0E2754] text-[#F4DFAA] border border-[#E5C170]/50 text-xs font-bold tracking-wider rounded-md hover:bg-[#173A78] hover:text-white transition-all whitespace-nowrap shrink-0 cursor-pointer shadow-[0_6px_18px_rgba(14,39,84,0.18)]"
          >
            Book Private Visit
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className="md:hidden inline-flex items-center justify-center h-11 w-11 rounded-lg text-[#0E2754] hover:bg-[#F5EFE2] transition-colors cursor-pointer"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Panel with Backdrop Dismiss */}
      {mobileOpen && (
        <>
          <div
            onClick={() => setMobileOpen(false)}
            aria-hidden="true"
            className="md:hidden fixed inset-x-0 top-[72px] bottom-0 bg-[#0B1F42]/45 backdrop-blur-[2px] z-40"
          />
          <div className="md:hidden relative z-50 bg-white border-b border-[#E6DCC7] px-4 pt-3 pb-6 shadow-2xl">
            <nav aria-label="Mobile navigation" className="flex flex-col space-y-1.5">
              {NAV_ITEMS.map((item) => {
                const isActive = currentPath === item.path;
                return (
                  <a
                    key={item.path}
                    href={item.path}
                    onClick={(e) => handleLinkClick(e, item.path)}
                    aria-current={isActive ? 'page' : undefined}
                    className={`min-h-[48px] flex items-center px-4 py-3 text-base font-medium rounded-lg transition-colors ${
                      isActive
                        ? 'bg-[#0E2754] text-[#F4DFAA] font-bold'
                        : 'text-[#1E293B] hover:bg-[#F5EFE2] hover:text-[#0E2754]'
                    }`}
                  >
                    {item.label}
                  </a>
                );
              })}
              <div className="pt-3">
                <button
                  type="button"
                  onClick={() => {
                    setMobileOpen(false);
                    onNavigate('/contact');
                  }}
                  className="gold-sheen-btn w-full min-h-[48px] py-3.5 px-4 text-[#0B1F42] text-sm font-bold rounded-lg cursor-pointer shadow-md"
                >
                  Book Private Visit
                </button>
              </div>
            </nav>
          </div>
        </>
      )}
    </header>
  );
}
