import * as React from "react";
import { cn } from "@/lib/utils";

// Shared shield silhouette. The SVG path (viewBox 0 0 100 100, stretched) matches
// the .shield-clip CSS polygon exactly so the clipped content and the stroked
// perimeter line trace the same edge.
const SHIELD_PATH = "M8 0 H92 L100 14 V60 L50 100 L0 60 V14 Z";

export type ShieldFrameProps = {
  children: React.ReactNode;
  /** Toggle the animated "patrol" perimeter line. */
  patrol?: boolean;
  /** Perimeter colour (CSS colour). Defaults to hatari-blue; pass laurel for the recruitment arm. */
  patrolColor?: string;
  /** Aspect ratio of the frame (Tailwind aspect class). Shields read best tall. */
  aspectClassName?: string;
  className?: string;
  contentClassName?: string;
};

/**
 * Clips its children to the shield silhouette and runs the .patrol blue
 * perimeter line around the actual shield edge (SVG stroke-dash sweep, ~6s).
 * The sweep freezes to a static hairline under prefers-reduced-motion.
 */
export function ShieldFrame({
  children,
  patrol = true,
  patrolColor = "var(--hatari-blue)",
  aspectClassName = "aspect-[5/6]",
  className,
  contentClassName,
}: ShieldFrameProps) {
  return (
    <div className={cn("relative", aspectClassName, className)}>
      <div
        className={cn(
          "shield-clip absolute inset-0 overflow-hidden",
          contentClassName
        )}
      >
        {children}
      </div>

      <svg
        viewBox="0 0 100 100"
        preserveAspectRatio="none"
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full"
      >
        {/* static hairline so the edge is always defined */}
        <path
          d={SHIELD_PATH}
          fill="none"
          stroke="var(--line)"
          strokeWidth={1}
          vectorEffect="non-scaling-stroke"
        />
        {/* traveling patrol light */}
        {patrol && (
          <path
            className="patrol-line"
            style={{ "--patrol-color": patrolColor } as React.CSSProperties}
            d={SHIELD_PATH}
            fill="none"
            stroke={patrolColor}
            strokeWidth={1.5}
            strokeLinecap="round"
            vectorEffect="non-scaling-stroke"
            pathLength={100}
            strokeDasharray="16 84"
          />
        )}
      </svg>
    </div>
  );
}
