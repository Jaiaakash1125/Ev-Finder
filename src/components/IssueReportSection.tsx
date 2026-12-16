import { useState, type FormEvent } from "react";
import { AlertTriangle, Mail, Send, CheckCircle2 } from "lucide-react";
import { APP_CONFIG, ISSUE_CATEGORIES } from "../data/appInfo";

export function IssueReportSection() {
  const [categoryId, setCategoryId] = useState<string>(
    ISSUE_CATEGORIES[0]?.id ?? "incorrect_location",
  );
  const [stationName, setStationName] = useState("");
  const [city, setCity] = useState("");
  const [details, setDetails] = useState("");
  const [draftPrepared, setDraftPrepared] = useState(false);

  const selectedCategory = ISSUE_CATEGORIES.find((c) => c.id === categoryId) ?? ISSUE_CATEGORIES[0];

  const isEmailConfigured = Boolean(APP_CONFIG.supportEmail);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!APP_CONFIG.supportEmail) {
      return;
    }

    const subject = `[EV Stations India v${APP_CONFIG.version}] ${selectedCategory?.label ?? "Issue Report"}`;
    const bodyLines = [
      `Category: ${selectedCategory?.label ?? categoryId}`,
      `Platform: Website (${APP_CONFIG.officialWebsite})`,
      `App Version: ${APP_CONFIG.version}`,
      stationName.trim() ? `Station Name: ${stationName.trim()}` : null,
      city.trim() ? `City / Region: ${city.trim()}` : null,
      "",
      "Details:",
      details.trim() || "(No additional details entered)",
    ].filter((line): line is string => line !== null);

    const mailtoUrl = `mailto:${encodeURIComponent(APP_CONFIG.supportEmail)}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(bodyLines.join("\n"))}`;
    window.location.href = mailtoUrl;
    setDraftPrepared(true);
  };

  return (
    <section
      id="report-issue"
      className="rounded-2xl border border-border bg-ink2/40 p-5 sm:p-7 space-y-5"
    >
      <div className="space-y-1.5">
        <h2 className="font-display text-2xl font-extrabold text-foreground">Report an Issue</h2>
        <p className="text-sm text-frost/85">
          Select an issue category below to prepare an email report using your device&rsquo;s mail
          application. No issue reports are stored in a tracking database.
        </p>
      </div>

      {!isEmailConfigured ? (
        <div className="rounded-2xl border border-warn/40 bg-warn/10 p-4 flex items-start gap-3">
          <AlertTriangle className="size-5 text-warn shrink-0 mt-0.5" />
          <div className="space-y-1 text-sm">
            <p className="font-bold text-foreground">
              Release Blocker: Support Email Pending Confirmation
            </p>
            <p className="text-foreground/85 leading-relaxed">
              The official support email address has not yet been configured in{" "}
              <code className="font-mono text-xs text-accent">APP_CONFIG.supportEmail</code>. Email
              submission is disabled until a verified support email address is provided and approved
              for release.
            </p>
          </div>
        </div>
      ) : null}

      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="space-y-2">
          <label
            htmlFor="issue-category"
            className="block text-xs font-bold uppercase tracking-wider text-frost/80"
          >
            Issue Category
          </label>
          <select
            id="issue-category"
            value={categoryId}
            onChange={(e) => {
              setCategoryId(e.target.value);
              setDraftPrepared(false);
            }}
            className="w-full rounded-xl border border-border bg-background/80 px-3.5 py-2.5 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-accent"
          >
            {ISSUE_CATEGORIES.map((cat) => (
              <option key={cat.id} value={cat.id}>
                {cat.label}
              </option>
            ))}
          </select>
          {selectedCategory ? (
            <p className="text-xs text-frost/75">{selectedCategory.description}</p>
          ) : null}
        </div>

        <div className="grid sm:grid-cols-2 gap-4">
          <div className="space-y-1.5">
            <label
              htmlFor="issue-station"
              className="block text-xs font-bold uppercase tracking-wider text-frost/80"
            >
              Station Name (Optional)
            </label>
            <input
              id="issue-station"
              type="text"
              value={stationName}
              onChange={(e) => {
                setStationName(e.target.value);
                setDraftPrepared(false);
              }}
              placeholder="e.g. Tata Power EZ Charge"
              className="w-full rounded-xl border border-border bg-background/80 px-3.5 py-2.5 text-sm text-foreground placeholder:text-frost/40 focus:outline-none focus:ring-2 focus:ring-accent"
            />
          </div>
          <div className="space-y-1.5">
            <label
              htmlFor="issue-city"
              className="block text-xs font-bold uppercase tracking-wider text-frost/80"
            >
              City / Region (Optional)
            </label>
            <input
              id="issue-city"
              type="text"
              value={city}
              onChange={(e) => {
                setCity(e.target.value);
                setDraftPrepared(false);
              }}
              placeholder="e.g. Chennai, Bengaluru"
              className="w-full rounded-xl border border-border bg-background/80 px-3.5 py-2.5 text-sm text-foreground placeholder:text-frost/40 focus:outline-none focus:ring-2 focus:ring-accent"
            />
          </div>
        </div>

        <div className="space-y-1.5">
          <label
            htmlFor="issue-details"
            className="block text-xs font-bold uppercase tracking-wider text-frost/80"
          >
            Issue Details
          </label>
          <textarea
            id="issue-details"
            rows={4}
            required
            value={details}
            onChange={(e) => {
              setDetails(e.target.value);
              setDraftPrepared(false);
            }}
            placeholder="Describe what you observed, including location or steps to reproduce..."
            className="w-full rounded-xl border border-border bg-background/80 px-3.5 py-2.5 text-sm text-foreground placeholder:text-frost/40 focus:outline-none focus:ring-2 focus:ring-accent"
          />
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
          <button
            type="submit"
            disabled={!isEmailConfigured}
            className="inline-flex items-center gap-2 rounded-xl charge-button px-5 py-2.5 text-sm font-bold shadow-md disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {isEmailConfigured ? <Send className="size-4" /> : <Mail className="size-4" />}
            <span>
              {isEmailConfigured
                ? "Open Email Draft to Send Report"
                : "Support Email Not Configured Yet"}
            </span>
          </button>

          <span className="text-xs text-frost/70">
            Please avoid including sensitive personal details.
          </span>
        </div>
      </form>

      {draftPrepared && isEmailConfigured ? (
        <div className="rounded-xl border border-emerald-500/40 bg-emerald-500/10 p-3.5 flex items-start gap-2.5 text-xs text-foreground/90">
          <CheckCircle2 className="size-4 text-emerald-400 shrink-0 mt-0.5" />
          <span>
            Your default email client was asked to open a draft to{" "}
            <span className="font-semibold">{APP_CONFIG.supportEmail}</span>. Please send the
            message from your email client to complete your report.
          </span>
        </div>
      ) : null}
    </section>
  );
}
