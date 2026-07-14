import { ExternalLink } from "lucide-react";
import { PageLayout } from "@/components/PageLayout";
import { Button } from "@/components/Button";
import { SectionTitle } from "@/components/SectionTitle";
import {
  hallOfFameGroups,
  hallOfFameIntro,
  hallOfFameNominationUrl,
} from "@/data/hall-of-fame";

export const metadata = {
  title: "Athletic Hall of Fame",
  description:
    "Members of the Magnolia Heights School Athletic Hall of Fame and Lifetime Achievement Award recipients.",
};

const years = [...new Set(hallOfFameGroups.map((g) => g.year))].sort(
  (a, b) => b - a
);

export default function HallOfFamePage() {
  return (
    <PageLayout>
      <section className="bg-navy py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="text-sm font-semibold uppercase tracking-widest text-crimson">
            Athletics
          </p>
          <h1 className="mt-2 font-display text-4xl font-bold uppercase text-white md:text-5xl">
            MHS Athletic Hall of Fame
          </h1>
          <p className="mt-5 max-w-3xl text-lg text-white/85">{hallOfFameIntro}</p>
          <div className="mt-8">
            <Button href={hallOfFameNominationUrl}>
              Nomination Form
              <ExternalLink className="ml-2 h-4 w-4" aria-hidden="true" />
            </Button>
          </div>
        </div>
      </section>

      <section className="border-b border-gray-200 bg-white py-10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col items-start justify-between gap-4 rounded-xl bg-gray-light p-6 sm:flex-row sm:items-center">
            <div>
              <h2 className="font-display text-xl font-bold uppercase text-navy">
                Nominate a Candidate
              </h2>
              <p className="mt-1 text-sm text-gray-dark">
                Know an alumni, coach, or contributor who belongs in the Hall of
                Fame? Submit a nomination using the official form.
              </p>
            </div>
            <Button href={hallOfFameNominationUrl} className="shrink-0">
              Download Form
              <ExternalLink className="ml-2 h-4 w-4" aria-hidden="true" />
            </Button>
          </div>
        </div>
      </section>

      <section className="py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionTitle
            title="Members of the Magnolia Heights School Athletic Hall of Fame"
            subtitle="Honoring excellence across generations of Chiefs athletics."
          />

          <div className="space-y-12">
            {years.map((year) => {
              const groups = hallOfFameGroups.filter((g) => g.year === year);
              return (
                <div key={year} id={`year-${year}`}>
                  <div className="mb-6 flex items-center gap-4">
                    <h2 className="font-display text-3xl font-bold text-navy">
                      {year}
                    </h2>
                    <div className="h-px flex-1 bg-gray-medium" />
                  </div>

                  <div className="grid gap-8 lg:grid-cols-2">
                    {groups.map((group) => (
                      <div
                        key={`${group.year}-${group.category}`}
                        className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm"
                      >
                        <h3 className="font-display text-lg font-bold uppercase tracking-wide text-crimson">
                          {year} {group.category}
                        </h3>
                        <ul className="mt-4 space-y-3">
                          {group.honorees.map((honoree) => (
                            <li
                              key={`${honoree.name}-${honoree.detail}`}
                              className="border-b border-gray-100 pb-3 last:border-0 last:pb-0"
                            >
                              <p className="font-semibold text-navy">
                                {honoree.name}
                              </p>
                              {honoree.detail && (
                                <p className="text-sm text-gray-dark">
                                  {honoree.detail}
                                </p>
                              )}
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="bg-navy py-14">
        <div className="mx-auto max-w-3xl px-4 text-center sm:px-6 lg:px-8">
          <h2 className="font-display text-3xl font-bold uppercase text-white">
            Help Us Honor Chiefs Greatness
          </h2>
          <p className="mt-3 text-white/80">
            Submit a nomination and help recognize alumni, coaches, and
            contributors who shaped Magnolia Heights Athletics.
          </p>
          <Button href={hallOfFameNominationUrl} className="mt-6">
            Open Nomination Form
            <ExternalLink className="ml-2 h-4 w-4" aria-hidden="true" />
          </Button>
        </div>
      </section>
    </PageLayout>
  );
}
