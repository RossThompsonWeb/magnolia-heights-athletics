import Image from "next/image";
import { featuredAthlete } from "@/data/athletes";
import { Button } from "./Button";
import { SectionTitle } from "./SectionTitle";

export function AthleteSpotlight() {
  return (
    <section className="bg-navy py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionTitle title="Athlete Spotlight" light />

        <div className="grid items-center gap-10 lg:grid-cols-2">
          <div className="relative aspect-[4/5] overflow-hidden rounded-lg">
            <Image
              src={featuredAthlete.image}
              alt={`${featuredAthlete.name} - ${featuredAthlete.sport}`}
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-navy/60 to-transparent" />
          </div>

          <div>
            <span className="text-sm font-bold uppercase tracking-widest text-crimson">
              {featuredAthlete.sport} · {featuredAthlete.grade}
            </span>
            <h3 className="mt-2 font-display text-4xl font-bold uppercase text-white">
              {featuredAthlete.name}
            </h3>
            <p className="mt-4 text-lg text-white/80">{featuredAthlete.bio}</p>

            <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-4">
              {featuredAthlete.stats.map((stat) => (
                <div
                  key={stat.label}
                  className="rounded-lg bg-white/10 p-4 text-center backdrop-blur-sm"
                >
                  <p className="font-display text-2xl font-bold text-white">
                    {stat.value}
                  </p>
                  <p className="mt-1 text-xs uppercase tracking-wide text-white/60">
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-8">
              <Button href="/contact">Nominate an Athlete</Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
