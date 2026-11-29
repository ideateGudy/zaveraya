"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import { ArrowUpRight } from "lucide-react";
import { EVENT_TYPES, EVENT_TYPE_META } from "@/config/site";
import { events } from "@/data/events";
import { getEventCountByType } from "@/lib/events";
import { revealOnScroll } from "@/lib/reveal";

export function OccasionsSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const cleanup = revealOnScroll("[data-occasion-reveal]", {
        y: 20,
        duration: 0.6,
        stagger: 0.07,
      });
      return cleanup;
    },
    { scope: sectionRef }
  );

  return (
    <section
      ref={sectionRef}
      id="occasions"
      data-hero-next
      aria-labelledby="occasions-heading"
      className="py-[var(--section-py)] bg-[color:var(--surface)] text-[color:var(--ink)]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="max-w-2xl mb-12 md:mb-16" data-occasion-reveal>
          <p className="text-xs uppercase tracking-[0.2em] text-[color:var(--brass-ink)] font-medium mb-3">
            Occasions we stage
          </p>
          <h2
            id="occasions-heading"
            className="font-[family-name:var(--font-display)] font-medium leading-[1.08] tracking-tight text-[length:var(--text-2xl)] mb-4"
          >
            One studio. Every kind of occasion.
          </h2>
          <p className="text-base text-[color:var(--ink-muted)] leading-relaxed">
            Whether you are welcoming three hundred guests into a ballroom or
            gathering twenty people around a quiet family table, we design,
            build, and style the entire room.
          </p>
        </div>

        {/* Asymmetric editorial grid: 1 large lead tile + 4 secondary tiles on desktop */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-4 lg:gap-5">
          {EVENT_TYPES.map((type, idx) => {
            const meta = EVENT_TYPE_META[type];
            const count = getEventCountByType(type);
            const sample = events.find((item) => item.eventType === type);
            const cover = sample?.images["stage-focal"][0];
            const isLead = idx === 0;
            const isMemorial = type === "funerals-memorials";

            return (
              <Link
                key={type}
                href={`/events?type=${type}`}
                data-occasion-reveal
                className={[
                  "group relative overflow-hidden rounded-xl border border-[color:var(--border)]",
                  "bg-[color:var(--band)] text-[color:var(--band-ink)]",
                  "flex flex-col justify-end p-5 sm:p-6 min-h-[280px]",
                  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[color:var(--emerald)]",
                  isLead
                    ? "sm:col-span-2 lg:col-span-6 lg:row-span-2 lg:min-h-[620px]"
                    : "lg:col-span-3 lg:min-h-[300px]",
                ].join(" ")}
              >
                {cover ? (
                  <Image
                    src={cover.src}
                    alt={`${meta.label} — ${cover.alt}`}
                    fill
                    sizes={
                      isLead
                        ? "(max-width: 1024px) 100vw, 50vw"
                        : "(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                    }
                    className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                  />
                ) : null}

                {/* Dark gradient scrim for AA contrast in both light & dark modes */}
                <div
                  aria-hidden="true"
                  className={[
                    "absolute inset-0 transition-opacity duration-300",
                    isMemorial
                      ? "bg-gradient-to-t from-[#06120D]/95 via-[#06120D]/70 to-[#06120D]/35"
                      : "bg-gradient-to-t from-[#06120D]/92 via-[#06120D]/55 to-[#06120D]/20",
                  ].join(" ")}
                />

                <div className="relative z-10 flex flex-col gap-2">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs uppercase tracking-[0.16em] text-[color:var(--band-brass)] font-medium">
                      {count} {count === 1 ? "style" : "styles"}
                    </span>
                    <ArrowUpRight
                      className="w-4 h-4 text-[color:var(--band-ink-muted)] group-hover:text-[color:var(--band-brass)] transition-colors duration-200"
                      aria-hidden="true"
                    />
                  </div>
                  <h3
                    className={[
                      "font-[family-name:var(--font-display)] font-medium leading-[1.15] text-[color:var(--band-ink)] break-words",
                      isLead ? "text-3xl sm:text-4xl" : "text-xl xl:text-[1.375rem]",
                    ].join(" ")}
                  >
                    {meta.label}
                  </h3>
                  <p className="text-xs sm:text-sm text-[color:var(--band-ink-muted)] leading-snug">
                    {meta.description}
                  </p>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
