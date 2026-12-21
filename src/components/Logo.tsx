import React, { useId } from "react";

interface LogoProps {
  variant?: "primary" | "reversed";
  className?: string;
}

/**
 * Crisp Retina-ready SVG vector rendering of the Tanah Origin Indonesia logo
 * (matching the uploaded primary mark + monochrome white reversed variant for dark bands).
 */
export function Logo({ variant = "primary", className = "" }: LogoProps) {
  const isReversed = variant === "reversed";
  const textCol = isReversed ? "#FFFFFF" : "#0D1E31";
  const subCol = isReversed ? "#B6C7D9" : "#4B5A68";
  const waveCol = isReversed ? "#FFFFFF" : "#0D1E31";
  const terra1 = isReversed ? "#E8845C" : "#B8461E";
  const terra2 = isReversed ? "#C8D6E5" : "#6E4429";

  return (
    <span className={`inline-flex flex-col select-none ${className}`} aria-label="Tanah Origin Indonesia">
      <span
        className="font-display font-bold text-[17px] sm:text-[18px] tracking-[-0.02em] leading-none"
        style={{ color: textCol }}
      >
        TANAH ORIGIN
      </span>
      <span className="flex items-center gap-2 mt-1">
        <span
          className="text-[10px] font-semibold tracking-[0.18em] leading-none"
          style={{ color: subCol }}
        >
          INDONESIA
        </span>
        <svg
          width="54"
          height="12"
          viewBox="0 0 64 14"
          fill="none"
          aria-hidden="true"
          className="shrink-0"
        >
          <path d="M0 2H26C30 2 32 4 36 4C40 4 42 2 46 2H56" stroke={terra1} strokeWidth="1.6" />
          <path d="M26 2C30 2 32 4 36 4C40 4 42 2 46 2H58" stroke={waveCol} strokeWidth="1.6" />
          <path d="M56 0.2L62 2.1L56 4.1" fill={waveCol} />
          <path d="M0 5.5H26C30 5.5 32 7.5 36 7.5C40 7.5 42 5.5 46 5.5H56" stroke={terra2} strokeWidth="1.5" />
          <path d="M26 5.5C30 5.5 32 7.5 36 7.5C40 7.5 42 5.5 46 5.5H56" stroke={waveCol} strokeWidth="1.5" />
          <path d="M0 9H26C30 9 32 11 36 11C40 11 42 9 46 9H56" stroke={terra1} strokeWidth="1.5" />
          <path d="M26 9C30 9 32 11 36 11C40 11 42 9 46 9H56" stroke={waveCol} strokeWidth="1.5" />
          <path d="M0 12.4H26C30 12.4 32 13.4 36 13.4C40 13.4 42 12.4 46 12.4H56" stroke={terra2} strokeWidth="1.5" />
          <path d="M26 12.4C30 12.4 32 13.4 36 13.4C40 13.4 42 12.4 46 12.4H56" stroke={waveCol} strokeWidth="1.5" />
        </svg>
      </span>
    </span>
  );
}

export function SoilToSeaWave({ className = "w-full h-7" }: { className?: string }) {
  const gradId = useId();
  return (
    <svg
      className={className}
      viewBox="0 0 800 32"
      fill="none"
      preserveAspectRatio="none"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={gradId} x1="0" y1="0" x2="800" y2="0" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#B8461E" />
          <stop offset="38%" stopColor="#6E4429" />
          <stop offset="54%" stopColor="#264A70" />
          <stop offset="100%" stopColor="#6D97C2" />
        </linearGradient>
      </defs>
      <path
        d="M0 6 H300 C350 6 370 14 420 14 C470 14 490 6 540 6 C590 6 610 14 660 14 C710 14 740 6 790 6"
        stroke={`url(#${gradId})`}
        strokeWidth="1.8"
        opacity="0.9"
      />
      <path
        d="M0 14 H300 C350 14 370 22 420 22 C470 22 490 14 540 14 C590 14 610 22 660 22 C710 22 740 14 790 14"
        stroke={`url(#${gradId})`}
        strokeWidth="1.4"
        opacity="0.6"
      />
      <path
        d="M0 22 H300 C350 22 370 28 420 28 C470 28 490 22 540 22 C590 22 610 28 660 28 C710 28 740 22 790 22"
        stroke={`url(#${gradId})`}
        strokeWidth="1.2"
        opacity="0.38"
      />
      <polygon points="786,2 798,6 786,10" fill="#6D97C2" />
    </svg>
  );
}
