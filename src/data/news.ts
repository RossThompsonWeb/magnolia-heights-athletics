import { images } from "./images";
import type { NewsArticle } from "./types";

export const newsArticles: NewsArticle[] = [
  {
    id: "1",
    slug: "chiefs-prepare-2026-football-season",
    title: "Chiefs Prepare for 2026 Football Season",
    excerpt:
      "The Magnolia Heights football program is gearing up for an exciting 2026 season with strong leadership and dedicated student-athletes ready to compete.",
    category: "Football",
    date: "2026-07-01",
    image: images.news1,
    featured: true,
  },
  {
    id: "2",
    slug: "volleyball-announces-fall-schedule",
    title: "Volleyball Announces Fall Schedule",
    excerpt:
      "The Lady Chiefs volleyball team has released their complete fall schedule. Fans can follow every match throughout the season.",
    category: "Volleyball",
    date: "2026-06-28",
    image: images.news2,
  },
  {
    id: "3",
    slug: "academic-excellence-recognition",
    title: "Magnolia Heights Athletes Recognized for Academic Excellence",
    excerpt:
      "Student-athletes across multiple sports have been honored for maintaining outstanding academic performance while competing at the highest level.",
    category: "School News",
    date: "2026-06-20",
    image: images.news3,
  },
  {
    id: "4",
    slug: "booster-club-sponsorship",
    title: "Booster Club Announces New Sponsorship Opportunities",
    excerpt:
      "Partner with Magnolia Heights Athletics and help support our student-athletes, teams, and facilities through new sponsorship levels.",
    category: "Booster Club",
    date: "2026-06-15",
    image: images.news4,
  },
  {
    id: "5",
    slug: "basketball-offseason-training",
    title: "Basketball Programs Begin Offseason Training",
    excerpt:
      "Both boys and girls basketball teams have started offseason workouts, building skills and team chemistry ahead of the winter season.",
    category: "Basketball",
    date: "2026-06-10",
    image: images.boysBasketball,
  },
  {
    id: "6",
    slug: "baseball-spring-recap",
    title: "Baseball Program Reflects on Strong Spring Campaign",
    excerpt:
      "The Chiefs baseball team looks back on a competitive spring season and sets goals for continued success in 2027.",
    category: "Baseball",
    date: "2026-05-28",
    image: images.baseball,
  },
];

export const newsCategories = [
  "All",
  "Football",
  "Basketball",
  "Baseball",
  "Softball",
  "Volleyball",
  "School News",
  "Athlete Spotlight",
  "Booster Club",
];

export function formatNewsDate(dateStr: string): string {
  const date = new Date(dateStr + "T12:00:00");
  return date.toLocaleDateString("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
  });
}
