import { useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion, useReducedMotion, useScroll, useTransform } from 'motion/react';
import {
  Award,
  BookOpen,
  Calendar,
  CheckCircle2,
  ChevronRight,
  CloudRain,
  Eye,
  FileText,
  HeartHandshake,
  Landmark,
  Newspaper,
  Orbit,
} from 'lucide-react';
import { siteConfig } from '../config/siteConfig';
import {
  archiveCategories,
  archiveRecords,
  matchesArchiveCategory,
  type ArchiveCategory,
  type ArchiveRecord,
} from '../data/content';
import { usePageMeta } from '../hooks/usePageMeta';
import {
  MandalaWatermark,
  OrnamentalKicker,
  ResilientImage,
} from '../components/HeritageOrnaments';
import { ArchiveLightbox } from '../components/ArchiveLightbox';
import { ConsultationCtaBanner } from '../components/ConsultationCtaBanner';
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

const quickCategoryIcons: Record<Exclude<ArchiveCategory, 'all'>, typeof Landmark> = {
  political: Landmark,
  weather: CloudRain,
  planetary: Orbit,
  marriage: HeartHandshake,
  articles: FileText,
  awards: Award,
  documents: BookOpen,
};

export function PredictionsPage() {
  usePageMeta(siteConfig.seo.predictions);

  const prefersReduced = useReducedMotion();
  const heroRef = useRef<HTMLElement>(null);
  const { scrollYProgress: heroScroll } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });
  const heroVisualY = useTransform(heroScroll, [0, 1], [0, 22]);

  const [activeCategory, setActiveCategory] = useState<ArchiveCategory>('all');
  const [lightboxRecords, setLightboxRecords] = useState<ArchiveRecord[]>(archiveRecords);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const featuredPolitical = useMemo(
    () => archiveRecords.filter((r) => r.featured && r.featuredType === 'political'),
    []
  );

  const featuredWeather = useMemo(
    () => archiveRecords.filter((r) => r.featured && r.featuredType === 'weather'),
    []
  );

  const awardFeature = useMemo(
    () => archiveRecords.find((r) => r.id === 'manas-vandan-award'),
    []
  );

  const filteredArchive = useMemo(
    () => archiveRecords.filter((r) => matchesArchiveCategory(r, activeCategory)),
    [activeCategory]
  );

  const openViewer = (recordsList: ArchiveRecord[], recordId: string) => {
    const idx = recordsList.findIndex((r) => r.id === recordId);
    if (idx >= 0) {
      setLightboxRecords(recordsList);
      setLightboxIndex(idx);
    }
  };

  const selectQuickCategory = (cat: Exclude<ArchiveCategory, 'all'>) => {
    setActiveCategory(cat);
    const el = document.getElementById('newspaper-archive');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="bg-parchment-texture">
      {/* 1. CINEMATIC HERO BANNER */}
      <section ref={heroRef} className="relative overflow-hidden bg-burgundy-royal text-[#FFF4DF]">
        <AmbientGoldEmbers />
        <MandalaWatermark className="pointer-events-none absolute -left-20 -bottom-24 w-72 h-72 opacity-12 animate-mandala-slow" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 lg:py-14">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7 space-y-3.5">
              <motion.nav
                initial={prefersReduced ? false : { opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, ease: LUXURY_EASE }}
                aria-label="Breadcrumb"
                className="flex items-center gap-1.5 text-xs text-[#E2C17A]"
              >
                <Link to="/" className="hover:underline">
                  Home
                </Link>
                <ChevronRight className="w-3.5 h-3.5 opacity-70" aria-hidden="true" />
                <span className="text-[#FFF4DF]/90">Predictions &amp; Press</span>
              </motion.nav>

              <motion.h1
                initial={prefersReduced ? false : { opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.62, delay: 0.08, ease: LUXURY_EASE }}
                className="font-serif text-3xl sm:text-5xl font-semibold text-[#FFF4DF] leading-[1.13]"
              >
                Predictions, Publications &amp; Historical Records
              </motion.h1>

              <motion.p
                initial={prefersReduced ? false : { opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.58, delay: 0.18, ease: LUXURY_EASE }}
                className="text-base sm:text-lg text-[#FFF4DF]/84 leading-relaxed max-w-2xl"
              >
                A curated digital archive of published newspaper predictions, rainfall forecasts,
                planetary research articles, historical documents, and public recognitions over
                the years.
              </motion.p>
            </div>

            <motion.div
              style={prefersReduced ? undefined : { y: heroVisualY }}
              className="lg:col-span-5"
            >
              <CinematicReveal immediate delay={0.14}>
                <OrnamentalCornerFrame>
                  <div className="group rounded-2xl overflow-hidden border border-[#C69A45]/60 portrait-aura bg-[#2B0712]">
                    <ResilientImage
                      src="/assets/extracted/hero_predictions_books.jpg"
                      alt="Antique Vedic Jyotish, Panchang, Vastu, and Ank Jyotish volumes with sacred lamp"
                      loading="eager"
                      className="w-full h-auto object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                    />
                  </div>
                </OrnamentalCornerFrame>
              </CinematicReveal>
            </motion.div>
          </div>
        </div>
      </section>

      <HeroBottomOrnament />

      {/* 2. SEVEN-CATEGORY QUICK NAVIGATION STRIP */}
      <section className="bg-cream-band border-b border-[#C69A45]/35">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 divide-y sm:divide-y-0 sm:divide-x divide-[#C69A45]/30">
            {archiveCategories
              .filter(
                (c): c is { id: Exclude<ArchiveCategory, 'all'>; label: string; shortLabel: string } =>
                  c.id !== 'all'
              )
              .map((cat) => {
                const Icon = quickCategoryIcons[cat.id];
                const isSelected = activeCategory === cat.id;
                return (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => selectQuickCategory(cat.id)}
                    className={`group relative flex flex-col items-center justify-center gap-2 py-4 px-3 text-center transition-all duration-200 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#430D1D] ${
                      isSelected
                        ? 'bg-[#430D1D] text-[#FFF4DF]'
                        : 'text-[#430D1D] hover:bg-[#FFF4DF]/85'
                    }`}
                  >
                    <Icon
                      className={`w-5 h-5 transition-transform duration-200 group-hover:-translate-y-0.5 ${
                        isSelected ? 'text-[#E2C17A]' : 'text-[#9A7228]'
                      }`}
                      aria-hidden="true"
                    />
                    <span className="text-xs font-semibold leading-tight">{cat.label}</span>
                    {isSelected && (
                      <motion.span
                        layoutId="quick-cat-bar"
                        className="absolute inset-x-0 bottom-0 h-[2.5px] bg-[#E2C17A]"
                        transition={{ duration: 0.25, ease: LUXURY_EASE }}
                      />
                    )}
                  </button>
                );
              })}
          </div>
        </div>
      </section>

      {/* 3. FEATURED PREDICTIONS — POLITICAL & RAINFALL MUSEUM SPOTLIGHTS */}
      <section className="py-14 lg:py-18 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto space-y-14">
          {/* Political Milestones */}
          <div>
            <RevealBlock className="text-center space-y-2 mb-9">
              <OrnamentalKicker>Featured Predictions</OrnamentalKicker>
              <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#430D1D]">
                Notable Political Predictions
              </h2>
            </RevealBlock>

            <StaggerGroup stagger={0.1} className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {featuredPolitical.map((record) => (
                <StaggerItem key={record.id} className="h-full">
                  <article className="group heritage-card heritage-card-interactive rounded-2xl p-5 sm:p-6 flex flex-col justify-between gap-5 h-full overflow-hidden">
                    <div className="grid grid-cols-1 sm:grid-cols-12 gap-5 items-start">
                      <button
                        type="button"
                        onClick={() => openViewer(archiveRecords, record.id)}
                        className="sm:col-span-5 group/img relative rounded-xl overflow-hidden border border-[#C69A45]/60 bg-[#F5E8CF] aspect-square shadow-sm focus-visible:outline-2 focus-visible:outline-[#430D1D] cursor-pointer"
                      >
                        <ResilientImage
                          src={record.image}
                          alt={record.titleEnglish}
                          className="w-full h-full object-cover transition-transform duration-600 ease-out group-hover/img:scale-106"
                        />
                        <span className="absolute bottom-2 right-2 inline-flex items-center gap-1 px-2.5 py-1 rounded bg-[#2B0712]/88 text-[#E2C17A] text-[11px] font-medium opacity-0 group-hover/img:opacity-100 transition-opacity duration-200">
                          <Eye className="w-3 h-3" aria-hidden="true" />
                          <span>Zoom</span>
                        </span>
                      </button>

                      <div className="sm:col-span-7 space-y-3">
                        <p className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#8F6420] tabular-nums">
                          <Calendar className="w-3.5 h-3.5" aria-hidden="true" />
                          <span>{record.date}</span>
                        </p>

                        {record.titleHindi && (
                          <p
                            className="text-sm text-[#6D4B34]"
                            style={{ fontFamily: 'var(--font-devanagari)' }}
                          >
                            {record.titleHindi}
                          </p>
                        )}

                        <h3 className="font-serif text-2xl font-semibold text-[#430D1D] leading-snug">
                          {record.titleEnglish}
                        </h3>

                        <p className="text-sm text-[#4B2F1E] leading-relaxed">
                          {record.description}
                        </p>

                        {record.outcomeNote && (
                          <div className="flex items-start gap-2.5 p-3 rounded-lg bg-[#F5E8CF] border border-[#C69A45]/45">
                            <CheckCircle2
                              className="w-4 h-4 text-[#2B6E3B] mt-0.5 shrink-0"
                              aria-hidden="true"
                            />
                            <p className="text-xs sm:text-sm font-medium text-[#382014]">
                              {record.outcomeNote}
                            </p>
                          </div>
                        )}
                      </div>
                    </div>

                    <div className="pt-4 border-t border-[#C69A45]/30 flex flex-wrap items-center justify-between gap-3">
                      <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-[#5C3D2B]">
                        <span className="inline-flex items-center gap-1.5 font-semibold text-[#382014]">
                          <Newspaper className="w-3.5 h-3.5 text-[#9A7228]" aria-hidden="true" />
                          {record.source}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span>{record.categoryLabel}</span>
                      </div>

                      <button
                        type="button"
                        onClick={() => openViewer(archiveRecords, record.id)}
                        className="inline-flex items-center gap-1.5 px-4 py-2 rounded-md btn-burgundy text-xs font-semibold cursor-pointer"
                      >
                        <Eye className="w-3.5 h-3.5 text-[#E2C17A]" aria-hidden="true" />
                        <span>View Original Scan</span>
                      </button>
                    </div>
                  </article>
                </StaggerItem>
              ))}
            </StaggerGroup>
          </div>

          {/* SPECIAL PROMINENCE: WEATHER & RAINFALL PREDICTIONS */}
          <div>
            <RevealBlock className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-7">
              <div className="space-y-1.5">
                <OrnamentalKicker align="left">Weather &amp; Monsoon Forecasts</OrnamentalKicker>
                <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-[#430D1D]">
                  Historical Rainfall &amp; Weather Predictions
                </h2>
              </div>
              <p className="text-xs sm:text-sm text-[#5C3D2B] max-w-md">
                Original 2004 newspaper records documenting traditional astrological rainfall
                calculations published in Swadesh and local press.
              </p>
            </RevealBlock>

            <StaggerGroup stagger={0.1} className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {featuredWeather.map((record) => (
                <StaggerItem key={record.id} className="h-full">
                  <article className="group heritage-card heritage-card-interactive rounded-2xl p-5 flex flex-col sm:flex-row gap-5 items-center h-full overflow-hidden">
                    <button
                      type="button"
                      onClick={() => openViewer(archiveRecords, record.id)}
                      className="w-full sm:w-52 shrink-0 aspect-[16/11] rounded-xl overflow-hidden border border-[#C69A45]/55 bg-[#F5E8CF] relative cursor-pointer shadow-sm"
                    >
                      <ResilientImage
                        src={record.image}
                        alt={record.titleEnglish}
                        className="w-full h-full object-cover transition-transform duration-600 ease-out group-hover:scale-106"
                      />
                    </button>

                    <div className="flex-1 space-y-2.5">
                      <p className="text-xs font-medium text-[#8F6420] tabular-nums">
                        {record.date} · {record.source} · {record.categoryLabel}
                      </p>
                      {record.titleHindi && (
                        <h3
                          className="text-lg font-semibold text-[#430D1D]"
                          style={{ fontFamily: 'var(--font-devanagari)' }}
                        >
                          {record.titleHindi}
                        </h3>
                      )}
                      <p className="font-serif text-base font-semibold text-[#382014]">
                        {record.titleEnglish}
                      </p>
                      <p className="text-xs sm:text-sm text-[#5C3D2B] leading-relaxed">
                        {record.description}
                      </p>
                      <button
                        type="button"
                        onClick={() => openViewer(archiveRecords, record.id)}
                        className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#430D1D] hover:text-[#9A7228] pt-1 cursor-pointer transition-colors"
                      >
                        <Eye className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>Inspect Original Clipping</span>
                      </button>
                    </div>
                  </article>
                </StaggerItem>
              ))}
            </StaggerGroup>
          </div>

          {/* 4. "MANAS VANDAN" RECOGNITION SHOWCASE BANNER */}
          {awardFeature && (
            <RevealBlock>
              <OrnamentalCornerFrame>
                <div className="relative overflow-hidden rounded-2xl bg-burgundy-royal text-[#FFF4DF] border-2 border-[#C69A45]/75 shadow-[0_22px_50px_-14px_rgba(43,7,18,0.5)] p-6 sm:p-8 lg:p-9">
                  <ParallaxLayer
                    offset={20}
                    className="pointer-events-none absolute -right-24 -top-24"
                  >
                    <MandalaWatermark className="w-72 h-72 opacity-16 animate-mandala-slow" />
                  </ParallaxLayer>

                  <div className="relative grid grid-cols-1 lg:grid-cols-12 gap-7 items-center">
                    <CinematicReveal className="lg:col-span-5">
                      <button
                        type="button"
                        onClick={() => openViewer(archiveRecords, awardFeature.id)}
                        className="group relative block w-full rounded-xl overflow-hidden border-2 border-[#C69A45]/75 shadow-xl cursor-pointer"
                      >
                        <ResilientImage
                          src={awardFeature.image}
                          alt="Pt. Sunil Joshi Junnarkar receiving the Manas Vandan Recognition"
                          className="w-full h-auto object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                        />
                        <span className="absolute bottom-2.5 right-2.5 inline-flex items-center gap-1.5 px-3 py-1 rounded-md bg-[#2B0712]/90 text-xs font-medium text-[#E2C17A] shadow-md">
                          <Eye className="w-3.5 h-3.5" aria-hidden="true" />
                          <span>View Photograph</span>
                        </span>
                      </button>
                    </CinematicReveal>

                    <RevealBlock delay={0.1} className="lg:col-span-7 space-y-3.5">
                      <div className="inline-flex items-center gap-2 text-[#E2C17A]">
                        <Award className="w-6 h-6" aria-hidden="true" />
                        <span className="text-xs font-semibold uppercase tracking-[0.2em]">
                          Awards &amp; Recognition
                        </span>
                      </div>

                      <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#E2C17A]">
                        {awardFeature.titleEnglish}
                      </h2>

                      <p className="text-base text-[#FFF4DF]/90 leading-relaxed max-w-2xl">
                        {awardFeature.description}
                      </p>
                    </RevealBlock>
                  </div>
                </div>
              </OrnamentalCornerFrame>
            </RevealBlock>
          )}
        </div>
      </section>

      {/* 5. COMPLETE INTERACTIVE DIGITAL MUSEUM NEWSPAPER ARCHIVE */}
      <section
        id="newspaper-archive"
        className="py-14 lg:py-20 px-4 sm:px-6 lg:px-8 bg-cream-band border-t border-[#C69A45]/35 scroll-mt-20"
      >
        <div className="max-w-7xl mx-auto">
          <RevealBlock className="text-center max-w-2xl mx-auto space-y-3">
            <OrnamentalKicker>Complete Newspaper Archive</OrnamentalKicker>
            <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#430D1D]">
              Recognised Through Years of Published Work
            </h2>
            <p className="text-sm sm:text-base text-[#5C3D2B]">
              Explore original newspaper clippings, predictions, planetary research articles, and
              historical documents. Select any scan to inspect in the full-screen museum viewer.
            </p>
          </RevealBlock>

          {/* Interactive Category Filter Controls with Shared-Layout Highlight */}
          <div
            role="tablist"
            aria-label="Filter archive by category"
            className="mt-8 flex flex-wrap items-center justify-center gap-2"
          >
            {archiveCategories.map((cat) => {
              const count = archiveRecords.filter((r) => matchesArchiveCategory(r, cat.id)).length;
              const isActive = activeCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveCategory(cat.id)}
                  className={`relative px-4 py-2 rounded-lg text-xs sm:text-sm font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer tabular-nums focus-visible:outline-2 focus-visible:outline-[#430D1D] ${
                    isActive
                      ? 'text-[#FFF4DF]'
                      : 'bg-[#FFF4DF] text-[#430D1D] border border-[#C69A45]/45 hover:border-[#C69A45] hover:bg-[#FBF2DF]'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="archive-filter-active"
                      className="absolute inset-0 rounded-lg bg-[#430D1D] shadow-sm"
                      transition={{ duration: 0.28, ease: LUXURY_EASE }}
                    />
                  )}
                  <span className="relative z-10">
                    {cat.shortLabel} ({count})
                  </span>
                </button>
              );
            })}
          </div>

          {/* Responsive Staggered Museum Archive Grid */}
          <motion.div
            layout
            className="mt-9 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5"
          >
            <AnimatePresence mode="popLayout">
              {filteredArchive.map((item, idx) => (
                <motion.article
                  key={item.id}
                  layout
                  initial={prefersReduced ? false : { opacity: 0, y: 16, scale: 0.98 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={prefersReduced ? undefined : { opacity: 0, scale: 0.96 }}
                  transition={{
                    duration: 0.34,
                    delay: Math.min(idx * 0.04, 0.24),
                    ease: LUXURY_EASE,
                  }}
                  className="group heritage-card heritage-card-interactive rounded-xl overflow-hidden flex flex-col"
                >
                  <button
                    type="button"
                    onClick={() => openViewer(filteredArchive, item.id)}
                    className="relative aspect-[16/10] w-full overflow-hidden bg-[#F5E8CF] border-b border-[#C69A45]/35 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#430D1D]"
                  >
                    <ResilientImage
                      src={item.image}
                      alt={item.titleEnglish}
                      loading="lazy"
                      className="w-full h-full object-cover transition-transform duration-600 ease-out group-hover:scale-107"
                    />
                    <span className="absolute inset-0 bg-gradient-to-t from-[#2B0712]/45 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
                    <span className="absolute bottom-2.5 right-2.5 inline-flex items-center gap-1 px-2.5 py-1 rounded bg-[#2B0712]/90 text-[#E2C17A] text-[11px] font-medium opacity-0 translate-y-1 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-200">
                      <Eye className="w-3 h-3" aria-hidden="true" />
                      <span>Inspect</span>
                    </span>
                  </button>

                  <div className="p-4 flex-1 flex flex-col">
                    {item.titleHindi && (
                      <h3
                        className="text-base font-semibold text-[#430D1D] leading-snug"
                        style={{ fontFamily: 'var(--font-devanagari)' }}
                      >
                        {item.titleHindi}
                      </h3>
                    )}

                    <p
                      className={`${
                        item.titleHindi
                          ? 'mt-1 text-sm font-medium text-[#382014]'
                          : 'font-serif text-lg font-semibold text-[#430D1D]'
                      }`}
                    >
                      {item.titleEnglish}
                    </p>

                    <p className="mt-1.5 text-xs text-[#6D4B34] tabular-nums">
                      {item.date} · {item.source}
                    </p>

                    <p className="mt-2 text-xs text-[#5C3D2B] leading-relaxed line-clamp-3 flex-1">
                      {item.description}
                    </p>

                    <div className="mt-4 pt-3 border-t border-[#C69A45]/25 flex items-center justify-between gap-2">
                      <span className="text-[11px] font-medium text-[#8F6420]">
                        {item.categoryLabel}
                      </span>

                      <button
                        type="button"
                        onClick={() => openViewer(filteredArchive, item.id)}
                        className="inline-flex items-center gap-1 px-3 py-1.5 rounded-md btn-burgundy text-xs font-semibold whitespace-nowrap shrink-0 cursor-pointer"
                      >
                        <Eye className="w-3.5 h-3.5 text-[#E2C17A]" aria-hidden="true" />
                        <span>View Scan</span>
                      </button>
                    </div>
                  </div>
                </motion.article>
              ))}
            </AnimatePresence>
          </motion.div>

          {filteredArchive.length === 0 && (
            <div className="mt-10 text-center py-12 rounded-xl bg-[#FFF4DF] border border-[#C69A45]/40">
              <p className="font-serif text-lg text-[#430D1D]">
                No archival records found in this category.
              </p>
              <button
                type="button"
                onClick={() => setActiveCategory('all')}
                className="mt-3 px-4 py-2 rounded-md btn-burgundy text-sm font-medium cursor-pointer"
              >
                Show All Records
              </button>
            </div>
          )}
        </div>
      </section>

      {/* 6. CONSULTATION CTA */}
      <ConsultationCtaBanner
        heading="Seek Personalised Vedic Guidance"
        subtext="Connect with Pt. Sunil Joshi Junnarkar for an authentic consultation backed by 43 years of classical Jyotish practice."
      />

      <ArchiveLightbox
        records={lightboxRecords}
        activeIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onNavigate={(next) => setLightboxIndex(next)}
      />
    </div>
  );
}
