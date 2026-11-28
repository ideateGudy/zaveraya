"use client";

import { useSyncExternalStore } from "react";

const paletteTokens = [
  { name: "--surface", css: "bg-surface", text: "text-ink" },
  { name: "--surface-elevated", css: "bg-surface-elevated", text: "text-ink" },
  { name: "--surface-muted", css: "bg-surface-muted", text: "text-ink" },
  { name: "--emerald", css: "bg-emerald", text: "text-emerald-on" },
  { name: "--brass", css: "bg-brass", text: "text-surface" },
];

function subscribeTheme(cb: () => void) {
  window.addEventListener("zaveraya-theme-change", cb);
  return () => window.removeEventListener("zaveraya-theme-change", cb);
}

export default function TokensShowcasePage() {
  const dark = useSyncExternalStore(
    subscribeTheme,
    () => document.documentElement.classList.contains("dark"),
    () => false,
  );

  const toggleTheme = () => {
    const next = !dark;
    document.documentElement.classList.toggle("dark", next);
    localStorage.setItem("zaveraya-theme", next ? "dark" : "light");
    window.dispatchEvent(new Event("zaveraya-theme-change"));
  };

  return (
    <main className="min-h-screen bg-surface text-ink">
      <div className="mx-auto max-w-[80rem] px-6 py-12 space-y-12">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-border pb-6">
          <div>
            <p className="text-eyebrow text-brass-ink">Design System · T2</p>
            <h1 className="text-display-2xl mt-2">ZAVÉRAYA Token Showcase</h1>
          </div>
          <button
            type="button"
            onClick={toggleTheme}
            className="min-h-[44px] rounded-[2px] border border-border bg-surface-elevated px-5 py-2.5 text-sm font-medium text-ink"
          >
            Switch to {dark ? "Light" : "Dark"} mode
          </button>
        </div>

        {/* Glyph test for É in Cormorant Garamond */}
        <section className="space-y-4">
          <p className="text-eyebrow text-ink-muted">Display Font &amp; É Glyph Check</p>
          <p className="text-display-hero">ZAVÉRAYA</p>
          <p className="text-display-2xl italic">ZAVÉRAYA — Every occasion, beautifully staged.</p>
          <p className="text-display-xl">ZAVÉRAYA · Lagos &amp; Abuja</p>
          <p className="max-w-prose text-base text-ink-muted">
            Body copy in Manrope (16–17px, line-height 1.6). Primary emerald ink:{" "}
            <span className="font-semibold text-emerald-ink">Emerald Ink</span> and brass ink:{" "}
            <span className="font-semibold text-brass-ink">Brass Ink</span>.
          </p>
        </section>

        {/* Palette swatches */}
        <section className="space-y-4">
          <p className="text-eyebrow text-ink-muted">Surface &amp; Accent Tokens</p>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {paletteTokens.map((t) => (
              <div
                key={t.name}
                className={`rounded-[4px] border border-border p-4 ${t.css} ${t.text}`}
              >
                <p className="text-xs font-semibold">{t.name}</p>
                <p className="mt-2 text-sm">Sample text</p>
              </div>
            ))}
          </div>
        </section>

        {/* Component states */}
        <section className="space-y-4">
          <p className="text-eyebrow text-ink-muted">Component States</p>
          <div className="flex flex-wrap items-center gap-4">
            <button
              type="button"
              className="min-h-[44px] rounded-[2px] bg-emerald px-6 py-2.5 text-sm font-semibold text-emerald-on"
            >
              Primary Emerald CTA
            </button>
            <button
              type="button"
              className="min-h-[44px] rounded-[2px] border border-brass bg-transparent px-6 py-2.5 text-sm font-semibold text-ink"
            >
              Secondary Outline
            </button>
            <span className="inline-flex min-h-[44px] items-center rounded-full border border-border bg-surface-muted px-4 text-sm text-ink">
              Filter Pill
            </span>
          </div>
        </section>

        {/* Dark architectural band */}
        <section className="rounded-[4px] border border-band-border bg-band p-8 text-band-ink space-y-3">
          <p className="text-eyebrow text-band-brass">Dark Architectural Band</p>
          <h2 className="text-display-xl">Always rich dark in both light and dark modes</h2>
          <p className="max-w-prose text-band-ink-muted">
            Used for the hero, showcase video section, closing CTA band, and footer.
          </p>
        </section>
      </div>
    </main>
  );
}
