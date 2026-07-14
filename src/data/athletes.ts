import { images } from "./images";
import type { AthleteSpotlight } from "./types";

export const featuredAthlete: AthleteSpotlight = {
  name: "Student Athlete Name",
  sport: "Basketball",
  grade: "Senior",
  bio: "A leader on and off the court, this student-athlete exemplifies the Magnolia Heights standard of excellence in competition, academics, and character.",
  image: images.athlete,
  stats: [
    { label: "Points Per Game", value: "18.5" },
    { label: "Rebounds", value: "7.2" },
    { label: "GPA", value: "3.9" },
    { label: "Leadership Award", value: "2026" },
  ],
};
