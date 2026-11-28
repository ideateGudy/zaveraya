"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useState } from "react";
import {
  ArrowUpRight,
  Calendar,
  CheckCircle2,
  Clock,
  Mail,
  MapPin,
  Phone,
} from "lucide-react";
import {
  EVENT_TYPES,
  EVENT_TYPE_META,
  GUEST_BAND_META,
  siteConfig,
} from "@/config/site";
import { getEventBySlug } from "@/lib/events";
import { buildWhatsAppUrl } from "@/lib/whatsapp";
import type { EventType, GuestBand } from "@/types";

type ContactMode = "enquiry" | "discovery";

const LOCATIONS = [
  "Lagos",
  "Abuja",
  "Port Harcourt",
  "Destination or diaspora",
] as const;

const GUEST_BANDS = Object.keys(GUEST_BAND_META) as GuestBand[];

const PHONE_REGEX = /^\+?[0-9\s-]{8,18}$/;
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function ContactClient() {
  const searchParams = useSearchParams();

  const initialMode: ContactMode =
    searchParams.get("intent") === "discovery-call" ? "discovery" : "enquiry";
  const paramType = searchParams.get("type");
  const paramStyle = searchParams.get("style");
  const matchedStyle = paramStyle ? getEventBySlug(paramStyle) : undefined;

  const resolvedType: string =
    paramType && (EVENT_TYPES as string[]).includes(paramType)
      ? paramType
      : matchedStyle?.eventType ?? "weddings";

  const [mode, setMode] = useState<ContactMode>(initialMode);

  // Enquiry state
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [whatsapp, setWhatsapp] = useState("");
  const [eventType, setEventType] = useState(resolvedType);
  const [styleInterest, setStyleInterest] = useState(matchedStyle?.title ?? "");
  const [location, setLocation] = useState<string>("Lagos");
  const [guestBand, setGuestBand] = useState<string>("medium");
  const [targetDate, setTargetDate] = useState("");
  const [notes, setNotes] = useState("");
  const [keepPrivate, setKeepPrivate] = useState(false);

  // Discovery call state
  const [callWindow, setCallWindow] = useState("");
  const [callTopic, setCallTopic] = useState(
    matchedStyle ? `Style: ${matchedStyle.title}` : "Wedding or celebration planning"
  );

  // Shared NDPA consent (must start unchecked)
  const [consent, setConsent] = useState(false);

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submittedUrl, setSubmittedUrl] = useState<string | null>(null);

  const validateEnquiry = () => {
    const next: Record<string, string> = {};
    if (!name.trim()) next.name = "Please enter your name.";
    if (!EMAIL_REGEX.test(email.trim())) next.email = "Please enter a valid email address.";
    if (!PHONE_REGEX.test(whatsapp.trim())) {
      next.whatsapp = "Please enter a valid WhatsApp number (e.g. +234 903 306 9636).";
    }
    if (!consent) {
      next.consent = "Please confirm consent so we can reply to your enquiry.";
    }
    return next;
  };

  const validateDiscovery = () => {
    const next: Record<string, string> = {};
    if (!name.trim()) next.name = "Please enter your name.";
    if (!PHONE_REGEX.test(whatsapp.trim())) {
      next.whatsapp = "Please enter a valid WhatsApp number (e.g. +234 903 306 9636).";
    }
    if (!callWindow.trim()) {
      next.callWindow = "Please share a preferred day and time window.";
    }
    if (!consent) {
      next.consent = "Please confirm consent so we can arrange your call.";
    }
    return next;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const validationErrors =
      mode === "enquiry" ? validateEnquiry() : validateDiscovery();

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setErrors({});

    let url = "";
    if (mode === "enquiry") {
      const typeLabel =
        eventType === "other"
          ? "Other"
          : EVENT_TYPE_META[eventType as EventType]?.label ?? eventType;
      const guestLabel =
        GUEST_BAND_META[guestBand as GuestBand]?.label ?? guestBand;

      url = buildWhatsAppUrl({
        topic: "Event enquiry",
        details: {
          Name: name.trim(),
          Email: email.trim(),
          WhatsApp: whatsapp.trim(),
          "Event type": typeLabel,
          "Style of interest": styleInterest.trim() || undefined,
          Location: location,
          "Estimated guests": guestLabel,
          "Target date / season": targetDate.trim() || undefined,
          Notes: notes.trim() || undefined,
          "Keep event private (no social posting)": keepPrivate,
          "NDPA consent": "Confirmed",
        },
      });
    } else {
      url = buildWhatsAppUrl({
        topic: "Discovery call request",
        details: {
          Name: name.trim(),
          WhatsApp: whatsapp.trim(),
          "Preferred day & time": callWindow.trim(),
          Topic: callTopic.trim(),
          "NDPA consent": "Confirmed",
        },
      });
    }

    setSubmittedUrl(url);
    window.open(url, "_blank", "noopener,noreferrer");
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
      {/* Left: Form column */}
      <div className="lg:col-span-7">
        {/* Mode switcher */}
        <div
          role="tablist"
          aria-label="Contact options"
          className="flex flex-wrap gap-2 mb-8"
        >
          <button
            type="button"
            role="tab"
            id="tab-enquiry"
            aria-selected={mode === "enquiry"}
            onClick={() => {
              setMode("enquiry");
              setErrors({});
              setSubmittedUrl(null);
            }}
            className={[
              "px-5 py-2.5 rounded-full text-sm font-medium min-h-[44px] transition-colors",
              "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[color:var(--focus)]",
              mode === "enquiry"
                ? "bg-[color:var(--emerald)] text-[color:var(--emerald-on)]"
                : "border border-[color:var(--border)] bg-[color:var(--surface-elevated)] text-[color:var(--ink)] hover:border-[color:var(--brass)]",
            ].join(" ")}
          >
            Send an enquiry
          </button>

          <button
            type="button"
            role="tab"
            id="tab-discovery"
            aria-selected={mode === "discovery"}
            onClick={() => {
              setMode("discovery");
              setErrors({});
              setSubmittedUrl(null);
            }}
            className={[
              "px-5 py-2.5 rounded-full text-sm font-medium min-h-[44px] transition-colors",
              "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[color:var(--focus)]",
              mode === "discovery"
                ? "bg-[color:var(--emerald)] text-[color:var(--emerald-on)]"
                : "border border-[color:var(--border)] bg-[color:var(--surface-elevated)] text-[color:var(--ink)] hover:border-[color:var(--brass)]",
            ].join(" ")}
          >
            Book a discovery call
          </button>
        </div>

        {submittedUrl ? (
          <div
            role="status"
            aria-live="polite"
            className="rounded-2xl border border-[color:var(--emerald)] bg-[color:var(--surface-elevated)] p-6 sm:p-8 space-y-4"
          >
            <div className="flex items-center gap-3 text-[color:var(--emerald-ink)]">
              <CheckCircle2 className="w-6 h-6 flex-shrink-0" aria-hidden="true" />
              <h2 className="font-[family-name:var(--font-display)] text-2xl font-medium text-[color:var(--ink)]">
                Your message is ready for WhatsApp
              </h2>
            </div>
            <p className="text-sm text-[color:var(--ink-muted)] leading-relaxed">
              We have prepared your details in WhatsApp. If a new window did not
              open automatically, use the button below to send it directly to
              our studio.
            </p>
            <div className="flex flex-wrap gap-3 pt-2">
              <a
                href={submittedUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-[color:var(--emerald)] text-[color:var(--emerald-on)] text-sm font-medium min-h-[44px] hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[color:var(--focus)]"
              >
                <span>Open WhatsApp message</span>
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </a>
              <button
                type="button"
                onClick={() => setSubmittedUrl(null)}
                className="px-5 py-3 rounded-full border border-[color:var(--border)] text-sm font-medium min-h-[44px] text-[color:var(--ink)] hover:border-[color:var(--brass)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[color:var(--focus)]"
              >
                Edit details
              </button>
            </div>
          </div>
        ) : (
          <form
            onSubmit={handleSubmit}
            noValidate
            className="rounded-2xl border border-[color:var(--border)] bg-[color:var(--surface-elevated)] p-6 sm:p-8 space-y-5"
          >
            {/* Shared: Name & WhatsApp */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div>
                <label
                  htmlFor="contact-name"
                  className="block text-sm font-medium text-[color:var(--ink)] mb-1.5"
                >
                  Full name <span aria-hidden="true">*</span>
                </label>
                <input
                  id="contact-name"
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  aria-invalid={Boolean(errors.name)}
                  aria-describedby={errors.name ? "error-name" : undefined}
                  placeholder="Adaobi Okafor"
                  className="w-full min-h-[44px] px-3.5 rounded-lg border border-[color:var(--border)] bg-[color:var(--surface)] text-sm text-[color:var(--ink)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[color:var(--focus)]"
                />
                {errors.name ? (
                  <p id="error-name" className="mt-1.5 text-xs text-red-600 dark:text-red-400">
                    {errors.name}
                  </p>
                ) : null}
              </div>

              <div>
                <label
                  htmlFor="contact-whatsapp"
                  className="block text-sm font-medium text-[color:var(--ink)] mb-1.5"
                >
                  WhatsApp number <span aria-hidden="true">*</span>
                </label>
                <input
                  id="contact-whatsapp"
                  type="tel"
                  required
                  value={whatsapp}
                  onChange={(e) => setWhatsapp(e.target.value)}
                  aria-invalid={Boolean(errors.whatsapp)}
                  aria-describedby={errors.whatsapp ? "error-whatsapp" : "hint-whatsapp"}
                  placeholder="+234 903 306 9636"
                  className="w-full min-h-[44px] px-3.5 rounded-lg border border-[color:var(--border)] bg-[color:var(--surface)] text-sm text-[color:var(--ink)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[color:var(--focus)]"
                />
                <p id="hint-whatsapp" className="mt-1 text-xs text-[color:var(--ink-muted)]">
                  Include country code (e.g. +234 for Nigeria).
                </p>
                {errors.whatsapp ? (
                  <p id="error-whatsapp" className="mt-1 text-xs text-red-600 dark:text-red-400">
                    {errors.whatsapp}
                  </p>
                ) : null}
              </div>
            </div>

            {mode === "enquiry" ? (
              <>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block text-sm font-medium text-[color:var(--ink)] mb-1.5"
                    >
                      Email address <span aria-hidden="true">*</span>
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      aria-invalid={Boolean(errors.email)}
                      aria-describedby={errors.email ? "error-email" : undefined}
                      placeholder="you@example.com"
                      className="w-full min-h-[44px] px-3.5 rounded-lg border border-[color:var(--border)] bg-[color:var(--surface)] text-sm text-[color:var(--ink)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[color:var(--focus)]"
                    />
                    {errors.email ? (
                      <p id="error-email" className="mt-1.5 text-xs text-red-600 dark:text-red-400">
                        {errors.email}
                      </p>
                    ) : null}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-type"
                      className="block text-sm font-medium text-[color:var(--ink)] mb-1.5"
                    >
                      Occasion type
                    </label>
                    <select
                      id="contact-type"
                      value={eventType}
                      onChange={(e) => setEventType(e.target.value)}
                      className="w-full min-h-[44px] px-3.5 rounded-lg border border-[color:var(--border)] bg-[color:var(--surface)] text-sm text-[color:var(--ink)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[color:var(--focus)]"
                    >
                      {EVENT_TYPES.map((t) => (
                        <option key={t} value={t}>
                          {EVENT_TYPE_META[t].label}
                        </option>
                      ))}
                      <option value="other">Other</option>
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="contact-location"
                      className="block text-sm font-medium text-[color:var(--ink)] mb-1.5"
                    >
                      Location
                    </label>
                    <select
                      id="contact-location"
                      value={location}
                      onChange={(e) => setLocation(e.target.value)}
                      className="w-full min-h-[44px] px-3.5 rounded-lg border border-[color:var(--border)] bg-[color:var(--surface)] text-sm text-[color:var(--ink)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[color:var(--focus)]"
                    >
                      {LOCATIONS.map((loc) => (
                        <option key={loc} value={loc}>
                          {loc}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-guests"
                      className="block text-sm font-medium text-[color:var(--ink)] mb-1.5"
                    >
                      Estimated guest count
                    </label>
                    <select
                      id="contact-guests"
                      value={guestBand}
                      onChange={(e) => setGuestBand(e.target.value)}
                      className="w-full min-h-[44px] px-3.5 rounded-lg border border-[color:var(--border)] bg-[color:var(--surface)] text-sm text-[color:var(--ink)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[color:var(--focus)]"
                    >
                      {GUEST_BANDS.map((band) => (
                        <option key={band} value={band}>
                          {GUEST_BAND_META[band].label}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="contact-date"
                      className="block text-sm font-medium text-[color:var(--ink)] mb-1.5"
                    >
                      Target date or season
                    </label>
                    <input
                      id="contact-date"
                      type="text"
                      value={targetDate}
                      onChange={(e) => setTargetDate(e.target.value)}
                      placeholder="e.g. December 2026"
                      className="w-full min-h-[44px] px-3.5 rounded-lg border border-[color:var(--border)] bg-[color:var(--surface)] text-sm text-[color:var(--ink)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[color:var(--focus)]"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-style"
                      className="block text-sm font-medium text-[color:var(--ink)] mb-1.5"
                    >
                      Style of interest (optional)
                    </label>
                    <input
                      id="contact-style"
                      type="text"
                      value={styleInterest}
                      onChange={(e) => setStyleInterest(e.target.value)}
                      placeholder="e.g. Royal Emerald Banquet"
                      className="w-full min-h-[44px] px-3.5 rounded-lg border border-[color:var(--border)] bg-[color:var(--surface)] text-sm text-[color:var(--ink)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[color:var(--focus)]"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-notes"
                    className="block text-sm font-medium text-[color:var(--ink)] mb-1.5"
                  >
                    Tell us about your occasion (optional)
                  </label>
                  <textarea
                    id="contact-notes"
                    rows={3}
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="Venue name, colour preferences, or key moments you have in mind."
                    className="w-full px-3.5 py-2.5 rounded-lg border border-[color:var(--border)] bg-[color:var(--surface)] text-sm text-[color:var(--ink)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[color:var(--focus)]"
                  />
                </div>

                {/* Private event switch */}
                <div className="flex items-center justify-between gap-4 py-2 border-t border-[color:var(--border)]">
                  <div>
                    <span
                      id="private-event-label"
                      className="block text-sm font-medium text-[color:var(--ink)]"
                    >
                      Keep my event private / no social posting
                    </span>
                    <span className="text-xs text-[color:var(--ink-muted)]">
                      We will not photograph or publish your room on social channels.
                    </span>
                  </div>
                  <button
                    type="button"
                    role="switch"
                    aria-checked={keepPrivate}
                    aria-labelledby="private-event-label"
                    onClick={() => setKeepPrivate((v) => !v)}
                    className={[
                      "relative inline-flex items-center flex-shrink-0 w-12 h-7 rounded-full transition-colors min-h-[44px] min-w-[48px] px-1",
                      "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[color:var(--focus)]",
                    ].join(" ")}
                  >
                    <span
                      className={[
                        "inline-flex items-center w-12 h-7 rounded-full p-0.5 transition-colors",
                        keepPrivate
                          ? "bg-[color:var(--emerald)]"
                          : "bg-[color:var(--border)]",
                      ].join(" ")}
                    >
                      <span
                        className={[
                          "w-6 h-6 rounded-full bg-white shadow transition-transform",
                          keepPrivate ? "translate-x-5" : "translate-x-0",
                        ].join(" ")}
                      />
                    </span>
                  </button>
                </div>
              </>
            ) : (
              /* Discovery-call fields */
              <>
                <div>
                  <label
                    htmlFor="call-window"
                    className="block text-sm font-medium text-[color:var(--ink)] mb-1.5"
                  >
                    Preferred day &amp; time window <span aria-hidden="true">*</span>
                  </label>
                  <input
                    id="call-window"
                    type="text"
                    required
                    value={callWindow}
                    onChange={(e) => setCallWindow(e.target.value)}
                    aria-invalid={Boolean(errors.callWindow)}
                    aria-describedby={errors.callWindow ? "error-call-window" : undefined}
                    placeholder="e.g. Thursday between 2:00 PM and 4:00 PM WAT"
                    className="w-full min-h-[44px] px-3.5 rounded-lg border border-[color:var(--border)] bg-[color:var(--surface)] text-sm text-[color:var(--ink)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[color:var(--focus)]"
                  />
                  {errors.callWindow ? (
                    <p id="error-call-window" className="mt-1.5 text-xs text-red-600 dark:text-red-400">
                      {errors.callWindow}
                    </p>
                  ) : null}
                </div>

                <div>
                  <label
                    htmlFor="call-topic"
                    className="block text-sm font-medium text-[color:var(--ink)] mb-1.5"
                  >
                    What would you like to discuss?
                  </label>
                  <input
                    id="call-topic"
                    type="text"
                    value={callTopic}
                    onChange={(e) => setCallTopic(e.target.value)}
                    className="w-full min-h-[44px] px-3.5 rounded-lg border border-[color:var(--border)] bg-[color:var(--surface)] text-sm text-[color:var(--ink)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[color:var(--focus)]"
                  />
                </div>
              </>
            )}

            {/* NDPA Consent checkbox */}
            <div className="pt-2 border-t border-[color:var(--border)]">
              <label className="flex items-start gap-3 cursor-pointer min-h-[44px] py-1">
                <input
                  id="contact-consent"
                  type="checkbox"
                  checked={consent}
                  onChange={(e) => setConsent(e.target.checked)}
                  aria-invalid={Boolean(errors.consent)}
                  aria-describedby={errors.consent ? "error-consent" : undefined}
                  className="mt-1 w-5 h-5 rounded border-[color:var(--border)] accent-[color:var(--emerald)] flex-shrink-0"
                />
                <span className="text-xs text-[color:var(--ink-muted)] leading-relaxed">
                  I consent to ZAVÉRAYA using the details above to respond to my
                  request via WhatsApp or email, under the Nigeria Data
                  Protection Act (2023). You may withdraw consent at any time.
                </span>
              </label>
              <div className="flex flex-wrap items-center gap-4 pl-8 text-xs">
                <Link
                  href="/privacy"
                  className="inline-flex items-center min-h-[44px] underline text-[color:var(--emerald-ink)] hover:opacity-80 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[color:var(--focus)] rounded-sm"
                >
                  Privacy Policy
                </Link>
                <Link
                  href="/terms"
                  className="inline-flex items-center min-h-[44px] underline text-[color:var(--emerald-ink)] hover:opacity-80 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[color:var(--focus)] rounded-sm"
                >
                  Booking Terms
                </Link>
              </div>
              {errors.consent ? (
                <p id="error-consent" className="mt-1 text-xs text-red-600 dark:text-red-400">
                  {errors.consent}
                </p>
              ) : null}
            </div>

            {/* Submit & optional Calendly link */}
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <button
                type="submit"
                className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full bg-[color:var(--emerald)] text-[color:var(--emerald-on)] text-sm font-medium min-h-[48px] hover:opacity-90 transition-opacity focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[color:var(--focus)]"
              >
                <span>
                  {mode === "enquiry"
                    ? "Send enquiry on WhatsApp"
                    : "Request discovery call on WhatsApp"}
                </span>
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </button>

              {mode === "discovery" && siteConfig.discoveryCallUrl ? (
                <a
                  href={siteConfig.discoveryCallUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full border border-[color:var(--border)] text-sm font-medium min-h-[48px] text-[color:var(--ink)] hover:border-[color:var(--brass)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[color:var(--focus)]"
                >
                  <Calendar className="w-4 h-4" aria-hidden="true" />
                  <span>Pick a time</span>
                </a>
              ) : null}
            </div>
          </form>
        )}
      </div>

      {/* Right: Studio details */}
      <aside className="lg:col-span-5 rounded-2xl border border-[color:var(--border)] bg-[color:var(--surface-elevated)] p-6 sm:p-8 space-y-6">
        <div>
          <p className="text-xs uppercase tracking-[0.18em] text-[color:var(--brass-ink)] font-medium mb-2">
            Direct channels
          </p>
          <h2 className="font-[family-name:var(--font-display)] text-3xl font-medium text-[color:var(--ink)]">
            Speak with our producers
          </h2>
        </div>

        <ul className="space-y-4 text-sm">
          <li>
            <a
              href={buildWhatsAppUrl({ topic: "Direct contact" })}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 min-h-[44px] text-[color:var(--ink)] hover:text-[color:var(--emerald-ink)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[color:var(--focus)] rounded-sm"
            >
              <Phone className="w-4 h-4 text-[color:var(--brass-ink)] flex-shrink-0" aria-hidden="true" />
              <span>WhatsApp &amp; Phone: {siteConfig.whatsappDisplay}</span>
            </a>
          </li>
          <li>
            <a
              href={`mailto:${siteConfig.email}`}
              className="flex items-center gap-3 min-h-[44px] text-[color:var(--ink)] hover:text-[color:var(--emerald-ink)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[color:var(--focus)] rounded-sm"
            >
              <Mail className="w-4 h-4 text-[color:var(--brass-ink)] flex-shrink-0" aria-hidden="true" />
              <span>{siteConfig.email}</span>
            </a>
          </li>
          <li className="flex items-start gap-3 text-[color:var(--ink-muted)]">
            <MapPin className="w-4 h-4 text-[color:var(--brass-ink)] flex-shrink-0 mt-0.5" aria-hidden="true" />
            <span>{siteConfig.address}</span>
          </li>
          <li className="flex items-start gap-3 text-[color:var(--ink-muted)]">
            <Clock className="w-4 h-4 text-[color:var(--brass-ink)] flex-shrink-0 mt-0.5" aria-hidden="true" />
            <span>{siteConfig.hours}</span>
          </li>
        </ul>

        <div className="pt-4 border-t border-[color:var(--border)] space-y-2">
          <h3 className="font-[family-name:var(--font-display)] text-xl font-medium text-[color:var(--ink)]">
            International &amp; diaspora bookings
          </h3>
          <p className="text-sm text-[color:var(--ink-muted)] leading-relaxed">
            Planning an occasion in Nigeria from abroad, or staging a
            destination celebration? We run video walk-throughs, clear milestone
            check-ins, and itemised quotes in ₦ or by agreement.
          </p>
        </div>
      </aside>
    </div>
  );
}
