import React, { useState, useMemo, useEffect } from 'react';
import { motion } from 'motion/react';
import { ArrowLeft, ArrowRight, ChevronDown, BookOpen, Check, Link2 } from 'lucide-react';
import { BLOG_ARTICLES, type BlogArticle } from '../data/blogs';
import { BRAND_ASSETS, PROJECTS, type ProjectVenture } from '../data/properties';
import { SmartImage } from '../components/SmartImage';
import { LeadCaptureForm } from '../components/LeadCaptureForm';
import { applyPageSeo } from '../utils/seo';

interface BlogPageProps {
  initialSlug?: string | null;
  onClearInitialSlug?: () => void;
  onInspectProject: (project: ProjectVenture) => void;
  onLockQuote: (projectName: string, summary: string) => void;
}

const CATEGORIES = [
  'All Guides',
  'Corridor Analysis',
  'Future City Insights',
  'Buyer Checklist',
  'Legal & Finance',
  'Investment Strategy',
];

export function BlogPage({
  initialSlug,
  onClearInitialSlug,
  onInspectProject,
  onLockQuote,
}: BlogPageProps) {
  const [selectedCategory, setSelectedCategory] = useState('All Guides');
  const [activeArticle, setActiveArticle] = useState<BlogArticle | null>(() =>
    initialSlug ? BLOG_ARTICLES.find((a) => a.slug === initialSlug) || null : null
  );
  const [openFaqIdx, setOpenFaqIdx] = useState<number>(0);
  const [linkCopied, setLinkCopied] = useState(false);

  useEffect(() => {
    if (initialSlug) {
      const found = BLOG_ARTICLES.find((a) => a.slug === initialSlug) || null;
      setActiveArticle(found);
      setOpenFaqIdx(0);
    }
  }, [initialSlug]);

  useEffect(() => {
    setLinkCopied(false);
    if (activeArticle) {
      applyPageSeo(
        '/blog',
        `${activeArticle.title} | SGD Prime Properties`,
        activeArticle.metaDescription,
        {
          '@context': 'https://schema.org',
          '@graph': [
            {
              '@type': 'BlogPosting',
              headline: activeArticle.title,
              description: activeArticle.metaDescription,
              author: { '@type': 'Organization', name: activeArticle.author },
              publisher: { '@type': 'Organization', name: 'SGD Prime Properties' },
              keywords: activeArticle.targetKeyword,
            },
            {
              '@type': 'FAQPage',
              mainEntity: activeArticle.faqs.map((faq) => ({
                '@type': 'Question',
                name: faq.question,
                acceptedAnswer: { '@type': 'Answer', text: faq.answer },
              })),
            },
          ],
        }
      );
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      applyPageSeo('/blog');
    }
  }, [activeArticle]);

  const filteredArticles = useMemo(() => {
    if (selectedCategory === 'All Guides') return BLOG_ARTICLES;
    return BLOG_ARTICLES.filter((a) => a.category === selectedCategory);
  }, [selectedCategory]);

  const handleCopyGuideLink = async () => {
    if (!activeArticle || typeof window === 'undefined') return;
    const shareUrl = `${window.location.origin}/blog?article=${activeArticle.slug}`;
    try {
      await navigator.clipboard.writeText(shareUrl);
      setLinkCopied(true);
      window.setTimeout(() => setLinkCopied(false), 2600);
    } catch {
      setLinkCopied(false);
    }
  };

  // ARTICLE READER VIEW (Warm Champagne-Pearl Marble Editorial Reading Experience)
  if (activeArticle) {
    const relatedProjects = PROJECTS.filter((p) =>
      activeArticle.relatedProjectIds.includes(p.id)
    );

    return (
      <div className="luxury-pearl-band text-[#0A1B3B]">
        {/* Royal Sapphire Article Masthead */}
        <div className="luxury-sapphire-band text-white border-b border-[#DFB96E]/25">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <button
                type="button"
                onClick={() => {
                  setActiveArticle(null);
                  onClearInitialSlug?.();
                }}
                className="inline-flex items-center gap-2 text-xs font-bold text-[#F1D99F] hover:text-white transition-colors cursor-pointer"
              >
                <ArrowLeft className="h-4 w-4" />
                Back to All Hyderabad Real Estate Guides
              </button>

              <button
                type="button"
                onClick={handleCopyGuideLink}
                className="inline-flex items-center gap-2 px-3.5 py-2 rounded-md bg-[#0E234B]/90 hover:bg-[#153166] border border-[#DFB96E]/30 text-xs font-semibold text-[#F1D99F] transition-colors cursor-pointer"
              >
                {linkCopied ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-emerald-300" />
                    Guide Link Copied
                  </>
                ) : (
                  <>
                    <Link2 className="h-3.5 w-3.5" />
                    Copy Guide Link
                  </>
                )}
              </button>
            </div>

            <div className="max-w-4xl space-y-4">
              <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs text-slate-300">
                <span className="font-bold text-[#F1D99F]">{activeArticle.category}</span>
                <span aria-hidden="true">·</span>
                <span>{activeArticle.publishedDate}</span>
                <span aria-hidden="true">·</span>
                <span>{activeArticle.readTime}</span>
                <span aria-hidden="true">·</span>
                <span>By {activeArticle.author}</span>
              </div>

              <h1 className="font-display text-[clamp(2rem,3.6vw,3.2rem)] font-semibold leading-[1.1] text-white">
                {activeArticle.title}
              </h1>

              <p className="text-base sm:text-lg leading-relaxed text-slate-200">
                {activeArticle.excerpt}
              </p>
            </div>
          </div>
        </div>

        {/* Crisp Editorial Body + Royal Sapphire Concierge Sidebar */}
        <article className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-8 space-y-10">
            <div className="rounded-xl overflow-hidden shadow-[0_18px_48px_rgba(10,27,59,0.14)] border border-[#E5DCCB]">
              <SmartImage
                src={activeArticle.coverImage}
                alt={activeArticle.coverAlt}
                aspectClass="aspect-[16/9]"
                priority
              />
            </div>

            <div className="space-y-9 max-w-[68ch]">
              {activeArticle.sections.map((section) => (
                <section key={section.heading} className="space-y-4">
                  <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#0A1B3B] leading-snug">
                    {section.heading}
                  </h2>
                  {section.paragraphs.map((para) => (
                    <p key={para.slice(0, 32)} className="text-base leading-[1.78] text-slate-700">
                      {para}
                    </p>
                  ))}
                  {section.bullets && (
                    <ul className="space-y-3 pt-1">
                      {section.bullets.map((b) => (
                        <li
                          key={b}
                          className="flex items-start gap-2.5 text-sm sm:text-base leading-relaxed text-[#0A1B3B]"
                        >
                          <Check className="h-4 w-4 text-[#C89B3C] shrink-0 mt-1" />
                          <span>{b}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </section>
              ))}
            </div>

            {/* FAQ Schema Accordion */}
            {activeArticle.faqs.length > 0 && (
              <section className="pt-8 border-t border-[#E5DCCB] space-y-5 max-w-[68ch]">
                <h2 className="font-display text-2xl font-semibold text-[#0A1B3B]">
                  Frequently Asked Questions — {activeArticle.targetKeyword}
                </h2>
                <div className="divide-y divide-[#E5DCCB] border-y border-[#E5DCCB]">
                  {activeArticle.faqs.map((faq, idx) => {
                    const isOpen = openFaqIdx === idx;
                    return (
                      <div key={faq.question} className="py-4">
                        <button
                          type="button"
                          onClick={() => setOpenFaqIdx(isOpen ? -1 : idx)}
                          aria-expanded={isOpen}
                          className="w-full flex items-center justify-between gap-4 text-left font-bold text-sm sm:text-base text-[#0A1B3B] cursor-pointer"
                        >
                          <span>{faq.question}</span>
                          <ChevronDown
                            className={`h-4 w-4 text-[#9C7228] shrink-0 transition-transform duration-200 ${
                              isOpen ? 'rotate-180' : ''
                            }`}
                          />
                        </button>
                        {isOpen && (
                          <p className="mt-3 text-sm leading-relaxed text-slate-600">
                            {faq.answer}
                          </p>
                        )}
                      </div>
                    );
                  })}
                </div>
              </section>
            )}
          </div>

          <aside className="lg:col-span-4 space-y-6 lg:sticky lg:top-24">
            <div className="sapphire-card text-white rounded-2xl p-6 space-y-5">
              <h3 className="font-display text-xl font-semibold text-white">
                Featured Estates in This Corridor
              </h3>
              <div className="space-y-4">
                {relatedProjects.map((project) => (
                  <div
                    key={project.id}
                    className="pb-4 border-b border-[#DFB96E]/20 last:border-0 last:pb-0 space-y-2"
                  >
                    <div className="flex items-baseline justify-between gap-2">
                      <button
                        type="button"
                        onClick={() => onInspectProject(project)}
                        className="font-display text-base font-semibold text-white hover:text-[#F1D99F] text-left cursor-pointer transition-colors"
                      >
                        {project.name}
                      </button>
                      <span className="font-mono text-xs font-bold tabular-nums text-[#F1D99F] shrink-0">
                        ₹{project.basicPrice.toLocaleString('en-IN')}/Sq.Yd
                      </span>
                    </div>
                    <p className="text-xs text-slate-300">
                      {project.approvalAuthority} · {project.location}
                    </p>
                    <button
                      type="button"
                      onClick={() =>
                        onLockQuote(
                          project.name,
                          `Read blog guide "${activeArticle.title}". Requesting ${project.name} layout map and site visit.`
                        )
                      }
                      className="text-xs font-bold text-[#F1D99F] hover:text-white inline-flex items-center gap-1 cursor-pointer transition-colors"
                    >
                      Request Layout Map
                      <ArrowRight className="h-3.5 w-3.5" />
                    </button>
                  </div>
                ))}
              </div>
            </div>

            <LeadCaptureForm
              compact
              variant="dark"
              sourceLabel={`Blog Article: ${activeArticle.slug}`}
              heading="Request Verified LP Copies"
              prefill={{
                projectName: relatedProjects[0]?.name || PROJECTS[0].name,
                plotSummary: `Inquiry from article: ${activeArticle.title}`,
              }}
            />
          </aside>
        </article>
      </div>
    );
  }

  // BLOG INDEX VIEW
  const leadArticle = filteredArticles[0];
  const restArticles = filteredArticles.slice(1);

  return (
    <div className="luxury-sapphire-band text-white">
      {/* Royal Sapphire Editorial Masthead */}
      <section className="relative overflow-hidden border-b border-[#DFB96E]/25">
        <div className="absolute inset-0">
          <SmartImage
            src={BRAND_ASSETS.villaAi}
            alt="Luxury contemporary villa built on a residential plot in Hyderabad"
            priority
            containerClassName="w-full h-full"
            className="w-full h-full object-cover opacity-30"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#061126] via-[#0A1B3B]/88 to-[#07142B]/55" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-18 space-y-4">
          <div className="text-xs font-bold tracking-wider text-[#F1D99F]">
            SGD Real Estate Journal · Hyderabad Market Intelligence
          </div>
          <h1 className="font-display text-[clamp(2.2rem,4vw,3.5rem)] font-semibold leading-[1.08] text-white max-w-4xl">
            Hyderabad Open Plots Market Insights &amp; RERA Buyer Guides
          </h1>
          <p className="text-sm sm:text-base text-slate-200 leading-relaxed max-w-3xl">
            Research briefings on{' '}
            <strong className="font-bold text-white">open plots in Hyderabad</strong>,{' '}
            <strong className="font-bold text-white">HMDA approved plots in Adibatla</strong>,{' '}
            <strong className="font-bold text-white">plots in Bharat Future City Yacharam</strong>, and{' '}
            <strong className="font-bold text-white">DTCP &amp; RERA approved plots in Hyderabad</strong>.
          </p>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 space-y-10">
        {/* Category Tabs */}
        <div
          role="tablist"
          aria-label="Filter real estate guides by topic"
          className="flex flex-wrap items-center gap-1.5 p-1.5 bg-[#0A1B3B]/90 border border-[#DFB96E]/25 rounded-xl w-fit"
        >
          {CATEGORIES.map((cat) => {
            const active = selectedCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setSelectedCategory(cat)}
                className={`px-4 py-2 text-xs font-bold rounded-lg transition-all whitespace-nowrap cursor-pointer ${
                  active
                    ? 'gold-sheen-btn text-[#07142B]'
                    : 'text-slate-300 hover:text-[#F1D99F]'
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>

        {/* Featured Lead Story */}
        {leadArticle && (
          <motion.article
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            onClick={() => setActiveArticle(leadArticle)}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                setActiveArticle(leadArticle);
              }
            }}
            tabIndex={0}
            role="button"
            className="group sapphire-card rounded-2xl overflow-hidden grid grid-cols-1 lg:grid-cols-12 items-stretch cursor-pointer text-left"
          >
            <div className="lg:col-span-6 min-h-[280px] overflow-hidden">
              <SmartImage
                src={leadArticle.coverImage}
                alt={leadArticle.coverAlt}
                priority
                containerClassName="w-full h-full lg:h-full"
                className="lg:h-full group-hover:scale-[1.03] transition-transform duration-700 ease-out"
              />
            </div>
            <div className="lg:col-span-6 p-7 sm:p-10 flex flex-col justify-between space-y-6">
              <div className="space-y-4">
                <div className="text-xs text-slate-300">
                  <span className="font-bold text-[#F1D99F]">{leadArticle.category}</span>
                  <span className="mx-2" aria-hidden="true">·</span>
                  <span>{leadArticle.publishedDate}</span>
                  <span className="mx-2" aria-hidden="true">·</span>
                  <span>{leadArticle.readTime}</span>
                </div>
                <h2 className="font-display text-2xl sm:text-3xl font-semibold text-white group-hover:text-[#F1D99F] transition-colors leading-tight">
                  {leadArticle.title}
                </h2>
                <p className="text-sm sm:text-base leading-relaxed text-slate-300">
                  {leadArticle.excerpt}
                </p>
              </div>
              <div className="flex items-center justify-between pt-5 border-t border-[#DFB96E]/20">
                <span className="text-xs text-slate-400">By {leadArticle.author}</span>
                <span className="inline-flex items-center gap-2 text-xs font-bold text-[#F1D99F]">
                  <BookOpen className="h-4 w-4" />
                  Read Complete Guide
                  <ArrowRight className="h-3.5 w-3.5" />
                </span>
              </div>
            </div>
          </motion.article>
        )}

        {/* Remaining Guides Grid */}
        {restArticles.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-7">
            {restArticles.map((article, idx) => (
              <motion.article
                key={article.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.12 }}
                transition={{ duration: 0.45, delay: idx * 0.06, ease: [0.22, 1, 0.36, 1] }}
                onClick={() => setActiveArticle(article)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    setActiveArticle(article);
                  }
                }}
                tabIndex={0}
                role="button"
                className="group sapphire-card rounded-2xl overflow-hidden flex flex-col cursor-pointer text-left"
              >
                <div className="overflow-hidden">
                  <SmartImage
                    src={article.coverImage}
                    alt={article.coverAlt}
                    aspectClass="aspect-[16/10]"
                    className="group-hover:scale-[1.03] transition-transform duration-700 ease-out"
                  />
                </div>
                <div className="p-6 sm:p-8 flex-1 flex flex-col justify-between space-y-5">
                  <div className="space-y-3">
                    <div className="text-xs text-slate-300">
                      <span className="font-bold text-[#F1D99F]">{article.category}</span>
                      <span className="mx-2" aria-hidden="true">·</span>
                      <span>{article.publishedDate}</span>
                      <span className="mx-2" aria-hidden="true">·</span>
                      <span>{article.readTime}</span>
                    </div>
                    <h2 className="font-display text-xl sm:text-2xl font-semibold text-white group-hover:text-[#F1D99F] transition-colors leading-snug">
                      {article.title}
                    </h2>
                    <p className="text-sm leading-relaxed text-slate-300">{article.excerpt}</p>
                  </div>
                  <div className="pt-4 border-t border-[#DFB96E]/20 flex items-center justify-between text-xs gap-3">
                    <span className="text-slate-400 truncate">Focus: {article.targetKeyword}</span>
                    <span className="font-bold text-[#F1D99F] inline-flex items-center gap-1 shrink-0">
                      Read Guide
                      <ArrowRight className="h-3.5 w-3.5" />
                    </span>
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
