"use client";

import dynamic from "next/dynamic";
import { useRef, type ReactNode } from "react";
import { Compass, Image as ImageIcon } from "lucide-react";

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

interface ViewerModeControlsProps {
  is3D: boolean;
  label3D: string;
  autoOrbit: boolean;
  onSelectPhoto: () => void;
  onSelect3D: () => void;
  onToggleAutoOrbit: () => void;
}

/**
 * Shared Photo / 3D mode switcher and Auto Orbit toggle for modal viewers.
 */
export function ViewerModeControls({
  is3D,
  label3D,
  autoOrbit,
  onSelectPhoto,
  onSelect3D,
  onToggleAutoOrbit,
}: ViewerModeControlsProps) {
  return (
    <>
      <div
        role="group"
        aria-label="Viewer mode"
        className="inline-flex items-center rounded-full border border-white/20 p-0.5 bg-[#06120D]/80"
      >
        <button
          type="button"
          aria-pressed={!is3D}
          onClick={onSelectPhoto}
          className={[
            "inline-flex items-center gap-1.5 px-3 py-1.5 min-h-[44px] rounded-full text-xs sm:text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[color:var(--band-brass)]",
            !is3D
              ? "bg-[color:var(--emerald)] text-white"
              : "text-white/80 hover:text-white",
          ].join(" ")}
        >
          <ImageIcon className="w-4 h-4" aria-hidden="true" />
          <span>Photo view</span>
        </button>
        <button
          type="button"
          aria-pressed={is3D}
          onClick={onSelect3D}
          className={[
            "inline-flex items-center gap-1.5 px-3 py-1.5 min-h-[44px] rounded-full text-xs sm:text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[color:var(--band-brass)]",
            is3D
              ? "bg-[color:var(--emerald)] text-white"
              : "text-white/80 hover:text-white",
          ].join(" ")}
        >
          <Compass className="w-4 h-4" aria-hidden="true" />
          <span>{label3D}</span>
        </button>
      </div>

      {is3D && (
        <button
          type="button"
          aria-pressed={autoOrbit}
          onClick={onToggleAutoOrbit}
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
    </>
  );
}

interface PanoramaStageProps {
  src: string;
  lon: number;
  lat: number;
  fov: number;
  autoOrbit: boolean;
  isDragging: boolean;
  ariaLabel: string;
  useFallback?: boolean;
  fallbackContent?: ReactNode;
  onDragStart: () => void;
  onDragMove: (dx: number, dy: number) => void;
  onDragEnd: () => void;
  onZoomDelta: (deltaFov: number) => void;
  onContextLost: () => void;
  className?: string;
}

/**
 * Interactive 360°/3D spherical panorama stage with pointer-capture drag and wheel zoom.
 */
export function PanoramaStage({
  src,
  lon,
  lat,
  fov,
  autoOrbit,
  isDragging,
  ariaLabel,
  useFallback = false,
  fallbackContent,
  onDragStart,
  onDragMove,
  onDragEnd,
  onZoomDelta,
  onContextLost,
  className = "w-full h-full",
}: PanoramaStageProps) {
  const draggingRef = useRef<{ x: number; y: number } | null>(null);

  const endDrag = (el: HTMLDivElement, pointerId: number) => {
    draggingRef.current = null;
    onDragEnd();
    try {
      if (el.hasPointerCapture(pointerId)) {
        el.releasePointerCapture(pointerId);
      }
    } catch {
      // Ignore synthetic pointer events
    }
  };

  return (
    <div
      className={[
        "relative overflow-hidden touch-none cursor-grab active:cursor-grabbing select-none",
        className,
      ].join(" ")}
      onPointerDown={(e) => {
        draggingRef.current = { x: e.clientX, y: e.clientY };
        onDragStart();
        try {
          e.currentTarget.setPointerCapture(e.pointerId);
        } catch {
          // Ignore synthetic pointer events
        }
      }}
      onPointerMove={(e) => {
        if (!draggingRef.current) return;
        const dx = e.clientX - draggingRef.current.x;
        const dy = e.clientY - draggingRef.current.y;
        draggingRef.current = { x: e.clientX, y: e.clientY };
        onDragMove(dx, dy);
      }}
      onPointerUp={(e) => endDrag(e.currentTarget, e.pointerId)}
      onPointerCancel={(e) => endDrag(e.currentTarget, e.pointerId)}
      onWheel={(e) => {
        e.preventDefault();
        onZoomDelta(e.deltaY * 0.04);
      }}
    >
      {useFallback && fallbackContent ? (
        fallbackContent
      ) : (
        <WalkthroughPanorama3D
          src={src}
          lon={lon}
          lat={lat}
          fov={fov}
          autoOrbit={autoOrbit}
          isDragging={isDragging}
          ariaLabel={ariaLabel}
          onContextLost={onContextLost}
        />
      )}
    </div>
  );
}
