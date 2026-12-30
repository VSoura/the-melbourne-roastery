"use client";

import { useMemo, useState } from "react";
import { Search, X } from "lucide-react";
import {
  MENU_CATEGORIES,
  type Dietary,
  type MenuItem,
} from "@/data/menu-data";
import { CoffeeBranchMotif } from "./CoffeeBranchMotif";

const DIETARY_OPTIONS: { value: "all" | Dietary; label: string }[] = [
  { value: "all", label: "All Plates" },
  { value: "veg", label: "Vegetarian" },
  { value: "egg", label: "Contains Egg" },
  { value: "non-veg", label: "Non-Veg" },
];

function DietaryDot({ dietary }: { dietary?: Dietary }) {
  if (!dietary) return null;
  const styles =
    dietary === "veg"
      ? "border-botanical text-botanical bg-botanical"
      : dietary === "egg"
        ? "border-[#9c6f19] text-[#9c6f19] bg-[#9c6f19]"
        : "border-terracotta text-terracotta bg-terracotta";
  const label =
    dietary === "veg"
      ? "Vegetarian"
      : dietary === "egg"
        ? "Contains egg"
        : "Non-vegetarian";

  return (
    <span
      className={`inline-flex h-3.5 w-3.5 shrink-0 items-center justify-center border ${styles.split(" ")[0]}`}
      title={label}
      aria-label={label}
    >
      <span className={`h-1.5 w-1.5 rounded-full ${styles.split(" ")[2]}`} />
    </span>
  );
}

function MenuItemRow({ item }: { item: MenuItem }) {
  const numericPrice = /^[\d\s/]+$/.test(item.price);
  return (
    <article className="group border-b border-concrete-light/80 py-5 last:border-b-0">
      <div className="flex items-start justify-between gap-4">
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-2.5">
            <DietaryDot dietary={item.dietary} />
            <h4 className="font-display text-lg font-medium leading-snug text-espresso-ink">
              {item.name}
            </h4>
            {item.tag && (
              <span className="border border-terracotta/40 bg-terracotta/8 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-[0.14em] text-terracotta">
                {item.tag}
              </span>
            )}
          </div>
          <p className="mt-1.5 max-w-xl text-sm leading-relaxed text-muted-ink">
            {item.description}
          </p>
        </div>

        <div className="shrink-0 text-right">
          <span className="tabular-price text-sm font-medium text-espresso-ink">
            {numericPrice ? `₹${item.price}` : item.price}
          </span>
        </div>
      </div>

      {item.image && (
        <figure className="mt-4 max-w-xs overflow-hidden bg-plaster-deep">
          <div className="editorial-image-frame aspect-[4/3] overflow-hidden">
            <img
              src={item.image}
              alt={item.imageAlt ?? item.name}
              loading="lazy"
              className="h-full w-full object-cover"
            />
          </div>
          <figcaption className="flex items-center justify-between px-3 py-1.5 text-[10px] uppercase tracking-[0.12em] text-muted-ink">
            <span>
              {item.imageType === "verified" ? "Verified café photo" : "Studio visual"}
            </span>
          </figcaption>
        </figure>
      )}
    </article>
  );
}

export function MenuExplorer() {
  const [activeCategoryId, setActiveCategoryId] = useState<string>(MENU_CATEGORIES[0].id);
  const [dietary, setDietary] = useState<"all" | Dietary>("all");
  const [query, setQuery] = useState("");

  const isSearching = query.trim().length > 0;

  const displayedCategories = useMemo(() => {
    const q = query.trim().toLowerCase();
    const pool = isSearching
      ? MENU_CATEGORIES
      : MENU_CATEGORIES.filter((c) => c.id === activeCategoryId);

    return pool
      .map((cat) => {
        const groups = cat.groups
          .map((group) => {
            const items = group.items.filter((item) => {
              const matchDietary = dietary === "all" || item.dietary === dietary;
              const matchQuery =
                !q ||
                item.name.toLowerCase().includes(q) ||
                item.description.toLowerCase().includes(q) ||
                (item.tag?.toLowerCase().includes(q) ?? false);
              return matchDietary && matchQuery;
            });
            return { ...group, items };
          })
          .filter((group) => group.items.length > 0);
        return { ...cat, groups };
      })
      .filter((cat) => cat.groups.length > 0);
  }, [activeCategoryId, dietary, isSearching, query]);

  const totalVisibleItems = useMemo(
    () =>
      displayedCategories.reduce(
        (acc, cat) => acc + cat.groups.reduce((gAcc, g) => gAcc + g.items.length, 0),
        0
      ),
    [displayedCategories]
  );

  return (
    <div>
      {/* Sticky Menu Controls */}
      <div className="sticky top-20 z-20 border-y border-concrete-light bg-plaster/95 py-4 backdrop-blur-md">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <div
              role="tablist"
              aria-label="Menu categories"
              className="no-scrollbar flex gap-1.5 overflow-x-auto pb-1 lg:pb-0"
            >
              {MENU_CATEGORIES.map((cat) => {
                const selected = !isSearching && activeCategoryId === cat.id;
                return (
                  <button
                    key={cat.id}
                    type="button"
                    role="tab"
                    aria-selected={selected}
                    onClick={() => {
                      setQuery("");
                      setActiveCategoryId(cat.id);
                    }}
                    className={`shrink-0 whitespace-nowrap px-4 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] transition-colors ${
                      selected
                        ? "bg-charcoal text-plaster"
                        : "border border-concrete-light bg-linen text-charcoal/80 hover:border-charcoal hover:text-charcoal"
                    }`}
                  >
                    {cat.shortLabel}
                  </button>
                );
              })}
            </div>

            <search className="relative w-full lg:w-72">
              <label htmlFor="menu-search" className="visually-hidden">
                Search menu items
              </label>
              <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-ink" />
              <input
                id="menu-search"
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search menu..."
                className="min-h-11 w-full border border-concrete-light bg-linen pl-10 pr-10 text-sm text-espresso-ink placeholder:text-muted-ink/70 focus:border-charcoal"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => setQuery("")}
                  aria-label="Clear menu search"
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 text-muted-ink hover:text-charcoal"
                >
                  <X className="h-4 w-4" />
                </button>
              )}
            </search>
          </div>

          <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-2">
              {DIETARY_OPTIONS.map((opt) => {
                const active = dietary === opt.value;
                return (
                  <button
                    key={opt.value}
                    type="button"
                    onClick={() => setDietary(opt.value)}
                    aria-pressed={active}
                    className={`px-3 py-1.5 text-[11px] font-semibold uppercase tracking-[0.12em] transition-colors ${
                      active
                        ? "bg-terracotta text-linen"
                        : "bg-plaster-deep text-charcoal/80 hover:bg-concrete-light"
                    }`}
                  >
                    {opt.label}
                  </button>
                );
              })}
            </div>
            <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-muted-ink">
              Showing {totalVisibleItems} verified {totalVisibleItems === 1 ? "item" : "items"}
            </p>
          </div>
        </div>
      </div>

      {/* Menu Editorial Sheet */}
      <div className="mx-auto max-w-7xl px-5 py-14 sm:px-8 lg:py-20">
        {displayedCategories.length === 0 ? (
          <div className="border border-concrete-light bg-linen px-6 py-16 text-center">
            <p className="font-display text-2xl text-espresso-ink">No matching menu items</p>
            <p className="mt-2 text-sm text-muted-ink">
              Try clearing your search term or switching dietary filters.
            </p>
            <button
              type="button"
              onClick={() => {
                setQuery("");
                setDietary("all");
              }}
              className="mt-6 bg-charcoal px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.15em] text-plaster hover:bg-terracotta"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="space-y-16">
            {displayedCategories.map((cat) => (
              <section key={cat.id} aria-labelledby={`cat-${cat.id}`}>
                <div className="mb-10 flex flex-col justify-between gap-6 border-b-2 border-charcoal pb-6 md:flex-row md:items-end">
                  <div>
                    <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-terracotta">
                      AK-30 Printed Menu
                    </p>
                    <h2
                      id={`cat-${cat.id}`}
                      className="mt-2 font-display text-3xl font-normal tracking-[-0.02em] text-espresso-ink sm:text-5xl"
                    >
                      {cat.label}
                    </h2>
                    <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted-ink sm:text-base">
                      {cat.description}
                    </p>
                  </div>
                  <CoffeeBranchMotif className="hidden w-32 shrink-0 text-charcoal/30 md:block" />
                </div>

                <div className="grid grid-cols-1 gap-x-14 gap-y-12 lg:grid-cols-2">
                  {cat.groups.map((group) => (
                    <div key={group.id} className="surface-kraft-tint border border-concrete-light/90 p-6 sm:p-8">
                      <div className="border-b border-charcoal pb-3">
                        <h3 className="font-display text-2xl font-medium text-espresso-ink">
                          {group.title}
                        </h3>
                        {group.note && (
                          <p className="mt-1 text-xs italic text-muted-ink">{group.note}</p>
                        )}
                      </div>

                      <div className="mt-2">
                        {group.items.map((item) => (
                          <MenuItemRow key={item.id} item={item} />
                        ))}
                      </div>

                      {group.addOns && group.addOns.length > 0 && (
                        <div className="mt-5 border-t border-charcoal/25 pt-4">
                          <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-terracotta">
                            Add-Ons
                          </p>
                          <ul className="mt-2 space-y-1.5 text-xs text-charcoal/85">
                            {group.addOns.map((addon) => (
                              <li key={addon.label} className="flex items-start justify-between gap-4">
                                <span>{addon.label}</span>
                                <span className="tabular-price shrink-0 font-medium text-espresso-ink">
                                  {addon.price}
                                </span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </section>
            ))}
          </div>
        )}

        <p className="mt-12 border-t border-concrete-light pt-6 text-xs leading-relaxed text-muted-ink">
          All listed INR prices and dish descriptions are transcribed directly from The Melbourne
          Roastery&apos;s published 8-page printed menu (taxes extra as applicable). Counter bakery
          selections rotate daily and are marked <em>Ask in-store</em> where prices vary or are not
          published online.
        </p>
      </div>
    </div>
  );
}
