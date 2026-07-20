"use client";

import { PageLayout } from "@/components/PageLayout";
import { CoachCard } from "@/components/CoachCard";
import { SectionTitle } from "@/components/SectionTitle";
import { Button } from "@/components/Button";
import { siteConfig } from "@/data/site";
import { coaches } from "@/data/coaches";
import { sports } from "@/data/sports";
import { MapPin, Phone, Mail, FileText, ExternalLink } from "lucide-react";
import { SocialIcon } from "@/components/SocialIcons";
import { athleticsForms } from "@/data/forms";
import { PayPalQR } from "@/components/PayPalQR";

export default function ContactPage() {
  const ad = coaches.find((c) => c.role === "Athletic Director") ?? coaches[1];

  return (
    <PageLayout>
      <section className="bg-navy py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h1 className="font-display text-4xl font-bold uppercase text-white md:text-5xl">
            Contact Athletics
          </h1>
          <p className="mt-4 max-w-2xl text-lg text-white/80">
            Get in touch with the Magnolia Heights athletic department.
          </p>
        </div>
      </section>

      <section className="py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-2">
            <div>
              <SectionTitle title="Athletic Department" />
              <div className="space-y-4 rounded-lg bg-gray-light p-6">
                <div className="flex items-start gap-3">
                  <MapPin className="mt-1 h-5 w-5 shrink-0 text-crimson" />
                  <div>
                    <p className="font-semibold text-navy">Address</p>
                    <p className="text-gray-dark">{siteConfig.address}</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Phone className="mt-1 h-5 w-5 shrink-0 text-crimson" />
                  <div>
                    <p className="font-semibold text-navy">Phone</p>
                    <p className="text-gray-dark">{siteConfig.phone}</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Mail className="mt-1 h-5 w-5 shrink-0 text-crimson" />
                  <div>
                    <p className="font-semibold text-navy">Email</p>
                    <p className="text-gray-dark">{siteConfig.email}</p>
                  </div>
                </div>
              </div>

              <div className="mt-8">
                <h3 className="mb-4 font-display text-lg font-bold uppercase text-navy">
                  Follow Us
                </h3>
                <div className="flex gap-3">
                  {siteConfig.social.map((s) => (
                    <a
                      key={s.platform}
                      href={s.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex h-10 w-10 items-center justify-center rounded-full bg-navy text-white transition-colors hover:bg-crimson"
                      aria-label={s.platform}
                    >
                      <SocialIcon platform={s.platform} />
                    </a>
                  ))}
                </div>
              </div>

              <div className="mt-8">
                <CoachCard coach={ad} />
              </div>
            </div>

            <div>
              <SectionTitle title="General Inquiry" />
              <form
                className="space-y-4 rounded-lg bg-white p-6 shadow-md"
                onSubmit={(e) => e.preventDefault()}
              >
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label htmlFor="name" className="mb-1 block text-sm font-medium text-navy">
                      Name
                    </label>
                    <input
                      id="name"
                      type="text"
                      className="w-full rounded-md border border-gray-200 px-4 py-2.5 text-sm"
                      required
                    />
                  </div>
                  <div>
                    <label htmlFor="email" className="mb-1 block text-sm font-medium text-navy">
                      Email
                    </label>
                    <input
                      id="email"
                      type="email"
                      className="w-full rounded-md border border-gray-200 px-4 py-2.5 text-sm"
                      required
                    />
                  </div>
                </div>
                <div>
                  <label htmlFor="phone" className="mb-1 block text-sm font-medium text-navy">
                    Phone
                  </label>
                  <input
                    id="phone"
                    type="tel"
                    className="w-full rounded-md border border-gray-200 px-4 py-2.5 text-sm"
                  />
                </div>
                <div>
                  <label htmlFor="subject" className="mb-1 block text-sm font-medium text-navy">
                    Subject
                  </label>
                  <input
                    id="subject"
                    type="text"
                    className="w-full rounded-md border border-gray-200 px-4 py-2.5 text-sm"
                    required
                  />
                </div>
                <div>
                  <label htmlFor="sport" className="mb-1 block text-sm font-medium text-navy">
                    Sport of Interest
                  </label>
                  <select
                    id="sport"
                    className="w-full rounded-md border border-gray-200 px-4 py-2.5 text-sm"
                  >
                    <option value="">Select a sport</option>
                    {sports.map((s) => (
                      <option key={s.id} value={s.slug}>
                        {s.name}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label htmlFor="message" className="mb-1 block text-sm font-medium text-navy">
                    Message
                  </label>
                  <textarea
                    id="message"
                    rows={5}
                    className="w-full rounded-md border border-gray-200 px-4 py-2.5 text-sm"
                    required
                  />
                </div>
                <Button type="submit" className="w-full">
                  Send Message
                </Button>
              </form>
            </div>
          </div>

          <div className="mt-12">
            <SectionTitle
              title="Make a Payment"
              subtitle="Scan to pay Magnolia Heights Athletics through PayPal."
            />
            <PayPalQR />
          </div>

          <div className="mt-12">
            <SectionTitle
              title="Athletics Forms"
              subtitle="Download important documents for student-athletes and families."
            />
            <div className="grid gap-4 md:grid-cols-2">
              {athleticsForms.map((form) => (
                <a
                  key={form.id}
                  href={form.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-start gap-4 rounded-lg border border-gray-200 bg-white p-5 shadow-sm transition-shadow hover:shadow-md"
                >
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-navy text-white transition-colors group-hover:bg-crimson">
                    <FileText className="h-6 w-6" />
                  </div>
                  <div className="flex-1">
                    <p className="flex items-center gap-2 font-display text-lg font-bold uppercase text-navy">
                      {form.title}
                      <ExternalLink className="h-4 w-4 text-crimson" />
                    </p>
                    <p className="mt-1 text-sm text-gray-dark">
                      {form.description}
                    </p>
                  </div>
                </a>
              ))}
            </div>
          </div>

          <div className="mt-12">
            <SectionTitle title="Find Us" align="center" />
            <div className="flex aspect-[21/9] items-center justify-center rounded-lg bg-gray-light">
              <div className="text-center">
                <MapPin className="mx-auto h-12 w-12 text-crimson" />
                <p className="mt-4 font-display text-xl font-bold text-navy">
                  Map Placeholder
                </p>
                <p className="mt-2 text-gray-dark">{siteConfig.address}</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </PageLayout>
  );
}
