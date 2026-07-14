import Image from "next/image";
import { images } from "@/data/images";
import { siteConfig } from "@/data/site";
import { getUpcomingEvents, formatEventDate } from "@/data/schedules";
import { Button } from "./Button";

export function Hero() {
  const nextGame = getUpcomingEvents()[0];

  return (
    <section className="relative min-h-[85vh] overflow-hidden">
      <Image
        src={images.hero}
        alt="Magnolia Heights Chiefs athletics action"
        fill
        className="object-cover"
        priority
        sizes="100vw"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-navy/95 via-navy/80 to-navy/60" />

      {/* Diagonal accent stripe */}
      <div className="absolute -right-20 top-0 h-full w-40 skew-x-[-12deg] bg-crimson/20" />

      <div className="relative mx-auto grid min-h-[85vh] max-w-7xl items-center gap-10 px-4 py-20 sm:px-6 lg:grid-cols-[1fr_320px] lg:px-8 lg:pb-28 xl:grid-cols-[1fr_360px]">
        <div>
          <div className="mb-6 flex items-center gap-4">
            <Image
              src="/images/school-logo.png"
              alt={`${siteConfig.schoolName} logo`}
              width={80}
              height={92}
              className="h-20 w-auto drop-shadow-lg"
            />
          </div>

          <h1 className="font-display text-5xl font-bold uppercase leading-none tracking-wide text-white md:text-7xl lg:text-8xl">
            Magnolia Heights
            <span className="block text-crimson">Athletics</span>
          </h1>
          <p className="mt-6 max-w-2xl text-lg text-white/90 md:text-xl">
            {siteConfig.tagline}
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <Button href={siteConfig.livestreamUrl}>Watch Live on ChiefTV</Button>
            <Button href="/schedules" variant="outline-white">
              View Schedules
            </Button>
          </div>
        </div>

        {nextGame && (
          <div className="relative z-20 w-full max-w-sm rounded-lg bg-white p-5 shadow-2xl lg:max-w-none lg:self-center">
            <p className="text-xs font-bold uppercase tracking-widest text-crimson">
              Upcoming Game
            </p>
            <p className="mt-2 font-display text-xl font-bold text-navy">
              {nextGame.sport}
            </p>
            <p className="mt-1 text-sm text-gray-dark">
              Magnolia Heights vs. {nextGame.opponent}
            </p>
            <p className="mt-2 text-sm font-medium text-navy">
              {formatEventDate(nextGame.date)} · {nextGame.time}
            </p>
            <p className="text-sm text-gray-dark">{nextGame.location}</p>
            <Button
              href={siteConfig.livestreamUrl}
              className="mt-4 w-full !py-2 !text-xs"
            >
              Watch on ChiefTV
            </Button>
          </div>
        )}
      </div>
    </section>
  );
}
