"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, Phone } from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";

import { cn } from "@/lib/utils";
import { Logo } from "@/components/brand/Logo";
import { ShieldFrame } from "@/components/brand/ShieldFrame";
import { Button } from "@/components/ui/button";

type NavItem = { label: string; href: string };

const NAV: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "Security", href: "/security" },
  { label: "Recruitment", href: "/recruitment" },
  { label: "Pricing", href: "/pricing" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

function isActive(pathname: string, href: string) {
  return href === "/" ? pathname === "/" : pathname.startsWith(href);
}

/** Active-link underline with a blue light travelling along it (mini .patrol). */
function TravelUnderline() {
  return (
    <span
      aria-hidden="true"
      className="absolute -bottom-1.5 left-0 right-0 h-px overflow-hidden"
    >
      <span className="absolute inset-0 bg-hatari-blue/30" />
      <span className="absolute inset-y-0 left-0 w-1/3 animate-patrol bg-gradient-to-r from-transparent via-hatari-blue to-transparent" />
    </span>
  );
}

export function Header() {
  const pathname = usePathname();
  const reduce = useReducedMotion();
  const [scrolled, setScrolled] = React.useState(false);
  const [open, setOpen] = React.useState(false);

  // transparent over the hero -> ink/blur once the page scrolls
  React.useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // close the sheet on route change
  React.useEffect(() => {
    setOpen(false);
  }, [pathname]);

  // lock body scroll + Escape-to-close while the sheet is open
  React.useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-colors duration-300",
        scrolled
          ? "border-b border-line bg-ink/80 backdrop-blur-md"
          : "border-b border-transparent bg-transparent"
      )}
    >
      <div className="mx-auto flex h-[var(--header-h)] max-w-7xl items-center justify-between gap-4 px-5 sm:px-8">
        <Link
          href="/"
          aria-label="Hatari Security Services — home"
          className="rounded-sm"
        >
          <Logo size="sm" />
        </Link>

        {/* desktop nav */}
        <nav
          aria-label="Primary"
          className="hidden items-center gap-7 lg:flex"
        >
          {NAV.map((item) => {
            const active = isActive(pathname, item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={cn(
                  "relative font-display text-sm uppercase tracking-[0.18em] transition-colors",
                  active ? "text-paper" : "text-mist hover:text-paper"
                )}
              >
                {item.label}
                {active && <TravelUnderline />}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-2">
          <Button asChild variant="gold" size="sm" className="hidden sm:inline-flex">
            <Link href="/contact?intent=guard">Request a Guard</Link>
          </Button>

          {/* mobile trigger */}
          <button
            type="button"
            onClick={() => setOpen(true)}
            aria-label="Open menu"
            aria-expanded={open}
            aria-controls="mobile-menu"
            className="inline-flex h-10 w-10 items-center justify-center rounded-md text-paper transition-colors hover:bg-white/5 lg:hidden"
          >
            <Menu className="h-6 w-6" />
          </button>
        </div>
      </div>

      {/* mobile full-screen sheet */}
      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            role="dialog"
            aria-modal="true"
            aria-label="Site menu"
            initial={reduce ? { opacity: 0 } : { opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduce ? { opacity: 0 } : { opacity: 0, y: -8 }}
            transition={{ duration: 0.25, ease: "easeOut" }}
            className="fixed inset-0 z-[60] flex flex-col bg-ink/97 backdrop-blur-xl lg:hidden"
          >
            <div className="flex h-[var(--header-h)] items-center justify-between px-5 sm:px-8">
              <Logo size="sm" />
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Close menu"
                className="inline-flex h-10 w-10 items-center justify-center rounded-md text-paper transition-colors hover:bg-white/5"
              >
                <X className="h-6 w-6" />
              </button>
            </div>

            <div className="relative flex flex-1 flex-col px-6 pb-10 pt-2">
              {/* shield-clipped decorative panel */}
              <div className="pointer-events-none absolute -right-6 top-0 w-40 opacity-30">
                <ShieldFrame contentClassName="bg-gradient-to-b from-steel to-ink">
                  <div className="h-full w-full" />
                </ShieldFrame>
              </div>

              <nav aria-label="Mobile" className="relative flex flex-col">
                {NAV.map((item, i) => {
                  const active = isActive(pathname, item.href);
                  return (
                    <motion.div
                      key={item.href}
                      initial={reduce ? false : { opacity: 0, x: -12 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: reduce ? 0 : 0.05 + i * 0.04 }}
                    >
                      <Link
                        href={item.href}
                        aria-current={active ? "page" : undefined}
                        className={cn(
                          "block border-b border-line py-4 font-display text-3xl uppercase tracking-wide transition-colors",
                          active ? "text-hatari-blue" : "text-paper hover:text-hatari-blue"
                        )}
                      >
                        {item.label}
                      </Link>
                    </motion.div>
                  );
                })}
              </nav>

              <div className="relative mt-auto flex flex-col gap-4 pt-8">
                <Button asChild variant="gold" size="lg">
                  <Link href="/contact?intent=guard">Request a Guard</Link>
                </Button>
                <a
                  href="tel:+256787287798"
                  className="inline-flex items-center gap-2 font-display text-sm uppercase tracking-widest text-mist"
                >
                  <Phone className="h-4 w-4 text-hatari-blue" />
                  +256-787-287798
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
