import { createFileRoute } from "@tanstack/react-router";
import { PrivacyPolicyContent } from "../components/PrivacyPolicyContent";

export const Route = createFileRoute("/privacy")({
  head: () => ({
    meta: [
      { title: "Privacy Policy — EV Stations India" },
      {
        name: "description",
        content:
          "Privacy Policy for EV Stations India (ev-finder-india.online) and the Android mobile application.",
      },
    ],
  }),
  component: PrivacyPolicyContent,
});
