import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteChrome } from "../components/SiteChrome";

export const Route = createFileRoute("/privacy")({
  head: () => ({
    meta: [
      { title: "Privacy Policy | EV Stations India" },
      {
        name: "description",
        content:
          "Privacy Policy for the EV Stations India Android app and website (ev-finder-india.online), covering location permissions, station reviews, local storage, and third-party map services.",
      },
      { property: "og:title", content: "Privacy Policy | EV Stations India" },
      {
        property: "og:description",
        content:
          "Learn how EV Stations India handles location permissions, optional reviews, and third-party map services.",
      },
    ],
  }),
  component: PrivacyPolicyPage,
});

function PrivacyPolicyPage() {
  return (
    <SiteChrome>
      <main className="px-6 sm:px-8 lg:px-14 pt-8 pb-16">
        <div className="mx-auto max-w-4xl">
          <div className="mb-6">
            <Link
              to="/"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-accent hover:underline"
            >
              <span>←</span>
              <span>Back to EV Stations India</span>
            </Link>
          </div>

          <div className="rounded-3xl glass-panel p-6 sm:p-10 border border-border/80 shadow-2xl space-y-8">
            <header className="border-b border-border/60 pb-6">
              <div className="status-chip mb-3">Legal &amp; Play Store Compliance</div>
              <h1 className="font-display text-3xl sm:text-4xl font-black tracking-tight text-foreground">
                Privacy Policy
              </h1>
              <p className="mt-2 text-sm text-frost/90">
                Effective Date: December 15, 2026 · Applies to{" "}
                <span className="font-semibold text-foreground">EV Stations India</span> website (
                <span className="font-mono text-xs text-accent">ev-finder-india.online</span>) and
                Android mobile application (
                <span className="font-mono text-xs text-accent">com.indiaevfinder.app</span>).
              </p>
            </header>

            <section className="space-y-3 text-sm leading-relaxed text-foreground/90">
              <h2 className="font-display text-xl font-bold text-foreground">1. Overview</h2>
              <p>
                EV Stations India helps electric vehicle drivers discover EV charging stations across
                India, view connector compatibility, check charging speeds, and open navigation
                directions. We do not require user accounts or logins to browse charging stations,
                and we do not sell your personal information or display third-party advertisements.
              </p>
            </section>

            <section className="space-y-3 text-sm leading-relaxed text-foreground/90">
              <h2 className="font-display text-xl font-bold text-foreground">
                2. Information We Collect &amp; How It Is Used
              </h2>

              <div className="rounded-2xl border border-border bg-ink2/50 p-4 space-y-2">
                <h3 className="font-display font-bold text-foreground">
                  a. Location Data (Optional, Foreground Only)
                </h3>
                <p>
                  With your explicit permission, the app accesses approximate (
                  <code className="font-mono text-xs text-accent">ACCESS_COARSE_LOCATION</code>) and
                  precise (<code className="font-mono text-xs text-accent">ACCESS_FINE_LOCATION</code>
                  ) device location only while you are actively using the app to:
                </p>
                <ul className="list-disc pl-5 space-y-1 text-foreground/85">
                  <li>Center the interactive charging map around your current position.</li>
                  <li>
                    Query nearby charging stations from our API over encrypted HTTPS and calculate
                    distance to stations.
                  </li>
                </ul>
                <p className="text-foreground/85">
                  We do <strong>not</strong> access location in the background, and we do not build
                  or store personal location histories tied to your identity. You can revoke location
                  permission at any time in your Android device settings.
                </p>
              </div>

              <div className="rounded-2xl border border-border bg-ink2/50 p-4 space-y-2">
                <h3 className="font-display font-bold text-foreground">
                  b. User-Submitted Station Reviews (Optional)
                </h3>
                <p>
                  If you choose to submit a review for a charging station, the information you enter
                  — including your optional display name (defaults to &ldquo;EV Driver&rdquo;),
                  rating, plug condition status, and review comment — is transmitted over HTTPS and
                  stored in our database so other drivers can view station feedback. Please do not
                  include sensitive personal information in public review comments.
                </p>
              </div>

              <div className="rounded-2xl border border-border bg-ink2/50 p-4 space-y-2">
                <h3 className="font-display font-bold text-foreground">
                  c. Local Device Storage &amp; Preferences
                </h3>
                <p>
                  The mobile app caches recently loaded charging station directory data locally on
                  your device using <code className="font-mono text-xs text-accent">AsyncStorage</code>{" "}
                  for faster loading and offline fallback. The website stores your light/dark theme
                  preference locally in browser <code className="font-mono text-xs text-accent">localStorage</code>.
                </p>
              </div>

              <div className="rounded-2xl border border-border bg-ink2/50 p-4 space-y-2">
                <h3 className="font-display font-bold text-foreground">
                  d. Standard Server &amp; Network Logs
                </h3>
                <p>
                  When the app or website communicates with our API servers (hosted on Render),
                  standard network metadata such as IP address, request timestamp, and user-agent
                  may be processed transiently by our hosting infrastructure for security, rate
                  limiting, and diagnostics.
                </p>
              </div>
            </section>

            <section className="space-y-3 text-sm leading-relaxed text-foreground/90">
              <h2 className="font-display text-xl font-bold text-foreground">
                3. Third-Party Services &amp; External Links
              </h2>
              <ul className="list-disc pl-5 space-y-2 text-foreground/85">
                <li>
                  <strong className="text-foreground">OpenStreetMap &amp; Map Tile Providers:</strong>{" "}
                  Interactive maps load map tiles over HTTPS from OpenStreetMap / Leaflet CDNs,
                  which receive standard HTTP request information (such as IP address) when fetching
                  map tiles.
                </li>
                <li>
                  <strong className="text-foreground">Google Maps Navigation:</strong> Tapping
                  &ldquo;Get Directions&rdquo; or &ldquo;Start Navigation&rdquo; opens Google Maps
                  with the selected charging station&rsquo;s coordinates. Your use of Google Maps is
                  governed by Google&rsquo;s Privacy Policy.
                </li>
              </ul>
            </section>

            <section className="space-y-3 text-sm leading-relaxed text-foreground/90">
              <h2 className="font-display text-xl font-bold text-foreground">
                4. Data Security, Retention &amp; Deletion
              </h2>
              <p>
                All communications between the app, website, and our API servers use HTTPS
                encryption in transit. Cached station data stored on your device can be removed at
                any time by clearing the app&rsquo;s storage or uninstalling the app. If you have
                submitted a public station review and would like it removed, contact us using the
                email below and include the station name and review details.
              </p>
            </section>

            <section className="space-y-3 text-sm leading-relaxed text-foreground/90">
              <h2 className="font-display text-xl font-bold text-foreground">
                5. Children&rsquo;s Privacy
              </h2>
              <p>
                EV Stations India is intended for general audiences and EV drivers and is not
                directed to children under the age of 13. We do not knowingly collect personal
                information from children.
              </p>
            </section>

            <section className="space-y-3 text-sm leading-relaxed text-foreground/90">
              <h2 className="font-display text-xl font-bold text-foreground">
                6. Changes to This Policy &amp; Contact
              </h2>
              <p>
                We may update this Privacy Policy from time to time and will post the updated
                version on this page with a revised effective date. For privacy questions or data
                deletion requests, contact:
              </p>
              <p className="rounded-xl border border-border bg-ink2/60 px-4 py-3 font-medium text-foreground">
                Email:{" "}
                <a
                  href="mailto:jaiaakash205@gmail.com"
                  className="text-accent font-semibold hover:underline"
                >
                  jaiaakash205@gmail.com
                </a>
              </p>
            </section>
          </div>
        </div>
      </main>
    </SiteChrome>
  );
}
