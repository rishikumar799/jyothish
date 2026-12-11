import { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion, useReducedMotion, useScroll, useTransform } from 'motion/react';
import { ArrowRight, Award, Compass, Eye, Flower2, ScrollText, Sparkles } from 'lucide-react';
import { siteConfig } from '../config/siteConfig';
import { archiveRecords, lineageMembers } from '../data/content';
import { usePageMeta } from '../hooks/usePageMeta';
import {
  HeritageSectionDivider,
  MandalaWatermark,
  OrnamentalKicker,
  ResilientImage,
} from '../components/HeritageOrnaments';
import { ConsultationCtaBanner } from '../components/ConsultationCtaBanner';
import { ArchiveLightbox } from '../components/ArchiveLightbox';
import {
  AmbientGoldEmbers,
  CinematicReveal,
  HeroBottomOrnament,
  LUXURY_EASE,
  OrnamentalCornerFrame,
  ParallaxLayer,
  RevealBlock,
  StaggerGroup,
  StaggerItem,
} from '../components/MotionPrimitives';

const recognitionRecords = archiveRecords.filter((r) =>
  ['manas-vandan-award', 'pmo-congratulatory-letter', 'pm-prediction-2014'].includes(r.id)
);

export function AboutPage() {
  usePageMeta(siteConfig.seo.about);

  const prefersReduced = useReducedMotion();
  const heroRef = useRef<HTMLElement>(null);
  const { scrollYProgress: heroScroll } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });
  const heroPortraitY = useTransform(heroScroll, [0, 1], [0, 24]);

  const [selectedLineageId, setSelectedLineageId] = useState<string>(
    lineageMembers[lineageMembers.length - 1].id
  );
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const activeLineage =
    lineageMembers.find((m) => m.id === selectedLineageId) || lineageMembers[4];

  return (
    <div className="bg-parchment-texture">
      {/* 1. CINEMATIC HERO SECTION */}
      <section ref={heroRef} className="relative overflow-hidden bg-burgundy-royal text-[#FFF4DF]">
        <AmbientGoldEmbers />
        <MandalaWatermark className="pointer-events-none absolute -left-24 -top-24 w-80 h-80 opacity-12 animate-mandala-slow" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
            <div className="lg:col-span-7 space-y-5">
              <motion.div
                initial={prefersReduced ? false : { opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, ease: LUXURY_EASE }}
              >
                <OrnamentalKicker light align="left">
                  About
                </OrnamentalKicker>
              </motion.div>

              <motion.h1
                initial={prefersReduced ? false : { opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.65, delay: 0.1, ease: LUXURY_EASE }}
                className="font-serif text-3xl sm:text-5xl font-semibold text-[#FFF4DF] leading-[1.12]"
              >
                About Pt. Sunil Joshi Junnarkar
              </motion.h1>

              <motion.p
                initial={prefersReduced ? false : { opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.2, ease: LUXURY_EASE }}
                className="font-serif italic text-xl sm:text-2xl text-[#E2C17A]"
              >
                A Legacy of Knowledge. A Commitment to Guidance.
              </motion.p>

              <motion.div
                initial={prefersReduced ? false : { opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.3, ease: LUXURY_EASE }}
                className="grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-xl pt-2"
              >
                <div className="group flex items-center gap-3.5 px-5 py-4 rounded-xl border border-[#C69A45]/60 bg-[#260610]/60 hover:border-[#E2C17A] transition-colors">
                  <span className="flex items-center justify-center w-11 h-11 rounded-full border border-[#C69A45]/50 text-[#E2C17A] shrink-0 transition-transform duration-300 group-hover:scale-105">
                    <Award className="w-5 h-5" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="font-serif text-2xl font-semibold text-[#FFF4DF] leading-none tabular-nums">
                      43 <span className="text-base font-normal text-[#E2C17A]">Years of</span>
                    </p>
                    <p className="text-xs sm:text-sm text-[#FFF4DF]/80 mt-1">
                      Consulting Experience
                    </p>
                  </div>
                </div>

                <div className="group flex items-center gap-3.5 px-5 py-4 rounded-xl border border-[#C69A45]/60 bg-[#260610]/60 hover:border-[#E2C17A] transition-colors">
                  <span className="flex items-center justify-center w-11 h-11 rounded-full border border-[#C69A45]/50 text-[#E2C17A] shrink-0 transition-transform duration-300 group-hover:scale-105">
                    <Sparkles className="w-5 h-5" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="font-serif text-base font-semibold text-[#FFF4DF] leading-snug">
                      Traditional Raj Jyotishiya
                    </p>
                    <p className="text-xs sm:text-sm text-[#FFF4DF]/80 mt-0.5">Family Heritage</p>
                  </div>
                </div>
              </motion.div>
            </div>

            <motion.div
              style={prefersReduced ? undefined : { y: heroPortraitY }}
              className="lg:col-span-5"
            >
              <CinematicReveal immediate delay={0.14}>
                <OrnamentalCornerFrame>
                  <div className="group rounded-2xl overflow-hidden border border-[#C69A45]/60 portrait-aura bg-[#2B0712]">
                    <ResilientImage
                      src="/assets/extracted/hero_about_portrait.jpg"
                      alt="Pt. Sunil Joshi Junnarkar in traditional attire with Gwalior Fort backdrop"
                      loading="eager"
                      className="w-full h-auto object-cover transition-transform duration-700 ease-out group-hover:scale-[1.025]"
                    />
                  </div>
                </OrnamentalCornerFrame>
              </CinematicReveal>
            </motion.div>
          </div>
        </div>
      </section>

      <HeroBottomOrnament />

      {/* 2. HIS JOURNEY — THE MAN BEHIND THE GUIDANCE */}
      <section className="py-16 lg:py-22 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <RevealBlock className="lg:col-span-6 space-y-5">
              <OrnamentalKicker align="left">His Journey</OrnamentalKicker>
              <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#430D1D] leading-tight">
                The Man Behind the Guidance
              </h2>

              <div className="space-y-4 text-base text-[#4B2F1E] leading-[1.78] max-w-prose">
                <p className="first-letter:text-5xl first-letter:font-serif first-letter:font-semibold first-letter:text-[#430D1D] first-letter:float-left first-letter:mr-3 first-letter:leading-[0.88]">
                  Pt. Sunil Joshi Junnarkar is a highly respected Vedic astrologer from a
                  traditional Raj Jyotishiya family of Gwalior, Madhya Pradesh. With 43 years of
                  consulting experience, he has guided countless individuals and families on
                  important aspects of life including career, marriage, business, health, and
                  family well-being.
                </p>
                <p>
                  He comes from a distinguished lineage of astrologers whose service and
                  scholarship were associated with the royal court and the preparation of
                  traditional Panchang. Today, he continues that legacy by combining the depth of
                  classical Jyotish with a practical and contemporary approach.
                </p>
                <p>
                  Over decades of dedicated study, his published analyses in leading regional and
                  national newspapers—spanning political developments, monsoon and rainfall
                  calculations, marriage guidance, and planetary research—have earned enduring
                  public trust.
                </p>
              </div>
            </RevealBlock>

            <CinematicReveal delay={0.12} className="lg:col-span-6">
              <figure>
                <OrnamentalCornerFrame>
                  <div className="group p-2.5 rounded-2xl bg-[#F5E8CF] border border-[#C69A45]/60 shadow-[0_14px_32px_-12px_rgba(56,32,20,0.22)]">
                    <div className="rounded-xl overflow-hidden border border-[#C69A45]/40">
                      <ResilientImage
                        src="/assets/extracted/panchang_manuscripts.jpg"
                        alt="Traditional antique Panchang manuscripts, brass diya, and Vedic Janma Kundli chart"
                        className="w-full h-auto object-cover transition-transform duration-700 ease-out group-hover:scale-104"
                      />
                    </div>
                  </div>
                </OrnamentalCornerFrame>
                <figcaption className="mt-3.5 text-xs font-serif italic text-[#6D4B34] text-center">
                  Traditional Panchang volumes, sacred lamp, and hand-drawn Janma Kundli heritage
                </figcaption>
              </figure>
            </CinematicReveal>
          </div>

          {/* 3. PHILOSOPHY & CONSULTATION APPROACH */}
          <StaggerGroup stagger={0.1} className="mt-14 grid grid-cols-1 md:grid-cols-2 gap-6">
            <StaggerItem className="h-full">
              <article className="group heritage-card heritage-card-interactive rounded-2xl p-7 sm:p-8 flex items-start gap-5 h-full">
                <span className="flex items-center justify-center w-12 h-12 rounded-full bg-[#F5E8CF] border border-[#C69A45]/60 text-[#9A7228] shrink-0 transition-all duration-300 group-hover:scale-110 group-hover:bg-[#430D1D] group-hover:text-[#E2C17A]">
                  <Flower2 className="w-6 h-6" aria-hidden="true" />
                </span>
                <div className="space-y-2">
                  <h3 className="font-serif text-2xl font-semibold text-[#430D1D]">
                    His Philosophy
                  </h3>
                  <p className="text-sm sm:text-base text-[#5C3D2B] leading-relaxed">
                    To offer authentic, time-tested astrological guidance that brings clarity,
                    confidence, and balance in life, while remaining rooted in the principles of
                    Dharma and traditional Indian wisdom.
                  </p>
                </div>
              </article>
            </StaggerItem>

            <StaggerItem className="h-full">
              <article className="group heritage-card heritage-card-interactive rounded-2xl p-7 sm:p-8 flex items-start gap-5 h-full">
                <span className="flex items-center justify-center w-12 h-12 rounded-full bg-[#F5E8CF] border border-[#C69A45]/60 text-[#9A7228] shrink-0 transition-all duration-300 group-hover:scale-110 group-hover:bg-[#430D1D] group-hover:text-[#E2C17A]">
                  <Compass className="w-6 h-6" aria-hidden="true" />
                </span>
                <div className="space-y-2">
                  <h3 className="font-serif text-2xl font-semibold text-[#430D1D]">
                    Consultation Approach
                  </h3>
                  <p className="text-sm sm:text-base text-[#5C3D2B] leading-relaxed">
                    Every consultation is handled with patience, confidentiality, and a sincere
                    commitment to understanding the individual&apos;s life path. The guidance is
                    practical, personalised, and based on detailed study of the horoscope,
                    planetary periods, and relevant astrological factors.
                  </p>
                </div>
              </article>
            </StaggerItem>
          </StaggerGroup>
        </div>
      </section>

      {/* 4. THE JUNNARKAR LINEAGE — GENERATIONS OF JYOTISH WISDOM */}
      <section
        id="lineage"
        className="py-16 lg:py-22 px-4 sm:px-6 lg:px-8 bg-cream-band border-y border-[#C69A45]/35 scroll-mt-20"
      >
        <div className="max-w-7xl mx-auto">
          <RevealBlock>
            <HeritageSectionDivider className="mb-8" />

            <div className="text-center max-w-2xl mx-auto space-y-3">
              <OrnamentalKicker>The Junnarkar Lineage</OrnamentalKicker>
              <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#430D1D]">
                Generations of Jyotish Wisdom
              </h2>
              <p className="text-sm sm:text-base text-[#5C3D2B]">
                A traditional legacy of scholarship and service in the field of Vedic astrology for
                nearly two centuries. Select any portrait to read the archival record.
              </p>
            </div>
          </RevealBlock>

          <div className="relative mt-12">
            {/* Drawing Horizontal Timeline Rail on desktop */}
            <motion.div
              initial={prefersReduced ? false : { scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true, amount: 0.35 }}
              transition={{ duration: 0.95, ease: LUXURY_EASE }}
              className="hidden lg:block absolute top-[186px] left-12 right-12 h-[1.5px] bg-gradient-to-r from-[#C69A45]/40 via-[#C69A45] to-[#C69A45]/60 origin-left"
              aria-hidden="true"
            />

            <StaggerGroup
              stagger={0.09}
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6"
            >
              {lineageMembers.map((member) => {
                const isSelected = selectedLineageId === member.id;
                return (
                  <StaggerItem key={member.id}>
                    <button
                      type="button"
                      onClick={() => setSelectedLineageId(member.id)}
                      className={`group w-full flex flex-col items-center text-center p-4 rounded-2xl transition-all duration-300 focus-visible:outline-2 focus-visible:outline-[#430D1D] cursor-pointer ${
                        isSelected
                          ? 'bg-[#FFF4DF] border border-[#C69A45] shadow-[0_12px_28px_-10px_rgba(67,13,29,0.2)] -translate-y-1'
                          : 'bg-[#FFF4DF]/55 border border-transparent hover:border-[#C69A45]/55 hover:bg-[#FFF4DF] hover:-translate-y-0.5'
                      }`}
                    >
                      <div
                        className={`w-32 h-36 sm:w-36 sm:h-40 p-1.5 rounded-2xl border-2 transition-all duration-300 ${
                          isSelected
                            ? 'border-[#C69A45] bg-[#430D1D]/10 shadow-inner'
                            : 'border-[#C69A45]/55 bg-[#F5E8CF]'
                        }`}
                      >
                        <div className="w-full h-full rounded-xl overflow-hidden">
                          <ResilientImage
                            src={member.portrait}
                            alt={`${member.name} (${member.period})`}
                            className="w-full h-full object-cover object-top transition-transform duration-500 ease-out group-hover:scale-107"
                          />
                        </div>
                      </div>

                      {/* Timeline Node Dot */}
                      <span
                        className={`mt-4 w-4 h-4 rounded-full border-2 transition-all duration-300 ${
                          isSelected
                            ? 'bg-[#430D1D] border-[#C69A45] ring-4 ring-[#C69A45]/30 scale-110'
                            : 'bg-[#FFF4DF] border-[#C69A45] group-hover:scale-110'
                        }`}
                        aria-hidden="true"
                      />

                      <h3 className="mt-3 font-serif text-base font-semibold text-[#382014] leading-snug">
                        {member.name}
                      </h3>

                      <span className="mt-1.5 inline-block px-3 py-1 rounded-md bg-[#430D1D] text-[#FFF4DF] text-xs font-medium tabular-nums">
                        {member.period}
                      </span>
                    </button>
                  </StaggerItem>
                );
              })}
            </StaggerGroup>
          </div>

          {/* Animated Active Lineage Archival Note */}
          <div className="mt-8 max-w-3xl mx-auto rounded-xl bg-[#FFF4DF] border border-[#C69A45]/50 shadow-sm px-6 py-5 text-center min-h-[88px] flex flex-col justify-center">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeLineage.id}
                initial={prefersReduced ? false : { opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={prefersReduced ? undefined : { opacity: 0, y: -6 }}
                transition={{ duration: 0.25, ease: LUXURY_EASE }}
              >
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#8F6420]">
                  {activeLineage.name} · {activeLineage.period}
                </p>
                <p className="mt-1.5 text-sm sm:text-base text-[#4B2F1E] leading-relaxed">
                  {activeLineage.note}
                </p>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </section>

      {/* 5. RECOGNITION & ARCHIVAL MILESTONES */}
      <section className="py-16 lg:py-22 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <RevealBlock className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <div className="space-y-2.5">
              <OrnamentalKicker align="left">Recognition &amp; Archival Proof</OrnamentalKicker>
              <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#430D1D]">
                Honours &amp; Documented Milestones
              </h2>
            </div>
            <Link
              to="/predictions"
              className="group inline-flex items-center gap-2 text-sm font-semibold text-[#430D1D] hover:text-[#9A7228] transition-colors"
            >
              <span>Browse Complete Press Archive</span>
              <ArrowRight className="w-4 h-4 arrow-glide" aria-hidden="true" />
            </Link>
          </RevealBlock>

          <StaggerGroup stagger={0.09} className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {recognitionRecords.map((item, idx) => (
              <StaggerItem key={item.id} className="h-full">
                <article className="group heritage-card heritage-card-interactive rounded-xl overflow-hidden flex flex-col h-full">
                  <button
                    type="button"
                    onClick={() => setLightboxIndex(idx)}
                    className="relative aspect-[16/10] bg-[#F5E8CF] overflow-hidden border-b border-[#C69A45]/35 focus-visible:outline-2 focus-visible:outline-[#430D1D] cursor-pointer"
                  >
                    <ResilientImage
                      src={item.image}
                      alt={item.titleEnglish}
                      className="w-full h-full object-cover transition-transform duration-600 ease-out group-hover:scale-107"
                    />
                    <span className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-[#2B0712]/90 text-[#FFF4DF] text-xs font-medium shadow-md transition-transform duration-200 group-hover:scale-105">
                      <Eye className="w-3.5 h-3.5 text-[#E2C17A]" aria-hidden="true" />
                      <span>Inspect Original</span>
                    </span>
                  </button>
                  <div className="p-5 flex-1 flex flex-col">
                    <p className="text-xs text-[#8F6420] font-medium">
                      {item.categoryLabel} · {item.source}
                    </p>
                    <h3 className="mt-1.5 font-serif text-xl font-semibold text-[#430D1D]">
                      {item.titleEnglish}
                    </h3>
                    <p className="mt-2 text-sm text-[#5C3D2B] leading-relaxed flex-1">
                      {item.description}
                    </p>
                  </div>
                </article>
              </StaggerItem>
            ))}
          </StaggerGroup>
        </div>
      </section>

      {/* 6. ANCESTRAL BLESSING QUOTE BAND */}
      <section className="relative overflow-hidden bg-burgundy-royal text-[#FFF4DF] border-t border-[#C69A45]/45">
        <ParallaxLayer
          offset={22}
          className="pointer-events-none absolute -right-24 -bottom-24"
        >
          <MandalaWatermark className="w-72 h-72 opacity-15 animate-mandala-slow" />
        </ParallaxLayer>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <CinematicReveal className="lg:col-span-4">
              <div className="group rounded-xl overflow-hidden border border-[#C69A45]/50 shadow-xl bg-[#2B0712]">
                <ResilientImage
                  src="/assets/extracted/quote_armillary_book.jpg"
                  alt="Antique brass armillary sphere and traditional astrological manuscript"
                  className="w-full h-auto object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />
              </div>
            </CinematicReveal>

            <RevealBlock delay={0.1} className="lg:col-span-8">
              <blockquote className="space-y-4">
                <ScrollText className="w-7 h-7 text-[#C69A45]" aria-hidden="true" />
                <p className="font-serif italic text-2xl sm:text-3xl text-[#FFF4DF] leading-relaxed">
                  &ldquo;Carrying forward the blessings of my ancestors, I strive to offer sincere
                  and practical guidance through the time-tested wisdom of Vedic Jyotish.&rdquo;
                </p>
                <footer className="text-sm sm:text-base font-medium text-[#E2C17A]">
                  — Pt. Sunil Joshi Junnarkar
                </footer>
              </blockquote>
            </RevealBlock>
          </div>
        </div>
      </section>

      {/* 7. CONSULTATION CTA */}
      <ConsultationCtaBanner />

      <ArchiveLightbox
        records={recognitionRecords}
        activeIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onNavigate={(next) => setLightboxIndex(next)}
      />
    </div>
  );
}
