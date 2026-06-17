import Link from "next/link";
import {
  Award,
  ShieldCheck,
  BadgeCheck,
  Star,
  Leaf,
  HeartHandshake,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { defaultSiteConfig } from "@/config/site";

export const metadata = { title: "About Us" };

const config = defaultSiteConfig;

const certIconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  Award,
  ShieldCheck,
  BadgeCheck,
  Star,
};

const teamValues = [
  {
    icon: ShieldCheck,
    title: "Safety First",
    description:
      "Every crew member is trained in ANSI Z133 safety standards. We never cut corners — your family, home, and our team go home safe every single day.",
  },
  {
    icon: Leaf,
    title: "Environmental Care",
    description:
      "We respect the ecosystems around us. From selective pruning that preserves tree health to responsible debris disposal, sustainability guides every decision we make.",
  },
  {
    icon: HeartHandshake,
    title: "Customer Focus",
    description:
      "We listen before we act. Our arborists walk your property with you, explain options clearly, and only recommend what your trees actually need.",
  },
];

export default function AboutPage() {
  return (
    <>
      {/* Hero */}
      <section className="bg-primary py-16 md:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-green-300 font-body">
              Established {config.foundedYear}
            </p>
            <h1 className="font-heading text-4xl font-bold leading-tight text-white sm:text-5xl md:text-6xl">
              About {config.companyName}
            </h1>
            <p className="mt-5 text-lg leading-relaxed text-green-100 md:text-xl">
              A family-owned tree care company built on integrity, expertise, and
              a genuine love for the landscapes we protect. Serving{" "}
              {config.serviceAreaRegion} for over {config.yearsInBusiness} years.
            </p>
          </div>
        </div>
      </section>

      {/* Our Story */}
      <section className="bg-background py-16 md:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-12 md:flex-row md:items-start md:gap-16">
            {/* Story Text */}
            <div className="flex-1">
              <h2 className="font-heading text-3xl font-bold text-foreground sm:text-4xl">
                Our Story
              </h2>
              <div className="mt-6 space-y-5 text-base leading-relaxed text-muted-foreground md:text-lg">
                <p>
                  {config.companyName} was founded in {config.foundedYear} with
                  a simple promise: give South Shore homeowners access to
                  certified arborists who treat every property as if it were
                  their own. What started as a two-person crew has grown into
                  a full-service tree care company — but our family-owned
                  values have never changed.
                </p>
                <p>
                  Our ISA Certified Arborists bring science-based expertise to
                  every assessment, pruning cut, and removal. We study the
                  biology of trees, understand how local soils and climate
                  affect growth, and use that knowledge to make recommendations
                  that are right for your trees — not just the easiest or most
                  profitable option.
                </p>
                <p>
                  Safety is non-negotiable at {config.companyName}. Our crews
                  train continuously, carry $2M in liability insurance, and
                  follow ANSI Z133 safety standards on every job. We also work
                  closely with homeowners and insurance companies after storm
                  events, because we know that emergencies are stressful enough
                  without fighting your contractor.
                </p>
              </div>
            </div>

            {/* Stats Grid */}
            <div className="w-full shrink-0 md:w-80">
              <div className="grid grid-cols-2 gap-4">
                {config.stats.map((stat) => (
                  <div
                    key={stat.label}
                    className="flex flex-col items-center justify-center rounded-2xl border border-border bg-card p-6 text-center shadow-sm"
                  >
                    <span className="font-heading text-4xl font-bold text-primary">
                      {stat.value}
                    </span>
                    <span className="mt-2 text-sm font-medium text-muted-foreground font-body">
                      {stat.label}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Certifications */}
      <section className="bg-muted py-16 md:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-12 text-center">
            <h2 className="font-heading text-3xl font-bold text-foreground sm:text-4xl">
              Our Certifications
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-muted-foreground md:text-lg">
              We hold the industry's most respected credentials so you can hire
              with complete confidence.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {config.certifications.map((cert) => {
              const Icon = certIconMap[cert.icon] ?? Award;
              return (
                <Card key={cert.id} className="text-center transition-shadow hover:shadow-md">
                  <div className="flex flex-col items-center p-8">
                    <div className="mb-5 flex h-16 w-16 items-center justify-center rounded-full bg-primary/10">
                      <Icon className="h-8 w-8 text-primary" />
                    </div>
                    <h3 className="font-heading text-lg font-semibold text-foreground">
                      {cert.name}
                    </h3>
                    <p className="mt-2 text-sm text-muted-foreground font-body">
                      {cert.subtitle}
                    </p>
                  </div>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* Team Values */}
      <section className="bg-background py-16 md:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-12 text-center">
            <h2 className="font-heading text-3xl font-bold text-foreground sm:text-4xl">
              Our Team Values
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-muted-foreground md:text-lg">
              The principles that guide how we show up for our customers every
              single day.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
            {teamValues.map((value) => {
              const Icon = value.icon;
              return (
                <Card key={value.title} className="transition-shadow hover:shadow-md">
                  <CardContent className="p-8">
                    <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-xl bg-primary/10">
                      <Icon className="h-7 w-7 text-primary" />
                    </div>
                    <h3 className="font-heading text-xl font-semibold text-foreground">
                      {value.title}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                      {value.description}
                    </p>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* Service Area */}
      <section className="bg-muted py-16 md:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-10 text-center">
            <h2 className="font-heading text-3xl font-bold text-foreground sm:text-4xl">
              Proudly Serving the South Shore
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-muted-foreground md:text-lg">
              We provide professional tree care services throughout{" "}
              {config.serviceAreaRegion}. Not sure if we cover your area?
              Give us a call.
            </p>
          </div>

          <div className="flex flex-wrap justify-center gap-3">
            {config.serviceArea.map((town) => (
              <Badge
                key={town}
                variant="success"
                className="px-4 py-2 text-sm font-semibold"
              >
                {town}
              </Badge>
            ))}
          </div>
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="bg-primary py-20 md:py-28">
        <div className="mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
          <h2 className="font-heading text-3xl font-bold text-white sm:text-4xl md:text-5xl">
            Ready to Work Together?
          </h2>
          <p className="mx-auto mt-5 max-w-xl text-lg leading-relaxed text-green-100">
            Contact us today for a free, no-obligation estimate. Our certified
            arborists are ready to help with any tree care need.
          </p>
          <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Button asChild variant="cta" size="lg">
              <Link href="/contact">Get a Free Estimate</Link>
            </Button>
            <Button asChild variant="outline" size="lg" className="border-white text-white hover:bg-white hover:text-primary">
              <a href={`tel:${config.phone}`}>{config.phoneFormatted}</a>
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}
