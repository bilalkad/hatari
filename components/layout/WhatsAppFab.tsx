"use client";

import * as React from "react";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { cn } from "@/lib/utils";

const WHATSAPP_NUMBER = "256702646621";

// Prefill text depends on the arm (route) — recruitment vs. security
const PREFILL_SECURITY =
  "Hello Hatari Security Services, I'd like to enquire about your security solutions.";
const PREFILL_RECRUITMENT =
  "Hello Hatari, I'd like to apply for work abroad with your recruitment program.";

function WhatsAppGlyph({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 32 32"
      aria-hidden="true"
      className={className}
      fill="currentColor"
    >
      <path d="M16.04 4c-6.63 0-12 5.37-12 12 0 2.11.55 4.17 1.6 5.98L4 28l6.2-1.62a11.96 11.96 0 0 0 5.84 1.5h.01c6.62 0 12-5.37 12-12s-5.38-12-12.01-12Zm0 21.9h-.01a9.9 9.9 0 0 1-5.05-1.38l-.36-.22-3.68.96.98-3.59-.24-.37a9.86 9.86 0 0 1-1.51-5.3c0-5.47 4.45-9.92 9.93-9.92 2.65 0 5.14 1.04 7.01 2.91a9.86 9.86 0 0 1 2.9 7.02c0 5.48-4.45 9.93-9.92 9.93Zm5.45-7.43c-.3-.15-1.77-.87-2.04-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.95 1.17-.17.2-.35.22-.65.07-.3-.15-1.26-.46-2.4-1.48-.89-.79-1.49-1.77-1.66-2.07-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.07-.15-.67-1.62-.92-2.22-.24-.58-.49-.5-.67-.51l-.57-.01c-.2 0-.52.07-.8.37-.27.3-1.04 1.02-1.04 2.49 0 1.47 1.07 2.89 1.22 3.09.15.2 2.1 3.2 5.08 4.49.71.31 1.26.49 1.69.62.71.23 1.36.2 1.87.12.57-.08 1.77-.72 2.02-1.42.25-.7.25-1.29.17-1.42-.07-.13-.27-.2-.57-.35Z" />
    </svg>
  );
}

/**
 * WhatsApp floating action button — fixed bottom-right, safe-area aware.
 * - Gold pulse ring (reduced-motion safe)
 * - Entrance animation (~1.2s delay on load, or on scroll past hero)
 * - Hover/tap expands to a card with messaging + CTA
 * - ESC or click outside closes the card
 * - Recruitement routes use different prefill text
 * - Full accessibility: keyboard focusable, aria-label, ESC closes
 */
export function WhatsAppFab({ className }: { className?: string }) {
  const pathname = usePathname();
  const reduce = useReducedMotion();
  const [isOpen, setIsOpen] = React.useState(false);
  const [isVisible, setIsVisible] = React.useState(false);
  const containerRef = React.useRef<HTMLDivElement>(null);

  const isRecruitment = pathname?.includes("/recruitment");
  const prefill = isRecruitment ? PREFILL_RECRUITMENT : PREFILL_SECURITY;
  const href = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(prefill)}`;

  // Entrance animation: show after ~1.2s on page load OR when scrolling past hero
  React.useEffect(() => {
    const showTimeout = setTimeout(() => setIsVisible(true), 1200);

    const handleScroll = () => {
      const heroHeight = window.innerHeight;
      if (window.scrollY > heroHeight * 0.5) {
        setIsVisible(true);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => {
      clearTimeout(showTimeout);
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  // ESC closes the card
  React.useEffect(() => {
    if (!isOpen) return;
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setIsOpen(false);
      }
    };
    window.addEventListener("keydown", handleEsc);
    return () => window.removeEventListener("keydown", handleEsc);
  }, [isOpen]);

  // Close on click outside
  React.useEffect(() => {
    if (!isOpen) return;
    const handleClickOutside = (e: MouseEvent) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(e.target as Node)
      ) {
        setIsOpen(false);
      }
    };
    document.addEventListener("click", handleClickOutside);
    return () => document.removeEventListener("click", handleClickOutside);
  }, [isOpen]);

  return (
    <>
      <AnimatePresence>
        {isVisible && (
          <motion.div
            ref={containerRef}
            initial={reduce ? { opacity: 1 } : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduce ? { opacity: 0 } : { opacity: 0, y: 20 }}
            transition={{ duration: 0.4, ease: "easeOut" }}
            className={cn(
              "fixed z-50 flex flex-col items-end gap-3 [bottom:max(1.25rem,calc(env(safe-area-inset-bottom)+1.25rem))] [right:max(1.25rem,calc(env(safe-area-inset-right)+1.25rem))]",
              className
            )}
          >
            {/* Card message panel */}
            {isOpen && (
              <motion.div
                initial={reduce ? { opacity: 0 } : { opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reduce ? { opacity: 0 } : { opacity: 0, y: 8 }}
                transition={{ duration: 0.2 }}
                className="rounded-xl border border-line bg-ink/95 p-4 backdrop-blur shadow-lg sm:p-5"
              >
                <p className="font-display text-sm uppercase tracking-wide text-paper">
                  Chat with Hatari
                </p>
                <p className="mt-1 text-caption text-mist">
                  Typically replies fast.
                </p>
                <p className="mt-3 text-sm text-paper">
                  {isRecruitment
                    ? "Tell us about your interest in working abroad."
                    : "Tell us about your security needs."}
                </p>
                <a
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setIsOpen(false)}
                  className="mt-4 inline-block rounded-lg bg-[#25D366] px-4 py-2.5 font-display text-sm uppercase tracking-wide text-white transition-transform hover:scale-105 active:scale-95"
                >
                  Start chat
                </a>
              </motion.div>
            )}

            {/* Main button */}
            <button
              onClick={() => setIsOpen(!isOpen)}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  setIsOpen(!isOpen);
                }
              }}
              aria-label="Chat with Hatari on WhatsApp"
              aria-expanded={isOpen}
              aria-pressed={isOpen}
              className="group relative flex h-16 w-16 items-center justify-center rounded-full bg-[#25D366] text-white shadow-lg shadow-black/40 transition-transform duration-200 hover:scale-110 active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#25D366] focus-visible:ring-offset-2"
            >
              {/* Gold pulse ring (reduced-motion safe) */}
              {!reduce && (
                <span
                  aria-hidden="true"
                  className="absolute inset-0 rounded-full"
                  style={{
                    animation:
                      "pulse-gold 2s cubic-bezier(0.4, 0, 0.6, 1) infinite",
                    boxShadow: "0 0 0 0 rgba(232, 233, 41, 0.7)",
                  }}
                />
              )}
              <WhatsAppGlyph className="relative h-8 w-8" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Pulse animation keyframes */}
      <style>{`
        @keyframes pulse-gold {
          0%, 100% {
            box-shadow: 0 0 0 0 rgba(232, 233, 41, 0.7);
          }
          50% {
            box-shadow: 0 0 0 8px rgba(232, 233, 41, 0);
          }
        }
      `}</style>
    </>
  );
}
