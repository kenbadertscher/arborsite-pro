import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import {
  Scissors,
  TreeDeciduous,
  CircleDot,
  Layers,
  AlertTriangle,
  Sprout,
  Award,
  ShieldCheck,
  BadgeCheck,
  Star,
  CheckCircle,
  Phone,
  ArrowRight,
  ChevronRight,
  MapPin,
} from "lucide-react";
import { defaultSiteConfig } from "@/config/site";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
  CardFooter,
} from "@/components/ui/card";

const config = defaultSiteConfig;

const serviceIconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  Scissors,
  TreeDeciduous,
  Circle: CircleDot,
  Layers,
  AlertTriangle,
  Sprout,
};

const certIconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  Award,
  ShieldCheck,
  BadgeCheck,
  Star,
};

function townToSlug(town: string): string {
  return town.toLowerCase().replace(/\s+/g, "-");
}

function slugToTown(slug: string): string | undefined {
  return config.serviceArea.find((town) => townToSlug(town) === slug);
}

export async function generateStaticParams() {
  return config.serviceArea.map((town) => ({
    town: townToSlug(town),
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ town: string }>;
}): Promise<Metadata> {
  const { town: slug } = await params;
  const townName = slugToTown(slug);

  if (!townName) {
    return { title: "Not Found" };
  }

  const topServices = config.services
    .slice(0, 3)
    .map((s) => s.name)
    .join(", ");

  return {
    title: `${townName} Tree Service | ${config.companyName}`,
    description: `Looking for professional tree care in ${townName}, MA? ${config.companyName} is your local ISA Certified Arborist serving ${townName} and the ${config.serviceAreaRegion}. Expert ${topServices}, and more. Free estimates.`,
  };
}

export default async function TownPage({
  params,
}: {
  params: Promise<{ town: string }>;
}) {
  const { town: slug } = await params;
  const townName = slugToTown(slug);

  if (!townName) {
    notFound();
  }

  const topServiceNames = config.services
    .slice(0, 3)
    .map((s) => s.name)
    .join(", ");

  // Schema.org LocalBusiness JSON-LD
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    "@id": `https://canopytreeandlawn.com/service-areas/${slug}`,
    name: config.companyName,
    description: `${config.companyName} provides professional tree care services in ${townName}, MA. ISA Certified Arborists offering ${topServiceNames} and more.`,
    url: `https://canopytreeandlawn.com/service-areas/${slug}`,
    telephone: `+1-${config.phone}`,
    email: config.email,
    address: {
      "@type": "PostalAddress",
      streetAddress: config.address.street,
      addressLocality: config.address.city,
      addressRegion: config.address.state,
      postalCode: config.address.zip,
      addressCountry: "US",
    },
    areaServed: {
      "@type": "City",
      name: townName,
      addressRegion: "MA",
      addressCountry: "US",
    },
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
        opens: "07:00",
        closes: "18:00",
      },
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Saturday"],
        opens: "08:00",
        closes: "16:00",
      },
    ],
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: "4.9",
      reviewCount: "87",
    },
    hasCredential: [
      { "@type": "EducationalOccupationalCredential", credentialCategory: "ISA Certified Arborist" },
      { "@type": "EducationalOccupationalCredential", credentialCategory: "TCIA Accredited" },
    ],
    foundingDate: String(config.foundedYear),
  };

  return (
    <>
      {/* JSON-LD */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* Page Hero */}
      <section className="bg-primary py-16 md:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {/* Breadcrumb */}
          <nav aria-label="Breadcrumb" className="mb-6 flex items-center gap-2 text-sm text-green-300 flex-wrap">
            <Link href="/" className="hover:text-white transition-colors">
              Home
            </Link>
            <ChevronRight className="h-4 w-4 shrink-0" />
            <Link href="/service-areas" className="hover:text-white transition-colors">
              Service Areas
            </Link>
            <ChevronRight className="h-4 w-4 shrink-0" />
            <span className="text-white font-medium">{townName}</span>
          </nav>

          <div className="max-w-3xl">
            <div className="mb-4 inline-flex items-center gap-2 bg-white/10 border border-white/20 rounded-full px-4 py-1.5">
              <MapPin className="w-4 h-4 text-green-300" />
              <span className="text-green-100 text-sm font-medium font-body tracking-wide">
                {townName}, MA · {config.serviceAreaRegion}
              </span>
            </div>
            <h1 className="font-heading text-4xl font-bold leading-tight text-white sm:text-5xl md:text-6xl">
              Tree Services in {townName}, MA
            </h1>
            <p className="mt-5 text-lg leading-relaxed text-green-100 md:text-xl">
              Looking for professional tree care in {townName}? {config.companyName} is your local,
              ISA Certified Arborist serving {townName} and the surrounding{" "}
              {config.serviceAreaRegion}. With {config.yearsInBusiness} years of experience, our
              licensed and insured team delivers expert tree trimming, removal, stump grinding, and
              more — with free estimates and 24/7 emergency response.
            </p>
            <div className="mt-8 flex flex-col sm:flex-row gap-4">
              <Button asChild variant="cta" size="xl">
                <Link href="/contact">Get a Free Estimate</Link>
              </Button>
              <Button
                asChild
                size="xl"
                className="border-2 border-white/80 text-white bg-white/10 hover:bg-white hover:text-primary"
              >
                <a href={`tel:${config.phone}`} className="inline-flex items-center gap-2">
                  <Phone className="w-5 h-5" />
                  {config.phoneFormatted}
                </a>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="bg-background py-20 lg:py-28">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <Badge variant="secondary" className="mb-4">
              Our Services
            </Badge>
            <h2 className="font-heading font-bold text-4xl md:text-5xl text-foreground mb-4">
              Tree Care Services in {townName}
            </h2>
            <p className="text-muted-foreground text-lg max-w-xl mx-auto font-body">
              From routine maintenance to emergency response, our certified team handles every
              aspect of tree care for {townName} homeowners and businesses.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {config.services.map((service) => {
              const Icon = serviceIconMap[service.icon] ?? Sprout;
              return (
                <Card
                  key={service.id}
                  className="group flex flex-col hover:shadow-lg hover:-translate-y-1 transition-all duration-300 border-border"
                >
                  <CardHeader>
                    <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-2 group-hover:bg-primary/20 transition-colors">
                      <Icon className="w-6 h-6 text-primary" />
                    </div>
                    <CardTitle className="text-xl">{service.name}</CardTitle>
                  </CardHeader>
                  <CardContent className="flex-1">
                    <CardDescription className="text-base leading-relaxed">
                      {service.shortDescription}
                    </CardDescription>
                  </CardContent>
                  <CardFooter>
                    <Link
                      href={`/services/${service.slug}`}
                      className="inline-flex items-center gap-1.5 text-primary font-semibold font-body text-sm hover:gap-2.5 transition-all duration-200"
                    >
                      Learn More
                      <ArrowRight className="w-4 h-4" />
                    </Link>
                  </CardFooter>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* Why Choose Us in [Town] */}
      <section className="bg-muted py-20 lg:py-28">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <Badge variant="default" className="mb-4">
              Why Choose Us
            </Badge>
            <h2 className="font-heading font-bold text-4xl md:text-5xl text-foreground mb-4">
              Why Choose {config.companyName} in {townName}?
            </h2>
            <p className="text-muted-foreground text-lg max-w-xl mx-auto font-body">
              {townName} residents trust us for our credentials, reliability, and genuine commitment
              to protecting their properties and landscapes.
            </p>
          </div>

          {/* Certifications */}
          <div className="flex flex-wrap justify-center gap-4 mb-14">
            {config.certifications.map((cert) => {
              const Icon = certIconMap[cert.icon] ?? Award;
              return (
                <div
                  key={cert.id}
                  className="flex items-center gap-3 bg-card border border-border rounded-xl px-5 py-4 hover:border-primary/30 hover:bg-primary/5 transition-all"
                >
                  <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
                    <Icon className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <p className="font-heading font-semibold text-sm text-foreground leading-tight">
                      {cert.name}
                    </p>
                    <p className="text-xs text-muted-foreground font-body mt-0.5">{cert.subtitle}</p>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Trust signals grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                icon: Award,
                title: `ISA Certified Arborists in ${townName}`,
                description: `Our ISA-certified team brings science-based arboricultural expertise to every job in ${townName}. Every cut and treatment follows industry best practices to protect your trees and property.`,
              },
              {
                icon: ShieldCheck,
                title: "Locally Rooted, Fully Insured",
                description: `We've been serving ${config.serviceAreaRegion} since ${config.foundedYear} — that's ${config.yearsInBusiness} years of local knowledge. We carry $2M in liability coverage and full workers' comp, so you're protected throughout.`,
              },
              {
                icon: Star,
                title: "4.9★ Rated by Your Neighbors",
                description: `${townName} homeowners consistently rate us 5 stars for professionalism, clean work, and honest pricing. We respond within 24 hours and never start work without a clear, written estimate.`,
              },
            ].map(({ icon: Icon, title, description }) => (
              <div
                key={title}
                className="flex flex-col items-center text-center p-8 rounded-2xl bg-card border border-border shadow-sm hover:shadow-md transition-shadow"
              >
                <div className="w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center mb-5">
                  <Icon className="w-8 h-8 text-primary" />
                </div>
                <h3 className="font-heading font-semibold text-xl text-foreground mb-3">{title}</h3>
                <p className="text-muted-foreground leading-relaxed font-body">{description}</p>
              </div>
            ))}
          </div>

          {/* Stats bar */}
          <div className="mt-14 grid grid-cols-2 md:grid-cols-4 gap-6 bg-card border border-border rounded-2xl p-8">
            {config.stats.map((stat) => (
              <div key={stat.label} className="flex flex-col items-center text-center gap-1">
                <span className="font-heading font-bold text-4xl text-primary leading-none">
                  {stat.value}
                </span>
                <span className="text-muted-foreground text-sm font-medium font-body uppercase tracking-widest">
                  {stat.label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Nearby Service Areas */}
      <section className="bg-background py-16 border-y border-border">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-muted-foreground text-sm font-semibold uppercase tracking-widest mb-6 font-body">
            We Also Serve
          </p>
          <div className="flex flex-wrap justify-center gap-2">
            {config.serviceArea
              .filter((t) => t !== townName)
              .map((t) => (
                <Link
                  key={t}
                  href={`/service-areas/${townToSlug(t)}`}
                  className="inline-flex items-center bg-muted border border-border text-foreground font-medium font-body text-sm px-4 py-2 rounded-full hover:bg-primary hover:text-white hover:border-primary transition-all duration-200"
                >
                  {t}, MA
                </Link>
              ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-primary py-20 md:py-28 relative overflow-hidden">
        <div
          className="absolute inset-0 pointer-events-none opacity-10"
          style={{
            background:
              "radial-gradient(ellipse 80% 60% at 50% 120%, #a7f3d0 0%, transparent 70%)",
          }}
        />
        <div className="relative z-10 max-w-3xl mx-auto px-4 sm:px-6 text-center">
          <h2 className="font-heading font-bold text-4xl md:text-5xl text-white mb-4 leading-tight">
            Ready to Get Started in {townName}?
          </h2>
          <p className="text-green-100 text-xl leading-relaxed mb-4 font-body">
            Request a free estimate today — we respond within 24 hours. Or call us now for
            immediate assistance.
          </p>
          <p className="text-green-200 text-base mb-10 font-body">
            <CheckCircle className="inline w-4 h-4 mr-1.5 text-green-300" />
            No obligation · Free written estimate · Licensed &amp; insured
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Button asChild variant="cta" size="xl">
              <Link href="/contact">Request a Free Estimate</Link>
            </Button>
            <Button
              asChild
              size="xl"
              className="border-2 border-white/80 text-white bg-white/10 hover:bg-white hover:text-primary"
            >
              <a href={`tel:${config.phone}`} className="inline-flex items-center gap-2">
                <Phone className="w-5 h-5" />
                {config.phoneFormatted}
              </a>
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}
