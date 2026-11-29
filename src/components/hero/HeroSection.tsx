"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { useGSAP } from "@gsap/react";
import { ArrowDown } from "lucide-react";
import { gsap, ScrollTrigger } from "@/lib/gsap";
import { buildWhatsAppUrl } from "@/lib/whatsapp";

const MIN_TIME_DELTA = 1 / 60;

export function HeroSection() {
  const containerRef = useRef<HTMLElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const stateARef = useRef<HTMLDivElement>(null);
  const stateBRef = useRef<HTMLDivElement>(null);
  const scrollCueRef = useRef<HTMLButtonElement>(null);

  const [videoError, setVideoError] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);

  // Track prefers-reduced-motion reactively
  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReducedMotion(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  useGSAP(
    () => {
      const container = containerRef.current;
      const video = videoRef.current;
      const stateA = stateARef.current;
      const stateB = stateBRef.current;
      const scrollCue = scrollCueRef.current;
      if (!container || !video || reducedMotion || videoError) return;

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
            ? "/videos/hero-mobile.mp4"
            : "/videos/hero.mp4";
          const pinEnd = isMobile ? "+=200%" : "+=250%";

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

          window.scrollTo({ top: 0, behavior: "instant" });

          if (stateA) gsap.set(stateA, { opacity: 1, y: 0, pointerEvents: "auto" });
          if (stateB) gsap.set(stateB, { opacity: 0, y: 16, pointerEvents: "none" });
          if (scrollCue) gsap.set(scrollCue, { opacity: 1, y: 0 });

          const proxy = { progress: 0 };
          const activeTl: gsap.core.Timeline | null = gsap.timeline({
            scrollTrigger: {
              trigger: container,
              start: "top top",
              end: pinEnd,
              pin: true,
              scrub: 0.25,
              anticipatePin: 1,
              refreshPriority: 1,
              invalidateOnRefresh: true,
              onUpdate: (self) => {
                const p = self.progress;
                if (stateA) {
                  stateA.style.pointerEvents = p < 0.35 ? "auto" : "none";
                }
                if (stateB) {
                  stateB.style.pointerEvents = p >= 0.85 ? "auto" : "none";
                }
              },
            },
          });

          // Video scrub across normalized 0..1 timeline duration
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

          // State A fades out by ~35% of pin progress
          if (stateA) {
            activeTl.to(
              stateA,
              { opacity: 0, y: -16, duration: 0.35, ease: "power2.out" },
              0
            );
          }

          // Scroll cue fades out right after first scroll
          if (scrollCue) {
            activeTl.to(
              scrollCue,
              { opacity: 0, y: 8, duration: 0.1, ease: "power2.out" },
              0
            );
          }

          // State B fades in over the last 15% of pin progress
          if (stateB) {
            activeTl.fromTo(
              stateB,
              { opacity: 0, y: 16 },
              { opacity: 1, y: 0, duration: 0.15, ease: "power2.out" },
              0.85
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
    { scope: containerRef, dependencies: [reducedMotion, videoError] }
  );

  function handleScrollExplore() {
    const target = document.querySelector("[data-hero-next]");
    if (target) {
      target.scrollIntoView({ behavior: reducedMotion ? "auto" : "smooth" });
    }
  }

  const showStaticFallback = reducedMotion || videoError;
  const whatsappUrl = buildWhatsAppUrl({ topic: "Plan an occasion" });

  return (
    <section
      ref={containerRef}
      aria-label="Hero"
      className="relative w-full h-[100svh] overflow-hidden bg-[color:var(--band)] text-[color:var(--band-ink)]"
    >
      {showStaticFallback ? (
        <Image
          src="/images/hero-poster-end.jpg"
          alt="ZAVÉRAYA ballroom staging with emerald and ivory drapery"
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
      ) : (
        <video
          ref={videoRef}
          muted
          playsInline
          preload="auto"
          poster="/images/hero-poster.jpg"
          aria-hidden="true"
          onError={() => setVideoError(true)}
          className="absolute inset-0 w-full h-full object-cover"
        />
      )}

      {/* Bottom-to-top gradient scrim for AA/AAA text legibility */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#06120D]/90 via-[#06120D]/55 to-[#06120D]/35"
      />

      {showStaticFallback ? (
        /* Static fallback (reduced-motion or video error): final readable state with no pin */
        <div className="relative z-10 h-full w-full max-w-5xl mx-auto flex flex-col items-center justify-center px-4 sm:px-6 lg:px-8 text-center pt-16 pb-20">
          <p className="text-xs uppercase tracking-[0.2em] text-[color:var(--band-brass)] font-medium mb-4">
            ZAVÉRAYA · Event décor &amp; production
          </p>
          <h1
            className="font-[family-name:var(--font-display)] font-medium leading-[1.03] tracking-tight text-[color:var(--band-ink)] mb-4 max-w-4xl"
            style={{ fontSize: "var(--text-hero)" }}
          >
            Every occasion, beautifully staged.
          </h1>
          <p className="font-[family-name:var(--font-display)] italic text-xl sm:text-2xl text-[color:var(--band-brass)] mb-4">
            Built around your occasion.
          </p>
          <p className="text-base md:text-lg text-[color:var(--band-ink-muted)] max-w-2xl mb-8 leading-relaxed">
            We design, build and style the room for weddings, corporate
            evenings, private dinners, milestones and memorials. Serving Lagos,
            Abuja and destination venues with full in-house production.
          </p>
          <HeroCtas whatsappUrl={whatsappUrl} />
        </div>
      ) : (
        /* Scroll-linked copy states A and B */
        <div className="relative z-10 h-full w-full max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* State A — visible on initial load */}
          <div
            ref={stateARef}
            data-hero-state="a"
            className="absolute inset-0 flex flex-col items-center justify-center text-center px-4 sm:px-6 pt-16 pb-20"
          >
            <p className="text-xs uppercase tracking-[0.2em] text-[color:var(--band-brass)] font-medium mb-4">
              ZAVÉRAYA · Event décor &amp; production
            </p>
            <h1
              className="font-[family-name:var(--font-display)] font-medium leading-[1.03] tracking-tight text-[color:var(--band-ink)] mb-5 max-w-4xl"
              style={{ fontSize: "var(--text-hero)" }}
            >
              Every occasion, beautifully staged.
            </h1>
            <p className="text-base md:text-lg text-[color:var(--band-ink-muted)] max-w-2xl mb-9 leading-relaxed">
              We design, build and style the room for weddings, corporate
              evenings, private dinners, milestones and memorials. Serving
              Lagos, Abuja and destination venues with full in-house production.
            </p>
            <HeroCtas whatsappUrl={whatsappUrl} />
          </div>

          {/* State B — fades in over the final 15% of the pin */}
          <div
            ref={stateBRef}
            data-hero-state="b"
            style={{ opacity: 0, pointerEvents: "none" }}
            className="absolute inset-0 flex flex-col items-center justify-center text-center px-4 sm:px-6 pt-16 pb-20"
          >
            <p className="text-xs uppercase tracking-[0.2em] text-[color:var(--band-brass)] font-medium mb-4">
              Lagos · Abuja · Destination &amp; Diaspora
            </p>
            <h2 className="font-[family-name:var(--font-display)] text-4xl sm:text-5xl md:text-6xl font-medium leading-[1.08] tracking-tight text-[color:var(--band-ink)] mb-8 max-w-3xl">
              Built around your occasion.
            </h2>
            <HeroCtas whatsappUrl={whatsappUrl} />
          </div>
        </div>
      )}

      {/* Accessible Scroll Cue button */}
      <button
        ref={scrollCueRef}
        type="button"
        onClick={handleScrollExplore}
        aria-label="Scroll to explore"
        data-hero-scroll-cue
        className="absolute bottom-6 left-1/2 -translate-x-1/2 z-20 inline-flex items-center gap-2 px-4 py-2 min-h-[44px] min-w-[44px] rounded-full text-xs uppercase tracking-[0.18em] text-[color:var(--band-ink)] bg-[#06120D]/60 border border-[color:var(--band-ink)]/25 backdrop-blur-sm hover:border-[color:var(--band-brass)] hover:text-[color:var(--band-brass)] transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[color:var(--band-brass)]"
      >
        <span>Scroll</span>
        <ArrowDown className="w-3.5 h-3.5" aria-hidden="true" />
      </button>
    </section>
  );
}

function HeroCtas({ whatsappUrl }: { whatsappUrl: string }) {
  return (
    <div className="flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4 w-full sm:w-auto">
      <a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full bg-[color:var(--emerald)] text-white font-medium text-sm sm:text-base min-h-[48px] w-full sm:w-auto hover:opacity-90 transition-opacity duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
      >
        Plan your occasion on WhatsApp
      </a>
      <Link
        href="/events"
        className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full border border-[color:var(--band-ink)]/45 bg-[#06120D]/45 text-[color:var(--band-ink)] font-medium text-sm sm:text-base min-h-[48px] w-full sm:w-auto backdrop-blur-sm hover:border-[color:var(--band-brass)] hover:text-[color:var(--band-brass)] transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[color:var(--band-brass)]"
      >
        Explore styles
      </Link>
    </div>
  );
}
