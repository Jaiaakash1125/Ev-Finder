import { createFileRoute, Link } from "@tanstack/react-router";
import {
  Compass,
  Globe,
  Layers,
  List,
  LocateFixed,
  Map as MapIcon,
  Navigation,
  Palette,
  PlugZap,
  Search,
  Sparkles,
  Award,
  GraduationCap,
  ShieldCheck,
  ExternalLink,
} from "lucide-react";
import { InfoPageShell } from "../components/InfoPageShell";
import {
  ABOUT_CONTENT,
  ACADEMIC_BACKGROUND,
  APP_CONFIG,
  MENTOR_INFO,
  PLATFORM_FEATURES,
  PROJECT_TEAM,
  TEAM_INTRO,
  type FeatureItem,
} from "../data/appInfo";
import { useStations } from "../hooks/useStations";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About Us — EV Stations India" },
      {
        name: "description",
        content:
          "Learn about EV Stations India, our mission and vision, platform features, contributors from SRM Institute of Science and Technology, Chennai, and mentorship by Mr. Kandasamy (PPP Infotech).",
      },
      { property: "og:title", content: "About Us — EV Stations India" },
      {
        property: "og:description",
        content:
          "Find. Charge. Drive. Discover EV charging stations across India and meet the EV Stations India team.",
      },
    ],
  }),
  component: AboutPage,
});

function renderFeatureIcon(iconKey: FeatureItem["iconKey"]) {
  const cls = "size-5 text-accent";
  switch (iconKey) {
    case "search":
      return <Search className={cls} />;
    case "globe":
      return <Globe className={cls} />;
    case "locate":
      return <LocateFixed className={cls} />;
    case "map":
      return <MapIcon className={cls} />;
    case "list":
      return <List className={cls} />;
    case "navigation":
      return <Navigation className={cls} />;
    case "plug":
      return <PlugZap className={cls} />;
    case "theme":
      return <Palette className={cls} />;
    case "layers":
      return <Layers className={cls} />;
  }
}

function AboutPage() {
  const { stations, isLiveDb } = useStations();

  return (
    <InfoPageShell
      badge="About EV Stations India"
      title={APP_CONFIG.appName}
      subtitle={`${APP_CONFIG.tagline} · Discover public EV charging stations across India.`}
    >
      {/* Brand Hero Banner */}
      <section className="rounded-2xl border border-border bg-ink2/50 p-6 sm:p-8 flex flex-col md:flex-row items-center gap-6">
        <div className="shrink-0 rounded-2xl bg-white p-3 shadow-lg border border-emerald-500/30">
          <img
            src="/images/ev-finder-logo.png"
            alt="EV Stations India Official Logo"
            className="size-24 sm:size-28 object-contain"
          />
        </div>
        <div className="space-y-3 text-center md:text-left">
          <div className="flex flex-wrap items-center justify-center md:justify-start gap-2">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/40 bg-emerald-500/10 px-3 py-1 text-xs font-bold text-emerald-400">
              <Sparkles className="size-3.5" />
              {APP_CONFIG.tagline}
            </span>
            <span className="inline-flex items-center rounded-full border border-border bg-background/60 px-3 py-1 text-xs font-semibold text-frost">
              Version {APP_CONFIG.version}
            </span>
            <span className="inline-flex items-center rounded-full border border-accent/30 bg-accent/10 px-3 py-1 text-xs font-semibold text-accent">
              {stations.length.toLocaleString()} Listed Stations{isLiveDb ? " (Live DB)" : ""}
            </span>
          </div>

          {ABOUT_CONTENT.description.map((paragraph, index) => (
            <p key={index} className="text-sm sm:text-base leading-relaxed text-foreground/90">
              {paragraph}
            </p>
          ))}
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="space-y-3">
        <div className="grid md:grid-cols-2 gap-5">
          <div className="rounded-2xl border border-border bg-ink2/40 p-6 space-y-2.5">
            <div className="inline-flex items-center gap-2 text-accent font-display font-bold text-lg">
              <Compass className="size-5" />
              <h2>Our Mission</h2>
            </div>
            <p className="text-sm leading-relaxed text-foreground/90">{ABOUT_CONTENT.mission}</p>
          </div>

          <div className="rounded-2xl border border-emerald-500/30 bg-emerald-500/[0.06] p-6 space-y-2.5">
            <div className="inline-flex items-center gap-2 text-emerald-400 font-display font-bold text-lg">
              <Sparkles className="size-5" />
              <h2>Our Vision</h2>
            </div>
            <p className="text-sm leading-relaxed text-foreground/90">{ABOUT_CONTENT.vision}</p>
          </div>
        </div>
        <p className="text-xs text-frost/70">{ABOUT_CONTENT.missionVisionNote}</p>
      </section>

      {/* Verified Application Features */}
      <section className="space-y-4">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <h2 className="font-display text-2xl font-black text-foreground">Application Features</h2>
          <span className="text-xs text-frost/75">
            Showing verified capabilities implemented on the platform
          </span>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {PLATFORM_FEATURES.map((feature) => (
            <div
              key={feature.id}
              className="rounded-2xl border border-border/80 bg-ink2/40 p-4 space-y-2 hover:border-accent/40 transition"
            >
              <div className="flex items-center gap-2.5">
                <div className="grid size-9 place-items-center rounded-xl border border-accent/25 bg-accent/10 shrink-0">
                  {renderFeatureIcon(feature.iconKey)}
                </div>
                <h3 className="font-display text-sm font-bold text-foreground">{feature.title}</h3>
              </div>
              <p className="text-xs leading-relaxed text-frost/85">{feature.description}</p>
            </div>
          ))}
        </div>

        <p className="text-xs text-frost/75 rounded-xl border border-border/70 bg-ink2/30 px-4 py-2.5">
          Note: EV Stations India is a charging station discovery and navigation directory.
          Displayed port counts, tariff estimates, ratings, and status badges in the base directory
          are representative sample values rather than live charger telemetry, reservations, or
          payment processing.
        </p>
      </section>

      {/* Team Build & Contributors */}
      <section className="space-y-4">
        <div className="space-y-2">
          <h2 className="font-display text-2xl font-black text-foreground">
            Team Build &amp; Contributors
          </h2>
          <p className="text-sm leading-relaxed text-foreground/90">{TEAM_INTRO}</p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {PROJECT_TEAM.map((member) => (
            <div
              key={member.id}
              className="rounded-2xl border border-border bg-ink2/45 p-4 flex flex-col justify-center min-h-[72px]"
            >
              <h3 className="font-display text-sm font-extrabold tracking-wide text-foreground truncate">
                {member.name}
              </h3>
              <p className="text-xs font-medium text-frost/80 mt-0.5">{member.designation}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Mentorship & Industry Guidance */}
      <section className="space-y-3">
        <h2 className="font-display text-2xl font-black text-foreground">{MENTOR_INFO.title}</h2>
        <div className="rounded-2xl border border-accent/35 bg-gradient-to-br from-sky-500/10 via-cyan-500/5 to-emerald-500/10 p-6 space-y-3">
          <div className="flex items-start gap-3.5">
            <div className="grid size-11 shrink-0 place-items-center rounded-xl border border-accent/40 bg-accent/15 text-accent">
              <Award className="size-5" />
            </div>
            <div>
              <h3 className="font-display text-lg font-black text-foreground">
                {MENTOR_INFO.name}
              </h3>
              <p className="text-sm font-semibold text-accent">{MENTOR_INFO.designation}</p>
              <p className="text-xs font-medium text-frost/85">{MENTOR_INFO.organization}</p>
            </div>
          </div>
          <p className="text-sm leading-relaxed text-foreground/90">
            {MENTOR_INFO.acknowledgement}
          </p>
        </div>
      </section>

      {/* Academic Background */}
      <section className="rounded-2xl border border-border bg-ink2/40 p-6 space-y-2.5">
        <div className="flex items-center gap-2.5">
          <GraduationCap className="size-5 text-accent" />
          <h2 className="font-display text-xl font-black text-foreground">
            {ACADEMIC_BACKGROUND.title}
          </h2>
        </div>
        <p className="text-sm font-bold text-foreground">{ACADEMIC_BACKGROUND.institution}</p>
        <p className="text-sm leading-relaxed text-foreground/85">
          {ACADEMIC_BACKGROUND.description}
        </p>
      </section>

      {/* Application Information */}
      <section className="rounded-2xl border border-border bg-ink2/40 p-6 space-y-4">
        <div className="flex items-center gap-2">
          <ShieldCheck className="size-5 text-accent" />
          <h2 className="font-display text-xl font-black text-foreground">
            Application Information
          </h2>
        </div>

        <dl className="grid sm:grid-cols-2 gap-x-6 gap-y-3 text-sm">
          <div className="border-b border-border/50 pb-2">
            <dt className="text-xs uppercase tracking-wider text-frost/70">Application Name</dt>
            <dd className="font-semibold text-foreground mt-0.5">{APP_CONFIG.appName}</dd>
          </div>
          <div className="border-b border-border/50 pb-2">
            <dt className="text-xs uppercase tracking-wider text-frost/70">Version</dt>
            <dd className="font-semibold text-foreground mt-0.5">{APP_CONFIG.version}</dd>
          </div>
          <div className="border-b border-border/50 pb-2">
            <dt className="text-xs uppercase tracking-wider text-frost/70">Official Website</dt>
            <dd className="mt-0.5">
              <a
                href={APP_CONFIG.officialWebsite}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 font-semibold text-accent hover:underline"
              >
                <span>{APP_CONFIG.officialWebsite}</span>
                <ExternalLink className="size-3.5" />
              </a>
            </dd>
          </div>
          <div className="border-b border-border/50 pb-2">
            <dt className="text-xs uppercase tracking-wider text-frost/70">Developed By</dt>
            <dd className="font-semibold text-foreground mt-0.5">EV Stations India Team</dd>
          </div>
          <div className="border-b border-border/50 pb-2">
            <dt className="text-xs uppercase tracking-wider text-frost/70">Project Mentor</dt>
            <dd className="font-semibold text-foreground mt-0.5">{MENTOR_INFO.name}</dd>
          </div>
          <div className="border-b border-border/50 pb-2">
            <dt className="text-xs uppercase tracking-wider text-frost/70">Industry Guidance</dt>
            <dd className="font-semibold text-foreground mt-0.5">PPP Infotech</dd>
          </div>
          <div className="border-b border-border/50 pb-2">
            <dt className="text-xs uppercase tracking-wider text-frost/70">Academic Background</dt>
            <dd className="font-semibold text-foreground mt-0.5">
              {ACADEMIC_BACKGROUND.institution}
            </dd>
          </div>
          <div className="border-b border-border/50 pb-2">
            <dt className="text-xs uppercase tracking-wider text-frost/70">Public Release Date</dt>
            <dd className="font-semibold text-frost/80 mt-0.5">
              {APP_CONFIG.confirmedReleaseDate ?? "Pending confirmation"}
            </dd>
          </div>
        </dl>

        <div className="flex flex-wrap gap-3 pt-2">
          <Link
            to="/privacy-policy"
            className="rounded-xl border border-border bg-background/60 px-4 py-2 text-xs font-semibold text-foreground hover:border-accent/50 hover:text-accent transition"
          >
            Privacy Policy
          </Link>
          <Link
            to="/terms-and-conditions"
            className="rounded-xl border border-border bg-background/60 px-4 py-2 text-xs font-semibold text-foreground hover:border-accent/50 hover:text-accent transition"
          >
            Terms and Conditions
          </Link>
          <Link
            to="/disclaimer"
            className="rounded-xl border border-border bg-background/60 px-4 py-2 text-xs font-semibold text-foreground hover:border-accent/50 hover:text-accent transition"
          >
            Disclaimer
          </Link>
          <Link
            to="/acknowledgements"
            className="rounded-xl border border-border bg-background/60 px-4 py-2 text-xs font-semibold text-foreground hover:border-accent/50 hover:text-accent transition"
          >
            Data Sources &amp; Acknowledgements
          </Link>
          <Link
            to="/support"
            className="rounded-xl charge-button px-4 py-2 text-xs font-bold shadow-sm"
          >
            Contact &amp; Support
          </Link>
        </div>
      </section>
    </InfoPageShell>
  );
}
