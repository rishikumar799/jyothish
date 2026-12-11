import React, { useEffect, useRef, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { AnimatePresence, motion, useReducedMotion, useScroll, useTransform } from 'motion/react';
import {
  ArrowRight,
  Award,
  BookOpen,
  Calendar,
  Check,
  CheckCircle2,
  Clock,
  Copy,
  Landmark,
  Lock,
  MapPin,
  MessageCircle,
  MessageSquare,
  Phone,
  ShieldCheck,
  Sparkles,
  User,
  X,
} from 'lucide-react';
import { buildWhatsAppUrl, siteConfig } from '../config/siteConfig';
import {
  astrologyServices,
  whyConsultPillars,
  type AstrologyService,
} from '../data/content';
import { usePageMeta } from '../hooks/usePageMeta';
import {
  HeritageSectionDivider,
  MandalaWatermark,
  OrnamentalKicker,
  ResilientImage,
  ServiceHeritageIllustration,
} from '../components/HeritageOrnaments';
import {
  AmbientGoldEmbers,
  CinematicReveal,
  HeroBottomOrnament,
  LUXURY_EASE,
  OrnamentalCornerFrame,
  RevealBlock,
  StaggerGroup,
  StaggerItem,
} from '../components/MotionPrimitives';

interface ConsultationFormState {
  fullName: string;
  whatsappNumber: string;
  serviceRequired: string;
  preferredDate: string;
  dateOfBirth: string;
  birthTime: string;
  birthplace: string;
  message: string;
}

const initialFormState: ConsultationFormState = {
  fullName: '',
  whatsappNumber: '',
  serviceRequired: astrologyServices[0].title,
  preferredDate: '',
  dateOfBirth: '',
  birthTime: '',
  birthplace: '',
  message: '',
};

const pillarIcons = {
  heritage: Landmark,
  experience: Award,
  approach: BookOpen,
  confidential: ShieldCheck,
};

export function ServicesPage() {
  usePageMeta(siteConfig.seo.services);

  const prefersReduced = useReducedMotion();
  const heroRef = useRef<HTMLElement>(null);
  const { scrollYProgress: heroScroll } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });
  const heroPortraitY = useTransform(heroScroll, [0, 1], [0, 22]);

  const [searchParams] = useSearchParams();
  const [form, setForm] = useState<ConsultationFormState>(initialFormState);
  const [errors, setErrors] = useState<Partial<Record<keyof ConsultationFormState, string>>>({});
  const [activeServiceModal, setActiveServiceModal] = useState<AstrologyService | null>(null);
  const [preparedMessage, setPreparedMessage] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const requestedServiceId = searchParams.get('service');
    if (requestedServiceId) {
      const found = astrologyServices.find((s) => s.id === requestedServiceId);
      if (found) {
        setForm((prev) => ({ ...prev, serviceRequired: found.title }));
      }
    }
  }, [searchParams]);

  useEffect(() => {
    if (!activeServiceModal) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActiveServiceModal(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeServiceModal]);

  const handleFieldChange = (field: keyof ConsultationFormState, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
    if (preparedMessage) {
      setPreparedMessage(null);
    }
  };

  const selectServiceForBooking = (service: AstrologyService) => {
    setForm((prev) => ({ ...prev, serviceRequired: service.title }));
    setPreparedMessage(null);
    setActiveServiceModal(null);
    const formEl = document.getElementById('consultation-form');
    if (formEl) {
      formEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const validate = (): boolean => {
    const nextErrors: Partial<Record<keyof ConsultationFormState, string>> = {};
    if (!form.fullName.trim()) nextErrors.fullName = 'Please enter your full name.';
    const digits = form.whatsappNumber.replace(/[^\d]/g, '');
    if (digits.length < 10) {
      nextErrors.whatsappNumber = 'Please enter a valid 10-digit WhatsApp number.';
    }
    if (!form.serviceRequired) nextErrors.serviceRequired = 'Please select a service.';
    if (!form.dateOfBirth) nextErrors.dateOfBirth = 'Please provide your date of birth.';
    if (!form.birthTime.trim()) nextErrors.birthTime = 'Please enter your birth time (or "Unknown").';
    if (!form.birthplace.trim()) nextErrors.birthplace = 'Please enter your birthplace.';

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const composeWhatsAppText = (data: ConsultationFormState) => {
    const lines = [
      `Namaste Pt. Sunil Joshi Junnarkar Ji,`,
      `I would like to request a personal Vedic astrology consultation.`,
      ``,
      `*Consultation Details*`,
      `• Full Name: ${data.fullName.trim()}`,
      `• WhatsApp Number: ${data.whatsappNumber.trim()}`,
      `• Service Required: ${data.serviceRequired}`,
      `• Date of Birth: ${data.dateOfBirth}`,
      `• Birth Time: ${data.birthTime.trim()}`,
      `• Birthplace: ${data.birthplace.trim()}`,
      data.preferredDate ? `• Preferred Consultation Date: ${data.preferredDate}` : null,
      data.message.trim() ? `• Question / Message: ${data.message.trim()}` : null,
    ].filter(Boolean);

    return lines.join('\n');
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    const text = composeWhatsAppText(form);
    setPreparedMessage(text);
    setCopied(false);
  };

  const handleCopyMessage = async () => {
    if (!preparedMessage) return;
    try {
      await navigator.clipboard.writeText(preparedMessage);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  const whatsappHref = preparedMessage ? buildWhatsAppUrl(preparedMessage) : '#';

  return (
    <div className="bg-parchment-texture">
      {/* 1. CINEMATIC HERO SECTION */}
      <section ref={heroRef} className="relative overflow-hidden bg-burgundy-royal text-[#FFF4DF]">
        <AmbientGoldEmbers />
        <MandalaWatermark className="pointer-events-none absolute -left-24 top-0 w-80 h-80 opacity-12 animate-mandala-slow" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 pb-10 lg:pt-16 lg:pb-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
            <div className="lg:col-span-7 space-y-4">
              <motion.div
                initial={prefersReduced ? false : { opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.52, ease: LUXURY_EASE }}
              >
                <OrnamentalKicker light align="left">
                  Our Services &amp; Consultation
                </OrnamentalKicker>
              </motion.div>

              <motion.h1
                initial={prefersReduced ? false : { opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.64, delay: 0.1, ease: LUXURY_EASE }}
                className="font-serif text-3xl sm:text-5xl font-semibold text-[#FFF4DF] leading-[1.13]"
              >
                Personalised Guidance for Life&apos;s Important Decisions
              </motion.h1>

              <motion.p
                initial={prefersReduced ? false : { opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.2, ease: LUXURY_EASE }}
                className="text-base sm:text-lg text-[#FFF4DF]/85 leading-relaxed max-w-2xl"
              >
                Traditional Vedic wisdom, deep astrological insight, and practical guidance for
                your career, marriage, health, prosperity, business, and overall well-being.
              </motion.p>
            </div>

            <motion.div
              style={prefersReduced ? undefined : { y: heroPortraitY }}
              className="lg:col-span-5"
            >
              <CinematicReveal immediate delay={0.14}>
                <OrnamentalCornerFrame>
                  <div className="group rounded-2xl overflow-hidden border border-[#C69A45]/60 portrait-aura bg-[#2B0712]">
                    <ResilientImage
                      src="/assets/extracted/hero_services_portrait.jpg"
                      alt="Pt. Sunil Joshi Junnarkar with traditional Jyotish, Sanhita, Falit, and Panchang volumes"
                      loading="eager"
                      className="w-full h-auto object-cover transition-transform duration-700 ease-out group-hover:scale-[1.025]"
                    />
                  </div>
                </OrnamentalCornerFrame>
              </CinematicReveal>
            </motion.div>
          </div>

          {/* Staggered 4-column Trust Strip below Hero Split */}
          <motion.div
            initial={prefersReduced ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.58, delay: 0.3, ease: LUXURY_EASE }}
            className="mt-10 pt-7 border-t border-[#C69A45]/30 grid grid-cols-2 lg:grid-cols-4 gap-5"
          >
            {[
              { icon: Calendar, title: '43 Years', sub: 'of Experience' },
              { icon: Sparkles, title: '200+ Years', sub: 'Family Heritage' },
              { icon: BookOpen, title: 'Authentic', sub: 'Vedic Approach' },
              { icon: Lock, title: 'Confidential', sub: 'Consultation' },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <div key={item.title} className="group flex items-center gap-3">
                  <span className="flex items-center justify-center w-9 h-9 rounded-full border border-[#C69A45]/45 bg-[#260610]/55 text-[#E2C17A] shrink-0 transition-transform duration-300 group-hover:scale-108">
                    <Icon className="w-4 h-4" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="font-semibold text-sm text-[#FFF4DF] tabular-nums">{item.title}</p>
                    <p className="text-xs text-[#FFF4DF]/75">{item.sub}</p>
                  </div>
                </div>
              );
            })}
          </motion.div>
        </div>
      </section>

      <HeroBottomOrnament />

      {/* 2. SERVICES GRID + STICKY BOOKING PANEL */}
      <section className="py-14 lg:py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Left Column: All 9 Specialised Services */}
          <div className="lg:col-span-7 xl:col-span-8">
            <RevealBlock className="text-center lg:text-left space-y-2 mb-8">
              <OrnamentalKicker align="left">Traditional Jyotish Offerings</OrnamentalKicker>
              <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#430D1D]">
                Our Specialised Services
              </h2>
              <p className="text-sm sm:text-base text-[#5C3D2B]">
                Comprehensive astrological and spiritual guidance, tailored to your unique birth
                chart and life circumstances.
              </p>
            </RevealBlock>

            <StaggerGroup
              stagger={0.065}
              className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5"
            >
              {astrologyServices.map((service) => (
                <StaggerItem key={service.id} className="h-full">
                  <article className="group heritage-card heritage-card-interactive rounded-xl p-5 flex flex-col items-center text-center h-full overflow-hidden">
                    <div className="w-full aspect-[16/10] rounded-lg overflow-hidden border border-[#C69A45]/38 bg-[#F6E8CC] flex items-center justify-center">
                      {service.illustrationType === 'image' && service.serviceIllustration ? (
                        <ResilientImage
                          src={service.serviceIllustration}
                          alt={service.title}
                          className="w-full h-full object-cover transition-transform duration-600 ease-out group-hover:scale-107"
                        />
                      ) : (
                        <div className="w-full h-full transition-transform duration-600 ease-out group-hover:scale-105">
                          <ServiceHeritageIllustration
                            type={
                              service.illustrationType === 'image'
                                ? 'planetary'
                                : service.illustrationType
                            }
                          />
                        </div>
                      )}
                    </div>

                    <h3 className="mt-4 font-serif text-xl font-semibold text-[#430D1D] group-hover:text-[#5B1424] transition-colors">
                      {service.title}
                    </h3>

                    <p className="mt-2 text-xs sm:text-sm text-[#5C3D2B] leading-relaxed flex-1">
                      {service.shortDescription}
                    </p>

                    <div className="mt-5 w-full flex items-center justify-center gap-2 pt-3 border-t border-[#C69A45]/25">
                      <button
                        type="button"
                        onClick={() => setActiveServiceModal(service)}
                        className="group/btn inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-full btn-burgundy text-xs font-semibold cursor-pointer focus-visible:outline-2 focus-visible:outline-[#430D1D]"
                      >
                        <span>Know More</span>
                        <ArrowRight
                          className="w-3.5 h-3.5 transition-transform duration-200 group-hover/btn:translate-x-1"
                          aria-hidden="true"
                        />
                      </button>
                      <button
                        type="button"
                        onClick={() => selectServiceForBooking(service)}
                        className="inline-flex items-center justify-center px-3.5 py-2 rounded-full border border-[#C69A45]/75 text-[#430D1D] text-xs font-semibold hover:bg-[#F5E8CF] hover:border-[#9A7228] active:scale-96 transition-all cursor-pointer focus-visible:outline-2 focus-visible:outline-[#430D1D]"
                      >
                        Book
                      </button>
                    </div>
                  </article>
                </StaggerItem>
              ))}
            </StaggerGroup>
          </div>

          {/* Right Column: Sticky Royal Burgundy Consultation Form */}
          <RevealBlock
            delay={0.12}
            className="lg:col-span-5 xl:col-span-4 lg:sticky lg:top-24 scroll-mt-24"
          >
            <div id="consultation-form" className="scroll-mt-24">
              <OrnamentalCornerFrame>
                <div className="rounded-2xl bg-burgundy-royal text-[#FFF4DF] border-2 border-[#C69A45]/75 shadow-[0_20px_48px_-14px_rgba(43,7,18,0.48)] p-6 sm:p-7">
                  <div className="text-center pb-5 border-b border-[#C69A45]/30">
                    <div className="inline-flex items-center justify-center gap-2 text-[#E2C17A]">
                      <Calendar className="w-5 h-5" aria-hidden="true" />
                      <h2 className="font-serif text-2xl sm:text-[1.7rem] font-semibold text-[#E2C17A]">
                        Book a Personal Consultation
                      </h2>
                    </div>
                    <p className="mt-2 text-xs sm:text-sm text-[#FFF4DF]/82 leading-relaxed">
                      Share your details below and connect directly on WhatsApp for a personalised
                      consultation with Pt. Sunil Joshi Junnarkar.
                    </p>
                  </div>

                  <form onSubmit={handleSubmit} noValidate className="mt-5 space-y-4">
                    <div className="rounded-xl bg-[#FFF4DF] text-[#382014] p-4 sm:p-5 space-y-3.5 shadow-inner">
                      {/* Full Name */}
                      <div>
                        <label
                          htmlFor="fullName"
                          className="flex items-center gap-1.5 text-xs font-semibold text-[#382014] mb-1"
                        >
                          <User className="w-3.5 h-3.5 text-[#8F6420]" aria-hidden="true" />
                          <span>Full Name *</span>
                        </label>
                        <input
                          id="fullName"
                          type="text"
                          required
                          value={form.fullName}
                          onChange={(e) => handleFieldChange('fullName', e.target.value)}
                          placeholder="Enter your full name"
                          className="w-full px-3 py-2.5 rounded-md border border-[#C69A45]/55 bg-white text-sm text-[#382014] placeholder:text-[#8E735E] focus:outline-none focus:border-[#9A7228] focus:ring-2 focus:ring-[#C69A45]/45 transition-shadow"
                        />
                        {errors.fullName && (
                          <p className="mt-1 text-xs text-[#8A1C2C]">{errors.fullName}</p>
                        )}
                      </div>

                      {/* WhatsApp Number */}
                      <div>
                        <label
                          htmlFor="whatsappNumber"
                          className="flex items-center gap-1.5 text-xs font-semibold text-[#382014] mb-1"
                        >
                          <Phone className="w-3.5 h-3.5 text-[#8F6420]" aria-hidden="true" />
                          <span>WhatsApp Number *</span>
                        </label>
                        <input
                          id="whatsappNumber"
                          type="tel"
                          required
                          value={form.whatsappNumber}
                          onChange={(e) => handleFieldChange('whatsappNumber', e.target.value)}
                          placeholder="Enter WhatsApp number (e.g. +91 98...)"
                          className="w-full px-3 py-2.5 rounded-md border border-[#C69A45]/55 bg-white text-sm text-[#382014] placeholder:text-[#8E735E] focus:outline-none focus:border-[#9A7228] focus:ring-2 focus:ring-[#C69A45]/45 transition-shadow"
                        />
                        {errors.whatsappNumber && (
                          <p className="mt-1 text-xs text-[#8A1C2C]">{errors.whatsappNumber}</p>
                        )}
                      </div>

                      {/* Service Required */}
                      <div>
                        <label
                          htmlFor="serviceRequired"
                          className="flex items-center gap-1.5 text-xs font-semibold text-[#382014] mb-1"
                        >
                          <Sparkles className="w-3.5 h-3.5 text-[#8F6420]" aria-hidden="true" />
                          <span>Service Required *</span>
                        </label>
                        <select
                          id="serviceRequired"
                          value={form.serviceRequired}
                          onChange={(e) => handleFieldChange('serviceRequired', e.target.value)}
                          className="w-full px-3 py-2.5 rounded-md border border-[#C69A45]/55 bg-white text-sm text-[#382014] focus:outline-none focus:border-[#9A7228] focus:ring-2 focus:ring-[#C69A45]/45 transition-shadow"
                        >
                          {astrologyServices.map((s) => (
                            <option key={s.id} value={s.title}>
                              {s.title}
                            </option>
                          ))}
                        </select>
                      </div>

                      {/* Date of Birth & Preferred Date */}
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        <div>
                          <label
                            htmlFor="dateOfBirth"
                            className="flex items-center gap-1.5 text-xs font-semibold text-[#382014] mb-1"
                          >
                            <Calendar className="w-3.5 h-3.5 text-[#8F6420]" aria-hidden="true" />
                            <span>Date of Birth *</span>
                          </label>
                          <input
                            id="dateOfBirth"
                            type="date"
                            required
                            value={form.dateOfBirth}
                            onChange={(e) => handleFieldChange('dateOfBirth', e.target.value)}
                            className="w-full px-3 py-2.5 rounded-md border border-[#C69A45]/55 bg-white text-sm text-[#382014] focus:outline-none focus:border-[#9A7228] focus:ring-2 focus:ring-[#C69A45]/45 transition-shadow"
                          />
                          {errors.dateOfBirth && (
                            <p className="mt-1 text-xs text-[#8A1C2C]">{errors.dateOfBirth}</p>
                          )}
                        </div>

                        <div>
                          <label
                            htmlFor="preferredDate"
                            className="flex items-center gap-1.5 text-xs font-semibold text-[#382014] mb-1"
                          >
                            <Calendar className="w-3.5 h-3.5 text-[#8F6420]" aria-hidden="true" />
                            <span>Preferred Date</span>
                          </label>
                          <input
                            id="preferredDate"
                            type="date"
                            value={form.preferredDate}
                            onChange={(e) => handleFieldChange('preferredDate', e.target.value)}
                            className="w-full px-3 py-2.5 rounded-md border border-[#C69A45]/55 bg-white text-sm text-[#382014] focus:outline-none focus:border-[#9A7228] focus:ring-2 focus:ring-[#C69A45]/45 transition-shadow"
                          />
                        </div>
                      </div>

                      {/* Birth Time & Birthplace */}
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        <div>
                          <label
                            htmlFor="birthTime"
                            className="flex items-center gap-1.5 text-xs font-semibold text-[#382014] mb-1"
                          >
                            <Clock className="w-3.5 h-3.5 text-[#8F6420]" aria-hidden="true" />
                            <span>Birth Time *</span>
                          </label>
                          <input
                            id="birthTime"
                            type="text"
                            required
                            value={form.birthTime}
                            onChange={(e) => handleFieldChange('birthTime', e.target.value)}
                            placeholder="e.g. 05:30 AM"
                            className="w-full px-3 py-2.5 rounded-md border border-[#C69A45]/55 bg-white text-sm text-[#382014] placeholder:text-[#8E735E] focus:outline-none focus:border-[#9A7228] focus:ring-2 focus:ring-[#C69A45]/45 transition-shadow"
                          />
                          {errors.birthTime && (
                            <p className="mt-1 text-xs text-[#8A1C2C]">{errors.birthTime}</p>
                          )}
                        </div>

                        <div>
                          <label
                            htmlFor="birthplace"
                            className="flex items-center gap-1.5 text-xs font-semibold text-[#382014] mb-1"
                          >
                            <MapPin className="w-3.5 h-3.5 text-[#8F6420]" aria-hidden="true" />
                            <span>Birthplace *</span>
                          </label>
                          <input
                            id="birthplace"
                            type="text"
                            required
                            value={form.birthplace}
                            onChange={(e) => handleFieldChange('birthplace', e.target.value)}
                            placeholder="City, State"
                            className="w-full px-3 py-2.5 rounded-md border border-[#C69A45]/55 bg-white text-sm text-[#382014] placeholder:text-[#8E735E] focus:outline-none focus:border-[#9A7228] focus:ring-2 focus:ring-[#C69A45]/45 transition-shadow"
                          />
                          {errors.birthplace && (
                            <p className="mt-1 text-xs text-[#8A1C2C]">{errors.birthplace}</p>
                          )}
                        </div>
                      </div>

                      {/* Question / Message */}
                      <div>
                        <label
                          htmlFor="message"
                          className="flex items-center gap-1.5 text-xs font-semibold text-[#382014] mb-1"
                        >
                          <MessageSquare className="w-3.5 h-3.5 text-[#8F6420]" aria-hidden="true" />
                          <span>Question / Message</span>
                        </label>
                        <textarea
                          id="message"
                          rows={3}
                          value={form.message}
                          onChange={(e) => handleFieldChange('message', e.target.value)}
                          placeholder="Briefly describe your question or the guidance you seek..."
                          className="w-full px-3 py-2.5 rounded-md border border-[#C69A45]/55 bg-white text-sm text-[#382014] placeholder:text-[#8E735E] focus:outline-none focus:border-[#9A7228] focus:ring-2 focus:ring-[#C69A45]/45 transition-shadow resize-y"
                        />
                      </div>

                      {/* Submit / Prepare WhatsApp Message */}
                      <button
                        type="submit"
                        className="group w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full btn-whatsapp text-sm font-semibold cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1C7239]"
                      >
                        <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                        <span>Prepare WhatsApp Consultation</span>
                        <ArrowRight className="w-4 h-4 shrink-0 arrow-glide" aria-hidden="true" />
                      </button>

                      {/* Prepared WhatsApp Confirmation Card (iframe-safe direct link) */}
                      <AnimatePresence>
                        {preparedMessage && (
                          <motion.div
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -6 }}
                            transition={{ duration: 0.28, ease: LUXURY_EASE }}
                            className="mt-3 p-3.5 rounded-lg bg-[#EDF7F0] border border-[#1F7A3E]/35 space-y-3"
                          >
                            <div className="flex items-start gap-2 text-[#165A2D]">
                              <CheckCircle2 className="w-4 h-4 mt-0.5 shrink-0" aria-hidden="true" />
                              <p className="text-xs font-semibold leading-snug">
                                Your consultation message is ready for{' '}
                                {siteConfig.contact.phoneDisplay}.
                              </p>
                            </div>

                            <pre className="text-[11px] leading-relaxed text-[#2C4735] bg-white/90 rounded-md p-2.5 border border-[#1F7A3E]/20 whitespace-pre-wrap font-sans max-h-40 overflow-y-auto">
                              {preparedMessage}
                            </pre>

                            <div className="flex flex-wrap items-center gap-2">
                              <a
                                href={whatsappHref}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="group flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-md btn-whatsapp text-xs font-semibold whitespace-nowrap"
                              >
                                <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                                <span>Send on WhatsApp</span>
                                <ArrowRight className="w-3.5 h-3.5 shrink-0 arrow-glide" aria-hidden="true" />
                              </a>

                              <button
                                type="button"
                                onClick={handleCopyMessage}
                                className="inline-flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-md border border-[#1F7A3E]/35 bg-white text-[#165A2D] hover:bg-[#E1F3E6] text-xs font-semibold transition-colors cursor-pointer"
                              >
                                {copied ? (
                                  <>
                                    <Check className="w-3.5 h-3.5" aria-hidden="true" />
                                    <span>Copied</span>
                                  </>
                                ) : (
                                  <>
                                    <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                                    <span>Copy</span>
                                  </>
                                )}
                              </button>
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>

                      <p className="flex items-center justify-center gap-1.5 text-[11px] text-[#6D4B34] pt-1">
                        <Lock className="w-3 h-3 shrink-0" aria-hidden="true" />
                        <span>Your details are kept strictly confidential.</span>
                      </p>
                    </div>
                  </form>
                </div>
              </OrnamentalCornerFrame>
            </div>
          </RevealBlock>
        </div>
      </section>

      {/* 3. WHY CONSULT SECTION */}
      <section className="py-14 lg:py-18 px-4 sm:px-6 lg:px-8 bg-cream-band border-t border-[#C69A45]/35">
        <div className="max-w-7xl mx-auto">
          <RevealBlock>
            <HeritageSectionDivider className="mb-8" />
            <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-[#430D1D] text-center mb-10">
              Why Consult Pt. Sunil Joshi Junnarkar?
            </h2>
          </RevealBlock>

          <StaggerGroup stagger={0.08} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {whyConsultPillars.map((pillar) => {
              const Icon = pillarIcons[pillar.icon];
              return (
                <StaggerItem key={pillar.title} className="h-full">
                  <div className="group heritage-card heritage-card-interactive flex items-start gap-3.5 p-5 rounded-xl bg-[#FFF4DF] h-full">
                    <span className="flex items-center justify-center w-10 h-10 rounded-full bg-[#F5E8CF] border border-[#C69A45]/60 text-[#9A7228] shrink-0 transition-all duration-300 group-hover:scale-110 group-hover:bg-[#430D1D] group-hover:text-[#E2C17A]">
                      <Icon className="w-5 h-5" aria-hidden="true" />
                    </span>
                    <div>
                      <h3 className="font-serif text-base font-semibold text-[#430D1D]">
                        {pillar.title}
                      </h3>
                      <p className="mt-1 text-xs sm:text-sm text-[#5C3D2B] leading-relaxed">
                        {pillar.detail}
                      </p>
                    </div>
                  </div>
                </StaggerItem>
              );
            })}
          </StaggerGroup>
        </div>
      </section>

      {/* SERVICE DETAIL MODAL */}
      <AnimatePresence>
        {activeServiceModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#1A040A]/82 backdrop-blur-sm"
            role="dialog"
            aria-modal="true"
            aria-label={activeServiceModal.title}
            onClick={() => setActiveServiceModal(null)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 10 }}
              transition={{ duration: 0.28, ease: LUXURY_EASE }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-xl max-h-[90vh] overflow-y-auto rounded-2xl bg-[#FFF4DF] text-[#382014] border-2 border-[#C69A45] shadow-2xl"
            >
              <div className="flex items-center justify-between gap-4 px-6 py-4 bg-[#430D1D] text-[#FFF4DF] border-b border-[#C69A45]/45">
                <h3 className="font-serif text-2xl font-semibold text-[#E2C17A]">
                  {activeServiceModal.title}
                </h3>
                <button
                  type="button"
                  onClick={() => setActiveServiceModal(null)}
                  aria-label="Close service details"
                  className="inline-flex items-center justify-center w-9 h-9 rounded-md border border-[#C69A45]/45 text-[#FFF4DF] hover:bg-[#5B1424] transition-colors cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="p-6 space-y-5">
                <div className="w-full max-w-xs mx-auto aspect-[16/10] rounded-xl overflow-hidden border border-[#C69A45]/50 bg-[#F6E8CC] shadow-sm">
                  {activeServiceModal.illustrationType === 'image' &&
                  activeServiceModal.serviceIllustration ? (
                    <ResilientImage
                      src={activeServiceModal.serviceIllustration}
                      alt={activeServiceModal.title}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <ServiceHeritageIllustration
                      type={
                        activeServiceModal.illustrationType === 'image'
                          ? 'planetary'
                          : activeServiceModal.illustrationType
                      }
                    />
                  )}
                </div>

                <p className="text-sm sm:text-base text-[#4B2F1E] leading-relaxed">
                  {activeServiceModal.detailedOverview}
                </p>

                <div>
                  <h4 className="font-serif text-lg font-semibold text-[#430D1D] mb-2.5">
                    What Is Studied in This Consultation
                  </h4>
                  <ul className="space-y-2">
                    {activeServiceModal.keyAspects.map((point) => (
                      <li key={point} className="flex items-start gap-2.5 text-sm text-[#4B2F1E]">
                        <CheckCircle2
                          className="w-4 h-4 text-[#9A7228] mt-0.5 shrink-0"
                          aria-hidden="true"
                        />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="p-4 rounded-xl bg-[#F5E8CF] border border-[#C69A45]/40">
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#8F6420]">
                    Ideal For
                  </p>
                  <p className="mt-1 text-sm text-[#382014]">{activeServiceModal.idealFor}</p>
                </div>

                <div className="flex flex-wrap items-center justify-end gap-3 pt-2">
                  <button
                    type="button"
                    onClick={() => setActiveServiceModal(null)}
                    className="px-4 py-2.5 rounded-lg border border-[#C69A45]/60 text-sm font-medium text-[#430D1D] hover:bg-[#F5E8CF] transition-colors cursor-pointer"
                  >
                    Close
                  </button>
                  <button
                    type="button"
                    onClick={() => selectServiceForBooking(activeServiceModal)}
                    className="group inline-flex items-center gap-2 px-5 py-2.5 rounded-lg text-sm font-semibold btn-gold cursor-pointer"
                  >
                    <MessageCircle className="w-4 h-4" aria-hidden="true" />
                    <span>Book {activeServiceModal.shortTitle}</span>
                    <ArrowRight className="w-4 h-4 arrow-glide" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
