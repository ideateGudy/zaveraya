import { gsap, ScrollTrigger } from "@/lib/gsap";

export interface RevealOptions {
  y?: number;
  duration?: number;
  stagger?: number;
  start?: string;
}

/**
 * Self-healing scroll reveal helper.
 * Animates only transform (y <= 24px) and opacity, 500-700ms, power2.out.
 * Handles onEnter, onEnterBack, and an onRefresh viewport check so elements
 * never remain stuck at opacity: 0 after client-side navigation.
 */
export function revealOnScroll(
  targets: gsap.TweenTarget,
  { y = 20, duration = 0.6, stagger = 0.08, start = "top 88%" }: RevealOptions = {},
): () => void {
  const elements = gsap.utils.toArray<HTMLElement>(targets);
  if (elements.length === 0) return () => {};

  const reducedMotion =
    typeof window !== "undefined" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (reducedMotion) {
    gsap.set(elements, { opacity: 1, y: 0, clearProps: "transform" });
    return () => {};
  }

  const clampedY = Math.min(Math.abs(y), 24);
  const clampedDuration = Math.min(Math.max(duration, 0.5), 0.7);
  const triggers: ScrollTrigger[] = [];

  const reveal = (el: HTMLElement, index: number) => {
    gsap.to(el, {
      opacity: 1,
      y: 0,
      duration: clampedDuration,
      delay: index * stagger,
      ease: "power2.out",
      overwrite: "auto",
    });
  };

  elements.forEach((el, index) => {
    gsap.set(el, { opacity: 0, y: clampedY });

    const st = ScrollTrigger.create({
      trigger: el,
      start,
      once: true,
      onEnter: () => reveal(el, index),
      onEnterBack: () => reveal(el, index),
      onRefresh: (self) => {
        if (self.progress > 0 || el.getBoundingClientRect().top < window.innerHeight * 0.92) {
          reveal(el, 0);
          self.kill();
        }
      },
    });

    triggers.push(st);
  });

  return () => {
    triggers.forEach((st) => st.kill());
  };
}
