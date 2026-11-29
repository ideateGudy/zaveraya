"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { gsap } from "@/lib/gsap";

const STORAGE_KEY = "zaveraya-cookie-consent";

function getConsent(): string | null {
  try {
    return localStorage.getItem(STORAGE_KEY);
  } catch {
    return null;
  }
}

// No-op subscribe — the notice is dismissed via explicit user action, not reactive
const subscribeConsent: Parameters<typeof useSyncExternalStore>[0] = (cb) => {
  void cb; // required by the type signature but intentionally unused
  return () => {};
};
function getConsentClient() {
  return getConsent();
}
function getConsentServer(): string | null {
  // Return a non-null sentinel on SSR so the banner is never baked into static HTML
  // and never flashes on refresh for visitors who already accepted/declined.
  return "ssr-pending";
}

function notifyFloating(visible: boolean) {
  window.dispatchEvent(
    new CustomEvent("zaveraya-cookie-notice", { detail: { visible } })
  );
}

export function CookieNotice() {
  const consent = useSyncExternalStore(subscribeConsent, getConsentClient, getConsentServer);
  const [dismissed, setDismissed] = useState(false);
  const noticeRef = useRef<HTMLDivElement>(null);

  const visible = !dismissed && consent === null;

  useEffect(() => {
    if (!visible || !noticeRef.current) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    gsap.fromTo(
      noticeRef.current,
      { opacity: 0, y: 12 },
      { opacity: 1, y: 0, duration: 0.25, ease: "power2.out" }
    );
  }, [visible]);

  function persist(decision: "accepted" | "declined") {
    try {
      localStorage.setItem(STORAGE_KEY, decision);
    } catch {
      // ignore
    }
    setDismissed(true);
    notifyFloating(false);
  }

  if (!visible) return null;

  return (
    <div
      ref={noticeRef}
      role="region"
      aria-label="Cookie notice"
      aria-live="polite"
      className={[
        "fixed bottom-0 left-0 right-0 z-[60]",
        "bg-[color:var(--surface-elevated)] border-t border-[color:var(--border)]",
        "px-4 sm:px-6 py-4 shadow-xl",
      ].join(" ")}
      style={{
        paddingBottom: "max(1rem, calc(1rem + env(safe-area-inset-bottom, 0px)))",
      }}
    >
      <div className="max-w-5xl mx-auto flex flex-col sm:flex-row items-start sm:items-center gap-4">
        {/* Text */}
        <div className="flex-1 text-sm text-[color:var(--text-secondary)] leading-relaxed">
          <span className="font-semibold text-[color:var(--text-primary)]">
            Your privacy matters.
          </span>{" "}
          We use essential cookies to keep the site working. With your consent,
          we also use analytics cookies to understand how visitors use our site
          (Nigeria Data Protection Act, 2023). No personal data is shared for
          advertising.{" "}
          <a
            href="/privacy"
            className="underline underline-offset-2 hover:text-[color:var(--emerald)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[color:var(--emerald)] rounded-sm"
          >
            Privacy Policy
          </a>
        </div>

        {/* Actions */}
        <div className="flex items-center gap-3 flex-shrink-0">
          <button
            type="button"
            onClick={() => persist("declined")}
            className={[
              "px-4 py-2 rounded-full text-sm font-medium min-h-[44px]",
              "border border-[color:var(--border)] text-[color:var(--text-secondary)]",
              "hover:border-[color:var(--text-secondary)] hover:text-[color:var(--text-primary)]",
              "transition-colors duration-150",
              "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[color:var(--emerald)]",
            ].join(" ")}
          >
            Decline non-essential
          </button>
          <button
            type="button"
            onClick={() => persist("accepted")}
            className={[
              "px-5 py-2 rounded-full text-sm font-medium min-h-[44px]",
              "bg-[color:var(--emerald)] text-white",
              "hover:opacity-90 transition-opacity duration-150",
              "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[color:var(--emerald)]",
            ].join(" ")}
          >
            Accept all
          </button>
        </div>
      </div>
    </div>
  );
}
