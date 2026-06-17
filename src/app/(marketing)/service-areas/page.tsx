import type { Metadata } from "next";
import Link from "next/link";
import { MapPin, ChevronRight, ArrowRight, Phone, CheckCircle } from "lucide-react";
import { defaultSiteConfig } from "@/config/site";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

const config = defaultSiteConfig;

export const metadata: Metadata = {
  title: `Service Areas | ${config.companyName}`,
  description: `${config.companyName} provides professional tree care services throughout ${config.serviceAreaRegion}. View all towns and communities we serve.`,
};

function townToSlug(town: string): string {
  return town.toLowerCase().replace(/\s+/g, "-");
}

export default function ServiceAreasPage() {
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
            <span className="text-white font-medium">Service Areas</span>
          </nav>

          <div className="max-w-3xl">
            <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-green-300 font-body">
              {config.serviceAreaRegion}
            </p>
            <h1 className="font-heading text-4xl font-bold leading-tight text-white sm:text-5xl md:text-6xl">
              Service Areas
            </h1>
            <p className="mt-5 text-lg leading-relaxed text-green-100 md:text-xl">
              {config.companyName} is proud to serve homeowners and businesses throughout the{" "}
              {config.serviceAreaRegion}. Our ISA Certified Arborists bring{" "}
              {config.yearsInBusiness} years of professional tree care expertise directly to your
              neighborhood — from routine maintenance to 24/7 emergency response.
            </p>
          </div>
        </div>
      </section>

      {/* Towns Grid */}
      <section className="bg-background py-20 lg:py-28">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <Badge variant="secondary" className="mb-4">
              Coverage Area
            </Badge>
            <h2 className="font-heading font-bold text-4xl md:text-5xl text-foreground mb-4">
              Communities We Serve
            </h2>
            <p className="text-muted-foreground text-lg max-w-xl mx-auto font-body">
              Click any town below to see detailed information about our tree care services in your
              community.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {config.serviceArea.map((town) => {
              const slug = townToSlug(town);
              return (
                <Link
                  key={town}
                  href={`/service-areas/${slug}`}
                  className="group flex items-center justify-between gap-4 rounded-2xl border border-border bg-card px-6 py-5 shadow-sm hover:shadow-md hover:-translate-y-0.5 hover:border-primary/40 hover:bg-primary/5 transition-all duration-300"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center shrink-0 group-hover:bg-primary/20 transition-colors">
                      <MapPin className="w-5 h-5 text-primary" />
                    </div>
                    <div>
                      <p className="font-heading font-semibold text-foreground text-base leading-tight">
                        {town}
                      </p>
                      <p className="text-xs text-muted-foreground font-body mt-0.5">MA</p>
                    </div>
                  </div>
                  <ArrowRight className="w-4 h-4 text-muted-foreground group-hover:text-primary group-hover:translate-x-1 transition-all duration-200 shrink-0" />
                </Link>
              );
            })}
          </div>

          <p className="mt-12 text-center text-muted-foreground font-body text-sm">
            Don&apos;t see your town?{" "}
            <Link href="/contact" className="text-primary font-semibold hover:underline">
              Contact us
            </Link>{" "}
            — we may still be able to help.
          </p>
        </div>
      </section>

      {/* Why Choose Us — brief trust section */}
      <section className="bg-muted py-16 lg:py-20">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <h2 className="font-heading font-bold text-3xl md:text-4xl text-foreground mb-3">
              Trusted Across {config.serviceAreaRegion}
            </h2>
            <p className="text-muted-foreground text-lg font-body max-w-xl mx-auto">
              No matter which community you&apos;re in, you get the same expert service and
              commitment to quality.
            </p>
          </div>
          <div className="flex flex-wrap justify-center gap-x-8 gap-y-4">
            {[
              `ISA Certified Arborists`,
              `${config.yearsInBusiness}+ Years Experience`,
              `Licensed & Insured`,
              `Free Estimates`,
              `24/7 Emergency Response`,
              `BBB A+ Rated`,
            ].map((item) => (
              <div key={item} className="flex items-center gap-2 text-foreground">
                <CheckCircle className="w-5 h-5 text-primary shrink-0" />
                <span className="text-sm font-semibold font-body">{item}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Banner */}
      <section className="bg-primary py-20 md:py-24 relative overflow-hidden">
        <div
          className="absolute inset-0 pointer-events-none opacity-10"
          style={{
            background:
              "radial-gradient(ellipse 80% 60% at 50% 120%, #a7f3d0 0%, transparent 70%)",
          }}
        />
        <div className="relative z-10 max-w-3xl mx-auto px-4 sm:px-6 text-center">
          <h2 className="font-heading font-bold text-4xl md:text-5xl text-white mb-4 leading-tight">
            Ready to Get Started?
          </h2>
          <p className="text-green-100 text-xl leading-relaxed mb-10 font-body">
            Request a free estimate — we respond within 24 hours.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Button asChild variant="cta" size="xl">
              <a href={`tel:${config.phone}`} className="inline-flex items-center gap-2">
                <Phone className="w-5 h-5" />
                Call {config.phoneFormatted}
              </a>
            </Button>
            <Button
              asChild
              size="xl"
              className="border-2 border-white/80 text-white bg-white/10 hover:bg-white hover:text-primary"
            >
              <Link href="/contact">Request Estimate Online</Link>
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}
