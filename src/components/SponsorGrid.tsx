import type { Sponsor } from "@/data/types";

interface SponsorGridProps {
  sponsors: Sponsor[];
  columns?: 3 | 4 | 6;
}

export function SponsorGrid({ sponsors, columns = 6 }: SponsorGridProps) {
  const colClass = {
    3: "grid-cols-2 sm:grid-cols-3",
    4: "grid-cols-2 sm:grid-cols-4",
    6: "grid-cols-2 sm:grid-cols-3 lg:grid-cols-6",
  };

  return (
    <div className={`grid gap-4 ${colClass[columns]}`}>
      {sponsors.map((sponsor) => (
        <div
          key={sponsor.id}
          className="flex aspect-[3/2] items-center justify-center rounded-lg border border-gray-200 bg-white p-4 shadow-sm transition-shadow hover:shadow-md"
        >
          <div className="text-center">
            <div className="mx-auto mb-2 flex h-10 w-10 items-center justify-center rounded-full bg-gray-light text-lg font-bold text-navy">
              {sponsor.name.charAt(0)}
            </div>
            <p className="text-xs font-medium text-gray-dark">{sponsor.name}</p>
          </div>
        </div>
      ))}
    </div>
  );
}
