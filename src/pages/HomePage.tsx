import { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion, useReducedMotion, useScroll, useTransform } from 'motion/react';
import {
  ArrowRight,
  Award,
  BookOpen,
  ChevronLeft,
  ChevronRight,
  Eye,
  Landmark,
  MapPin,
  MessageCircle,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import { siteConfig } from '../config/siteConfig';
import {
  archiveRecords,
  astrologyServices,
  lineageMembers,
  whyConsultPillars,
} from '../data/content';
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

const homePressItems = archiveRecords.filter((r) =>
  [
    'pm-prediction-2014',
    'vivah-2006',
    'pm-leadership-may2014',
    'barsaat-2004',
    'continuity-2019-2024',
    'mangal-2004',
  ].includes(r.id)
);

const pillarIcons = {
  heritage: Landmark,
  experience: Award,
  approach: BookOpen,
  confidential: ShieldCheck,
};

export function HomePage() {
  usePageMeta(siteConfig.seo.home);

  const prefersReduced = useReducedMotion();
  const heroRef = useRef<HTMLElement>(null);
  const { scrollYProgress: heroScroll } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });
  const heroMandalaY = useTransform(heroScroll, [0, 1], [0, 54]);
  const heroPortraitY = useTransform(heroScroll, [0, 1], [0, 26]);

  const [pressSlide, setPressSlide] = useState(0);
  const [pressDirection, setPressDirection] = useState<1 | -1>(1);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const featuredServices = astrologyServices.filter((s) => s.featuredOnHome);
  const maxSlide = Math.max(0, homePressItems.length - 3);

  const visiblePress = [
    homePressItems[pressSlide % homePressItems.length],
    homePressItems[(pressSlide + 1) % homePressItems.length],
    homePressItems[(pressSlide + 2) % homePressItems.length],
  ];

  const handlePrevSlide = () => {
    setPressDirection(-1);
    setPressSlide((prev) => (prev === 0 ? maxSlide : prev - 1));
  };

  const handleNextSlide = () => {
    setPressDirection(1);
    setPressSlide((prev) => (prev >= maxSlide ? 0 : prev + 1));
  };

  return (
    <div className="bg-parchment-texture">
      {/* 1. CINEMATIC LAYERED HERO SECTION */}
      <section
        ref={heroRef}
        className="relative overflow-hidden bg-burgundy-royal text-[#FFF4DF]"
      >
        {/* Ambient golden embers & dual parallax floating mandalas */}
        <AmbientGoldEmbers />
        <motion.div
          style={prefersReduced ? undefined : { y: heroMandalaY }}
          className="pointer-events-none absolute -left-28 top-1/2 -translate-y-1/2"
          aria-hidden="true"
        >
          <MandalaWatermark className="w-[420px] h-[420px] opacity-12 animate-mandala-slow" />
        </motion.div>
        <motion.div
          style={prefersReduced ? undefined : { y: heroMandalaY }}
          className="pointer-events-none absolute -right-24 -top-24"
          aria-hidden="true"
        >
          <MandalaWatermark className="w-80 h-80 opacity-12 animate-mandala-reverse" />
        </motion.div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 lg:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-9 items-center">
            {/* Left Staggered Editorial Copy Column */}
            <div className="lg:col-span-7 space-y-5">
              <motion.div
                initial={prefersReduced ? false : { opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.58, delay: 0.05, ease: LUXURY_EASE }}
              >
                <OrnamentalKicker light align="left">
                  {siteConfig.brandName} · {siteConfig.designation}
                </OrnamentalKicker>
              </motion.div>

              <motion.h1
                initial={prefersReduced ? false : { opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.68, delay: 0.14, ease: LUXURY_EASE }}
                className="font-serif text-3xl sm:text-4xl lg:text-[3.2rem] font-semibold leading-[1.13] tracking-tight text-[#FFF4DF]"
              >
                Ancient Vedic Wisdom. Meaningful Guidance for Modern Life.
              </motion.h1>

              <motion.p
                initial={prefersReduced ? false : { opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.64, delay: 0.24, ease: LUXURY_EASE }}
                className="font-serif italic text-xl sm:text-2xl text-[#E2C17A] leading-snug"
              >
                Guidance Rooted in Tradition, Delivered With Clarity.
              </motion.p>

              <motion.p
                initial={prefersReduced ? false : { opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.62, delay: 0.32, ease: LUXURY_EASE }}
                className="text-base sm:text-lg text-[#FFF4DF]/86 max-w-2xl leading-relaxed"
              >
                Discover traditional Jyotish insights and personalised guidance for life&apos;s
                most important decisions — rooted in classical Vedic scriptures and nearly two
                centuries of royal Gwalior Jyotishiya heritage.
              </motion.p>

              <motion.p
                initial={prefersReduced ? false : { opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: 0.38, ease: LUXURY_EASE }}
                className="inline-flex items-center gap-2 text-sm text-[#E2C17A]/95"
              >
                <MapPin className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>{siteConfig.location}</span>
              </motion.p>

              {/* Experience & Family Heritage Highlights */}
              <motion.div
                initial={prefersReduced ? false : { opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.44, ease: LUXURY_EASE }}
                className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 max-w-lg pt-1"
              >
                <div className="group flex items-center gap-3.5 px-4 py-3.5 rounded-xl border border-[#C69A45]/55 bg-[#260610]/60 hover:border-[#E2C17A]/80 hover:bg-[#340A17]/70 transition-all duration-200">
                  <span className="flex items-center justify-center w-10 h-10 rounded-full border border-[#C69A45]/50 text-[#E2C17A] shrink-0 transition-transform duration-300 group-hover:scale-105">
                    <Award className="w-5 h-5" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="font-serif text-xl font-semibold text-[#FFF4DF] leading-none tabular-nums">
                      {siteConfig.experienceLabel}
                    </p>
                    <p className="text-xs text-[#FFF4DF]/78 mt-1">of Consulting Experience</p>
                  </div>
                </div>

                <div className="group flex items-center gap-3.5 px-4 py-3.5 rounded-xl border border-[#C69A45]/55 bg-[#260610]/60 hover:border-[#E2C17A]/80 hover:bg-[#340A17]/70 transition-all duration-200">
                  <span className="flex items-center justify-center w-10 h-10 rounded-full border border-[#C69A45]/50 text-[#E2C17A] shrink-0 transition-transform duration-300 group-hover:scale-105">
                    <Sparkles className="w-5 h-5" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="font-serif text-xl font-semibold text-[#FFF4DF] leading-none tabular-nums">
                      {siteConfig.heritageLabel}
                    </p>
                    <p className="text-xs text-[#FFF4DF]/78 mt-1">of Family Heritage</p>
                  </div>
                </div>
              </motion.div>

              {/* Hero CTAs */}
              <motion.div
                initial={prefersReduced ? false : { opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.52, ease: LUXURY_EASE }}
                className="flex flex-wrap items-center gap-4 pt-2"
              >
                <Link
                  to="/services#consultation-form"
                  className="group inline-flex items-center gap-2.5 px-6 py-3.5 rounded-lg text-sm sm:text-base font-semibold btn-gold whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FFF4DF]"
                >
                  <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>Book a Personal Consultation</span>
                  <ArrowRight className="w-4 h-4 shrink-0 arrow-glide" aria-hidden="true" />
                </Link>

                <Link
                  to="/predictions"
                  className="group inline-flex items-center gap-2 px-5 py-3.5 rounded-lg text-sm font-medium border border-[#C69A45]/60 text-[#FFF4DF] hover:bg-[#5B1424]/75 hover:border-[#E2C17A] transition-all duration-200 whitespace-nowrap focus-visible:outline-2 focus-visible:outline-[#E2C17A]"
                >
                  <span>View Press Archive</span>
                  <ArrowRight className="w-4 h-4 shrink-0 arrow-glide" aria-hidden="true" />
                </Link>
              </motion.div>
            </div>

            {/* Right Authentic Portrait with Cinematic Curtain Entrance & Soft Radial Lighting */}
            <motion.div
              style={prefersReduced ? undefined : { y: heroPortraitY }}
              className="lg:col-span-5 relative"
            >
              {/* Soft warm gold ambient halo behind portrait */}
              <div
                className="pointer-events-none absolute -inset-4 rounded-3xl bg-radial from-[#C69A45]/20 via-transparent to-transparent blur-2xl"
                aria-hidden="true"
              />
              <CinematicReveal immediate delay={0.18}>
                <OrnamentalCornerFrame>
                  <div className="group relative rounded-2xl overflow-hidden border border-[#C69A45]/60 portrait-aura bg-[#2B0712]">
                    <ResilientImage
                      src="/assets/extracted/hero_home_portrait.jpg"
                      alt="Pt. Sunil Joshi Junnarkar — Vedic Astrologer and Traditional Jyotish Acharya with traditional manuscripts and Gwalior heritage backdrop"
                      loading="eager"
                      className="w-full h-auto object-cover transition-transform duration-700 ease-out group-hover:scale-[1.025]"
                    />
                    <div className="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-[#260610]/70 to-transparent pointer-events-none" />
                  </div>
                </OrnamentalCornerFrame>
              </CinematicReveal>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Architectural Curved Gold Transition into Parchment Canvas */}
      <HeroBottomOrnament />

      {/* 2. ABOUT ACHARYA JI & JYOTISH PHILOSOPHY */}
      <section className="relative py-16 lg:py-22 px-4 sm:px-6 lg:px-8 overflow-hidden">
        <ParallaxLayer
          offset={24}
          className="pointer-events-none absolute -left-28 top-1/2 -translate-y-1/2"
        >
          <MandalaWatermark className="w-72 h-72 opacity-20 animate-mandala-slow" />
        </ParallaxLayer>

        <div className="relative max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          {/* Archival Portrait Frame */}
          <CinematicReveal className="lg:col-span-3 flex justify-center">
            <OrnamentalCornerFrame className="max-w-[245px] w-full">
              <div className="group p-2.5 rounded-xl bg-[#F5E8CF] border-2 border-[#C69A45]/65 shadow-[0_12px_28px_-10px_rgba(56,32,20,0.22)]">
                <div className="rounded-lg overflow-hidden border border-[#C69A45]/50">
                  <ResilientImage
                    src="/assets/extracted/about_bw_portrait.jpg"
                    alt="Archival portrait of Pt. Sunil Joshi Junnarkar"
                    className="w-full h-auto object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                </div>
              </div>
            </OrnamentalCornerFrame>
          </CinematicReveal>

          {/* Editorial Introduction */}
          <RevealBlock delay={0.1} className="lg:col-span-5 space-y-4">
            <OrnamentalKicker align="left">About Acharya Ji</OrnamentalKicker>
            <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#430D1D] leading-tight">
              A Legacy of Knowledge. A Commitment to Guidance.
            </h2>
            <p className="text-[#4B2F1E] text-base leading-relaxed">
              Pt. Sunil Joshi Junnarkar comes from a traditional family of{' '}
              <strong className="font-semibold text-[#382014]">Raj Jyotishis</strong> with a
              heritage associated with the princely state of{' '}
              <strong className="font-semibold text-[#382014]">Gwalior</strong>. With 43 years of
              consulting experience, he offers personalised guidance in Vedic astrology, Kundli
              analysis, Vastu, Numerology, and important life decisions.
            </p>
            <p className="text-[#5C3D2B] text-sm sm:text-base leading-relaxed">
              Guided by the discipline of Dharma and classical Panchang scholarship, his philosophy
              emphasises authentic calculation, patient listening, and practical remedies that
              bring clarity and confidence without fear.
            </p>
            <div className="pt-2">
              <Link
                to="/about"
                className="group inline-flex items-center gap-2 px-5 py-3 rounded-lg text-sm font-semibold btn-burgundy focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#430D1D]"
              >
                <span>Know More About Acharya Ji</span>
                <ArrowRight className="w-4 h-4 shrink-0 arrow-glide" aria-hidden="true" />
              </Link>
            </div>
          </RevealBlock>

          {/* Gwalior Fort Archival Etching with Subtle Scroll Depth */}
          <ParallaxLayer offset={16} className="lg:col-span-4 flex flex-col items-center lg:items-end">
            <CinematicReveal delay={0.14} className="w-full max-w-sm">
              <div className="group rounded-xl overflow-hidden border border-[#C69A45]/40 bg-[#F5E8CF]/65 p-2 shadow-sm">
                <div className="overflow-hidden rounded-lg">
                  <ResilientImage
                    src="/assets/extracted/gwalior_fort_etching.jpg"
                    alt="Heritage illustration of Gwalior Fort representing the royal Jyotishiya lineage"
                    className="w-full h-auto object-cover mix-blend-multiply opacity-90 transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                </div>
              </div>
              <p className="mt-2.5 text-xs font-serif italic text-[#6D4B34] text-center lg:text-right">
                Heritage associated with the princely state of Gwalior
              </p>
            </CinematicReveal>
          </ParallaxLayer>
        </div>
      </section>

      {/* 3. FAMILY HERITAGE TIMELINE STRIP WITH DRAWING GOLD RAIL */}
      <section className="bg-cream-band border-y border-[#C69A45]/35 py-12 lg:py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <RevealBlock className="lg:col-span-4 space-y-2.5 lg:pr-6 lg:border-r border-[#C69A45]/40">
            <OrnamentalKicker align="left">The Junnarkar Legacy</OrnamentalKicker>
            <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-[#430D1D] leading-snug">
              Generations of Jyotish Wisdom
            </h2>
            <p className="text-sm text-[#5C3D2B] leading-relaxed">
              A distinguished lineage of astrologers spanning nearly{' '}
              <strong className="font-semibold text-[#382014]">200 years</strong>, known for their
              scholarship, royal association, and service to the people.
            </p>
          </RevealBlock>

          <div className="lg:col-span-8">
            <div className="relative">
              {/* Animated connecting gold timeline rail */}
              <motion.div
                initial={prefersReduced ? false : { scaleX: 0 }}
                whileInView={{ scaleX: 1 }}
                viewport={{ once: true, amount: 0.4 }}
                transition={{ duration: 0.9, ease: LUXURY_EASE }}
                className="hidden md:block absolute top-3.5 left-6 right-6 h-px bg-gradient-to-r from-[#C69A45]/45 via-[#C69A45] to-[#C69A45]/60 origin-left"
                aria-hidden="true"
              />
              <StaggerGroup stagger={0.09} className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-5">
                {lineageMembers.map((member, idx) => (
                  <StaggerItem key={member.id} className="relative flex flex-col items-center text-center">
                    <Link
                      to="/about#lineage"
                      className="group flex flex-col items-center focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#430D1D] rounded-md"
                    >
                      <span
                        className={`w-7 h-7 rounded-full flex items-center justify-center border-2 transition-all duration-300 group-hover:scale-115 group-hover:shadow-[0_0_12px_rgba(198,154,69,0.55)] ${
                          idx === lineageMembers.length - 1
                            ? 'bg-[#430D1D] border-[#C69A45] ring-4 ring-[#C69A45]/25'
                            : 'bg-[#FFF4DF] border-[#C69A45]'
                        }`}
                      >
                        <span
                          className={`w-2.5 h-2.5 rounded-full ${
                            idx === lineageMembers.length - 1 ? 'bg-[#E2C17A]' : 'bg-[#C69A45]'
                          }`}
                        />
                      </span>
                      <span className="mt-3 font-serif text-sm font-semibold text-[#382014] group-hover:text-[#430D1D] transition-colors leading-snug">
                        {member.name}
                      </span>
                      <span className="mt-1 text-xs font-medium text-[#8F6420] tabular-nums">
                        {member.period}
                      </span>
                    </Link>
                  </StaggerItem>
                ))}
              </StaggerGroup>
            </div>
          </div>
        </div>
      </section>

      {/* 4. FEATURED ASTROLOGY SERVICES */}
      <section className="py-16 lg:py-22 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <RevealBlock className="text-center max-w-2xl mx-auto space-y-3">
            <OrnamentalKicker>Our Services</OrnamentalKicker>
            <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#430D1D]">
              Personalised Astrological Guidance
            </h2>
            <p className="text-sm sm:text-base text-[#5C3D2B]">
              Traditional Vedic astrological consultations crafted to bring clarity across life,
              family, career, and spiritual milestones.
            </p>
          </RevealBlock>

          <StaggerGroup
            stagger={0.07}
            className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-5"
          >
            {featuredServices.map((service) => (
              <StaggerItem key={service.id} className="h-full">
                <article className="group heritage-card heritage-card-interactive rounded-xl p-3.5 flex flex-col h-full overflow-hidden">
                  <div className="aspect-[16/10] rounded-lg overflow-hidden border border-[#C69A45]/35 bg-[#F5E8CF]">
                    <ResilientImage
                      src={service.homeImage || '/assets/extracted/home_svc_vedic.jpg'}
                      alt={service.title}
                      className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-108"
                    />
                  </div>
                  <h3 className="mt-3.5 font-serif text-lg font-semibold text-[#430D1D] text-center group-hover:text-[#5B1424] transition-colors">
                    {service.shortTitle}
                  </h3>
                  <p className="mt-1.5 text-xs sm:text-[13px] text-[#5C3D2B] text-center leading-relaxed flex-1">
                    {service.shortDescription}
                  </p>
                  <Link
                    to={`/services?service=${service.id}`}
                    className="mt-4 inline-flex items-center justify-center gap-1.5 text-xs font-semibold text-[#430D1D] hover:text-[#9A7228] transition-colors pt-2.5 border-t border-[#C69A45]/25"
                  >
                    <span>Learn More</span>
                    <ArrowRight className="w-3.5 h-3.5 arrow-glide" aria-hidden="true" />
                  </Link>
                </article>
              </StaggerItem>
            ))}
          </StaggerGroup>

          <RevealBlock delay={0.12} className="mt-9 text-center">
            <Link
              to="/services"
              className="group inline-flex items-center gap-2 text-sm font-semibold text-[#430D1D] hover:text-[#9A7228] underline underline-offset-4 decoration-[#C69A45] transition-colors"
            >
              <span>Explore All 9 Services including Planetary Analysis, Muhurta &amp; Prashna</span>
              <ArrowRight className="w-4 h-4 arrow-glide" aria-hidden="true" />
            </Link>
          </RevealBlock>
        </div>
      </section>

      {/* 5. WHY CONSULT PT. SUNIL JOSHI JUNNARKAR */}
      <section className="pb-16 lg:pb-22 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <RevealBlock>
            <HeritageSectionDivider className="mb-10" />
            <div className="text-center max-w-2xl mx-auto mb-10">
              <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-[#430D1D]">
                Why Consult Pt. Sunil Joshi Junnarkar?
              </h2>
            </div>
          </RevealBlock>

          <StaggerGroup stagger={0.08} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {whyConsultPillars.map((pillar) => {
              const Icon = pillarIcons[pillar.icon];
              return (
                <StaggerItem key={pillar.title} className="h-full">
                  <div className="group heritage-card heritage-card-interactive p-6 rounded-xl text-center flex flex-col items-center h-full">
                    <span className="w-12 h-12 rounded-full bg-[#F5E8CF] border border-[#C69A45]/60 flex items-center justify-center text-[#9A7228] transition-all duration-300 group-hover:scale-110 group-hover:bg-[#430D1D] group-hover:text-[#E2C17A] group-hover:border-[#C69A45]">
                      <Icon className="w-5 h-5" aria-hidden="true" />
                    </span>
                    <h3 className="mt-4 font-serif text-lg font-semibold text-[#430D1D]">
                      {pillar.title}
                    </h3>
                    <p className="mt-2 text-sm text-[#5C3D2B] leading-relaxed">{pillar.detail}</p>
                  </div>
                </StaggerItem>
              );
            })}
          </StaggerGroup>
        </div>
      </section>

      {/* 6. FEATURED PREDICTIONS & PRESS COVERAGE BAND */}
      <section className="relative overflow-hidden bg-burgundy-royal text-[#FFF4DF] py-16 lg:py-22 px-4 sm:px-6 lg:px-8 border-t border-[#C69A45]/45">
        <ParallaxLayer
          offset={26}
          className="pointer-events-none absolute -right-24 -bottom-24"
        >
          <MandalaWatermark className="w-80 h-80 opacity-15 animate-mandala-slow" />
        </ParallaxLayer>

        <div className="relative max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <RevealBlock className="lg:col-span-4 space-y-4">
            <OrnamentalKicker light align="left">
              Published Predictions &amp; Press Coverage
            </OrnamentalKicker>
            <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#FFF4DF] leading-tight">
              Recognised Through Years of Published Work
            </h2>
            <p className="text-sm sm:text-base text-[#FFF4DF]/82 leading-relaxed">
              His astrological analyses and predictions have been featured in leading newspapers
              and publications, including notable political, rainfall, planetary, and national
              event records.
            </p>
            <div className="pt-2 flex flex-wrap items-center gap-3">
              <Link
                to="/predictions"
                className="group inline-flex items-center gap-2 px-5 py-3 rounded-lg text-sm font-semibold border border-[#C69A45] text-[#E2C17A] hover:bg-[#C69A45] hover:text-[#2B0712] transition-all duration-200 focus-visible:outline-2 focus-visible:outline-[#E2C17A]"
              >
                <span>View All Press Coverage</span>
                <ArrowRight className="w-4 h-4 arrow-glide" aria-hidden="true" />
              </Link>
            </div>
          </RevealBlock>

          <RevealBlock delay={0.1} className="lg:col-span-8">
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={handlePrevSlide}
                aria-label="Previous press clippings"
                className="hidden sm:inline-flex items-center justify-center w-10 h-10 rounded-full bg-[#C69A45] text-[#2B0712] hover:bg-[#E2C17A] hover:scale-105 active:scale-95 transition-all shrink-0 cursor-pointer shadow-md"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>

              <div className="flex-1 overflow-hidden py-1">
                <AnimatePresence mode="wait" initial={false}>
                  <motion.div
                    key={pressSlide}
                    initial={prefersReduced ? false : { opacity: 0, x: pressDirection * 24 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={prefersReduced ? undefined : { opacity: 0, x: pressDirection * -24 }}
                    transition={{ duration: 0.34, ease: LUXURY_EASE }}
                    className="grid grid-cols-1 sm:grid-cols-3 gap-4"
                  >
                    {visiblePress.map((item) => {
                      const fullIdx = homePressItems.findIndex((p) => p.id === item.id);
                      return (
                        <button
                          key={item.id}
                          type="button"
                          onClick={() => setLightboxIndex(fullIdx)}
                          className="group text-left rounded-xl bg-[#FFF4DF] text-[#382014] p-3 border border-[#C69A45]/60 shadow-lg hover:-translate-y-1.5 hover:border-[#E2C17A] hover:shadow-[0_18px_36px_-10px_rgba(10,2,5,0.55)] transition-all duration-300 focus-visible:outline-2 focus-visible:outline-[#E2C17A] cursor-pointer"
                        >
                          <div className="relative aspect-[4/3] rounded-lg overflow-hidden border border-[#C69A45]/35 bg-[#F5E8CF]">
                            <ResilientImage
                              src={item.image}
                              alt={item.titleEnglish}
                              className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-107"
                            />
                            <span className="absolute bottom-2 right-2 inline-flex items-center gap-1 px-2 py-1 rounded bg-[#2B0712]/85 text-[#E2C17A] text-[10px] font-medium opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                              <Eye className="w-3 h-3" aria-hidden="true" />
                              <span>Zoom</span>
                            </span>
                          </div>
                          <p className="mt-3 font-serif text-sm font-semibold text-[#430D1D] line-clamp-2">
                            {item.titleEnglish}
                          </p>
                          <p className="mt-1 text-xs text-[#6D4B34] tabular-nums">
                            {item.date} · {item.source}
                          </p>
                        </button>
                      );
                    })}
                  </motion.div>
                </AnimatePresence>
              </div>

              <button
                type="button"
                onClick={handleNextSlide}
                aria-label="Next press clippings"
                className="hidden sm:inline-flex items-center justify-center w-10 h-10 rounded-full bg-[#C69A45] text-[#2B0712] hover:bg-[#E2C17A] hover:scale-105 active:scale-95 transition-all shrink-0 cursor-pointer shadow-md"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>

            {/* Carousel pagination dots + mobile prev/next */}
            <div className="mt-5 flex items-center justify-center gap-3">
              <button
                type="button"
                onClick={handlePrevSlide}
                aria-label="Previous slide"
                className="sm:hidden inline-flex items-center justify-center w-9 h-9 rounded-full border border-[#C69A45]/60 text-[#E2C17A]"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>

              <div className="flex items-center gap-2">
                {Array.from({ length: maxSlide + 1 }).map((_, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => {
                      setPressDirection(idx > pressSlide ? 1 : -1);
                      setPressSlide(idx);
                    }}
                    aria-label={`Show press group ${idx + 1}`}
                    className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
                      pressSlide === idx
                        ? 'w-7 bg-[#E2C17A]'
                        : 'w-2 bg-[#FFF4DF]/35 hover:bg-[#FFF4DF]/65'
                    }`}
                  />
                ))}
              </div>

              <button
                type="button"
                onClick={handleNextSlide}
                aria-label="Next slide"
                className="sm:hidden inline-flex items-center justify-center w-9 h-9 rounded-full border border-[#C69A45]/60 text-[#E2C17A]"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </RevealBlock>
        </div>
      </section>

      {/* 7. CONSULTATION CTA BANNER */}
      <ConsultationCtaBanner />

      <ArchiveLightbox
        records={homePressItems}
        activeIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onNavigate={(next) => setLightboxIndex(next)}
      />
    </div>
  );
}
