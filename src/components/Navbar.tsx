import { useState, useEffect } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Calendar, Menu, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { siteConfig } from '../config/siteConfig';
import { JyotishCrestLogo } from './HeritageOrnaments';
import { LUXURY_EASE, ScrollProgressRule } from './MotionPrimitives';

const navLinks = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About & Legacy' },
  { to: '/services', label: 'Services' },
  { to: '/predictions', label: 'Predictions & Press' },
];

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname, location.hash]);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-40 transition-all duration-300 border-b ${
        scrolled
          ? 'bg-[#260610]/96 backdrop-blur-md border-[#C69A45]/45 shadow-[0_10px_30px_-10px_rgba(20,3,8,0.65)]'
          : 'bg-[#2E0814]/94 backdrop-blur-sm border-[#C69A45]/25 shadow-sm'
      }`}
    >
      <div
        className={`max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-8 transition-[height] duration-300 ${
          scrolled ? 'h-14 md:h-16' : 'h-16 md:h-[76px]'
        }`}
      >
        {/* Zone 1: Brand Wordmark with graceful entrance */}
        <motion.div
          initial={{ opacity: 0, x: -10 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.55, ease: LUXURY_EASE }}
          className="shrink-0"
        >
          <Link
            to="/"
            className="group flex items-center gap-3 text-[#FFF4DF] hover:text-[#E2C17A] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E2C17A] rounded-sm"
          >
            <JyotishCrestLogo
              className={`shrink-0 transition-transform duration-500 group-hover:rotate-12 ${
                scrolled ? 'w-8 h-8 md:w-9 md:h-9' : 'w-9 h-9 md:w-10 md:h-10'
              }`}
            />
            <span className="font-serif text-base sm:text-lg md:text-xl font-semibold tracking-tight">
              {siteConfig.brandName}
            </span>
          </Link>
        </motion.div>

        {/* Zone 2: Clean Single-Line Navigation Links with active & hover underlines */}
        <motion.nav
          initial={{ opacity: 0, y: -6 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.08, ease: LUXURY_EASE }}
          aria-label="Primary Navigation"
          className="hidden md:flex items-center gap-7 lg:gap-8"
        >
          {navLinks.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === '/'}
              className={({ isActive }) =>
                `group relative py-1.5 text-sm font-medium whitespace-nowrap shrink-0 transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E2C17A] rounded-sm ${
                  isActive
                    ? 'text-[#E2C17A]'
                    : 'text-[#FFF4DF]/88 hover:text-[#E2C17A]'
                }`
              }
            >
              {({ isActive }) => (
                <>
                  <span>{item.label}</span>
                  {/* Subtle hover underline for inactive links */}
                  {!isActive && (
                    <span
                      className="absolute left-0 right-0 -bottom-0.5 h-[1.5px] bg-[#E2C17A]/70 origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-300 ease-out rounded-full"
                      aria-hidden="true"
                    />
                  )}
                  {/* Shared-layout gold active indicator */}
                  {isActive && (
                    <motion.span
                      layoutId="nav-active-underline"
                      className="absolute left-0 right-0 -bottom-0.5 h-[2px] bg-gradient-to-r from-[#C69A45] via-[#E2C17A] to-[#C69A45] rounded-full"
                      transition={{ duration: 0.3, ease: LUXURY_EASE }}
                    />
                  )}
                </>
              )}
            </NavLink>
          ))}
        </motion.nav>

        {/* Zone 3: Primary Consultation CTA + Mobile Toggle */}
        <motion.div
          initial={{ opacity: 0, x: 10 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.55, delay: 0.14, ease: LUXURY_EASE }}
          className="flex items-center gap-3 shrink-0"
        >
          <Link
            to="/services#consultation-form"
            className="group hidden sm:inline-flex items-center gap-2 px-4 lg:px-5 py-2.5 rounded-md text-xs lg:text-sm font-semibold btn-gold whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FFF4DF]"
          >
            <Calendar
              className="w-4 h-4 shrink-0 transition-transform duration-200 group-hover:-translate-y-0.5"
              aria-hidden="true"
            />
            <span>Book Consultation</span>
          </Link>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded-md border border-[#C69A45]/45 text-[#FFF4DF] hover:bg-[#5B1424] transition-colors focus-visible:outline-2 focus-visible:outline-[#E2C17A]"
          >
            <AnimatePresence mode="wait" initial={false}>
              <motion.span
                key={mobileOpen ? 'close' : 'open'}
                initial={{ opacity: 0, rotate: -45 }}
                animate={{ opacity: 1, rotate: 0 }}
                exit={{ opacity: 0, rotate: 45 }}
                transition={{ duration: 0.16 }}
              >
                {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </motion.span>
            </AnimatePresence>
          </button>
        </motion.div>
      </div>

      {/* Subtle gold scroll progress hairline */}
      <ScrollProgressRule />

      {/* Mobile Navigation Drawer with staggered links */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.nav
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.28, ease: LUXURY_EASE }}
            aria-label="Mobile Navigation"
            className="md:hidden overflow-hidden bg-[#260610] border-t border-[#C69A45]/25"
          >
            <div className="px-4 py-4 space-y-1">
              {navLinks.map((item, idx) => (
                <motion.div
                  key={item.to}
                  initial={{ opacity: 0, x: -12 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.24, delay: idx * 0.045, ease: LUXURY_EASE }}
                >
                  <NavLink
                    to={item.to}
                    end={item.to === '/'}
                    className={({ isActive }) =>
                      `block px-3.5 py-3 rounded-md text-base font-medium transition-colors ${
                        isActive
                          ? 'bg-[#5B1424] text-[#E2C17A]'
                          : 'text-[#FFF4DF]/90 hover:bg-[#430D1D] hover:text-[#E2C17A]'
                      }`
                    }
                  >
                    {item.label}
                  </NavLink>
                </motion.div>
              ))}
              <motion.div
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.28, delay: 0.18, ease: LUXURY_EASE }}
                className="pt-3 border-t border-[#C69A45]/20"
              >
                <Link
                  to="/services#consultation-form"
                  className="flex items-center justify-center gap-2 w-full px-4 py-3 rounded-md text-sm font-semibold btn-gold"
                >
                  <Calendar className="w-4 h-4" aria-hidden="true" />
                  <span>Book Consultation</span>
                </Link>
              </motion.div>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
