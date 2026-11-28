"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { X } from "lucide-react";
import { PHOTO_CATEGORY_LABELS } from "@/config/site";
import { gsap } from "@/lib/gsap";
import type { ImageRef, PhotoCategory } from "@/types";

const CATEGORIES = Object.keys(PHOTO_CATEGORY_LABELS) as PhotoCategory[];

interface ExploreStyleModalProps {
  open: boolean;
  onClose: () => void;
  title: string;
  imagesByCategory: Record<PhotoCategory, ImageRef[]>;
  onOpenLightbox: (images: ImageRef[], index: number, label: string) => void;
}

export function ExploreStyleModal({
  open,
  onClose,
  title,
  imagesByCategory,
  onOpenLightbox,
}: ExploreStyleModalProps) {
  const [activeCategory, setActiveCategory] = useState<PhotoCategory>("stage-focal");
  const dialogRef = useRef<HTMLDivElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const closeBtnRef = useRef<HTMLButtonElement>(null);
  const prevFocusRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (!open) return;
    prevFocusRef.current = document.activeElement as HTMLElement | null;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (panelRef.current && !reducedMotion) {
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

  const categoryImages = imagesByCategory[activeCategory] ?? [];
  const categoryLabel = PHOTO_CATEGORY_LABELS[activeCategory];

  return (
    <div
      ref={dialogRef}
      role="dialog"
      aria-modal="true"
      aria-labelledby="explore-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      className="fixed inset-0 z-[70] flex items-center justify-center bg-[#06120D]/80 backdrop-blur-sm p-3 sm:p-6"
    >
      <div
        ref={panelRef}
        className="flex flex-col w-full max-w-4xl max-h-[90vh] rounded-2xl border border-[color:var(--border)] bg-[color:var(--surface)] text-[color:var(--ink)] shadow-2xl overflow-hidden"
      >
        {/* Header (shrink-0 so never clipped) */}
        <div className="shrink-0 flex items-center justify-between gap-4 px-5 sm:px-6 py-4 border-b border-[color:var(--border)]">
          <div>
            <p className="text-xs uppercase tracking-[0.16em] text-[color:var(--brass-ink)] font-medium">
              Photo tour
            </p>
            <h2
              id="explore-modal-title"
              className="font-[family-name:var(--font-display)] text-2xl sm:text-3xl font-medium"
            >
              {title}
            </h2>
          </div>
          <button
            ref={closeBtnRef}
            type="button"
            onClick={onClose}
            aria-label="Close photo tour"
            className="inline-flex items-center justify-center min-w-[44px] min-h-[44px] rounded-full border border-[color:var(--border)] text-[color:var(--ink)] hover:border-[color:var(--brass)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[color:var(--focus)]"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        {/* Category pills (shrink-0 so never clipped) */}
        <div
          role="tablist"
          aria-label="Photo tour categories"
          className="shrink-0 flex flex-wrap gap-2 px-5 sm:px-6 py-3.5 border-b border-[color:var(--border)] bg-[color:var(--surface-elevated)]"
        >
          {CATEGORIES.map((cat) => {
            const selected = cat === activeCategory;
            return (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={selected}
                onClick={() => setActiveCategory(cat)}
                className={[
                  "px-4 py-2 rounded-full text-sm font-medium min-h-[44px] transition-colors",
                  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[color:var(--focus)]",
                  selected
                    ? "bg-[color:var(--emerald)] text-[color:var(--emerald-on)]"
                    : "border border-[color:var(--border)] bg-[color:var(--surface)] text-[color:var(--ink)] hover:border-[color:var(--brass)]",
                ].join(" ")}
              >
                {PHOTO_CATEGORY_LABELS[cat]}
              </button>
            );
          })}
        </div>

        {/* Scrollable body (min-h-0 flex-1 overflow-y-auto) */}
        <div className="min-h-0 flex-1 overflow-y-auto p-5 sm:p-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {categoryImages.map((img, idx) => (
              <button
                key={`${activeCategory}-${idx}`}
                type="button"
                onClick={() =>
                  onOpenLightbox(categoryImages, idx, `${title} — ${categoryLabel}`)
                }
                aria-label={`View ${img.alt} in lightbox`}
                className="group relative aspect-[4/3] w-full overflow-hidden rounded-xl border border-[color:var(--border)] bg-[color:var(--band)] cursor-zoom-in focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[color:var(--focus)]"
              >
                <Image
                  src={img.src}
                  alt={img.alt}
                  fill
                  sizes="(max-width: 640px) 100vw, 420px"
                  className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                />
              </button>
            ))}
          </div>

          <p className="mt-6 text-xs text-[color:var(--ink-muted)] text-center">
            Event photography is shown with the client&apos;s permission.
          </p>
        </div>
      </div>
    </div>
  );
}
