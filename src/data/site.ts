import type { SiteConfig } from "./types";

export const siteConfig: SiteConfig = {
  schoolName: "Magnolia Heights School",
  athleticsName: "Magnolia Heights Athletics",
  mascot: "Chiefs",
  tagline:
    "Home of the Chiefs — building champions in competition, character, and classroom.",
  address: "1 Chiefs Drive, Senatobia, MS 38668",
  phone: "(662) 562-4494",
  email: "athletics@magnoliaheights.com",
  alertText: "2026 Fall Sports Registration Now Open",
  alertLink: "/contact",
  social: [
    { platform: "Facebook", url: "https://facebook.com" },
    { platform: "Twitter", url: "https://twitter.com" },
    { platform: "Instagram", url: "https://instagram.com" },
    { platform: "YouTube", url: "https://youtube.com" },
  ],
};

export const navLinks = [
  { label: "Home", href: "/" },
  { label: "Sports", href: "/sports" },
  { label: "Schedules", href: "/schedules" },
  { label: "Teams", href: "/sports" },
  { label: "News", href: "/news" },
  { label: "Facilities", href: "/facilities" },
  { label: "Boosters", href: "/boosters" },
  { label: "Tickets", href: "/tickets" },
  { label: "Contact", href: "/contact" },
];
