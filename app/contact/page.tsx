import React, { Suspense } from "react";
import type { Metadata } from "next";
import { MapPin, Phone, Mail, Clock } from "lucide-react";
import { PageHero } from "@/components/layout/PageHero";
import { RouteTransitionSurface } from "@/components/shared/RouteTransition";
import { ContactInquiryWrapper } from "@/components/forms/ContactInquiryWrapper";
import { BrandLogo } from "@/components/branding/BrandLogo";
import { Container, Eyebrow, Section } from "@/components/shared/Primitives";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Connect with SUNFLORA GROUP in Ahmedabad for residential and commercial project inquiries, site visits, or land joint-development proposals.",
};

export default function ContactPage() {
  return (
    <RouteTransitionSurface>
      <PageHero
        index="07"
        eyebrow="Experience Center & Project Office"
        title={
          <>
            Contact{" "}
            <span className="italic text-brand-orange">SUNFLORA GROUP</span>
          </>
        }
        description="Reach the SUNFLORA GROUP team in Ahmedabad for residential and commercial project inquiries, sample residence tours, or land joint-development discussions."
        breadcrumbs={[{ label: "Contact Us" }]}
        backgroundImage="/images/hero-architecture.jpg"
      />

      <Section tone="ivory" spacing="editorial">
        <Container>
          <div className="grid gap-12 lg:grid-cols-12">
            <div className="space-y-8 lg:col-span-5">
              <div>
                <BrandLogo variant="horizontal" tone="dark" className="mb-5" />
                <Eyebrow className="mb-3">Ahmedabad Office</Eyebrow>
                <h2 className="font-editorial text-3xl font-medium text-brand-black sm:text-4xl">
                  SUNFLORA GROUP &mdash; Ahmedabad Project Office
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-slate sm:text-base">
                  Residential and commercial builder and property developer
                  delivering signature homes, villas, and corporate workspaces
                  across Ahmedabad.
                </p>
              </div>

              <div className="editorial-card rounded-[4px] divide-y divide-black/10 p-6 sm:p-7">
                <div className="flex items-start gap-4 pb-5">
                  <MapPin
                    className="mt-0.5 h-5 w-5 shrink-0 text-brand-orange-ink"
                    aria-hidden="true"
                  />
                  <div>
                    <div className="text-[11px] font-semibold uppercase tracking-[0.18em] text-brand-black">
                      Office Address
                    </div>
                    <p className="mt-1.5 text-sm leading-relaxed text-slate">
                      South Bopal Advisory Desk, Ahmedabad, Gujarat, 380057,
                      India.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4 py-5">
                  <Phone
                    className="mt-0.5 h-5 w-5 shrink-0 text-brand-orange-ink"
                    aria-hidden="true"
                  />
                  <div>
                    <div className="text-[11px] font-semibold uppercase tracking-[0.18em] text-brand-black">
                      Telephone
                    </div>
                    <a
                      href="tel:+917940001000"
                      className="link-underline mt-1.5 inline-block tabular-nums text-sm font-medium text-brand-black hover:text-brand-orange-ink"
                    >
                      +91 79 4000 1000
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4 py-5">
                  <Mail
                    className="mt-0.5 h-5 w-5 shrink-0 text-brand-orange-ink"
                    aria-hidden="true"
                  />
                  <div>
                    <div className="text-[11px] font-semibold uppercase tracking-[0.18em] text-brand-black">
                      Email
                    </div>
                    <a
                      href="mailto:info@sunfloragroup.com"
                      className="link-underline mt-1.5 inline-block text-sm font-medium text-brand-black hover:text-brand-orange-ink"
                    >
                      info@sunfloragroup.com
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4 pt-5">
                  <Clock
                    className="mt-0.5 h-5 w-5 shrink-0 text-brand-orange-ink"
                    aria-hidden="true"
                  />
                  <div>
                    <div className="text-[11px] font-semibold uppercase tracking-[0.18em] text-brand-black">
                      Office Hours
                    </div>
                    <p className="mt-1.5 text-sm text-slate">
                      Every day, 10:00 AM to 7:00 PM.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7">
              <Suspense
                fallback={
                  <div className="h-[520px] animate-pulse rounded-[4px] border border-black/10 bg-surface" />
                }
              >
                <ContactInquiryWrapper />
              </Suspense>
            </div>
          </div>
        </Container>
      </Section>
    </RouteTransitionSurface>
  );
}
