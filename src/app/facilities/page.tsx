import { PageLayout } from "@/components/PageLayout";
import { FacilityCard } from "@/components/FacilityCard";
import { CTASection } from "@/components/CTASection";
import { facilities } from "@/data/facilities";

export const metadata = {
  title: "Facilities",
  description:
    "Explore Magnolia Heights School athletic facilities including stadium, gymnasium, fields, and training rooms.",
};

export default function FacilitiesPage() {
  return (
    <PageLayout>
      <section className="bg-navy py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h1 className="font-display text-4xl font-bold uppercase text-white md:text-5xl">
            Athletic Facilities
          </h1>
          <p className="mt-4 max-w-2xl text-lg text-white/80">
            Home of the Chiefs — championship-level facilities supporting every
            sport.
          </p>
        </div>
      </section>

      <section className="py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {facilities.map((facility) => (
              <FacilityCard key={facility.id} facility={facility} />
            ))}
          </div>
        </div>
      </section>

      <CTASection
        title="Request Facility Information"
        description="Interested in facility rentals, tours, or event hosting? Contact our athletic department for more information."
        primaryLabel="Contact Athletics"
        primaryHref="/contact"
      />
    </PageLayout>
  );
}
