/**
 * Placeholder SVG for development.
 * Replace with BrandedImage + real JPG once images are sourced/generated.
 * This shows the duotone treatment structure.
 */
export function PlaceholderImage({ label, arm = "security" }: { label: string; arm?: "security" | "recruitment" }) {
  const isDark = true;
  const textColor = isDark ? "#B6D6DE" : "#0B0B0C";
  const accentColor = arm === "recruitment" ? "#1B6748" : "#1092D4";

  return (
    <svg viewBox="0 0 1920 1080" className="w-full h-full">
      {/* base gradient (duotone mock) */}
      <defs>
        <linearGradient id="duotoneBg" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" style={{ stopColor: "#0B0B0C", stopOpacity: 1 }} />
          <stop offset="50%" style={{ stopColor: "#14181C", stopOpacity: 1 }} />
          <stop offset="100%" style={{ stopColor: accentColor, stopOpacity: 0.3 }} />
        </linearGradient>
      </defs>
      <rect width="1920" height="1080" fill="url(#duotoneBg)" />

      {/* placeholder text */}
      <text
        x="960"
        y="540"
        textAnchor="middle"
        dominantBaseline="middle"
        fontSize="48"
        fontFamily="system-ui"
        fill={textColor}
      >
        {label}
      </text>
      <text
        x="960"
        y="620"
        textAnchor="middle"
        dominantBaseline="middle"
        fontSize="20"
        fontFamily="system-ui"
        fill={textColor}
        opacity="0.6"
      >
        Replace with real image from /public/img/
      </text>
    </svg>
  );
}
