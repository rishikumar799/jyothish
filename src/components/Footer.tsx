import { Link } from 'react-router-dom';
import { ArrowUp, Phone, Mail, MapPin } from 'lucide-react';
import { siteConfig } from '../config/siteConfig';
import { JyotishCrestLogo, MandalaWatermark } from './HeritageOrnaments';
import { RevealBlock, StaggerGroup, StaggerItem } from './MotionPrimitives';

export function Footer() {
  const year = new Date().getFullYear();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative overflow-hidden bg-[#2A0712] text-[#FFF4DF] border-t border-[#C69A45]/45">
      {/* Subtle top gold sheen accent */}
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#E2C17A]/70 to-transparent"
        aria-hidden="true"
      />

      {/* Slowly rotating subtle architectural mandalas */}
      <MandalaWatermark className="pointer-events-none absolute -left-24 -bottom-24 w-72 h-72 opacity-14 animate-mandala-slow" />
      <MandalaWatermark className="pointer-events-none absolute -right-24 -top-24 w-72 h-72 opacity-14 animate-mandala-reverse" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-14">
        {/* Top "Get in Touch" strip */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center pb-10 border-b border-[#C69A45]/25">
          <RevealBlock className="lg:col-span-4">
            <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-[#E2C17A]">
              Get in Touch
            </h2>
            <p className="mt-2 text-sm text-[#FFF4DF]/80 leading-relaxed max-w-sm">
              For personal consultations, Kundli enquiries, Vastu guidance, or archival references,
              feel free to reach out directly.
            </p>
          </RevealBlock>

          <StaggerGroup
            stagger={0.08}
            className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-5"
          >
            <StaggerItem>
              <a
                href={`tel:${siteConfig.contact.phoneDisplay.replace(/\s+/g, '')}`}
                className="group flex items-start gap-3.5 p-4 rounded-xl border border-[#C69A45]/28 bg-[#430D1D]/55 hover:bg-[#521224]/70 hover:border-[#E2C17A]/65 hover:-translate-y-0.5 transition-all duration-200 h-full focus-visible:outline-2 focus-visible:outline-[#E2C17A]"
              >
                <span className="flex items-center justify-center w-10 h-10 rounded-full border border-[#C69A45]/55 bg-[#2B0712]/50 text-[#E2C17A] shrink-0 transition-transform duration-300 group-hover:scale-110 group-hover:border-[#E2C17A]">
                  <Phone className="w-4 h-4" aria-hidden="true" />
                </span>
                <div className="min-w-0">
                  <span className="block text-xs text-[#E2C17A]/80">Phone &amp; WhatsApp</span>
                  <span className="block mt-0.5 text-sm font-medium text-[#FFF4DF] group-hover:text-[#E2C17A] transition-colors tabular-nums">
                    {siteConfig.contact.phoneDisplay}
                  </span>
                </div>
              </a>
            </StaggerItem>

            <StaggerItem>
              <a
                href={`mailto:${siteConfig.contact.email}`}
                className="group flex items-start gap-3.5 p-4 rounded-xl border border-[#C69A45]/28 bg-[#430D1D]/55 hover:bg-[#521224]/70 hover:border-[#E2C17A]/65 hover:-translate-y-0.5 transition-all duration-200 h-full focus-visible:outline-2 focus-visible:outline-[#E2C17A]"
              >
                <span className="flex items-center justify-center w-10 h-10 rounded-full border border-[#C69A45]/55 bg-[#2B0712]/50 text-[#E2C17A] shrink-0 transition-transform duration-300 group-hover:scale-110 group-hover:border-[#E2C17A]">
                  <Mail className="w-4 h-4" aria-hidden="true" />
                </span>
                <div className="min-w-0">
                  <span className="block text-xs text-[#E2C17A]/80">Email</span>
                  <span className="block mt-0.5 text-sm font-medium text-[#FFF4DF] group-hover:text-[#E2C17A] transition-colors break-all">
                    {siteConfig.contact.email}
                  </span>
                </div>
              </a>
            </StaggerItem>

            <StaggerItem>
              <div className="group flex items-start gap-3.5 p-4 rounded-xl border border-[#C69A45]/28 bg-[#430D1D]/55 hover:border-[#C69A45]/50 transition-colors h-full">
                <span className="flex items-center justify-center w-10 h-10 rounded-full border border-[#C69A45]/55 bg-[#2B0712]/50 text-[#E2C17A] shrink-0 transition-transform duration-300 group-hover:scale-105">
                  <MapPin className="w-4 h-4" aria-hidden="true" />
                </span>
                <div className="min-w-0">
                  <span className="block text-xs text-[#E2C17A]/80">Location</span>
                  <span className="block mt-0.5 text-sm font-medium text-[#FFF4DF]">
                    {siteConfig.contact.address}
                  </span>
                </div>
              </div>
            </StaggerItem>
          </StaggerGroup>
        </div>

        {/* Bottom brand, links & Back-to-Top row */}
        <RevealBlock delay={0.08} y={14}>
          <div className="pt-8 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
            <Link to="/" className="group flex items-center gap-3">
              <JyotishCrestLogo className="w-9 h-9 shrink-0 transition-transform duration-500 group-hover:rotate-12" />
              <div>
                <p className="font-serif text-base font-semibold text-[#FFF4DF] group-hover:text-[#E2C17A] transition-colors">
                  {siteConfig.brandName}
                </p>
                <p className="text-xs text-[#FFF4DF]/70">{siteConfig.designation}</p>
              </div>
            </Link>

            <nav
              aria-label="Footer Navigation"
              className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-[#FFF4DF]/80"
            >
              {[
                { to: '/', label: 'Home' },
                { to: '/about', label: 'About & Legacy' },
                { to: '/services', label: 'Services & Consultation' },
                { to: '/predictions', label: 'Predictions & Press' },
              ].map((link) => (
                <Link
                  key={link.to}
                  to={link.to}
                  className="relative py-0.5 hover:text-[#E2C17A] transition-colors after:content-[''] after:absolute after:left-0 after:right-0 after:bottom-0 after:h-px after:bg-[#C69A45] after:scale-x-0 hover:after:scale-x-100 after:origin-left after:transition-transform after:duration-200"
                >
                  {link.label}
                </Link>
              ))}
            </nav>

            <div className="flex flex-wrap items-center gap-4 w-full lg:w-auto justify-between lg:justify-end">
              <p className="text-xs text-[#FFF4DF]/65">
                &copy; {year} {siteConfig.brandName}. All rights reserved.
              </p>

              <button
                type="button"
                onClick={scrollToTop}
                aria-label="Back to top"
                className="group inline-flex items-center gap-2 px-3.5 py-2 rounded-lg border border-[#C69A45]/45 bg-[#430D1D]/70 hover:bg-[#5B1424] hover:border-[#E2C17A] text-xs font-medium text-[#E2C17A] transition-all duration-200 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#E2C17A]"
              >
                <span>Back to Top</span>
                <ArrowUp
                  className="w-3.5 h-3.5 transition-transform duration-200 group-hover:-translate-y-0.5"
                  aria-hidden="true"
                />
              </button>
            </div>
          </div>
        </RevealBlock>
      </div>
    </footer>
  );
}
