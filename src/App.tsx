/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { ArrowRight } from 'lucide-react';
import { useCallback, useEffect, useState } from 'react';
import { AboutSection } from './components/AboutSection';
import { BlogPostModal } from './components/BlogPostModal';
import { BusinessIntelligencePage } from './components/BusinessIntelligencePage';
import { ContactSection } from './components/ContactSection';
import { DataLabelingConsultingSection } from './components/DataLabelingConsultingSection';
import { ExperienceSection } from './components/ExperienceSection';
import { ExpertiseSection } from './components/ExpertiseSection';
import { FaqSection } from './components/FaqSection';
import { Footer } from './components/Footer';
import { Hero } from './components/Hero';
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

type ActivePage = 'home' | 'blogs' | 'bi';

function getPageFromHash(): ActivePage {
  if (
    window.location.hash.startsWith('#/blogs') ||
    window.location.hash.startsWith('#/newsletter')
  ) {
    return 'blogs';
  }
  if (window.location.hash.startsWith('#/business-intelligence')) return 'bi';
  return 'home';
}

export default function App() {
  const [config, setConfig] = useState<SiteConfig>(() => loadSiteConfig());
  const [activePage, setActivePage] = useState<ActivePage>(() => getPageFromHash());
  const [selectedService, setSelectedService] = useState<TopmateService | null>(null);
  const [selectedPost, setSelectedPost] = useState<LinkedInBlogPost | null>(null);
  const [preselectedTopic, setPreselectedTopic] = useState<string | null>(null);
  const [customizerOpen, setCustomizerOpen] = useState(false);

  useEffect(() => {
    const handleHashChange = () => {
      const next = getPageFromHash();
      setActivePage(next);
      if (next !== 'home') {
        window.scrollTo({ top: 0, behavior: 'auto' });
      }
    };
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const handleOpenBlogs = useCallback(() => {
    if (window.location.hash !== '#/blogs') {
      window.location.hash = '#/blogs';
    }
    setActivePage('blogs');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleOpenBI = useCallback(() => {
    if (window.location.hash !== '#/business-intelligence') {
      window.location.hash = '#/business-intelligence';
    }
    setActivePage('bi');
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

  const handleInquireConsulting = (trackTitle: string) => {
    setPreselectedTopic(trackTitle);
    const contactEl = document.getElementById('contact');
    contactEl?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-[#050505] text-slate-100">
      <Navbar
        firstName={config.firstName}
        lastName={config.lastName}
        activePage={activePage}
        onNavigateHome={handleNavigateHome}
        onOpenBlogs={handleOpenBlogs}
        onOpenBI={handleOpenBI}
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
        ) : activePage === 'bi' ? (
          <BusinessIntelligencePage
            email={config.email}
            topmateUrl={config.topmateUrl}
            onBackHome={() => handleNavigateHome('top')}
          />
        ) : (
          <>
            <Hero config={config} />
            <MarqueeTicker items={config.tickerItems} />
            <AboutSection config={config} />
            <QualificationSection qualifications={config.qualifications} />
            <ExperienceSection experience={config.experience} linkedinUrl={config.linkedinUrl} />
            <ExpertiseSection groups={config.expertiseGroups} onOpenBI={handleOpenBI} />
            <DataLabelingConsultingSection
              tracks={config.consultingTracks}
              email={config.email}
              topmateUrl={config.topmateUrl}
              onInquireConsulting={handleInquireConsulting}
            />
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
            <ContactSection config={config} preselectedTopic={preselectedTopic} />
          </>
        )}
      </main>

      <Footer
        config={config}
        onOpenCustomizer={() => setCustomizerOpen(true)}
        onOpenBlogs={handleOpenBlogs}
        onOpenBI={handleOpenBI}
        onNavigateHome={handleNavigateHome}
      />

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
