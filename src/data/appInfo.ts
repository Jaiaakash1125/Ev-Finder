import pkg from "../../package.json";

export interface TeamMember {
  id: string;
  name: string;
  designation: string;
  initials: string;
}

export interface FeatureItem {
  id: string;
  title: string;
  description: string;
  iconKey:
    "search" | "globe" | "map" | "list" | "navigation" | "plug" | "theme" | "locate" | "layers";
}

export interface DataSourceItem {
  id: string;
  category: string;
  name: string;
  description: string;
  attribution?: string;
  url?: string;
  license?: string;
  reviewFlag?: string;
}

export interface IssueCategory {
  id: string;
  label: string;
  description: string;
}

export const APP_CONFIG = {
  appName: "EV Stations India",
  legacyBrandNote:
    "Standardized from earlier project references ('EV Finder India', 'India EV Map', 'India EV Finder')",
  tagline: "Find. Charge. Drive.",
  officialWebsite: "https://ev-finder-india.online",
  version: pkg.version,
  androidPackage: "com.indiaevfinder.app",
  /**
   * Centralized official support & privacy contact email.
   * Uses the existing contact from the original Privacy Policy, subject to final owner approval.
   */
  supportEmail: "pmpjhsy@gmail.com" as string | null,
  supportEmailNote: "Official privacy & support contact email.",
  /**
   * Confirmed public release date.
   */
  confirmedReleaseDate: "December 15, 2026" as string | null,
  /**
   * Set once a registered legal entity / jurisdiction is established.
   */
  confirmedLegalEntity: null as string | null,
  confirmedJurisdiction: null as string | null,
  policyDraftStatus: "Approved for v1.0.0 release (EV Stations India Team)",
  policyEffectiveDate: "December 15, 2026",
  policyLastUpdated: "December 15, 2026",
} as const;

export const ABOUT_CONTENT = {
  description: [
    "EV Stations India is an electric vehicle charging station discovery platform designed to help EV users locate public charging stations across India. The platform provides a convenient way to explore charging locations, discover stations by city or region, and access navigation to charging destinations.",
    "Developed through collaborative teamwork and industry mentorship, EV Stations India aims to make electric vehicle journeys more convenient and accessible while supporting the transition towards sustainable transportation.",
  ],
  mission:
    "To simplify EV charging station discovery by providing an accessible, convenient and user-friendly digital platform for electric vehicle users across India.",
  vision:
    "To contribute towards a greener and more connected India by supporting electric mobility through accessible technology and charging station information.",
  missionVisionNote:
    "Proposed product mission and vision statements describing the goals of the EV Stations India platform.",
} as const;

export function getMemberInitials(name: string): string {
  const tokens = name.replace(/\./g, " ").trim().split(/\s+/).filter(Boolean);
  if (tokens.length === 0) return "EV";
  if (tokens.length === 1) return (tokens[0] ?? "EV").slice(0, 2).toUpperCase();
  const first = tokens[0]?.[0] ?? "";
  const second = tokens[1]?.[0] ?? "";
  return `${first}${second}`.toUpperCase();
}

export const TEAM_INTRO =
  "EV Stations India was developed through the collaborative efforts of a seven-member team from SRM Institute of Science and Technology, Chennai, under industry mentorship and guidance.";

export const PROJECT_TEAM: TeamMember[] = [
  "JAIAAKASH. M",
  "MARK OWEN. A",
  "PAARIVALAVAN. S",
  "SANJAY. C",
  "YOGESWAR. P",
  "PRAVEEN BALAJI. G. S",
  "HARIHARA BALAN. S",
].map((name, index) => ({
  id: `member-${index + 1}`,
  name,
  designation: "Project Team Member",
  initials: getMemberInitials(name),
}));

export const MENTOR_INFO = {
  title: "Mentorship & Industry Guidance",
  name: "Mr. Kandasamy",
  designation: "Project Mentor & Industry Guide",
  organization: "Owner, PPP Infotech",
  acknowledgement:
    "This project was assigned and developed under the mentorship and industry guidance of Mr. Kandasamy, Owner of PPP Infotech. We sincerely acknowledge his guidance and support throughout the project development process.",
} as const;

export const ACADEMIC_BACKGROUND = {
  title: "Academic Background",
  institution: "SRM Institute of Science and Technology, Chennai",
  description:
    "The seven members of the EV Stations India team share an academic background at SRM Institute of Science and Technology, Chennai.",
} as const;

export const PLATFORM_FEATURES: FeatureItem[] = [
  {
    id: "discovery",
    title: "EV Charging Station Discovery",
    description:
      "Browse public EV charging stations across India by station name, network, address, or pincode.",
    iconKey: "search",
  },
  {
    id: "coverage",
    title: "Nationwide Coverage",
    description:
      "Explore charging station locations across major Indian cities and regional highways from a unified directory.",
    iconKey: "globe",
  },
  {
    id: "city-search",
    title: "City & Region Search",
    description:
      "Jump directly to major Indian cities or filter the directory by city, network, connector type, and minimum power (kW).",
    iconKey: "locate",
  },
  {
    id: "maps",
    title: "Interactive Station Maps",
    description:
      "Explore stations on interactive Leaflet maps with street, standard OpenStreetMap, and satellite layers on the web.",
    iconKey: "map",
  },
  {
    id: "list-view",
    title: "Charging Station List View",
    description:
      "Compare stations in a structured list with connector badges, power ratings, operating hours, and station detail views.",
    iconKey: "list",
  },
  {
    id: "navigation",
    title: "External Maps Navigation",
    description:
      "Launch turn-by-turn directions directly in Google Maps (plus OpenStreetMap Directions on station pages and Apple Maps on iOS).",
    iconKey: "navigation",
  },
  {
    id: "connectors",
    title: "EV Connector Guide",
    description:
      "Reference India's charging plug standards including CCS2, Type 2 AC, Bharat DC-001 / GB/T, LECCS, CHAdeMO, and 15A sockets.",
    iconKey: "plug",
  },
  {
    id: "themes",
    title: "Light & Dark Themes",
    description:
      "Switch smoothly between dark navy and light arctic themes on the website and mobile app.",
    iconKey: "theme",
  },
  {
    id: "open-map",
    title: "Free & Open Map Access",
    description:
      "Built on open Leaflet mapping and OpenStreetMap map tiles without requiring user login or paid subscriptions.",
    iconKey: "layers",
  },
];

export const DATA_SOURCES: DataSourceItem[] = [
  {
    id: "station-directory",
    category: "Charging Station Directory",
    name: "EV Stations India Station Dataset (MySQL & Bundled Fallback)",
    description:
      "Station records (names, coordinates, addresses, networks, and connector metadata) served from the project MySQL/MariaDB database and bundled fallback dataset. Representative port counts, status labels, ratings, and tariffs are informational sample values rather than live charger telemetry.",
    reviewFlag:
      "Confirm upstream CSV/enriched table provenance and redistribution permissions before public release.",
  },
  {
    id: "osm",
    category: "Map Tiles & Attribution",
    name: "OpenStreetMap & HOTOSM",
    description:
      "Interactive maps render standard OpenStreetMap tiles (tile.openstreetmap.org) and Humanitarian OpenStreetMap Team street tiles (a.tile.openstreetmap.fr/hot) on the website.",
    attribution: "© OpenStreetMap contributors (ODbL) · HOTOSM",
    url: "https://www.openstreetmap.org/copyright",
    license: "Open Database License (ODbL)",
  },
  {
    id: "esri",
    category: "Satellite Map Imagery (Website)",
    name: "Esri World Imagery",
    description:
      "Optional satellite map layer on the website loads imagery tiles from Esri ArcGIS Online.",
    attribution: "© Esri, Earthstar Geographics",
    url: "https://www.esri.com/",
  },
  {
    id: "navigation-apps",
    category: "External Navigation",
    name: "Google Maps, Apple Maps & OpenStreetMap Directions",
    description:
      "Direction buttons hand off destination coordinates externally to Google Maps (web & mobile), Apple Maps (iOS), or OpenStreetMap Directions (web station pages).",
    url: "https://maps.google.com",
  },
  {
    id: "geolocation",
    category: "Device Geolocation",
    name: "Browser Geolocation API & Expo Location",
    description:
      "Foreground-only location APIs center the map and query nearby stations when permission is granted; users can deny permission and use city search instead.",
  },
  {
    id: "oss-web",
    category: "Open-Source Libraries",
    name: "React, TanStack Start/Router/Query, Tailwind CSS, Leaflet, Express, MySQL2, Lucide",
    description:
      "Core open-source frameworks and UI/mapping libraries powering the web application and REST API.",
    license: "MIT / BSD-2-Clause / ISC",
  },
];

export const ISSUE_CATEGORIES: IssueCategory[] = [
  {
    id: "incorrect_location",
    label: "Incorrect charging station location",
    description: "Map pin or GPS coordinates do not match the physical charging site.",
  },
  {
    id: "not_operational",
    label: "Charging station not operational",
    description: "Station is closed, dismantled, or inaccessible.",
  },
  {
    id: "incorrect_details",
    label: "Incorrect station details",
    description: "Wrong network name, connector type, power rating, or address.",
  },
  {
    id: "missing_station",
    label: "Missing charging station",
    description: "Suggest a public EV charging station that is not yet listed.",
  },
  {
    id: "map_navigation",
    label: "Map or navigation issue",
    description: "Map tiles failed to load or directions link opened an incorrect route.",
  },
  {
    id: "app_bug",
    label: "Application bug",
    description: "UI layout glitch, search/filter error, or crash on web or mobile.",
  },
  {
    id: "other_feedback",
    label: "Other feedback",
    description: "General suggestions, feature ideas, or data enquiries.",
  },
];

export const SUPPORT_TOPICS = [
  {
    title: "General Enquiries",
    description: "Questions about EV Stations India, coverage, or platform features.",
  },
  {
    title: "Technical Support",
    description: "Help with loading stations, location permissions, or browser/app compatibility.",
  },
  {
    title: "Report Incorrect Station Information",
    description: "Flag outdated addresses, coordinates, connector types, or closed locations.",
  },
  {
    title: "Report Application Bugs",
    description: "Let us know about display issues, broken links, or unexpected errors.",
  },
  {
    title: "Privacy-Related Enquiries",
    description: "Questions about location permissions, cached data, or public review removal.",
  },
] as const;
