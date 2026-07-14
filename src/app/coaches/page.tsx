import { PageLayout } from "@/components/PageLayout";
import { CoachCard } from "@/components/CoachCard";
import { SectionTitle } from "@/components/SectionTitle";
import { coaches } from "@/data/coaches";

export const metadata = {
  title: "Coaches & Staff",
  description:
    "Meet the Magnolia Heights Athletics coaching staff and athletic department leadership.",
};

export default function CoachesPage() {
  return (
    <PageLayout>
      <section className="bg-navy py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h1 className="font-display text-4xl font-bold uppercase text-white md:text-5xl">
            Coaches & Staff
          </h1>
          <p className="mt-4 max-w-2xl text-lg text-white/80">
            Dedicated leaders developing Magnolia Heights student-athletes in
            competition, character, and classroom.
          </p>
        </div>
      </section>

      <section className="py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionTitle
            title="Athletic Department"
            subtitle="Get to know the coaches and staff behind Chiefs athletics."
          />
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {coaches.map((coach) => (
              <CoachCard key={coach.id} coach={coach} showBio />
            ))}
          </div>
        </div>
      </section>
    </PageLayout>
  );
}
