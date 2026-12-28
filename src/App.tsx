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

const LEGAL_HASH_MAP: Record<string, LegalTabId> = {
  '#/terms': 'terms',
  '#/privacy': 'privacy',
  '#/refund': 'refund',
  '#/cancellation': 'refund',
  '#/disclaimer': 'disclaimer',
  '#/cookies': 'cookies',
};

const PAGE_TITLES: Record<ActivePage, string> = {
  home: 'Babloo Jaiswal — Global DataOps, BI & Career Advisory',
  consulting: 'Global DataOps & Delivery Consulting — Babloo Jaiswal',
  blogs: 'Blogs & Human In The Loop — Babloo Jaiswal',
  legal: 'Policies & Legal — Babloo Jaiswal',
};

function getLegalTabFromHash(hash: string): LegalTabId | null {
  for (const [prefix, tab] of Object.entries(LEGAL_HASH_MAP)) {
    if (hash.startsWith(prefix)) return tab;
  }
  return null;
}

function getConsultingTabFromHash(hash: string): ConsultingPracticeTab | null {
  if (hash.startsWith('#/business-intelligence')) return 'bi';
  if (hash.startsWith('#/ai-data-consulting')) return 'ai';
  if (hash.startsWith('#/consulting')) return 'ai';
  return null;
}

function getPageFromHash(): ActivePage {
  const hash = window.location.hash;
  if (hash.startsWith('#/blogs') || hash.startsWith('#/newsletter')) {
    return 'blogs';
  }
  if (getConsultingTabFromHash(hash)) return 'consulting';
  if (getLegalTabFromHash(hash)) return 'legal';
  return 'home';
}

export default function App() {
  const [config, setConfig] = useState<SiteConfig>(() => loadSiteConfig());
  const [activePage, setActivePage] = useState<ActivePage>(() => getPageFromHash());
  const [activePractice, setActivePractice] = useState<ConsultingPracticeTab>(
    () => getConsultingTabFromHash(window.location.hash) || 'ai'
  );
  const [activeLegalTab, setActiveLegalTab] = useState<LegalTabId>(
    () => getLegalTabFromHash(window.location.hash) || 'terms'
  );
  const [selectedService, setSelectedService] = useState<TopmateService | null>(null);
  const [selectedPost, setSelectedPost] = useState<LinkedInBlogPost | null>(null);
  const [customizerOpen, setCustomizerOpen] = useState(false);

  // Sync dynamic page title, canonical URL, and og:url for SEO
  useEffect(() => {
    document.title = PAGE_TITLES[activePage];
    const canonicalUrl = `${window.location.origin}${window.location.pathname}`;

    let canonicalLink = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!canonicalLink) {
      canonicalLink = document.createElement('link');
      canonicalLink.rel = 'canonical';
      document.head.appendChild(canonicalLink);
    }
    canonicalLink.href = canonicalUrl;

    let ogUrlMeta = document.querySelector<HTMLMetaElement>('meta[property="og:url"]');
    if (!ogUrlMeta) {
      ogUrlMeta = document.createElement('meta');
      ogUrlMeta.setAttribute('property', 'og:url');
      document.head.appendChild(ogUrlMeta);
    }
    ogUrlMeta.content = canonicalUrl;
  }, [activePage]);

  useEffect(() => {
    const handleHashChange = () => {
      const next = getPageFromHash();
      setActivePage(next);
      const practiceTab = getConsultingTabFromHash(window.location.hash);
      if (practiceTab) {
        setActivePractice(practiceTab);
      }
      const legalTab = getLegalTabFromHash(window.location.hash);
      if (legalTab) {
        setActiveLegalTab(legalTab);
      }
      if (next !== 'home') {
        window.scrollTo({ top: 0, behavior: 'auto' });
      }
    };
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const handleOpenConsulting = useCallback((tab: ConsultingPracticeTab = 'ai') => {
    const targetHash =
      tab === 'bi' ? '#/business-intelligence' : '#/consulting';
    if (window.location.hash !== targetHash) {
      window.location.hash = targetHash;
    }
    setActivePractice(tab);
    setActivePage('consulting');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleOpenBlogs = useCallback(() => {
    if (window.location.hash !== '#/blogs') {
      window.location.hash = '#/blogs';
    }
    setActivePage('blogs');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleOpenLegal = useCallback((tab: LegalTabId) => {
    const targetHash = `#/${tab}`;
    if (window.location.hash !== targetHash) {
      window.location.hash = targetHash;
    }
    setActiveLegalTab(tab);
    setActivePage('legal');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleNavigateHome = useCallback((sectionId?: string) => {
    setActivePage('home');
    if (sectionId && sectionId !== 'top') {
      window.history.replaceState(null, '', `#${sectionId}`);
      requestAnimationFrame(() => {
        setTimeout(() => {
          document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
        }, 40);
      });
    } else {
      window.history.replaceState(null, '', '#top');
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
              const targetHash =
                tab === 'bi' ? '#/business-intelligence' : '#/ai-data-consulting';
              window.history.replaceState(null, '', targetHash);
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
                  <div className="max-w-2xl">
                    <p className="text-sm font-medium text-red-400">
                      Unified Advisory &amp; Delivery Practice
                    </p>
                    <h2
                      className="font-display text-balance mt-2 font-bold tracking-tight text-white"
                      style={{ fontSize: 'clamp(1.75rem, 2.8vw, 2.4rem)', lineHeight: 1.15 }}
                    >
                      Global DataOps &amp; Delivery Consulting
                    </h2>
                    <p className="mt-2.5 text-base leading-relaxed text-slate-400">
                      Explore both practices in one place—AI Data Labeling &amp; 3D HD Mapping
                      alongside Power BI, Tableau &amp; Looker executive dashboard consulting.
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center gap-3">
                    <a
                      href="#/consulting"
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
                  href="#/blogs"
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
