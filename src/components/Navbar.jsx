import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X } from 'lucide-react';

const NAV_ITEMS = [
  { label: 'Home', href: '#home' },
  { label: 'About Me', href: '#about' },
  { label: 'Journey', href: '#journey' },
  { label: 'Skills', href: '#skills' },
  { label: 'Selected Works', href: '#projects' },
  { label: 'Contact', href: '#contact' },
];

export default function Navbar() {
  const [activeSection, setActiveSection] = useState('home');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [hasScrolled, setHasScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setHasScrolled(window.scrollY > 20);

      const sections = ['home', 'about', 'journey', 'skills', 'projects', 'contact'];
      const scrollPosition = window.scrollY + 200;

      for (let i = sections.length - 1; i >= 0; i--) {
        const el = document.getElementById(sections[i]);
        if (el && el.offsetTop <= scrollPosition) {
          setActiveSection(sections[i]);
          break;
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (!mobileMenuOpen) return;
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') setMobileMenuOpen(false);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [mobileMenuOpen]);

  const scrollToSection = (e, href) => {
    e.preventDefault();
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
    setMobileMenuOpen(false);
  };

  return (
    <>
      {/* Floating Header */}
      <header className="fixed top-0 left-0 right-0 z-40 flex justify-center px-3 sm:px-4 pt-[max(0.75rem,env(safe-area-inset-top))] md:pt-6 pointer-events-none transition-all duration-300">
        <nav
          className={`pointer-events-auto flex items-center justify-between gap-3 md:gap-5 lg:gap-8 w-full max-w-[440px] md:w-auto md:max-w-none pl-4 pr-2 md:px-5 lg:px-7 py-1 md:py-2.5 rounded-full border transition-all duration-300 ${
            hasScrolled
              ? 'bg-white/95 backdrop-blur-md border-neutral-300 shadow-[0_4px_20px_rgba(0,0,0,0.05)]'
              : 'bg-white/85 backdrop-blur-sm border-neutral-200'
          }`}
          aria-label="Main Navigation"
        >
          {/* Brand */}
          <a
            href="#home"
            onClick={(e) => scrollToSection(e, '#home')}
            className="inline-flex items-center min-h-[44px] md:min-h-0 px-1 text-sm md:text-base font-bold tracking-tight text-black font-display hover:opacity-75 transition-opacity shrink-0"
          >
            Rapi
          </a>

          {/* Desktop Nav Items */}
          <div className="hidden md:flex items-center gap-0.5 lg:gap-1">
            {NAV_ITEMS.map((item) => {
              const targetId = item.href.substring(1);
              const isActive = activeSection === targetId;
              return (
                <a
                  key={item.label}
                  href={item.href}
                  onClick={(e) => scrollToSection(e, item.href)}
                  className={`relative px-2.5 lg:px-3.5 py-1.5 text-xs font-medium tracking-wide whitespace-nowrap transition-colors rounded-full ${
                    isActive
                      ? 'text-black font-semibold'
                      : 'text-neutral-600 hover:text-black'
                  }`}
                >
                  {item.label}
                  {isActive && (
                    <motion.div
                      layoutId="activeNavPill"
                      className="absolute inset-0 bg-neutral-100 rounded-full -z-10"
                      transition={{ type: "spring", stiffness: 400, damping: 32 }}
                    />
                  )}
                </a>
              );
            })}
          </div>

          {/* Mobile Menu Trigger */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-nav-drawer"
            className="md:hidden inline-flex items-center justify-center gap-1.5 min-h-[44px] min-w-[44px] px-3.5 text-xs font-semibold text-neutral-900 hover:bg-neutral-100 active:bg-neutral-200/70 rounded-full transition-colors pointer-events-auto"
          >
            <span>{mobileMenuOpen ? 'Close' : 'Menu'}</span>
            {mobileMenuOpen ? <X className="w-4 h-4 shrink-0" /> : <Menu className="w-4 h-4 shrink-0" />}
          </button>
        </nav>
      </header>

      {/* Mobile Drawer Backdrop & Panel */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <>
            <motion.div
              key="mobile-nav-backdrop"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.18 }}
              onClick={() => setMobileMenuOpen(false)}
              className="fixed inset-0 z-30 bg-black/20 backdrop-blur-[1px] md:hidden"
              aria-hidden="true"
            />
            <motion.div
              key="mobile-nav-drawer"
              id="mobile-nav-drawer"
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.2 }}
              style={{ top: 'calc(max(0.75rem, env(safe-area-inset-top)) + 4.25rem)' }}
              className="fixed inset-x-3 sm:inset-x-4 z-40 md:hidden max-w-[440px] mx-auto max-h-[calc(100dvh-6rem)] overflow-y-auto bg-white border border-neutral-200 rounded-2xl p-2.5 shadow-xl"
            >
              <div className="flex flex-col gap-1">
                {NAV_ITEMS.map((item) => {
                  const targetId = item.href.substring(1);
                  const isActive = activeSection === targetId;
                  return (
                    <a
                      key={item.label}
                      href={item.href}
                      onClick={(e) => scrollToSection(e, item.href)}
                      className={`flex items-center justify-between min-h-[48px] px-4 py-3 text-sm rounded-xl transition-colors active:scale-[0.99] ${
                        isActive
                          ? 'bg-neutral-100 font-semibold text-black'
                          : 'text-neutral-700 hover:bg-neutral-50 active:bg-neutral-100'
                      }`}
                    >
                      <span>{item.label}</span>
                      {isActive && <span className="w-1.5 h-1.5 rounded-full bg-black shrink-0" />}
                    </a>
                  );
                })}
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
