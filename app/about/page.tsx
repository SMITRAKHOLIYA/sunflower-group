import React from "react";
import type { Metadata } from "next";
import Image from "next/image";
import { ArrowRight, ShieldCheck, Compass, Scale } from "lucide-react";
import { PageHero } from "@/components/layout/PageHero";
import { RouteTransitionSurface } from "@/components/shared/RouteTransition";
import { SectionHeader } from "@/components/shared/SectionHeader";
import { PlaceholderNotice } from "@/components/shared/PlaceholderNotice";
import { PremiumButton } from "@/components/shared/PremiumButton";
import { BrandLogo } from "@/components/branding/BrandLogo";
import { Container, Eyebrow, Section } from "@/components/shared/Primitives";
import {
  EditorialReveal,
  ImageClipReveal,
  ParallaxFrame,
} from "@/components/shared/MotionPrimitives";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Discover the story, architectural philosophy, construction rigor, and Ahmedabad developments of SUNFLORA GROUP.",
};

const PILLARS = [
  {
    index: "01",
    title: "Architectural & Spatial Craft",
    desc: "We design and build beyond square footage—engineering natural daylighting, cross-ventilation, structural proportion, and urban context.",
    icon: Compass,
  },
  {
    index: "02",
    title: "Structural & RERA Integrity",
    desc: "Seismic-compliant engineering, clear land titles, GUJRERA registration transparency, and honest delivery milestones.",
    icon: Scale,
  },
  {
    index: "03",
    title: "Generational Stewardship",
    desc: "Buildings constructed to age gracefully across Ahmedabad's residential and commercial growth corridors.",
    icon: ShieldCheck,
  },
];

export default function AboutPage() {
  return (
    <RouteTransitionSurface>
      <PageHero
        index="01"
        eyebrow="Our Story"
        title={
          <>
            Where Life Finds{" "}
            <span className="italic text-brand-orange">Its Address.</span>
          </>
        }
        description="SUNFLORA GROUP is a residential and commercial builder and property developer crafting enduring homes, courtyard villas, and corporate landmarks in Ahmedabad, Gujarat."
        breadcrumbs={[{ label: "About Us" }]}
        backgroundImage="/images/residential-sanctuary.jpg"
      />

      <Section tone="ivory" spacing="editorial">
        <Container>
          <PlaceholderNotice
            className="mb-12"
            message="Company founding metrics, verified milestones, and historical transaction figures will be populated from verified company records in Phase 2."
          />

          <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
            <EditorialReveal className="lg:col-span-6">
              <BrandLogo variant="horizontal" tone="dark" className="mb-6" />
              <SectionHeader
                index="01.A"
                eyebrow="Ahmedabad Builders"
                title="Building Signature Architecture for Modern Gujarat"
              />
              <p className="mt-6 text-base leading-relaxed text-brand-black">
                Ahmedabad&rsquo;s built environment bridges centuries of craft
                and contemporary architectural ambition. From low-density
                bungalow enclaves in Ambli–Bopal and Sindhu Bhavan Road to the
                commercial skyline along SG Highway and the GIFT City corridor,
                every structure we build balances enduring engineering with calm
                everyday livability.
              </p>
              <p className="mt-4 text-sm leading-relaxed text-slate sm:text-base">
                SUNFLORA GROUP designs, engineers, and delivers residential
                towers, courtyard villas, and Grade-A commercial spaces directly
                from foundation to handover—alongside transparent joint
                developments with Ahmedabad landowners.
              </p>
              <div className="mt-8 flex flex-wrap gap-4">
                <PremiumButton href="/projects" variant="dark" size="lg">
                  <span>Explore Our Projects</span>
                  <ArrowRight className="arrow-r h-4 w-4" aria-hidden="true" />
                </PremiumButton>
                <PremiumButton
                  href="/contact?interest=Land+%2F+Joint+Development"
                  variant="outline-orange"
                  size="lg"
                >
                  <span>Land &amp; JV Partnerships</span>
                </PremiumButton>
              </div>
            </EditorialReveal>

            <div className="lg:col-span-6">
              <ImageClipReveal className="overflow-hidden rounded-[4px] border border-black/12 bg-brand-black-soft shadow-[0_24px_60px_-22px_rgba(0,0,0,0.22)]">
                <ParallaxFrame className="aspect-[4/3]">
                  <Image
                    src="/images/residential-sanctuary.jpg"
                    alt="SUNFLORA GROUP luxury residential interior"
                    fill
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="scale-105 object-cover"
                  />
                </ParallaxFrame>
              </ImageClipReveal>
            </div>
          </div>
        </Container>
      </Section>

      {/* Dark Architectural Pillars Monolith */}
      <Section tone="noir" spacing="editorial" grid grain>
        <Container>
          <Eyebrow index="02" tone="dark" className="mb-8">
            Founding Philosophy
          </Eyebrow>
          <div className="grid divide-y divide-white/12 overflow-hidden rounded-[4px] border border-white/12 bg-surface-charcoal md:grid-cols-3 md:divide-x md:divide-y-0">
            {PILLARS.map((pillar) => {
              const Icon = pillar.icon;
              return (
                <div
                  key={pillar.title}
                  className="group flex flex-col justify-between p-8 transition-colors hover:bg-surface-elevated sm:p-10"
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="tabular-nums font-editorial text-4xl font-medium text-ember">
                        {pillar.index}
                      </span>
                      <div className="flex h-10 w-10 items-center justify-center rounded-[2px] border border-white/15 bg-white/5 text-brand-orange">
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </div>
                    </div>
                    <h2 className="mt-8 font-editorial text-3xl font-medium text-white">
                      {pillar.title}
                    </h2>
                    <p className="mt-3 text-sm leading-relaxed text-slate-light">
                      {pillar.desc}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </Container>
      </Section>
    </RouteTransitionSurface>
  );
}
