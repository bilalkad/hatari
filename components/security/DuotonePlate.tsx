import { cn } from "@/lib/utils";
import type { IconProps } from "@/components/brand/icons";

/**
 * Bespoke duotone section visual (ink shadows × hatari-blue highlights).
 * Built from brand SVG/gradients rather than raw stock so it reads as on-brand.
 * When real photography is supplied, swap the inner art for
 * <div class="duotone-frame"><img class="duotone" .../></div> (utility in globals).
 */
export function DuotonePlate({
  Icon,
  label,
  className,
}: {
  Icon?: (p: IconProps) => JSX.Element;
  label: string;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "relative aspect-[4/3] w-full overflow-hidden rounded-2xl border border-line",
        className
      )}
    >
      {/* duotone base: ink → deep blue */}
      <div className="absolute inset-0 bg-gradient-to-br from-blue-deep/30 via-steel to-ink" />
      {/* highlight bloom */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[radial-gradient(80%_80%_at_70%_15%,rgba(16,146,212,0.28),transparent_60%)]"
      />
      {/* fine grid texture */}
      <div
        aria-hidden="true"
        className="absolute inset-0 opacity-[0.12] [background-image:linear-gradient(rgba(182,214,222,0.6)_1px,transparent_1px),linear-gradient(90deg,rgba(182,214,222,0.6)_1px,transparent_1px)] [background-size:28px_28px]"
      />
      {/* oversized service mark */}
      {Icon ? (
        <Icon
          className="absolute -bottom-6 -right-4 h-56 w-56 text-hatari-blue/20"
          aria-hidden="true"
        />
      ) : null}
      {/* shield motif accent, top-left */}
      <div className="patrol absolute left-5 top-5 hidden h-16 w-14 rounded sm:block">
        <div className="shield-clip h-full w-full bg-ink/60" />
      </div>
      {/* caption */}
      <span className="absolute bottom-4 left-5 font-display text-caption uppercase tracking-[0.25em] text-mist">
        {label}
      </span>
    </div>
  );
}
