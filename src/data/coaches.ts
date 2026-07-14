import { images } from "./images";
import type { Coach } from "./types";

export const coaches: Coach[] = [
  {
    id: "1",
    name: "Coach Name",
    role: "Head Football Coach",
    sport: "Football",
    email: "football@magnoliaheights.com",
    image: images.coach,
  },
  {
    id: "2",
    name: "Coach Name",
    role: "Athletic Director",
    email: "athletics@magnoliaheights.com",
    image: images.coach,
  },
  {
    id: "3",
    name: "Coach Name",
    role: "Head Basketball Coach",
    sport: "Boys Basketball",
    email: "basketball@magnoliaheights.com",
    image: images.coach,
  },
];

export function getCoachForSport(sportName: string): Coach | undefined {
  return coaches.find(
    (c) =>
      c.sport?.toLowerCase() === sportName.toLowerCase() ||
      c.role.toLowerCase().includes(sportName.toLowerCase())
  );
}
