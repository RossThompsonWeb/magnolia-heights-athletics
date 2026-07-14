import Link from "next/link";
import {
  Calendar,
  Users,
  Newspaper,
  Heart,
  Radio,
  type LucideIcon,
} from "lucide-react";
import { siteConfig } from "@/data/site";

const links: {
  href: string;
  icon: LucideIcon;
  title: string;
  description: string;
  external?: boolean;
}[] = [
  {
    href: siteConfig.livestreamUrl,
    icon: Radio,
    title: "Watch Live",
    description: "Stream Chiefs games and events live on ChiefTV.",
    external: true,
  },
  {
    href: "/schedules",
    icon: Calendar,
    title: "View Full Schedule",
    description: "See upcoming games and events for all Chiefs sports.",
  },
  {
    href: "/sports",
    icon: Users,
    title: "Team Rosters",
    description: "Browse rosters and team information for every sport.",
  },
  {
    href: "/boosters",
    icon: Heart,
    title: "Support Athletics",
    description: "Partner with us to support student-athletes and programs.",
  },
];

export function QuickLinks() {
  return (
    <section className="relative z-10 -mt-16 px-4 sm:px-6 lg:px-8">
      <div className="mx-auto grid max-w-7xl gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {links.map((link) => {
          const className =
            "group rounded-lg bg-white p-6 shadow-lg transition-all duration-300 hover:-translate-y-1 hover:shadow-xl";
          const content = (
            <>
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-navy text-white transition-colors group-hover:bg-crimson">
                <link.icon className="h-6 w-6" />
              </div>
              <h3 className="font-display text-lg font-bold uppercase text-navy">
                {link.title}
              </h3>
              <p className="mt-2 text-sm text-gray-dark">{link.description}</p>
            </>
          );

          if (link.external) {
            return (
              <a
                key={link.href}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className={className}
              >
                {content}
              </a>
            );
          }

          return (
            <Link key={link.href} href={link.href} className={className}>
              {content}
            </Link>
          );
        })}
      </div>
    </section>
  );
}
