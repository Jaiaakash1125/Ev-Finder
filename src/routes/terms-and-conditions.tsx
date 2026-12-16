import { createFileRoute, Link } from "@tanstack/react-router";
import { AlertCircle } from "lucide-react";
import { InfoPageShell } from "../components/InfoPageShell";
import { APP_CONFIG } from "../data/appInfo";

export const Route = createFileRoute("/terms-and-conditions")({
  head: () => ({
    meta: [
      { title: "Terms and Conditions — EV Stations India" },
      {
        name: "description",
        content:
          "Terms and Conditions governing the use of the EV Stations India website and mobile application.",
      },
    ],
  }),
  component: TermsAndConditionsPage,
});

function TermsAndConditionsPage() {
  return (
    <InfoPageShell
      badge="Legal · Terms & Conditions (Draft)"
      title="Terms and Conditions"
      subtitle={`Applies to ${APP_CONFIG.appName} (${APP_CONFIG.officialWebsite}) and the Android mobile application (${APP_CONFIG.androidPackage}).`}
    >
      <div className="rounded-2xl border border-warn/40 bg-warn/10 p-4 flex items-start gap-3 text-sm">
        <AlertCircle className="size-5 text-warn shrink-0 mt-0.5" />
        <div className="space-y-1">
          <p className="font-bold text-foreground">
            Draft Terms — Legal Ownership &amp; Jurisdiction Pending Confirmation
          </p>
          <p className="text-foreground/85 leading-relaxed">
            <strong>Legal Owner / Operating Entity:</strong>{" "}
            {APP_CONFIG.confirmedLegalEntity ?? "Pending confirmation before public release"} ·{" "}
            <strong>Governing Jurisdiction:</strong>{" "}
            {APP_CONFIG.confirmedJurisdiction ?? "Pending confirmation"} ·{" "}
            <strong>Last Updated:</strong> {APP_CONFIG.policyLastUpdated}
          </p>
        </div>
      </div>

      <section className="space-y-2.5 text-sm leading-relaxed text-foreground/90">
        <h2 className="font-display text-xl font-bold text-foreground">
          1. Purpose of the Platform
        </h2>
        <p>
          {APP_CONFIG.appName} is an informational electric vehicle charging station discovery
          platform. It helps users search, browse, and map public EV charging locations across India
          and launch external map directions.{" "}
          <strong>
            {APP_CONFIG.appName} does not own, operate, maintain, or manage any physical EV charging
            stations
          </strong>{" "}
          and does not process charging payments or reservations.
        </p>
      </section>

      <section className="space-y-2.5 text-sm leading-relaxed text-foreground/90">
        <h2 className="font-display text-xl font-bold text-foreground">2. Acceptable Use</h2>
        <p>You agree to use the website and mobile application lawfully and responsibly:</p>
        <ul className="list-disc pl-5 space-y-1.5 text-foreground/85">
          <li>
            Do not attempt to disrupt, overload, scrape in bulk without permission, or gain
            unauthorized access to our servers or databases.
          </li>
          <li>
            Do not submit abusive, unlawful, misleading, or personally sensitive content in optional
            public station reviews.
          </li>
          <li>
            Do not interact with the application while driving; pull over safely before using map or
            search features.
          </li>
        </ul>
      </section>

      <section className="space-y-2.5 text-sm leading-relaxed text-foreground/90">
        <h2 className="font-display text-xl font-bold text-foreground">
          3. Charging Station Information
        </h2>
        <p>
          Directory entries display station names, networks, addresses, coordinates, and connector
          information compiled for discovery. Representative port counts, pricing per kWh, ratings,
          and status indicators in the base directory are sample informational values and do not
          reflect live hardware telemetry.
        </p>
      </section>

      <section className="space-y-2.5 text-sm leading-relaxed text-foreground/90">
        <h2 className="font-display text-xl font-bold text-foreground">
          4. Third-Party Charging Providers
        </h2>
        <p>
          Charging stations listed in the directory are operated by independent third-party charging
          network operators and site hosts. Access rules, tariffs, parking fees, connector
          availability, and safety at any station are governed solely by the respective charging
          provider.
        </p>
      </section>

      <section className="space-y-2.5 text-sm leading-relaxed text-foreground/90">
        <h2 className="font-display text-xl font-bold text-foreground">
          5. External Navigation Services
        </h2>
        <p>
          Selecting directions hands off coordinates to external mapping and navigation applications
          such as Google Maps, Apple Maps, or OpenStreetMap Directions. Route accuracy, traffic
          conditions, and compliance with traffic laws remain the responsibility of the external
          provider and the driver.
        </p>
      </section>

      <section className="space-y-2.5 text-sm leading-relaxed text-foreground/90">
        <h2 className="font-display text-xl font-bold text-foreground">6. Information Accuracy</h2>
        <p>
          While we aim to keep directory listings useful, charging infrastructure changes rapidly.
          {APP_CONFIG.appName} does not warrant that every station location, connector type, tariff,
          or operating hour listing is complete, current, or error-free. See our{" "}
          <Link to="/disclaimer" className="text-accent font-semibold hover:underline">
            Disclaimer
          </Link>{" "}
          for further details.
        </p>
      </section>

      <section className="space-y-2.5 text-sm leading-relaxed text-foreground/90">
        <h2 className="font-display text-xl font-bold text-foreground">
          7. Intellectual Property &amp; Third-Party Licences
        </h2>
        <p>
          The {APP_CONFIG.appName} brand, UI code, and original assets belong to the project
          contributors/owner (legal ownership pending confirmation). Third-party trademarks,
          charging network names, map tiles (OpenStreetMap, HOTOSM, Esri), and open-source software
          libraries remain the property of their respective owners and are governed by their
          applicable licences. See{" "}
          <Link to="/acknowledgements" className="text-accent font-semibold hover:underline">
            Data Sources &amp; Acknowledgements
          </Link>
          .
        </p>
      </section>

      <section className="space-y-2.5 text-sm leading-relaxed text-foreground/90">
        <h2 className="font-display text-xl font-bold text-foreground">8. Service Availability</h2>
        <p>
          We may update, suspend, or modify features or API endpoints for maintenance or
          improvements without prior notice. We do not guarantee uninterrupted uptime of the website
          or API.
        </p>
      </section>

      <section className="space-y-2.5 text-sm leading-relaxed text-foreground/90">
        <h2 className="font-display text-xl font-bold text-foreground">
          9. Reasonable Limitations of Liability
        </h2>
        <p>
          To the extent permitted by applicable law, {APP_CONFIG.appName} and its contributors
          provide the platform on an &ldquo;as is&rdquo; and &ldquo;as available&rdquo;
          informational basis and are not liable for indirect losses arising from reliance on listed
          station details, charger unavailability, or third-party navigation routes. Nothing in
          these terms excludes or limits any mandatory consumer rights that cannot lawfully be
          excluded.
        </p>
      </section>

      <section className="space-y-2.5 text-sm leading-relaxed text-foreground/90">
        <h2 className="font-display text-xl font-bold text-foreground">
          10. Changes to the Application &amp; Terms
        </h2>
        <p>
          We may revise these Terms and Conditions from time to time by publishing an updated
          version on this page. Continued use after updates constitutes acceptance of the revised
          terms.
        </p>
      </section>

      <section className="space-y-2.5 text-sm leading-relaxed text-foreground/90">
        <h2 className="font-display text-xl font-bold text-foreground">11. Contact Information</h2>
        <p>
          {APP_CONFIG.supportEmail ? (
            <>
              Questions regarding these Terms can be sent to{" "}
              <a
                href={`mailto:${APP_CONFIG.supportEmail}`}
                className="font-semibold text-accent hover:underline"
              >
                {APP_CONFIG.supportEmail}
              </a>
              .
            </>
          ) : (
            <>
              Official support email is pending confirmation before public release. Please check the{" "}
              <Link to="/support" className="text-accent font-semibold hover:underline">
                Contact &amp; Support
              </Link>{" "}
              page.
            </>
          )}
        </p>
      </section>
    </InfoPageShell>
  );
}
