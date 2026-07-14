"use client";

import Link from "next/link";
import Image from "next/image";
import { useState } from "react";
import { Menu, Radio } from "lucide-react";
import { navLinks, siteConfig } from "@/data/site";
import { Button } from "./Button";
import { MobileNav } from "./MobileNav";

export function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <>
      <header className="sticky top-0 z-50 bg-white shadow-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 sm:px-6 lg:px-8">
          <Link href="/" className="flex items-center gap-3">
            <Image
              src="/images/school-logo.png"
              alt={`${siteConfig.schoolName} logo`}
              width={48}
              height={55}
              className="h-11 w-auto"
              priority
            />
            <div className="hidden sm:block">
              <p className="font-display text-lg font-bold uppercase leading-tight text-navy">
                Magnolia Heights
              </p>
              <p className="text-xs font-semibold uppercase tracking-widest text-crimson">
                Athletics
              </p>
            </div>
          </Link>

          <nav className="hidden items-center gap-1 xl:flex" aria-label="Main navigation">
            {navLinks.map((link) => (
              <Link
                key={link.href + link.label}
                href={link.href}
                className="rounded px-3 py-2 text-sm font-medium text-navy transition-colors hover:bg-gray-light hover:text-crimson"
              >
                {link.label}
              </Link>
            ))}
            <a
              href={siteConfig.schoolWebsiteUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded px-3 py-2 text-sm font-medium text-navy transition-colors hover:bg-gray-light hover:text-crimson"
            >
              School Site
            </a>
          </nav>

          <div className="flex items-center gap-2 sm:gap-3">
            <Button
              href={siteConfig.livestreamUrl}
              className="!px-3 !text-xs sm:!px-5"
            >
              <Radio className="mr-1.5 h-3.5 w-3.5" aria-hidden="true" />
              Watch Live
            </Button>
            <button
              type="button"
              className="rounded-md p-2 text-navy hover:bg-gray-light xl:hidden"
              onClick={() => setMobileOpen(true)}
              aria-label="Open menu"
            >
              <Menu className="h-6 w-6" />
            </button>
          </div>
        </div>
      </header>

      <MobileNav open={mobileOpen} onClose={() => setMobileOpen(false)} />
    </>
  );
}
