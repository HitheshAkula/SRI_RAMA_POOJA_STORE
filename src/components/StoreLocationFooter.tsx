import React, { memo, useEffect, useRef, useState } from 'react';
import {
  Clock,
  ExternalLink,
  MapPin,
  MessageCircle,
  Navigation,
  Phone,
} from 'lucide-react';
import { CATEGORIES, STORE_INFO } from '../data/products';
import { useStore } from '../context/StoreContext';
import {
  HeritageSectionHeading,
  LotusLineArt,
  MandalaCorner,
  OrnamentalCardFrame,
} from './HeritageGraphics';

export const StoreLocationFooter: React.FC = memo(() => {
  const { navigateToCatalogWithCategory } = useStore();
  const mapContainerRef = useRef<HTMLDivElement>(null);
  const [mapShouldLoad, setMapShouldLoad] = useState(false);

  useEffect(() => {
    const el = mapContainerRef.current;
    if (!el || mapShouldLoad) return;
    if (typeof IntersectionObserver === 'undefined') {
      setMapShouldLoad(true);
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setMapShouldLoad(true);
          observer.disconnect();
        }
      },
      { rootMargin: '350px' }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [mapShouldLoad]);

  const whatsappDirectUrl = `https://wa.me/${STORE_INFO.phoneRaw}?text=${encodeURIComponent(
    'Namaste Sri Rama Pooja Store! I would like to inquire / place a quick pooja essentials order.'
  )}`;

  return (
    <>
      {/* Dedicated Visit Our Sacred Store Section */}
      <section id="visit-store" className="relative z-10 py-10 sm:py-14">
        <div className="max-w-[1160px] mx-auto px-4 sm:px-6">
          <HeritageSectionHeading
            title="Visit Our Heritage Store"
            subtitle="Experience pure sandalwood, test our resonant Kumbakonam temple bells, or pick up same-day Vratam kits in Vijayawada."
          />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
            {/* Store Information Card */}
            <div className="lg:col-span-5">
              <OrnamentalCardFrame className="h-full hover:transform-none">
                <div className="p-6 flex flex-col justify-between h-full space-y-6">
                  <div className="space-y-5">
                    <div className="pb-4 border-b border-[var(--color-border)]/70">
                      <h3 className="brand-logo text-xl text-[var(--color-primary-dark)] tracking-[0.06em]">
                        {STORE_INFO.name}
                      </h3>
                      <p className="text-[13px] text-[var(--color-text-muted)] mt-1">
                        Traditional South Indian Pooja &amp; Spiritual Essentials
                      </p>
                    </div>

                    {/* Address */}
                    <div className="flex items-start gap-3">
                      <div className="w-8 h-8 rounded-[4px] bg-[var(--color-background)] border border-[var(--color-border)] flex items-center justify-center text-[var(--color-primary-dark)] shrink-0 mt-0.5">
                        <MapPin className="w-4 h-4" strokeWidth={1.6} />
                      </div>
                      <div>
                        <p className="text-[11px] uppercase tracking-[0.08em] text-[var(--color-heading)] font-semibold">
                          Store Address
                        </p>
                        <p className="text-[13.5px] text-[var(--color-text)] leading-relaxed mt-1">
                          {STORE_INFO.address}
                        </p>
                      </div>
                    </div>

                    {/* Phone / WhatsApp */}
                    <div className="flex items-start gap-3">
                      <div className="w-8 h-8 rounded-[4px] bg-[var(--color-background)] border border-[var(--color-border)] flex items-center justify-center text-[var(--color-primary-dark)] shrink-0 mt-0.5">
                        <Phone className="w-4 h-4" strokeWidth={1.6} />
                      </div>
                      <div>
                        <p className="text-[11px] uppercase tracking-[0.08em] text-[var(--color-heading)] font-semibold">
                          Phone / WhatsApp Order Support
                        </p>
                        <a
                          href={`tel:${STORE_INFO.phoneDisplay.replace(/\s+/g, '')}`}
                          className="text-[15px] font-bold text-[var(--color-heading)] hover:text-[var(--color-accent)] transition-colors inline-block mt-0.5"
                        >
                          {STORE_INFO.phoneDisplay}
                        </a>
                        <p className="text-[12px] text-[var(--color-text-muted)] mt-0.5">
                          Call or WhatsApp for custom Purohit Vratam lists &amp; same-day Vijayawada dispatch.
                        </p>
                      </div>
                    </div>

                    {/* Store Hours */}
                    <div className="flex items-start gap-3">
                      <div className="w-8 h-8 rounded-[4px] bg-[var(--color-background)] border border-[var(--color-border)] flex items-center justify-center text-[var(--color-primary-dark)] shrink-0 mt-0.5">
                        <Clock className="w-4 h-4" strokeWidth={1.6} />
                      </div>
                      <div>
                        <p className="text-[11px] uppercase tracking-[0.08em] text-[var(--color-heading)] font-semibold">
                          Store Hours
                        </p>
                        <p className="text-[13.5px] text-[var(--color-text)] mt-1">
                          {STORE_INFO.hoursWeekday}
                        </p>
                        <p className="text-[13.5px] text-[var(--color-accent)] font-medium mt-0.5">
                          {STORE_INFO.hoursSunday}
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Action Buttons */}
                  <div className="pt-4 border-t border-[var(--color-border)]/70 flex flex-col sm:flex-row gap-2.5">
                    <a
                      href={STORE_INFO.mapsShareUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-primary flex-1 inline-flex items-center justify-center gap-2 text-[12.5px] uppercase"
                    >
                      <Navigation className="w-3.5 h-3.5" />
                      <span>Open in Google Maps / Get Directions</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>

                    <a
                      href={whatsappDirectUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-secondary inline-flex items-center justify-center gap-2 text-[12.5px]"
                    >
                      <MessageCircle className="w-4 h-4 text-[#5E6D4E]" />
                      <span>WhatsApp</span>
                    </a>
                  </div>
                </div>
              </OrnamentalCardFrame>
            </div>

            {/* Interactive Google Map Embed with Warm Antique Gold Frame */}
            <div className="lg:col-span-7 flex flex-col">
              <OrnamentalCardFrame className="flex-1 hover:transform-none">
                <div className="flex items-center justify-between px-4 py-2.5 text-[12px] text-[var(--color-heading)] bg-[var(--color-background)] border-b border-[var(--color-border)]">
                  <span className="flex items-center gap-2 font-medium">
                    <MapPin className="w-3.5 h-3.5 text-[var(--color-accent)]" />
                    <span>Rajan Killi Shop Center, Nageswara Rao Pantulu Rd, Satyanarayanapuram</span>
                  </span>
                  <a
                    href={STORE_INFO.mapsShareUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hidden sm:inline-flex items-center gap-1 text-[11px] uppercase tracking-wider text-[var(--color-accent)] hover:underline shrink-0"
                  >
                    <span>Directions</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                </div>
                <div
                  ref={mapContainerRef}
                  className="relative flex-1 min-h-[340px] lg:min-h-[390px] overflow-hidden bg-[var(--color-background)]"
                >
                  {mapShouldLoad ? (
                    <iframe
                      title="Sri Rama Pooja Store Location Map - Satyanarayanapuram, Vijayawada"
                      src={STORE_INFO.mapsEmbedUrl}
                      loading="lazy"
                      referrerPolicy="no-referrer-when-downgrade"
                      className="w-full h-full min-h-[340px] lg:min-h-[390px] border-0 sepia-[0.12] contrast-[0.98]"
                      allowFullScreen
                    />
                  ) : (
                    <div className="w-full h-full min-h-[340px] lg:min-h-[390px] flex flex-col items-center justify-center p-6 text-center text-[var(--color-text-muted)] text-xs">
                      <MapPin className="w-6 h-6 text-[var(--color-primary)] mb-2" />
                      <span>Loading Satyanarayanapuram, Vijayawada map...</span>
                    </div>
                  )}
                </div>
              </OrnamentalCardFrame>
            </div>
          </div>
        </div>
      </section>

      {/* Heritage Footer */}
      <footer className="relative z-10 overflow-hidden bg-[#EDE6D3] text-[var(--color-text)] border-t border-[var(--color-border)] mt-6">
        <LotusLineArt className="w-36 h-44 -bottom-4 -left-4 absolute opacity-30 hidden lg:block" />
        <MandalaCorner className="w-44 h-44 -bottom-16 -right-16 absolute opacity-25 hidden lg:block" />

        <div className="relative max-w-[1160px] mx-auto px-4 sm:px-6 py-12">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div className="md:col-span-2 space-y-3">
              <span className="brand-logo block text-xl tracking-[0.08em] uppercase text-[var(--color-primary-dark)]">
                SRI RAMA POOJA STORE
              </span>
              <p className="text-[13.5px] text-[var(--color-text-muted)] leading-relaxed max-w-md">
                Serving devotees across Vijayawada and Andhra Pradesh with pure Panchaloha &amp; brass idols, Kumbakonam lamps, natural tree camphor, organic Kumkum-Pasupu, and authentic Vedic Vratam kits.
              </p>
              <p className="text-[12.5px] text-[var(--color-heading)]">
                {STORE_INFO.address}
              </p>
            </div>

            <div>
              <h4 className="font-brand text-[12px] uppercase tracking-[0.14em] text-[var(--color-heading)] mb-3">
                Sacred Collections
              </h4>
              <ul className="space-y-2 text-[13px]">
                {CATEGORIES.map((cat) => (
                  <li key={cat.id}>
                    <button
                      type="button"
                      onClick={() => navigateToCatalogWithCategory(cat.id)}
                      className="text-[var(--color-text-muted)] hover:text-[var(--color-heading)] transition-colors text-left cursor-pointer"
                    >
                      {cat.name}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="font-brand text-[12px] uppercase tracking-[0.14em] text-[var(--color-heading)] mb-3">
                Devotee Care &amp; Hours
              </h4>
              <ul className="space-y-2 text-[13px] text-[var(--color-text-muted)]">
                <li>Phone / WhatsApp: {STORE_INFO.phoneDisplay}</li>
                <li>{STORE_INFO.hoursWeekday}</li>
                <li>{STORE_INFO.hoursSunday}</li>
                <li className="pt-1">
                  <a
                    href={STORE_INFO.mapsShareUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-[var(--color-accent)] hover:underline font-medium"
                  >
                    <span>Open in Google Maps</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div className="mt-10 pt-6 border-t border-[var(--color-border)] flex flex-col sm:flex-row items-center justify-between gap-3 text-[12px] text-[var(--color-text-muted)]">
            <p>© {new Date().getFullYear()} Sri Rama Pooja Store, Vijayawada. Subham Bhavatu.</p>
            <p>100% Pure &amp; Authentic Pooja Essentials • Satyanarayanapuram, AP 520011</p>
          </div>
        </div>
      </footer>

      {/* Floating Heritage Sage-Gold WhatsApp Quick-Order Button */}
      <a
        href={whatsappDirectUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="WhatsApp Quick Order Support +91 92992 07650"
        className="fixed bottom-5 right-5 z-40 flex items-center gap-2.5 px-4 py-2.5 rounded-[4px] bg-[#5E6D4E] border border-[var(--color-primary)] text-[var(--color-white)] shadow-[0_8px_22px_-6px_rgba(41,39,31,0.35)] hover:bg-[#4F5D41] transition-colors"
      >
        <MessageCircle className="w-4 h-4 text-[var(--color-white)]" />
        <div className="text-left leading-tight">
          <div className="text-[10px] uppercase tracking-wider opacity-90">
            WhatsApp Order
          </div>
          <div className="text-[12px] font-semibold">{STORE_INFO.phoneDisplay}</div>
        </div>
      </a>
    </>
  );
});
