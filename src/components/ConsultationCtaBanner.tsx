import { ArrowRight, Calendar, MessageCircle, Phone } from 'lucide-react';
import { Link } from 'react-router-dom';
import { buildWhatsAppUrl, siteConfig } from '../config/siteConfig';
import { OrnamentalCornerFrame, RevealBlock } from './MotionPrimitives';

export function ConsultationCtaBanner({
  heading = 'Book a Consultation Today',
  subtext = 'Get personalised Vedic guidance for your life, career, marriage, business, Vastu, and family matters.',
}: {
  heading?: string;
  subtext?: string;
}) {
  const quickWhatsAppUrl = buildWhatsAppUrl(
    `Namaste Pt. Sunil Joshi Junnarkar Ji, I would like to book a personal Vedic astrology consultation.`
  );

  return (
    <section className="py-10 sm:py-14 px-4 sm:px-6 lg:px-8 bg-[#F5E8CF] border-t border-[#C69A45]/35">
      <RevealBlock className="max-w-7xl mx-auto">
        <OrnamentalCornerFrame>
          <div className="rounded-xl bg-[#FFF4DF] border border-[#C69A45]/55 shadow-[0_10px_28px_-12px_rgba(67,13,29,0.14)] px-6 py-7 sm:px-9 lg:px-11 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
            <div className="flex items-start sm:items-center gap-4 sm:gap-5">
              <div className="flex items-center justify-center w-12 h-12 rounded-lg bg-[#F5E8CF] border border-[#C69A45]/55 text-[#9A7228] shrink-0 shadow-inner">
                <Calendar className="w-6 h-6" aria-hidden="true" />
              </div>
              <div>
                <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-[#430D1D]">
                  {heading}
                </h2>
                <p className="mt-1 text-sm sm:text-base text-[#5C3D2B] max-w-xl">{subtext}</p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3 w-full lg:w-auto">
              <a
                href={quickWhatsAppUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center justify-center gap-2 px-5 py-3 rounded-lg text-sm font-semibold btn-gold whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#430D1D]"
              >
                <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>Consult on WhatsApp</span>
                <ArrowRight className="w-4 h-4 shrink-0 arrow-glide" aria-hidden="true" />
              </a>

              <Link
                to="/services#consultation-form"
                className="group inline-flex items-center justify-center gap-2 px-5 py-3 rounded-lg text-sm font-semibold btn-burgundy whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#430D1D]"
              >
                <span>Fill Booking Form</span>
                <ArrowRight className="w-3.5 h-3.5 shrink-0 arrow-glide" aria-hidden="true" />
              </Link>

              <a
                href={`tel:${siteConfig.contact.phoneDisplay.replace(/\s+/g, '')}`}
                className="group inline-flex items-center justify-center gap-2 px-4 py-3 rounded-lg text-sm font-medium border border-[#C69A45]/60 text-[#382014] bg-[#FBF2DF] hover:bg-[#F5E8CF] hover:border-[#C69A45] transition-all duration-200 whitespace-nowrap shrink-0 tabular-nums focus-visible:outline-2 focus-visible:outline-[#430D1D]"
              >
                <Phone
                  className="w-4 h-4 text-[#9A7228] shrink-0 transition-transform duration-200 group-hover:rotate-12"
                  aria-hidden="true"
                />
                <span>{siteConfig.contact.phoneDisplay}</span>
              </a>
            </div>
          </div>
        </OrnamentalCornerFrame>
      </RevealBlock>
    </section>
  );
}
