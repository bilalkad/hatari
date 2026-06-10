import Image from "next/image";
import { cn } from "@/lib/utils";

type Arm = "security" | "recruitment";

export interface BrandedImageProps {
  src: string;
  alt: string;
  arm?: Arm;
  /** Apply .shield-clip to the image container (for hero images). */
  clip?: boolean;
  /** next/image sizes prop. */
  sizes?: string;
  /** next/image priority. Default: false (lazy-loads below fold). */
  priority?: boolean;
  /** Container aspect ratio (Tailwind class). */
  aspectClassName?: string;
  className?: string;
}

/**
 * Branded image component that applies the duotone treatment:
 * shadows → ink, highlights → hatari-blue (security) or laurel (recruitment).
 * Also adds film grain, hairline border, and optional shield clipping.
 *
 * Usage:
 * <BrandedImage src="/img/hero-officer.jpg" alt="..." arm="security" priority clip />
 */
export function BrandedImage({
  src,
  alt,
  arm = "security",
  clip = false,
  sizes,
  priority = false,
  aspectClassName = "aspect-video",
  className,
}: BrandedImageProps) {
  const accentColor = arm === "recruitment" ? "#1B6748" : "#1092D4"; // laurel or hatari-blue

  return (
    <div
      className={cn(
        "relative overflow-hidden rounded-lg",
        aspectClassName,
        clip && "shield-clip",
        className
      )}
    >
      {/* base image — desaturated for duotone */}
      <Image
        src={src}
        alt={alt}
        fill
        sizes={sizes || "100vw"}
        priority={priority}
        className="object-cover"
        style={{
          filter: "grayscale(1) contrast(1.05) brightness(1.02)",
        }}
      />

      {/* duotone overlay — highlights in accent color */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background: `linear-gradient(135deg, ${accentColor}, #0a6ba0)`,
          mixBlendMode: "screen",
          opacity: 0.5,
        }}
      />

      {/* shadow/ink multiply layer */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background: "linear-gradient(to bottom, rgba(11, 11, 12, 0.1), #0b0b0c)",
          mixBlendMode: "multiply",
          opacity: 0.85,
        }}
      />

      {/* film grain texture */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundImage:
            "url('data:image/svg+xml;utf8,<svg xmlns=%22http://www.w3.org/2000/svg%22 width=%22100%22 height=%22100%22><filter id=%22noise%22><feTurbulence baseFrequency=%220.9%22 numOctaves=%221%22 result=%22noise%22 /></filter><rect width=%22100%22 height=%22100%22 fill=%22rgba(255,255,255,0.03)%22 filter=%22url(%23noise)%22 /></svg>')",
          backgroundSize: "100px 100px",
          opacity: 0.8,
        }}
      />

      {/* hairline border */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 border border-line"
      />
    </div>
  );
}
