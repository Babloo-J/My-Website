import { ArrowUpRight, Clock, MessageCircle, SlidersHorizontal } from 'lucide-react';
import { SiteConfig } from '../data/profileData';
import {
  ConsultingPracticeTab,
  GLOBAL_DATAOPS_LINKEDIN_URL,
} from './GlobalDataOpsConsultingPage';
import type { LegalTabId } from './LegalPage';

const WHATSAPP_CHAT_URL = 'https://wa.me/919051039090';
const SUPPORT_HOURS = '10:00 AM to 7:00 PM IST, Monday to Friday';

interface FooterProps {
  config: SiteConfig;
  onOpenCustomizer: () => void;
  onOpenConsulting: (tab?: ConsultingPracticeTab) => void;
  onOpenBlogs: () => void;
  onOpenLegal: (tab: LegalTabId) => void;
  onNavigateHome: (sectionId?: string) => void;
}

export function Footer({
  config,
  onOpenCustomizer,
  onOpenConsulting,
  onOpenBlogs,
  onOpenLegal,
  onNavigateHome,
}: FooterProps) {
  const year = new Date().getFullYear();

  const jumpTo = (sectionId: string) => (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    onNavigateHome(sectionId);
  };

  const openLegal = (tab: LegalTabId) => (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    onOpenLegal(tab);
  };

  return (
    <footer className="border-t border-white/10 bg-[#050505] py-14 text-slate-400">
      <div className="mx-auto max-w-[1200px] px-6">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          {/* Column 1: Brand & Summary */}
          <div className="md:col-span-4">
            <a
              href="#top"
              onClick={jumpTo('top')}
              className="font-display text-2xl font-bold tracking-tight text-white"
            >
              {config.firstName}
              <span className="text-red-500">{config.lastName}</span>.
            </a>
            <p className="mt-3 max-w-sm text-sm leading-relaxed text-slate-400">
              {config.roleTitle}. 20+ years scaling GIS, 3D HD Mapping, and AI Data Labeling
              operations—advising organizations and mentoring leaders worldwide.
            </p>
          </div>

          {/* Column 2: Explore */}
          <div className="md:col-span-2">
            <h3 className="font-display text-sm font-semibold text-white">Explore</h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <a href="#about" onClick={jumpTo('about')} className="transition-colors hover:text-white">
                  About
                </a>
              </li>
              <li>
                <a href="#qualification" onClick={jumpTo('qualification')} className="transition-colors hover:text-white">
                  Education &amp; Certifications
                </a>
              </li>
              <li>
                <a href="#experience" onClick={jumpTo('experience')} className="transition-colors hover:text-white">
                  Experience
                </a>
              </li>
              <li>
                <a
                  href="#/consulting"
                  onClick={(e) => {
                    e.preventDefault();
                    onOpenConsulting();
                  }}
                  className="transition-colors hover:text-white"
                >
                  Global DataOps &amp; Delivery Consulting
                </a>
              </li>
              <li>
                <a href="#services" onClick={jumpTo('services')} className="transition-colors hover:text-white">
                  Career Mentorship
                </a>
              </li>
              <li>
                <a
                  href="#/blogs"
                  onClick={(e) => {
                    e.preventDefault();
                    onOpenBlogs();
                  }}
                  className="transition-colors hover:text-white"
                >
                  Blogs
                </a>
              </li>
              <li>
                <a
                  href="https://resumetemplates.babloojaiswal.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 transition-colors hover:text-red-400"
                >
                  <span>Resume Templates</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </li>
            </ul>
          </div>

          {/* Column 3: Direct Contact & Links */}
          <div className="md:col-span-3">
            <h3 className="font-display text-sm font-semibold text-white">Connect</h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <a
                  href={`mailto:${config.email}`}
                  className="break-all transition-colors hover:text-white"
                >
                  {config.email}
                </a>
              </li>
              <li>
                <a
                  href={`tel:${config.phone.replace(/\s+/g, '')}`}
                  className="tabular-nums transition-colors hover:text-white"
                >
                  {config.phone}
                </a>
              </li>
              <li>
                <a
                  href={WHATSAPP_CHAT_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-emerald-400 transition-colors hover:text-emerald-300"
                >
                  <MessageCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  <span>WhatsApp Chat</span>
                  <ArrowUpRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                </a>
              </li>
              <li className="flex items-start gap-1.5 text-xs leading-relaxed text-slate-400">
                <Clock className="mt-0.5 h-3.5 w-3.5 shrink-0 text-slate-500" aria-hidden="true" />
                <span>{SUPPORT_HOURS}</span>
              </li>
              <li>
                <a
                  href={config.topmateUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 transition-colors hover:text-red-400"
                >
                  <span>Topmate Booking</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </li>
              <li>
                <a
                  href={GLOBAL_DATAOPS_LINKEDIN_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 transition-colors hover:text-red-400"
                >
                  <span>Global DataOps LinkedIn</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </li>
              <li>
                <a
                  href={config.linkedinActivityUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 transition-colors hover:text-red-400"
                >
                  <span>LinkedIn Posts &amp; Activity</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </li>
              <li className="text-xs text-slate-500">{config.location}</li>
            </ul>
          </div>

          {/* Column 4: Legal & Policies */}
          <div className="md:col-span-3">
            <h3 className="font-display text-sm font-semibold text-white">Policies &amp; Legal</h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <a
                  href="#/terms"
                  onClick={openLegal('terms')}
                  className="transition-colors hover:text-white"
                >
                  Terms and Conditions
                </a>
              </li>
              <li>
                <a
                  href="#/privacy"
                  onClick={openLegal('privacy')}
                  className="transition-colors hover:text-white"
                >
                  Privacy Policy
                </a>
              </li>
              <li>
                <a
                  href="#/refund"
                  onClick={openLegal('refund')}
                  className="transition-colors hover:text-white"
                >
                  Cancellation &amp; Refund
                </a>
              </li>
              <li>
                <a
                  href="#/disclaimer"
                  onClick={openLegal('disclaimer')}
                  className="transition-colors hover:text-white"
                >
                  Disclaimer
                </a>
              </li>
              <li>
                <a
                  href="#/cookies"
                  onClick={openLegal('cookies')}
                  className="transition-colors hover:text-white"
                >
                  Cookie &amp; Storage Notice
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Copyright + Site Customizer Trigger */}
        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-white/10 pt-6 text-xs text-slate-500 sm:flex-row sm:items-center">
          <p>
            © {year} {config.fullName}. All rights reserved.
          </p>

          <button
            type="button"
            onClick={onOpenCustomizer}
            aria-label="Site settings"
            title="Site settings"
            className="inline-flex h-8 w-8 items-center justify-center rounded-lg text-slate-600 opacity-50 transition-all hover:bg-white/[0.05] hover:text-slate-300 hover:opacity-100"
          >
            <SlidersHorizontal className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </div>
      </div>
    </footer>
  );
}
