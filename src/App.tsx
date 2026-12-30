/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { useCallback, useEffect, useState } from 'react';
import { AboutSection } from './components/AboutSection';
import { BlogPostModal } from './components/BlogPostModal';
import { ContactSection } from './components/ContactSection';
import { ExperienceSection } from './components/ExperienceSection';
import { ExpertiseSection } from './components/ExpertiseSection';
import { FaqSection } from './components/FaqSection';
import { FloatingWhatsApp } from './components/FloatingWhatsApp';
import { Footer } from './components/Footer';
import {
  ConsultingPracticeTab,
  GLOBAL_DATAOPS_LINKEDIN_URL,
  GlobalDataOpsConsultingPage,
} from './components/GlobalDataOpsConsultingPage';
import { Hero } from './components/Hero';
import { LegalPage, LegalTabId } from './components/LegalPage';
import { MarqueeTicker } from './components/MarqueeTicker';
import { Navbar } from './components/Navbar';
import { NewsletterPage } from './components/NewsletterPage';
import { OutcomesSection } from './components/OutcomesSection';
import { ProfileCustomizerModal } from './components/ProfileCustomizerModal';
import { QualificationSection } from './components/QualificationSection';
import { ServicesSection } from './components/ServicesSection';
import { SessionDetailModal } from './components/SessionDetailModal';
import {
  LinkedInBlogPost,
  loadSiteConfig,
  resetSiteConfig,
  saveSiteConfig,
  SiteConfig,
  TopmateService,
} from './data/profileData';

type ActivePage = 'home' | 'consulting' | 'blogs' | 'legal';

const LEGAL_PATHS: Record<string, LegalTabId> = {
  '/terms': 'terms',
  '/privacy': 'privacy',
  '/refund': 'refund',
  '/cancellation': 'refund',
  '/disclaimer': 'disclaimer',
  '/cookies': 'cookies',
};

const PAGE_META: Record<
  ActivePage,
  { title: string; description: string; image: string }
> = {
  home: {
    title: 'Babloo Jaiswal — Global DataOps, BI & Career Advisory',
    description:
      'Scale AI data labeling, 3D HD mapping, Power BI, Tableau & Looker dashboards, or book 1:1 career mentorship with 20+ year operations leader Babloo Jaiswal.',
    image: '/src/assets/images/hero_linkedin_banner_1795956209049.jpg',
  },
  consulting: {
    title: 'Global DataOps & Delivery Consulting — Babloo Jaiswal',
    description:
      'AI Data Labeling, 2D/3D/4D Computer Vision, 3D HD Mapping, HITL workflows, and Power BI, Tableau & Looker consulting under one practice.',
    image: '/assets/aistudio/Gemini_Generated_Image_b9f967fa6c157025_be50b585.png',
  },
  blogs: {
    title: 'Blogs & Human In The Loop — Babloo Jaiswal',
    description:
      'Read all 10 published editions of Human In The Loop and LinkedIn field notes on AI data operations, 3D HD mapping, and leadership.',
    image: '/src/assets/images/hero_linkedin_banner_1795956209049.jpg',
  },
  legal: {
    title: 'Policies & Legal — Babloo Jaiswal',
    description:
      'Terms and Conditions, Privacy Policy, Cancellation & Refund Policy, Disclaimer, and Cookie & Local Storage Notice.',
    image: '/src/assets/images/hero_linkedin_banner_1795956209049.jpg',
  },
};

function normalizePath(pathname: string): string {
  const trimmed = pathname.replace(/\/+$/, '');
  return trimmed || '/';
}

function getLegalTabFromLocation(pathname: string, hash: string): LegalTabId | null {
  const path = normalizePath(pathname);
  if (LEGAL_PATHS[path]) return LEGAL_PATHS[path];

  const hashPath = hash.startsWith('#/') ? normalizePath(hash.slice(1)) : '';
  if (hashPath && LEGAL_PATHS[hashPath]) return LEGAL_PATHS[hashPath];
  return null;
}

function getConsultingTabFromLocation(
  pathname: string,
  hash: string
): ConsultingPracticeTab | null {
  const path = normalizePath(pathname);
  const hashPath = hash.startsWith('#/') ? normalizePath(hash.slice(1)) : '';

  const check = (candidate: string): ConsultingPracticeTab | null => {
    if (
      candidate === '/business-intelligence' ||
      candidate === '/consulting/business-intelligence' ||
      candidate === '/consulting/bi'
    ) {
      return 'bi';
    }
    if (
      candidate === '/consulting' ||
      candidate === '/consulting/ai-data' ||
      candidate === '/consulting/ai' ||
      candidate === '/ai-data-consulting'
    ) {
      return 'ai';
    }
    return null;
  };

  return check(path) || check(hashPath);
}

function getPageFromLocation(pathname: string, hash: string): ActivePage {
  const path = normalizePath(pathname);
  const hashPath = hash.startsWith('#/') ? normalizePath(hash.slice(1)) : '';

  if (
    path === '/blogs' ||
    path === '/newsletter' ||
    hashPath === '/blogs' ||
    hashPath === '/newsletter'
  ) {
    return 'blogs';
  }
  if (getConsultingTabFromLocation(pathname, hash)) return 'consulting';
  if (getLegalTabFromLocation(pathname, hash)) return 'legal';
  return 'home';
}

function setMetaTag(selector: string, attribute: 'name' | 'property', key: string, content: string) {
  let tag = document.querySelector<HTMLMetaElement>(selector);
  if (!tag) {
    tag = document.createElement('meta');
    tag.setAttribute(attribute, key);
    document.head.appendChild(tag);
  }
  tag.content = content;
}

export default function App() {
  const [config, setConfig] = useState<SiteConfig>(() => loadSiteConfig());
  const [activePage, setActivePage] = useState<ActivePage>(() =>
    getPageFromLocation(window.location.pathname, window.location.hash)
  );
  const [activePractice, setActivePractice] = useState<ConsultingPracticeTab>(
    () =>
      getConsultingTabFromLocation(window.location.pathname, window.location.hash) || 'ai'
  );
  const [activeLegalTab, setActiveLegalTab] = useState<LegalTabId>(
    () =>
      getLegalTabFromLocation(window.location.pathname, window.location.hash) || 'terms'
  );
  const [selectedService, setSelectedService] = useState<TopmateService | null>(null);
  const [selectedPost, setSelectedPost] = useState<LinkedInBlogPost | null>(null);
  const [customizerOpen, setCustomizerOpen] = useState(false);

  // Sync dynamic page title, canonical URL, OpenGraph, and Twitter metadata
  useEffect(() => {
    const meta = PAGE_META[activePage];
    const title =
      activePage === 'consulting' && activePractice === 'bi'
        ? 'Business Intelligence Consulting — Global DataOps & Delivery Consulting'
        : meta.title;
    const canonicalUrl = `${window.location.origin}${window.location.pathname}`;
    const absoluteImage = `${window.location.origin}${meta.image}`;

    document.title = title;

    let canonicalLink = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!canonicalLink) {
      canonicalLink = document.createElement('link');
      canonicalLink.rel = 'canonical';
      document.head.appendChild(canonicalLink);
    }
    canonicalLink.href = canonicalUrl;

    setMetaTag('meta[name="description"]', 'name', 'description', meta.description);
    setMetaTag('meta[property="og:url"]', 'property', 'og:url', canonicalUrl);
    setMetaTag('meta[property="og:title"]', 'property', 'og:title', title);
    setMetaTag('meta[property="og:description"]', 'property', 'og:description', meta.description);
    setMetaTag('meta[property="og:image"]', 'property', 'og:image', absoluteImage);
    setMetaTag('meta[name="twitter:title"]', 'name', 'twitter:title', title);
    setMetaTag('meta[name="twitter:description"]', 'name', 'twitter:description', meta.description);
    setMetaTag('meta[name="twitter:image"]', 'name', 'twitter:image', absoluteImage);
  }, [activePage, activePractice]);

  useEffect(() => {
    const syncFromUrl = () => {
      const next = getPageFromLocation(window.location.pathname, window.location.hash);
      setActivePage(next);

      const practiceTab = getConsultingTabFromLocation(
        window.location.pathname,
        window.location.hash
      );
      if (practiceTab) {
        setActivePractice(practiceTab);
      }

      const legalTab = getLegalTabFromLocation(
        window.location.pathname,
        window.location.hash
      );
      if (legalTab) {
        setActiveLegalTab(legalTab);
      }

      if (next !== 'home') {
        window.scrollTo({ top: 0, behavior: 'auto' });
      }
    };

    window.addEventListener('popstate', syncFromUrl);
    window.addEventListener('hashchange', syncFromUrl);
    return () => {
      window.removeEventListener('popstate', syncFromUrl);
      window.removeEventListener('hashchange', syncFromUrl);
    };
  }, []);

  const handleOpenConsulting = useCallback((tab: ConsultingPracticeTab = 'ai') => {
    const targetPath =
      tab === 'bi' ? '/consulting/business-intelligence' : '/consulting';
    if (window.location.pathname !== targetPath || window.location.hash) {
      window.history.pushState(null, '', targetPath);
    }
    setActivePractice(tab);
    setActivePage('consulting');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleOpenBlogs = useCallback(() => {
    if (window.location.pathname !== '/blogs' || window.location.hash) {
      window.history.pushState(null, '', '/blogs');
    }
    setActivePage('blogs');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleOpenLegal = useCallback((tab: LegalTabId) => {
    const targetPath = `/${tab}`;
    if (window.location.pathname !== targetPath || window.location.hash) {
      window.history.pushState(null, '', targetPath);
    }
    setActiveLegalTab(tab);
    setActivePage('legal');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleNavigateHome = useCallback((sectionId?: string) => {
    setActivePage('home');
    if (sectionId && sectionId !== 'top') {
      window.history.pushState(null, '', `/#${sectionId}`);
      requestAnimationFrame(() => {
        setTimeout(() => {
          document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
        }, 40);
      });
    } else {
      window.history.pushState(null, '', '/');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, []);

  const handleSaveConfig = (nextConfig: SiteConfig) => {
    setConfig(nextConfig);
    saveSiteConfig(nextConfig);
  };

  const handleResetConfig = () => {
    const defaults = resetSiteConfig();
    setConfig(defaults);
  };

  return (
    <div className="min-h-screen bg-[#050505] text-slate-100">
      <Navbar
        firstName={config.firstName}
        lastName={config.lastName}
        activePage={activePage}
        activePractice={activePractice}
        onNavigateHome={handleNavigateHome}
        onOpenConsulting={handleOpenConsulting}
        onOpenBlogs={handleOpenBlogs}
      />

      <main>
        {activePage === 'blogs' ? (
          <NewsletterPage
            blogPosts={config.blogPosts}
            linkedinActivityUrl={config.linkedinActivityUrl}
            topmateUrl={config.topmateUrl}
            onBackHome={() => handleNavigateHome('top')}
            onSelectPost={setSelectedPost}
          />
        ) : activePage === 'consulting' ? (
          <GlobalDataOpsConsultingPage
            activePractice={activePractice}
            tracks={config.consultingTracks}
            email={config.email}
            topmateUrl={config.topmateUrl}
            onSelectPractice={(tab) => {
              setActivePractice(tab);
              const targetPath =
                tab === 'bi' ? '/consulting/business-intelligence' : '/consulting/ai-data';
              window.history.replaceState(null, '', targetPath);
            }}
            onBackHome={() => handleNavigateHome('top')}
          />
        ) : activePage === 'legal' ? (
          <LegalPage
            activeTab={activeLegalTab}
            email={config.email}
            fullName={config.fullName}
            location={config.location}
            whatsappUrl="https://wa.me/919051039090"
            onSelectTab={handleOpenLegal}
            onBackHome={() => handleNavigateHome('top')}
          />
        ) : (
          <>
            <Hero config={config} />
            <MarqueeTicker items={config.tickerItems} />
            <AboutSection config={config} />
            <QualificationSection qualifications={config.qualifications} />
            <ExperienceSection experience={config.experience} linkedinUrl={config.linkedinUrl} />
            <ExpertiseSection
              groups={config.expertiseGroups}
              onOpenConsulting={() => handleOpenConsulting('bi')}
            />

            {/* Unified Global DataOps & Delivery Consulting Banner */}
            <section
              id="consulting"
              className="border-y border-white/10 bg-[#08080B] py-16 md:py-20"
            >
              <div className="mx-auto max-w-[1200px] px-6">
                <div className="flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-center">
                  <div className="flex max-w-2xl items-start gap-4">
                    <img
                      src="/assets/aistudio/Gemini_Generated_Image_ee0b1b78defeffbc_d3239357.png"
                      alt="GDDC — Global DataOps & Delivery Consulting logo"
                      referrerPolicy="no-referrer"
                      className="h-14 w-14 shrink-0 rounded-xl border border-cyan-400/25 bg-[#081220] object-cover sm:h-16 sm:w-16"
                    />
                    <div>
                      <p className="text-sm font-medium text-red-400">
                        Unified Advisory &amp; Delivery Practice
                      </p>
                      <h2
                        className="font-display text-balance mt-1.5 font-bold tracking-tight text-white"
                        style={{ fontSize: 'clamp(1.75rem, 2.8vw, 2.4rem)', lineHeight: 1.15 }}
                      >
                        Global DataOps &amp; Delivery Consulting
                      </h2>
                      <p className="mt-2.5 text-base leading-relaxed text-slate-400">
                        Explore both practices in one place—AI Data Labeling &amp; 3D HD Mapping
                        alongside Power BI, Tableau &amp; Looker executive dashboard consulting.
                      </p>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-3">
                    <a
                      href="/consulting"
                      onClick={(e) => {
                        e.preventDefault();
                        handleOpenConsulting('ai');
                      }}
                      className="inline-flex min-h-[48px] items-center gap-2 rounded-lg bg-red-600 px-6 py-3 text-sm font-semibold text-white whitespace-nowrap shrink-0 transition-colors hover:bg-red-500"
                    >
                      <span>Explore Consulting</span>
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </a>

                    <a
                      href={GLOBAL_DATAOPS_LINKEDIN_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[48px] items-center gap-1.5 rounded-lg border border-white/15 bg-white/[0.03] px-5 py-3 text-sm font-semibold text-white whitespace-nowrap shrink-0 transition-colors hover:border-white/35 hover:bg-white/[0.07]"
                    >
                      <span>Company LinkedIn</span>
                      <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    </a>
                  </div>
                </div>
              </div>
            </section>

            <ServicesSection
              services={config.services}
              topmateUrl={config.topmateUrl}
              onSelectService={setSelectedService}
            />

            <section
              id="blog"
              className="border-y border-white/10 bg-[#08080B] py-16 md:py-20"
            >
              <div className="mx-auto flex max-w-[1200px] flex-col items-start justify-between gap-6 px-6 md:flex-row md:items-center">
                <div className="max-w-2xl">
                  <p className="text-sm font-medium text-red-400">Publications &amp; Insights</p>
                  <h2
                    className="font-display text-balance mt-2 font-bold tracking-tight text-white"
                    style={{ fontSize: 'clamp(1.75rem, 2.8vw, 2.4rem)', lineHeight: 1.15 }}
                  >
                    Blogs
                  </h2>
                  <p className="mt-2.5 text-base leading-relaxed text-slate-400">
                    Read all 10 published editions of Human In The Loop alongside featured LinkedIn
                    field notes on data labeling, 3D HD mapping, and AI operations leadership.
                  </p>
                </div>

                <a
                  href="/blogs"
                  onClick={(e) => {
                    e.preventDefault();
                    handleOpenBlogs();
                  }}
                  className="inline-flex min-h-[48px] items-center gap-2 rounded-lg bg-red-600 px-6 py-3 text-sm font-semibold text-white whitespace-nowrap shrink-0 transition-colors hover:bg-red-500"
                >
                  <span>Read All Blogs</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>
            </section>

            <OutcomesSection outcomes={config.outcomes} linkedinUrl={config.linkedinUrl} />
            <FaqSection faqs={config.faqs} />
            <ContactSection config={config} />
          </>
        )}
      </main>

      <Footer
        config={config}
        onOpenCustomizer={() => setCustomizerOpen(true)}
        onOpenConsulting={handleOpenConsulting}
        onOpenBlogs={handleOpenBlogs}
        onOpenLegal={handleOpenLegal}
        onNavigateHome={handleNavigateHome}
      />

      <FloatingWhatsApp />

      <SessionDetailModal
        service={selectedService}
        topmateUrl={config.topmateUrl}
        onClose={() => setSelectedService(null)}
      />

      <BlogPostModal
        post={selectedPost}
        linkedinActivityUrl={config.linkedinActivityUrl}
        onClose={() => setSelectedPost(null)}
      />

      <ProfileCustomizerModal
        open={customizerOpen}
        config={config}
        onSave={handleSaveConfig}
        onReset={handleResetConfig}
        onClose={() => setCustomizerOpen(false)}
      />
    </div>
  );
}
