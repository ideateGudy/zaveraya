"use client";

import { useEffect, useRef } from "react";
import { ArrowUpRight, Star, X } from "lucide-react";
import { siteConfig } from "@/config/site";
import { reviews } from "@/data/reviews";
import { gsap } from "@/lib/gsap";

interface AllReviewsModalProps {
  open: boolean;
  onClose: () => void;
}

export function AllReviewsModal({ open, onClose }: AllReviewsModalProps) {
  const dialogRef = useRef<HTMLDivElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const closeBtnRef = useRef<HTMLButtonElement>(null);
  const prevFocusRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (!open) return;
    prevFocusRef.current = document.activeElement as HTMLElement | null;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    if (
      panelRef.current &&
      !window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      gsap.fromTo(
        panelRef.current,
        { opacity: 0, scale: 0.97, y: 12 },
        { opacity: 1, scale: 1, y: 0, duration: 0.25, ease: "power2.out" }
      );
    }

    const t = setTimeout(() => closeBtnRef.current?.focus(), 20);
    return () => {
      clearTimeout(t);
      document.body.style.overflow = prevOverflow;
      prevFocusRef.current?.focus();
    };
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        onClose();
        return;
      }
      if (e.key === "Tab" && dialogRef.current) {
        const focusable = dialogRef.current.querySelectorAll<HTMLElement>(
          'button, a, [tabindex]:not([tabindex="-1"])'
        );
        if (focusable.length === 0) return;
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      ref={dialogRef}
      role="dialog"
      aria-modal="true"
      aria-labelledby="all-reviews-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      className="fixed inset-0 z-[75] flex items-center justify-center bg-[#06120D]/80 backdrop-blur-sm p-3 sm:p-6"
    >
      <div
        ref={panelRef}
        className="flex flex-col w-full max-w-4xl max-h-[88vh] rounded-2xl border border-[color:var(--border)] bg-[color:var(--surface)] text-[color:var(--ink)] shadow-2xl overflow-hidden"
      >
        {/* Header (shrink-0) */}
        <div className="shrink-0 flex flex-wrap items-center justify-between gap-4 px-5 sm:px-6 py-4 border-b border-[color:var(--border)]">
          <div>
            <p className="text-xs uppercase tracking-[0.16em] text-[color:var(--brass-ink)] font-medium">
              {siteConfig.reviews.rating} ★ · {siteConfig.reviews.reviewCount} reviews
            </p>
            <h2
              id="all-reviews-title"
              className="font-[family-name:var(--font-display)] text-2xl sm:text-3xl font-medium"
            >
              What clients say
            </h2>
          </div>

          <div className="flex items-center gap-2.5">
            <a
              href={siteConfig.reviews.googleReviewUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full border border-[color:var(--border)] text-xs sm:text-sm font-medium min-h-[44px] text-[color:var(--ink)] hover:border-[color:var(--brass)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[color:var(--focus)]"
            >
              <span>Review us on Google</span>
              <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
            </a>
            <button
              ref={closeBtnRef}
              type="button"
              onClick={onClose}
              aria-label="Close reviews"
              className="inline-flex items-center justify-center min-w-[44px] min-h-[44px] rounded-full border border-[color:var(--border)] text-[color:var(--ink)] hover:border-[color:var(--brass)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[color:var(--focus)]"
            >
              <X className="w-5 h-5" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Scrollable body */}
        <div className="min-h-0 flex-1 overflow-y-auto p-5 sm:p-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {reviews.map((rev) => (
              <article
                key={rev.id}
                className="rounded-xl border border-[color:var(--border)] bg-[color:var(--surface-elevated)] p-5 flex flex-col gap-3"
              >
                <div className="flex items-center gap-1 text-[color:var(--brass-ink)]" aria-label={`${rev.rating} out of 5 stars`}>
                  {Array.from({ length: rev.rating }).map((_, idx) => (
                    <Star key={idx} className="w-3.5 h-3.5 fill-current" aria-hidden="true" />
                  ))}
                </div>
                <p className="text-sm text-[color:var(--ink)] leading-relaxed flex-1">
                  &ldquo;{rev.quote}&rdquo;
                </p>
                <div className="pt-2 border-t border-[color:var(--border)] flex items-center justify-between gap-2 text-xs">
                  <span className="font-medium text-[color:var(--ink)]">{rev.name}</span>
                  <span className="text-[color:var(--ink-muted)]">{rev.occasionLabel}</span>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
