import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { Reveal } from "@/components/Reveal";
import { CoffeeBranchMotif } from "@/components/CoffeeBranchMotif";
import { CAFE_INFO } from "@/data/cafe-info";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "The story behind The Melbourne Roastery in Salt Lake, Kolkata — founded by Sreyoshi Pal around mindful brewing, honest food, and warm minimalist interiors.",
};

const MATERIAL_PALETTE = [
  {
    name: "Chalk Plaster Walls",
    hex: "#F4EFE6",
    note: "Calm off-white limewash surfaces that catch soft Sector 2 daylight without visual noise.",
  },
  {
    name: "Raw Honed Concrete",
    hex: "#8B8378",
    note: "The monolithic pour-over island and mottled terrazzo floor anchoring the bar.",
  },
  {
    name: "Warm Honey Teak",
    hex: "#9A6335",
    note: "Solid wooden tables, double-casement windows, live-edge bench and bookshelves.",
  },
  {
    name: "Kiln Terracotta Brick",
    hex: "#A65134",
    note: "Exposed warm brick behind the espresso machine and daily bake counter.",
  },
];

export default function AboutPage() {
  return (
    <div className="pt-20">
      {/* Page Header */}
      <section className="surface-concrete border-b border-concrete-light py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="max-w-3xl">
            <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-terracotta">
              Our Story &amp; Concept
            </p>
            <h1 className="mt-3 font-display text-4xl font-normal leading-[1.08] tracking-[-0.025em] text-espresso-ink sm:text-6xl">
              An evolution in honest brewing and quiet hospitality.
            </h1>
            <p className="mt-6 text-base leading-relaxed text-muted-ink sm:text-lg">
              Founded by <strong className="font-semibold text-charcoal">{CAFE_INFO.founder}</strong>,
              The Melbourne Roastery in AK-30, Sector 2, grew organically from The Melbourne Café
              family across Jodhpur Park and Salt Lake — shaped around a simple observation: people
              don&apos;t come just for coffee; they come for a calm place to slow down.
            </p>
          </div>
        </div>
      </section>

      {/* Story Split */}
      <section className="surface-plaster py-20 lg:py-28">
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-5 sm:px-8 lg:grid-cols-12 lg:gap-16">
          <Reveal className="lg:col-span-6">
            <figure className="overflow-hidden border border-concrete-light bg-linen">
              <div className="aspect-[16/10] overflow-hidden">
                <img
                  src="/images/verified/ambience-evening-nook.jpg"
                  alt="Quiet wooden dining nook looking toward the espresso machine at The Melbourne Roastery"
                  className="h-full w-full object-cover"
                />
              </div>
              <figcaption className="px-4 py-2.5 text-[11px] text-muted-ink">
                Quiet evening seating at AK-30, Sector 2 — verified café photo
              </figcaption>
            </figure>
          </Reveal>

          <Reveal delay={0.1} className="lg:col-span-6">
            <blockquote className="border-l-2 border-terracotta pl-6">
              <p className="font-display text-2xl italic leading-snug text-espresso-ink sm:text-3xl">
                &ldquo;With the Roastery, we wanted to go deeper into the craft through better
                sourcing, intentional brewing, and absolute honesty in what we serve.&rdquo;
              </p>
              <footer className="mt-4 font-mono text-[11px] uppercase tracking-[0.16em] text-muted-ink">
                {CAFE_INFO.founder} · Quoted in Indulge Express, July 2026
              </footer>
            </blockquote>

            <div className="mt-8 space-y-4 text-base leading-relaxed text-muted-ink">
              <p>
                As documented by <em>Indulge Express</em> at its 2026 opening, the Salt Lake
                flagship deepened the brand&apos;s commitment to specialty brewing — preparing to
                commission an Italian roasting machine while already showcasing ceramic V60
                pour-overs, slow-steeped cold brews, and seasonal Kolkata infusions like{" "}
                <em>Nolen Gur Espresso Fizz</em> and <em>Jamun Brew Cooler</em>.
              </p>
              <p>
                From the kitchen comes an equally grounded philosophy: all-day breakfast boards,
                in-house brown bread and laminated butter croissants, crisp salads, comforting
                pastas and ramen, and a nostalgic caramel custard crafted directly from
                Sreyoshi&apos;s own home recipe.
              </p>
            </div>

            <div className="mt-8 flex flex-wrap gap-4">
              <a
                href={CAFE_INFO.links.indulgeArticle}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 border border-charcoal px-5 py-3 text-xs font-semibold uppercase tracking-[0.15em] text-charcoal hover:bg-plaster-deep"
              >
                Read Indulge Express Feature
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Interior Materiality Showcase */}
      <section className="surface-concrete border-y border-concrete-light py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <Reveal className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-terracotta">
                Architecture &amp; Palette
              </p>
              <h2 className="mt-2 font-display text-3xl font-normal tracking-[-0.02em] text-espresso-ink sm:text-5xl">
                Designed around honest materials.
              </h2>
            </div>
            <CoffeeBranchMotif className="w-28 text-charcoal/25" />
          </Reveal>

          <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {MATERIAL_PALETTE.map((mat, i) => (
              <Reveal key={mat.name} delay={i * 0.06}>
                <div className="h-full border border-concrete-light bg-linen">
                  <div
                    className="h-28 w-full border-b border-concrete-light/60"
                    style={{ backgroundColor: mat.hex }}
                    aria-hidden="true"
                  />
                  <div className="p-5">
                    <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted-ink">
                      {mat.hex}
                    </p>
                    <h3 className="mt-1 font-display text-xl font-medium text-espresso-ink">
                      {mat.name}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted-ink">{mat.note}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>

          {/* Photo trio */}
          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
            <figure className="overflow-hidden border border-concrete-light bg-linen">
              <div className="aspect-[4/3] overflow-hidden">
                <img
                  src="/images/verified/ambience-logo-bar.jpg"
                  alt="Exposed terracotta brick shelving behind the concrete coffee bar"
                  loading="lazy"
                  className="h-full w-full object-cover"
                />
              </div>
              <figcaption className="px-4 py-2.5 text-xs text-muted-ink">
                Exposed terracotta brick &amp; circular wood emblem
              </figcaption>
            </figure>
            <figure className="overflow-hidden border border-concrete-light bg-linen">
              <div className="aspect-[4/3] overflow-hidden">
                <img
                  src="/images/verified/ambience-rattan-windows.jpg"
                  alt="Woven cane chairs and sculptural driftwood by tall casement windows"
                  loading="lazy"
                  className="h-full w-full object-cover"
                />
              </div>
              <figcaption className="px-4 py-2.5 text-xs text-muted-ink">
                Sculptural driftwood &amp; cane dining table
              </figcaption>
            </figure>
            <figure className="overflow-hidden border border-concrete-light bg-linen">
              <div className="aspect-[4/3] overflow-hidden">
                <img
                  src="/images/verified/food-mediterranean-plate.webp"
                  alt="Mediterranean breakfast plate beside a hammered brass vessel"
                  loading="lazy"
                  className="h-full w-full object-cover object-center"
                />
              </div>
              <figcaption className="px-4 py-2.5 text-xs text-muted-ink">
                Brass accents, matte ceramics &amp; honest plating
              </figcaption>
            </figure>
          </div>
        </div>
      </section>

      {/* Sister Lineage & Visit CTA */}
      <section className="surface-plaster py-20 lg:py-24">
        <div className="mx-auto max-w-4xl px-5 text-center sm:px-8">
          <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-terracotta">
            The Melbourne Family
          </p>
          <h2 className="mt-3 font-display text-3xl font-normal tracking-[-0.02em] text-espresso-ink sm:text-4xl">
            From Jodhpur Park to Sector 2, Salt Lake.
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-muted-ink">
            The Melbourne Roastery is part of the same independent café family as{" "}
            {CAFE_INFO.sisterBrand} ({CAFE_INFO.sisterLocations.join(" & ")}). Our Sector 2
            roastery outlet focuses on deeper brewing craft, quiet seating, and an expanded
            all-day menu.
          </p>
          <div className="mt-9 flex flex-wrap justify-center gap-4">
            <Link
              href="/menu"
              className="inline-flex items-center gap-2 bg-charcoal px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.16em] text-plaster hover:bg-terracotta"
            >
              Browse the Menu
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href="/reservation"
              className="border border-charcoal px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.16em] text-charcoal hover:bg-plaster-deep"
            >
              Reserve a Table
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
