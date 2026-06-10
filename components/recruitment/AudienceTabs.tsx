"use client";

import * as React from "react";
import Link from "next/link";
import { Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

type Tab = "worker" | "employer";

const TABS: { id: Tab; label: string }[] = [
  { id: "worker", label: "I'm looking for work abroad" },
  { id: "employer", label: "I'm an employer hiring staff" },
];

export function AudienceTabs() {
  const [active, setActive] = React.useState<Tab>("worker");
  const refs = React.useRef<Record<Tab, HTMLButtonElement | null>>({
    worker: null,
    employer: null,
  });

  // Left/Right arrow navigation between tabs.
  function onKeyDown(e: React.KeyboardEvent) {
    if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
    e.preventDefault();
    const order: Tab[] = ["worker", "employer"];
    const i = order.indexOf(active);
    const next = e.key === "ArrowRight" ? order[(i + 1) % 2] : order[(i + 1) % 2];
    setActive(next);
    refs.current[next]?.focus();
  }

  return (
    <div className="rounded-2xl border border-ink/10 bg-white p-2 shadow-sm">
      {/* segmented control */}
      <div
        role="tablist"
        aria-label="Choose your audience"
        onKeyDown={onKeyDown}
        className="grid grid-cols-1 gap-2 rounded-xl bg-paper p-1.5 sm:grid-cols-2"
      >
        {TABS.map((t) => {
          const selected = active === t.id;
          return (
            <button
              key={t.id}
              ref={(el) => {
                refs.current[t.id] = el;
              }}
              role="tab"
              id={`tab-${t.id}`}
              aria-selected={selected}
              aria-controls={`panel-${t.id}`}
              tabIndex={selected ? 0 : -1}
              onClick={() => setActive(t.id)}
              className={cn(
                "rounded-lg px-4 py-3 font-display text-sm uppercase tracking-wide transition-colors",
                selected
                  ? "bg-laurel text-paper"
                  : "text-ink/70 hover:bg-laurel/10 hover:text-ink"
              )}
            >
              {t.label}
            </button>
          );
        })}
      </div>

      {/* worker panel */}
      <div
        role="tabpanel"
        id="panel-worker"
        aria-labelledby="tab-worker"
        hidden={active !== "worker"}
        className="p-6 sm:p-8"
      >
        <h3 className="text-h3 uppercase tracking-wide text-ink">
          Work abroad with a licensed agency
        </h3>
        <p className="mt-3 max-w-xl text-body text-ink/70">
          Register your details and documents. We screen, match you to a real
          vacancy, and handle the paperwork properly — no shortcuts, no roles we
          can&rsquo;t place you in legally.
        </p>
        <div className="mt-6 flex flex-wrap items-center gap-4">
          <Button asChild variant="gold" size="lg">
            <Link href="/recruitment/apply">Apply abroad →</Link>
          </Button>
          <span className="text-caption uppercase tracking-widest text-ink/50">
            Free to register
          </span>
        </div>
      </div>

      {/* employer panel */}
      <div
        role="tabpanel"
        id="panel-employer"
        aria-labelledby="tab-employer"
        hidden={active !== "employer"}
        className="p-6 sm:p-8"
      >
        <h3 className="text-h3 uppercase tracking-wide text-ink">
          Hiring staff for the Gulf
        </h3>
        <p className="mt-3 max-w-xl text-body text-ink/70">
          Tell our operations desk the roles, numbers and timelines. We source,
          screen and document candidates against your requirements and the
          destination&rsquo;s labour rules.
        </p>
        <div className="mt-6 flex flex-wrap items-center gap-3">
          <Button asChild variant="laurel" size="lg">
            <Link href="/contact?intent=hiring">Talk to our operations desk</Link>
          </Button>
          <a
            href="tel:+256787287798"
            className="inline-flex items-center gap-2 font-display text-sm uppercase tracking-widest text-laurel transition-colors hover:text-laurel-lit"
          >
            <Phone className="h-4 w-4" />
            <span className="tabular">+256-787-287798</span>
          </a>
        </div>
      </div>
    </div>
  );
}
