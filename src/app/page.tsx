import type { Metadata } from "next";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: siteConfig.brandName,
  description: siteConfig.description,
};

export default function HomePage() {
  return (
    <div className="flex flex-col min-h-screen">
      {/* Hero placeholder — replaced at T5 */}
      <section
        className="flex-1 flex flex-col items-center justify-center min-h-[80vh] bg-[color:var(--band-bg)] text-[color:var(--band-text)] px-4 text-center"
        aria-label="Hero"
      >
        <p className="text-xs uppercase tracking-widest text-[color:var(--band-muted)] mb-4">
          ZAVÉRAYA · Event décor &amp; production
        </p>
        <h1 className="font-[var(--font-cormorant)] text-4xl md:text-6xl lg:text-7xl font-medium leading-tight mb-6 max-w-3xl">
          Every occasion, beautifully staged.
        </h1>
        <p className="text-base md:text-lg text-[color:var(--band-muted)] max-w-xl mb-10">
          We design, build and style the room for weddings, corporate evenings,
          private dinners, milestones and memorials across Lagos, Abuja and
          destination venues.
        </p>
        <a
          href={`https://wa.me/${siteConfig.whatsappDigits}?text=${encodeURIComponent("Hello ZAVÉRAYA,\nTopic: Enquiry")}`}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 px-8 py-4 rounded-full bg-[color:var(--emerald)] text-white font-medium min-h-[52px] hover:opacity-90 transition-opacity duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
        >
          Plan your occasion on WhatsApp
        </a>
      </section>

      {/* Marker for hero CTA "scroll down" target — T7 */}
      <section
        data-hero-next
        className="py-24 px-4 text-center"
        aria-label="Coming soon"
      >
        <p className="text-sm text-[color:var(--text-secondary)]">
          More sections coming soon — building in progress (T5+).
        </p>
      </section>
    </div>
  );
}
