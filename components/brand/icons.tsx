import * as React from "react";

/*
 * HATARI custom icon set — NOT lucide.
 * Single-stroke, 1.5px, round caps/joins, drawn on a 24×24 grid to echo the
 * line weight of the shield logo. Stroke uses currentColor so the icons adopt
 * whichever arm accent (hatari-blue / laurel) their context sets.
 */

export type IconProps = React.SVGProps<SVGSVGElement> & {
  size?: number;
  title?: string;
};

function Svg({ size = 24, title, children, ...props }: IconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.5}
      strokeLinecap="round"
      strokeLinejoin="round"
      role={title ? "img" : undefined}
      aria-hidden={title ? undefined : true}
      aria-label={title}
      {...props}
    >
      {title ? <title>{title}</title> : null}
      {children}
    </svg>
  );
}

/* ---------------------------------------------------------------- *
 * SECURITY SOLUTIONS — 5 services
 * ---------------------------------------------------------------- */

// manned-guarding — sentry booth with gate arm
export function GuardPost(props: IconProps) {
  return (
    <Svg {...props}>
      <path d="M4 9 L12 4.5 L20 9" />
      <path d="M6 9 V20.5 H18 V9" />
      <path d="M12 20.5 V13" />
      <circle cx="12" cy="11" r="1" />
    </Svg>
  );
}

// k9-units — shepherd-dog head (pointed ears)
export function K9(props: IconProps) {
  return (
    <Svg {...props}>
      <path d="M6 3.5 L8.5 9" />
      <path d="M18 3.5 L15.5 9" />
      <path d="M8.5 9 Q12 7.8 15.5 9" />
      <path d="M8.5 9 C7 11 7 14 9 16 L12 19.5 L15 16 C17 14 17 11 15.5 9" />
      <path d="M12 16 L11 14.5 H13 Z" fill="currentColor" stroke="none" />
      <circle cx="9.8" cy="12" r="0.6" fill="currentColor" stroke="none" />
      <circle cx="14.2" cy="12" r="0.6" fill="currentColor" stroke="none" />
    </Svg>
  );
}

// electronic-security — CCTV camera with signal
export function CctvNode(props: IconProps) {
  return (
    <Svg {...props}>
      <path d="M4 9 H14 Q16.5 9 16.5 11 Q16.5 13 14 13 H4 Z" />
      <circle cx="13.5" cy="11" r="1.2" />
      <path d="M7 13 V16 H5" />
      <path d="M5 14.5 V18" />
      <path d="M19 8 Q21 11 19 14" />
    </Svg>
  );
}

// security-consultancy — clipboard with shield (assessment)
export function ClipboardShield(props: IconProps) {
  return (
    <Svg {...props}>
      <path d="M6 5 H8 V3.5 H16 V5 H18 V21 H6 Z" />
      <path d="M12 8 L15.5 9 V12 C15.5 14.6 12 16 12 16 C12 16 8.5 14.6 8.5 12 V9 Z" />
    </Svg>
  );
}

// vip-retail-protection — close-protection earpiece with coiled cord
export function VipEarpiece(props: IconProps) {
  return (
    <Svg {...props}>
      <circle cx="10" cy="7" r="2.6" />
      <path d="M9.5 4.6 Q12 3 13 5.2" />
      <path d="M10.5 9.4 q3 1 1 3 q-2 2 1 3 q3 1 1 3" />
    </Svg>
  );
}

/* ---------------------------------------------------------------- *
 * OVERSEAS RECRUITMENT — 8 job categories
 * ---------------------------------------------------------------- */

// domestic — housekeeping feather duster
export function Housekeeping(props: IconProps) {
  return (
    <Svg {...props}>
      <path d="M14 20.5 L9.5 11.5" />
      <path d="M8.5 11 L5 7" />
      <path d="M9 10.5 L7.5 5" />
      <path d="M10 10.3 L10.5 5" />
      <path d="M10.6 10.7 L13.5 7" />
      <path d="M8.4 11 L10.8 9.8" />
    </Svg>
  );
}

// hospitality — serving tray with cloche
export function HospitalityTray(props: IconProps) {
  return (
    <Svg {...props}>
      <path d="M5 13 Q12 4.5 19 13" />
      <path d="M3 13 H21" />
      <path d="M6.5 13 H17.5" />
      <path d="M12 5.5 V6.6" />
      <circle cx="12" cy="4.6" r="0.8" fill="currentColor" stroke="none" />
    </Svg>
  );
}

// cleaning — mop and bucket
export function MopBucket(props: IconProps) {
  return (
    <Svg {...props}>
      <path d="M4.5 4 L9 14" />
      <path d="M4.5 4 L3 2.6" />
      <path d="M4.5 4 L4.4 2" />
      <path d="M4.5 4 L6 2.6" />
      <path d="M11 14 H20 L18.5 21 H12.5 Z" />
      <path d="M10.4 14 H20.6" />
      <path d="M12.6 14 Q15.5 11 18.4 14" />
    </Svg>
  );
}

// security-support — handheld two-way radio
export function Radio(props: IconProps) {
  return (
    <Svg {...props}>
      <path d="M8.5 8 H15.5 V21 H8.5 Z" />
      <path d="M13 8 V4" />
      <circle cx="13" cy="3.4" r="0.7" fill="currentColor" stroke="none" />
      <path d="M10 11 H14" />
      <path d="M10 13 H14" />
      <path d="M10 16 H14 V18.5 H10 Z" />
      <path d="M15.5 11 H17 V13.5" />
    </Svg>
  );
}

// construction — hard hat
export function HardHat(props: IconProps) {
  return (
    <Svg {...props}>
      <path d="M4 15 a8 8 0 0 1 16 0" />
      <path d="M3 15 H21" />
      <path d="M9 8.4 Q12 7.2 15 8.4" />
      <path d="M12 7.3 V15" />
      <path d="M8 15 V16.4 H16 V15" />
    </Svg>
  );
}

// logistics — steering wheel
export function SteeringWheel(props: IconProps) {
  return (
    <Svg {...props}>
      <circle cx="12" cy="12" r="8.2" />
      <circle cx="12" cy="12" r="2.1" />
      <path d="M12 9.9 V3.8" />
      <path d="M13.8 13.1 L19 16.2" />
      <path d="M10.2 13.1 L5 16.2" />
    </Svg>
  );
}

// skilled — scissors (a skilled trade)
export function Scissors(props: IconProps) {
  return (
    <Svg {...props}>
      <circle cx="7" cy="7" r="2" />
      <circle cx="7" cy="17" r="2" />
      <path d="M8.6 8.4 L20 16" />
      <path d="M8.6 15.6 L20 8" />
      <circle cx="11" cy="12" r="0.6" fill="currentColor" stroke="none" />
    </Svg>
  );
}

// professional-admin — headset
export function Headset(props: IconProps) {
  return (
    <Svg {...props}>
      <path d="M5 13.5 V11.5 a7 7 0 0 1 14 0 V13.5" />
      <path d="M4 13.5 H7 V18 H4.8 a0.8 0.8 0 0 1 -0.8 -0.8 Z" />
      <path d="M20 13.5 H17 V18 H19.2 a0.8 0.8 0 0 0 0.8 -0.8 Z" />
      <path d="M7 18 Q9 20.5 12 20.5 H13" />
      <circle cx="13.3" cy="20.5" r="0.7" fill="currentColor" stroke="none" />
    </Svg>
  );
}

/* ---------------------------------------------------------------- *
 * Keyed registries — for sheets and data-driven rendering
 * ---------------------------------------------------------------- */

export const securityIcons = {
  "manned-guarding": GuardPost,
  "k9-units": K9,
  "electronic-security": CctvNode,
  "security-consultancy": ClipboardShield,
  "vip-retail-protection": VipEarpiece,
} satisfies Record<string, React.FC<IconProps>>;

export const categoryIcons = {
  domestic: Housekeeping,
  hospitality: HospitalityTray,
  cleaning: MopBucket,
  "security-support": Radio,
  construction: HardHat,
  logistics: SteeringWheel,
  skilled: Scissors,
  "professional-admin": Headset,
} satisfies Record<string, React.FC<IconProps>>;

export type SecurityIconSlug = keyof typeof securityIcons;
export type CategoryIconSlug = keyof typeof categoryIcons;
