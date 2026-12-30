import type { Metadata } from "next";
import Link from "next/link";
import { MenuExplorer } from "@/components/MenuExplorer";
import { CAFE_INFO } from "@/data/cafe-info";

export const metadata: Metadata = {
  title: "Menu",
  description:
    "Explore the verified 8-page menu of The Melbourne Roastery in Salt Lake, Kolkata: signature coffees, V60 pour-overs, cold brews, matcha, breakfast boards, salads, pasta, pizza, ramen and big plates.",
};

export default function MenuPage() {
  return (
    <div className="pt-20">
      <section className="surface-concrete border-b border-concrete-light py-14 lg:py-20">
        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-8 px-5 sm:px-8 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-terracotta">
              Printed Menu · INR
            </p>
            <h1 className="mt-2 font-display text-4xl font-normal tracking-[-0.025em] text-espresso-ink sm:text-6xl">
              Coffee, Kitchen &amp; Bake Bar.
            </h1>
            <p className="mt-4 text-base leading-relaxed text-muted-ink">
              Every item and price below comes directly from The Melbourne Roastery&apos;s
              published printed menu. Served daily from {CAFE_INFO.hours.short}.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link
              href="/reservation"
              className="bg-charcoal px-6 py-3 text-xs font-semibold uppercase tracking-[0.15em] text-plaster hover:bg-terracotta"
            >
              Reserve a Table
            </Link>
          </div>
        </div>
      </section>

      <MenuExplorer />
    </div>
  );
}
