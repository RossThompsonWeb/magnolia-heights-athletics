export type HallOfFameCategory =
  | "Athletic Hall of Fame Inductees"
  | "Lifetime Achievement Recipients"
  | "Lifetime Achievement Award";

export interface HallOfFameHonoree {
  name: string;
  detail: string;
}

export interface HallOfFameYearGroup {
  year: number;
  category: HallOfFameCategory;
  honorees: HallOfFameHonoree[];
}

export const hallOfFameIntro =
  "The Magnolia Heights Athletic Hall of Fame was established by the MHS Board of Directors. The intentions of the Athletic Hall of Fame are to recognize and honor members of the MHS family who have made significant contributions in athletics. All alumni are eligible. The Board of Directors plan to hold an induction ceremony to honor the Athletic Hall of Fame inductees later this year.";

export const hallOfFameNominationUrl =
  "https://4.files.edl.io/a914/06/04/26/164847-f4658d8c-ac98-48a1-a058-ab7450b47c69.pdf";

export const hallOfFameGroups: HallOfFameYearGroup[] = [
  {
    year: 2025,
    category: "Athletic Hall of Fame Inductees",
    honorees: [
      { name: "Cindy Broome Bolton", detail: "Posthumously (Class of 1985)" },
      { name: "Jason Gibert", detail: "Class of 1994" },
      { name: "Cameron Lawrence", detail: "Class of 2009" },
      { name: "Kyle McLeod", detail: "Class of 1999" },
      { name: "Darrell Tucker", detail: "Coach 1981-89" },
    ],
  },
  {
    year: 2025,
    category: "Lifetime Achievement Award",
    honorees: [
      {
        name: "Jerry Johnston",
        detail: "Posthumously (Board of Directors 1981-93)",
      },
    ],
  },
  {
    year: 2024,
    category: "Athletic Hall of Fame Inductees",
    honorees: [
      { name: "Chris McMinn", detail: "Coach 2004-Present" },
      { name: "Lynn Presley", detail: "Class of 1977" },
      { name: "John David Weeks", detail: "Class of 1988" },
      { name: "Gary Wilkerson", detail: "Class of 1975" },
      { name: "Blair Wilroy", detail: "Class of 1989" },
    ],
  },
  {
    year: 2024,
    category: "Lifetime Achievement Recipients",
    honorees: [{ name: "Frank Canada", detail: "Posthumously" }],
  },
  {
    year: 2023,
    category: "Athletic Hall of Fame Inductees",
    honorees: [
      { name: "Jim Beavers", detail: "Class of 1988" },
      { name: "Bobby Ferguson", detail: "Class of 1979" },
      { name: "Bridgett Goodnight", detail: "Class of 1992" },
      { name: "Rick Johnston", detail: "Class of 1984" },
      { name: "Cliff Young", detail: "Class of 1983 / Coach" },
    ],
  },
  {
    year: 2023,
    category: "Lifetime Achievement Recipients",
    honorees: [{ name: "Dr. Marvin Lishman", detail: "" }],
  },
  {
    year: 2022,
    category: "Athletic Hall of Fame Inductees",
    honorees: [
      { name: "David Baxter", detail: "Class of 1984" },
      { name: "Chuck Jackson", detail: "Class of 1991" },
      { name: "Marcia Kidder", detail: "Class of 1974" },
      { name: "James Patterson", detail: "Coach and Administrator" },
      { name: "Vance Veazey", detail: "Class of 1983" },
    ],
  },
  {
    year: 2022,
    category: "Lifetime Achievement Recipients",
    honorees: [{ name: "Dr. Mark Slocum", detail: "Posthumously" }],
  },
  {
    year: 2021,
    category: "Athletic Hall of Fame Inductees",
    honorees: [
      { name: "Russ Sneed", detail: "Class of 2005" },
      { name: "Bubba Sowell", detail: "Class of 1984" },
      { name: "Shannon Adams", detail: "Class of 1984" },
      { name: "Robert Pool", detail: "Coach" },
      { name: "Hank Shows", detail: "Coach and Administrator" },
    ],
  },
  {
    year: 2021,
    category: "Lifetime Achievement Recipients",
    honorees: [
      { name: "Judy Weeks", detail: "Posthumously" },
      { name: "Dr. Mac Adams", detail: "" },
    ],
  },
  {
    year: 2020,
    category: "Athletic Hall of Fame Inductees",
    honorees: [
      { name: "Steve Hale", detail: "Class of 1972" },
      { name: "Walt McKellar", detail: "Class of 1985" },
      { name: "Jennifer Brewer", detail: "Class of 1991" },
      { name: "Russ Shows", detail: "Class of 1988" },
      { name: "Jamie Howell", detail: "Coach / Former Head of School" },
    ],
  },
  {
    year: 2020,
    category: "Lifetime Achievement Recipients",
    honorees: [
      { name: "Nat G. Troutt", detail: "Posthumously" },
      { name: "Jim Cahill", detail: "" },
    ],
  },
];
