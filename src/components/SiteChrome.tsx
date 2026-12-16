import { Link, useRouterState } from "@tanstack/react-router";
import type { ReactNode } from "react";
import { useState } from "react";
import { ThemeToggle } from "./ThemeToggle";

export function SiteChrome({ children }: { children: ReactNode }) {
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const currentYear = new Date().getFullYear();
  const isMapActive = pathname === "/map";
  const isListActive = pathname.startsWith("/stations") || pathname.startsWith("/station");
  const isConnectorsActive = pathname === "/connectors" || pathname.startsWith("/connector");
  const isAboutActive =
    pathname === "/about" ||
    pathname === "/privacy-policy" ||
    pathname === "/privacy" ||
    pathname === "/terms-and-conditions" ||
    pathname === "/disclaimer" ||
    pathname === "/acknowledgements" ||
    pathname === "/support";

  return (
    <div className="relative min-h-screen overflow-hidden bg-background font-body text-foreground transition-colors duration-300">
      {/* Ambient gradient light - Electric Cyan & Sapphire Blue */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="ambient-glow -top-32 -left-28 h-[540px] w-[540px] bg-[#0284c7]/25 blur-[140px]" />
        <div className="ambient-glow top-1/3 -right-24 h-[500px] w-[500px] bg-[#0ea5e9]/20 blur-[140px]" />
        <div className="ambient-glow -bottom-36 left-1/3 h-[540px] w-[540px] bg-[#38bdf8]/15 blur-[150px]" />
      </div>

      {/* Kinetic diagonal frosted strips */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute top-24 left-[8%] h-72 w-40 -skew-x-12 rounded-3xl bg-[#0ea5e9]/[0.04] backdrop-blur-xl border border-border shadow-lg shadow-accent/5" />
        <div className="absolute top-1/2 right-[12%] h-96 w-48 -skew-x-12 rounded-3xl bg-[#38bdf8]/[0.04] backdrop-blur-xl border border-border shadow-lg shadow-accent/5" />
        <div className="absolute bottom-10 left-[36%] h-56 w-32 -skew-x-12 rounded-3xl bg-[#0284c7]/[0.03] backdrop-blur-xl border border-border shadow-md shadow-accent/5" />
      </div>

      <div className="relative">
        <header className="flex flex-wrap items-center justify-between px-6 sm:px-8 lg:px-14 py-4 border-b border-border/50 bg-background/40 backdrop-blur-md sticky top-0 z-50">
          <Link
            to="/"
            onClick={() => setIsMobileMenuOpen(false)}
            className="flex items-center gap-3"
          >
            <div className="size-9 rounded-xl bg-white p-1 shadow-md shadow-emerald-500/15 border border-emerald-500/30 flex items-center justify-center overflow-hidden">
              <img
                src="/images/ev-finder-logo.png"
                alt="EV Stations India"
                className="size-full object-contain"
              />
            </div>
            <span className="font-display text-xl font-extrabold tracking-tight">
              EV Stations India
            </span>
          </Link>
          <nav
            id="primary-navigation"
            className={`${isMobileMenuOpen ? "flex" : "hidden"} order-3 w-full flex-col items-stretch gap-2 pt-3 text-sm font-semibold md:order-none md:flex md:w-auto md:flex-row md:items-center md:pt-0`}
          >
            <Link
              to="/map"
              onClick={() => setIsMobileMenuOpen(false)}
              className={`flex items-center gap-2 px-4 py-2 rounded-full transition-all duration-200 ${
                isMapActive
                  ? "bg-accent/15 text-accent border border-accent/40 font-bold shadow-sm shadow-accent/10"
                  : "text-frost/70 hover:text-foreground hover:bg-ink2/60 border border-transparent"
              }`}
            >
              {isMapActive && <span className="size-2 rounded-full bg-accent animate-pulse" />}
              Map View
            </Link>
            <Link
              to="/stations"
              onClick={() => setIsMobileMenuOpen(false)}
              className={`flex items-center gap-2 px-4 py-2 rounded-full transition-all duration-200 ${
                isListActive
                  ? "bg-accent/15 text-accent border border-accent/40 font-bold shadow-sm shadow-accent/10"
                  : "text-frost/70 hover:text-foreground hover:bg-ink2/60 border border-transparent"
              }`}
            >
              {isListActive && <span className="size-2 rounded-full bg-accent animate-pulse" />}
              List View
            </Link>
            <Link
              to="/connectors"
              onClick={() => setIsMobileMenuOpen(false)}
              className={`flex items-center gap-2 px-4 py-2 rounded-full transition-all duration-200 ${
                isConnectorsActive
                  ? "bg-accent/15 text-accent border border-accent/40 font-bold shadow-sm shadow-accent/10"
                  : "text-frost/70 hover:text-foreground hover:bg-ink2/60 border border-transparent"
              }`}
            >
              {isConnectorsActive && (
                <span className="size-2 rounded-full bg-accent animate-pulse" />
              )}
              Connector Guide
            </Link>
            <Link
              to="/about"
              onClick={() => setIsMobileMenuOpen(false)}
              className={`flex items-center gap-2 px-4 py-2 rounded-full transition-all duration-200 ${
                isAboutActive
                  ? "bg-accent/15 text-accent border border-accent/40 font-bold shadow-sm shadow-accent/10"
                  : "text-frost/70 hover:text-foreground hover:bg-ink2/60 border border-transparent"
              }`}
            >
              {isAboutActive && <span className="size-2 rounded-full bg-accent animate-pulse" />}
              About Us
            </Link>
          </nav>
          <div className="flex items-center gap-3">
            <button
              type="button"
              aria-label={isMobileMenuOpen ? "Close navigation menu" : "Open navigation menu"}
              aria-expanded={isMobileMenuOpen}
              aria-controls="primary-navigation"
              onClick={() => setIsMobileMenuOpen((open) => !open)}
              className="inline-flex size-9 items-center justify-center rounded-xl border border-border bg-ink2/80 text-foreground transition hover:border-accent/50 hover:text-accent focus:outline-none focus-visible:ring-2 focus-visible:ring-accent md:hidden"
            >
              {isMobileMenuOpen ? (
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                >
                  <path d="m18 6-12 12M6 6l12 12" />
                </svg>
              ) : (
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                >
                  <path d="M4 6h16M4 12h16M4 18h16" />
                </svg>
              )}
            </button>
            {/* Theme Toggle Button */}
            <ThemeToggle />
          </div>
        </header>

        {children}

        <footer className="px-6 sm:px-8 lg:px-14 pb-10 pt-10 border-t border-border bg-background/40 backdrop-blur-sm text-sm text-frost/75">
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4 pb-8 border-b border-border/60">
            <div className="space-y-2.5">
              <div className="flex items-center gap-2.5">
                <div className="size-8 rounded-lg bg-white p-0.5 border border-emerald-500/30 flex items-center justify-center overflow-hidden">
                  <img
                    src="/images/ev-finder-logo.png"
                    alt="EV Stations India"
                    className="size-full object-contain"
                  />
                </div>
                <span className="font-display text-base font-extrabold text-foreground">
                  EV Stations India
                </span>
              </div>
              <p className="text-xs font-semibold text-emerald-400">Find. Charge. Drive.</p>
              <p className="text-xs text-frost/70 leading-relaxed">
                Public EV charging station discovery across India with OpenStreetMap mapping and
                external GPS navigation.
              </p>
              <div className="pt-1 flex items-center gap-2">
                <ThemeToggle className="size-7 rounded-lg text-xs" />
                <span className="text-xs text-frost/60">Toggle theme</span>
              </div>
            </div>

            <div className="space-y-2.5">
              <h3 className="font-display text-xs font-bold uppercase tracking-wider text-foreground">
                Quick Links
              </h3>
              <ul className="space-y-1.5 text-xs sm:text-sm">
                <li>
                  <Link to="/" className="text-frost/80 hover:text-accent transition">
                    Home
                  </Link>
                </li>
                <li>
                  <Link to="/map" className="text-frost/80 hover:text-accent transition">
                    Map View
                  </Link>
                </li>
                <li>
                  <Link to="/stations" className="text-frost/80 hover:text-accent transition">
                    List View
                  </Link>
                </li>
                <li>
                  <Link to="/connectors" className="text-frost/80 hover:text-accent transition">
                    Connector Guide
                  </Link>
                </li>
                <li>
                  <Link to="/about" className="text-frost/80 hover:text-accent transition">
                    About Us
                  </Link>
                </li>
              </ul>
            </div>

            <div className="space-y-2.5">
              <h3 className="font-display text-xs font-bold uppercase tracking-wider text-foreground">
                Legal
              </h3>
              <ul className="space-y-1.5 text-xs sm:text-sm">
                <li>
                  <Link to="/privacy-policy" className="text-frost/80 hover:text-accent transition">
                    Privacy Policy
                  </Link>
                </li>
                <li>
                  <Link
                    to="/terms-and-conditions"
                    className="text-frost/80 hover:text-accent transition"
                  >
                    Terms and Conditions
                  </Link>
                </li>
                <li>
                  <Link to="/disclaimer" className="text-frost/80 hover:text-accent transition">
                    Disclaimer
                  </Link>
                </li>
                <li>
                  <Link
                    to="/acknowledgements"
                    className="text-frost/80 hover:text-accent transition"
                  >
                    Data Sources and Acknowledgements
                  </Link>
                </li>
              </ul>
            </div>

            <div className="space-y-2.5">
              <h3 className="font-display text-xs font-bold uppercase tracking-wider text-foreground">
                Support
              </h3>
              <ul className="space-y-1.5 text-xs sm:text-sm">
                <li>
                  <Link to="/support" className="text-frost/80 hover:text-accent transition">
                    Contact and Support
                  </Link>
                </li>
                <li>
                  <Link
                    to="/support"
                    hash="report-issue"
                    className="text-frost/80 hover:text-accent transition"
                  >
                    Report an Issue
                  </Link>
                </li>
              </ul>
            </div>
          </div>

          <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-frost/65">
            <span>© {currentYear} EV Stations India Team. Third-party map data and trademarks belong to their respective owners.</span>
            <span>OpenStreetMap Powered</span>
          </div>
        </footer>
      </div>
    </div>
  );
}
