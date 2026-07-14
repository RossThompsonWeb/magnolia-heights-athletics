import type { Sponsor, SponsorshipLevel } from "./types";

export const sponsors: Sponsor[] = [
  { id: "1", name: "Local Business Partner" },
  { id: "2", name: "Community Sponsor" },
  { id: "3", name: "Regional Partner" },
  { id: "4", name: "Family Sponsor" },
  { id: "5", name: "Alumni Partner" },
  { id: "6", name: "Corporate Sponsor" },
];

export const partnershipPillars = [
  {
    title: "Student-Athletes",
    description:
      "Helps provide resources, facilities, uniforms, and opportunities that keep our kids competing at a high level.",
  },
  {
    title: "Game-Day Experience",
    description:
      "Supports events, coverage, signage, and fan engagement that make Friday nights and Saturdays special.",
  },
  {
    title: "Community Visibility",
    description:
      "Connects your business with Magnolia Heights families, fans, alumni, and visitors throughout the year.",
  },
  {
    title: "Program Growth",
    description:
      "Supports turf upgrades, SmartPark, gym improvements, and athletics-wide needs that raise the standard for every sport.",
  },
];

export const sponsorshipLevels: SponsorshipLevel[] = [
  {
    id: "community",
    name: "Community Partner",
    price: "$1,000",
    description: "Great for supporters who want to show up for Magnolia Heights Athletics.",
    benefits: [
      "ChiefTV message package",
      "PA recognition",
      "Website / social media sponsor listing",
    ],
  },
  {
    id: "chiefs",
    name: "Chiefs Partner",
    price: "$2,500",
    description: "Best for brands that want game-day presence and expanded digital reach.",
    benefits: [
      "Expanded ChiefTV package",
      "PA recognition",
      "Select facility signage",
      "Website / social media sponsor listing",
    ],
  },
  {
    id: "varsity",
    name: "Varsity Partner",
    price: "$5,000",
    description: "Strong year-round visibility across sports and community events.",
    benefits: [
      "Multi-sport visibility",
      "Expanded facility recognition",
      "Radio sponsor mentions",
      "ChiefTV + digital presence",
    ],
  },
  {
    id: "champion",
    name: "Champion Partner",
    price: "$7,500",
    description: "Premium placement for partners ready for priority visibility.",
    benefits: [
      "Priority signage placement",
      "Weekly radio mentions",
      "Sponsor spotlight features",
      "Expanded digital / game-day package",
    ],
  },
  {
    id: "presenting",
    name: "Presenting Partner",
    price: "$10,000",
    description: "Maximum visibility and access for top-tier community partners.",
    benefits: [
      "Premium all-sports visibility",
      "Featured spotlights",
      "Priority hospitality / seating",
      "First access to limited inventory",
    ],
  },
];

export const levelUpBenefits = [
  "10% off Year 1",
  "Upgraded sponsorship level secured for two years",
  "MHS yard sign or sponsor flag",
  "MHS hat + umbrella",
  "Choice of 2 bonus benefits",
];

export const levelUpBonusOptions =
  "Bonus benefit options may include VIP football parking pass, Nike apparel credit, additional ChiefsTV broadcast ads, and other limited seasonal perks.";

export const addonOpportunities = [
  {
    id: "game-ball",
    name: "Game Ball Sponsor",
    price: "$500",
    availability: "Football, Baseball, Softball, Basketball, Soccer",
    details: [
      "In-game / broadcast game ball recognition",
      "Social graphic featuring your brand",
      "ChiefTV game presentation",
    ],
    mockup: {
      label: "Tonight's Game Ball",
      sport: "Softball",
      sponsor: "Your Business",
      line: "Sponsored By",
      imageKey: "softball" as const,
    },
  },
  {
    id: "player-of-the-week",
    name: "Player of the Week Sponsor",
    price: "$1,000",
    availability:
      "Baseball, Softball, Basketball, Soccer, Track, Tennis, Golf",
    details: [
      "2 social posts per sponsor",
      "Athlete feature with your brand presentation",
      "Shared across athletics channels",
    ],
    mockup: {
      label: "Player of the Game",
      sport: "Baseball",
      sponsor: "Your Business",
      line: "Presented By",
      imageKey: "baseball" as const,
    },
  },
  {
    id: "game-day",
    name: "Game Day Sponsor",
    price: "$1,500",
    availability:
      "Football, Baseball, Softball, Basketball, Soccer, Track, Tennis, Golf",
    details: [
      "3 social posts per sponsor",
      "Game-day presentation package",
      "Watch Live on ChiefTV callouts",
    ],
    mockup: {
      label: "GameDay",
      sport: "Baseball",
      sponsor: "Your Business",
      line: "Presented By",
      imageKey: "baseball" as const,
    },
  },
];

