import React, { useEffect, useRef, useState } from 'react';
import {
  AnimatePresence,
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from 'motion/react';
import { JyotishCrestLogo } from './HeritageOrnaments';
import { siteConfig } from '../config/siteConfig';

export const LUXURY_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];
export const SNAPPY_EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];

/**
 * Refined, dignified Jyotish emblem intro curtain shown once per browser session.
 * Skips immediately when prefers-reduced-motion is enabled.
 */
export function HeritagePreloader() {
  const prefersReduced = useReducedMotion();
  const [visible, setVisible] = useState(() => {
    if (typeof window === 'undefined') return false;
    try {
      return sessionStorage.getItem('junnarkar_intro_seen') !== '1';
    } catch {
      return true;
    }
  });

  useEffect(() => {
    if (prefersReduced) {
      setVisible(false);
      return;
    }
    if (!visible) return;

    const timer = window.setTimeout(() => {
      setVisible(false);
      try {
        sessionStorage.setItem('junnarkar_intro_seen', '1');
      } catch {
        // Ignore storage restrictions
      }
    }, 950);

    return () => window.clearTimeout(timer);
  }, [prefersReduced, visible]);

  return (
    <AnimatePresence>
      {visible && !prefersReduced && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.48, ease: LUXURY_EASE } }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#2B0712] text-[#FFF4DF] px-6 select-none pointer-events-none"
          aria-hidden="true"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.86, rotate: -18 }}
            animate={{ opacity: 1, scale: 1, rotate: 0 }}
            exit={{ opacity: 0, scale: 1.06 }}
            transition={{ duration: 0.65, ease: LUXURY_EASE }}
            className="relative flex items-center justify-center"
          >
            <div className="absolute w-32 h-32 rounded-full bg-[#C69A45]/12 blur-2xl" />
            <JyotishCrestLogo className="w-20 h-20 sm:w-24 sm:h-24 relative" />
          </motion.div>

          <motion.div
            initial={{ scaleX: 0, opacity: 0 }}
            animate={{ scaleX: 1, opacity: 1 }}
            transition={{ duration: 0.55, delay: 0.16, ease: LUXURY_EASE }}
            className="mt-5 h-px w-36 bg-gradient-to-r from-transparent via-[#C69A45] to-transparent origin-center"
          />

          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.45, delay: 0.22, ease: LUXURY_EASE }}
            className="mt-3.5 font-serif text-xl sm:text-2xl font-semibold tracking-wide text-[#FFF4DF]"
          >
            {siteConfig.brandName}
          </motion.p>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.8 }}
            transition={{ duration: 0.4, delay: 0.34 }}
            className="mt-1 text-[11px] uppercase tracking-[0.26em] text-[#E2C17A]"
          >
            Traditional Jyotish Acharya
          </motion.p>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

/**
 * Hairline antique gold reading progress rule pinned cleanly to the bottom of the sticky navbar.
 */
export function ScrollProgressRule() {
  const prefersReduced = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });

  if (prefersReduced) return null;

  return (
    <motion.div
      style={{ scaleX }}
      className="h-[2px] w-full bg-gradient-to-r from-[#9A7228] via-[#E2C17A] to-[#C69A45] origin-left pointer-events-none"
      aria-hidden="true"
    />
  );
}

/**
 * Smooth editorial upward scroll-triggered reveal block.
 */
export function RevealBlock({
  children,
  delay = 0,
  y = 22,
  className = '',
}: {
  children: React.ReactNode;
  delay?: number;
  y?: number;
  className?: string;
}) {
  const prefersReduced = useReducedMotion();

  if (prefersReduced) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.14 }}
      transition={{ duration: 0.62, delay, ease: LUXURY_EASE }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

/**
 * Orchestrated staggered grid/list container & item pair.
 */
export function StaggerGroup({
  children,
  className = '',
  stagger = 0.075,
}: {
  children: React.ReactNode;
  className?: string;
  stagger?: number;
}) {
  const prefersReduced = useReducedMotion();

  if (prefersReduced) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.1 }}
      variants={{
        hidden: {},
        visible: {
          transition: {
            staggerChildren: stagger,
          },
        },
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function StaggerItem({
  children,
  className = '',
}: {
  children: React.ReactNode;
  className?: string;
}) {
  const prefersReduced = useReducedMotion();

  if (prefersReduced) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      variants={{
        hidden: { opacity: 0, y: 20 },
        visible: {
          opacity: 1,
          y: 0,
          transition: { duration: 0.56, ease: LUXURY_EASE },
        },
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

/**
 * Scroll-linked parallax decorator for subtle mandalas, zodiac rings, and etchings.
 */
export function ParallaxLayer({
  children,
  offset = 28,
  className = '',
}: {
  children: React.ReactNode;
  offset?: number;
  className?: string;
}) {
  const prefersReduced = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });
  const y = useTransform(scrollYProgress, [0, 1], [-offset, offset]);

  if (prefersReduced) {
    return <div className={className}>{children}</div>;
  }

  return (
    <div ref={ref} className={className}>
      <motion.div style={{ y }}>{children}</motion.div>
    </div>
  );
}

/**
 * Cinematic image reveal container with gentle clip-mask / scale settling and optional ornamental gold corner brackets.
 */
export function CinematicReveal({
  children,
  delay = 0,
  immediate = false,
  className = '',
}: {
  children: React.ReactNode;
  delay?: number;
  immediate?: boolean;
  className?: string;
}) {
  const prefersReduced = useReducedMotion();

  if (prefersReduced) {
    return <div className={className}>{children}</div>;
  }

  if (immediate) {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 1.04, clipPath: 'inset(6% 0% 6% 0% round 14px)' }}
        animate={{ opacity: 1, scale: 1, clipPath: 'inset(0% 0% 0% 0% round 14px)' }}
        transition={{ duration: 0.85, delay, ease: LUXURY_EASE }}
        className={className}
      >
        {children}
      </motion.div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, scale: 1.035, y: 14 }}
      whileInView={{ opacity: 1, scale: 1, y: 0 }}
      viewport={{ once: true, amount: 0.16 }}
      transition={{ duration: 0.72, delay, ease: LUXURY_EASE }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

/**
 * Delicate ornamental gold corner brackets for archival portraits & featured documents.
 */
export function OrnamentalCornerFrame({
  children,
  className = '',
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div className={`relative ${className}`}>
      <span
        className="pointer-events-none absolute -top-1.5 -left-1.5 w-4 h-4 border-t-2 border-l-2 border-[#C69A45]/80 rounded-tl-[4px]"
        aria-hidden="true"
      />
      <span
        className="pointer-events-none absolute -top-1.5 -right-1.5 w-4 h-4 border-t-2 border-r-2 border-[#C69A45]/80 rounded-tr-[4px]"
        aria-hidden="true"
      />
      <span
        className="pointer-events-none absolute -bottom-1.5 -left-1.5 w-4 h-4 border-b-2 border-l-2 border-[#C69A45]/80 rounded-bl-[4px]"
        aria-hidden="true"
      />
      <span
        className="pointer-events-none absolute -bottom-1.5 -right-1.5 w-4 h-4 border-b-2 border-r-2 border-[#C69A45]/80 rounded-br-[4px]"
        aria-hidden="true"
      />
      {children}
    </div>
  );
}

/**
 * Subtle decorative golden dust particles reserved strictly for dark royal burgundy hero backdrops.
 */
const HERO_EMBERS = [
  { left: '12%', top: '24%', size: 3, delay: '0s', duration: '7.5s' },
  { left: '28%', top: '72%', size: 2.5, delay: '1.6s', duration: '8.8s' },
  { left: '46%', top: '18%', size: 3, delay: '2.9s', duration: '7.2s' },
  { left: '62%', top: '80%', size: 2, delay: '0.9s', duration: '9.2s' },
  { left: '84%', top: '20%', size: 3, delay: '3.4s', duration: '8.1s' },
  { left: '91%', top: '68%', size: 2.5, delay: '2.1s', duration: '7.8s' },
];

export function AmbientGoldEmbers() {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
      {HERO_EMBERS.map((dot, idx) => (
        <span
          key={idx}
          className="animate-ember absolute rounded-full bg-[#E2C17A]"
          style={{
            left: dot.left,
            top: dot.top,
            width: dot.size,
            height: dot.size,
            animationDelay: dot.delay,
            animationDuration: dot.duration,
            boxShadow: '0 0 8px rgba(226, 193, 122, 0.75)',
          }}
        />
      ))}
    </div>
  );
}

/**
 * Refined architectural gold hairline transition bridging deep burgundy heroes to warm parchment below.
 */
export function HeroBottomOrnament() {
  return (
    <div
      className="relative h-5 sm:h-6 w-full overflow-hidden bg-[#FFF4DF]"
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 1440 28"
        preserveAspectRatio="none"
        className="w-full h-full block"
        fill="none"
      >
        <path
          d="M0 0 H1440 V6 C1180 26 260 26 0 6 Z"
          fill="#430D1D"
        />
        <path
          d="M0 6 C260 26 1180 26 1440 6"
          stroke="#C69A45"
          strokeOpacity="0.65"
          strokeWidth="1.4"
        />
      </svg>
    </div>
  );
}
