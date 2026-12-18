"use client";

/**
 * Ultra-subtle, low-opacity architectural & monogram background patterns
 * inspired by Rajiv Talreja's soft background curves, tailored to IBGH's
 * champagne (#C6AD83) and deep forest (#244B3C) palette.
 */
export default function WatermarkPattern({
  variant = "monogram",
  tone = "light",
  className = "",
}) {
  const strokeColor = tone === "dark" ? "#C6AD83" : "#B89B6A";
  const secondaryStroke = tone === "dark" ? "#244B3C" : "#C6AD83";
  const opacityClass = tone === "dark" ? "opacity-[0.07]" : "opacity-[0.11]";

  if (variant === "monogram") {
    return (
      <div
        aria-hidden="true"
        className={`pointer-events-none select-none absolute inset-0 overflow-hidden ${className}`}
      >
        <svg
          viewBox="0 0 900 900"
          fill="none"
          className={`absolute -right-24 top-1/2 -translate-y-1/2 h-[640px] w-[640px] sm:h-[820px] sm:w-[820px] ${opacityClass}`}
        >
          {/* Sweeping architectural "IB" ribbon + compass ring */}
          <circle
            cx="470"
            cy="450"
            r="340"
            stroke={strokeColor}
            strokeWidth="34"
          />
          <path
            d="M320 220V680"
            stroke={strokeColor}
            strokeWidth="44"
            strokeLinecap="round"
          />
          <path
            d="M420 220H545C625 220 675 268 675 332C675 385 638 424 585 438C652 452 695 498 695 562C695 632 638 680 548 680H420"
            stroke={secondaryStroke}
            strokeWidth="42"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M120 560C280 410 560 360 840 480"
            stroke={strokeColor}
            strokeWidth="18"
            strokeLinecap="round"
          />
        </svg>
      </div>
    );
  }

  if (variant === "sweep") {
    return (
      <div
        aria-hidden="true"
        className={`pointer-events-none select-none absolute inset-0 overflow-hidden ${className}`}
      >
        <svg
          viewBox="0 0 1200 600"
          fill="none"
          className={`absolute -left-24 top-1/2 -translate-y-1/2 h-[520px] w-[1100px] ${opacityClass}`}
        >
          <path
            d="M-60 470C180 120 520 520 820 210C980 45 1140 120 1260 260"
            stroke={strokeColor}
            strokeWidth="48"
            strokeLinecap="round"
          />
          <circle
            cx="260"
            cy="240"
            r="190"
            stroke={secondaryStroke}
            strokeWidth="26"
          />
          <circle
            cx="960"
            cy="390"
            r="150"
            stroke={strokeColor}
            strokeWidth="22"
          />
        </svg>
      </div>
    );
  }

  if (variant === "compass") {
    return (
      <div
        aria-hidden="true"
        className={`pointer-events-none select-none absolute inset-0 overflow-hidden ${className}`}
      >
        <svg
          viewBox="0 0 900 900"
          fill="none"
          className={`absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 h-[760px] w-[760px] ${opacityClass}`}
        >
          <circle
            cx="450"
            cy="450"
            r="360"
            stroke={strokeColor}
            strokeWidth="36"
          />
          <circle
            cx="450"
            cy="450"
            r="235"
            stroke={secondaryStroke}
            strokeWidth="22"
          />
          <path
            d="M150 610C310 280 590 220 770 360"
            stroke={strokeColor}
            strokeWidth="28"
            strokeLinecap="round"
          />
        </svg>
      </div>
    );
  }

  // "corner" — subtle bottom-right architectural ring like Rajiv Talreja's footer
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none select-none absolute inset-0 overflow-hidden ${className}`}
    >
      <svg
        viewBox="0 0 500 500"
        fill="none"
        className={`absolute -bottom-28 -right-24 h-[380px] w-[380px] ${opacityClass}`}
      >
        <circle
          cx="250"
          cy="250"
          r="190"
          stroke={strokeColor}
          strokeWidth="44"
        />
        <circle
          cx="250"
          cy="250"
          r="105"
          stroke={secondaryStroke}
          strokeWidth="20"
        />
      </svg>
    </div>
  );
}
