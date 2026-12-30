import type { Metadata } from "next";
import Link from "next/link";
import { Clock, MapPin, Phone, PawPrint, Info } from "lucide-react";
import { ReservationForm } from "@/components/ReservationForm";
import { CAFE_INFO } from "@/data/cafe-info";

export const metadata: Metadata = {
  title: "Reserve a Table",
  description:
    "Request a table at The Melbourne Roastery, AK-30 Sector 2, Salt Lake, Kolkata. Open daily 9 AM to 11 PM, pet-friendly seating, WhatsApp confirmation available.",
};

export default function ReservationPage() {
  return (
    <div className="pt-20">
      <section className="surface-concrete border-b border-concrete-light py-14 lg:py-20">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-terracotta">
            Table Reservations
          </p>
          <h1 className="mt-2 font-display text-4xl font-normal tracking-[-0.025em] text-espresso-ink sm:text-6xl">
            Save a quiet corner.
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-muted-ink">
            Submit your preferred date, seating time and party size. Every request is saved to our
            server log with a booking reference and marked <em>Pending Confirmation</em> until our
            team at AK-30 confirms real-time table availability.
          </p>
        </div>
      </section>

      <section className="surface-plaster py-14 lg:py-20">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-12 px-5 sm:px-8 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <ReservationForm />
          </div>

          <aside className="space-y-8 lg:col-span-5">
            <figure className="overflow-hidden border border-concrete-light bg-linen">
              <div className="aspect-[16/10] overflow-hidden">
                <img
                  src="/images/verified/ambience-rattan-windows.jpg"
                  alt="Teak and cane seating table next to tall sunlit windows at The Melbourne Roastery"
                  className="h-full w-full object-cover"
                />
              </div>
              <figcaption className="px-4 py-2.5 text-xs text-muted-ink">
                Sunlit window table — mention your seating preference in Special Requests.
              </figcaption>
            </figure>

            <div className="border border-concrete-light bg-linen p-6 sm:p-7">
              <h2 className="font-display text-2xl font-medium text-espresso-ink">
                Before You Visit
              </h2>
              <ul className="mt-5 space-y-4 text-sm text-charcoal">
                <li className="flex items-start gap-3">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-terracotta" />
                  <span>{CAFE_INFO.address.full}</span>
                </li>
                <li className="flex items-start gap-3">
                  <Clock className="mt-0.5 h-4 w-4 shrink-0 text-terracotta" />
                  <span>
                    {CAFE_INFO.hours.summary}
                    <br />
                    <span className="text-xs text-muted-ink">{CAFE_INFO.hours.note}</span>
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <Phone className="mt-0.5 h-4 w-4 shrink-0 text-terracotta" />
                  <span>
                    <a
                      href={CAFE_INFO.contact.phoneHref}
                      className="tabular-price font-medium hover:text-terracotta"
                    >
                      {CAFE_INFO.contact.phoneDisplay}
                    </a>
                    <br />
                    <span className="text-xs text-muted-ink">
                      Listed primary café phone &amp; WhatsApp
                    </span>
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <PawPrint className="mt-0.5 h-4 w-4 shrink-0 text-botanical" />
                  <span>
                    Pet-friendly indoors — let us know if you&apos;re bringing a companion so we
                    can keep a comfortable corner table ready.
                  </span>
                </li>
              </ul>

              <div className="mt-6 flex items-start gap-2.5 border-t border-concrete-light pt-5 text-xs leading-relaxed text-muted-ink">
                <Info className="mt-0.5 h-4 w-4 shrink-0 text-concrete-dark" />
                <p>
                  Staff can review and update all saved booking requests in the{" "}
                  <Link href="/owner" className="underline hover:text-charcoal">
                    Owner Desk
                  </Link>
                  .
                </p>
              </div>
            </div>
          </aside>
        </div>
      </section>
    </div>
  );
}
