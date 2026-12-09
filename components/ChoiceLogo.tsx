import React from "react";

interface ChoiceLogoProps {
  className?: string;
  size?: "sm" | "md" | "lg";
  showWordmark?: boolean;
}

/**
 * Choice Printers interlocking CP monogram + CHOICE PRINTERS wordmark,
 * adapted from Choice Logo.pdf to match the matte-black (#131312), white,
 * and CMYK (#53A4CF, #DA5B9B, #F3D573) theme.
 */
export function ChoiceLogo({
  className = "",
  size = "md",
  showWordmark = true,
}: ChoiceLogoProps) {
  const dimensions =
    size === "sm"
      ? { icon: 30, textClass: "text-[11px] tracking-[0.22em]" }
      : size === "lg"
      ? { icon: 52, textClass: "text-[15px] tracking-[0.26em]" }
      : { icon: 36, textClass: "text-[12px] tracking-[0.22em]" };

  return (
    <span className={`inline-flex items-center gap-3 select-none ${className}`}>
      <svg
        width={dimensions.icon}
        height={dimensions.icon}
        viewBox="0 0 100 100"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0"
      >
        <defs>
          <linearGradient id="cp-cyan-magenta" x1="8" y1="10" x2="92" y2="90" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#53A4CF" />
            <stop offset="55%" stopColor="#8FD3F4" />
            <stop offset="100%" stopColor="#DA5B9B" />
          </linearGradient>
          <linearGradient id="cp-white-gold" x1="20" y1="12" x2="88" y2="88" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#FFFFFF" />
            <stop offset="70%" stopColor="#F4F4F0" />
            <stop offset="100%" stopColor="#F3D573" />
          </linearGradient>
        </defs>

        {/* Outer interlocking C arc (left-sweeping thick geometric C) */}
        <path
          d="M66 23.5C59.5 17.5 50.8 14 41.2 14C21.2 14 6 29.4 6 49.2C6 69 21.2 84.4 41.2 84.4C44.8 84.4 48.3 83.9 51.6 82.9"
          stroke="url(#cp-white-gold)"
          strokeWidth="12.5"
          strokeLinecap="round"
        />

        {/* Interlocking P loop + diagonal descender stem */}
        <path
          d="M44 68.5L59 19.5H72.5C84.8 19.5 92.5 27.6 92.5 39.2C92.5 52.8 82.4 62.5 67.5 62.5H52"
          stroke="url(#cp-cyan-magenta)"
          strokeWidth="12"
          strokeLinecap="round"
          strokeLinejoin="round"
        />

        {/* P stem continuing cleanly down-left with angled tip as in Choice Logo.pdf */}
        <path
          d="M49.5 50.5L36.5 92L49 87.5L58.5 56"
          fill="url(#cp-cyan-magenta)"
        />
      </svg>

      {showWordmark && (
        <span className="flex flex-col leading-none">
          <span
            className={`font-bold uppercase text-white ${dimensions.textClass}`}
          >
            CHOICE PRINTERS
          </span>
        </span>
      )}
    </span>
  );
}
