/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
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

export default function App() {
  const [config, setConfig] = useState<SiteConfig>(() => loadSiteConfig());
  const [selectedService, setSelectedService] = useState<TopmateService | null>(null);
  const [selectedPost, setSelectedPost] = useState<LinkedInBlogPost | null>(null);
  const [preselectedTopic, setPreselectedTopic] = useState<string | null>(null);
  const [customizerOpen, setCustomizerOpen] = useState(false);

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
      <Navbar firstName={config.firstName} lastName={config.lastName} />

      <main>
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
        />
        <OutcomesSection outcomes={config.outcomes} linkedinUrl={config.linkedinUrl} />
        <FaqSection faqs={config.faqs} />
        <ContactSection config={config} preselectedTopic={preselectedTopic} />
      </main>

      <Footer config={config} onOpenCustomizer={() => setCustomizerOpen(true)} />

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
