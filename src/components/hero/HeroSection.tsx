"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { useGSAP } from "@gsap/react";
import { gsap, ScrollTrigger } from "@/lib/gsap";

interface HeroSectionProps {
  children?: React.ReactNode;
}

const MIN_TIME_DELTA = 1 / 30;

export function HeroSection({ children }: HeroSectionProps) {
  const containerRef = useRef<HTMLElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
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

          // Swap source cleanly when breakpoint changes
          if (!video.getAttribute("src")?.endsWith(targetSrc)) {
            video.setAttribute("src", targetSrc);
            video.load();
          }

          let activeTl: gsap.core.Timeline | null = null;
          let rafId: number | null = null;
          let cancelled = false;
          let lastAppliedTime = -1;
          let pendingTime = 0;

          const flushTime = () => {
            rafId = null;
            if (cancelled) return;
            if (Math.abs(pendingTime - lastAppliedTime) >= MIN_TIME_DELTA) {
              video.currentTime = pendingTime;
              lastAppliedTime = pendingTime;
            }
          };

          const setupScrollScrub = () => {
            if (cancelled) return;
            const duration = video.duration;
            if (!Number.isFinite(duration) || duration <= 0) return;

            const maxTime = Math.max(0, duration - 0.05);
            window.scrollTo({ top: 0, behavior: "instant" });

            const proxy = { time: 0 };
            activeTl = gsap.timeline({
              scrollTrigger: {
                trigger: container,
                start: "top top",
                end: pinEnd,
                pin: true,
                scrub: true,
                anticipatePin: 1,
                refreshPriority: 1,
                invalidateOnRefresh: true,
              },
            });

            activeTl.to(proxy, {
              time: maxTime,
              ease: "none",
              onUpdate: () => {
                pendingTime = Math.min(maxTime, Math.max(0, proxy.time));
                if (rafId === null) {
                  rafId = requestAnimationFrame(flushTime);
                }
              },
            });

            ScrollTrigger.refresh();
          };

          const onLoadedMetadata = () => {
            setupScrollScrub();
          };

          if (video.readyState >= 1 && Number.isFinite(video.duration)) {
            setupScrollScrub();
          } else {
            video.addEventListener("loadedmetadata", onLoadedMetadata, {
              once: true,
            });
          }

          return () => {
            cancelled = true;
            video.removeEventListener("loadedmetadata", onLoadedMetadata);
            if (rafId !== null) {
              cancelAnimationFrame(rafId);
              rafId = null;
            }
            activeTl?.scrollTrigger?.kill();
            activeTl?.kill();
            activeTl = null;
          };
        }
      );

      return () => {
        mm.revert();
      };
    },
    { scope: containerRef, dependencies: [reducedMotion, videoError] }
  );

  const showStaticFallback = reducedMotion || videoError;

  return (
    <section
      ref={containerRef}
      aria-label="Hero"
      className="relative w-full h-[100svh] overflow-hidden bg-[color:var(--band-bg)] text-[color:var(--band-text)]"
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

      {/* Subtle bottom-to-top gradient scrim for text legibility */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[color:var(--band-bg)]/85 via-[color:var(--band-bg)]/35 to-[color:var(--band-bg)]/30"
      />

      {/* Foreground content slot (populated fully at T6) */}
      <div className="relative z-10 h-full w-full flex flex-col items-center justify-center px-4 sm:px-6 lg:px-8 text-center">
        {children}
      </div>
    </section>
  );
}
