import type { Sponsor, SponsorshipLevel } from "./types";

export const sponsors: Sponsor[] = [
  { id: "1", name: "Local Business Partner" },
  { id: "2", name: "Community Sponsor" },
  { id: "3", name: "Regional Partner" },
  { id: "4", name: "Family Sponsor" },
  { id: "5", name: "Alumni Partner" },
  { id: "6", name: "Corporate Sponsor" },
];

export const sponsorshipLevels: SponsorshipLevel[] = [
  {
    id: "platinum",
    name: "Platinum Sponsor",
    price: "$5,000+",
    benefits: [
      "Premier logo placement on all athletics materials",
      "Stadium banner recognition",
      "VIP game day hospitality",
      "Featured sponsor on website homepage",
      "Social media spotlight features",
    ],
  },
  {
    id: "gold",
    name: "Gold Sponsor",
    price: "$2,500",
    benefits: [
      "Logo on website and game programs",
      "Gymnasium banner placement",
      "Booster club recognition",
      "Season ticket package",
    ],
  },
  {
    id: "crimson",
    name: "Crimson Sponsor",
    price: "$1,000",
    benefits: [
      "Website sponsor listing",
      "Game day program recognition",
      "Booster club membership",
      "Athletics newsletter feature",
    ],
  },
  {
    id: "navy",
    name: "Navy Sponsor",
    price: "$500",
    benefits: [
      "Website sponsor listing",
      "Season program recognition",
      "Booster club welcome gift",
    ],
  },
  {
    id: "family",
    name: "Family Sponsor",
    price: "$250",
    benefits: [
      "Name listed on booster page",
      "Booster club membership",
      "Chiefs spirit package",
    ],
  },
];
