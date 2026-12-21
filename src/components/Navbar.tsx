import { Menu, X } from 'lucide-react';
import { useEffect, useState } from 'react';

interface NavbarProps {
  firstName: string;
  lastName: string;
  activePage: 'home' | 'newsletter';
  onNavigateHome: (sectionId?: string) => void;
  onOpenNewsletter: () => void;
}

const SECTION_LINKS = [
  { label: 'About', sectionId: 'about', href: '#about' },
  { label: 'Experience', sectionId: 'experience', href: '#experience' },
  { label: 'Consulting', sectionId: 'consulting', href: '#consulting' },
  { label: 'Services', sectionId: 'services', href: '#services' },
  { label: 'Blog', sectionId: 'blog', href: '#blog' },
];

export function Navbar({
  firstName,
  lastName,
  activePage,
  onNavigateHome,
  onOpenNewsletter,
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
      <div className="mx-auto flex max-w-[1200px] items-center justify-between gap-8 px-6 py-4">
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

        {/* Zone 2: Clean single-line navigation links */}
        <nav
          aria-label="Primary Navigation"
          className="hidden md:flex items-center gap-6 text-sm font-medium text-slate-300"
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
            href="#/newsletter"
            onClick={(e) => {
              e.preventDefault();
              onOpenNewsletter();
            }}
            aria-current={activePage === 'newsletter' ? 'page' : undefined}
            className={`relative py-1 whitespace-nowrap shrink-0 transition-colors duration-150 after:absolute after:bottom-0 after:left-0 after:h-[2px] after:bg-red-500 after:transition-all after:duration-200 ${
              activePage === 'newsletter'
                ? 'text-white after:w-full'
                : 'text-slate-300 hover:text-white after:w-0 hover:after:w-full'
            }`}
          >
            Newsletter
          </a>
        </nav>

        {/* Zone 3: Single Primary Action */}
        <div className="hidden md:flex items-center shrink-0">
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
        </div>

        {/* Mobile menu toggle */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          className="inline-flex h-11 w-11 items-center justify-center rounded-lg text-slate-200 transition-colors hover:bg-white/10 md:hidden"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="border-t border-white/10 bg-[#0A0A0C] px-6 py-4 md:hidden">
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
              href="#/newsletter"
              onClick={(e) => {
                e.preventDefault();
                setMobileOpen(false);
                onOpenNewsletter();
              }}
              aria-current={activePage === 'newsletter' ? 'page' : undefined}
              className={`flex min-h-[44px] items-center text-base font-medium ${
                activePage === 'newsletter'
                  ? 'text-red-400'
                  : 'text-slate-200 hover:text-red-400'
              }`}
            >
              Newsletter (10 Articles)
            </a>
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
          </nav>
        </div>
      )}
    </header>
  );
}
