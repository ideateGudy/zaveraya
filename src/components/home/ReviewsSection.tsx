"use client";

import { useEffect, useRef, useState } from "react";
import { useGSAP } from "@gsap/react";
import { ArrowUpRight, Pause, Play, Star } from "lucide-react";
import { siteConfig } from "@/config/site";
import { reviews } from "@/data/reviews";
import { gsap } from "@/lib/gsap";
import { revealOnScroll } from "@/lib/reveal";
import { AllReviewsModal } from "@/components/home/AllReviewsModal";
import type { Review } from "@/types";

// T21 hook: do not emit AggregateRating or Review JSON-LD while reviews[].isPlaceholder is true.

export function ReviewsSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const row1Ref = useRef<HTMLDivElement>(null);
  const row2Ref = useRef<HTMLDivElement>(null);
  const tween1Ref = useRef<gsap.core.Tween | null>(null);
  const tween2Ref = useRef<gsap.core.Tween | null>(null);

  const [userPaused, setUserPaused] = useState(false);
  const [interactionPaused, setInteractionPaused] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReducedMotion(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  const isPaused = userPaused || interactionPaused || modalOpen;

  // Pause/resume GSAP marquee timelines cleanly
  useEffect(() => {
    const paused = isPaused || reducedMotion;
    if (tween1Ref.current) tween1Ref.current.paused(paused);
    if (tween2Ref.current) tween2Ref.current.paused(paused);
  }, [isPaused, reducedMotion]);

  useGSAP(
    () => {
      const cleanupReveal = revealOnScroll("[data-reviews-reveal]", {
        y: 20,
        duration: 0.6,
        stagger: 0.08,
      });

      if (!reducedMotion && row1Ref.current && row2Ref.current) {
        tween1Ref.current = gsap.to(row1Ref.current, {
          xPercent: -50,
          duration: 34,
          ease: "none",
          repeat: -1,
        });

        tween2Ref.current = gsap.fromTo(
          row2Ref.current,
          { xPercent: -50 },
          {
            xPercent: 0,
            duration: 38,
            ease: "none",
            repeat: -1,
          }
        );
      }

      return () => {
        cleanupReveal();
        tween1Ref.current?.kill();
        tween2Ref.current?.kill();
        tween1Ref.current = null;
        tween2Ref.current = null;
      };
    },
    { scope: sectionRef, dependencies: [reducedMotion] }
  );

  const row1Items = reviews.slice(0, 3);
  const row2Items = reviews.slice(3, 6);

  return (
    <section
      ref={sectionRef}
      id="reviews"
      aria-labelledby="reviews-heading"
      className="py-[var(--section-py)] bg-[color:var(--surface)] text-[color:var(--ink)] overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div
          className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10 md:mb-12"
          data-reviews-reveal
        >
          <div>
            <p className="text-xs uppercase tracking-[0.2em] text-[color:var(--brass-ink)] font-medium mb-3">
              Client words
            </p>
            <h2
              id="reviews-heading"
              className="font-[family-name:var(--font-display)] font-medium leading-[1.08] tracking-tight text-[length:var(--text-2xl)] mb-3"
            >
              What clients say
            </h2>
            {/* TODO(client): replace rating & reviewCount in src/config/site.ts */}
            <p className="inline-flex items-center gap-2 text-sm text-[color:var(--ink-muted)]">
              <Star className="w-4 h-4 fill-current text-[color:var(--brass-ink)]" aria-hidden="true" />
              <span className="font-medium text-[color:var(--ink)]">
                {siteConfig.reviews.rating}
              </span>
              <span>· {siteConfig.reviews.reviewCount} reviews</span>
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            {!reducedMotion ? (
              <button
                type="button"
                aria-pressed={userPaused}
                onClick={() => setUserPaused((v) => !v)}
                aria-label={userPaused ? "Play reviews marquee" : "Pause reviews marquee"}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full border border-[color:var(--border)] bg-[color:var(--surface-elevated)] text-sm font-medium min-h-[44px] text-[color:var(--ink)] hover:border-[color:var(--brass)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[color:var(--focus)]"
              >
                {userPaused ? (
                  <Play className="w-4 h-4" aria-hidden="true" />
                ) : (
                  <Pause className="w-4 h-4" aria-hidden="true" />
                )}
                <span>{userPaused ? "Play" : "Pause"}</span>
              </button>
            ) : null}

            <button
              type="button"
              onClick={() => setModalOpen(true)}
              className="inline-flex items-center px-5 py-2.5 rounded-full border border-[color:var(--border)] bg-[color:var(--surface-elevated)] text-sm font-medium min-h-[44px] text-[color:var(--ink)] hover:border-[color:var(--brass)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[color:var(--focus)]"
            >
              Read all reviews
            </button>

            <a
              href={siteConfig.reviews.googleReviewUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full bg-[color:var(--emerald)] text-[color:var(--emerald-on)] text-sm font-medium min-h-[44px] hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[color:var(--focus)]"
            >
              <span>Review us on Google</span>
              <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>

      {/* Marquee tracks (static horizontal scroll under reduced-motion) */}
      <div
        data-reviews-reveal
        onMouseEnter={() => setInteractionPaused(true)}
        onMouseLeave={() => setInteractionPaused(false)}
        onTouchStart={() => setInteractionPaused(true)}
        onTouchEnd={() => setInteractionPaused(false)}
        onFocusCapture={() => setInteractionPaused(true)}
        onBlurCapture={(e) => {
          if (!e.currentTarget.contains(e.relatedTarget as Node | null)) {
            setInteractionPaused(false);
          }
        }}
        className="space-y-4"
      >
        <div className={reducedMotion ? "overflow-x-auto px-4 sm:px-6 lg:px-8" : "overflow-hidden"}>
          <div
            ref={row1Ref}
            data-marquee-row="1"
            className="flex gap-4 w-max"
          >
            {(reducedMotion ? row1Items : [...row1Items, ...row1Items]).map(
              (rev, idx) => (
                <ReviewCard
                  key={`r1-${rev.id}-${idx}`}
                  review={rev}
                  isClone={!reducedMotion && idx >= row1Items.length}
                  onReadMore={() => setModalOpen(true)}
                />
              )
            )}
          </div>
        </div>

        <div className={reducedMotion ? "overflow-x-auto px-4 sm:px-6 lg:px-8" : "overflow-hidden"}>
          <div
            ref={row2Ref}
            data-marquee-row="2"
            className="flex gap-4 w-max"
          >
            {(reducedMotion ? row2Items : [...row2Items, ...row2Items]).map(
              (rev, idx) => (
                <ReviewCard
                  key={`r2-${rev.id}-${idx}`}
                  review={rev}
                  isClone={!reducedMotion && idx >= row2Items.length}
                  onReadMore={() => setModalOpen(true)}
                />
              )
            )}
          </div>
        </div>
      </div>

      <AllReviewsModal open={modalOpen} onClose={() => setModalOpen(false)} />
    </section>
  );
}

function ReviewCard({
  review,
  isClone,
  onReadMore,
}: {
  review: Review;
  isClone: boolean;
  onReadMore: () => void;
}) {
  return (
    <article
      aria-hidden={isClone || undefined}
      className="w-[300px] sm:w-[360px] flex-shrink-0 rounded-xl border border-[color:var(--border)] bg-[color:var(--surface-elevated)] p-5 sm:p-6 flex flex-col gap-3"
    >
      <div className="flex items-center gap-1 text-[color:var(--brass-ink)]">
        {Array.from({ length: review.rating }).map((_, idx) => (
          <Star key={idx} className="w-3.5 h-3.5 fill-current" aria-hidden="true" />
        ))}
      </div>

      <p className="text-sm text-[color:var(--ink)] leading-relaxed line-clamp-3 flex-1">
        &ldquo;{review.quote}&rdquo;
      </p>

      <div className="pt-3 border-t border-[color:var(--border)] flex items-center justify-between gap-2">
        <div className="min-w-0">
          <p className="text-xs font-medium text-[color:var(--ink)] truncate">
            {review.name}
          </p>
          <p className="text-xs text-[color:var(--ink-muted)] truncate">
            {review.occasionLabel}
          </p>
        </div>

        <button
          type="button"
          tabIndex={isClone ? -1 : undefined}
          onClick={onReadMore}
          className="text-xs font-medium text-[color:var(--emerald-ink)] hover:underline min-h-[44px] px-2 flex-shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[color:var(--focus)] rounded-sm"
        >
          Read more
        </button>
      </div>
    </article>
  );
}
