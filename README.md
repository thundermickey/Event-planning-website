# Eleven:11 Adorn Decors — website

Premium celebration and event decor studio in Visakhapatnam (Vizag).
*Make a Wish. We'll Adorn It.*

This is the website code built from the Claude Design mockup: the full **home page** and a working **design customiser** with live preview, price estimate and enquiry form.

**Stack:** Next.js 16 (App Router) · TypeScript · Tailwind CSS 4 · Supabase (enquiries) · hosted on Vercel or similar.

## Run it

Requires Node.js 20 or newer.

```bash
npm install
npm run dev        # http://localhost:3000
```

Other commands: `npm run build` (production build), `npm start` (run the build), `npm run lint`.

## What's here

| Path | What it is |
| --- | --- |
| `/` | Home: hero, story, celebration categories, featured designs, customise teaser, gallery with filters + lightbox, how it works, reviews, final call to action, footer |
| `/customise` | Design customiser: event, base design, backdrop, flowers, colour palette, seating, lighting, extras → live illustrated preview and indicative price → enquiry form |
| `/api/enquiries` | Validates enquiries and saves them to Supabase |
| `/sitemap.xml`, `/robots.txt` | SEO files |

```
src/
  app/                 pages, layout, API route, SEO files
  components/
    site/              header (scroll state, mega-menu, mobile menu), footer, WhatsApp button
    home/              one file per home page section
    customiser/        customiser, stage preview drawing, enquiry dialog
    ui/                PhotoSlot (photo or placeholder), Reveal (scroll animation)
  lib/
    site.ts            brand name, contact details, navigation
    content.ts         home page content: categories, featured designs, gallery, reviews
    pricing.ts         customiser options and prices + the price engine
    enquiry.ts         enquiry validation (shared by form and API)
supabase/schema.sql    database table for enquiries
```

## Before launch — fill these in

Nothing below has been invented; the site shows a `[bracketed]` placeholder until you add the real thing.

1. **Contact details** in `src/lib/site.ts`: WhatsApp number (digits with country code), email, Instagram handle. The WhatsApp button, footer and structured data update automatically.
2. **Photos.** Put real Eleven:11 photos in `public/photos/` and set `image: "/photos/your-file.webp"` on the matching item in `src/lib/content.ts` (categories, featured designs, gallery). Hero, story and final call-to-action photos are set in their files in `src/components/home/`. Use WebP or AVIF; the site resizes and lazy-loads them.
3. **Prices.** `src/lib/pricing.ts` holds the sample prices from the brief. Replace them with real ones (later these come from the admin dashboard). Featured design starting prices are `startingPrice` in `content.ts`.
4. **Reviews.** Add verified reviews to `testimonials` in `content.ts`. While the list is empty, the reviews section shows a labelled template in development only and is hidden on the live site.
5. **Supabase.** Create a project, run `supabase/schema.sql` in the SQL editor, copy `.env.example` to `.env.local` and fill in the values (and the same variables in your hosting settings). Without them, enquiries are only logged in development, and the live site tells visitors to use WhatsApp rather than pretending an enquiry was received.
6. **Site address**: set `NEXT_PUBLIC_SITE_URL` to the real domain.
7. **Privacy Policy and Terms** pages (footer links currently point to the top of the page).

## Next steps from the brief

- Pages: Our Story, Celebrations + a page per category, Portfolio + project pages, Explore Designs catalogue + design detail pages, Packages & Pricing, How It Works, FAQs, Contact. Links to these currently point to the matching home page section (marked `TODO` in the code).
- Customiser: real pre-rendered photos per combination in place of the illustrated preview (`StagePreview.tsx`), and opening it with a design pre-selected from a design page.
- Admin dashboard (Supabase Auth, role-based access): enquiries, designs, prices, packages, portfolio, testimonials, website content.
- Remaining database tables and storage for image uploads.

## Notes

- Fonts (Cormorant Garamond + Inter) are self-hosted from npm, so builds don't depend on Google Fonts.
- Animations respect the visitor's "reduce motion" setting.
- Brand colours and type live in `src/app/globals.css` (`@theme`). Use `gold` for lines and accents; small gold text uses `gold-ink` so it stays readable.
