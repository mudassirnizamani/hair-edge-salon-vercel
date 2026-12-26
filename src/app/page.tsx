import { Footer } from "@/components/Footer";
import { Hero } from "@/components/Hero";
import { LookbookGallery } from "@/components/LookbookGallery";
import { Marquee } from "@/components/Marquee";
import { Navbar } from "@/components/Navbar";
import { RevealObserver } from "@/components/RevealObserver";
import { ServiceMenu } from "@/components/ServiceMenu";
import { StylistGrid } from "@/components/StylistGrid";
import { TestimonialsAndFaq } from "@/components/TestimonialsAndFaq";
import { TiltObserver } from "@/components/TiltObserver";
import { salon, weeklyHours } from "@/data/salonData";

const DAY_NAMES = [
  "Sunday",
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
];

/** schema.org markup so search engines can show hours, phone and location. */
const jsonLd = {
  "@context": "https://schema.org",
  "@type": "HairSalon",
  name: `${salon.name} Salon`,
  telephone: salon.phone.tel,
  address: {
    "@type": "PostalAddress",
    streetAddress: salon.address.lines[0],
    addressLocality: "Islamabad",
    addressCountry: "PK",
  },
  openingHoursSpecification: weeklyHours.flatMap((day) =>
    day.ranges.map((range) => ({
      "@type": "OpeningHoursSpecification",
      dayOfWeek: DAY_NAMES[day.dayIndex],
      opens: range.open,
      closes: range.close,
    })),
  ),
};

export default function Home() {
  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-full focus:bg-ink focus:px-5 focus:py-3 focus:text-sm focus:font-semibold focus:text-canvas"
      >
        Skip to content
      </a>
      <Navbar />
      <main id="main">
        <Hero />
        <Marquee />
        <ServiceMenu />
        <StylistGrid />
        <LookbookGallery />
        <TestimonialsAndFaq />
      </main>
      <Footer />
      <RevealObserver />
      <TiltObserver />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
    </>
  );
}
