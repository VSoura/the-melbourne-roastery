import type { Metadata } from "next";
import { OwnerConsole } from "@/components/OwnerConsole";

export const metadata: Metadata = {
  title: "Owner Desk — Reservations",
  description:
    "View, filter, confirm, cancel, and export table reservation requests and contact inquiries for The Melbourne Roastery.",
  robots: { index: false, follow: false },
};

export default function OwnerPage() {
  return (
    <div className="pt-20">
      <section className="surface-concrete border-b border-concrete-light py-14">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-terracotta">
            Staff &amp; Management View
          </p>
          <h1 className="mt-2 font-display text-3xl font-normal tracking-[-0.02em] text-espresso-ink sm:text-5xl">
            Owner Desk
          </h1>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted-ink">
            All reservations and inquiries saved by guests are stored locally in{" "}
            <code className="bg-plaster px-1.5 py-0.5 font-mono text-xs">data/reservations.json</code>{" "}
            and <code className="bg-plaster px-1.5 py-0.5 font-mono text-xs">data/inquiries.json</code>.
            For multi-instance production deployment, add authentication middleware and connect{" "}
            <code className="bg-plaster px-1.5 py-0.5 font-mono text-xs">
              src/lib/reservations-store.ts
            </code>{" "}
            to PostgreSQL, Supabase, or Firestore.
          </p>
        </div>
      </section>

      <section className="surface-plaster py-12 lg:py-16">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <OwnerConsole />
        </div>
      </section>
    </div>
  );
}
