"use client";

import Link from "next/link";
import { Radio, X } from "lucide-react";
import { navLinks, siteConfig } from "@/data/site";
import { Button } from "./Button";

interface MobileNavProps {
  open: boolean;
  onClose: () => void;
}

export function MobileNav({ open, onClose }: MobileNavProps) {
  if (!open) return null;

  return (
    <div className="fixed inset-0 z-[60] xl:hidden">
      <div
        className="absolute inset-0 bg-navy/60 backdrop-blur-sm"
        onClick={onClose}
        aria-hidden="true"
      />
      <nav
        className="absolute right-0 top-0 flex h-full w-80 max-w-[85vw] flex-col bg-white shadow-2xl"
        aria-label="Mobile navigation"
      >
        <div className="flex items-center justify-between border-b border-gray-200 p-4">
          <span className="font-display text-lg font-bold uppercase text-navy">
            Menu
          </span>
          <button
            type="button"
            onClick={onClose}
            className="rounded-md p-2 text-navy hover:bg-gray-light"
            aria-label="Close menu"
          >
            <X className="h-6 w-6" />
          </button>
        </div>
        <div className="flex-1 overflow-y-auto p-4">
          {navLinks.map((link) => (
            <Link
              key={link.href + link.label}
              href={link.href}
              onClick={onClose}
              className="block rounded-md px-4 py-3 text-base font-medium text-navy hover:bg-gray-light hover:text-crimson"
            >
              {link.label}
            </Link>
          ))}
          <a
            href={siteConfig.schoolWebsiteUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={onClose}
            className="block rounded-md px-4 py-3 text-base font-medium text-navy hover:bg-gray-light hover:text-crimson"
          >
            School Website
          </a>
        </div>
        <div className="space-y-3 border-t border-gray-200 p-4">
          <Button href={siteConfig.livestreamUrl} className="w-full">
            <Radio className="mr-2 h-4 w-4" aria-hidden="true" />
            Watch Live on ChiefTV
          </Button>
          <Button href="/schedules" variant="secondary" className="w-full">
            View Schedule
          </Button>
        </div>
      </nav>
    </div>
  );
}
