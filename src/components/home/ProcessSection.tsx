"use client";

import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import { processSteps } from "@/data/process";
import { revealOnScroll } from "@/lib/reveal";

export function ProcessSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const cleanup = revealOnScroll("[data-process-reveal]", {
        y: 20,
        duration: 0.6,
        stagger: 0.08,
      });
      return cleanup;
    },
    { scope: sectionRef }
  );

  return (
    <section
      ref={sectionRef}
      id="how-we-work"
      aria-labelledby="how-we-work-heading"
      className="py-[var(--section-py)] bg-[color:var(--surface)] text-[color:var(--ink)]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-12 md:mb-16" data-process-reveal>
          <p className="text-xs uppercase tracking-[0.2em] text-[color:var(--brass-ink)] font-medium mb-3">
            How we work
          </p>
          <h2
            id="how-we-work-heading"
            className="font-[family-name:var(--font-display)] font-medium leading-[1.08] tracking-tight text-[length:var(--text-2xl)] mb-4"
          >
            From first brief to final strike.
          </h2>
          <p className="text-base text-[color:var(--ink-muted)] leading-relaxed">
            A calm, structured production process—so you know what is happening
            at every stage without chasing vendors.
          </p>
        </div>

        <ol className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          {processSteps.map((item) => (
            <li
              key={item.step}
              data-process-reveal
              className="relative flex flex-col gap-3 pt-6 border-t border-[color:var(--border)]"
            >
              <span
                aria-hidden="true"
                className="font-[family-name:var(--font-display)] text-3xl font-medium text-[color:var(--brass-ink)]"
              >
                0{item.step}
              </span>
              <h3 className="font-[family-name:var(--font-display)] text-2xl font-medium text-[color:var(--ink)]">
                {item.title}
              </h3>
              <p className="text-sm text-[color:var(--ink-muted)] leading-relaxed">
                {item.summary}
              </p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
