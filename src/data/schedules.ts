import type { ScheduleEvent } from "./types";

export const scheduleEvents: ScheduleEvent[] = [
  {
    id: "1",
    sport: "Varsity Football",
    sportSlug: "football",
    date: "2026-08-22",
    opponent: "North Delta School",
    location: "Home Stadium",
    time: "7:00 PM",
    homeAway: "Home",
  },
  {
    id: "2",
    sport: "Volleyball",
    sportSlug: "volleyball",
    date: "2026-08-26",
    opponent: "Marshall Academy",
    location: "Marshall Academy Gym",
    time: "5:30 PM",
    homeAway: "Away",
  },
  {
    id: "3",
    sport: "Cross Country",
    sportSlug: "cross-country",
    date: "2026-08-29",
    opponent: "Regional Meet",
    location: "Senatobia Park",
    time: "9:00 AM",
    homeAway: "Neutral",
  },
  {
    id: "4",
    sport: "Junior High Football",
    sportSlug: "football",
    date: "2026-08-27",
    opponent: "Lee Academy",
    location: "Home Stadium",
    time: "6:00 PM",
    homeAway: "Home",
  },
  {
    id: "5",
    sport: "Varsity Football",
    sportSlug: "football",
    date: "2026-08-15",
    opponent: "Opponent Name",
    location: "Away Field",
    time: "7:00 PM",
    homeAway: "Away",
    result: "W 28-14",
  },
  {
    id: "6",
    sport: "Boys Basketball",
    sportSlug: "boys-basketball",
    date: "2026-02-10",
    opponent: "Opponent Name",
    location: "Home Gymnasium",
    time: "6:00 PM",
    homeAway: "Home",
    result: "W 62-48",
  },
  {
    id: "7",
    sport: "Baseball",
    sportSlug: "baseball",
    date: "2026-03-15",
    opponent: "Opponent Name",
    location: "Home Field",
    time: "4:00 PM",
    homeAway: "Home",
    result: "L 3-5",
  },
  {
    id: "8",
    sport: "Soccer",
    sportSlug: "soccer",
    date: "2026-09-05",
    opponent: "Opponent Name",
    location: "Home Field",
    time: "5:00 PM",
    homeAway: "Home",
  },
  {
    id: "9",
    sport: "Girls Basketball",
    sportSlug: "girls-basketball",
    date: "2026-09-12",
    opponent: "Opponent Name",
    location: "Away Gymnasium",
    time: "6:30 PM",
    homeAway: "Away",
  },
  {
    id: "10",
    sport: "Softball",
    sportSlug: "softball",
    date: "2026-03-20",
    opponent: "Opponent Name",
    location: "Home Field",
    time: "4:30 PM",
    homeAway: "Home",
    result: "W 8-2",
  },
];

export function getUpcomingEvents(): ScheduleEvent[] {
  return scheduleEvents.filter((e) => !e.result);
}

export function getResults(): ScheduleEvent[] {
  return scheduleEvents.filter((e) => e.result);
}

export function formatEventDate(dateStr: string): string {
  const date = new Date(dateStr + "T12:00:00");
  return date.toLocaleDateString("en-US", {
    weekday: "long",
    month: "long",
    day: "numeric",
  });
}

export function formatShortDate(dateStr: string): string {
  const date = new Date(dateStr + "T12:00:00");
  return date.toLocaleDateString("en-US", {
    weekday: "short",
    month: "short",
    day: "numeric",
  });
}
