import Link from "next/link";
import { Mail, MapPin, Phone } from "lucide-react";

import { Logo } from "@/components/brand/Logo";
import { services } from "@/content/services";
import { jobCategories } from "@/content/jobCategories";

// Brand glyphs are custom SVG (lucide 1.x dropped its brand-icon set).
type GlyphProps = { className?: string };

function WhatsAppMark({ className }: GlyphProps) {
  return (
    <svg viewBox="0 0 32 32" aria-hidden="true" fill="currentColor" className={className}>
      <path d="M16.04 4c-6.63 0-12 5.37-12 12 0 2.11.55 4.17 1.6 5.98L4 28l6.2-1.62a11.96 11.96 0 0 0 5.84 1.5h.01c6.62 0 12-5.37 12-12s-5.38-12-12.01-12Zm0 21.9a9.9 9.9 0 0 1-5.06-1.38l-.36-.22-3.68.96.98-3.59-.24-.37a9.86 9.86 0 0 1-1.51-5.3c0-5.47 4.45-9.92 9.93-9.92 2.65 0 5.14 1.04 7.01 2.91a9.86 9.86 0 0 1 2.9 7.02c0 5.48-4.45 9.93-9.92 9.93Zm5.45-7.43c-.3-.15-1.77-.87-2.04-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.95 1.17-.17.2-.35.22-.65.07-.3-.15-1.26-.46-2.4-1.48-.89-.79-1.49-1.77-1.66-2.07-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.07-.15-.67-1.62-.92-2.22-.24-.58-.49-.5-.67-.51l-.57-.01c-.2 0-.52.07-.8.37-.27.3-1.04 1.02-1.04 2.49 0 1.47 1.07 2.89 1.22 3.09.15.2 2.1 3.2 5.08 4.49.71.31 1.26.49 1.69.62.71.23 1.36.2 1.87.12.57-.08 1.77-.72 2.02-1.42.25-.7.25-1.29.17-1.42-.07-.13-.27-.2-.57-.35Z" />
    </svg>
  );
}

function FacebookMark({ className }: GlyphProps) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" fill="currentColor" className={className}>
      <path d="M22 12a10 10 0 1 0-11.56 9.88v-6.99H7.9V12h2.54V9.8c0-2.5 1.49-3.89 3.78-3.89 1.09 0 2.24.2 2.24.2v2.46h-1.26c-1.24 0-1.63.77-1.63 1.56V12h2.78l-.44 2.89h-2.34v6.99A10 10 0 0 0 22 12Z" />
    </svg>
  );
}

function InstagramMark({ className }: GlyphProps) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" fill="currentColor" className={className}>
      <path d="M12 2c2.72 0 3.06.01 4.12.06 1.07.05 1.8.22 2.43.47.66.25 1.22.6 1.77 1.15.55.55.9 1.11 1.15 1.77.25.64.42 1.36.47 2.43C21.99 8.94 22 9.28 22 12s-.01 3.06-.06 4.12c-.05 1.07-.22 1.8-.47 2.43a4.9 4.9 0 0 1-1.15 1.77c-.55.55-1.11.9-1.77 1.15-.64.25-1.36.42-2.43.47-1.06.05-1.4.06-4.12.06s-3.06-.01-4.12-.06c-1.07-.05-1.8-.22-2.43-.47a4.9 4.9 0 0 1-1.77-1.15 4.9 4.9 0 0 1-1.15-1.77c-.25-.64-.42-1.36-.47-2.43C2.01 15.06 2 14.72 2 12s.01-3.06.06-4.12c.05-1.07.22-1.8.47-2.43A4.9 4.9 0 0 1 3.68 3.68a4.9 4.9 0 0 1 1.77-1.15c.64-.25 1.36-.42 2.43-.47C8.94 2.01 9.28 2 12 2Zm0 5a5 5 0 1 0 0 10 5 5 0 0 0 0-10Zm0 1.8a3.2 3.2 0 1 1 0 6.4 3.2 3.2 0 0 1 0-6.4ZM17.2 5.9a1.2 1.2 0 1 0 0 2.4 1.2 1.2 0 0 0 0-2.4Z" />
    </svg>
  );
}

function LinkedinMark({ className }: GlyphProps) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" fill="currentColor" className={className}>
      <path d="M4.98 3.5a2.5 2.5 0 1 1 0 5.001 2.5 2.5 0 0 1 0-5ZM3.2 9.25h3.56V21H3.2V9.25Zm5.84 0h3.41v1.6h.05c.48-.9 1.63-1.85 3.36-1.85 3.6 0 4.26 2.37 4.26 5.45V21h-3.55v-5.07c0-1.21-.02-2.77-1.69-2.77-1.69 0-1.95 1.32-1.95 2.68V21H9.04V9.25Z" />
    </svg>
  );
}

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-line bg-ink">
      <div className="mx-auto grid max-w-7xl gap-12 px-5 py-16 sm:px-8 lg:grid-cols-3 lg:gap-16">
        {/* ZONE 1 — company blurb + founded mark */}
        <div className="flex flex-col gap-6">
          <Logo size="md" />
          <p className="max-w-sm text-body text-mist">
            Vigilance without compromise. Manned guarding, K9, electronic security and
            consultancy across East Africa — and licensed overseas recruitment for the
            Gulf.
          </p>
          <div className="flex items-center gap-3">
            <span className="shield-clip flex h-12 w-11 items-center justify-center border border-line bg-char">
              <span className="tabular font-display text-sm font-bold text-gold">85</span>
            </span>
            <div className="leading-tight">
              <p className="tabular font-display text-sm uppercase tracking-widest text-paper">
                Est. 1985
              </p>
              <p className="text-caption text-mist">Four decades of watch</p>
            </div>
          </div>
        </div>

        {/* ZONE 2 — two arms' links */}
        <div className="grid grid-cols-2 gap-8">
          <nav aria-label="Security Solutions">
            <h2 className="font-display text-caption uppercase tracking-[0.25em] text-hatari-blue">
              Security
            </h2>
            <ul className="mt-4 flex flex-col gap-3">
              {services.map((s) => (
                <li key={s.slug}>
                  <Link
                    href={`/security/${s.route}`}
                    className="text-sm text-mist transition-colors hover:text-paper"
                  >
                    {s.title}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label="Overseas Recruitment">
            <h2 className="font-display text-caption uppercase tracking-[0.25em] text-laurel-lit">
              Recruitment
            </h2>
            <ul className="mt-4 flex flex-col gap-3">
              {jobCategories.slice(0, 6).map((c) => (
                <li key={c.slug}>
                  <Link
                    href={`/recruitment#${c.slug}`}
                    className="text-sm text-mist transition-colors hover:text-paper"
                  >
                    {c.title}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        {/* ZONE 3 — contact + map + social */}
        <div className="flex flex-col gap-5">
          <h2 className="font-display text-caption uppercase tracking-[0.25em] text-mist">
            Contact
          </h2>
          <address className="flex flex-col gap-3 not-italic">
            <span className="flex items-start gap-3 text-sm text-mist">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-hatari-blue" />
              P.O. Box 145327, Kampala, Uganda
            </span>
            <a
              href="tel:+256787287798"
              className="flex items-center gap-3 text-sm text-mist transition-colors hover:text-paper"
            >
              <Phone className="h-4 w-4 shrink-0 text-hatari-blue" />
              <span className="tabular">+256-787-287798</span>
            </a>
            <a
              href="mailto:kwiringirajb@yahoo.com"
              className="flex items-center gap-3 text-sm text-mist transition-colors hover:text-paper"
            >
              <Mail className="h-4 w-4 shrink-0 text-hatari-blue" />
              kwiringirajb@yahoo.com
            </a>
          </address>

          <div className="overflow-hidden rounded-lg border border-line">
            <iframe
              title="Hatari Security Services location — Kampala, Uganda"
              src="https://www.google.com/maps?q=Kampala%2C%20Uganda&z=11&output=embed"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="h-36 w-full grayscale"
            />
          </div>

          {/* social row — WhatsApp is live; others are placeholders pending client handles */}
          <div className="flex items-center gap-3">
            <a
              href="https://wa.me/256702646621"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="WhatsApp"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-line text-mist transition-colors hover:border-hatari-blue hover:text-paper"
            >
              <WhatsAppMark className="h-4 w-4" />
            </a>
            {[
              { Icon: FacebookMark, label: "Facebook" },
              { Icon: InstagramMark, label: "Instagram" },
              { Icon: LinkedinMark, label: "LinkedIn" },
            ].map(({ Icon, label }) => (
              <a
                key={label}
                href="#"
                aria-label={`${label} (coming soon)`}
                className="flex h-9 w-9 items-center justify-center rounded-full border border-line text-mist transition-colors hover:border-hatari-blue hover:text-paper"
              >
                <Icon className="h-4 w-4" />
              </a>
            ))}
          </div>
        </div>
      </div>

      {/* bottom bar */}
      <div className="border-t border-line">
        <div className="mx-auto flex max-w-7xl flex-col gap-2 px-5 py-6 text-caption text-mist sm:flex-row sm:items-center sm:justify-between sm:px-8">
          <p>© {year} Hatari Security Services. Founded 1985 · Licensed regional presence.</p>
          <p className="text-mist/70">
            <span className="text-gold-soft">Hatari</span> — “danger” in Swahili.
          </p>
        </div>
      </div>
    </footer>
  );
}
