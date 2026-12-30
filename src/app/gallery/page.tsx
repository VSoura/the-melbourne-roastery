import type { Metadata } from "next";
import { GalleryGrid } from "@/components/GalleryGrid";

export const metadata: Metadata = {
  title: "Gallery",
  description:
    "View verified photographs of The Melbourne Roastery's interiors, concrete pour-over bar, driftwood and cane dining room, coffee, breakfast boards and plates in Salt Lake, Kolkata.",
};

export default function GalleryPage() {
  return (
    <div className="pt-20">
      <section className="surface-concrete border-b border-concrete-light py-14 lg:py-20">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="max-w-3xl">
            <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-terracotta">
              Visual Journal
            </p>
            <h1 className="mt-2 font-display text-4xl font-normal tracking-[-0.025em] text-espresso-ink sm:text-6xl">
              Light, timber, concrete &amp; plates.
            </h1>
            <p className="mt-4 text-base leading-relaxed text-muted-ink">
              Eleven verified photographs captured inside The Melbourne Roastery (via Swiggy
              Dineout, District, and <em>Indulge Express</em>), clearly separated from three
              editorial studio visuals representing signature menu items without a dedicated source
              photo.
            </p>
          </div>
        </div>
      </section>

      <section className="surface-plaster py-14 lg:py-20">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <GalleryGrid />
        </div>
      </section>
    </div>
  );
}
