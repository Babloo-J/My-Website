import { Menu, X } from 'lucide-react';
import { useEffect, useState } from 'react';

interface NavbarProps {
  firstName: string;
  lastName: string;
  activePage: 'home' | 'blogs' | 'bi';
  onNavigateHome: (sectionId?: string) => void;
  onOpenBlogs: () => void;
  onOpenBI: () => void;
}

const SECTION_LINKS = [
  { label: 'About', sectionId: 'about', href: '#about' },
  { label: 'Experience', sectionId: 'experience', href: '#experience' },
  { label: 'AI Data Consulting', sectionId: 'consulting', href: '#consulting' },
  { label: 'Career Mentorship', sectionId: 'services', href: '#services' },
];

export function Navbar({
  firstName,
  lastName,
  activePage,
  onNavigateHome,
  onOpenBlogs,
  onOpenBI,
}: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-40 transition-colors duration-200 ${
        scrolled
          ? 'border-b border-white/10 bg-[#050505]/90 backdrop-blur-md'
          : 'border-b border-transparent bg-[#050505]/70 backdrop-blur-xs'
      }`}
    >
      <div className="mx-auto flex max-w-[1280px] items-center justify-between gap-6 px-6 py-4">
        {/* Zone 1: Single-line Brand Wordmark */}
        <a
          href="#top"
          onClick={(e) => {
            e.preventDefault();
            onNavigateHome('top');
          }}
          className="font-display text-xl font-bold tracking-tight text-white whitespace-nowrap shrink-0"
        >
          {firstName}
          <span className="text-red-500">{lastName}</span>.
        </a>

        {/* Zone 2: Clean single-line navigation links (uniform color on Home) */}
        <nav
          aria-label="Primary Navigation"
          className="hidden lg:flex items-center gap-5 xl:gap-6 text-[13px] xl:text-sm font-medium text-slate-300"
        >
          {SECTION_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={(e) => {
                if (activePage !== 'home') {
                  e.preventDefault();
                  onNavigateHome(item.sectionId);
                }
              }}
              className="relative py-1 whitespace-nowrap shrink-0 transition-colors duration-150 hover:text-white after:absolute after:bottom-0 after:left-0 after:h-[2px] after:w-0 after:bg-red-500 after:transition-all after:duration-200 hover:after:w-full"
            >
              {item.label}
            </a>
          ))}

          <a
            href="#/business-intelligence"
            onClick={(e) => {
              e.preventDefault();
              onOpenBI();
            }}
            aria-current={activePage === 'bi' ? 'page' : undefined}
            className={`relative py-1 whitespace-nowrap shrink-0 transition-colors duration-150 after:absolute after:bottom-0 after:left-0 after:h-[2px] after:bg-red-500 after:transition-all after:duration-200 ${
              activePage === 'bi'
                ? 'text-white after:w-full'
                : 'text-slate-300 hover:text-white after:w-0 hover:after:w-full'
            }`}
          >
            Business Intelligence Consulting
          </a>

          <a
            href="#/blogs"
            onClick={(e) => {
              e.preventDefault();
              onOpenBlogs();
            }}
            aria-current={activePage === 'blogs' ? 'page' : undefined}
            className={`relative py-1 whitespace-nowrap shrink-0 transition-colors duration-150 after:absolute after:bottom-0 after:left-0 after:h-[2px] after:bg-red-500 after:transition-all after:duration-200 ${
              activePage === 'blogs'
                ? 'text-white after:w-full'
                : 'text-slate-300 hover:text-white after:w-0 hover:after:w-full'
            }`}
          >
            Blogs
          </a>
        </nav>

        {/* Zone 3: Single Primary Action */}
        <div className="hidden lg:flex items-center shrink-0">
          {activePage === 'bi' ? (
            <a
              href="https://topmate.io/babloo_jaiswal/2478089"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[40px] items-center justify-center rounded-lg bg-red-600 px-4 py-2 text-sm font-semibold text-white whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-red-500"
            >
              Book a Session
            </a>
          ) : (
            <a
              href="#services"
              onClick={(e) => {
                if (activePage !== 'home') {
                  e.preventDefault();
                  onNavigateHome('services');
                }
              }}
              className="inline-flex min-h-[40px] items-center justify-center rounded-lg bg-red-600 px-4 py-2 text-sm font-semibold text-white whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-red-500"
            >
              Book a Session
            </a>
          )}
        </div>

        {/* Mobile / Tablet menu toggle */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          className="inline-flex h-11 w-11 items-center justify-center rounded-lg text-slate-200 transition-colors hover:bg-white/10 lg:hidden"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile / Tablet Drawer */}
      {mobileOpen && (
        <div className="border-t border-white/10 bg-[#0A0A0C] px-6 py-4 lg:hidden">
          <nav aria-label="Mobile Navigation" className="flex flex-col gap-1">
            {SECTION_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={(e) => {
                  setMobileOpen(false);
                  if (activePage !== 'home') {
                    e.preventDefault();
                    onNavigateHome(item.sectionId);
                  }
                }}
                className="flex min-h-[44px] items-center text-base font-medium text-slate-200 hover:text-red-400"
              >
                {item.label}
              </a>
            ))}
            <a
              href="#/business-intelligence"
              onClick={(e) => {
                e.preventDefault();
                setMobileOpen(false);
                onOpenBI();
              }}
              aria-current={activePage === 'bi' ? 'page' : undefined}
              className={`flex min-h-[44px] items-center text-base font-medium ${
                activePage === 'bi'
                  ? 'text-red-400'
                  : 'text-slate-200 hover:text-red-400'
              }`}
            >
              Business Intelligence Consulting
            </a>
            <a
              href="#/blogs"
              onClick={(e) => {
                e.preventDefault();
                setMobileOpen(false);
                onOpenBlogs();
              }}
              aria-current={activePage === 'blogs' ? 'page' : undefined}
              className={`flex min-h-[44px] items-center text-base font-medium ${
                activePage === 'blogs'
                  ? 'text-red-400'
                  : 'text-slate-200 hover:text-red-400'
              }`}
            >
              Blogs
            </a>
            {activePage === 'bi' ? (
              <a
                href="https://topmate.io/babloo_jaiswal/2478089"
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setMobileOpen(false)}
                className="mt-3 inline-flex min-h-[44px] items-center justify-center rounded-lg bg-red-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-red-500"
              >
                Book a Session
              </a>
            ) : (
              <a
                href="#services"
                onClick={(e) => {
                  setMobileOpen(false);
                  if (activePage !== 'home') {
                    e.preventDefault();
                    onNavigateHome('services');
                  }
                }}
                className="mt-3 inline-flex min-h-[44px] items-center justify-center rounded-lg bg-red-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-red-500"
              >
                Book a Session
              </a>
            )}
          </nav>
        </div>
      )}
    </header>
  );
}
