import Link from "next/link";
import { ArrowRight, ArrowUpRight, Clock, MapPin, Phone, PawPrint, Coffee, Croissant, Sun } from "lucide-react";
import { BrandSeal } from "@/components/BrandSeal";
import { CoffeeBranchMotif } from "@/components/CoffeeBranchMotif";
import { Reveal } from "@/components/Reveal";
import { CAFE_INFO, VERIFIED_REVIEWS, buildWhatsAppUrl } from "@/data/cafe-info";

const SIGNATURE_HIGHLIGHTS = [
  {
    title: "Founders Breakfast Board",
    price: "₹599",
    category: "All-Day Breakfast",
    description:
      "Chicken sausage, eggs, ham, salami, pepperoni, hash brown, grilled tomato, sautéed mushrooms, baked beans, fruit, toast & beverage.",
    image: "/images/verified/food-founders-board.jpg",
    alt: "Founders Breakfast Board served with latte art coffee and tea at The Melbourne Roastery",
    sourceType: "verified" as const,
  },
  {
    title: "Pink Sauce Penne",
    price: "₹369",
    category: "Pasta & Plates",
    description:
      "Smooth, balanced tomato-cream penne pasta plated in matte speckled stoneware with crisp garlic toast.",
    image: "/images/verified/food-pasta-window.webp",
    alt: "Pink sauce penne pasta by the sunlit window at The Melbourne Roastery",
    sourceType: "verified" as const,
  },
  {
    title: "Nolen Gur Espresso Fizz",
    price: "₹249",
    category: "Kolkata Signature",
    description:
      "Slow-steeped cold brew layered with palm jaggery reduction, sparkling soda and a quiet touch of sea salt.",
    image: "/images/studio/nolen-gur-espresso.jpg",
    alt: "Studio visual of iced Nolen Gur espresso fizz layered with jaggery and orange twist",
    sourceType: "studio" as const,
  },
  {
    title: "Strawberry Matcha",
    price: "₹289",
    category: "Matcha Bar",
    description:
      "Ceremonial green matcha floated gently over chilled milk and lightly sweetened ruby strawberry purée.",
    image: "/images/studio/strawberry-matcha.jpg",
    alt: "Studio visual of layered iced strawberry matcha latte on honed concrete",
    sourceType: "studio" as const,
  },
];

export default function HomePage() {
  const waHref = buildWhatsAppUrl(
    "Hello The Melbourne Roastery, I'd like to ask about visiting AK-30, Sector 2 today."
  );

  return (
    <>
      {/* 1. CINEMATIC HERO — Authentic concrete bar, round wooden logo & terracotta brick */}
      <section className="relative flex min-h-[92svh] items-end overflow-hidden bg-espresso-ink text-plaster">
        <img
          src="/images/verified/ambience-logo-bar.jpg"
          alt="Interior of The Melbourne Roastery in Salt Lake showing its circular wooden emblem on the concrete espresso bar"
          fetchPriority="high"
          className="absolute inset-0 h-full w-full object-cover object-[52%_42%]"
        />
        <div
          className="absolute inset-0 bg-gradient-to-t from-[#17120e]/92 via-[#17120e]/48 to-[#17120e]/32"
          aria-hidden="true"
        />
        <div
          className="absolute inset-0 bg-gradient-to-r from-[#17120e]/70 via-[#17120e]/28 to-transparent"
          aria-hidden="true"
        />

        <div className="relative z-10 mx-auto w-full max-w-7xl px-5 pb-14 pt-32 sm:px-8 sm:pb-20 lg:pb-24">
          <div className="max-w-3xl">
            <div className="mb-6 flex items-center gap-4">
              <span className="h-px w-10 bg-cane" aria-hidden="true" />
              <p className="font-mono text-[11px] uppercase tracking-[0.24em] text-cane">
                AK-30 · Sector 2 · Salt Lake, Kolkata
              </p>
            </div>
            <h1 className="font-display text-4xl font-normal leading-[1.04] tracking-[-0.025em] text-plaster sm:text-6xl lg:text-7xl">
              Slow mornings, honest brewing &amp; quiet timber light.
            </h1>
            <p className="mt-6 max-w-xl text-base leading-relaxed text-plaster/85 sm:text-lg">
              Kolkata&apos;s serene specialty coffee sanctuary and all-day kitchen — built around
              raw concrete, warm honey teak, hand-poured V60s, and homemade plates from{" "}
              {CAFE_INFO.founder}.
            </p>
            <div className="mt-9 flex flex-wrap gap-4">
              <Link
                href="/menu"
                className="inline-flex min-h-12 items-center gap-2.5 bg-plaster px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.16em] text-espresso-ink transition-colors hover:bg-cane"
              >
                Explore Menu
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/reservation"
                className="inline-flex min-h-12 items-center gap-2.5 border border-plaster/65 bg-espresso-ink/30 px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.16em] text-plaster backdrop-blur-xs transition-colors hover:bg-terracotta hover:border-terracotta"
              >
                Reserve a Table
              </Link>
            </div>
          </div>

          <div className="mt-14 hidden items-end justify-between border-t border-plaster/20 pt-6 md:flex">
            <dl className="flex gap-12 text-xs">
              <div>
                <dt className="font-mono uppercase tracking-[0.16em] text-cane">Open Daily</dt>
                <dd className="mt-1 font-medium text-plaster">9:00 AM – 11:00 PM</dd>
              </div>
              <div>
                <dt className="font-mono uppercase tracking-[0.16em] text-cane">Ratings</dt>
                <dd className="mt-1 font-medium text-plaster">4.5★ Google · 4.4★ District</dd>
              </div>
              <div>
                <dt className="font-mono uppercase tracking-[0.16em] text-cane">Space</dt>
                <dd className="mt-1 font-medium text-plaster">Pet-Friendly · In-House Bakery</dd>
              </div>
            </dl>
            <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-plaster/65">
              {CAFE_INFO.costForTwo}
            </p>
          </div>
        </div>
      </section>

      {/* 2. EDITORIAL INTRO — Driftwood & cane window room */}
      <section className="surface-plaster py-20 lg:py-28">
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-5 sm:px-8 lg:grid-cols-12 lg:gap-16">
          <Reveal className="lg:col-span-5">
            <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-terracotta">
              The Space
            </p>
            <h2 className="mt-3 font-display text-3xl font-normal leading-[1.12] tracking-[-0.02em] text-espresso-ink sm:text-5xl">
              Made to make you pause.
            </h2>
            <p className="mt-6 text-base leading-relaxed text-muted-ink">
              Evolving from The Melbourne Café in Jodhpur Park and Sector 1,{" "}
              <strong className="font-semibold text-charcoal">The Melbourne Roastery</strong> trades
              visual clutter for chalky plaster walls, warm teak panelling, woven cane seating, and
              tall double-casement windows looking out onto Salt Lake trees.
            </p>
            <p className="mt-4 text-base leading-relaxed text-muted-ink">
              Whether you settle beside the sculptural driftwood with a manual pour-over, bring
              your dog along for a sunlit breakfast, or linger late over pasta and warm caramel
              custard, every detail encourages slowing down.
            </p>
            <div className="mt-8 flex items-center gap-6">
              <Link
                href="/about"
                className="inline-flex items-center gap-2 border-b border-charcoal pb-1 text-xs font-semibold uppercase tracking-[0.16em] text-espresso-ink transition-colors hover:border-terracotta hover:text-terracotta"
              >
                Read Our Story
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
              <CoffeeBranchMotif className="w-24 text-charcoal/25" />
            </div>
          </Reveal>

          <Reveal delay={0.12} className="lg:col-span-7">
            <div className="relative">
              <figure className="editorial-image-frame overflow-hidden bg-plaster-deep">
                <div className="aspect-[16/10] overflow-hidden">
                  <img
                    src="/images/verified/ambience-rattan-windows.jpg"
                    alt="Sunlit teak and woven cane dining table beneath tall wooden windows framed by driftwood at The Melbourne Roastery"
                    className="h-full w-full object-cover"
                  />
                </div>
                <figcaption className="flex flex-col gap-1 border-b border-concrete-light bg-linen px-4 py-2.5 text-[11px] text-muted-ink sm:flex-row sm:items-center sm:justify-between sm:gap-4">
                  <span>The daylight room — driftwood sculpture &amp; cane dining table</span>
                  <span className="shrink-0 font-mono text-[10px] uppercase tracking-[0.12em] text-terracotta">
                    Verified photo
                  </span>
                </figcaption>
              </figure>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 3. FEATURED SIGNATURES */}
      <section className="surface-concrete border-y border-concrete-light/80 py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <Reveal className="flex flex-col justify-between gap-6 border-b border-charcoal/20 pb-8 md:flex-row md:items-end">
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-terracotta">
                From the Bar &amp; Kitchen
              </p>
              <h2 className="mt-2 font-display text-3xl font-normal tracking-[-0.02em] text-espresso-ink sm:text-5xl">
                Signature Plates &amp; Pours
              </h2>
            </div>
            <Link
              href="/menu"
              className="inline-flex items-center gap-2 bg-charcoal px-6 py-3 text-xs font-semibold uppercase tracking-[0.16em] text-plaster transition-colors hover:bg-terracotta"
            >
              View Full 8-Page Menu
              <ArrowRight className="h-4 w-4" />
            </Link>
          </Reveal>

          <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-4">
            {SIGNATURE_HIGHLIGHTS.map((item, i) => (
              <Reveal key={item.title} delay={i * 0.06}>
                <article className="group flex h-full flex-col border border-concrete-light bg-linen">
                  <div className="editorial-image-frame relative aspect-[4/3] overflow-hidden bg-plaster-deep">
                    <img
                      src={item.image}
                      alt={item.alt}
                      loading="lazy"
                      className="h-full w-full object-cover"
                    />
                    <span
                      className={`absolute left-3 top-3 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-[0.12em] ${
                        item.sourceType === "verified"
                          ? "bg-espresso-ink/80 text-plaster"
                          : "bg-terracotta/90 text-linen"
                      }`}
                    >
                      {item.sourceType === "verified" ? "Verified" : "Studio visual"}
                    </span>
                  </div>
                  <div className="flex flex-1 flex-col p-5">
                    <div className="flex items-baseline justify-between gap-2">
                      <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-terracotta">
                        {item.category}
                      </p>
                      <span className="tabular-price text-sm font-medium text-espresso-ink">
                        {item.price}
                      </span>
                    </div>
                    <h3 className="mt-2 font-display text-xl font-medium text-espresso-ink">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted-ink">
                      {item.description}
                    </p>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 4. AMBIENCE SHOWCASE — Evening Pour-Over Island */}
      <section className="bg-espresso-ink text-plaster">
        <div className="mx-auto grid max-w-7xl grid-cols-1 lg:grid-cols-12">
          <div className="editorial-image-frame relative min-h-[340px] overflow-hidden lg:col-span-7 lg:min-h-[540px]">
            <img
              src="/images/verified/ambience-evening-bar.jpg"
              alt="Evening ambience at The Melbourne Roastery with concrete pour-over counter, V60 drippers, vintage trunk table and bookshelves"
              loading="lazy"
              className="h-full w-full object-cover"
            />
          </div>
          <Reveal className="flex flex-col justify-center px-6 py-16 sm:px-10 lg:col-span-5 lg:px-14">
            <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-cane">
              Morning to Dusk
            </p>
            <h2 className="mt-3 font-display text-3xl font-normal leading-[1.12] tracking-[-0.02em] sm:text-4xl">
              From sunlit V60s to quiet evening tables.
            </h2>
            <p className="mt-5 text-sm leading-relaxed text-plaster/75 sm:text-base">
              As afternoon softens across Salt Lake, matte track spotlights illuminate the
              monolithic concrete pour-over island, the brass pastry vitrine, bookshelves, and the
              vintage steamer-trunk lounge corner. Stay for a late flat white, Osaka ramen, or
              roast chicken platter until 11:00 PM.
            </p>
            <div className="mt-8 grid grid-cols-2 gap-6 border-t border-plaster/15 pt-6 text-sm">
              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-cane">
                  Brew Bar
                </p>
                <p className="mt-1 text-plaster/90">V60, Cold Brew &amp; Matcha</p>
              </div>
              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-cane">
                  Evening Kitchen
                </p>
                <p className="mt-1 text-plaster/90">Roasts, Ramen &amp; Pizzas</p>
              </div>
            </div>
            <div className="mt-9">
              <Link
                href="/gallery"
                className="inline-flex items-center gap-2 border-b border-cane pb-1 text-xs font-semibold uppercase tracking-[0.16em] text-cane transition-colors hover:border-plaster hover:text-plaster"
              >
                Explore the Gallery
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 5. WHY GUESTS LOVE IT — Clean architectural columns (no boxed icons) */}
      <section className="surface-plaster py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <Reveal className="max-w-2xl">
            <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-terracotta">
              The Melbourne Way
            </p>
            <h2 className="mt-2 font-display text-3xl font-normal tracking-[-0.02em] text-espresso-ink sm:text-5xl">
              Why Salt Lake returns.
            </h2>
          </Reveal>

          <div className="mt-12 grid grid-cols-1 gap-x-10 gap-y-10 border-t border-charcoal/20 pt-10 sm:grid-cols-2 lg:grid-cols-4">
            <Reveal delay={0}>
              <Coffee className="h-5 w-5 text-terracotta" strokeWidth={1.6} />
              <h3 className="mt-4 font-display text-xl font-medium text-espresso-ink">
                Intentional Brewing
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-ink">
                House-blend and whiskey-barrel V60 pour-overs, cold brews steeped slow, and local
                twists like Nolen Gur Espresso Fizz and Jamun Brew Cooler.
              </p>
            </Reveal>

            <Reveal delay={0.06}>
              <Croissant className="h-5 w-5 text-terracotta" strokeWidth={1.6} />
              <h3 className="mt-4 font-display text-xl font-medium text-espresso-ink">
                In-House Baking Station
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-ink">
                Brown bread, butter croissants, cheesecakes, tea cakes and Sreyoshi&apos;s own home
                recipe caramel custard baked fresh daily.
              </p>
            </Reveal>

            <Reveal delay={0.12}>
              <Sun className="h-5 w-5 text-terracotta" strokeWidth={1.6} />
              <h3 className="mt-4 font-display text-xl font-medium text-espresso-ink">
                Room to Unplug
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-ink">
                Uncluttered limewash walls, generous spacing between solid teak tables, books, and
                calm natural daylight ideal for solo work or catch-ups.
              </p>
            </Reveal>

            <Reveal delay={0.18}>
              <PawPrint className="h-5 w-5 text-terracotta" strokeWidth={1.6} />
              <h3 className="mt-4 font-display text-xl font-medium text-espresso-ink">
                Pet-Friendly Warmth
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-ink">
                Welcoming hospitality rated 4.8 for service on District — with guests regularly
                celebrating its calm, pet-friendly doors.
              </p>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 6. GENUINE VERIFIED REVIEWS & PRESS */}
      <section className="surface-concrete border-y border-concrete-light/80 py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <Reveal className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-terracotta">
                Voices &amp; Press
              </p>
              <h2 className="mt-2 font-display text-3xl font-normal tracking-[-0.02em] text-espresso-ink sm:text-5xl">
                What guests &amp; critics say.
              </h2>
            </div>
            <div className="flex flex-wrap gap-6 text-sm">
              {CAFE_INFO.ratings.map((r) => (
                <div key={r.source} className="border-l-2 border-terracotta pl-4">
                  <p className="font-display text-2xl text-espresso-ink">{r.score} / 5</p>
                  <p className="text-xs text-muted-ink">
                    {r.source} · {r.count}
                  </p>
                </div>
              ))}
            </div>
          </Reveal>

          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2">
            {VERIFIED_REVIEWS.map((review, i) => (
              <Reveal key={review.author} delay={i * 0.06}>
                <blockquote className="flex h-full flex-col justify-between border border-concrete-light bg-linen p-7 sm:p-9">
                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-terracotta">
                      {review.highlight}
                      {review.rating ? ` · ${review.rating}★` : ""}
                    </p>
                    <p className="mt-4 font-display text-xl leading-snug text-espresso-ink sm:text-2xl">
                      &ldquo;{review.quote}&rdquo;
                    </p>
                  </div>
                  <footer className="mt-6 border-t border-concrete-light/70 pt-4 text-xs uppercase tracking-[0.14em] text-muted-ink">
                    <span className="font-semibold text-charcoal">{review.author}</span> —{" "}
                    {review.platform}
                  </footer>
                </blockquote>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 7. LOCATION & RESERVATION INVITATION */}
      <section className="surface-plaster py-20 lg:py-28">
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-5 sm:px-8 lg:grid-cols-12">
          <Reveal className="lg:col-span-6">
            <div className="editorial-image-frame overflow-hidden bg-plaster-deep">
              <div className="aspect-[16/10] overflow-hidden">
                <img
                  src="/images/verified/food-latte-sunlight.jpg"
                  alt="Warm morning sunlight across a fresh cappuccino on a teak table at The Melbourne Roastery"
                  loading="lazy"
                  className="h-full w-full object-cover"
                />
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.1} className="lg:col-span-6 lg:pl-6">
            <BrandSeal variant="outline" size="md" />
            <h2 className="mt-6 font-display text-3xl font-normal leading-[1.12] tracking-[-0.02em] text-espresso-ink sm:text-5xl">
              Find us in AK Block, Sector 2.
            </h2>

            <div className="mt-7 space-y-4 border-y border-concrete-light py-6 text-sm text-charcoal">
              <p className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-terracotta" />
                <span>{CAFE_INFO.address.full}</span>
              </p>
              <p className="flex items-center gap-3">
                <Clock className="h-4 w-4 shrink-0 text-terracotta" />
                <span>{CAFE_INFO.hours.summary} (Last table request at 10:00 PM)</span>
              </p>
              <p className="flex items-center gap-3">
                <Phone className="h-4 w-4 shrink-0 text-terracotta" />
                <a href={CAFE_INFO.contact.phoneHref} className="tabular-price hover:text-terracotta">
                  {CAFE_INFO.contact.phoneDisplay}
                </a>
              </p>
            </div>

            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href="/reservation"
                className="bg-charcoal px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.16em] text-plaster transition-colors hover:bg-terracotta"
              >
                Reserve a Table
              </Link>
              <a
                href={CAFE_INFO.links.googleMapsDirections}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 border border-charcoal px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.16em] text-charcoal transition-colors hover:bg-plaster-deep"
              >
                Get Directions
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
              <a
                href={waHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 border border-botanical px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.16em] text-botanical transition-colors hover:bg-botanical hover:text-linen"
              >
                WhatsApp
              </a>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
