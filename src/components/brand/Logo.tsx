import type { SVGProps } from "react";

export type LogoTone = "auto" | "light" | "dark";
export type LogoVariant = "lockup" | "mark" | "wordmark";

export interface LogoProps {
  tone?: LogoTone;
  variant?: LogoVariant;
  className?: string;
  title?: string;
  decorative?: boolean;
}

const TONE_CLASS: Record<LogoTone, string> = {
  auto: "text-ink",
  light: "text-band-ink",
  dark: "text-[#14211C]",
};

function MarkSvg(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 40 40"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      {...props}
    >
      {/* Draped-fabric arch silhouette + Z monogram in one consistent stroke weight */}
      <path
        d="M8 34V16C8 9.373 13.373 4 20 4C26.627 4 32 9.373 32 16V34"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M12.5 14H27.5C24.5 19.5 15.5 22.5 12.5 28H27.5"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M6 34H34"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinecap="round"
      />
    </svg>
  );
}

/**
 * Vector-path wordmark "ZAVÉRAYA" so the É glyph never depends on font loading.
 * Uses crisp hairline-serif proportions in a 264x28 viewBox.
 */
function WordmarkSvg(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 264 28"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      {...props}
    >
      {/* Z */}
      <path
        d="M4 7H20L5 24H21M3 7H5M19 24H22"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="square"
        strokeLinejoin="miter"
      />
      {/* A */}
      <path
        d="M34 24L42 7L50 24M37 18.5H47M32 24H36M48 24H52"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="square"
        strokeLinejoin="miter"
      />
      {/* V */}
      <path
        d="M62 7L70 24L78 7M60 7H64M76 7H80"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="square"
        strokeLinejoin="miter"
      />
      {/* É (with acute accent) */}
      <path
        d="M93 7V24M93 7H106M93 15.2H103.5M93 24H106.5M91 7H94M91 24H94M98 4.2L103 1.5"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="square"
        strokeLinejoin="miter"
      />
      {/* R */}
      <path
        d="M120 24V7H130C133.5 7 135.5 8.8 135.5 11.5C135.5 14.2 133.5 15.8 130 15.8H120M128.5 15.8L136 24M118 7H121M118 24H122"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="square"
        strokeLinejoin="miter"
      />
      {/* A */}
      <path
        d="M148 24L156 7L164 24M151 18.5H161M146 24H150M162 24H166"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="square"
        strokeLinejoin="miter"
      />
      {/* Y */}
      <path
        d="M176 7L184 16.5L192 7M184 16.5V24M174 7H178M190 7H194M182 24H186"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="square"
        strokeLinejoin="miter"
      />
      {/* A */}
      <path
        d="M204 24L212 7L220 24M207 18.5H217M202 24H206M218 24H222"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="square"
        strokeLinejoin="miter"
      />
    </svg>
  );
}

export function Logo({
  tone = "auto",
  variant = "lockup",
  className = "",
  title = "ZAVÉRAYA",
  decorative = false,
}: LogoProps) {
  const toneClass = TONE_CLASS[tone];
  const a11yProps = decorative
    ? ({ "aria-hidden": true } as const)
    : ({ role: "img", "aria-label": title } as const);

  if (variant === "mark") {
    return (
      <span className={`inline-flex items-center ${toneClass} ${className}`} {...a11yProps}>
        <MarkSvg className="h-full w-auto" />
      </span>
    );
  }

  if (variant === "wordmark") {
    return (
      <span className={`inline-flex items-center ${toneClass} ${className}`} {...a11yProps}>
        <WordmarkSvg className="h-full w-auto" />
      </span>
    );
  }

  return (
    <span
      className={`inline-flex items-center gap-2.5 ${toneClass} ${className}`}
      {...a11yProps}
    >
      <MarkSvg className="h-full w-auto shrink-0" />
      <WordmarkSvg className="h-[68%] w-auto shrink-0" />
    </span>
  );
}
