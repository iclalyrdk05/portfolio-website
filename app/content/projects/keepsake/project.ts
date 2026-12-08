import { defineProject } from "~/content/types";

export default defineProject({
  title: "Keepsake",
  tagline: "A matchbook book and its app",
  categories: ["editorial"],
  type: "Book Publication & UX/UI",
  description:
    "Keepsake began as a publication built around a personal collection of matchbooks gathered from different cities, pairing each everyday object with the story behind it. The app is its digital extension: an organized archive where people can preserve photos, stories and personal moments without the physical clutter.",
  status: "published",
  order: 10,
  coverAlt: "The Keepsake book beside a brass tray of collected matchbooks",
  year: 2025,
  facts: [
    { label: "Year", value: "2025" },
    { label: "Book", value: "Print publication" },
    { label: "App", value: "iOS, interactive Figma prototype" },
  ],
});
