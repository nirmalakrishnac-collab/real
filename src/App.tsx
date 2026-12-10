/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useCallback } from 'react';
import { ChevronUp } from 'lucide-react';
import { NetworkProvider } from './components/NetworkContext';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { ProjectDetailModal } from './components/ProjectDetailModal';
import { HomePage } from './pages/HomePage';
import { ProjectsPage } from './pages/ProjectsPage';
import { AboutPage } from './pages/AboutPage';
import { BlogPage } from './pages/BlogPage';
import { ContactPage } from './pages/ContactPage';
import { PROJECTS, type ProjectVenture } from './data/properties';
import type { PrefillInquiry } from './components/LeadCaptureForm';
import { applyPageSeo, type RoutePath } from './utils/seo';

function normalizePath(pathname: string): RoutePath {
  if (pathname.startsWith('/projects')) return '/projects';
  if (pathname.startsWith('/about')) return '/about';
  if (pathname.startsWith('/blog')) return '/blog';
  if (pathname.startsWith('/contact')) return '/contact';
  return '/';
}

function readInitialArticleSlug(): string | null {
  if (typeof window === 'undefined') return null;
  const params = new URLSearchParams(window.location.search);
  return params.get('article');
}

export default function App() {
  const [currentPath, setCurrentPath] = useState<RoutePath>(() =>
    typeof window !== 'undefined' ? normalizePath(window.location.pathname) : '/'
  );
  const [isRouteTransitioning, setIsRouteTransitioning] = useState(false);
  const [inspectedProject, setInspectedProject] = useState<ProjectVenture | null>(null);
  const [inquiryPrefill, setInquiryPrefill] = useState<PrefillInquiry | undefined>(undefined);
  const [blogInitialSlug, setBlogInitialSlug] = useState<string | null>(() =>
    readInitialArticleSlug()
  );
  const [showBackToTop, setShowBackToTop] = useState(false);

  useEffect(() => {
    const handlePopState = () => {
      setCurrentPath(normalizePath(window.location.pathname));
      setBlogInitialSlug(readInitialArticleSlug());
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  // Zero-jank passive scroll listener: only triggers state update when crossing 560px threshold
  useEffect(() => {
    const onScroll = () => {
      const next = (window.scrollY || document.documentElement.scrollTop) > 560;
      setShowBackToTop((prev) => (prev === next ? prev : next));
    };

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
    };
  }, [currentPath, blogInitialSlug]);

  useEffect(() => {
    if (currentPath !== '/blog' || !blogInitialSlug) {
      applyPageSeo(currentPath);
    }
  }, [currentPath, blogInitialSlug]);

  const navigate = useCallback((path: RoutePath, preselectProjectId?: string) => {
    if (preselectProjectId) {
      const matched = PROJECTS.find((p) => p.id === preselectProjectId);
      if (matched && path === '/projects') {
        setInspectedProject(matched);
      }
    }

    if (path !== '/blog') {
      setBlogInitialSlug(null);
    }

    setIsRouteTransitioning(true);
    setCurrentPath(path);

    if (typeof window !== 'undefined' && window.location.pathname !== path) {
      window.history.pushState({}, '', path);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });

    window.setTimeout(() => {
      setIsRouteTransitioning(false);
    }, 180);
  }, []);

  const handleLockQuote = useCallback(
    (projectName: string, plotSummary: string) => {
      setInquiryPrefill({ projectName, plotSummary });
      navigate('/contact');
    },
    [navigate]
  );

  const handleOpenArticle = useCallback(
    (slug: string) => {
      setBlogInitialSlug(slug);
      setIsRouteTransitioning(true);
      setCurrentPath('/blog');
      if (typeof window !== 'undefined') {
        window.history.pushState({}, '', `/blog?article=${encodeURIComponent(slug)}`);
      }
      window.scrollTo({ top: 0, behavior: 'smooth' });
      window.setTimeout(() => {
        setIsRouteTransitioning(false);
      }, 180);
    },
    []
  );

  return (
    <NetworkProvider>
      <div className="min-h-screen flex flex-col bg-[#0B1F42] text-white overflow-x-clip">
        <Navbar currentPath={currentPath} onNavigate={navigate} />

        <main
          className={`flex-1 transition-opacity duration-200 ${
            isRouteTransitioning ? 'opacity-90' : 'opacity-100'
          }`}
        >
          {currentPath === '/' && (
            <HomePage
              onNavigate={navigate}
              onInspectProject={setInspectedProject}
              onLockQuote={handleLockQuote}
              onOpenArticle={handleOpenArticle}
              prefill={inquiryPrefill}
            />
          )}

          {currentPath === '/projects' && (
            <ProjectsPage
              onInspectProject={setInspectedProject}
              onLockQuote={handleLockQuote}
            />
          )}

          {currentPath === '/about' && <AboutPage onNavigate={navigate} />}

          {currentPath === '/blog' && (
            <BlogPage
              initialSlug={blogInitialSlug}
              onClearInitialSlug={() => {
                setBlogInitialSlug(null);
                if (typeof window !== 'undefined' && window.location.search) {
                  window.history.replaceState({}, '', '/blog');
                }
              }}
              onInspectProject={setInspectedProject}
              onLockQuote={handleLockQuote}
            />
          )}

          {currentPath === '/contact' && <ContactPage prefill={inquiryPrefill} />}
        </main>

        <Footer onNavigate={navigate} />

        {/* Subtle Floating Back-to-Top Action */}
        <button
          type="button"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          aria-label="Scroll back to top"
          className={`fixed bottom-5 right-4 sm:bottom-6 sm:right-6 z-40 h-11 w-11 rounded-full bg-[#0E2754]/95 hover:bg-[#173A78] text-[#F3DC9B] border border-[#E5C170]/50 shadow-[0_10px_28px_rgba(6,18,40,0.45)] flex items-center justify-center transition-all duration-300 cursor-pointer ${
            showBackToTop
              ? 'opacity-100 translate-y-0 pointer-events-auto'
              : 'opacity-0 translate-y-3 pointer-events-none'
          }`}
        >
          <ChevronUp className="h-5 w-5" />
        </button>

        <ProjectDetailModal
          project={inspectedProject}
          onClose={() => setInspectedProject(null)}
          onBookVisit={handleLockQuote}
        />
      </div>
    </NetworkProvider>
  );
}
