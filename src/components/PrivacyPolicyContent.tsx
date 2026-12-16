import { Link } from "@tanstack/react-router";
import { AlertCircle, ExternalLink } from "lucide-react";
import { InfoPageShell } from "./InfoPageShell";
import { APP_CONFIG } from "../data/appInfo";

export function PrivacyPolicyContent() {
  return (
    <InfoPageShell
      badge="Legal · Privacy Policy"
      title="Privacy Policy"
      subtitle={`Effective Date: ${APP_CONFIG.policyEffectiveDate} · Last Updated: ${APP_CONFIG.policyLastUpdated} · Applies to ${APP_CONFIG.appName} website (${APP_CONFIG.officialWebsite}) and Android mobile application (${APP_CONFIG.androidPackage}, v${APP_CONFIG.version}).`}
    >
      {/* Review & Approval Notice */}
      <div className="rounded-2xl border border-warn/40 bg-warn/10 p-4 flex items-start gap-3 text-sm">
        <AlertCircle className="size-5 text-warn shrink-0 mt-0.5" />
        <div className="space-y-1">
          <p className="font-bold text-foreground">Policy Review &amp; Release Notes</p>
          <p className="text-foreground/85 leading-relaxed">
            <strong>Effective Date:</strong> {APP_CONFIG.policyEffectiveDate} ·{" "}
            <strong>Last Updated:</strong> {APP_CONFIG.policyLastUpdated}
          </p>
          <p className="text-xs text-foreground/80 leading-relaxed">
            {APP_CONFIG.policyDraftStatus}. Support contact uses{" "}
            <span className="font-mono">{APP_CONFIG.supportEmail}</span> subject to final owner
            approval.
          </p>
        </div>
      </div>

      {/* 1. Introduction & Overview */}
      <section className="space-y-2.5 text-sm leading-relaxed text-foreground/90">
        <h2 className="font-display text-xl font-bold text-foreground">
          1. Introduction &amp; Application Identity
        </h2>
        <p>
          <strong>{APP_CONFIG.appName}</strong> ({APP_CONFIG.tagline}) helps electric vehicle
          drivers discover public EV charging stations across India, view connector compatibility,
          explore charging speeds, and launch external map navigation. It is accessible via{" "}
          <span className="font-mono text-xs text-accent">{APP_CONFIG.officialWebsite}</span> and
          the Android mobile application (
          <span className="font-mono text-xs text-accent">{APP_CONFIG.androidPackage}</span>).
        </p>
        <p>
          We do <strong>not</strong> require user registration, accounts, or logins to browse
          charging stations; we do <strong>not</strong> sell your personal information; we do{" "}
          <strong>not</strong> display third-party advertisements; and codebase inspection confirms
          there are <strong>no</strong> analytics, ad-tracking, or third-party crash-reporting SDKs
          installed in the website or mobile application.
        </p>
      </section>

      {/* 2. Information Collected & Processed */}
      <section className="space-y-3 text-sm leading-relaxed text-foreground/90">
        <h2 className="font-display text-xl font-bold text-foreground">
          2. Information We Collect &amp; How It Is Used
        </h2>

        <div className="rounded-2xl border border-border bg-ink2/50 p-4 space-y-2">
          <h3 className="font-display font-bold text-foreground">
            a. Location Data (Optional, Foreground Only)
          </h3>
          <p>
            With your explicit permission, the Android app accesses approximate (
            <code className="font-mono text-xs text-accent">ACCESS_COARSE_LOCATION</code>) and
            precise (<code className="font-mono text-xs text-accent">ACCESS_FINE_LOCATION</code>)
            device location only while you are actively using the app (and the website uses standard
            browser geolocation) to:
          </p>
          <ul className="list-disc pl-5 space-y-1 text-foreground/85">
            <li>Center the interactive charging map around your current position.</li>
            <li>
              Send latitude and longitude query parameters over HTTPS to{" "}
              <code className="font-mono text-xs text-accent">GET /api/v1/stations/nearby</code> to
              locate nearby charging stations and calculate distances.
            </li>
          </ul>
          <p className="text-foreground/85">
            We do <strong>not</strong> request or access background location (
            <code className="font-mono text-xs text-accent">ACCESS_BACKGROUND_LOCATION</code>), and
            we do not store personal location histories tied to your identity in our database.
          </p>
        </div>

        <div className="rounded-2xl border border-border bg-ink2/50 p-4 space-y-2">
          <h3 className="font-display font-bold text-foreground">
            b. User-Submitted Station Reviews (Optional &amp; Public)
          </h3>
          <p>
            If you choose to submit a review for a charging station, the information you enter —
            including your optional display name (which defaults to &ldquo;EV Driver&rdquo;),
            numeric rating (1–5), plug condition status (
            <code className="font-mono text-xs text-accent">working_perfect</code>,{" "}
            <code className="font-mono text-xs text-accent">slow_charge</code>, or{" "}
            <code className="font-mono text-xs text-accent">broken_connector</code>), review
            comment, and submission timestamp — is transmitted over HTTPS and stored in our MySQL{" "}
            <code className="font-mono text-xs text-accent">ev_reviews</code> database table so
            other drivers can view community station feedback. Please do not include sensitive
            personal information in public review comments.
          </p>
        </div>

        <div className="rounded-2xl border border-border bg-ink2/50 p-4 space-y-2">
          <h3 className="font-display font-bold text-foreground">
            c. Local Device Storage &amp; Preferences
          </h3>
          <p>
            The mobile app caches up to 60 recently loaded charging station directory records
            locally on your device using{" "}
            <code className="font-mono text-xs text-accent">AsyncStorage</code> (key{" "}
            <code className="font-mono text-xs text-accent">ev_finder:last_stations_v1</code>) for
            faster loading and offline fallback. The website stores your light/dark/system theme
            preference locally in browser{" "}
            <code className="font-mono text-xs text-accent">localStorage</code> (key{" "}
            <code className="font-mono text-xs text-accent">evfinder-theme</code>). No tracking or
            advertising cookies are set by our code.
          </p>
        </div>

        <div className="rounded-2xl border border-border bg-ink2/50 p-4 space-y-2">
          <h3 className="font-display font-bold text-foreground">
            d. Standard Server &amp; Network Logs (Render Hosting)
          </h3>
          <p>
            When the app or website communicates with our API servers (hosted on Render at{" "}
            <code className="font-mono text-xs text-accent">india-ev-finder-api.onrender.com</code>{" "}
            in the mobile release) or web hosting infrastructure, standard network metadata such as
            IP address, request timestamp, request URL, and user-agent may be processed transiently
            by our hosting infrastructure for security, rate limiting, and diagnostics.
          </p>
        </div>
      </section>

      {/* 3. Third-Party Services & Privacy Policy Links */}
      <section className="space-y-3 text-sm leading-relaxed text-foreground/90">
        <h2 className="font-display text-xl font-bold text-foreground">
          3. Third-Party Services, Map Providers &amp; External Links
        </h2>
        <p>
          Loading interactive maps, web typography, or launching external directions sends standard
          network requests from your device/browser directly to the following third-party services:
        </p>
        <ul className="list-disc pl-5 space-y-2 text-foreground/85">
          <li>
            <strong className="text-foreground">OpenStreetMap &amp; Leaflet Map Tiles:</strong>{" "}
            Interactive maps on both web and mobile load map tiles over HTTPS from OpenStreetMap (
            <code className="font-mono text-xs">tile.openstreetmap.org</code>) and HOTOSM (
            <code className="font-mono text-xs">a.tile.openstreetmap.fr/hot</code> on web), plus
            Leaflet assets from <code className="font-mono text-xs">unpkg.com</code>.{" "}
            <a
              href="https://wiki.osmfoundation.org/wiki/Privacy_Policy"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-accent font-semibold hover:underline"
            >
              OpenStreetMap Privacy Policy
              <ExternalLink className="size-3" />
            </a>{" "}
            ·{" "}
            <a
              href="https://www.openstreetmap.org/copyright"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-accent font-semibold hover:underline"
            >
              ODbL Attribution
              <ExternalLink className="size-3" />
            </a>
          </li>
          <li>
            <strong className="text-foreground">
              Esri World Imagery (Website Satellite View):
            </strong>{" "}
            Selecting the Satellite map layer on the website loads imagery from{" "}
            <code className="font-mono text-xs">server.arcgisonline.com</code>.{" "}
            <a
              href="https://www.esri.com/en-us/privacy/overview"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-accent font-semibold hover:underline"
            >
              Esri Privacy Statement
              <ExternalLink className="size-3" />
            </a>
          </li>
          <li>
            <strong className="text-foreground">
              Google Maps External Navigation &amp; Google Fonts (Website):
            </strong>{" "}
            Tapping &ldquo;Get Directions&rdquo; opens Google Maps externally with the selected
            station&rsquo;s coordinates, and the website loads Archivo &amp; Space Grotesk fonts
            from Google Fonts.{" "}
            <a
              href="https://policies.google.com/privacy"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-accent font-semibold hover:underline"
            >
              Google Privacy Policy
              <ExternalLink className="size-3" />
            </a>
          </li>
          <li>
            <strong className="text-foreground">Apple Maps (iOS Navigation):</strong> On iOS
            devices, navigation may open Apple Maps.{" "}
            <a
              href="https://www.apple.com/legal/privacy/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-accent font-semibold hover:underline"
            >
              Apple Privacy Policy
              <ExternalLink className="size-3" />
            </a>
          </li>
          <li>
            <strong className="text-foreground">Render API Hosting &amp; Expo OTA Updates:</strong>{" "}
            <a
              href="https://render.com/privacy"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-accent font-semibold hover:underline"
            >
              Render Privacy Policy
              <ExternalLink className="size-3" />
            </a>{" "}
            · Mobile app builds configured with Expo Updates check{" "}
            <code className="font-mono text-xs">u.expo.dev</code> over HTTPS for published code
            updates without transmitting personal user data ({" "}
            <a
              href="https://expo.dev/privacy"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-accent font-semibold hover:underline"
            >
              Expo Privacy Policy
              <ExternalLink className="size-3" />
            </a>
            ).
          </li>
          <li>
            <strong className="text-foreground">Editor Preview Diagnostics:</strong> The website
            error boundary checks for{" "}
            <code className="font-mono text-xs">window.__lovableEvents</code>, which is inactive
            outside the Lovable editor preview.
          </li>
        </ul>
      </section>

      {/* 4. Data Security, Retention & Deletion */}
      <section className="space-y-2.5 text-sm leading-relaxed text-foreground/90">
        <h2 className="font-display text-xl font-bold text-foreground">
          4. Data Security, Retention &amp; Deletion
        </h2>
        <p>
          All communications between the mobile app, website, and our API servers use HTTPS
          encryption in transit (and the Android manifest sets{" "}
          <code className="font-mono text-xs text-accent">
            usesCleartextTraffic=&quot;false&quot;
          </code>
          ).
        </p>
        <ul className="list-disc pl-5 space-y-1.5 text-foreground/85">
          <li>
            <strong className="text-foreground">On-Device Cache:</strong> Cached station directory
            data stored on your device via <code className="font-mono text-xs">AsyncStorage</code>{" "}
            (or theme preferences in <code className="font-mono text-xs">localStorage</code>) can be
            removed at any time by clearing app/browser storage or uninstalling the app.
          </li>
          <li>
            <strong className="text-foreground">Public Station Reviews:</strong> Submitted reviews
            remain stored in the <code className="font-mono text-xs">ev_reviews</code> database
            table until removed upon request. No automated expiration schedule exists in the
            database schema. To request deletion of a public review you submitted, email{" "}
            <a
              href={`mailto:${APP_CONFIG.supportEmail}?subject=${encodeURIComponent("[EV Stations India] Request Review Deletion")}`}
              className="text-accent font-semibold hover:underline"
            >
              {APP_CONFIG.supportEmail}
            </a>{" "}
            with the station name and review details, or use the{" "}
            <Link to="/support" className="text-accent font-semibold hover:underline">
              Contact &amp; Support
            </Link>{" "}
            page.
          </li>
          <li>
            <strong className="text-foreground">Hosting Logs:</strong> Transient HTTP server log
            retention follows Render&rsquo;s and the web host&rsquo;s operational policies (exact
            retention period to be verified with the hosting plan before release).
          </li>
        </ul>
      </section>

      {/* 5. User Privacy Choices */}
      <section className="space-y-2.5 text-sm leading-relaxed text-foreground/90">
        <h2 className="font-display text-xl font-bold text-foreground">
          5. User Choices &amp; Permission Controls
        </h2>
        <p>
          Granting location permission is optional. You can deny or revoke location permission at
          any time in your Android, iOS, or browser settings and continue using manual city/region
          search, connector filters, and station listings normally.
        </p>
      </section>

      {/* 6. Children's Privacy */}
      <section className="space-y-2.5 text-sm leading-relaxed text-foreground/90">
        <h2 className="font-display text-xl font-bold text-foreground">
          6. Children&rsquo;s Privacy
        </h2>
        <p>
          {APP_CONFIG.appName} is intended for general audiences and EV drivers and is not directed
          to children under the age of 13. We do not knowingly collect personal account information
          from children.
        </p>
      </section>

      {/* 7. Changes & Contact */}
      <section className="space-y-3 text-sm leading-relaxed text-foreground/90">
        <h2 className="font-display text-xl font-bold text-foreground">
          7. Changes to This Policy &amp; Contact
        </h2>
        <p>
          We may update this Privacy Policy from time to time and will post the updated version on
          this page with a revised &ldquo;Last Updated&rdquo; date while preserving the original
          effective date of {APP_CONFIG.policyEffectiveDate}. For privacy questions or review
          deletion requests, contact:
        </p>
        <div className="rounded-xl border border-border bg-ink2/60 px-4 py-3 flex flex-wrap items-center justify-between gap-2">
          <div>
            <span className="font-medium text-foreground">Privacy &amp; Support Email: </span>
            <a
              href={`mailto:${APP_CONFIG.supportEmail}`}
              className="text-accent font-semibold hover:underline"
            >
              {APP_CONFIG.supportEmail}
            </a>
          </div>
          <span className="text-xs text-frost/75">{APP_CONFIG.supportEmailNote}</span>
        </div>
      </section>
    </InfoPageShell>
  );
}
