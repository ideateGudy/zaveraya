"use client";

import dynamic from "next/dynamic";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, Compass, Image as ImageIcon, X } from "lucide-react";
import { gsap } from "@/lib/gsap";
import type { ImageRef } from "@/types";

const WalkthroughPanorama3D = dynamic(
  () =>
    import("@/components/studio/WalkthroughPanorama3D").then(
      (m) => m.WalkthroughPanorama3D
    ),
  {
    ssr: false,
    loading: () => (
      <div className="w-full h-full flex items-center justify-center text-sm text-[color:var(--band-ink-muted)]">
        Loading 3D environment…
      </div>
    ),
  }
);

interface LightboxProps {
  images: ImageRef[];
  initialIndex: number;
  open: boolean;
  onClose: () => void;
  title?: string;
  enable3D?: boolean;
}

export function Lightbox({
  images,
  initialIndex,
  open,
  onClose,
  title = "Image viewer",
  enable3D = false,
}: LightboxProps) {
  const [index, setIndex] = useState(initialIndex);
  const [is3DActive, setIs3DActive] = useState(false);
  const [autoOrbit, setAutoOrbit] = useState(true);
  const [isDragging, setIsDragging] = useState(false);
  const [lon, setLon] = useState(0);
  const [lat, setLat] = useState(0);
  const [fov, setFov] = useState(75);
  const [contextLost, setContextLost] = useState(false);
  const [prevKey, setPrevKey] = useState(`${open}-${initialIndex}-${images.length}`);
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeBtnRef = useRef<HTMLButtonElement>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);
  const draggingRef = useRef<{ x: number; y: number } | null>(null);

  const nextKey = `${open}-${initialIndex}-${images.length}`;
  if (nextKey !== prevKey) {
    setPrevKey(nextKey);
    if (open) {
      setIndex(Math.min(Math.max(0, initialIndex), Math.max(0, images.length - 1)));
      setIs3DActive(false);
      setAutoOrbit(true);
      setLon(0);
      setLat(0);
      setFov(75);
      setContextLost(false);
    }
  }

  // Focus management, GSAP entrance & body scroll lock
  useEffect(() => {
    if (!open) return;
    previousFocusRef.current = document.activeElement as HTMLElement | null;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    if (
      dialogRef.current &&
      !window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      gsap.fromTo(
        dialogRef.current,
        { opacity: 0, scale: 0.98 },
        { opacity: 1, scale: 1, duration: 0.22, ease: "power2.out" }
      );
    }

    const t = setTimeout(() => closeBtnRef.current?.focus(), 20);

    return () => {
      clearTimeout(t);
      document.body.style.overflow = prevOverflow;
      previousFocusRef.current?.focus();
    };
  }, [open]);

  // Keyboard navigation + focus trap
  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        onClose();
        return;
      }
      if (e.key === "ArrowLeft" && images.length > 1) {
        e.preventDefault();
        setIndex((i) => (i - 1 + images.length) % images.length);
        return;
      }
      if (e.key === "ArrowRight" && images.length > 1) {
        e.preventDefault();
        setIndex((i) => (i + 1) % images.length);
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
  }, [open, images.length, onClose]);

  if (!open || images.length === 0) return null;

  const current = images[index] ?? images[0];

  return (
    <div
      ref={dialogRef}
      role="dialog"
      aria-modal="true"
      aria-label={title}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      className="fixed inset-0 z-[80] flex flex-col justify-between bg-[#06120D]/95 text-[color:var(--band-ink)] p-4 sm:p-6"
    >
      {/* Top bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 shrink-0">
        <div className="text-sm text-[color:var(--band-ink-muted)]">
          <span className="font-medium text-[color:var(--band-ink)]">{title}</span>
          {images.length > 1 ? (
            <span className="ml-3 text-[color:var(--band-brass)]">
              {index + 1} / {images.length}
            </span>
          ) : null}
        </div>
        <div className="flex flex-wrap items-center gap-2">
          {enable3D && !contextLost && (
            <div
              role="group"
              aria-label="Viewer mode"
              className="inline-flex items-center rounded-full border border-white/20 p-0.5 bg-[#06120D]/80"
            >
              <button
                type="button"
                aria-pressed={!is3DActive}
                onClick={() => setIs3DActive(false)}
                className={[
                  "inline-flex items-center gap-1.5 px-3 py-1.5 min-h-[44px] rounded-full text-xs sm:text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[color:var(--band-brass)]",
                  !is3DActive
                    ? "bg-[color:var(--emerald)] text-white"
                    : "text-white/80 hover:text-white",
                ].join(" ")}
              >
                <ImageIcon className="w-4 h-4" aria-hidden="true" />
                <span>Photo view</span>
              </button>
              <button
                type="button"
                aria-pressed={is3DActive}
                onClick={() => setIs3DActive(true)}
                className={[
                  "inline-flex items-center gap-1.5 px-3 py-1.5 min-h-[44px] rounded-full text-xs sm:text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[color:var(--band-brass)]",
                  is3DActive
                    ? "bg-[color:var(--emerald)] text-white"
                    : "text-white/80 hover:text-white",
                ].join(" ")}
              >
                <Compass className="w-4 h-4" aria-hidden="true" />
                <span>3D view</span>
              </button>
            </div>
          )}

          {enable3D && is3DActive && !contextLost && (
            <button
              type="button"
              aria-pressed={autoOrbit}
              onClick={() => setAutoOrbit((v) => !v)}
              className={[
                "inline-flex items-center gap-1.5 px-3.5 py-2 min-w-[44px] min-h-[44px] rounded-full text-xs sm:text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[color:var(--band-brass)]",
                autoOrbit
                  ? "bg-[color:var(--band-brass)] text-[#06120D]"
                  : "border border-white/25 text-white hover:border-[color:var(--band-brass)]",
              ].join(" ")}
            >
              <span>{autoOrbit ? "Auto Orbit: On" : "Auto Orbit: Off"}</span>
            </button>
          )}

          <button
            ref={closeBtnRef}
            type="button"
            onClick={onClose}
            aria-label="Close lightbox"
            className="inline-flex items-center justify-center min-w-[44px] min-h-[44px] rounded-full border border-white/20 text-white hover:border-[color:var(--band-brass)] hover:text-[color:var(--band-brass)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[color:var(--band-brass)]"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>
      </div>

      {/* Main image / 3D stage */}
      <div className="relative flex-1 min-h-0 my-4 flex items-center justify-center">
        {images.length > 1 ? (
          <button
            type="button"
            onClick={() => {
              setIndex((i) => (i - 1 + images.length) % images.length);
              setLon(0);
              setLat(0);
              setFov(75);
            }}
            aria-label="Previous image"
            className="absolute left-0 sm:left-2 z-20 inline-flex items-center justify-center min-w-[44px] min-h-[44px] rounded-full bg-[#06120D]/75 border border-white/20 text-white hover:border-[color:var(--band-brass)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[color:var(--band-brass)]"
          >
            <ChevronLeft className="w-5 h-5" aria-hidden="true" />
          </button>
        ) : null}

        {enable3D && is3DActive && !contextLost ? (
          <div
            className="relative flex-1 self-stretch w-full rounded-xl overflow-hidden touch-none cursor-grab active:cursor-grabbing select-none"
            onPointerDown={(e) => {
              draggingRef.current = { x: e.clientX, y: e.clientY };
              setIsDragging(true);
              try {
                e.currentTarget.setPointerCapture(e.pointerId);
              } catch {
                // Ignore synthetic pointer
              }
            }}
            onPointerMove={(e) => {
              if (!draggingRef.current) return;
              const dx = e.clientX - draggingRef.current.x;
              const dy = e.clientY - draggingRef.current.y;
              draggingRef.current = { x: e.clientX, y: e.clientY };
              setLon((v) => v - dx * 0.25);
              setLat((v) => Math.max(-85, Math.min(85, v + dy * 0.25)));
            }}
            onPointerUp={(e) => {
              draggingRef.current = null;
              setIsDragging(false);
              try {
                if (e.currentTarget.hasPointerCapture(e.pointerId)) {
                  e.currentTarget.releasePointerCapture(e.pointerId);
                }
              } catch {
                // Ignore
              }
            }}
            onPointerCancel={(e) => {
              draggingRef.current = null;
              setIsDragging(false);
              try {
                if (e.currentTarget.hasPointerCapture(e.pointerId)) {
                  e.currentTarget.releasePointerCapture(e.pointerId);
                }
              } catch {
                // Ignore
              }
            }}
            onWheel={(e) => {
              e.preventDefault();
              setFov((v) => Math.max(35, Math.min(90, v + e.deltaY * 0.04)));
            }}
          >
            <WalkthroughPanorama3D
              src={current.src}
              lon={lon}
              lat={lat}
              fov={fov}
              autoOrbit={autoOrbit}
              isDragging={isDragging}
              ariaLabel={`3D view of ${current.alt}`}
              onContextLost={() => setContextLost(true)}
            />
          </div>
        ) : (
          <div className="relative w-full h-full max-w-5xl max-h-[75vh]">
            <Image
              src={current.src}
              alt={current.alt}
              fill
              sizes="(max-width: 1024px) 100vw, 1024px"
              className="object-contain"
            />
          </div>
        )}

        {images.length > 1 ? (
          <button
            type="button"
            onClick={() => {
              setIndex((i) => (i + 1) % images.length);
              setLon(0);
              setLat(0);
              setFov(75);
            }}
            aria-label="Next image"
            className="absolute right-0 sm:right-2 z-20 inline-flex items-center justify-center min-w-[44px] min-h-[44px] rounded-full bg-[#06120D]/75 border border-white/20 text-white hover:border-[color:var(--band-brass)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[color:var(--band-brass)]"
          >
            <ChevronRight className="w-5 h-5" aria-hidden="true" />
          </button>
        ) : null}
      </div>

      {/* Caption */}
      <p className="text-center text-sm text-[color:var(--band-ink-muted)] shrink-0 max-w-2xl mx-auto">
        {current.alt}
      </p>
    </div>
  );
}
