import { ExternalLink } from "lucide-react";
import { PageLayout } from "@/components/PageLayout";
import { Button } from "@/components/Button";
import { siteConfig } from "@/data/site";
import { getUpcomingEvents, formatEventDate } from "@/data/schedules";

export const metadata = {
  title: "Tickets",
  description:
    "Purchase tickets for Magnolia Heights Chiefs athletic events through Hudl Fan.",
};

export default function TicketsPage() {
  const upcoming = getUpcomingEvents()
    .filter((e) => e.homeAway === "Home")
    .slice(0, 6);

  return (
    <PageLayout>
      <section className="bg-navy py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h1 className="font-display text-4xl font-bold uppercase text-white md:text-5xl">
            Game Day Tickets
          </h1>
          <p className="mt-4 max-w-2xl text-lg text-white/80">
            Purchase tickets online through Hudl Fan for Magnolia Heights Chiefs
            home events. Tickets may also be available at the gate.
          </p>
          <div className="mt-8">
            <Button href={siteConfig.ticketsUrl}>
              Buy Tickets on Hudl Fan
              <ExternalLink className="ml-2 h-4 w-4" aria-hidden="true" />
            </Button>
          </div>
        </div>
      </section>

      <section className="py-16">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <div className="mb-10 rounded-lg border border-gray-200 bg-white p-6 shadow-sm md:p-8">
            <p className="text-xs font-bold uppercase tracking-widest text-crimson">
              Official Ticket Platform
            </p>
            <h2 className="mt-2 font-display text-2xl font-bold uppercase text-navy">
              Buy Tickets Online
            </h2>
            <p className="mt-3 text-gray-dark">
              All event tickets are sold through{" "}
              <a
                href={siteConfig.ticketsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-crimson underline-offset-2 hover:underline"
              >
                Hudl Fan
              </a>
              . Select Magnolia Heights High School, choose your event, and
              complete checkout securely.
            </p>
            <Button href={siteConfig.ticketsUrl} className="mt-6">
              Open Hudl Fan Tickets
              <ExternalLink className="ml-2 h-4 w-4" aria-hidden="true" />
            </Button>
          </div>

          <div className="mb-8 rounded-lg bg-gray-light p-6 text-center">
            <p className="font-display text-2xl font-bold text-navy">
              General Admission
            </p>
            <p className="mt-2 text-4xl font-bold text-crimson">$8</p>
            <p className="mt-2 text-sm text-gray-dark">
              Pricing may vary by event. Students, seniors, and children pricing
              available where offered.
            </p>
          </div>

          <h2 className="mb-6 font-display text-2xl font-bold uppercase text-navy">
            Upcoming Home Events
          </h2>
          <div className="space-y-4">
            {upcoming.length > 0 ? (
              upcoming.map((event) => (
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
                  <Button href={siteConfig.ticketsUrl}>
                    Get Tickets
                    <ExternalLink className="ml-2 h-4 w-4" aria-hidden="true" />
                  </Button>
                </div>
              ))
            ) : (
              <p className="rounded-lg border border-gray-200 bg-white p-6 text-center text-gray-dark">
                No upcoming home events listed yet. Check Hudl Fan for the full
                ticket inventory.
              </p>
            )}
          </div>

          <div className="mt-10 text-center">
            <p className="text-gray-dark">
              For group tickets or season passes, contact the athletic
              department.
            </p>
            <div className="mt-4 flex flex-wrap justify-center gap-3">
              <Button href={siteConfig.ticketsUrl}>Buy Tickets</Button>
              <Button href="/contact" variant="secondary">
                Contact Athletics
              </Button>
            </div>
          </div>
        </div>
      </section>
    </PageLayout>
  );
}
