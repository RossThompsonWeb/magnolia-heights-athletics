import { PageLayout } from "@/components/PageLayout";
import { Button } from "@/components/Button";
import { getUpcomingEvents, formatEventDate } from "@/data/schedules";

export const metadata = {
  title: "Tickets",
  description: "Purchase tickets for Magnolia Heights Chiefs athletic events.",
};

export default function TicketsPage() {
  const upcoming = getUpcomingEvents().slice(0, 6);

  return (
    <PageLayout>
      <section className="bg-navy py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h1 className="font-display text-4xl font-bold uppercase text-white md:text-5xl">
            Game Day Tickets
          </h1>
          <p className="mt-4 max-w-2xl text-lg text-white/80">
            Support the Chiefs at home. Tickets available at the gate or through
            our athletic department.
          </p>
        </div>
      </section>

      <section className="py-16">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <div className="mb-8 rounded-lg bg-gray-light p-6 text-center">
            <p className="font-display text-2xl font-bold text-navy">
              General Admission
            </p>
            <p className="mt-2 text-4xl font-bold text-crimson">$8</p>
            <p className="mt-2 text-sm text-gray-dark">
              Students · Seniors · Children pricing available at gate
            </p>
          </div>

          <h2 className="mb-6 font-display text-2xl font-bold uppercase text-navy">
            Upcoming Home Events
          </h2>
          <div className="space-y-4">
            {upcoming
              .filter((e) => e.homeAway === "Home")
              .map((event) => (
                <div
                  key={event.id}
                  className="flex flex-col justify-between gap-4 rounded-lg border border-gray-200 bg-white p-5 sm:flex-row sm:items-center"
                >
                  <div>
                    <p className="text-xs font-bold uppercase tracking-widest text-crimson">
                      {event.sport}
                    </p>
                    <p className="font-display text-lg font-bold text-navy">
                      vs. {event.opponent}
                    </p>
                    <p className="text-sm text-gray-dark">
                      {formatEventDate(event.date)} · {event.time}
                    </p>
                    <p className="text-sm text-gray-dark">{event.location}</p>
                  </div>
                  <Button href="/contact">Get Tickets</Button>
                </div>
              ))}
          </div>

          <div className="mt-10 text-center">
            <p className="text-gray-dark">
              For group tickets or season passes, contact the athletic department.
            </p>
            <Button href="/contact" className="mt-4">
              Contact Athletics
            </Button>
          </div>
        </div>
      </section>
    </PageLayout>
  );
}
