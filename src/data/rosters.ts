import type { RosterPlayer } from "./types";

export const footballRoster: RosterPlayer[] = [
  { number: "1", name: "Student Athlete Name", grade: "Senior", position: "QB" },
  { number: "7", name: "Student Athlete Name", grade: "Junior", position: "WR" },
  { number: "12", name: "Student Athlete Name", grade: "Senior", position: "RB" },
  { number: "24", name: "Student Athlete Name", grade: "Sophomore", position: "LB" },
  { number: "55", name: "Student Athlete Name", grade: "Junior", position: "OL" },
  { number: "88", name: "Student Athlete Name", grade: "Senior", position: "TE" },
];

export const rostersBySlug: Record<string, RosterPlayer[]> = {
  football: footballRoster,
  baseball: [
    { number: "3", name: "Student Athlete Name", grade: "Senior", position: "P" },
    { number: "12", name: "Student Athlete Name", grade: "Junior", position: "C" },
    { number: "22", name: "Student Athlete Name", grade: "Sophomore", position: "SS" },
  ],
  "boys-basketball": [
    { number: "5", name: "Student Athlete Name", grade: "Senior", position: "G" },
    { number: "11", name: "Student Athlete Name", grade: "Junior", position: "F" },
    { number: "23", name: "Student Athlete Name", grade: "Senior", position: "C" },
  ],
};

export function getRosterForSport(slug: string): RosterPlayer[] {
  return rostersBySlug[slug] ?? footballRoster;
}
