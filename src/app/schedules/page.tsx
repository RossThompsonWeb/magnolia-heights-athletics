"use client";

import { useState, useMemo } from "react";
import { PageLayout } from "@/components/PageLayout";
import { ScheduleCard } from "@/components/ScheduleCard";
import { SectionTitle } from "@/components/SectionTitle";
import { getUpcomingEvents, getResults } from "@/data/schedules";
import { sports } from "@/data/sports";
import { Calendar, List } from "lucide-react";

export default function SchedulesPage() {
  const [tab, setTab] = useState<"upcoming" | "results">("upcoming");
  const [sportFilter, setSportFilter] = useState("All");
  const [homeAwayFilter, setHomeAwayFilter] = useState("All");
  const [viewMode, setViewMode] = useState<"list" | "calendar">("list");

  const baseEvents = tab === "upcoming" ? getUpcomingEvents() : getResults();

  const filtered = useMemo(() => {
    return baseEvents.filter((e) => {
      if (sportFilter !== "All" && e.sportSlug !== sportFilter) return false;
      if (homeAwayFilter !== "All" && e.homeAway !== homeAwayFilter)
        return false;
      return true;
    });
  }, [baseEvents, sportFilter, homeAwayFilter]);

  const groupedByDate = useMemo(() => {
    const groups: Record<string, typeof filtered> = {};
    filtered.forEach((e) => {
      if (!groups[e.date]) groups[e.date] = [];
      groups[e.date].push(e);
    });
    return groups;
  }, [filtered]);

  return (
    <PageLayout>
      <section className="bg-navy py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h1 className="font-display text-4xl font-bold uppercase text-white md:text-5xl">
            Athletics Schedule
          </h1>
          <p className="mt-4 max-w-2xl text-lg text-white/80">
            Full schedule and results for all Magnolia Heights Chiefs sports.
          </p>
        </div>
      </section>

      <section className="py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-8 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <div className="flex flex-wrap gap-2">
              {(["upcoming", "results"] as const).map((t) => (
                <button
                  key={t}
                  type="button"
                  onClick={() => setTab(t)}
                  className={`rounded-md px-5 py-2.5 text-sm font-bold uppercase tracking-wide transition-colors ${
                    tab === t
                      ? "bg-navy text-white"
                      : "bg-gray-light text-navy hover:bg-gray-medium"
                  }`}
                >
                  {t === "upcoming" ? "Upcoming" : "Results"}
                </button>
              ))}
            </div>

            <div className="flex gap-2">
              <button
                type="button"
                onClick={() => setViewMode("list")}
                className={`flex items-center gap-2 rounded-md px-4 py-2 text-sm font-medium ${
                  viewMode === "list"
                    ? "bg-crimson text-white"
                    : "bg-gray-light text-navy"
                }`}
                aria-label="List view"
              >
                <List className="h-4 w-4" /> List
              </button>
              <button
                type="button"
                onClick={() => setViewMode("calendar")}
                className={`flex items-center gap-2 rounded-md px-4 py-2 text-sm font-medium ${
                  viewMode === "calendar"
                    ? "bg-crimson text-white"
                    : "bg-gray-light text-navy"
                }`}
                aria-label="Calendar view"
              >
                <Calendar className="h-4 w-4" /> Calendar
              </button>
            </div>
          </div>

          <div className="mb-8 flex flex-col gap-4 sm:flex-row">
            <div>
              <label htmlFor="sport-filter" className="mb-1 block text-sm font-medium text-navy">
                Sport
              </label>
              <select
                id="sport-filter"
                value={sportFilter}
                onChange={(e) => setSportFilter(e.target.value)}
                className="rounded-md border border-gray-200 bg-white px-4 py-2.5 text-sm text-navy"
              >
                <option value="All">All Sports</option>
                {sports.map((s) => (
                  <option key={s.id} value={s.slug}>
                    {s.name}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label htmlFor="homeaway-filter" className="mb-1 block text-sm font-medium text-navy">
                Home / Away
              </label>
              <select
                id="homeaway-filter"
                value={homeAwayFilter}
                onChange={(e) => setHomeAwayFilter(e.target.value)}
                className="rounded-md border border-gray-200 bg-white px-4 py-2.5 text-sm text-navy"
              >
                <option value="All">All</option>
                <option value="Home">Home</option>
                <option value="Away">Away</option>
                <option value="Neutral">Neutral</option>
              </select>
            </div>
          </div>

          {viewMode === "list" ? (
            <div className="space-y-4">
              {filtered.length > 0 ? (
                filtered.map((event) => (
                  <ScheduleCard
                    key={event.id}
                    event={event}
                    showResult={tab === "results"}
                  />
                ))
              ) : (
                <p className="py-12 text-center text-gray-dark">
                  No events match your filters.
                </p>
              )}
            </div>
          ) : (
            <div className="space-y-8">
              {Object.entries(groupedByDate).map(([date, events]) => (
                <div key={date}>
                  <h3 className="mb-4 font-display text-xl font-bold uppercase text-navy">
                    {new Date(date + "T12:00:00").toLocaleDateString("en-US", {
                      weekday: "long",
                      month: "long",
                      day: "numeric",
                      year: "numeric",
                    })}
                  </h3>
                  <div className="space-y-3">
                    {events.map((event) => (
                      <ScheduleCard
                        key={event.id}
                        event={event}
                        showResult={tab === "results"}
                      />
                    ))}
                  </div>
                </div>
              ))}
              {Object.keys(groupedByDate).length === 0 && (
                <p className="py-12 text-center text-gray-dark">
                  No events match your filters.
                </p>
              )}
            </div>
          )}
        </div>
      </section>
    </PageLayout>
  );
}
