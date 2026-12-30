"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Menu, X, MapPin } from "lucide-react";
import { BrandSeal } from "./BrandSeal";
import { CAFE_INFO } from "@/data/cafe-info";

const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/menu", label: "Menu" },
  { href: "/gallery", label: "Gallery" },
  { href: "/contact", label: "Contact" },
];

export function Navbar() {
  const pathname = usePathname();
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!drawerOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setDrawerOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [drawerOpen]);

  const isHomeTop = pathname === "/" && !scrolled && !drawerOpen;

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-40 transition-colors duration-300 ${
          isHomeTop
            ? "bg-gradient-to-b from-[#17120e]/75 via-[#17120e]/35 to-transparent text-plaster"
            : "border-b border-concrete-light/80 bg-plaster/95 text-charcoal backdrop-blur-md"
        }`}
      >
        <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-5 sm:px-8">
          <Link
            href="/"
            className="group flex items-center gap-3.5"
            aria-label="The Melbourne Roastery — Home"
          >
            <BrandSeal
              variant={isHomeTop ? "light" : "dark"}
              size="sm"
              className="transition-transform duration-300 group-hover:scale-105"
            />
            <span className="flex flex-col">
              <span className="font-display text-lg font-medium leading-none tracking-[-0.015em] sm:text-xl">
                The Melbourne Roastery
              </span>
              <span
                className={`mt-1 text-[10px] font-medium uppercase tracking-[0.2em] ${
                  isHomeTop ? "text-plaster/80" : "text-muted-ink"
                }`}
              >
                AK-30 · Salt Lake · Kolkata
              </span>
            </span>
          </Link>

          <nav aria-label="Primary navigation" className="hidden items-center gap-8 lg:flex">
            {NAV_LINKS.map((link) => {
              const active = pathname === link.href;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`relative py-1 text-xs font-semibold uppercase tracking-[0.16em] transition-colors ${
                    active
                      ? isHomeTop
                        ? "text-plaster"
                        : "text-terracotta"
                      : isHomeTop
                        ? "text-plaster/85 hover:text-plaster"
                        : "text-charcoal/80 hover:text-charcoal"
                  }`}
                >
                  {link.label}
                  {active && (
                    <span
                      className={`absolute inset-x-0 -bottom-0.5 h-[1.5px] ${
                        isHomeTop ? "bg-plaster" : "bg-terracotta"
                      }`}
                    />
                  )}
                </Link>
              );
            })}
            <Link
              href="/reservation"
              className={`px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.15em] transition-colors ${
                isHomeTop
                  ? "bg-plaster text-espresso-ink hover:bg-linen"
                  : "bg-charcoal text-plaster hover:bg-terracotta"
              }`}
            >
              Reserve a Table
            </Link>
          </nav>

          <button
            type="button"
            onClick={() => setDrawerOpen(true)}
            aria-label="Open navigation menu"
            aria-expanded={drawerOpen}
            className="inline-flex h-11 w-11 items-center justify-center lg:hidden"
          >
            <Menu className="h-6 w-6" />
          </button>
        </div>
      </header>

      {/* Mobile Navigation Drawer */}
      {drawerOpen && (
        <div
          className="fixed inset-0 z-50 lg:hidden"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile navigation menu"
        >
          <div
            className="absolute inset-0 bg-espresso-ink/55 backdrop-blur-xs"
            onClick={() => setDrawerOpen(false)}
          />
          <div className="relative ml-auto flex h-full w-full max-w-sm flex-col justify-between bg-plaster px-7 py-6 text-charcoal shadow-2xl">
            <div>
              <div className="flex items-center justify-between border-b border-concrete-light pb-5">
                <div className="flex items-center gap-3">
                  <BrandSeal variant="dark" size="sm" />
                  <span className="font-display text-lg leading-tight">
                    The Melbourne Roastery
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => setDrawerOpen(false)}
                  aria-label="Close navigation menu"
                  className="inline-flex h-11 w-11 items-center justify-center text-charcoal"
                >
                  <X className="h-6 w-6" />
                </button>
              </div>

              <nav aria-label="Mobile navigation" className="mt-8 flex flex-col">
                {NAV_LINKS.map((link) => {
                  const active = pathname === link.href;
                  return (
                    <Link
                      key={link.href}
                      href={link.href}
                      onClick={() => setDrawerOpen(false)}
                      className={`border-b border-concrete-light/70 py-4 font-display text-2xl transition-colors ${
                        active ? "text-terracotta italic" : "text-espresso-ink hover:text-terracotta"
                      }`}
                    >
                      {link.label}
                    </Link>
                  );
                })}
                <Link
                  href="/reservation"
                  onClick={() => setDrawerOpen(false)}
                  className="mt-7 block bg-charcoal px-6 py-4 text-center text-xs font-semibold uppercase tracking-[0.18em] text-plaster hover:bg-terracotta"
                >
                  Reserve a Table
                </Link>
              </nav>
            </div>

            <div className="border-t border-concrete-light pt-5 text-sm text-muted-ink">
              <p className="flex items-start gap-2">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-terracotta" />
                <span>
                  {CAFE_INFO.address.line1}, {CAFE_INFO.address.line2}
                </span>
              </p>
              <p className="mt-2 font-mono text-xs uppercase tracking-[0.12em]">
                {CAFE_INFO.hours.summary}
              </p>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
