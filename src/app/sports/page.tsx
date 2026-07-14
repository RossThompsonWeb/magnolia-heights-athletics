"use client";

import { useState } from "react";
import { PageLayout } from "@/components/PageLayout";
import { SportCard } from "@/components/SportCard";
import { SectionTitle } from "@/components/SectionTitle";
import { sports } from "@/data/sports";
import type { Season } from "@/data/types";

const filters: (Season | "All")[] = ["All", "Fall", "Winter", "Spring"];

export default function SportsPage() {
  const [filter, setFilter] = useState<Season | "All">("All");

  const filtered =
    filter === "All"
      ? sports
      : sports.filter(
          (s) => s.season === filter || s.season === "Year-Round"
        );

  return (
    <PageLayout>
      <section className="bg-navy py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h1 className="font-display text-4xl font-bold uppercase text-white md:text-5xl">
            Our Sports
          </h1>
          <p className="mt-4 max-w-2xl text-lg text-white/80">
            Explore all Magnolia Heights Chiefs athletic programs, rosters, and
            schedules.
          </p>
        </div>
      </section>

      <section className="py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-8 flex flex-wrap gap-2">
            {filters.map((f) => (
              <button
                key={f}
                type="button"
                onClick={() => setFilter(f)}
                className={`rounded-md px-5 py-2.5 text-sm font-bold uppercase tracking-wide transition-colors ${
                  filter === f
                    ? "bg-crimson text-white"
                    : "bg-gray-light text-navy hover:bg-gray-medium"
                }`}
              >
                {f}
              </button>
            ))}
          </div>

          <div className="space-y-6">
            {filtered.map((sport) => (
              <SportCard key={sport.id} sport={sport} variant="list" />
            ))}
          </div>
        </div>
      </section>
    </PageLayout>
  );
}
