"use client";

import { useState } from "react";
import {
  getUpcomingEvents,
  getResults,
} from "@/data/schedules";
import { SectionTitle } from "./SectionTitle";
import { ScheduleCard } from "./ScheduleCard";
import { Button } from "./Button";

export function ScheduleSection() {
  const [tab, setTab] = useState<"upcoming" | "results">("upcoming");
  const events =
    tab === "upcoming" ? getUpcomingEvents().slice(0, 4) : getResults().slice(0, 4);

  return (
    <section className="bg-gray-light py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionTitle
          title="Schedule & Results"
          subtitle="Follow the Chiefs all season long."
        />

        <div className="mb-8 flex gap-2">
          {(["upcoming", "results"] as const).map((t) => (
            <button
              key={t}
              type="button"
              onClick={() => setTab(t)}
              className={`rounded-md px-5 py-2.5 text-sm font-bold uppercase tracking-wide transition-colors ${
                tab === t
                  ? "bg-navy text-white"
                  : "bg-white text-navy hover:bg-navy/5"
              }`}
            >
              {t === "upcoming" ? "Upcoming" : "Results"}
            </button>
          ))}
        </div>

        <div className="space-y-4">
          {events.map((event) => (
            <ScheduleCard
              key={event.id}
              event={event}
              showResult={tab === "results"}
            />
          ))}
        </div>

        <div className="mt-8 text-center">
          <Button href="/schedules">View Full Calendar</Button>
        </div>
      </div>
    </section>
  );
}
