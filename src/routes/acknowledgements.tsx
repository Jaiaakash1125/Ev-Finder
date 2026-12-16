import { createFileRoute } from "@tanstack/react-router";
import { AlertTriangle, Database, ExternalLink } from "lucide-react";
import { InfoPageShell } from "../components/InfoPageShell";
import { DATA_SOURCES } from "../data/appInfo";
import { useStations } from "../hooks/useStations";

export const Route = createFileRoute("/acknowledgements")({
  head: () => ({
    meta: [
      { title: "Data Sources & Acknowledgements — EV Stations India" },
      {
        name: "description",
        content:
          "Verified data sources, OpenStreetMap and Esri map tile attributions, external navigation providers, and open-source software licences used by EV Stations India.",
      },
    ],
  }),
  component: AcknowledgementsPage,
});

function AcknowledgementsPage() {
  const { stations, isLiveDb } = useStations();

  return (
    <InfoPageShell
      badge="Credits & Licences"
      title="Data Sources & Acknowledgements"
      subtitle={`Verified datasets, map tile providers, navigation integrations, and open-source libraries used in EV Stations India (${stations.length.toLocaleString()} stations${isLiveDb ? " in live database" : ""}).`}
    >
      <div className="rounded-2xl border border-warn/40 bg-warn/10 p-4 flex items-start gap-3 text-sm">
        <AlertTriangle className="size-5 text-warn shrink-0 mt-0.5" />
        <div className="space-y-1">
          <p className="font-bold text-foreground">
            Dataset Provenance &amp; Redistribution Review Required Before Release
          </p>
          <p className="text-foreground/85 leading-relaxed">
            Codebase inspection (<code className="font-mono text-xs">scripts/importCsv.ts</code> and{" "}
            <code className="font-mono text-xs">scripts/exportMysqlToStations.ts</code>) shows that
            the {stations.length.toLocaleString()}-station directory was compiled from an enriched
            CSV/MySQL dataset containing coordinates, addresses, and Google Maps links. Confirm
            upstream data source provenance and public redistribution rights prior to commercial or
            Play Store release.
          </p>
        </div>
      </div>

      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <Database className="size-5 text-accent" />
          <h2 className="font-display text-2xl font-black text-foreground">
            Verified Sources &amp; Open-Source Licences
          </h2>
        </div>

        <div className="space-y-4">
          {DATA_SOURCES.map((source) => (
            <article
              key={source.id}
              className="rounded-2xl border border-border bg-ink2/40 p-5 space-y-2.5"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="text-xs font-bold uppercase tracking-wider text-accent">
                  {source.category}
                </span>
                {source.license ? (
                  <span className="rounded-full border border-border bg-background/60 px-2.5 py-0.5 text-[11px] font-semibold text-frost">
                    Licence: {source.license}
                  </span>
                ) : null}
              </div>

              <h3 className="font-display text-lg font-extrabold text-foreground">{source.name}</h3>
              <p className="text-sm leading-relaxed text-foreground/85">{source.description}</p>

              {source.attribution || source.url ? (
                <div className="flex flex-wrap items-center gap-4 pt-1 text-xs text-frost/85">
                  {source.attribution ? <span>Attribution: {source.attribution}</span> : null}
                  {source.url ? (
                    <a
                      href={source.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 font-semibold text-accent hover:underline"
                    >
                      <span>Source / Licence Details</span>
                      <ExternalLink className="size-3" />
                    </a>
                  ) : null}
                </div>
              ) : null}

              {source.reviewFlag ? (
                <p className="text-xs font-medium text-warn pt-1">
                  Review Flag: {source.reviewFlag}
                </p>
              ) : null}
            </article>
          ))}
        </div>
      </section>
    </InfoPageShell>
  );
}
