"use client";

import { PageLayout } from "@/components/PageLayout";
import { Button } from "@/components/Button";
import { PayPalQR } from "@/components/PayPalQR";
import { siteConfig } from "@/data/site";
import { images } from "@/data/images";
import {
  sponsorshipLevels,
  partnershipPillars,
  levelUpBenefits,
  levelUpBonusOptions,
  addonOpportunities,
} from "@/data/sponsors";
import {
  Building2,
  CalendarDays,
  ChevronsDown,
  Clapperboard,
  Handshake,
  Lock,
  Smartphone,
  TrendingUp,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";

export default function BoostersPage() {
  return (
    <PageLayout>
      {/* Hero */}
      <section className="relative overflow-hidden bg-navy">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 py-16 sm:px-6 lg:grid-cols-2 lg:px-8 lg:py-20">
          <div>
            <div className="mb-6 flex items-center gap-3">
              <Image
                src="/images/school-logo.png"
                alt={`${siteConfig.schoolName} logo`}
                width={48}
                height={55}
                className="h-12 w-auto"
              />
              <p className="font-display text-sm font-bold uppercase tracking-widest text-white">
                Magnolia Heights Athletics
              </p>
            </div>
            <h1 className="font-display text-4xl font-bold leading-tight text-white md:text-5xl lg:text-6xl">
              2026–2027 Partnership Opportunities
            </h1>
            <p className="mt-5 max-w-xl text-lg text-white/85">
              Partner with Magnolia Heights Athletics and help create meaningful
              experiences for our student-athletes, coaches, families, and
              fans—on and off the field.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Button href="#partnership-form">Sign Up Now.</Button>
              <Button href="/contact" variant="outline-white">
                Questions? Let&apos;s Connect.
              </Button>
            </div>
          </div>

          <div className="relative mx-auto aspect-[3/4] w-full max-w-md overflow-hidden rounded-lg shadow-2xl lg:mx-0 lg:ml-auto">
            <Image
              src={images.partnershipHero}
              alt="Magnolia Heights student-athlete in action"
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 420px"
              priority
            />
            <div className="absolute inset-0 bg-gradient-to-t from-navy/40 to-transparent" />
          </div>
        </div>
        <div className="h-1 w-full bg-gradient-to-r from-crimson via-[#7B5EA7] to-navy-light" />
      </section>

      {/* Why Partner pillars */}
      <section className="bg-white py-16 md:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="font-display text-3xl font-bold uppercase tracking-wide text-navy md:text-4xl">
            Your Partnership Fuels More Than a Season
          </h2>
          <p className="mt-3 max-w-3xl text-lg text-gray-dark">
            Your partnership creates opportunities, builds confidence, and
            strengthens our entire community.
          </p>

          <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {partnershipPillars.map((pillar) => (
              <div key={pillar.title}>
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-crimson text-white">
                  <ChevronsDown className="h-6 w-6" aria-hidden="true" />
                </div>
                <h3 className="font-display text-lg font-bold uppercase tracking-wide text-navy">
                  {pillar.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-gray-dark">
                  {pillar.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Partnership Levels */}
      <section className="relative overflow-hidden bg-navy py-16 md:py-20">
        <div
          className="pointer-events-none absolute inset-0 flex items-center justify-center opacity-[0.06]"
          aria-hidden="true"
        >
          <span className="font-display text-[20rem] font-bold leading-none text-white">
            MH
          </span>
        </div>

        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h2 className="font-display text-3xl font-bold uppercase tracking-wide text-white md:text-4xl">
              Choose Your Partnership Level
            </h2>
            <p className="mt-3 text-lg text-white/75">
              More impact. More visibility. More ways to make a difference.
            </p>
          </div>

          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {sponsorshipLevels.map((level) => (
              <div
                key={level.id}
                className="flex flex-col rounded-xl bg-white p-5 shadow-lg"
              >
                <h3 className="font-display text-lg font-bold uppercase leading-tight text-navy">
                  {level.name}
                </h3>
                <p className="mt-2 font-display text-3xl font-bold text-crimson">
                  {level.price}
                </p>
                {level.description && (
                  <p className="mt-3 text-xs leading-relaxed text-gray-dark">
                    {level.description}
                  </p>
                )}
                <ul className="mt-5 flex-1 space-y-2.5">
                  {level.benefits.map((benefit) => (
                    <li
                      key={benefit}
                      className="flex items-start gap-2 text-sm text-navy"
                    >
                      <ChevronsDown className="mt-0.5 h-4 w-4 shrink-0 rotate-[-90deg] text-crimson" />
                      <span>{benefit}</span>
                    </li>
                  ))}
                </ul>
                <Link
                  href="#partnership-form"
                  className="mt-6 inline-flex items-center justify-center rounded-md bg-crimson px-4 py-2.5 text-xs font-bold uppercase tracking-wide text-white transition-colors hover:bg-crimson-dark"
                >
                  Select Level
                </Link>
              </div>
            ))}
          </div>

          <p className="mt-8 text-center text-sm italic text-white/60">
            All recognition is scheduled based on season calendars, broadcast
            availability, and confirmed sponsorship timing.
          </p>
        </div>
      </section>

      {/* Add-on Opportunities */}
      <section id="addons" className="scroll-mt-24 bg-white py-16 md:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="relative overflow-hidden rounded-2xl bg-navy px-6 py-10 sm:px-10 md:py-12">
            <div className="absolute right-6 top-8 hidden items-end gap-3 md:flex" aria-hidden="true">
              <div className="flex flex-col items-center gap-2">
                <div className="flex h-9 w-9 items-center justify-center rounded-full bg-white/10 text-white">
                  <CalendarDays className="h-4 w-4" />
                </div>
                <div className="flex h-9 w-9 items-center justify-center rounded-full bg-white/10 text-white">
                  <Clapperboard className="h-4 w-4" />
                </div>
                <div className="flex h-9 w-9 items-center justify-center rounded-full bg-white/10 text-white">
                  <Smartphone className="h-4 w-4" />
                </div>
                <div className="flex h-9 w-9 items-center justify-center rounded-full bg-white/10 text-white">
                  <Building2 className="h-4 w-4" />
                </div>
              </div>
              <div className="flex items-end gap-2 pb-2">
                <div className="h-10 w-4 rounded-sm bg-white/20" />
                <div className="h-16 w-4 rounded-sm bg-white/35" />
                <div className="h-24 w-4 rounded-sm bg-crimson" />
                <TrendingUp className="mb-20 h-10 w-10 text-crimson" />
              </div>
            </div>

            <div className="max-w-2xl">
              <div className="mb-4 flex items-center gap-3">
                <Image
                  src="/images/school-logo.png"
                  alt=""
                  width={40}
                  height={46}
                  className="h-10 w-auto"
                />
                <p className="font-display text-xs font-bold uppercase tracking-widest text-white">
                  Magnolia Heights Athletics
                </p>
              </div>
              <h2 className="font-display text-3xl font-bold text-white md:text-4xl">
                2026–2027 Add-on Opportunities
              </h2>
              <p className="mt-3 text-lg font-medium text-white/90">
                High-visibility sponsorship moments built around games,
                athletes, content, and facilities.
              </p>
              <p className="mt-4 text-sm leading-relaxed text-white/75">
                These select add-ons enhance core sponsorships with deeper
                visibility throughout the season. Inventory is limited by sport
                and offered first to returning and higher-level partners.
              </p>
              <p className="mt-4 text-sm italic text-white/60">
                For partnership level sponsors only.
              </p>
            </div>
          </div>

          <div className="mt-10 grid gap-6 lg:grid-cols-3">
            {addonOpportunities.map((addon) => (
              <div
                key={addon.id}
                className="flex flex-col overflow-hidden rounded-xl border border-gray-200 bg-white shadow-md"
              >
                <div className="bg-crimson px-5 py-4 text-center">
                  <h3 className="font-display text-xl font-bold uppercase text-white">
                    {addon.name}
                  </h3>
                </div>
                <div className="flex flex-1 flex-col p-5">
                  <p className="font-display text-4xl font-bold text-navy">
                    {addon.price}
                  </p>
                  <p className="mt-2 text-sm text-gray-dark">
                    <span className="font-semibold text-navy">Available for:</span>{" "}
                    {addon.availability}
                  </p>
                  <ul className="mt-4 space-y-2">
                    {addon.details.map((detail) => (
                      <li
                        key={detail}
                        className="flex items-start gap-2 text-sm text-navy"
                      >
                        <ChevronsDown className="mt-0.5 h-4 w-4 shrink-0 rotate-[-90deg] text-crimson" />
                        {detail}
                      </li>
                    ))}
                  </ul>

                  {/* Social mockup example */}
                  <div className="relative mt-6 aspect-square overflow-hidden rounded-lg bg-navy">
                    <Image
                      src={images[addon.mockup.imageKey]}
                      alt={`${addon.name} example graphic`}
                      fill
                      className="object-cover opacity-80"
                      sizes="(max-width: 1024px) 100vw, 33vw"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-navy via-navy/50 to-navy/20" />
                    <div className="absolute inset-0 flex flex-col justify-between p-4">
                      <div>
                        <p className="text-[10px] font-bold uppercase tracking-widest text-crimson">
                          Magnolia Heights Chiefs
                        </p>
                        <p className="mt-1 font-display text-xl font-bold uppercase leading-tight text-white">
                          {addon.mockup.label}
                        </p>
                        <p className="text-xs font-semibold uppercase text-white/80">
                          {addon.mockup.sport}
                        </p>
                      </div>
                      <div className="rounded-md bg-white/95 p-3 text-center">
                        <p className="text-[10px] font-bold uppercase tracking-wide text-gray-dark">
                          {addon.mockup.line}
                        </p>
                        <p className="font-display text-sm font-bold uppercase text-navy">
                          {addon.mockup.sponsor}
                        </p>
                        <p className="mt-1 text-[10px] font-semibold uppercase text-crimson">
                          Watch Live on ChiefTV
                        </p>
                      </div>
                    </div>
                  </div>

                  <Link
                    href="#partnership-form"
                    className="mt-5 inline-flex items-center justify-center rounded-md border border-navy px-4 py-2.5 text-xs font-bold uppercase tracking-wide text-navy transition-colors hover:bg-navy hover:text-white"
                  >
                    Request This Add-on
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Ready CTA */}
      <section className="border-t border-white/10 bg-navy py-14">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-8 px-4 sm:px-6 lg:flex-row lg:items-center lg:px-8">
          <div className="max-w-xl">
            <h2 className="font-display text-3xl font-bold uppercase text-white md:text-4xl">
              Ready to Get Started?
            </h2>
            <p className="mt-3 text-white/80">
              The process is simple. Fill out the partnership form and our team
              will follow up with package details, availability, and next steps.
              Or pay now with PayPal using the QR code below.
            </p>
          </div>
          <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row lg:flex-col">
            <Button href="#pay-now" className="whitespace-nowrap">
              Pay with PayPal
            </Button>
            <Button
              href="#partnership-form"
              variant="outline-white"
              className="whitespace-nowrap"
            >
              Submit Partnership Form
            </Button>
          </div>
        </div>
      </section>

      {/* PayPal QR */}
      <section id="pay-now" className="scroll-mt-24 bg-gray-light py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <PayPalQR
            title="Pay Sponsors & Donations via PayPal"
            description="Scan to pay partnership packages, add-ons, or donations through PayPal. In the payment note, include your business name and package (example: “Varsity Partner – ABC Company”)."
          />
        </div>
      </section>

      {/* Returning Sponsors / Level Up */}
      <section className="relative overflow-hidden bg-[#1a4a8a] py-16 md:py-20">
        <div
          className="pointer-events-none absolute -left-10 top-1/2 -translate-y-1/2 opacity-10"
          aria-hidden="true"
        >
          <span className="font-display text-[14rem] font-bold text-white">
            MH
          </span>
        </div>

        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="font-display text-sm font-bold uppercase tracking-widest text-crimson">
            Returning Sponsors
          </p>
          <h2 className="mt-2 max-w-3xl font-display text-3xl font-bold uppercase leading-tight text-navy md:text-4xl">
            Renew Your Package or Level Up for More Visibility.
          </h2>
          <div className="mt-2 h-1 w-24 bg-crimson" />
          <p className="mt-4 max-w-2xl text-white/90">
            Current sponsors have the first opportunity to renew or upgrade.
            Lock in a 2-year agreement for stronger value and bonus benefits.
          </p>

          <div className="relative mt-10 max-w-xl">
            <p className="font-script absolute -right-2 -top-8 rotate-6 text-3xl text-crimson md:-right-16 md:text-4xl">
              Level Up
            </p>
            <div className="rounded-2xl bg-white p-6 shadow-xl md:p-8">
              <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-navy">
                <Lock className="h-6 w-6 text-crimson" aria-hidden="true" />
              </div>
              <h3 className="font-display text-2xl font-bold uppercase text-crimson">
                Level-Up and Lock In 2 Years
              </h3>
              <ul className="mt-5 space-y-3">
                {levelUpBenefits.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2 text-sm font-medium text-navy"
                  >
                    <ChevronsDown className="mt-0.5 h-4 w-4 shrink-0 rotate-[-90deg] text-crimson" />
                    {item}
                  </li>
                ))}
              </ul>
              <p className="mt-5 text-xs leading-relaxed text-gray-dark">
                {levelUpBonusOptions}
              </p>
            </div>
          </div>

          <div className="mt-8 flex flex-wrap gap-4">
            <Button href="#partnership-form">Renew or Level Up</Button>
            <Button href="/contact" variant="secondary">
              Questions? Let&apos;s Connect.
            </Button>
          </div>
        </div>
      </section>

      {/* Why Partner crimson banner */}
      <section className="bg-crimson py-16 md:py-20">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-[1.4fr_1fr] lg:px-8">
          <div>
            <h2 className="font-display text-3xl font-bold uppercase leading-tight text-white md:text-4xl">
              Why Partner With Magnolia Heights Athletics
            </h2>
            <div className="mt-6 space-y-4 text-white/90">
              <p>
                Magnolia Heights Athletics reaches a loyal local audience of
                families, alumni, and fans who show up for the Chiefs all year
                long—from football Fridays to spring championships.
              </p>
              <p>
                Your support funds student-athlete priorities including turf
                needs, gym improvements, uniforms, travel, coaching resources,
                and the game-day experience that makes Magnolia Heights special.
              </p>
              <p className="font-semibold text-white">
                It is more than a sponsorship. It is community visibility with a
                purpose.
              </p>
            </div>
          </div>

          <div className="mx-auto flex aspect-square w-full max-w-xs flex-col items-center justify-center rounded-2xl border-2 border-white/30 bg-crimson-dark/40 p-8 text-center">
            <div className="mb-4 flex h-20 w-20 items-center justify-center rounded-full bg-white/15">
              <Handshake className="h-10 w-10 text-white" aria-hidden="true" />
            </div>
            <p className="font-display text-sm font-bold uppercase leading-relaxed tracking-wide text-white">
              Trusted Local Visibility.
              <br />
              Year Round Exposure.
              <br />
              Goodwill That Matters.
            </p>
          </div>
        </div>
      </section>

      {/* Partnership Form */}
      <section id="partnership-form" className="scroll-mt-24 bg-gray-light py-16">
        <div className="mx-auto max-w-2xl px-4 sm:px-6 lg:px-8">
          <div className="mb-8 text-center">
            <h2 className="font-display text-3xl font-bold uppercase text-navy">
              Partnership Form
            </h2>
            <p className="mt-3 text-gray-dark">
              Tell us about your business and preferred partnership level. Jake
              Long and the athletics team will follow up shortly.
            </p>
          </div>

          <form
            className="space-y-4 rounded-xl bg-white p-6 shadow-md md:p-8"
            onSubmit={(e) => e.preventDefault()}
          >
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="sponsor-name"
                  className="mb-1 block text-sm font-medium text-navy"
                >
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
                <label
                  htmlFor="sponsor-email"
                  className="mb-1 block text-sm font-medium text-navy"
                >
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
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="sponsor-phone"
                  className="mb-1 block text-sm font-medium text-navy"
                >
                  Phone
                </label>
                <input
                  id="sponsor-phone"
                  type="tel"
                  className="w-full rounded-md border border-gray-200 px-4 py-2.5 text-sm"
                />
              </div>
              <div>
                <label
                  htmlFor="sponsor-level"
                  className="mb-1 block text-sm font-medium text-navy"
                >
                  Partnership Level / Add-on
                </label>
                <select
                  id="sponsor-level"
                  className="w-full rounded-md border border-gray-200 px-4 py-2.5 text-sm"
                  defaultValue=""
                >
                  <option value="" disabled>
                    Select an option
                  </option>
                  {sponsorshipLevels.map((l) => (
                    <option key={l.id} value={l.id}>
                      {l.name} — {l.price}
                    </option>
                  ))}
                  {addonOpportunities.map((a) => (
                    <option key={a.id} value={a.id}>
                      Add-on: {a.name} — {a.price}
                    </option>
                  ))}
                  <option value="level-up">Returning Sponsor / Level Up</option>
                </select>
              </div>
            </div>
            <div>
              <label
                htmlFor="sponsor-message"
                className="mb-1 block text-sm font-medium text-navy"
              >
                Message
              </label>
              <textarea
                id="sponsor-message"
                rows={4}
                className="w-full rounded-md border border-gray-200 px-4 py-2.5 text-sm"
                placeholder="Tell us about your goals or questions..."
              />
            </div>
            <Button type="submit" className="w-full">
              Submit Partnership Form
            </Button>
          </form>
        </div>
      </section>

      {/* Contact strip */}
      <section className="bg-navy py-12">
        <div className="mx-auto flex max-w-7xl flex-col items-center gap-8 px-4 text-center sm:px-6 md:flex-row md:justify-between md:text-left lg:px-8">
          <div className="flex items-center gap-4">
            <Image
              src="/images/school-logo.png"
              alt={`${siteConfig.schoolName} logo`}
              width={64}
              height={74}
              className="h-16 w-auto"
            />
            <div>
              <p className="font-display text-lg font-bold uppercase text-white">
                Magnolia Heights Athletics
              </p>
              <p className="text-sm text-white/60">Home of the Chiefs</p>
            </div>
          </div>

          <div className="text-sm text-white/85">
            <p className="font-display text-base font-bold uppercase text-white">
              Jake Long
            </p>
            <p className="text-crimson">Athletics Director</p>
            <p className="mt-2">{siteConfig.phone}</p>
            <a
              href={`mailto:${siteConfig.email}`}
              className="hover:text-white"
            >
              {siteConfig.email}
            </a>
            <p>{siteConfig.address}</p>
          </div>

          <p className="font-script text-4xl text-[#7BA3D4] md:text-5xl">
            Go Chiefs!
          </p>
        </div>
      </section>
    </PageLayout>
  );
}
