import type { Metadata } from "next";
import { ArrowUpRight, Clock, MapPin, MessageCircle, Phone } from "lucide-react";
import { ContactForm } from "@/components/ContactForm";
import { CAFE_INFO, buildWhatsAppUrl } from "@/data/cafe-info";

function InstagramIcon({ className = "h-4 w-4 shrink-0 text-terracotta" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
    </svg>
  );
}

export const metadata: Metadata = {
  title: "Contact & Location",
  description:
    "Visit The Melbourne Roastery at AK-30, Sector 2, Salt Lake (Bidhannagar), Kolkata. Address, Google Maps directions, opening hours, phone, WhatsApp, and contact form.",
};

export default function ContactPage() {
  const waHref = buildWhatsAppUrl(
    "Hello The Melbourne Roastery, I have a quick question about AK-30, Sector 2."
  );

  return (
    <div className="pt-20">
      <section className="surface-concrete border-b border-concrete-light py-14 lg:py-20">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-terracotta">
            Visit &amp; Reach Out
          </p>
          <h1 className="mt-2 font-display text-4xl font-normal tracking-[-0.025em] text-espresso-ink sm:text-6xl">
            AK-30, Sector 2, Salt Lake.
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-muted-ink">
            Tucked into the leafy grid of AK Block in Bidhannagar, Kolkata — open every day for
            morning pour-overs, all-day breakfast, calm solo work, and evening plates.
          </p>
        </div>
      </section>

      <section className="surface-plaster py-14 lg:py-20">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            {/* Verified Details */}
            <div className="space-y-6 lg:col-span-5">
              <div className="border border-concrete-light bg-linen p-7">
                <h2 className="font-display text-2xl font-medium text-espresso-ink">
                  Verified Details
                </h2>

                <dl className="mt-6 space-y-5 text-sm">
                  <div className="flex items-start gap-3">
                    <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-terracotta" />
                    <div>
                      <dt className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted-ink">
                        Address
                      </dt>
                      <dd className="mt-1 leading-relaxed text-espresso-ink">
                        {CAFE_INFO.address.line1}
                        <br />
                        {CAFE_INFO.address.line2}
                        <br />
                        {CAFE_INFO.address.postal}
                      </dd>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Clock className="mt-0.5 h-4 w-4 shrink-0 text-terracotta" />
                    <div>
                      <dt className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted-ink">
                        Opening Hours
                      </dt>
                      <dd className="mt-1 text-espresso-ink">
                        {CAFE_INFO.hours.schedule[0].day}:{" "}
                        <strong>{CAFE_INFO.hours.schedule[0].time}</strong>
                      </dd>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Phone className="mt-0.5 h-4 w-4 shrink-0 text-terracotta" />
                    <div>
                      <dt className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted-ink">
                        Telephone
                      </dt>
                      <dd className="mt-1 space-y-1">
                        <a
                          href={CAFE_INFO.contact.phoneHref}
                          className="tabular-price block font-medium text-espresso-ink hover:text-terracotta"
                        >
                          {CAFE_INFO.contact.phoneDisplay}
                        </a>
                        <p className="text-xs text-muted-ink">
                          Alternate directory listing: {CAFE_INFO.contact.altPhoneDisplay} (
                          {CAFE_INFO.contact.altPhoneSource})
                        </p>
                      </dd>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <InstagramIcon className="mt-0.5 h-4 w-4 shrink-0 text-terracotta" />
                    <div>
                      <dt className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted-ink">
                        Social (Family Brand)
                      </dt>
                      <dd className="mt-1">
                        <a
                          href={CAFE_INFO.links.instagramFamily}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 font-medium text-espresso-ink hover:text-terracotta"
                        >
                          {CAFE_INFO.links.instagramFamilyHandle}
                          <ArrowUpRight className="h-3.5 w-3.5" />
                        </a>
                        <p className="mt-0.5 text-xs text-muted-ink">
                          The Melbourne Café family account (verified via Curly Tales). No separate
                          Facebook page or email address was publicly verified.
                        </p>
                      </dd>
                    </div>
                  </div>
                </dl>

                <div className="mt-7 flex flex-wrap gap-3 border-t border-concrete-light pt-6">
                  <a
                    href={CAFE_INFO.links.googleMapsDirections}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 bg-charcoal px-5 py-3 text-xs font-semibold uppercase tracking-[0.14em] text-plaster hover:bg-terracotta"
                  >
                    Directions
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                  <a
                    href={waHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 border border-botanical px-5 py-3 text-xs font-semibold uppercase tracking-[0.14em] text-botanical hover:bg-botanical hover:text-linen"
                  >
                    <MessageCircle className="h-4 w-4" />
                    WhatsApp
                  </a>
                  <a
                    href={CAFE_INFO.links.googleMapsShare}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 border border-concrete-dark px-5 py-3 text-xs font-semibold uppercase tracking-[0.14em] text-charcoal hover:bg-plaster-deep"
                  >
                    Google Maps
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                </div>
              </div>
            </div>

            {/* Embedded Map */}
            <div className="flex flex-col gap-8 lg:col-span-7">
              <div className="relative overflow-hidden border border-concrete-light bg-plaster-deep">
                <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center px-6 text-center text-muted-ink">
                  <MapPin className="h-7 w-7 text-terracotta" />
                  <p className="mt-2 font-display text-xl text-espresso-ink">
                    The Melbourne Roastery
                  </p>
                  <p className="mt-1 text-xs">
                    {CAFE_INFO.address.line1}, {CAFE_INFO.address.line2} · {CAFE_INFO.address.coordinatesLabel}
                  </p>
                </div>
                <iframe
                  title="Map showing The Melbourne Roastery at AK-30, Sector 2, Salt Lake, Kolkata"
                  src={CAFE_INFO.links.googleMapsEmbed}
                  className="relative z-10 h-[360px] w-full border-0 sm:h-[420px]"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  allowFullScreen
                />
              </div>

              <ContactForm />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
