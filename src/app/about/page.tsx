import type { Metadata } from "next";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { siteConfig } from "@/config/site";
import { faqs } from "@/data/faq";
import { buildWhatsAppUrl } from "@/lib/whatsapp";
import { PastEventsSection } from "@/components/shared/PastEventsSection";
import { FaqSection } from "@/components/shared/FaqSection";
import { JsonLd } from "@/components/seo/JsonLd";

export const metadata: Metadata = {
  title: "About ZAVÉRAYA",
  description:
    "Learn about ZAVÉRAYA — our studio philosophy, in-house production team, and how we stage every occasion with equal care.",
  alternates: { canonical: "/about" },
};

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((item) => ({
    "@type": "Question",
    name: item.question,
    acceptedAnswer: {
      "@type": "Answer",
      text: item.answer,
    },
  })),
};

const VALUES = [
  {
    title: "Proportion & craft",
    body: "Every arch, backdrop, and floral canopy is scaled to the room's ceiling height and sightlines—fabricated in our own workshop so materials fit seamlessly.",
  },
  {
    title: "Calm execution",
    body: "Our carpentry, floral, draping, and lighting crews manage load-in, live event support, and next-morning strike so hosts never have to chase vendors.",
  },
  {
    title: "Discretion & care",
    body: "We treat celebratory milestones, executive galas, private family dinners, and memorial tributes with equal respect—and honour strict privacy when requested.",
  },
] as const;

export default function AboutPage() {
  return (
    <div>
      <JsonLd data={faqJsonLd} />
      {/* Story & Values */}
      <section className="pt-24 sm:pt-28 pb-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="max-w-3xl mb-14">
          <p className="text-xs uppercase tracking-[0.2em] text-[color:var(--brass-ink)] font-medium mb-3">
            About the studio
          </p>
          <h1 className="font-[family-name:var(--font-display)] text-4xl md:text-6xl font-medium tracking-tight leading-[1.06] mb-6 text-[color:var(--ink)]">
            A production studio built for rooms that hold meaning.
          </h1>
          {/* TODO(client): confirm studio founding story, year, and team size before launch */}
          <div className="space-y-4 text-base sm:text-lg text-[color:var(--ink-muted)] leading-relaxed">
            <p>
              ZAVÉRAYA is an event decoration and production studio serving
              Lagos, Abuja, and destination venues. Rather than assembling
              disconnected rentals, our in-house designers, carpenters,
              florists, and lighting technicians build cohesive environments from
              a single brief.
            </p>
            <p>
              Whether staging a five-hundred-guest ballroom wedding, a brand
              launch for senior executives, an intimate fortieth birthday dinner,
              a family naming ceremony, or a quiet memorial tribute, we bring
              the same architectural discipline and calm attention to detail.
            </p>
          </div>
        </div>

        {/* Studio & Materials Photography */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
          <div className="relative aspect-[16/10] w-full overflow-hidden rounded-xl border border-[color:var(--border)] bg-[color:var(--band)]">
            <Image
              src="/images/about/studio-workshop.webp"
              alt="ZAVÉRAYA production workshop with custom arches, floral vessels, and lighting hardware"
              fill
              priority
              sizes="(max-width: 768px) 100vw, 50vw"
              className="object-cover"
            />
          </div>
          <div className="relative aspect-[16/10] w-full overflow-hidden rounded-xl border border-[color:var(--border)] bg-[color:var(--band)]">
            <Image
              src="/images/about/materials-flatlay.webp"
              alt="Flat-lay of emerald velvet, warm ivory linen, brushed brass hardware, and floral samples"
              fill
              sizes="(max-width: 768px) 100vw, 50vw"
              className="object-cover"
            />
          </div>
        </div>

        {/* Values (3) */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          {VALUES.map((val) => (
            <div
              key={val.title}
              className="rounded-xl border border-[color:var(--border)] bg-[color:var(--surface-elevated)] p-6 sm:p-7 space-y-2.5"
            >
              <h2 className="font-[family-name:var(--font-display)] text-2xl font-medium text-[color:var(--ink)]">
                {val.title}
              </h2>
              <p className="text-sm text-[color:var(--ink-muted)] leading-relaxed">
                {val.body}
              </p>
            </div>
          ))}
        </div>

        {/* Service-area strip */}
        <div className="rounded-xl border border-[color:var(--border)] bg-[color:var(--band)] text-[color:var(--band-ink)] px-6 py-4 text-center text-xs sm:text-sm uppercase tracking-[0.2em] text-[color:var(--band-brass)]">
          {siteConfig.serviceAreaStrip}
        </div>
      </section>

      <PastEventsSection />
      <FaqSection />

      {/* Closing WhatsApp CTA */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto text-center">
        <h2 className="font-[family-name:var(--font-display)] text-3xl sm:text-4xl font-medium text-[color:var(--ink)] mb-4">
          Planning an upcoming occasion?
        </h2>
        <p className="text-base text-[color:var(--ink-muted)] max-w-xl mx-auto mb-8">
          Share your date and venue with our producers to begin an itemised
          concept and quote.
        </p>
        <a
          href={buildWhatsAppUrl({ topic: "About page enquiry" })}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full bg-[color:var(--emerald)] text-[color:var(--emerald-on)] text-sm font-medium min-h-[48px] hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[color:var(--focus)]"
        >
          <span>Chat with us on WhatsApp</span>
          <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
        </a>
      </section>
    </div>
  );
}
