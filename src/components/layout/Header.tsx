"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { Logo } from "@/components/brand/Logo";
import { ThemeToggle } from "@/components/layout/ThemeToggle";
import { siteConfig } from "@/config/site";
import { buildWhatsAppUrl } from "@/lib/whatsapp";
import gsap from "gsap";

const NAV_ITEMS = siteConfig.navItems;

export function Header() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const overlayRef = useRef<HTMLDivElement>(null);
  const headerRef = useRef<HTMLElement>(null);
  const firstFocusRef = useRef<HTMLAnchorElement>(null);
  const lastFocusRef = useRef<HTMLButtonElement>(null);

  // Scroll-aware header style
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 48);
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Open/close mobile overlay with GSAP
  useEffect(() => {
    const overlay = overlayRef.current;
    if (!overlay) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (menuOpen) {
      document.body.style.overflow = "hidden";
      overlay.style.display = "flex";
      if (reduced) {
        gsap.set(overlay, { opacity: 1, y: 0 });
      } else {
        gsap.fromTo(
          overlay,
          { opacity: 0, y: -16 },
          { opacity: 1, y: 0, duration: 0.3, ease: "power2.out" }
        );
      }
      setTimeout(() => firstFocusRef.current?.focus(), 50);
    } else {
      document.body.style.overflow = "";
      if (reduced) {
        overlay.style.display = "none";
      } else {
        gsap.to(overlay, {
          opacity: 0,
          y: -16,
          duration: 0.22,
          ease: "power2.in",
          onComplete: () => {
            overlay.style.display = "none";
          },
        });
      }
    }
  }, [menuOpen]);

  // Close on Esc, focus trap
  useEffect(() => {
    if (!menuOpen) return;
    function onKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") {
        setMenuOpen(false);
      }
      // Focus trap
      if (e.key === "Tab") {
        const focusable = overlayRef.current?.querySelectorAll<HTMLElement>(
          'a, button, [tabindex]:not([tabindex="-1"])'
        );
        if (!focusable || focusable.length === 0) return;
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (e.shiftKey) {
          if (document.activeElement === first) {
            e.preventDefault();
            last.focus();
          }
        } else {
          if (document.activeElement === last) {
            e.preventDefault();
            first.focus();
          }
        }
      }
    }
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [menuOpen]);

  // Close on route change — handled via onClick on nav links above

  const isTransparent = !scrolled && pathname === "/";

  return (
    <>
      <header
        ref={headerRef}
        className={[
          "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
          isTransparent
            ? "bg-transparent"
            : "bg-[color:var(--surface-elevated)] border-b border-[color:var(--border)]",
          "shadow-none",
        ].join(" ")}
        style={{
          backdropFilter: !isTransparent ? "blur(12px)" : undefined,
        }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 md:h-20">
            {/* Logo: mark-only below 400px, full lockup at >=400px */}
            <Link
              href="/"
              aria-label="ZAVÉRAYA – home"
              className="inline-flex items-center min-h-[44px] min-w-[44px] flex-shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[color:var(--emerald)] rounded-sm"
            >
              <Logo
                tone={isTransparent ? "light" : "auto"}
                variant="mark"
                className="h-8 w-8 min-[400px]:hidden"
              />
              <Logo
                tone={isTransparent ? "light" : "auto"}
                variant="lockup"
                className="hidden min-[400px]:inline-flex h-8 md:h-9 w-auto"
              />
            </Link>

            {/* Desktop nav */}
            <nav
              aria-label="Main navigation"
              className="hidden md:flex items-center gap-1"
            >
              {NAV_ITEMS.map((item) => {
                const isActive =
                  item.href === "/"
                    ? pathname === "/"
                    : pathname.startsWith(item.href);
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={[
                      "px-3 py-2 rounded-md text-sm font-medium transition-colors duration-150",
                      "min-h-[44px] inline-flex items-center",
                      "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[color:var(--emerald)]",
                      isTransparent
                        ? isActive
                          ? "text-white font-semibold"
                          : "text-white/80 hover:text-white"
                        : isActive
                          ? "text-[color:var(--emerald)] font-semibold"
                          : "text-[color:var(--text-secondary)] hover:text-[color:var(--text-primary)]",
                    ].join(" ")}
                    aria-current={isActive ? "page" : undefined}
                  >
                    {item.label}
                  </Link>
                );
              })}
            </nav>

            {/* Right side: WhatsApp pill + theme toggle + hamburger */}
            <div className="flex items-center gap-2">
              {/* WhatsApp pill – desktop */}
              <a
                href={buildWhatsAppUrl({ topic: "Enquiry" })}
                target="_blank"
                rel="noopener noreferrer"
                className={[
                  "hidden md:inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium",
                  "min-h-[44px] transition-all duration-200",
                  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[color:var(--emerald)]",
                  isTransparent
                    ? "bg-white/15 text-white hover:bg-white/25 backdrop-blur-sm"
                    : "bg-[color:var(--emerald)] text-white hover:bg-[color:var(--emerald-dark,#1e7055)]",
                ].join(" ")}
              >
                {/* WhatsApp icon */}
                <svg
                  aria-hidden="true"
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                >
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                </svg>
                WhatsApp
              </a>

              {/* Theme toggle */}
              <ThemeToggle
                className={
                  isTransparent
                    ? "text-white/80 hover:text-white hover:bg-white/10"
                    : ""
                }
              />

              {/* Hamburger – mobile */}
              <button
                type="button"
                onClick={() => setMenuOpen((v) => !v)}
                aria-expanded={menuOpen}
                aria-controls="mobile-menu"
                aria-label={menuOpen ? "Close menu" : "Open menu"}
                className={[
                  "md:hidden inline-flex items-center justify-center rounded-md p-2 min-w-[44px] min-h-[44px]",
                  "transition-colors duration-150",
                  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[color:var(--emerald)]",
                  isTransparent
                    ? "text-white hover:bg-white/10"
                    : "text-[color:var(--text-primary)] hover:bg-[color:var(--surface-elevated)]",
                ].join(" ")}
              >
                <svg
                  aria-hidden="true"
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                >
                  {menuOpen ? (
                    <>
                      <path d="M18 6L6 18" />
                      <path d="M6 6l12 12" />
                    </>
                  ) : (
                    <>
                      <path d="M4 6h16" />
                      <path d="M4 12h16" />
                      <path d="M4 18h16" />
                    </>
                  )}
                </svg>
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile full-screen overlay */}
      <div
        id="mobile-menu"
        ref={overlayRef}
        role="dialog"
        aria-modal="true"
        aria-label="Mobile navigation"
        style={{ display: "none" }}
        className="fixed inset-0 z-40 md:hidden flex flex-col bg-[color:var(--band-bg)] text-[color:var(--band-text)]"
      >
        {/* Top bar in overlay – just logo and close */}
        <div className="flex items-center justify-between px-4 h-16 border-b border-white/10">
          <Link
            href="/"
            aria-label="ZAVÉRAYA – home"
            onClick={() => setMenuOpen(false)}
            className="focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white rounded-sm"
          >
            <Logo tone="light" variant="lockup" className="h-8 w-auto" />
          </Link>
          <button
            type="button"
            ref={lastFocusRef}
            onClick={() => setMenuOpen(false)}
            aria-label="Close menu"
            className="inline-flex items-center justify-center rounded-md p-2 min-w-[44px] min-h-[44px] text-white/80 hover:text-white hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          >
            <svg
              aria-hidden="true"
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
            >
              <path d="M18 6L6 18" />
              <path d="M6 6l12 12" />
            </svg>
          </button>
        </div>

        {/* Nav links */}
        <nav
          aria-label="Mobile navigation"
          className="flex-1 flex flex-col justify-center px-8 gap-2"
        >
          {NAV_ITEMS.map((item, i) => {
            const isActive =
              item.href === "/"
                ? pathname === "/"
                : pathname.startsWith(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                ref={i === 0 ? firstFocusRef : undefined}
                onClick={() => setMenuOpen(false)}
                className={[
                  "flex items-center py-3 text-2xl font-medium font-[var(--font-cormorant)] transition-colors duration-150",
                  "min-h-[44px] rounded-md px-2",
                  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white",
                  isActive
                    ? "text-[color:var(--band-accent)]"
                    : "text-[color:var(--band-text)] hover:text-[color:var(--band-accent)]",
                ].join(" ")}
                aria-current={isActive ? "page" : undefined}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        {/* Footer strip in overlay */}
        <div className="px-8 py-6 border-t border-white/10 flex flex-col gap-3">
          <a
            href={buildWhatsAppUrl({ topic: "Enquiry" })}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 w-full py-3 rounded-full bg-[color:var(--emerald)] text-white font-medium min-h-[44px] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          >
            <svg
              aria-hidden="true"
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="currentColor"
            >
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
            </svg>
            WhatsApp us
          </a>
          <div className="text-sm text-[color:var(--band-muted)] text-center">
            {siteConfig.email} · {siteConfig.phoneDisplay}
          </div>
        </div>
      </div>
    </>
  );
}
