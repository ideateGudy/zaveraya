"use client";

import { useRef, useState } from "react";
import { useGSAP } from "@gsap/react";
import { ChevronDown } from "lucide-react";
import { faqs } from "@/data/faq";
import { revealOnScroll } from "@/lib/reveal";

export function FaqSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [openId, setOpenId] = useState<string | null>(faqs[0]?.id ?? null);

  useGSAP(
    () => {
      const cleanup = revealOnScroll("[data-faq-reveal]", {
        y: 20,
        duration: 0.6,
        stagger: 0.06,
      });
      return cleanup;
    },
    { scope: sectionRef }
  );

  return (
    <section
      ref={sectionRef}
      id="faq"
      aria-labelledby="faq-heading"
      className="py-[var(--section-py)] bg-[color:var(--surface-elevated)] border-y border-[color:var(--border)] text-[color:var(--ink)]"
    >
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-10 md:mb-12" data-faq-reveal>
          <p className="text-xs uppercase tracking-[0.2em] text-[color:var(--brass-ink)] font-medium mb-3">
            Questions
          </p>
          <h2
            id="faq-heading"
            className="font-[family-name:var(--font-display)] font-medium leading-[1.08] tracking-tight text-[length:var(--text-2xl)]"
          >
            Frequently asked questions
          </h2>
        </div>

        <div
          className="divide-y divide-[color:var(--border)] border-y border-[color:var(--border)]"
          data-faq-reveal
        >
          {faqs.map((item) => {
            const isOpen = openId === item.id;
            const btnId = `faq-btn-${item.id}`;
            const panelId = `faq-panel-${item.id}`;

            return (
              <div key={item.id}>
                <h3>
                  <button
                    id={btnId}
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => setOpenId(isOpen ? null : item.id)}
                    className="w-full flex items-center justify-between gap-4 py-5 text-left min-h-[52px] text-base sm:text-lg font-medium text-[color:var(--ink)] hover:text-[color:var(--emerald-ink)] transition-colors focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[color:var(--focus)]"
                  >
                    <span>{item.question}</span>
                    <ChevronDown
                      className={[
                        "w-5 h-5 flex-shrink-0 text-[color:var(--brass-ink)] transition-transform duration-200",
                        isOpen ? "rotate-180" : "rotate-0",
                      ].join(" ")}
                      aria-hidden="true"
                    />
                  </button>
                </h3>
                <div
                  id={panelId}
                  role="region"
                  aria-labelledby={btnId}
                  hidden={!isOpen}
                  className="pb-5 pr-8 text-sm sm:text-base text-[color:var(--ink-muted)] leading-relaxed"
                >
                  {item.answer}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
