import Image from "next/image";
import { Mail } from "lucide-react";
import type { Coach } from "@/data/types";

interface CoachCardProps {
  coach: Coach;
  showBio?: boolean;
}

export function CoachCard({ coach, showBio = false }: CoachCardProps) {
  const emailLabel =
    coach.role === "Athletic Director" ? "Email AD" : "Email Coach";

  return (
    <div className="overflow-hidden rounded-lg bg-white shadow-md transition-shadow hover:shadow-xl">
      <div className="relative aspect-[4/3]">
        <Image
          src={coach.image}
          alt={coach.name}
          fill
          className="object-cover object-top"
          sizes="(max-width: 768px) 100vw, 33vw"
        />
      </div>
      <div className="p-5">
        <h3 className="font-display text-xl font-bold text-navy">{coach.name}</h3>
        <p className="mt-1 text-sm font-semibold uppercase tracking-wide text-crimson">
          {coach.role}
        </p>
        {showBio && coach.bio && (
          <p className="mt-3 text-sm leading-relaxed text-gray-dark line-clamp-4">
            {coach.bio}
          </p>
        )}
        <a
          href={`mailto:${coach.email}`}
          className="mt-4 inline-flex items-center gap-2 rounded-md border border-navy px-4 py-2 text-sm font-medium text-navy transition-colors hover:bg-navy hover:text-white"
        >
          <Mail className="h-4 w-4" />
          {emailLabel}
        </a>
      </div>
    </div>
  );
}
