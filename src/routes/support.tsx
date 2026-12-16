import { createFileRoute, Link } from "@tanstack/react-router";
import { AlertTriangle, ExternalLink, Globe, HelpCircle, Mail } from "lucide-react";
import { InfoPageShell } from "../components/InfoPageShell";
import { IssueReportSection } from "../components/IssueReportSection";
import { APP_CONFIG, SUPPORT_TOPICS } from "../data/appInfo";

export const Route = createFileRoute("/support")({
  head: () => ({
    meta: [
      { title: "Contact & Support — EV Stations India" },
      {
        name: "description",
        content:
          "Contact EV Stations India support for general enquiries, technical help, incorrect station reports, bug reports, or privacy requests.",
      },
    ],
  }),
  component: SupportPage,
});

function SupportPage() {
  return (
    <InfoPageShell
      badge="Help & Support"
      title="Contact & Support"
      subtitle={`Get help with ${APP_CONFIG.appName} (v${APP_CONFIG.version}), report station data issues, or send privacy enquiries.`}
    >
      {/* Official Contact & Release Status */}
      <section className="grid md:grid-cols-2 gap-4">
        <div className="rounded-2xl border border-border bg-ink2/45 p-5 space-y-2.5">
          <div className="flex items-center gap-2 text-accent font-display font-bold">
            <Mail className="size-5" />
            <h2>Support Email</h2>
          </div>

          {APP_CONFIG.supportEmail ? (
            <div className="space-y-2.5 text-sm">
              <p className="text-foreground/85">
                Reach our team via email for general support, station corrections, bug reports,
                privacy questions, or public review deletion requests:
              </p>
              <div className="flex flex-wrap gap-2">
                <a
                  href={`mailto:${APP_CONFIG.supportEmail}`}
                  className="inline-flex items-center gap-2 rounded-xl charge-button px-4 py-2 text-xs font-bold"
                >
                  <Mail className="size-4" />
                  <span>{APP_CONFIG.supportEmail}</span>
                </a>
                <a
                  href={`mailto:${APP_CONFIG.supportEmail}?subject=${encodeURIComponent("[EV Stations India] Request Station Review Deletion")}&body=${encodeURIComponent("Please remove the following public station review:\n\nStation Name:\nDisplay Name Used:\nApproximate Date / Comment:")}`}
                  className="inline-flex items-center gap-2 rounded-xl border border-border bg-background/70 px-4 py-2 text-xs font-bold text-foreground hover:border-accent/50 hover:text-accent transition"
                >
                  <span>Request Review Deletion</span>
                </a>
              </div>
              <p className="text-[11px] text-frost">{APP_CONFIG.supportEmailNote}</p>
            </div>
          ) : (
            <div className="rounded-xl border border-warn/40 bg-warn/10 p-3.5 flex items-start gap-2.5 text-xs">
              <AlertTriangle className="size-4 text-warn shrink-0 mt-0.5" />
              <div className="space-y-1">
                <p className="font-bold text-foreground">
                  Official Support Email Pending Confirmation (Release Blocker)
                </p>
                <p className="text-foreground/85 leading-relaxed">
                  No verified support email has been set in{" "}
                  <code className="font-mono">src/data/appInfo.ts</code> yet. Configure{" "}
                  <code className="font-mono">APP_CONFIG.supportEmail</code> before public release
                  and Play Store submission.
                </p>
              </div>
            </div>
          )}
        </div>

        <div className="rounded-2xl border border-border bg-ink2/45 p-5 space-y-2.5">
          <div className="flex items-center gap-2 text-emerald-700 dark:text-emerald-400 font-display font-bold">
            <Globe className="size-5" />
            <h2>Official Website</h2>
          </div>
          <p className="text-sm text-foreground/85">
            Access the EV Stations India directory, interactive map, connector guide, and legal
            pages at:
          </p>
          <a
            href={APP_CONFIG.officialWebsite}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-sm font-bold text-accent hover:underline"
          >
            <span>{APP_CONFIG.officialWebsite}</span>
            <ExternalLink className="size-4" />
          </a>
        </div>
      </section>

      {/* Support Topics */}
      <section className="space-y-3">
        <div className="flex items-center gap-2">
          <HelpCircle className="size-5 text-accent" />
          <h2 className="font-display text-xl font-black text-foreground">How We Can Help</h2>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
          {SUPPORT_TOPICS.map((topic) => (
            <div
              key={topic.title}
              className="rounded-2xl border border-border/80 bg-ink2/35 p-4 space-y-1.5"
            >
              <h3 className="font-display text-sm font-bold text-foreground">{topic.title}</h3>
              <p className="text-xs leading-relaxed text-frost">{topic.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Report an Issue */}
      <IssueReportSection />

      {/* Related Legal Links */}
      <section className="flex flex-wrap items-center gap-3 text-xs pt-2 border-t border-border/60">
        <span className="text-frost font-semibold">Related Policies:</span>
        <Link to="/privacy-policy" className="text-accent hover:underline font-semibold">
          Privacy Policy
        </Link>
        <Link to="/terms-and-conditions" className="text-accent hover:underline font-semibold">
          Terms and Conditions
        </Link>
        <Link to="/disclaimer" className="text-accent hover:underline font-semibold">
          Disclaimer
        </Link>
        <Link to="/acknowledgements" className="text-accent hover:underline font-semibold">
          Data Sources &amp; Acknowledgements
        </Link>
      </section>
    </InfoPageShell>
  );
}
