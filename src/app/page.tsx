import { PageLayout } from "@/components/PageLayout";
import { Hero } from "@/components/Hero";
import { QuickLinks } from "@/components/QuickLinks";
import { ScheduleSection } from "@/components/ScheduleSection";
import { SportCard } from "@/components/SportCard";
import { NewsCard } from "@/components/NewsCard";
import { AthleteSpotlight } from "@/components/AthleteSpotlight";
import { CoachCard } from "@/components/CoachCard";
import { FacilityCard } from "@/components/FacilityCard";
import { SectionTitle } from "@/components/SectionTitle";
import { SponsorGrid } from "@/components/SponsorGrid";
import { Button } from "@/components/Button";
import { sports } from "@/data/sports";
import { newsArticles } from "@/data/news";
import { getFeaturedCoaches } from "@/data/coaches";
import { facilities } from "@/data/facilities";
import { sponsors } from "@/data/sponsors";

export default function HomePage() {
  const featured = newsArticles.find((a) => a.featured);
  const otherNews = newsArticles.filter((a) => !a.featured).slice(0, 3);
  const homeFacilities = facilities.slice(0, 5);

  return (
    <PageLayout>
      <Hero />
      <QuickLinks />

      <ScheduleSection />

      <section className="py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionTitle
            title="Our Sports"
            subtitle="Twelve championship programs. One Chiefs family."
          />
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {sports.map((sport) => (
              <SportCard key={sport.id} sport={sport} />
            ))}
          </div>
        </div>
      </section>

      <section className="bg-gray-light py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-10 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
            <SectionTitle title="Latest News" />
            <Button href="/news" variant="secondary">
              All News
            </Button>
          </div>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {featured && <NewsCard article={featured} featured />}
            {otherNews.map((article) => (
              <NewsCard key={article.id} article={article} />
            ))}
          </div>
        </div>
      </section>

      <AthleteSpotlight />

      <section className="py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionTitle
            title="Meet Our Coaches"
            subtitle="Dedicated leaders shaping the next generation of Chiefs."
          />
          <div className="grid gap-6 md:grid-cols-3">
            {getFeaturedCoaches().map((coach) => (
              <CoachCard key={coach.id} coach={coach} />
            ))}
          </div>
          <div className="mt-8 text-center">
            <Button href="/coaches" variant="secondary">
              View All Coaches
            </Button>
          </div>
        </div>
      </section>

      <section className="bg-gray-light py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionTitle
            title="Home of the Chiefs"
            subtitle="World-class facilities supporting championship athletics."
          />
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {homeFacilities.map((facility) => (
              <FacilityCard key={facility.id} facility={facility} />
            ))}
          </div>
          <div className="mt-8 text-center">
            <Button href="/facilities" variant="secondary">
              View All Facilities
            </Button>
          </div>
        </div>
      </section>

      <section className="py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionTitle
            title="Support Magnolia Heights Athletics"
            subtitle="Partner with Magnolia Heights Athletics and help create meaningful experiences for our student-athletes, coaches, families, and fans."
            align="center"
          />
          <SponsorGrid sponsors={sponsors} />
          <div className="mt-10 flex flex-wrap justify-center gap-4">
            <Button href="/boosters">View Partnership Levels</Button>
            <Button href="/boosters#partnership-form" variant="secondary">
              Sign Up Now
            </Button>
          </div>
        </div>
      </section>
    </PageLayout>
  );
}
