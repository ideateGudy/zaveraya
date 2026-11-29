"use client";

import dynamic from "next/dynamic";
import Image from "next/image";
import { useCallback, useEffect, useRef, useState, useSyncExternalStore } from "react";
import {
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ChevronUp,
  Compass,
  Image as ImageIcon,
  Maximize2,
  Minimize2,
  RotateCcw,
  X,
  ZoomIn,
  ZoomOut,
} from "lucide-react";
import { detectCapabilitySignals } from "@/lib/capability";
import { gsap } from "@/lib/gsap";
import type { VenueWalkthrough } from "@/data/studio-options";

const WalkthroughPanorama3D = dynamic(
  () =>
    import("@/components/studio/WalkthroughPanorama3D").then(
      (m) => m.WalkthroughPanorama3D
    ),
  {
    ssr: false,
    loading: () => (
      <div className="w-full h-full flex items-center justify-center text-sm text-[color:var(--band-ink-muted)]">
        Loading 360° room…
      </div>
    ),
  }
);

let cachedBaseFallback: boolean | null = null;

function getWalkthroughFallback(contextLost: boolean): boolean {
  if (contextLost) return true;
  if (cachedBaseFallback === null) {
    const sig = detectCapabilitySignals(false);
    // Use 3D 360° sphere whenever WebGL2 is available, unless reduced-motion or saveData
    cachedBaseFallback = sig.reducedMotion || sig.saveData || !sig.webgl2;
  }
  return cachedBaseFallback;
}

interface WalkthroughViewerModalProps {
  walkthrough: VenueWalkthrough | null;
  onClose: () => void;
}

export function WalkthroughViewerModal({
  walkthrough,
  onClose,
}: WalkthroughViewerModalProps) {
  const [lon, setLon] = useState(0);
  const [lat, setLat] = useState(0);
  const [fov, setFov] = useState(65);
  const [viewMode, setViewMode] = useState<"360" | "photo">("360");
  const [projectionMode, setProjectionMode] = useState<"180" | "360">("180");
  const [contextLost, setContextLost] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);

  const dialogRef = useRef<HTMLDivElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const closeBtnRef = useRef<HTMLButtonElement>(null);
  const prevFocusRef = useRef<HTMLElement | null>(null);
  const stripRef = useRef<HTMLDivElement>(null);
  const draggingRef = useRef<{ x: number; y: number } | null>(null);

  const useFallback = useSyncExternalStore(
    () => () => {},
    () => getWalkthroughFallback(contextLost),
    () => true
  );

  // Reset view when walkthrough changes
  const [prevId, setPrevId] = useState<string | null>(null);
  const currentId = walkthrough?.id ?? null;
  if (currentId !== prevId) {
    setPrevId(currentId);
    if (currentId !== null) {
      setLon(0);
      setLat(0);
      setFov(65);
      setViewMode("360");
      setProjectionMode("180");
      setIsFullscreen(false);
    }
  }

  // Sync browser fullscreen state
  useEffect(() => {
    const onFsChange = () => {
      setIsFullscreen(Boolean(document.fullscreenElement));
    };
    document.addEventListener("fullscreenchange", onFsChange);
    return () => document.removeEventListener("fullscreenchange", onFsChange);
  }, []);

  const toggleFullscreen = async () => {
    const panel = panelRef.current;
    if (!panel) return;
    try {
      if (!document.fullscreenElement) {
        if (panel.requestFullscreen) {
          await panel.requestFullscreen();
        } else {
          setIsFullscreen((v) => !v);
        }
      } else if (document.exitFullscreen) {
        await document.exitFullscreen();
      }
    } catch {
      setIsFullscreen((v) => !v);
    }
  };

  useEffect(() => {
    if (!walkthrough) return;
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
  }, [walkthrough]);

  const clampLon = useCallback(
    (next: number) =>
      projectionMode === "180" ? Math.max(-55, Math.min(55, next)) : next,
    [projectionMode]
  );

  const clampLat = useCallback(
    (next: number) =>
      projectionMode === "180"
        ? Math.max(-28, Math.min(28, next))
        : Math.max(-85, Math.min(85, next)),
    [projectionMode]
  );

  const pan = useCallback(
    (dLon: number, dLat: number) => {
      setLon((v) => clampLon(v + dLon));
      setLat((v) => clampLat(v + dLat));
      if (stripRef.current) {
        stripRef.current.scrollBy({ left: dLon * 4, behavior: "smooth" });
      }
    },
    [clampLon, clampLat]
  );

  const resetView = () => {
    setLon(0);
    setLat(0);
    setFov(65);
    if (stripRef.current) {
      stripRef.current.scrollTo({ left: 0, behavior: "smooth" });
    }
  };

  useEffect(() => {
    if (!walkthrough) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        onClose();
        return;
      }
      if (e.key === "ArrowLeft") {
        e.preventDefault();
        pan(-15, 0);
        return;
      }
      if (e.key === "ArrowRight") {
        e.preventDefault();
        pan(15, 0);
        return;
      }
      if (e.key === "ArrowUp") {
        e.preventDefault();
        pan(0, 10);
        return;
      }
      if (e.key === "ArrowDown") {
        e.preventDefault();
        pan(0, -10);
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
  }, [walkthrough, onClose, pan]);

  if (!walkthrough) return null;

  return (
    <div
      ref={dialogRef}
      role="dialog"
      aria-modal="true"
      aria-labelledby="walkthrough-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      className={[
        "fixed inset-0 z-[75] flex items-center justify-center bg-[#06120D]/85 backdrop-blur-sm",
        isFullscreen ? "p-0" : "p-3 sm:p-6",
      ].join(" ")}
    >
      <div
        ref={panelRef}
        className={[
          "flex flex-col w-full bg-[color:var(--band)] text-[color:var(--band-ink)] shadow-2xl overflow-hidden",
          isFullscreen
            ? "h-screen max-w-none rounded-none border-0"
            : "max-w-5xl h-[85vh] rounded-2xl border border-[color:var(--border)]",
        ].join(" ")}
      >
        {/* Header (shrink-0) */}
        <div className="shrink-0 flex items-center justify-between gap-4 px-5 py-4 border-b border-[color:var(--band-border)]">
          <div>
            <p className="text-xs uppercase tracking-[0.16em] text-[color:var(--band-brass)] font-medium">
              {projectionMode === "360" ? "360° Street View" : "180° Panorama"} ·{" "}
              {walkthrough.venueType}
            </p>
            <h2
              id="walkthrough-modal-title"
              className="font-[family-name:var(--font-display)] text-2xl font-medium"
            >
              {walkthrough.title}
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {/* Photo view vs 360° 3D view switcher */}
            <div
              role="group"
              aria-label="Viewer mode"
              className="inline-flex items-center rounded-full border border-white/20 p-0.5 bg-[#06120D]/60"
            >
              <button
                type="button"
                aria-pressed={viewMode === "photo"}
                onClick={() => setViewMode("photo")}
                className={[
                  "inline-flex items-center gap-1.5 px-3 py-1.5 min-h-[44px] rounded-full text-xs sm:text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[color:var(--band-brass)]",
                  viewMode === "photo"
                    ? "bg-[color:var(--emerald)] text-white"
                    : "text-white/80 hover:text-white",
                ].join(" ")}
              >
                <ImageIcon className="w-4 h-4" aria-hidden="true" />
                <span>Photo view</span>
              </button>
              <button
                type="button"
                aria-pressed={viewMode === "360"}
                onClick={() => setViewMode("360")}
                className={[
                  "inline-flex items-center gap-1.5 px-3 py-1.5 min-h-[44px] rounded-full text-xs sm:text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[color:var(--band-brass)]",
                  viewMode === "360"
                    ? "bg-[color:var(--emerald)] text-white"
                    : "text-white/80 hover:text-white",
                ].join(" ")}
              >
                <Compass className="w-4 h-4" aria-hidden="true" />
                <span>
                  {projectionMode === "360" ? "360° view" : "180° view"}
                </span>
              </button>
            </div>

            <button
              type="button"
              onClick={toggleFullscreen}
              aria-pressed={isFullscreen}
              aria-label={isFullscreen ? "Exit fullscreen" : "Open in fullscreen"}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 min-w-[44px] min-h-[44px] rounded-full border border-white/25 text-sm font-medium text-white hover:border-[color:var(--band-brass)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[color:var(--band-brass)]"
            >
              {isFullscreen ? (
                <Minimize2 className="w-4 h-4" aria-hidden="true" />
              ) : (
                <Maximize2 className="w-4 h-4" aria-hidden="true" />
              )}
              <span className="hidden sm:inline">
                {isFullscreen ? "Exit fullscreen" : "Fullscreen"}
              </span>
            </button>

            <button
              ref={closeBtnRef}
              type="button"
              onClick={onClose}
              aria-label="Close walkthrough"
              className="inline-flex items-center gap-1.5 px-4 py-2 min-w-[44px] min-h-[44px] rounded-full border border-white/25 text-sm font-medium text-white hover:border-[color:var(--band-brass)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[color:var(--band-brass)]"
            >
              <X className="w-4 h-4" aria-hidden="true" />
              <span>Close</span>
            </button>
          </div>
        </div>

        {/* Viewport stage */}
        <div
          className="relative flex-1 min-h-0 overflow-hidden cursor-grab active:cursor-grabbing select-none"
          onPointerDown={(e) => {
            draggingRef.current = { x: e.clientX, y: e.clientY };
          }}
          onPointerMove={(e) => {
            if (!draggingRef.current) return;
            const dx = e.clientX - draggingRef.current.x;
            const dy = e.clientY - draggingRef.current.y;
            draggingRef.current = { x: e.clientX, y: e.clientY };
            setLon((v) => clampLon(v - dx * 0.25));
            setLat((v) => clampLat(v + dy * 0.25));
            if (stripRef.current) {
              stripRef.current.scrollLeft -= dx;
            }
          }}
          onPointerUp={() => {
            draggingRef.current = null;
          }}
          onPointerCancel={() => {
            draggingRef.current = null;
          }}
        >
          {viewMode === "photo" && (
            /* Clean Photo View */
            <div className="relative w-full h-full flex items-center justify-center p-4 sm:p-6 bg-[#06120D]">
              <div className="relative w-full h-full max-w-4xl">
                <Image
                  src={walkthrough.previewSrc}
                  alt={`${walkthrough.title} — ${walkthrough.description}`}
                  fill
                  sizes="(max-width: 1024px) 100vw, 1024px"
                  className="object-contain transition-transform duration-200"
                  style={{ transform: `scale(${Math.max(1, 65 / fov)})` }}
                />
              </div>
            </div>
          )}

          <div className={viewMode === "360" ? "w-full h-full" : "hidden"}>
            {useFallback ? (
              /* Flat panorama strip fallback */
              <div
                ref={stripRef}
                className="w-full h-full overflow-x-auto overflow-y-hidden flex items-center"
              >
                <div
                  className="relative h-full min-w-[200%] transition-transform duration-200"
                  style={{
                    transform: `scale(${Math.max(1.15, 75 / fov)}) translateY(${lat * 0.25}%)`,
                  }}
                >
                  <Image
                    src={walkthrough.panoramaSrc}
                    alt={`${walkthrough.title} panoramic venue view`}
                    fill
                    sizes="200vw"
                    className="object-cover"
                  />
                </div>
              </div>
            ) : (
              <WalkthroughPanorama3D
                src={walkthrough.panoramaSrc}
                lon={lon}
                lat={lat}
                fov={fov}
                ariaLabel={`${projectionMode === "360" ? "360 degree Street View" : "180 degree panoramic view"} of ${walkthrough.title}`}
                onContextLost={() => setContextLost(true)}
                onProjectionDetected={setProjectionMode}
              />
            )}
          </div>
        </div>

        {/* Controls bar (shrink-0) */}
        <div className="shrink-0 flex flex-wrap items-center justify-between gap-3 px-5 py-3.5 border-t border-[color:var(--band-border)] bg-[color:var(--band-elevated)]">
          <p className="text-xs text-[color:var(--band-ink-muted)]">
            {useFallback
              ? "Showing lightweight panorama strip · Drag or use arrow keys"
              : projectionMode === "360"
                ? "360° Street View · Drag or use arrow keys to look around"
                : "180° Panorama · Drag or use arrow keys to look around"}
          </p>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => pan(-20, 0)}
              aria-label="Pan left"
              className="inline-flex items-center justify-center min-w-[44px] min-h-[44px] rounded-full border border-white/20 text-white hover:border-[color:var(--band-brass)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[color:var(--band-brass)]"
            >
              <ChevronLeft className="w-4 h-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => pan(0, 15)}
              aria-label="Look up"
              className="inline-flex items-center justify-center min-w-[44px] min-h-[44px] rounded-full border border-white/20 text-white hover:border-[color:var(--band-brass)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[color:var(--band-brass)]"
            >
              <ChevronUp className="w-4 h-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => pan(0, -15)}
              aria-label="Look down"
              className="inline-flex items-center justify-center min-w-[44px] min-h-[44px] rounded-full border border-white/20 text-white hover:border-[color:var(--band-brass)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[color:var(--band-brass)]"
            >
              <ChevronDown className="w-4 h-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => pan(20, 0)}
              aria-label="Pan right"
              className="inline-flex items-center justify-center min-w-[44px] min-h-[44px] rounded-full border border-white/20 text-white hover:border-[color:var(--band-brass)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[color:var(--band-brass)]"
            >
              <ChevronRight className="w-4 h-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => setFov((f) => Math.max(40, f - 10))}
              aria-label="Zoom in"
              className="inline-flex items-center justify-center min-w-[44px] min-h-[44px] rounded-full border border-white/20 text-white hover:border-[color:var(--band-brass)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[color:var(--band-brass)]"
            >
              <ZoomIn className="w-4 h-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => setFov((f) => Math.min(95, f + 10))}
              aria-label="Zoom out"
              className="inline-flex items-center justify-center min-w-[44px] min-h-[44px] rounded-full border border-white/20 text-white hover:border-[color:var(--band-brass)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[color:var(--band-brass)]"
            >
              <ZoomOut className="w-4 h-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={resetView}
              className="inline-flex items-center gap-1.5 px-4 py-2 min-h-[44px] rounded-full border border-white/20 text-xs font-medium text-white hover:border-[color:var(--band-brass)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[color:var(--band-brass)]"
            >
              <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Reset view</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
