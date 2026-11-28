"use client";

import dynamic from "next/dynamic";
import Image from "next/image";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { ArrowUpRight, Box, Compass, RotateCcw } from "lucide-react";
import { studioOptions, venueWalkthroughs, type VenueWalkthrough } from "@/data/studio-options";
import { events } from "@/data/events";
import { shouldUseStaticFallback } from "@/lib/capability";
import { gsap } from "@/lib/gsap";
import { buildWhatsAppUrl } from "@/lib/whatsapp";
import { WalkthroughViewerModal } from "@/components/studio/WalkthroughViewerModal";
import type { StudioSelection } from "@/types";

const StudioScene = dynamic(
  () => import("@/components/studio/StudioScene").then((m) => m.StudioScene),
  { ssr: false }
);

const DEFAULT_SELECTION: StudioSelection = {
  occasion: "weddings",
  palette: "emerald-ivory",
  floralStyle: "cascading",
  lightingMood: "warm-candlelight",
  layout: "long-banquet",
};

const LIGHTING_TINTS: Record<string, string> = {
  "warm-candlelight": "bg-gradient-to-tr from-[#2A1808]/55 via-transparent to-[#C9A762]/20",
  "golden-hour": "bg-gradient-to-tr from-[#5C3A12]/40 via-transparent to-[#F0C87A]/25",
  "crisp-evening": "bg-gradient-to-tr from-[#06120D]/55 via-transparent to-[#8FA895]/15",
  "soft-daylight": "bg-gradient-to-tr from-[#FAF6EE]/20 via-transparent to-[#FAF6EE]/30",
};

type StudioTab = "design" | "walkthroughs";

function subscribeHash(cb: () => void) {
  window.addEventListener("hashchange", cb);
  return () => window.removeEventListener("hashchange", cb);
}

export function StudioClient() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const pathname = usePathname();
  const previewImgRef = useRef<HTMLDivElement>(null);

  const hashIsWalkthroughs = useSyncExternalStore(
    subscribeHash,
    () => window.location.hash === "#walkthroughs",
    () => false
  );
  const activeTab: StudioTab =
    searchParams.get("tab") === "walkthroughs" || hashIsWalkthroughs
      ? "walkthroughs"
      : "design";
  const [selection, setSelection] = useState<StudioSelection>(DEFAULT_SELECTION);
  const [contextLost, setContextLost] = useState(false);
  const [userMounted3D, setUserMounted3D] = useState(false);
  const [activeWalkthrough, setActiveWalkthrough] = useState<VenueWalkthrough | null>(null);

  const staticFallback = useSyncExternalStore(
    () => () => {},
    () => shouldUseStaticFallback({ contextLost }),
    () => true
  );
  const show3D = !staticFallback && userMounted3D;

  // GSAP crossfade on option change (200-300ms)
  useEffect(() => {
    const el = previewImgRef.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    gsap.fromTo(
      el,
      { opacity: 0.45 },
      { opacity: 1, duration: 0.25, ease: "power2.out", overwrite: "auto" }
    );
  }, [selection.occasion, selection.palette]);

  const switchTab = (tab: StudioTab) => {
    const next = new URLSearchParams(searchParams.toString());
    if (tab === "walkthroughs") next.set("tab", "walkthroughs");
    else next.delete("tab");
    const qs = next.toString();
    router.replace(qs ? `${pathname}?${qs}` : pathname, { scroll: false });
  };

  const occasionMeta =
    studioOptions.occasions.find((o) => o.id === selection.occasion) ??
    studioOptions.occasions[0];
  const paletteMeta =
    studioOptions.palettes.find((p) => p.id === selection.palette) ??
    studioOptions.palettes[0];
  const floralMeta =
    studioOptions.floralStyles.find((f) => f.id === selection.floralStyle) ??
    studioOptions.floralStyles[0];
  const lightingMeta =
    studioOptions.lightingMoods.find((l) => l.id === selection.lightingMood) ??
    studioOptions.lightingMoods[0];
  const layoutMeta =
    studioOptions.layouts.find((l) => l.id === selection.layout) ??
    studioOptions.layouts[0];

  // Temporary placeholder preview keyed by occasion until T19 real studio renders
  // TODO(client): replace at T19 with /images/studio/<occasion>-<palette>.webp
  const previewSrc =
    events.find((e) => e.eventType === selection.occasion)?.images["stage-focal"][0]?.src ??
    "/images/_placeholders/stage-focal.svg";

  const summaryText = `Your design: ${occasionMeta.label} · ${paletteMeta.label} · ${floralMeta.label} · ${lightingMeta.label} · ${layoutMeta.label}`;

  const whatsappUrl = buildWhatsAppUrl({
    topic: "Studio design",
    details: {
      Occasion: occasionMeta.label,
      Palette: paletteMeta.label,
      "Floral style": floralMeta.label,
      "Lighting mood": lightingMeta.label,
      Layout: layoutMeta.label,
    },
  });

  return (
    <div className="pb-28 md:pb-8">
      {/* Accessible tablist */}
      <div
        role="tablist"
        aria-label="Studio modes"
        className="flex flex-wrap gap-2 mb-8 border-b border-[color:var(--border)] pb-4"
      >
        <button
          type="button"
          role="tab"
          id="tab-design"
          aria-selected={activeTab === "design"}
          aria-controls="panel-design"
          onClick={() => switchTab("design")}
          className={[
            "px-5 py-2.5 rounded-full text-sm font-medium min-h-[44px] transition-colors",
            "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[color:var(--focus)]",
            activeTab === "design"
              ? "bg-[color:var(--emerald)] text-[color:var(--emerald-on)]"
              : "border border-[color:var(--border)] bg-[color:var(--surface-elevated)] text-[color:var(--ink)] hover:border-[color:var(--brass)]",
          ].join(" ")}
        >
          Design your occasion
        </button>

        <button
          type="button"
          role="tab"
          id="tab-walkthroughs"
          aria-selected={activeTab === "walkthroughs"}
          aria-controls="panel-walkthroughs"
          onClick={() => switchTab("walkthroughs")}
          className={[
            "px-5 py-2.5 rounded-full text-sm font-medium min-h-[44px] transition-colors",
            "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[color:var(--focus)]",
            activeTab === "walkthroughs"
              ? "bg-[color:var(--emerald)] text-[color:var(--emerald-on)]"
              : "border border-[color:var(--border)] bg-[color:var(--surface-elevated)] text-[color:var(--ink)] hover:border-[color:var(--brass)]",
          ].join(" ")}
        >
          360° venue walkthroughs
        </button>
      </div>

      {activeTab === "design" ? (
        <div
          id="panel-design"
          role="tabpanel"
          aria-labelledby="tab-design"
          className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start"
        >
          {/* Left: Interactive 3D stage or Static preview stage */}
          <div className="lg:col-span-7 flex flex-col gap-4">
            <div className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl border border-[color:var(--border)] bg-[color:var(--band)]">
              {show3D ? (
                <StudioScene
                  selection={selection}
                  onContextLost={() => setContextLost(true)}
                  ariaLabel={`3D preview: ${summaryText}`}
                />
              ) : (
                <>
                  <div ref={previewImgRef} className="absolute inset-0">
                    <Image
                      src={previewSrc}
                      alt={`${occasionMeta.label} preview in ${paletteMeta.label}`}
                      fill
                      priority
                      sizes="(max-width: 1024px) 100vw, 58vw"
                      className="object-cover"
                    />
                  </div>

                  {/* Lighting mood overlay */}
                  <div
                    aria-hidden="true"
                    className={`pointer-events-none absolute inset-0 transition-colors duration-300 ${LIGHTING_TINTS[selection.lightingMood] ?? ""}`}
                  />
                </>
              )}

              {/* Bottom caption */}
              <div className="pointer-events-none absolute inset-x-0 bottom-0 p-4 sm:p-5 bg-gradient-to-t from-[#06120D]/90 via-[#06120D]/55 to-transparent text-[color:var(--band-ink)]">
                <div className="flex flex-wrap items-center gap-2 mb-1">
                  {paletteMeta.swatches.map((hex) => (
                    <span
                      key={hex}
                      aria-hidden="true"
                      className="w-3.5 h-3.5 rounded-full border border-white/40"
                      style={{ backgroundColor: hex }}
                    />
                  ))}
                  <span className="text-xs uppercase tracking-[0.16em] text-[color:var(--band-brass)] ml-1">
                    {paletteMeta.label} · {lightingMeta.label}
                  </span>
                </div>
                <p className="font-[family-name:var(--font-display)] text-xl sm:text-2xl font-medium">
                  {occasionMeta.label} — {layoutMeta.label}
                </p>
                <p className="text-xs sm:text-sm text-[color:var(--band-ink-muted)]">
                  {floralMeta.label} florals · {floralMeta.description}
                </p>
              </div>
            </div>

            {/* 3D toggle or lightweight preview note */}
            <div className="flex flex-wrap items-center justify-between gap-3">
              {staticFallback ? (
                <p className="text-xs text-[color:var(--ink-muted)]">
                  Showing the lightweight preview
                </p>
              ) : (
                <button
                  type="button"
                  onClick={() => setUserMounted3D((v) => !v)}
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-[color:var(--border)] bg-[color:var(--surface-elevated)] text-sm font-medium min-h-[44px] text-[color:var(--ink)] hover:border-[color:var(--brass)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[color:var(--focus)]"
                >
                  <Box className="w-4 h-4 text-[color:var(--brass-ink)]" aria-hidden="true" />
                  <span>{show3D ? "Switch to lightweight preview" : "Start designing in 3D"}</span>
                </button>
              )}
            </div>
          </div>

          {/* Right: 5 pill control groups */}
          <div className="lg:col-span-5 flex flex-col gap-6">
            <PillGroup
              label="1. Occasion"
              options={studioOptions.occasions}
              value={selection.occasion}
              onChange={(occasion) =>
                setSelection((s) => ({
                  ...s,
                  occasion: occasion as StudioSelection["occasion"],
                }))
              }
            />
            <PillGroup
              label="2. Palette"
              options={studioOptions.palettes}
              value={selection.palette}
              onChange={(palette) =>
                setSelection((s) => ({
                  ...s,
                  palette: palette as StudioSelection["palette"],
                }))
              }
            />
            <PillGroup
              label="3. Floral style"
              options={studioOptions.floralStyles}
              value={selection.floralStyle}
              onChange={(floralStyle) =>
                setSelection((s) => ({
                  ...s,
                  floralStyle: floralStyle as StudioSelection["floralStyle"],
                }))
              }
            />
            <PillGroup
              label="4. Lighting mood"
              options={studioOptions.lightingMoods}
              value={selection.lightingMood}
              onChange={(lightingMood) =>
                setSelection((s) => ({
                  ...s,
                  lightingMood: lightingMood as StudioSelection["lightingMood"],
                }))
              }
            />
            <PillGroup
              label="5. Layout"
              options={studioOptions.layouts}
              value={selection.layout}
              onChange={(layout) =>
                setSelection((s) => ({
                  ...s,
                  layout: layout as StudioSelection["layout"],
                }))
              }
            />
          </div>

          {/* Summary bar (sticky bottom on mobile, spans full width on desktop) */}
          <div className="lg:col-span-12 fixed bottom-0 left-0 right-0 z-30 md:static bg-[color:var(--surface-elevated)] border-t md:border border-[color:var(--border)] md:rounded-2xl p-4 sm:p-5 shadow-lg md:shadow-none">
            <div className="max-w-7xl mx-auto flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <p
                aria-live="polite"
                className="text-sm font-medium text-[color:var(--ink)]"
              >
                {summaryText}
              </p>

              <div className="flex items-center gap-2.5 flex-shrink-0">
                <button
                  type="button"
                  onClick={() => setSelection(DEFAULT_SELECTION)}
                  className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full border border-[color:var(--border)] text-sm font-medium min-h-[44px] text-[color:var(--ink)] hover:border-[color:var(--brass)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[color:var(--focus)]"
                >
                  <RotateCcw className="w-4 h-4" aria-hidden="true" />
                  <span>Reset</span>
                </button>
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full bg-[color:var(--emerald)] text-[color:var(--emerald-on)] text-sm font-medium min-h-[44px] hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[color:var(--focus)] whitespace-nowrap"
                >
                  <span>Send my design on WhatsApp</span>
                  <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        </div>
      ) : (
        <div
          id="panel-walkthroughs"
          role="tabpanel"
          aria-labelledby="tab-walkthroughs"
          className="space-y-8"
        >
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {venueWalkthroughs.map((wt) => (
              <article
                key={wt.id}
                className="flex flex-col rounded-2xl border border-[color:var(--border)] bg-[color:var(--surface-elevated)] overflow-hidden"
              >
                <div className="relative aspect-[16/10] w-full bg-[color:var(--band)]">
                  <Image
                    src={wt.previewSrc}
                    alt={`${wt.title} preview`}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover"
                  />
                </div>
                <div className="flex-1 flex flex-col p-6 gap-2.5">
                  <span className="text-xs uppercase tracking-[0.16em] text-[color:var(--brass-ink)] font-medium">
                    {wt.venueType}
                  </span>
                  <h2 className="font-[family-name:var(--font-display)] text-2xl font-medium text-[color:var(--ink)]">
                    {wt.title}
                  </h2>
                  <p className="text-sm text-[color:var(--ink-muted)] leading-relaxed flex-1">
                    {wt.description}
                  </p>
                  <button
                    type="button"
                    onClick={() => setActiveWalkthrough(wt)}
                    className="mt-2 inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full bg-[color:var(--emerald)] text-[color:var(--emerald-on)] text-sm font-medium min-h-[44px] hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[color:var(--focus)]"
                  >
                    <Compass className="w-4 h-4" aria-hidden="true" />
                    <span>Open 360° view</span>
                  </button>
                </div>
              </article>
            ))}
          </div>

          <p className="text-xs text-[color:var(--ink-muted)] text-center">
            Event photography is shown with the client&apos;s permission.
          </p>
        </div>
      )}

      <WalkthroughViewerModal
        walkthrough={activeWalkthrough}
        onClose={() => setActiveWalkthrough(null)}
      />
    </div>
  );
}

function PillGroup<T extends string>({
  label,
  options,
  value,
  onChange,
}: {
  label: string;
  options: { id: T; label: string; swatches?: string[] }[];
  value: T;
  onChange: (next: T) => void;
}) {
  return (
    <fieldset className="border-0 p-0 m-0">
      <legend className="text-xs uppercase tracking-[0.16em] text-[color:var(--brass-ink)] font-medium mb-2.5">
        {label}
      </legend>
      <div className="flex flex-wrap gap-2" role="radiogroup" aria-label={label}>
        {options.map((opt) => {
          const checked = opt.id === value;
          return (
            <button
              key={opt.id}
              type="button"
              role="radio"
              aria-checked={checked}
              onClick={() => onChange(opt.id)}
              className={[
                "inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium min-h-[44px] transition-colors",
                "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[color:var(--focus)]",
                checked
                  ? "bg-[color:var(--emerald)] text-[color:var(--emerald-on)]"
                  : "border border-[color:var(--border)] bg-[color:var(--surface-elevated)] text-[color:var(--ink)] hover:border-[color:var(--brass)]",
              ].join(" ")}
            >
              {opt.swatches ? (
                <span className="flex items-center -space-x-1" aria-hidden="true">
                  {opt.swatches.slice(0, 2).map((hex) => (
                    <span
                      key={hex}
                      className="w-3 h-3 rounded-full border border-white/50"
                      style={{ backgroundColor: hex }}
                    />
                  ))}
                </span>
              ) : null}
              <span>{opt.label}</span>
            </button>
          );
        })}
      </div>
    </fieldset>
  );
}
