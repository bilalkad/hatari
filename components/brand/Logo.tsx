import Image from "next/image";
import { cn } from "@/lib/utils";

type LogoSize = "sm" | "md" | "lg";
type LogoVariant = "color" | "mono";

const sizes: Record<
  LogoSize,
  { img: number; wordmark: string; subline: string }
> = {
  sm: { img: 30, wordmark: "text-xl", subline: "text-[0.5rem]" },
  md: { img: 42, wordmark: "text-3xl", subline: "text-[0.62rem]" },
  lg: { img: 58, wordmark: "text-4xl", subline: "text-[0.72rem]" },
};

export type LogoProps = {
  size?: LogoSize;
  /** "color" keeps the full shield + a blue sub-line; "mono" desaturates for neutral contexts. */
  variant?: LogoVariant;
  /** Hide the wordmark to render just the shield mark. */
  showText?: boolean;
  className?: string;
};

export function Logo({
  size = "md",
  variant = "color",
  showText = true,
  className,
}: LogoProps) {
  const s = sizes[size];
  const mono = variant === "mono";

  return (
    <span className={cn("inline-flex items-center gap-3", className)}>
      <span
        className="shield-clip relative shrink-0 overflow-hidden bg-ink"
        style={{ width: s.img, height: s.img * 1.1 }}
      >
        <Image
          src="/brand/hatari-logo.jpg"
          alt={showText ? "" : "Hatari Security Services"}
          width={s.img * 2}
          height={s.img * 2}
          className={cn(
            "h-full w-full scale-[1.18] object-cover",
            mono && "grayscale brightness-[1.4] contrast-110"
          )}
          priority
        />
      </span>

      {showText && (
        <span className="flex flex-col leading-none">
          <span
            className={cn(
              "font-display font-bold uppercase tracking-wide",
              s.wordmark,
              // mono inherits currentColor so it works on dark OR light parents
              mono ? "text-current" : "text-paper"
            )}
          >
            Hatari
          </span>
          <span
            className={cn(
              "font-display uppercase tracking-[0.28em]",
              s.subline,
              mono ? "text-current opacity-70" : "text-hatari-blue"
            )}
          >
            Security Services
          </span>
        </span>
      )}
    </span>
  );
}
