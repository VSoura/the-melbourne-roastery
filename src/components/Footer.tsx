import Link from "next/link";
import { ArrowUpRight, MapPin, Phone, Clock } from "lucide-react";
import { BrandSeal } from "./BrandSeal";
import { CAFE_INFO, buildWhatsAppUrl } from "@/data/cafe-info";

function InstagramIcon({ className = "h-3.5 w-3.5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
    </svg>
  );
}

export function Footer() {
  const waHref = buildWhatsAppUrl(
    "Hello The Melbourne Roastery, I would like to check table availability at AK-30, Sector 2."
  );

  return (
    <footer className="bg-charcoal text-plaster">
      <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8 lg:py-20">
        <div className="grid grid-cols-1 gap-12 border-b border-plaster/15 pb-14 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <div className="flex items-center gap-4">
              <BrandSeal variant="light" size="md" />
              <div>
                <h2 className="font-display text-2xl font-normal tracking-[-0.015em] text-plaster">
                  The Melbourne Roastery
                </h2>
                <p className="mt-1 text-xs uppercase tracking-[0.18em] text-cane">
                  Sector 2 · Salt Lake · Kolkata
                </p>
              </div>
            </div>
            <p className="mt-6 max-w-md text-sm leading-relaxed text-plaster/75">
              A calm specialty coffee house and all-day kitchen founded by {CAFE_INFO.founder}.
              Warm honey teak, raw honed concrete, natural Salt Lake daylight, and honest food
              made for lingering.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link
                href="/reservation"
                className="bg-plaster px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.15em] text-espresso-ink transition-colors hover:bg-cane"
              >
                Reserve a Table
              </Link>
              <a
                href={waHref}
                target="_blank"
                rel="noopener noreferrer"
                className="border border-plaster/30 px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.15em] text-plaster transition-colors hover:border-plaster hover:bg-plaster/10"
              >
                WhatsApp
              </a>
            </div>
          </div>

          <div className="lg:col-span-2">
            <h3 className="text-[11px] font-semibold uppercase tracking-[0.2em] text-cane">
              Explore
            </h3>
            <ul className="mt-5 space-y-3 text-sm text-plaster/80">
              <li>
                <Link href="/" className="hover:text-plaster">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-plaster">
                  Our Story
                </Link>
              </li>
              <li>
                <Link href="/menu" className="hover:text-plaster">
                  Full Menu
                </Link>
              </li>
              <li>
                <Link href="/gallery" className="hover:text-plaster">
                  Gallery
                </Link>
              </li>
              <li>
                <Link href="/reservation" className="hover:text-plaster">
                  Reservations
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-plaster">
                  Contact &amp; Map
                </Link>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h3 className="text-[11px] font-semibold uppercase tracking-[0.2em] text-cane">
              Visit
            </h3>
            <ul className="mt-5 space-y-3.5 text-sm text-plaster/80">
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-terracotta" />
                <span>
                  {CAFE_INFO.address.line1}
                  <br />
                  {CAFE_INFO.address.line2}
                  <br />
                  {CAFE_INFO.address.postal}
                </span>
              </li>
              <li className="flex items-center gap-2.5">
                <Clock className="h-4 w-4 shrink-0 text-terracotta" />
                <span>{CAFE_INFO.hours.summary}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 shrink-0 text-terracotta" />
                <a href={CAFE_INFO.contact.phoneHref} className="hover:text-plaster tabular-price">
                  {CAFE_INFO.contact.phoneDisplay}
                </a>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-2">
            <h3 className="text-[11px] font-semibold uppercase tracking-[0.2em] text-cane">
              Links
            </h3>
            <ul className="mt-5 space-y-3 text-sm text-plaster/80">
              <li>
                <a
                  href={CAFE_INFO.links.googleMapsShare}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 hover:text-plaster"
                >
                  Google Maps <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </li>
              <li>
                <a
                  href={CAFE_INFO.links.instagramFamily}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 hover:text-plaster"
                >
                  <InstagramIcon className="h-3.5 w-3.5" />
                  <span>Family IG</span>
                </a>
                <p className="mt-0.5 text-[11px] text-plaster/50">
                  {CAFE_INFO.links.instagramFamilyHandle}
                </p>
              </li>
              <li>
                <a
                  href={CAFE_INFO.links.indulgeArticle}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 hover:text-plaster"
                >
                  Indulge Press <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </li>
              <li>
                <a
                  href={CAFE_INFO.links.districtListing}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 hover:text-plaster"
                >
                  District <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="flex flex-col items-start justify-between gap-4 pt-8 text-xs text-plaster/55 sm:flex-row sm:items-center">
          <p>
            © {new Date().getFullYear()} The Melbourne Roastery, Salt Lake, Kolkata. Built from
            verified café research &amp; printed menu records.
          </p>
          <div className="flex items-center gap-5">
            <Link
              href="/owner"
              className="uppercase tracking-[0.14em] text-plaster/70 transition-colors hover:text-cane"
            >
              Owner Desk
            </Link>
            <span className="font-mono">{CAFE_INFO.address.coordinatesLabel}</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
