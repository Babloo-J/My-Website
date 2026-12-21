import { ArrowLeft, ArrowRight, ArrowUpRight, BookOpen } from 'lucide-react';
import { useState } from 'react';
import {
  HITL_NEWSLETTER_DESCRIPTION,
  HITL_NEWSLETTER_EDITIONS,
  HITL_NEWSLETTER_TITLE,
  HITL_NEWSLETTER_URL,
  newsletterEditionToBlogPost,
  NewsletterEdition,
  NewsletterTopic,
} from '../data/newsletterData';
import { LinkedInBlogPost } from '../data/profileData';

interface NewsletterPageProps {
  topmateUrl: string;
  onBackHome: () => void;
  onSelectPost: (post: LinkedInBlogPost) => void;
}

type FilterOption = 'All Editions' | NewsletterTopic;

const FILTER_OPTIONS: FilterOption[] = [
  'All Editions',
  'LLM & Evaluation',
  'Multimodal & Voice',
  'Robotics & Industrial',
  'GIS & Geospatial',
  'Strategy & Synthetic Data',
];

function EditionCover({
  edition,
  featured = false,
}: {
  edition: NewsletterEdition;
  featured?: boolean;
}) {
  const [failed, setFailed] = useState(false);

  return (
    <div
      className={`relative w-full overflow-hidden bg-[#121216] ${
        featured ? 'h-[240px] sm:h-[300px] lg:h-full lg:min-h-[300px]' : 'aspect-[16/9]'
      }`}
    >
      {!failed ? (
        <img
          src={edition.coverImageUrl}
          alt={edition.title}
          referrerPolicy="no-referrer"
          loading={featured ? 'eager' : 'lazy'}
          onError={() => setFailed(true)}
          className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
        />
      ) : (
        <div className="flex h-full w-full flex-col justify-between bg-gradient-to-br from-[#191014] via-[#0E0E12] to-[#08080B] p-6">
          <span className="font-display text-xs font-semibold uppercase tracking-widest text-red-400">
            {HITL_NEWSLETTER_TITLE} · Edition #{edition.editionNumber}
          </span>
          <div>
            <p className="font-display text-2xl font-bold text-white">#{edition.editionNumber}</p>
            <p className="mt-1 text-xs text-slate-400">{edition.topic}</p>
          </div>
        </div>
      )}
    </div>
  );
}

export function NewsletterPage({
  topmateUrl,
  onBackHome,
  onSelectPost,
}: NewsletterPageProps) {
  const [activeFilter, setActiveFilter] = useState<FilterOption>('All Editions');
  const [sortOrder, setSortOrder] = useState<'newest' | 'oldest'>('newest');

  const ordered = [...HITL_NEWSLETTER_EDITIONS].sort((a, b) =>
    sortOrder === 'newest'
      ? b.editionNumber - a.editionNumber
      : a.editionNumber - b.editionNumber
  );

  const visibleEditions =
    activeFilter === 'All Editions'
      ? ordered
      : ordered.filter((edition) => edition.topic === activeFilter);

  const showFeaturedSplit = activeFilter === 'All Editions' && visibleEditions.length === 10;
  const featuredEdition = showFeaturedSplit ? visibleEditions[0] : null;
  const gridEditions = showFeaturedSplit ? visibleEditions.slice(1) : visibleEditions;

  return (
    <div className="min-h-[80vh] bg-[#050505]">
      {/* Newsletter Editorial Hero */}
      <section className="subtle-grid-bg relative overflow-hidden border-b border-white/10 pt-10 pb-14 md:pt-14 md:pb-18">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 left-1/2 h-[380px] w-[720px] -translate-x-1/2 rounded-full bg-red-600/10 blur-[120px]"
        />

        <div className="relative mx-auto max-w-[1200px] px-6">
          <a
            href="#top"
            onClick={(event) => {
              event.preventDefault();
              onBackHome();
            }}
            className="inline-flex min-h-[40px] items-center gap-1.5 text-sm font-medium text-slate-400 transition-colors hover:text-white"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>Back to Portfolio</span>
          </a>

          <div className="mt-8 flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
            <div className="max-w-3xl">
              <p className="text-sm font-medium tracking-wide text-red-400">
                LinkedIn Newsletter
              </p>

              <h1
                className="font-display text-balance mt-3 font-bold tracking-tight text-white"
                style={{ fontSize: 'clamp(2.25rem, 4.2vw, 3.5rem)', lineHeight: 1.08 }}
              >
                {HITL_NEWSLETTER_TITLE}
                <span className="text-red-500">.</span>
              </h1>

              <p className="mt-4 max-w-[62ch] text-base leading-relaxed text-slate-300 md:text-[17px]">
                {HITL_NEWSLETTER_DESCRIPTION}
              </p>

              <p className="mt-5 text-xs font-medium text-slate-400 sm:text-sm">
                <span className="text-white">10 Published Editions</span>
                <span className="mx-2 text-slate-600" aria-hidden="true">
                  ·
                </span>
                <span>Dec 9 – Dec 20, 2026</span>
                <span className="mx-2 text-slate-600" aria-hidden="true">
                  ·
                </span>
                <span>Curated by Babloo Jaiswal</span>
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <a
                href={HITL_NEWSLETTER_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[48px] items-center gap-2 rounded-lg bg-red-600 px-6 py-3 text-sm font-semibold text-white whitespace-nowrap transition-colors duration-150 hover:bg-red-500"
              >
                <span>Subscribe on LinkedIn</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>

              <a
                href={topmateUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[48px] items-center gap-2 rounded-lg border border-white/15 bg-white/[0.03] px-5 py-3 text-sm font-semibold text-white whitespace-nowrap transition-colors duration-150 hover:border-white/35 hover:bg-white/[0.07]"
              >
                <span>Book 1:1 Advisory</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Filter Controls & All 10 Editions Archive */}
      <section className="mx-auto max-w-[1200px] px-6 py-14 md:py-20">
        <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-center">
          <div
            role="tablist"
            aria-label="Filter newsletter editions by topic"
            className="inline-flex flex-wrap items-center gap-1 rounded-xl border border-white/10 bg-[#0D0D11] p-1"
          >
            {FILTER_OPTIONS.map((option) => {
              const isActive = activeFilter === option;
              const count =
                option === 'All Editions'
                  ? HITL_NEWSLETTER_EDITIONS.length
                  : HITL_NEWSLETTER_EDITIONS.filter((e) => e.topic === option).length;
              return (
                <button
                  key={option}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveFilter(option)}
                  className={`min-h-[38px] rounded-lg px-3 py-2 text-xs font-semibold whitespace-nowrap shrink-0 transition-colors duration-150 ${
                    isActive
                      ? 'bg-red-600 text-white'
                      : 'text-slate-400 hover:bg-white/[0.06] hover:text-white'
                  }`}
                >
                  {option} ({count})
                </button>
              );
            })}
          </div>

          <button
            type="button"
            onClick={() => setSortOrder((prev) => (prev === 'newest' ? 'oldest' : 'newest'))}
            className="inline-flex min-h-[40px] items-center justify-center self-start rounded-lg border border-white/10 bg-[#0D0D11] px-4 py-2 text-xs font-medium text-slate-300 whitespace-nowrap transition-colors hover:border-white/30 hover:text-white lg:self-auto"
          >
            Sort: {sortOrder === 'newest' ? 'Newest First (#10 → #1)' : 'Oldest First (#1 → #10)'}
          </button>
        </div>

        {/* Featured Lead Edition (1 + 9 grid = balanced 10 articles with zero orphans) */}
        {featuredEdition && (
          <article className="group mt-10 grid grid-cols-1 overflow-hidden rounded-2xl border border-white/10 bg-[#0D0D11] transition-colors duration-150 hover:border-red-500/40 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <a
                href={featuredEdition.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Read Edition #${featuredEdition.editionNumber}: ${featuredEdition.title} on LinkedIn`}
                className="block h-full"
              >
                <EditionCover edition={featuredEdition} featured />
              </a>
            </div>

            <div className="flex flex-col justify-between p-7 md:p-9 lg:col-span-6">
              <div>
                <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-slate-400">
                  <span className="text-red-400">
                    Edition #{featuredEdition.editionNumber}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>{featuredEdition.publishedDate}</span>
                  <span aria-hidden="true">·</span>
                  <span>{featuredEdition.readTime}</span>
                  <span aria-hidden="true">·</span>
                  <span>{featuredEdition.topic}</span>
                </div>

                <h2 className="font-display mt-4 text-2xl font-bold leading-snug text-white md:text-3xl">
                  <a
                    href={featuredEdition.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="transition-colors hover:text-red-400"
                  >
                    {featuredEdition.title}
                  </a>
                </h2>

                <p className="mt-4 text-sm leading-relaxed text-slate-300 md:text-base">
                  {featuredEdition.excerpt}
                </p>
              </div>

              <div className="mt-7 flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-5">
                <button
                  type="button"
                  onClick={() => onSelectPost(newsletterEditionToBlogPost(featuredEdition))}
                  className="inline-flex min-h-[40px] items-center gap-1.5 text-sm font-semibold text-white whitespace-nowrap transition-colors hover:text-red-400"
                >
                  <span>Read Summary</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>

                <a
                  href={featuredEdition.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg bg-red-600 px-4 py-2 text-xs font-semibold text-white whitespace-nowrap transition-colors hover:bg-red-500"
                >
                  <span>Read on LinkedIn</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>
            </div>
          </article>
        )}

        {/* Symmetrical 3-Column Editions Grid */}
        <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {gridEditions.map((edition) => (
            <article
              key={edition.id}
              className="group flex flex-col justify-between overflow-hidden rounded-2xl border border-white/10 bg-[#0D0D11] transition-colors duration-150 hover:border-red-500/40"
            >
              <div>
                <a
                  href={edition.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Read Edition #${edition.editionNumber}: ${edition.title} on LinkedIn`}
                  className="block border-b border-white/10"
                >
                  <EditionCover edition={edition} />
                </a>

                <div className="p-6">
                  <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-slate-400">
                    <span className="text-red-400">Edition #{edition.editionNumber}</span>
                    <span aria-hidden="true">·</span>
                    <span>{edition.publishedDate}</span>
                    <span aria-hidden="true">·</span>
                    <span>{edition.readTime}</span>
                  </div>

                  <p className="mt-1.5 text-xs font-medium text-slate-500">{edition.topic}</p>

                  <h3 className="font-display mt-3 text-lg font-bold leading-snug text-white">
                    <a
                      href={edition.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="transition-colors hover:text-red-400"
                    >
                      {edition.title}
                    </a>
                  </h3>

                  <p className="mt-3 text-sm leading-relaxed text-slate-300">{edition.excerpt}</p>
                </div>
              </div>

              <div className="flex items-center justify-between gap-4 border-t border-white/10 px-6 py-4">
                <button
                  type="button"
                  onClick={() => onSelectPost(newsletterEditionToBlogPost(edition))}
                  className="inline-flex min-h-[40px] items-center gap-1.5 text-sm font-semibold text-white whitespace-nowrap transition-colors hover:text-red-400"
                >
                  <span>Read Summary</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>

                <a
                  href={edition.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[40px] items-center gap-1 text-xs font-medium text-red-400 whitespace-nowrap transition-colors hover:text-red-300"
                >
                  <span>LinkedIn</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>
            </article>
          ))}
        </div>

        {/* Bottom Subscribe Banner */}
        <div className="mt-14 flex flex-col items-start justify-between gap-6 rounded-2xl border border-white/10 bg-[#0C0C0F] p-8 md:flex-row md:items-center md:p-10">
          <div className="flex items-start gap-4">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-red-500/30 bg-red-600/10 text-red-400">
              <BookOpen className="h-6 w-6" aria-hidden="true" />
            </div>
            <div>
              <h2 className="font-display text-xl font-bold text-white">
                Follow Playbooks on LinkedIn
              </h2>
              <p className="mt-1 max-w-xl text-sm leading-relaxed text-slate-400">
                Subscribe directly to <strong className="text-slate-200">{HITL_NEWSLETTER_TITLE}</strong>{' '}
                to receive upcoming playbooks on data labeling, HITL quality calibration, and AI
                operations leadership straight in your LinkedIn feed.
              </p>
            </div>
          </div>

          <a
            href={HITL_NEWSLETTER_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[48px] items-center gap-2 rounded-lg bg-red-600 px-6 py-3 text-sm font-semibold text-white whitespace-nowrap shrink-0 transition-colors hover:bg-red-500"
          >
            <span>Open Newsletter on LinkedIn</span>
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>
      </section>
    </div>
  );
}
