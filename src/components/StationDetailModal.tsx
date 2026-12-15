import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { Station } from "../data/stations";

interface StationDetailModalProps {
  station: Station | null;
  onClose: () => void;
}

export function StationDetailModal({ station, onClose }: StationDetailModalProps) {
  const [copied, setCopied] = useState(false);

  if (!station) return null;

  const googleMapsUrl = (station as any).google_maps_link || `https://www.google.com/maps/dir/?api=1&destination=${station.lat},${station.lng}`;

  const handleCopyCoords = () => {
    navigator.clipboard.writeText(`${station.lat}, ${station.lng}`);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="fixed inset-0 z-[9999] flex items-end sm:items-center justify-center p-0 sm:p-4 bg-black/60 backdrop-blur-sm animate-fadeIn">
      {/* Backdrop click to close */}
      <div className="absolute inset-0" onClick={onClose} />

      {/* Modal Container */}
      <div className="relative w-full max-w-xl max-h-[90vh] overflow-y-auto rounded-t-3xl sm:rounded-3xl border border-border bg-background/95 backdrop-blur-xl p-6 sm:p-7 shadow-2xl z-10 custom-scrollbar animate-slideUp">
        {/* Top bar with close button */}
        <div className="flex items-center justify-between pb-3 border-b border-border/60">
          <div className="flex items-center gap-2">
            <span className="text-xs text-accent font-bold uppercase tracking-wider">{station.network}</span>
            <span className="text-xs text-frost/75" aria-hidden="true">·</span>
            <span className="text-xs font-semibold text-foreground">📍 {station.city}</span>
          </div>

          <button
            onClick={onClose}
            className="size-8 rounded-full border border-border bg-ink2/70 text-frost hover:text-foreground hover:bg-ink2 flex items-center justify-center transition"
            aria-label="Close"
          >
            ✕
          </button>
        </div>

        {/* Station Title & Location */}
        <div className="mt-4">
          <h2 className="font-display text-2xl sm:text-3xl font-black text-foreground tracking-tight">
            {station.name}
          </h2>
          <p className="mt-1 text-sm text-foreground/85 flex items-start gap-1.5">
            <span>📍</span>
            <span>
              {station.address}
            </span>
          </p>
        </div>

        {/* Big Get Directions Action CTA */}
        <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-3">
          <a
            href={googleMapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-2 rounded-2xl charge-button px-5 py-3.5 font-display font-bold text-sm shadow-xl shadow-accent/20 hover:scale-[1.02] transition active:scale-[0.98]"
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
              <polygon points="3 11 22 2 13 21 11 13 3 11" />
            </svg>
            <span>Get Directions (Google Maps) ↗</span>
          </a>

          <button
            onClick={handleCopyCoords}
            className="flex items-center justify-center gap-2 rounded-2xl charge-button font-display font-bold px-4 py-3.5 text-xs shadow-xl shadow-accent/20 hover:scale-[1.02] active:scale-[0.98] transition"
          >
            <span>📋</span>
            <span>{copied ? "✓ GPS Coords Copied!" : `Copy GPS (${station.lat.toFixed(4)}, ${station.lng.toFixed(4)})`}</span>
          </button>
        </div>

        {/* Key Metrics Grid */}
        <div className="mt-5 grid grid-cols-2 gap-3 text-center">
          <div className="rounded-2xl border border-border bg-ink2/50 p-4">
            <span className="text-[10px] uppercase font-bold text-frost/85 block">Max Speed</span>
            <span className="font-display text-2xl font-extrabold text-foreground mt-0.5 block">
              ⚡ {station.maxPowerKw} <span className="text-xs font-normal text-frost/85">kW</span>
            </span>
          </div>
          <div className="rounded-2xl border border-border bg-ink2/50 p-4">
            <span className="text-[10px] uppercase font-bold text-frost/85 block">Total Charging Bays</span>
            <span className="font-display text-2xl font-extrabold text-accent mt-0.5 block">
              🔌 {station.totalPorts} <span className="text-xs font-normal text-frost/85">Ports</span>
            </span>
          </div>
        </div>

        {/* Connectors */}
        <div className="mt-5 space-y-4">
          <div>
            <span className="text-[11px] uppercase tracking-wider text-frost/90 font-bold block mb-2">
              Supported Connectors
            </span>
            <div className="flex flex-wrap gap-2">
              {station.connectors.map((c) => (
                <span
                  key={c}
                  className="rounded-xl border border-accent/40 bg-accent/10 px-3 py-1.5 text-xs text-accent font-bold flex items-center gap-1.5"
                >
                  <span>⚡</span>
                  <span>{c}</span>
                </span>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
            <div className="rounded-xl border border-border bg-ink2/40 p-3">
              <span className="text-[10px] uppercase font-bold text-frost/85 block">City & State</span>
              <span className="text-xs font-semibold text-foreground mt-0.5 block">
                📍 {station.city} {station.state ? `· ${station.state}` : ""}
              </span>
            </div>
            <div className="rounded-xl border border-border bg-ink2/40 p-3">
              <span className="text-[10px] uppercase font-bold text-frost/85 block">Operating Hours</span>
              <span className="text-xs font-semibold text-foreground mt-0.5 block">
                🕒 {station.hours || "24×7"}
              </span>
            </div>
          </div>
        </div>

        {/* Footer link to dedicated page */}
        <div className="mt-6 pt-4 border-t border-border/60 flex items-center justify-between text-xs">
          <span className="text-frost/80">OpenStreetMap Verified Station</span>
          <Link
            to="/station/$stationId"
            params={{ stationId: station.id }}
            onClick={onClose}
            className="rounded-xl charge-button font-display font-extrabold px-4 py-2 text-xs shadow-md shadow-accent/20 hover:scale-[1.02] active:scale-[0.98] transition flex items-center gap-1.5"
          >
            <span>View Dedicated Page</span>
            <span>→</span>
          </Link>
        </div>
      </div>
    </div>
  );
}
