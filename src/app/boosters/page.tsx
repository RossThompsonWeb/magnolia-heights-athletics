"use client";

import { PageLayout } from "@/components/PageLayout";
import { SectionTitle } from "@/components/SectionTitle";
import { SponsorGrid } from "@/components/SponsorGrid";
import { Button } from "@/components/Button";
import { sponsors, sponsorshipLevels } from "@/data/sponsors";
import { Check } from "lucide-react";

export default function BoostersPage() {
  return (
    <PageLayout>
      <section className="bg-navy py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h1 className="font-display text-4xl font-bold uppercase text-white md:text-5xl">
            Boosters & Sponsors
          </h1>
          <p className="mt-4 max-w-2xl text-lg text-white/80">
            Support Magnolia Heights Athletics and invest in the future of our
            student-athletes.
          </p>
        </div>
      </section>

      <section className="py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionTitle
            title="Why Support Athletics"
            subtitle="Your partnership directly impacts student-athletes, coaching staff, equipment, travel, and facility improvements across all Chiefs programs."
          />
          <div className="grid gap-6 md:grid-cols-3">
            {[
              {
                title: "Invest in Students",
                text: "Help student-athletes develop skills, character, and leadership that last a lifetime.",
              },
              {
                title: "Strengthen Community",
                text: "Join a proud tradition of Chiefs supporters who rally behind every team, every season.",
              },
              {
                title: "Build Excellence",
                text: "Fund facility upgrades, equipment, and resources that keep our programs competitive.",
              },
            ].map((item) => (
              <div
                key={item.title}
                className="rounded-lg border border-gray-200 bg-white p-6 shadow-sm"
              >
                <h3 className="font-display text-xl font-bold uppercase text-navy">
                  {item.title}
                </h3>
                <p className="mt-3 text-gray-dark">{item.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-gray-light py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionTitle
            title="Sponsorship Levels"
            subtitle="Choose the partnership level that fits your organization or family."
            align="center"
          />
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {sponsorshipLevels.map((level) => (
              <div
                key={level.id}
                className="flex flex-col rounded-lg bg-white p-6 shadow-md"
              >
                <h3 className="font-display text-2xl font-bold uppercase text-navy">
                  {level.name}
                </h3>
                <p className="mt-2 font-display text-3xl font-bold text-crimson">
                  {level.price}
                </p>
                <ul className="mt-6 flex-1 space-y-3">
                  {level.benefits.map((benefit) => (
                    <li
                      key={benefit}
                      className="flex items-start gap-2 text-sm text-gray-dark"
                    >
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-crimson" />
                      {benefit}
                    </li>
                  ))}
                </ul>
                <Button href="/contact" className="mt-6 w-full">
                  Get Started
                </Button>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionTitle
            title="Booster Club Benefits"
            subtitle="Join the Magnolia Heights Booster Club and enjoy exclusive perks."
          />
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {[
              "Season ticket discounts",
              "Booster club events",
              "Chiefs spirit gear",
              "Program recognition",
              "VIP game day access",
              "Newsletter updates",
              "Community networking",
              "Athletic program support",
            ].map((benefit) => (
              <div
                key={benefit}
                className="flex items-center gap-3 rounded-lg bg-navy p-4 text-white"
              >
                <Check className="h-5 w-5 shrink-0 text-crimson" />
                <span className="text-sm font-medium">{benefit}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-gray-light py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionTitle title="Our Sponsors" align="center" />
          <SponsorGrid sponsors={sponsors} columns={6} />
        </div>
      </section>

      <section className="py-16">
        <div className="mx-auto max-w-2xl px-4 sm:px-6 lg:px-8">
          <SectionTitle
            title="Become a Partner"
            subtitle="Fill out the form below and our athletic department will be in touch."
            align="center"
          />
          <form
            className="space-y-4 rounded-lg bg-white p-8 shadow-md"
            onSubmit={(e) => e.preventDefault()}
          >
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor="sponsor-name" className="mb-1 block text-sm font-medium text-navy">
                  Name / Organization
                </label>
                <input
                  id="sponsor-name"
                  type="text"
                  className="w-full rounded-md border border-gray-200 px-4 py-2.5 text-sm"
                  required
                />
              </div>
              <div>
                <label htmlFor="sponsor-email" className="mb-1 block text-sm font-medium text-navy">
                  Email
                </label>
                <input
                  id="sponsor-email"
                  type="email"
                  className="w-full rounded-md border border-gray-200 px-4 py-2.5 text-sm"
                  required
                />
              </div>
            </div>
            <div>
              <label htmlFor="sponsor-level" className="mb-1 block text-sm font-medium text-navy">
                Sponsorship Level
              </label>
              <select
                id="sponsor-level"
                className="w-full rounded-md border border-gray-200 px-4 py-2.5 text-sm"
              >
                {sponsorshipLevels.map((l) => (
                  <option key={l.id} value={l.id}>
                    {l.name} — {l.price}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label htmlFor="sponsor-message" className="mb-1 block text-sm font-medium text-navy">
                Message
              </label>
              <textarea
                id="sponsor-message"
                rows={4}
                className="w-full rounded-md border border-gray-200 px-4 py-2.5 text-sm"
              />
            </div>
            <Button type="submit" className="w-full">
              Submit Inquiry
            </Button>
          </form>
        </div>
      </section>
    </PageLayout>
  );
}
