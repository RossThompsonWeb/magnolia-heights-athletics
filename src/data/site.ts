import type { SiteConfig } from "./types";

export const siteConfig: SiteConfig = {
  schoolName: "Magnolia Heights School",
  athleticsName: "Magnolia Heights Athletics",
  mascot: "Chiefs",
  tagline:
    "Home of the Chiefs — building champions in competition, character, and classroom.",
  address: "One Chiefs Drive, Senatobia, MS 38668",
  phone: "(662) 562-4494",
  email: "jlong@magnoliaheights.com",
  alertText: "2026–2027 Partnership Opportunities Now Open",
  alertLink: "/boosters",
  ticketsUrl:
    "https://fan.hudl.com/usa/ms/senatobia/organization/15052/magnolia-heights-high-school",
  livestreamUrl: "https://mhschieftv.com",
  schoolWebsiteUrl: "https://www.magnoliaheights.com",
  paypalQrPath: "/images/paypal-qr.png",
  social: [
    { platform: "Facebook", url: "https://www.facebook.com/magnoliaheightath/" },
    { platform: "Twitter", url: "https://x.com/MHS_Chiefs_Ath" },
    { platform: "Instagram", url: "https://www.instagram.com/mag.heights2025/" },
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
  { label: "Coaches", href: "/coaches" },
  { label: "Hall of Fame", href: "/hall-of-fame" },
  { label: "Tickets", href: "/tickets" },
  { label: "Contact", href: "/contact" },
];
