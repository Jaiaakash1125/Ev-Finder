import { createFileRoute } from "@tanstack/react-router";
import { PrivacyPolicyContent } from "../components/PrivacyPolicyContent";

export const Route = createFileRoute("/privacy-policy")({
  head: () => ({
    meta: [
      { title: "Privacy Policy — EV Stations India" },
      {
        name: "description",
        content:
          "Privacy Policy for the EV Stations India website (ev-finder-india.online) and Android mobile app, covering foreground location permissions, local storage, optional reviews, and third-party map services.",
      },
      { property: "og:title", content: "Privacy Policy — EV Stations India" },
      {
        property: "og:description",
        content:
          "Learn how EV Stations India handles foreground location access, optional station reviews, local caching, and OpenStreetMap/Google Maps integrations.",
      },
    ],
  }),
  component: PrivacyPolicyContent,
});
