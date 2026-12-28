import { Menu, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import type { ConsultingPracticeTab } from './GlobalDataOpsConsultingPage';

interface NavbarProps {
  firstName: string;
  lastName: string;
  activePage: 'home' | 'consulting' | 'blogs' | 'legal';
  activePractice: ConsultingPracticeTab;
  onNavigateHome: (sectionId?: string) => void;
  onOpenConsulting: (tab?: ConsultingPracticeTab) => void;
  onOpenBlogs: () => void;
}

const AI_TOPMATE_BOOKING_URL = 'https://topmate.io/babloo_jaiswal/2478165';
const BI_TOPMATE_BOOKING_URL = 'https://topmate.io/babloo_jaiswal/2478089';

export function Navbar({
  firstName,
  lastName,
  activePage,
  activePractice,
  onNavigateHome,
  onOpenConsulting,
  onOpenBlogs,
}: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const navLinkClass = (isActive: boolean) =>
    `relative py-1 whitespace-nowrap shrink-0 transition-colors duration-150 after:absolute after:bottom-0 after:left-0 after:h-[2px] after:bg-red-500 after:transition-all after:duration-200 ${
      isActive
        ? 'text-white after:w-full'
        : 'text-slate-300 hover:text-white after:w-0 hover:after:w-full'
    }`;

  const renderBookButton = (mobile = false) => {
    const baseClass = mobile
      ? 'mt-3 inline-flex min-h-[44px] items-center justify-center rounded-lg bg-red-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-red-500'
      : 'inline-flex min-h-[40px] items-center justify-center rounded-lg bg-red-600 px-4 py-2 text-sm font-semibold text-white whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-red-500';

    if (activePage === 'consulting') {
      const bookingUrl =
        activePractice === 'bi' ? BI_TOPMATE_BOOKING_URL : AI_TOPMATE_BOOKING_URL;
      return (
        <a
          href={bookingUrl}
          target="_blank"
          rel="noopener noreferrer"
          onClick={mobile ? () => setMobileOpen(false) : undefined}
          className={baseClass}
        >
          Book a Session
        </a>
      );
    }

    return (
      <a
        href="#services"
        onClick={(e) => {
          if (mobile) setMobileOpen(false);
          if (activePage !== 'home') {
            e.preventDefault();
            onNavigateHome('services');
          }
        }}
        className={baseClass}
      >
        Book a Session
      </a>
    );
  };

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

        {/* Zone 2: Clean single-line navigation links (unified Consulting link) */}
        <nav
          aria-label="Primary Navigation"
          className="hidden lg:flex items-center gap-5 xl:gap-7 text-[13px] xl:text-sm font-medium text-slate-300"
        >
          <a
            href="#about"
            onClick={(e) => {
              if (activePage !== 'home') {
                e.preventDefault();
                onNavigateHome('about');
              }
            }}
            className={navLinkClass(false)}
          >
            About
          </a>

          <a
            href="#experience"
            onClick={(e) => {
              if (activePage !== 'home') {
                e.preventDefault();
                onNavigateHome('experience');
              }
            }}
            className={navLinkClass(false)}
          >
            Experience
          </a>

          <a
            href="#/consulting"
            onClick={(e) => {
              e.preventDefault();
              onOpenConsulting();
            }}
            aria-current={activePage === 'consulting' ? 'page' : undefined}
            className={navLinkClass(activePage === 'consulting')}
          >
            Global DataOps &amp; Delivery Consulting
          </a>

          <a
            href="#services"
            onClick={(e) => {
              if (activePage !== 'home') {
                e.preventDefault();
                onNavigateHome('services');
              }
            }}
            className={navLinkClass(false)}
          >
            Career Mentorship
          </a>

          <a
            href="#/blogs"
            onClick={(e) => {
              e.preventDefault();
              onOpenBlogs();
            }}
            aria-current={activePage === 'blogs' ? 'page' : undefined}
            className={navLinkClass(activePage === 'blogs')}
          >
            Blogs
          </a>
        </nav>

        {/* Zone 3: Single Primary Action */}
        <div className="hidden lg:flex items-center shrink-0">{renderBookButton(false)}</div>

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
            <a
              href="#about"
              onClick={(e) => {
                setMobileOpen(false);
                if (activePage !== 'home') {
                  e.preventDefault();
                  onNavigateHome('about');
                }
              }}
              className="flex min-h-[44px] items-center text-base font-medium text-slate-200 hover:text-red-400"
            >
              About
            </a>
            <a
              href="#experience"
              onClick={(e) => {
                setMobileOpen(false);
                if (activePage !== 'home') {
                  e.preventDefault();
                  onNavigateHome('experience');
                }
              }}
              className="flex min-h-[44px] items-center text-base font-medium text-slate-200 hover:text-red-400"
            >
              Experience
            </a>
            <a
              href="#/consulting"
              onClick={(e) => {
                e.preventDefault();
                setMobileOpen(false);
                onOpenConsulting();
              }}
              aria-current={activePage === 'consulting' ? 'page' : undefined}
              className={`flex min-h-[44px] items-center text-base font-medium ${
                activePage === 'consulting' ? 'text-red-400' : 'text-slate-200 hover:text-red-400'
              }`}
            >
              Global DataOps &amp; Delivery Consulting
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
              className="flex min-h-[44px] items-center text-base font-medium text-slate-200 hover:text-red-400"
            >
              Career Mentorship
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
                activePage === 'blogs' ? 'text-red-400' : 'text-slate-200 hover:text-red-400'
              }`}
            >
              Blogs
            </a>
            {renderBookButton(true)}
          </nav>
        </div>
      )}
    </header>
  );
}
