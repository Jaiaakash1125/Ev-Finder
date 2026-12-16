import Constants from "expo-constants";
import pkg from "../../package.json";

export interface TeamMember {
  id: string;
  name: string;
  designation: string;
  initials: string;
}

export interface IssueCategory {
  id: string;
  label: string;
  description: string;
}

export interface OpenSourcePackageInfo {
  name: string;
  license: string;
  purpose: string;
}

export const APP_INFO = {
  appName: "EV Stations India",
  tagline: "Find. Charge. Drive.",
  officialWebsite: "https://ev-finder-india.online",
  version: Constants.expoConfig?.version || pkg.version,
  androidPackage: Constants.expoConfig?.android?.package || "com.indiaevfinder.app",
  versionCode: Constants.expoConfig?.android?.versionCode ?? 1,
  /**
   * Centralized official support & privacy contact email.
   * Uses the existing contact from the original Privacy Policy, subject to final owner approval.
   */
  supportEmail: "pmpjhsy@gmail.com" as string | null,
  supportEmailNote: "Official privacy & support contact email.",
  confirmedReleaseDate: "December 15, 2026" as string | null,
  confirmedLegalEntity: null as string | null,
  policyEffectiveDate: "December 15, 2026",
  policyLastUpdated: "December 15, 2026",
} as const;

export const ABOUT_COPY = {
  description: [
    "EV Stations India is an electric vehicle charging station discovery platform designed to help EV users locate public charging stations across India. The platform provides a convenient way to explore charging locations, discover stations by city or region, and access navigation to charging destinations.",
    "Developed through collaborative teamwork and industry mentorship, EV Stations India aims to make electric vehicle journeys more convenient and accessible while supporting the transition towards sustainable transportation.",
  ],
  mission:
    "To simplify EV charging station discovery by providing an accessible, convenient and user-friendly digital platform for electric vehicle users across India.",
  vision:
    "To contribute towards a greener and more connected India by supporting electric mobility through accessible technology and charging station information.",
  missionVisionNote:
    "Proposed product mission and vision statements describing the goals of EV Stations India.",
} as const;

function getInitials(name: string): string {
  const parts = name
    .replace(/\./g, " ")
    .trim()
    .split(/\s+/)
    .filter(Boolean);
  if (parts.length === 0) return "EV";
  if (parts.length === 1) return (parts[0] || "EV").slice(0, 2).toUpperCase();
  return `${parts[0]?.[0] || ""}${parts[1]?.[0] || ""}`.toUpperCase();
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
  initials: getInitials(name),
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

export const MOBILE_FEATURES = [
  {
    title: "Nearby & City Station Discovery",
    description:
      "Search stations by name, address, network, or city picker, or sort by distance using foreground GPS.",
  },
  {
    title: "Interactive Clustered Map",
    description:
      "Explore clustered station markers on an OpenStreetMap Leaflet map with viewport-based loading.",
  },
  {
    title: "EV Connector Guide",
    description:
      "Visual specs for CCS2, Type 2 AC, Bharat DC-001 / GB/T, LECCS, CHAdeMO, and 15A sockets.",
  },
  {
    title: "Turn-by-Turn Navigation",
    description:
      "Open directions directly in Google Maps (Android geo intent / web) or Apple Maps (iOS).",
  },
  {
    title: "Offline Station Directory Cache",
    description:
      "Caches recently loaded stations locally via AsyncStorage for quick offline reference.",
  },
  {
    title: "Community Station Reviews",
    description:
      "Read and submit optional station ratings and plug condition feedback without needing an account.",
  },
] as const;

export const MOBILE_DATA_SOURCES = [
  {
    title: "EV Stations India REST API",
    detail:
      "Provides station directory listings, nearby search, bounds queries, and optional community reviews. Representative port counts, status labels, ratings, and tariffs are sample informational values.",
  },
  {
    title: "OpenStreetMap & Leaflet",
    detail:
      "Interactive map tiles loaded from tile.openstreetmap.org (© OpenStreetMap contributors, ODbL) with Leaflet & MarkerCluster assets via unpkg.com.",
  },
  {
    title: "External Navigation Apps",
    detail:
      "Directions open externally in Google Maps (Android/Web) or Apple Maps (iOS) with destination coordinates.",
  },
] as const;

export const MOBILE_OPEN_SOURCE_LICENSES: OpenSourcePackageInfo[] = [
  { name: "Expo, Expo Updates, Location, Constants & Linear Gradient", license: "MIT", purpose: "App runtime, OTA updates, foreground GPS, config metadata" },
  { name: "React & React Native", license: "MIT", purpose: "Cross-platform mobile UI framework" },
  { name: "React Navigation (Native Stack & Bottom Tabs)", license: "MIT", purpose: "Screen & tab navigation" },
  { name: "React Native WebView", license: "MIT", purpose: "Embedded Leaflet interactive map" },
  { name: "Leaflet & Leaflet.markercluster", license: "BSD-2-Clause / MIT", purpose: "Map rendering & marker clustering" },
  { name: "@react-native-async-storage/async-storage", license: "MIT", purpose: "Offline station directory cache" },
  { name: "lucide-react-native & react-native-svg", license: "ISC / MIT", purpose: "Vector UI iconography" },
];

export const ISSUE_CATEGORIES: IssueCategory[] = [
  {
    id: "incorrect_location",
    label: "Incorrect charging station location",
    description: "Map pin or coordinates do not match the physical charging site.",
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
    description: "Map tiles failed to load or directions opened an incorrect route.",
  },
  {
    id: "app_bug",
    label: "Application bug",
    description: "UI layout glitch, search/filter error, or crash in the mobile app.",
  },
  {
    id: "other_feedback",
    label: "Other feedback",
    description: "General suggestions, feature ideas, or data enquiries.",
  },
];

export const LEGAL_LINKS = {
  about: `${APP_INFO.officialWebsite}/about`,
  privacyPolicy: `${APP_INFO.officialWebsite}/privacy-policy`,
  termsAndConditions: `${APP_INFO.officialWebsite}/terms-and-conditions`,
  disclaimer: `${APP_INFO.officialWebsite}/disclaimer`,
  acknowledgements: `${APP_INFO.officialWebsite}/acknowledgements`,
  support: `${APP_INFO.officialWebsite}/support`,
} as const;
