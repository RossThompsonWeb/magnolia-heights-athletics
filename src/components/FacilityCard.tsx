import Image from "next/image";
import type { Facility } from "@/data/types";

interface FacilityCardProps {
  facility: Facility;
}

export function FacilityCard({ facility }: FacilityCardProps) {
  return (
    <div className="group overflow-hidden rounded-lg bg-white shadow-md transition-all hover:shadow-xl">
      <div className="relative aspect-[16/10] overflow-hidden">
        <Image
          src={facility.image}
          alt={facility.name}
          fill
          className="object-cover transition-transform duration-500 group-hover:scale-105"
          sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
        />
      </div>
      <div className="p-5">
        <h3 className="font-display text-xl font-bold uppercase text-navy">
          {facility.name}
        </h3>
        <p className="mt-2 text-sm text-gray-dark">{facility.description}</p>
      </div>
    </div>
  );
}
