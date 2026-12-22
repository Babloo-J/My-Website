import { ArrowUpRight, SlidersHorizontal } from 'lucide-react';
import { SiteConfig } from '../data/profileData';

interface FooterProps {
  config: SiteConfig;
  onOpenCustomizer: () => void;
  onOpenBlogs: () => void;
  onOpenBI: () => void;
  onNavigateHome: (sectionId?: string) => void;
}

export function Footer({
  config,
  onOpenCustomizer,
  onOpenBlogs,
  onOpenBI,
  onNavigateHome,
}: FooterProps) {
  const year = new Date().getFullYear();

  const jumpTo = (sectionId: string) => (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    onNavigateHome(sectionId);
  };

  return (
    <footer className="border-t border-white/10 bg-[#050505] py-14 text-slate-400">
      <div className="mx-auto max-w-[1200px] px-6">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          {/* Column 1: Brand & Summary */}
          <div className="md:col-span-5">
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
          <div className="md:col-span-3">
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
                <a href="#consulting" onClick={jumpTo('consulting')} className="transition-colors hover:text-white">
                  AI Data Consulting
                </a>
              </li>
              <li>
                <a href="#services" onClick={jumpTo('services')} className="transition-colors hover:text-white">
                  Career Mentorship
                </a>
              </li>
              <li>
                <a
                  href="#/business-intelligence"
                  onClick={(e) => {
                    e.preventDefault();
                    onOpenBI();
                  }}
                  className="transition-colors hover:text-white"
                >
                  Business Intelligence Consulting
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
            </ul>
          </div>

          {/* Column 3: Direct Contact & Links */}
          <div className="md:col-span-4">
            <h3 className="font-display text-sm font-semibold text-white">Connect</h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <a
                  href={`mailto:${config.email}`}
                  className="transition-colors hover:text-white"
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
        </div>

        {/* Bottom Copyright + Site Customizer Trigger */}
        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-white/10 pt-6 text-xs text-slate-500 sm:flex-row sm:items-center">
          <p>
            © {year} {config.fullName}. All rights reserved.
          </p>

          <button
            type="button"
            onClick={onOpenCustomizer}
            className="inline-flex min-h-[36px] items-center gap-1.5 font-medium text-slate-400 transition-colors hover:text-red-400"
          >
            <SlidersHorizontal className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Edit Site, Posts &amp; Topmate Details</span>
          </button>
        </div>
      </div>
    </footer>
  );
}
