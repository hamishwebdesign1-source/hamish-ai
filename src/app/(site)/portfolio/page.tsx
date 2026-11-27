import Link from "next/link";
import Image from "next/image";
import type { Metadata } from "next";
import { ArrowRight } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { PageHero } from "@/components/page-hero";
import { Reveal } from "@/components/reveal";
import { caseStudies } from "@/lib/case-studies-data";
import { PortfolioJsonLd } from "@/components/seo/portfolio-json-ld";

export const metadata: Metadata = {
  title: "Portfolio | Hamish AI",
  description:
    "Case studies showing what AI-powered web design and automation looks like for Edinburgh restaurants, trades, hotels, gyms, and professional services.",
  alternates: { canonical: "/portfolio" },
};

export default function PortfolioPage() {
  return (
    <>
      <PortfolioJsonLd />
      <PageHero
        eyebrow="Portfolio"
        title="Concept builds you can actually click through."
        description="Illustrative projects built to demonstrate the range of redesigns and AI features on offer — not real clients yet. Each one links to a fully working live site, not a static mock-up."
        visual={
          <div className="relative mx-auto h-64 w-full max-w-sm">
            {[caseStudies[0], caseStudies[2], caseStudies[3]].map((study, i) => (
              <div
                key={study.slug}
                className={`absolute w-44 overflow-hidden rounded-lg border border-border shadow-xl ${
                  i === 0
                    ? "top-10 left-0 -rotate-6"
                    : i === 1
                      ? "top-0 right-0 rotate-3"
                      : "bottom-0 left-20 -rotate-2"
                }`}
              >
                <div
                  className="relative aspect-[3/2] w-full"
                  style={{
                    backgroundImage: `linear-gradient(135deg, ${study.accentFrom}, ${study.accentTo})`,
                  }}
                >
                  {study.signatureImage && (
                    <Image
                      src={study.signatureImage}
                      alt={`${study.name} — case study preview`}
                      fill
                      sizes="180px"
                      className="object-cover"
                    />
                  )}
                </div>
              </div>
            ))}
          </div>
        }
      />

      <section className="mx-auto max-w-6xl px-6 py-12 md:py-16">
        <div className="grid gap-6 sm:grid-cols-2">
          {caseStudies.map((study, i) => (
            <Reveal key={study.slug} delay={i * 60} className="h-full">
              <Link
                href={`/portfolio/${study.slug}`}
                className="card-interactive group flex h-full flex-col overflow-hidden rounded-xl border border-border bg-background hover:shadow-xl"
              >
                <div
                  className="relative h-40 w-full overflow-hidden"
                  style={{
                    backgroundImage: `linear-gradient(135deg, ${study.accentFrom}, ${study.accentTo})`,
                  }}
                >
                  {study.signatureImage && (
                    <Image
                      src={study.signatureImage}
                      alt={`${study.name} — case study preview`}
                      fill
                      sizes="(min-width: 640px) 50vw, 100vw"
                      className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.06]"
                    />
                  )}
                  {study.stats[0] && (
                    <div className="absolute right-3 bottom-3 rounded-full bg-background/90 px-3 py-1 text-xs font-medium text-foreground backdrop-blur-sm">
                      {study.stats[0].value}{" "}
                      <span className="text-muted-foreground">{study.stats[0].label}</span>
                    </div>
                  )}
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <Badge variant="outline" className="mb-3 w-fit font-mono text-[10px] tracking-wide uppercase">
                    {study.industry}
                  </Badge>
                  <h2 className="font-heading text-2xl font-medium">{study.name}</h2>
                  <p className="mt-2 line-clamp-2 text-sm text-muted-foreground">
                    {study.overview}
                  </p>
                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {study.aiFeatures.slice(0, 2).map((f) => (
                      <span
                        key={f.title}
                        className="rounded-full bg-secondary/70 px-2.5 py-1 text-xs text-muted-foreground"
                      >
                        {f.title}
                      </span>
                    ))}
                  </div>
                  <span className="mt-5 inline-flex items-center gap-1 text-sm font-medium text-accent">
                    View case study
                    <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
                  </span>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>
    </>
  );
}
