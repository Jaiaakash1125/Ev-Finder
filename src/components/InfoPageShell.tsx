import { Link, useRouterState } from "@tanstack/react-router";
import type { ReactNode } from "react";
import { SiteChrome } from "./SiteChrome";

const INFO_TABS = [
  { to: "/about", label: "About Us" },
  { to: "/privacy-policy", label: "Privacy Policy" },
  { to: "/terms-and-conditions", label: "Terms & Conditions" },
  { to: "/disclaimer", label: "Disclaimer" },
  { to: "/acknowledgements", label: "Data & Credits" },
  { to: "/support", label: "Support" },
] as const;

interface InfoPageShellProps {
  badge: string;
  title: string;
  subtitle?: string;
  children: ReactNode;
}

export function InfoPageShell({ badge, title, subtitle, children }: InfoPageShellProps) {
  const pathname = useRouterState({ select: (s) => s.location.pathname });

  return (
    <SiteChrome>
      <main className="px-6 sm:px-8 lg:px-14 pt-6 pb-16">
        <div className="mx-auto max-w-5xl space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <Link
              to="/"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-accent hover:underline"
            >
              <span>←</span>
              <span>Back to EV Stations India</span>
            </Link>

            <nav
              aria-label="Information and legal navigation"
              className="flex flex-wrap items-center gap-1.5"
            >
              {INFO_TABS.map((tab) => {
                const isActive =
                  pathname === tab.to || (tab.to === "/privacy-policy" && pathname === "/privacy");
                return (
                  <Link
                    key={tab.to}
                    to={tab.to}
                    className={`rounded-full px-3 py-1.5 text-xs font-semibold transition ${
                      isActive
                        ? "bg-accent/15 text-accent border border-accent/40 font-bold"
                        : "border border-border/70 bg-ink2/40 text-frost/80 hover:text-foreground hover:border-accent/40"
                    }`}
                  >
                    {tab.label}
                  </Link>
                );
              })}
            </nav>
          </div>

          <div className="rounded-3xl glass-panel p-6 sm:p-10 border border-border/80 shadow-2xl space-y-8">
            <header className="border-b border-border/60 pb-6">
              <div className="status-chip mb-3">{badge}</div>
              <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight text-foreground">
                {title}
              </h1>
              {subtitle ? (
                <p className="mt-3 text-sm sm:text-base text-frost/85 leading-relaxed">
                  {subtitle}
                </p>
              ) : null}
            </header>

            {children}
          </div>
        </div>
      </main>
    </SiteChrome>
  );
}
