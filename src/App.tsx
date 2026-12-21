/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useCallback, useEffect, useState } from 'react';
import { AboutSection } from './components/AboutSection';
import { BlogPostModal } from './components/BlogPostModal';
import { BlogSection } from './components/BlogSection';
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

type ActivePage = 'home' | 'newsletter';

function getPageFromHash(): ActivePage {
  return window.location.hash.startsWith('#/newsletter') ? 'newsletter' : 'home';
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
      if (next === 'newsletter') {
        window.scrollTo({ top: 0, behavior: 'auto' });
      }
    };
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const handleOpenNewsletter = useCallback(() => {
    if (window.location.hash !== '#/newsletter') {
      window.location.hash = '#/newsletter';
    }
    setActivePage('newsletter');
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
        onOpenNewsletter={handleOpenNewsletter}
      />

      <main>
        {activePage === 'newsletter' ? (
          <NewsletterPage
            topmateUrl={config.topmateUrl}
            onBackHome={() => handleNavigateHome('top')}
            onSelectPost={setSelectedPost}
          />
        ) : (
          <>
            <Hero config={config} />
            <MarqueeTicker items={config.tickerItems} />
            <AboutSection config={config} />
            <QualificationSection qualifications={config.qualifications} />
            <ExperienceSection experience={config.experience} linkedinUrl={config.linkedinUrl} />
            <ExpertiseSection groups={config.expertiseGroups} />
            <DataLabelingConsultingSection
              tracks={config.consultingTracks}
              topmateUrl={config.topmateUrl}
              onInquireConsulting={handleInquireConsulting}
            />
            <ServicesSection
              services={config.services}
              topmateUrl={config.topmateUrl}
              onSelectService={setSelectedService}
            />
            <BlogSection
              posts={config.blogPosts}
              linkedinActivityUrl={config.linkedinActivityUrl}
              onSelectPost={setSelectedPost}
              onOpenNewsletter={handleOpenNewsletter}
            />
            <OutcomesSection outcomes={config.outcomes} linkedinUrl={config.linkedinUrl} />
            <FaqSection faqs={config.faqs} />
            <ContactSection config={config} preselectedTopic={preselectedTopic} />
          </>
        )}
      </main>

      <Footer
        config={config}
        onOpenCustomizer={() => setCustomizerOpen(true)}
        onOpenNewsletter={handleOpenNewsletter}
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
