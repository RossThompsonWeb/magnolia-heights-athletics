import { notFound } from "next/navigation";
import Image from "next/image";
import { PageLayout } from "@/components/PageLayout";
import { SectionTitle } from "@/components/SectionTitle";
import { NewsCard } from "@/components/NewsCard";
import { Button } from "@/components/Button";
import { getSportBySlug, sports } from "@/data/sports";
import { scheduleEvents, formatShortDate } from "@/data/schedules";
import { getRosterForSport } from "@/data/rosters";
import { newsArticles } from "@/data/news";
import { getCoachForSport } from "@/data/coaches";

export function generateStaticParams() {
  return sports.map((sport) => ({ slug: sport.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const sport = getSportBySlug(slug);
  if (!sport) return { title: "Team Not Found" };
  return {
    title: `Varsity ${sport.name}`,
    description: `Official ${sport.name} page for Magnolia Heights School Athletics.`,
  };
}

export default async function TeamPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const sport = getSportBySlug(slug);
  if (!sport) notFound();

  const roster = getRosterForSport(slug);
  const teamSchedule = scheduleEvents
    .filter((e) => e.sportSlug === slug)
    .slice(0, 8);
  const teamNews = newsArticles
    .filter(
      (a) =>
        a.category.toLowerCase().includes(sport.name.split(" ")[0].toLowerCase()) ||
        a.category === "School News"
    )
    .slice(0, 3);
  const coach = getCoachForSport(sport.name) ?? {
    name: sport.headCoach,
    role: `Head ${sport.name} Coach`,
    email: "athletics@magnoliaheights.com",
  };

  return (
    <PageLayout>
      <section className="relative min-h-[50vh] overflow-hidden">
        <Image
          src={sport.image}
          alt={`${sport.name} team`}
          fill
          className="object-cover"
          priority
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-navy/95 to-navy/60" />
        <div className="relative mx-auto flex min-h-[50vh] max-w-7xl flex-col justify-end px-4 pb-12 pt-24 sm:px-6 lg:px-8">
          <span className="text-sm font-bold uppercase tracking-widest text-crimson">
            {sport.season} Season
          </span>
          <h1 className="font-display text-5xl font-bold uppercase text-white md:text-6xl">
            Varsity {sport.name}
          </h1>
          {sport.record && (
            <p className="mt-2 text-xl text-white/80">
              Season Record: {sport.record}
            </p>
          )}
        </div>
      </section>

      <section className="border-b border-gray-200 bg-white py-8">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-6 px-4 sm:flex-row sm:items-center sm:px-6 lg:px-8">
          <div>
            <p className="text-sm font-bold uppercase text-crimson">Head Coach</p>
            <p className="font-display text-2xl font-bold text-navy">
              {coach.name}
            </p>
            <p className="text-gray-dark">{coach.role}</p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Button href="/schedules">Download Schedule</Button>
            <Button
              href={`mailto:${coach.email}`}
              variant="secondary"
            >
              Contact Coach
            </Button>
          </div>
        </div>
      </section>

      <section className="py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionTitle title="Schedule" />
          <div className="overflow-x-auto rounded-lg border border-gray-200">
            <table className="w-full min-w-[600px] text-left text-sm">
              <thead className="bg-navy text-white">
                <tr>
                  <th className="px-4 py-3 font-semibold uppercase tracking-wide">
                    Date
                  </th>
                  <th className="px-4 py-3 font-semibold uppercase tracking-wide">
                    Opponent
                  </th>
                  <th className="px-4 py-3 font-semibold uppercase tracking-wide">
                    Location
                  </th>
                  <th className="px-4 py-3 font-semibold uppercase tracking-wide">
                    Time
                  </th>
                  <th className="px-4 py-3 font-semibold uppercase tracking-wide">
                    Result
                  </th>
                </tr>
              </thead>
              <tbody>
                {teamSchedule.length > 0 ? (
                  teamSchedule.map((event) => (
                    <tr
                      key={event.id}
                      className="border-t border-gray-200 even:bg-gray-light"
                    >
                      <td className="px-4 py-3">{formatShortDate(event.date)}</td>
                      <td className="px-4 py-3 font-medium">
                        {event.opponent}
                      </td>
                      <td className="px-4 py-3">{event.location}</td>
                      <td className="px-4 py-3">{event.time}</td>
                      <td className="px-4 py-3 font-semibold text-crimson">
                        {event.result ?? "—"}
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan={5} className="px-4 py-8 text-center text-gray-dark">
                      Schedule coming soon.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section className="bg-gray-light py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionTitle title="Roster" />
          <div className="overflow-x-auto rounded-lg border border-gray-200 bg-white">
            <table className="w-full min-w-[500px] text-left text-sm">
              <thead className="bg-navy text-white">
                <tr>
                  <th className="px-4 py-3 font-semibold uppercase tracking-wide">
                    #
                  </th>
                  <th className="px-4 py-3 font-semibold uppercase tracking-wide">
                    Name
                  </th>
                  <th className="px-4 py-3 font-semibold uppercase tracking-wide">
                    Grade
                  </th>
                  <th className="px-4 py-3 font-semibold uppercase tracking-wide">
                    Position
                  </th>
                </tr>
              </thead>
              <tbody>
                {roster.map((player) => (
                  <tr
                    key={player.number + player.name}
                    className="border-t border-gray-200 even:bg-gray-light"
                  >
                    <td className="px-4 py-3 font-bold text-crimson">
                      {player.number}
                    </td>
                    <td className="px-4 py-3 font-medium">{player.name}</td>
                    <td className="px-4 py-3">{player.grade}</td>
                    <td className="px-4 py-3">{player.position}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {teamNews.length > 0 && (
        <section className="py-16">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <SectionTitle title="Team News" />
            <div className="grid gap-6 md:grid-cols-3">
              {teamNews.map((article) => (
                <NewsCard key={article.id} article={article} />
              ))}
            </div>
          </div>
        </section>
      )}

      <section className="bg-navy py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionTitle title="Team Photos" light />
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {[sport.image, sport.image, sport.image, sport.image].map(
              (img, i) => (
                <div
                  key={i}
                  className="relative aspect-[4/3] overflow-hidden rounded-lg"
                >
                  <Image
                    src={img}
                    alt={`${sport.name} photo ${i + 1}`}
                    fill
                    className="object-cover"
                    sizes="(max-width: 768px) 50vw, 25vw"
                  />
                </div>
              )
            )}
          </div>
        </div>
      </section>
    </PageLayout>
  );
}
