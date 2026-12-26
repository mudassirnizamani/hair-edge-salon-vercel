# Hair Edge Salon

Website for Hair Edge Salon, Sector I-10 Markaz, Islamabad.
Built with Next.js (App Router), TypeScript, Tailwind CSS v4 and `lucide-react`.

## Run it

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build
npm start        # serve the production build
```

## Editing content

Everything the site says lives in **`src/data/salonData.ts`**: services and prices (PKR), stylists, lookbook, reviews, FAQ, opening hours, phone and address. No component changes are needed for content edits.

The "open now" badges read the opening hours, including the Friday break, in the salon's time zone.

## Booking

Every "Book" button opens WhatsApp (`wa.me/<salon.phone.whatsapp>`) with a message already written, then the customer just hits send. Buttons on a service or stylist name it in the message, e.g. `Service: Classic Haircut`. The message is built in **`src/lib/whatsapp.ts`**, and the number comes from `salon.phone.whatsapp` in the data file. There is no booking form, calendar or backend.

## Before launch

- **Reviews, stylist portraits, category and lookbook photos are placeholders.** Replace them with real ones.
- **Email and Instagram handle are placeholders** (`salon.email`, `salon.instagram`).
- **Service durations are estimates**: confirm them, they're shown on the menu.

## Design and motion

Light ivory theme with a bronze accent; add `theme-night` to any block to make it dark. The hero's 3D razor is built in code in `src/lib/razorScene.ts` (three.js, loaded after the page), and `data-tilt` gives a card a cursor-driven 3D tilt. The colour tokens, fonts and every animation are in **`src/app/globals.css`**; swap the values in `@theme` to retheme the whole site. There is no animation library: it is CSS plus a tiny `IntersectionObserver` (`RevealObserver`) that adds scroll reveals. Mark any element with `data-reveal` to fade it in on scroll, and add `data-fx="clip"` (photo frames) or `data-fx="words"` (headings) for the other variants. Parallax and the scroll-progress line use CSS scroll-driven animations where the browser supports them and are simply still elsewhere. All motion is switched off for visitors who prefer reduced motion.

## Structure

```
src/
  app/            layout (fonts, metadata), page, globals.css (design tokens + motion)
  components/     Navbar, Hero (+ OpenNow), Marquee, ServiceMenu, StylistGrid, LookbookGallery,
                  TestimonialsAndFaq (+ FaqAccordion), Footer, BookButton, Words, SectionHeading
  data/           salonData.ts
  lib/            formatting, WhatsApp links, salon-timezone clock, button styles
legacy-static-site/   the previous single-file site, kept for reference only
```

## Deploying to Vercel

Import the repo into Vercel and deploy. No environment variables are required. Images are served from `images.unsplash.com`, which is allow-listed in `next.config.ts`.
