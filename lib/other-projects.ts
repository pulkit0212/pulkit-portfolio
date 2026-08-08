/**
 * Other projects from PORTFOLIO_PLAN.md — compact grid only, no case studies.
 */

export type OtherProject = {
  id: string;
  name: string;
  description: string;
  stack: string[];
  links: { label: string; href: string }[];
};

export const otherProjects: OtherProject[] = [
  {
    id: "nearhud",
    name: "Nearhud",
    description:
      "Social networking platform for neighborhoods — built core features including Google Maps integration for location-based connections, Firebase for real-time data and auth, and ExoPlayer for in-app media playback (shared posts/videos within the community feed).",
    stack: ["Java", "Kotlin", "Google Maps", "Firebase", "ExoPlayer"],
    links: [],
  },
  {
    id: "basket-ninja",
    name: "Basket Ninja",
    description:
      "Smart shopping app with barcode scan, voice search, and SmartCart (reorder from past purchases). Also implemented a subscription model for premium features alongside payment gateway integration and location-based store discovery.",
    stack: ["Java", "Firebase", "SQLite", "Payment Gateway", "Google Maps"],
    links: [],
  },
];
