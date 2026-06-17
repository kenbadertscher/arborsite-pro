import Link from "next/link";
import {
  Scissors,
  TreeDeciduous,
  Circle,
  Layers,
  AlertTriangle,
  Sprout,
  ChevronRight,
  PhoneCall,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { FinancingBadge } from "@/components/ui/FinancingBadge";
import { defaultSiteConfig } from "@/config/site";

export const metadata = { title: "Tree Care Services" };

const config = defaultSiteConfig;

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  Scissors,
  TreeDeciduous,
  Circle,
  Layers,
  AlertTriangle,
  Sprout,
};

const gradients = [
  "from-green-800 to-green-600",
  "from-emerald-800 to-emerald-600",
  "from-green-700 to-teal-600",
  "from-teal-800 to-green-700",
  "from-green-900 to-emerald-700",
  "from-emerald-700 to-green-500",
];

export default function ServicesPage() {
  return (
    <>
      {/* Page Hero */}
      <section className="bg-primary py-16 md:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {/* Breadcrumb */}
          <nav aria-label="Breadcrumb" className="mb-6 flex items-center gap-2 text-sm text-green-300">
            <Link href="/" className="hover:text-white transition-colors">
              Home
            </Link>
            <ChevronRight className="h-4 w-4" />
            <span className="text-white font-medium">Services</span>
          </nav>

          <div className="max-w-3xl">
            <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-green-300 font-body">
              ISA Certified Arborists
            </p>
            <h1 className="font-heading text-4xl font-bold leading-tight text-white sm:text-5xl md:text-6xl">
              Our Tree Care Services
            </h1>
            <p className="mt-5 text-lg leading-relaxed text-green-100 md:text-xl">
              {config.companyName} is fully licensed, insured, and ISA certified — delivering
              professional tree care across {config.serviceAreaRegion} since{" "}
              {config.foundedYear}. Every job is handled by trained arborists
              who prioritize your safety, your property, and the long-term
              health of your trees.
            </p>
          </div>
        </div>
      </section>

      {/* Service Sections — Alternating Layout */}
      <div className="bg-background">
        {config.services.map((service, index) => {
          const Icon = iconMap[service.icon] ?? Sprout;
          const isEven = index % 2 === 0;
          const gradient = gradients[index % gradients.length];

          return (
            <section
              key={service.id}
              id={service.slug}
              className={index % 2 === 0 ? "bg-background" : "bg-muted"}
            >
              <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 md:py-24 lg:px-8">
                <div
                  className={`flex flex-col gap-10 md:flex-row md:items-center md:gap-16 ${
                    isEven ? "" : "md:flex-row-reverse"
                  }`}
                >
                  {/* Image Placeholder */}
                  <div className="w-full md:w-2/5 shrink-0">
                    <div
                      className={`relative flex aspect-[4/3] w-full items-center justify-center rounded-2xl bg-gradient-to-br ${gradient} shadow-xl`}
                    >
                      <Icon className="h-24 w-24 text-white/80" />
                      <div className="absolute inset-0 rounded-2xl ring-1 ring-inset ring-white/10" />
                    </div>
                  </div>

                  {/* Content */}
                  <div className="flex-1">
                    <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-primary/10 px-4 py-1.5">
                      <Icon className="h-4 w-4 text-primary" />
                      <span className="text-sm font-semibold text-primary font-body">
                        Professional Service
                      </span>
                    </div>

                    <h2 className="font-heading text-3xl font-bold leading-tight text-foreground sm:text-4xl">
                      {service.name}
                    </h2>

                    <p className="mt-5 text-base leading-relaxed text-muted-foreground md:text-lg">
                      {service.longDescription}
                    </p>

                    <div className="mt-8">
                      <Button asChild variant="cta" size="lg">
                        <Link href={`/contact?service=${service.slug}`}>
                          Request a Quote
                        </Link>
                      </Button>
                    </div>
                  </div>
                </div>
              </div>
            </section>
          );
        })}
      </div>

      {/* Financing Banner */}
      <section className="bg-background py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <FinancingBadge variant="banner" />
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="bg-primary py-20 md:py-28">
        <div className="mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
          <div className="mb-6 inline-flex items-center justify-center rounded-full bg-white/10 p-4">
            <PhoneCall className="h-8 w-8 text-white" />
          </div>
          <h2 className="font-heading text-3xl font-bold text-white sm:text-4xl md:text-5xl">
            Not Sure What You Need?
          </h2>
          <p className="mx-auto mt-5 max-w-2xl text-lg leading-relaxed text-green-100">
            Our certified arborists will assess your trees and recommend the
            right service. No pressure — just honest, expert advice tailored
            to your property.
          </p>
          <div className="mt-10">
            <Button asChild variant="cta" size="lg">
              <Link href="/contact">Schedule a Free Consultation</Link>
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}
