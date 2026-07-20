export type Season = "Fall" | "Winter" | "Spring" | "Year-Round";

export interface Sport {
  id: string;
  name: string;
  slug: string;
  season: Season;
  headCoach: string;
  image: string;
  record?: string;
}

export interface ScheduleEvent {
  id: string;
  sport: string;
  sportSlug: string;
  date: string;
  opponent: string;
  location: string;
  time: string;
  homeAway: "Home" | "Away" | "Neutral";
  result?: string;
}

export interface NewsArticle {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  date: string;
  image: string;
  featured?: boolean;
}

export interface Coach {
  id: string;
  name: string;
  role: string;
  sport?: string;
  email: string;
  image: string;
  bio?: string;
  featured?: boolean;
}

export interface RosterPlayer {
  number: string;
  name: string;
  grade: string;
  position: string;
}

export interface Sponsor {
  id: string;
  name: string;
}

export interface SponsorshipLevel {
  id: string;
  name: string;
  price: string;
  description?: string;
  benefits: string[];
}

export interface Facility {
  id: string;
  name: string;
  description: string;
  image: string;
}

export interface AthleteSpotlight {
  name: string;
  sport: string;
  grade: string;
  bio: string;
  image: string;
  stats: { label: string; value: string }[];
}

export interface SiteConfig {
  schoolName: string;
  athleticsName: string;
  mascot: string;
  tagline: string;
  address: string;
  phone: string;
  email: string;
  alertText: string;
  alertLink: string;
  ticketsUrl: string;
  livestreamUrl: string;
  schoolWebsiteUrl: string;
  paypalQrPath: string;
  social: { platform: string; url: string }[];
}
