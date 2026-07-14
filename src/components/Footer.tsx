import Link from "next/link";
import Image from "next/image";
import { navLinks, siteConfig } from "@/data/site";
import { sports } from "@/data/sports";
import { athleticsForms } from "@/data/forms";
import { SocialIcon } from "./SocialIcons";

export function Footer() {
  return (
    <footer className="bg-navy text-white">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          <div>
            <div className="mb-4 flex items-center gap-3">
              <Image
                src="/images/school-logo.png"
                alt={`${siteConfig.schoolName} logo`}
                width={56}
                height={64}
                className="h-14 w-auto"
              />
              <div>
                <p className="font-display text-lg font-bold uppercase">
                  Magnolia Heights
                </p>
                <p className="text-sm font-semibold uppercase tracking-widest text-crimson">
                  Athletics
                </p>
              </div>
            </div>
            <p className="text-sm text-white/70">{siteConfig.address}</p>
            <p className="mt-2 text-sm text-white/70">{siteConfig.phone}</p>
            <p className="text-sm text-white/70">{siteConfig.email}</p>
            <a
              href={siteConfig.schoolWebsiteUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-flex text-sm font-semibold text-crimson transition-colors hover:text-white"
            >
              Visit School Website →
            </a>
          </div>

          <div>
            <h3 className="mb-4 font-display text-sm font-bold uppercase tracking-widest text-crimson">
              Quick Links
            </h3>
            <ul className="space-y-2">
              {navLinks.slice(0, 6).map((link) => (
                <li key={link.href + link.label}>
                  <Link
                    href={link.href}
                    className="text-sm text-white/70 transition-colors hover:text-white"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
              <li>
                <a
                  href={siteConfig.schoolWebsiteUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm text-white/70 transition-colors hover:text-white"
                >
                  School Website
                </a>
              </li>
              {athleticsForms.map((form) => (
                <li key={form.id}>
                  <a
                    href={form.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm text-white/70 transition-colors hover:text-white"
                  >
                    {form.title}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="mb-4 font-display text-sm font-bold uppercase tracking-widest text-crimson">
              Our Sports
            </h3>
            <ul className="space-y-2">
              {sports.slice(0, 8).map((sport) => (
                <li key={sport.id}>
                  <Link
                    href={`/teams/${sport.slug}`}
                    className="text-sm text-white/70 transition-colors hover:text-white"
                  >
                    {sport.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="mb-4 font-display text-sm font-bold uppercase tracking-widest text-crimson">
              Follow Us
            </h3>
            <div className="flex gap-3">
              {siteConfig.social.map((s) => (
                <a
                  key={s.platform}
                  href={s.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10 transition-colors hover:bg-crimson"
                  aria-label={s.platform}
                >
                  <SocialIcon platform={s.platform} />
                </a>
              ))}
            </div>
            <a
              href={siteConfig.livestreamUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-flex text-sm font-semibold uppercase tracking-wide text-crimson transition-colors hover:text-white"
            >
              Watch Live on ChiefTV →
            </a>
          </div>
        </div>

        <div className="mt-12 border-t border-white/10 pt-8 text-center text-sm text-white/50">
          © 2026 Magnolia Heights School Athletics. All Rights Reserved.
        </div>
      </div>
    </footer>
  );
}
