import { cn } from "@/lib/utils";

/**
 * Custom hero illustration — the logo's kneeling-archer motif, reinterpreted as
 * a clean night-watch silhouette (NOT the raw logo art). Drawn as a duotone:
 * a dark steel-blue figure rim-lit in hatari-blue, over a soft blue glow.
 * Decorative only (aria-hidden); the hero heading carries the meaning.
 */
export function HeroArcher({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 400 480"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
      className={cn("h-full w-full", className)}
    >
      <defs>
        <linearGradient id="archer-bg" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#14181C" />
          <stop offset="1" stopColor="#0B0B0C" />
        </linearGradient>
        <radialGradient id="archer-glow" cx="0.52" cy="0.46" r="0.5">
          <stop offset="0" stopColor="#1092D4" stopOpacity="0.45" />
          <stop offset="0.6" stopColor="#0A6BA0" stopOpacity="0.12" />
          <stop offset="1" stopColor="#0A6BA0" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="archer-fig" x1="0" y1="0" x2="0.3" y2="1">
          <stop offset="0" stopColor="#2A3A46" />
          <stop offset="1" stopColor="#121C23" />
        </linearGradient>
      </defs>

      {/* night ground + glow */}
      <rect width="400" height="480" fill="url(#archer-bg)" />
      <circle cx="208" cy="220" r="200" fill="url(#archer-glow)" />
      <ellipse cx="196" cy="392" rx="150" ry="16" fill="#000000" opacity="0.5" />
      <line
        x1="40"
        y1="388"
        x2="360"
        y2="388"
        stroke="#1092D4"
        strokeOpacity="0.25"
        strokeWidth="1.5"
      />

      {/* figure — thick rounded strokes read as a solid silhouette */}
      <g
        fill="none"
        stroke="url(#archer-fig)"
        strokeWidth="26"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        {/* back (kneeling) leg — knee to ground */}
        <path d="M182 286 L150 360 L112 374" />
        {/* front (planted) leg */}
        <path d="M182 286 L236 304 L236 380" />
        {/* torso, leaning into the draw */}
        <path d="M182 286 L176 192" />
        {/* lead (bow) arm, extended right */}
        <path d="M178 198 L298 216" />
        {/* draw arm, string pulled to the jaw */}
        <path d="M178 198 L138 168" />
      </g>

      {/* planted foot */}
      <path
        d="M232 380 L266 380"
        stroke="url(#archer-fig)"
        strokeWidth="20"
        strokeLinecap="round"
      />

      {/* head */}
      <circle cx="172" cy="156" r="27" fill="url(#archer-fig)" />

      {/* bow + string + arrow */}
      <g fill="none" strokeLinecap="round">
        {/* bow limb */}
        <path
          d="M312 146 Q338 216 312 286"
          stroke="#9FD3EA"
          strokeOpacity="0.85"
          strokeWidth="5"
        />
        {/* drawn string */}
        <path
          d="M312 146 L138 168 L312 286"
          stroke="#B6D6DE"
          strokeOpacity="0.55"
          strokeWidth="2"
        />
        {/* arrow */}
        <path d="M138 168 L344 182" stroke="#E8E929" strokeWidth="3" />
        {/* arrowhead */}
        <path
          d="M344 182 L332 175 M344 182 L333 190"
          stroke="#E8E929"
          strokeWidth="3"
        />
      </g>

      {/* hatari-blue rim light along the leading edges */}
      <g
        fill="none"
        stroke="#1092D4"
        strokeWidth="2.5"
        strokeLinecap="round"
        opacity="0.9"
      >
        <path d="M178 198 L296 215" />
        <path d="M182 286 L177 196" />
        <path d="M182 286 L235 303" />
        <path d="M155 138 A27 27 0 0 1 190 150" />
      </g>
    </svg>
  );
}
