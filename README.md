# The Melbourne Roastery — Multi-Page Website

A custom-designed, multi-page Next.js + TypeScript + Tailwind CSS + Framer Motion website exclusively created for **The Melbourne Roastery** (`AK-30, AK Block, Sector 2, Salt Lake (Bidhannagar), Kolkata, West Bengal 700091`).

## Pages
- `/` — Home (cinematic hero with verified bar photography, daylight room introduction, signature plates & pours, evening ambience showcase, verified reviews & press, location preview)
- `/about` — Story & Architecture (founder Sreyoshi Pal's philosophy from *Indulge Express*, material palette breakdown, family lineage)
- `/menu` — Full 8-page verified printed menu (interactive category tabs, dietary filters, instant search, tabular INR prices, add-ons)
- `/gallery` — Masonry editorial gallery with category filtering and keyboard-accessible native `<dialog>` lightbox
- `/reservation` — Table reservation request system with client + server Zod validation, IST past-date protection, atomic persistence, unique booking reference (`TMR-YYYYMMDD-XXXX`), honest `Pending Confirmation` state, and pre-filled WhatsApp confirmation link
- `/contact` — Verified address, embedded Google Map, Directions, telephone, WhatsApp, sister-brand Instagram (`@themelbournecafeindia`), and persistent inquiry form
- `/owner` — Owner Desk console to inspect, filter, confirm/cancel/delete reservations, review contact messages, and export CSV

## Media Transparency
- `public/images/verified/` — **11 verified high-resolution photographs** sourced directly from The Melbourne Roastery's listings on Swiggy Dineout, District, and *Indulge Express* (July 2026).
- `public/images/studio/` — **3 cohesive editorial studio visuals** created solely for menu highlights without a dedicated listing photo (*Nolen Gur Espresso Fizz*, *Strawberry Matcha*, *Sreyoshi's Caramel Custard*). Each is explicitly labeled **Studio visual** in the UI.

## Reservation Backend & Production Upgrade Path
Out of the box, reservations (`POST/GET /api/reservations`, `PATCH/DELETE /api/reservations/[id]`) and inquiries (`POST/GET /api/contact`) persist atomically to `data/reservations.json` and `data/inquiries.json`. No fake confirmation is shown unless the server responds with `201 Created`.

For multi-instance cloud hosting:
1. Replace the file-backed methods in `src/lib/reservations-store.ts` with PostgreSQL, Supabase, or Firestore queries using the same exported types and signatures.
2. Add authentication middleware in front of `/owner`, `GET /api/reservations`, `PATCH/DELETE /api/reservations/[id]`, and `GET /api/contact`.
3. Optionally send email/WhatsApp confirmation alerts when a reservation is created or confirmed.

## Local Development
```bash
npm install
npm run dev
npm run build
```
