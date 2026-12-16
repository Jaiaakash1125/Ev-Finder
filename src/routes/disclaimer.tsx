import { createFileRoute, Link } from "@tanstack/react-router";
import { ShieldAlert } from "lucide-react";
import { InfoPageShell } from "../components/InfoPageShell";
import { APP_CONFIG } from "../data/appInfo";

export const Route = createFileRoute("/disclaimer")({
  head: () => ({
    meta: [
      { title: "Disclaimer — EV Stations India" },
      {
        name: "description",
        content:
          "Important informational, charging availability, external mapping, and road safety disclaimer for EV Stations India.",
      },
    ],
  }),
  component: DisclaimerPage,
});

const DISCLAIMER_POINTS = [
  {
    title: "Informational & Navigation Purpose Only",
    body: `${APP_CONFIG.appName} provides charging station directories, map pins, and connector reference guides strictly for informational and route-discovery purposes.`,
  },
  {
    title: "Changing Station Details",
    body: "Station availability, port counts, operating hours, tariffs (₹/kWh), and connector compatibility may change at any time without notice. Port counts, status badges, ratings, and pricing shown in the base directory include representative sample values rather than live hardware telemetry.",
  },
  {
    title: "Verify With Charging Providers",
    body: "Before travelling long distances or relying on a critical charge stop, verify current operational status, connector compatibility, access restrictions, and pricing directly with the respective charging network operator or site host.",
  },
  {
    title: "Third-Party Maps & Navigation",
    body: "Map tiles and turn-by-turn directions rely on third-party services (such as OpenStreetMap, Esri, Google Maps, and Apple Maps). Map boundaries, road names, and pin locations may contain inaccuracies or outdated routing data.",
  },
  {
    title: "Road Safety Notice",
    body: "Always obey local traffic laws and road safety rules. Never operate, search, or interact with the website or mobile application while driving a vehicle.",
  },
  {
    title: "No Guarantee of Operational Status",
    body: `${APP_CONFIG.appName} does not guarantee that every listed charging station is currently functional, accessible to the public, or free of maintenance downtime.`,
  },
] as const;

function DisclaimerPage() {
  return (
    <InfoPageShell
      badge="Legal · Disclaimer"
      title="Disclaimer"
      subtitle={`Important notices regarding EV charging station information, navigation links, and safe usage of ${APP_CONFIG.appName}.`}
    >
      <div className="rounded-2xl border border-warn/40 bg-warn/10 p-4 flex items-start gap-3 text-sm">
        <ShieldAlert className="size-5 text-warn shrink-0 mt-0.5" />
        <p className="text-foreground/90 leading-relaxed">
          Please read this disclaimer carefully before relying on charging station listings or
          external directions. Nothing in this disclaimer seeks to exclude or restrict any consumer
          rights that are mandatory under applicable law.
        </p>
      </div>

      <div className="grid sm:grid-cols-2 gap-4">
        {DISCLAIMER_POINTS.map((item, idx) => (
          <section
            key={item.title}
            className="rounded-2xl border border-border bg-ink2/40 p-5 space-y-2"
          >
            <h2 className="font-display text-base font-extrabold text-foreground">
              {idx + 1}. {item.title}
            </h2>
            <p className="text-sm leading-relaxed text-foreground/85">{item.body}</p>
          </section>
        ))}
      </div>

      <section className="rounded-2xl border border-border bg-ink2/30 p-5 flex flex-wrap items-center justify-between gap-4 text-sm">
        <p className="text-foreground/85">
          Spotted an incorrect location, closed charger, or outdated detail?
        </p>
        <Link
          to="/support"
          hash="report-issue"
          className="rounded-xl charge-button px-4 py-2 text-xs font-bold shadow-sm"
        >
          Report an Issue →
        </Link>
      </section>
    </InfoPageShell>
  );
}
