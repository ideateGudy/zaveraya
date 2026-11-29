"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { useGSAP } from "@gsap/react";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { gsap, ScrollTrigger } from "@/lib/gsap";
import { buildWhatsAppUrl } from "@/lib/whatsapp";

const MIN_TIME_DELTA = 1 / 60;

const CHAPTERS = [
  {
    index: 1,
    title: "Rigging & structure",
    body: "Custom arches, trusswork, and overhead frames are anchored and levelled to the room's exact proportions.",
  },
  {
    index: 2,
    title: "Styling & detail",
    body: "Drapery, table geometry, linens, brassware, and fresh floral installations are layered in place.",
  },
  {
    index: 3,
    title: "Lighting & finish",
    body: "Pin-spots, ambient washes, and candlelight are balanced so every table and focal point glows.",
  },
] as const;

export function ScrollVideoSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const pinTargetRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const caption0Ref = useRef<HTMLDivElement>(null);
  const caption1Ref = useRef<HTMLDivElement>(null);
  const caption2Ref = useRef<HTMLDivElement>(null);

  const [activeStep, setActiveStep] = useState(1);
  const [videoError, setVideoError] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReducedMotion(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  useGSAP(
    () => {
      const pinTarget = pinTargetRef.current;
      const video = videoRef.current;
      const c0 = caption0Ref.current;
      const c1 = caption1Ref.current;
      const c2 = caption2Ref.current;
      if (!pinTarget || !video || reducedMotion || videoError) return;

      ScrollTrigger.config({ ignoreMobileResize: true });

      const mm = gsap.matchMedia();

      mm.add(
        {
          isDesktop: "(min-width: 768px)",
          isMobile: "(max-width: 767px)",
        },
        (context) => {
          const isMobile = Boolean(context.conditions?.isMobile);
          const targetSrc = isMobile
            ? "/videos/section-mobile.mp4"
            : "/videos/section.mp4";
          const pinEnd = isMobile ? "+=180%" : "+=220%";

          if (!video.getAttribute("src")?.endsWith(targetSrc)) {
            video.setAttribute("src", targetSrc);
            video.load();
          }

          let maxTime = 0;
          let hasMetadata = false;
          let rafId: number | null = null;
          let cancelled = false;
          let lastAppliedTime = -1;
          let pendingTime = 0;

          const flushTime = () => {
            rafId = null;
            if (cancelled || !hasMetadata) return;
            if (video.seeking) {
              // Wait for the active frame decode to finish instead of aborting it mid-seek
              return;
            }
            if (Math.abs(pendingTime - lastAppliedTime) >= MIN_TIME_DELTA) {
              video.currentTime = pendingTime;
              lastAppliedTime = pendingTime;
            }
          };

          const onSeeked = () => {
            if (cancelled || !hasMetadata) return;
            if (
              Math.abs(pendingTime - lastAppliedTime) >= MIN_TIME_DELTA &&
              !video.seeking
            ) {
              video.currentTime = pendingTime;
              lastAppliedTime = pendingTime;
            }
          };

          video.addEventListener("seeked", onSeeked);

          const captureMetadata = () => {
            if (cancelled) return;
            const duration = video.duration;
            if (Number.isFinite(duration) && duration > 0) {
              maxTime = Math.max(0, duration - 0.05);
              hasMetadata = true;
            }
          };

          if (video.readyState >= 1 && Number.isFinite(video.duration)) {
            captureMetadata();
          } else {
            video.addEventListener("loadedmetadata", captureMetadata, {
              once: true,
            });
          }

          if (c0) gsap.set(c0, { opacity: 1, y: 0 });
          if (c1) gsap.set(c1, { opacity: 0, y: 16 });
          if (c2) gsap.set(c2, { opacity: 0, y: 16 });

          const proxy = { progress: 0 };
          const activeTl = gsap.timeline({
            scrollTrigger: {
              trigger: pinTarget,
              start: "top top",
              end: pinEnd,
              pin: true,
              scrub: 0.25,
              anticipatePin: 1,
              refreshPriority: 0,
              invalidateOnRefresh: true,
              onUpdate: (self) => {
                const p = self.progress;
                const step = p < 0.33 ? 1 : p < 0.66 ? 2 : 3;
                setActiveStep((prev) => (prev === step ? prev : step));
              },
            },
          });

          // Scrub video across 0..1
          activeTl.to(
            proxy,
            {
              progress: 1,
              duration: 1,
              ease: "none",
              onUpdate: () => {
                if (!hasMetadata) return;
                pendingTime = Math.min(maxTime, Math.max(0, proxy.progress * maxTime));
                if (rafId === null) {
                  rafId = requestAnimationFrame(flushTime);
                }
              },
            },
            0
          );

          // Caption 1: 0 -> 0.33 (fades out at 0.28..0.35)
          if (c0) {
            activeTl.to(
              c0,
              { opacity: 0, y: -12, duration: 0.07, ease: "power2.out" },
              0.28
            );
          }

          // Caption 2: 0.33 -> 0.66
          if (c1) {
            activeTl.fromTo(
              c1,
              { opacity: 0, y: 16 },
              { opacity: 1, y: 0, duration: 0.07, ease: "power2.out" },
              0.33
            );
            activeTl.to(
              c1,
              { opacity: 0, y: -12, duration: 0.07, ease: "power2.out" },
              0.61
            );
          }

          // Caption 3: 0.66 -> 1.00
          if (c2) {
            activeTl.fromTo(
              c2,
              { opacity: 0, y: 16 },
              { opacity: 1, y: 0, duration: 0.07, ease: "power2.out" },
              0.66
            );
          }

          ScrollTrigger.refresh();

          return () => {
            cancelled = true;
            video.removeEventListener("loadedmetadata", captureMetadata);
            video.removeEventListener("seeked", onSeeked);
            if (rafId !== null) {
              cancelAnimationFrame(rafId);
              rafId = null;
            }
            activeTl?.scrollTrigger?.kill();
            activeTl?.kill();
          };
        }
      );

      return () => {
        mm.revert();
      };
    },
    { scope: sectionRef, dependencies: [reducedMotion, videoError] }
  );

  const showStaticFallback = reducedMotion || videoError;
  const whatsappUrl = buildWhatsAppUrl({ topic: "Production enquiry" });

  return (
    <section
      ref={sectionRef}
      id="showcase"
      aria-labelledby="showcase-heading"
      className="bg-[color:var(--band)] text-[color:var(--band-ink)]"
    >
      {/* Heading above the pin */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 sm:pt-20 pb-10">
        <p className="text-xs uppercase tracking-[0.2em] text-[color:var(--band-brass)] font-medium mb-3">
          In production
        </p>
        <h2
          id="showcase-heading"
          className="font-[family-name:var(--font-display)] font-medium leading-[1.08] tracking-tight text-[length:var(--text-2xl)] mb-3"
        >
          Watch a room come together.
        </h2>
        <p className="text-base text-[color:var(--band-ink-muted)] max-w-2xl leading-relaxed">
          From bare structural rigging to balanced candlelight, see how our
          crew transforms an empty hall into a finished occasion.
        </p>
      </div>

      {/* Pinned 100svh video stage */}
      <div
        ref={pinTargetRef}
        data-showcase-pin
        className="relative w-full h-[100svh] overflow-hidden bg-[color:var(--band)]"
      >
        {showStaticFallback ? (
          <Image
            src="/images/section-poster-end.jpg"
            alt="Completed ZAVÉRAYA ballroom installation"
            fill
            sizes="100vw"
            className="object-cover"
          />
        ) : (
          <video
            ref={videoRef}
            muted
            playsInline
            preload="auto"
            poster="/images/section-poster.jpg"
            aria-hidden="true"
            onError={() => setVideoError(true)}
            className="absolute inset-0 w-full h-full object-cover"
          />
        )}

        {/* Scrim for caption legibility */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#06120D]/90 via-[#06120D]/35 to-[#06120D]/30"
        />

        {showStaticFallback ? (
          /* Reduced-motion / error static 3-chapter summary */
          <div className="relative z-10 h-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col justify-end pb-12 sm:pb-16">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {CHAPTERS.map((ch) => (
                <div
                  key={ch.index}
                  className="rounded-xl bg-[#06120D]/80 border border-[color:var(--band-border)] p-5 backdrop-blur-sm"
                >
                  <p className="text-xs uppercase tracking-[0.18em] text-[color:var(--band-brass)] mb-1.5">
                    {ch.index} / 3
                  </p>
                  <h3 className="font-[family-name:var(--font-display)] text-2xl font-medium text-[color:var(--band-ink)] mb-1.5">
                    {ch.title}
                  </h3>
                  <p className="text-sm text-[color:var(--band-ink-muted)] leading-relaxed">
                    {ch.body}
                  </p>
                </div>
              ))}
            </div>
          </div>
        ) : (
          /* Scroll-linked milestone captions + 1/3 indicator */
          <div className="relative z-10 h-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col justify-end pb-12 sm:pb-16">
            <div className="relative max-w-xl rounded-xl bg-[#06120D]/75 border border-[color:var(--band-border)] p-6 sm:p-7 backdrop-blur-sm min-h-[156px]">
              <p
                data-showcase-indicator
                className="text-xs uppercase tracking-[0.2em] text-[color:var(--band-brass)] font-medium mb-2"
              >
                {activeStep} / 3
              </p>

              <div className="relative min-h-[96px]">
                <div
                  ref={caption0Ref}
                  data-showcase-caption="0"
                  className="inset-0"
                >
                  <h3 className="font-[family-name:var(--font-display)] text-2xl sm:text-3xl font-medium text-[color:var(--band-ink)] mb-2">
                    {CHAPTERS[0].title}
                  </h3>
                  <p className="text-sm sm:text-base text-[color:var(--band-ink-muted)] leading-relaxed">
                    {CHAPTERS[0].body}
                  </p>
                </div>

                <div
                  ref={caption1Ref}
                  data-showcase-caption="1"
                  style={{ opacity: 0 }}
                  className="absolute inset-0"
                >
                  <h3 className="font-[family-name:var(--font-display)] text-2xl sm:text-3xl font-medium text-[color:var(--band-ink)] mb-2">
                    {CHAPTERS[1].title}
                  </h3>
                  <p className="text-sm sm:text-base text-[color:var(--band-ink-muted)] leading-relaxed">
                    {CHAPTERS[1].body}
                  </p>
                </div>

                <div
                  ref={caption2Ref}
                  data-showcase-caption="2"
                  style={{ opacity: 0 }}
                  className="absolute inset-0"
                >
                  <h3 className="font-[family-name:var(--font-display)] text-2xl sm:text-3xl font-medium text-[color:var(--band-ink)] mb-2">
                    {CHAPTERS[2].title}
                  </h3>
                  <p className="text-sm sm:text-base text-[color:var(--band-ink-muted)] leading-relaxed">
                    {CHAPTERS[2].body}
                  </p>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* CTA bar after the pin */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 border-t border-[color:var(--band-border)]">
        <div>
          <p className="font-[family-name:var(--font-display)] text-2xl sm:text-3xl font-medium text-[color:var(--band-ink)]">
            Ready to test palettes and layouts for your room?
          </p>
          <p className="text-sm text-[color:var(--band-ink-muted)] mt-1">
            Preview combinations in our virtual studio or message our producers directly.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 w-full sm:w-auto">
          <Link
            href="/studio"
            className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-[color:var(--emerald)] text-white text-sm font-medium min-h-[48px] hover:opacity-90 transition-opacity duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white whitespace-nowrap"
          >
            <span>Start your own design in the studio</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </Link>
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full border border-[color:var(--band-ink)]/40 text-[color:var(--band-ink)] text-sm font-medium min-h-[48px] hover:border-[color:var(--band-brass)] hover:text-[color:var(--band-brass)] transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[color:var(--band-brass)] whitespace-nowrap"
          >
            <span>WhatsApp us</span>
            <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}
