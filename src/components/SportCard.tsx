import Link from "next/link";
import Image from "next/image";
import type { Sport } from "@/data/types";

interface SportCardProps {
  sport: Sport;
  variant?: "grid" | "list";
}

export function SportCard({ sport, variant = "grid" }: SportCardProps) {
  if (variant === "list") {
    return (
      <div className="group overflow-hidden rounded-lg bg-white shadow-md transition-all hover:shadow-xl">
        <div className="flex flex-col sm:flex-row">
          <div className="relative h-48 w-full sm:h-auto sm:w-64 shrink-0">
            <Image
              src={sport.image}
              alt={`${sport.name} team`}
              fill
              className="object-cover transition-transform duration-500 group-hover:scale-105"
              sizes="(max-width: 640px) 100vw, 256px"
            />
          </div>
          <div className="flex flex-1 flex-col justify-center p-6">
            <span className="text-xs font-bold uppercase tracking-widest text-crimson">
              {sport.season}
            </span>
            <h3 className="mt-1 font-display text-2xl font-bold uppercase text-navy">
              {sport.name}
            </h3>
            <p className="mt-2 text-sm text-gray-dark">
              Head Coach: {sport.headCoach}
            </p>
            <Link
              href={`/teams/${sport.slug}`}
              className="mt-4 inline-flex w-fit items-center rounded-md bg-crimson px-5 py-2 text-sm font-semibold uppercase tracking-wide text-white transition-colors hover:bg-crimson-dark"
            >
              View Team
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <Link
      href={`/teams/${sport.slug}`}
      className="group relative block overflow-hidden rounded-lg shadow-md"
    >
      <div className="relative aspect-[4/5]">
        <Image
          src={sport.image}
          alt={`${sport.name} team`}
          fill
          className="object-cover transition-transform duration-500 group-hover:scale-110"
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-navy via-navy/40 to-transparent opacity-90 transition-opacity group-hover:opacity-95" />
        <div className="absolute inset-x-0 bottom-0 p-5">
          <span className="rounded bg-crimson px-2 py-0.5 text-xs font-bold uppercase text-white">
            {sport.season}
          </span>
          <h3 className="mt-2 font-display text-xl font-bold uppercase text-white">
            {sport.name}
          </h3>
          <span className="mt-3 inline-block text-sm font-semibold uppercase tracking-wide text-white/80 transition-colors group-hover:text-crimson">
            View Team →
          </span>
        </div>
      </div>
    </Link>
  );
}
