import type { Metadata } from "next";
import { Suspense } from "react";
import { Phone, Mail, MapPin, Clock, AlertTriangle } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { FinancingBadge } from "@/components/ui/FinancingBadge";
import { defaultSiteConfig } from "@/config/site";
import { ContactForm } from "./ContactForm";

export const metadata: Metadata = {
  title: "Contact Us — Free Estimate",
};

const config = defaultSiteConfig;

export default function ContactPage() {
  return (
    <>
      {/* Page Header */}
      <section className="bg-primary py-14 md:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-green-300 font-body">
            Free Estimates
          </p>
          <h1 className="font-heading text-4xl font-bold text-white sm:text-5xl">
            Contact Us
          </h1>
          <p className="mt-4 max-w-xl text-lg text-green-100">
            Ready to get started? Fill out the form and one of our certified
            arborists will reach out within one business day.
          </p>
        </div>
      </section>

      {/* Main Content */}
      <section className="bg-background py-16 md:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-12 lg:flex-row lg:gap-16">
            {/* Left: Contact Form */}
            <div className="flex-1">
              <Suspense fallback={
                <div className="rounded-2xl border border-border bg-card p-8 shadow-sm animate-pulse h-96" />
              }>
                <ContactForm />
              </Suspense>
            </div>

            {/* Right: Contact Info */}
            <div className="w-full lg:w-96 shrink-0 space-y-6">
              {/* Phone */}
              <div className="rounded-2xl border border-border bg-card p-6 shadow-sm">
                <div className="flex items-center gap-3 mb-4">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10">
                    <Phone className="h-5 w-5 text-primary" />
                  </div>
                  <h3 className="font-heading text-lg font-semibold text-foreground">
                    Call Us
                  </h3>
                </div>
                <a
                  href={`tel:${config.phone}`}
                  className="text-3xl font-heading font-bold text-primary hover:text-[#116a33] transition-colors"
                >
                  {config.phoneFormatted}
                </a>
                <p className="mt-1 text-sm text-muted-foreground">
                  {config.businessHours.emergency}
                </p>
              </div>

              {/* Email */}
              <div className="rounded-2xl border border-border bg-card p-6 shadow-sm">
                <div className="flex items-center gap-3 mb-4">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10">
                    <Mail className="h-5 w-5 text-primary" />
                  </div>
                  <h3 className="font-heading text-lg font-semibold text-foreground">
                    Email Us
                  </h3>
                </div>
                <a
                  href={`mailto:${config.email}`}
                  className="text-base font-medium text-primary hover:underline break-all"
                >
                  {config.email}
                </a>
              </div>

              {/* Address */}
              <div className="rounded-2xl border border-border bg-card p-6 shadow-sm">
                <div className="flex items-center gap-3 mb-4">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10">
                    <MapPin className="h-5 w-5 text-primary" />
                  </div>
                  <h3 className="font-heading text-lg font-semibold text-foreground">
                    Our Location
                  </h3>
                </div>
                <address className="not-italic text-base text-muted-foreground leading-relaxed">
                  {config.address.street}
                  <br />
                  {config.address.city}, {config.address.state}{" "}
                  {config.address.zip}
                </address>
              </div>

              {/* Business Hours */}
              <div className="rounded-2xl border border-border bg-card p-6 shadow-sm">
                <div className="flex items-center gap-3 mb-4">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10">
                    <Clock className="h-5 w-5 text-primary" />
                  </div>
                  <h3 className="font-heading text-lg font-semibold text-foreground">
                    Business Hours
                  </h3>
                </div>
                <ul className="space-y-2 text-sm font-body text-muted-foreground">
                  <li>{config.businessHours.weekdays}</li>
                  <li>{config.businessHours.saturday}</li>
                  <li>{config.businessHours.sunday}</li>
                </ul>
              </div>

              {/* Emergency Callout */}
              <div className="rounded-2xl bg-accent/10 border border-accent/30 p-6">
                <div className="flex items-start gap-3">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-accent/20">
                    <AlertTriangle className="h-5 w-5 text-accent" />
                  </div>
                  <div>
                    <h3 className="font-heading text-base font-semibold text-foreground">
                      24/7 Emergency Service
                    </h3>
                    <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                      Storm damage or a dangerous hanging limb? Don&apos;t wait.
                      Call our emergency line any time, day or night.
                    </p>
                    <a
                      href={`tel:${config.phone}`}
                      className="mt-3 inline-block text-sm font-semibold text-accent hover:underline"
                    >
                      {config.phoneFormatted} →
                    </a>
                  </div>
                </div>
              </div>

              {/* Financing Badge */}
              <div className="rounded-2xl border border-border bg-card p-6 shadow-sm">
                <p className="mb-3 text-sm font-semibold text-foreground font-heading">
                  Flexible Payment Options
                </p>
                <p className="mb-4 text-sm text-muted-foreground font-body leading-relaxed">
                  Don&apos;t let budget hold you back. We offer financing through
                  Wisetack — apply with no hard credit check in seconds.
                </p>
                <FinancingBadge variant="badge" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Service Area */}
      <section className="bg-muted py-14 md:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-8 text-center">
            <h2 className="font-heading text-2xl font-bold text-foreground sm:text-3xl">
              Areas We Serve
            </h2>
            <p className="mt-3 text-base text-muted-foreground">
              Providing professional tree care throughout {config.serviceAreaRegion}.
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
          <p className="mt-6 text-center text-sm text-muted-foreground">
            Don&apos;t see your town?{" "}
            <a
              href={`tel:${config.phone}`}
              className="font-medium text-primary hover:underline"
            >
              Call us
            </a>{" "}
            — we may still be able to help.
          </p>
        </div>
      </section>
    </>
  );
}
