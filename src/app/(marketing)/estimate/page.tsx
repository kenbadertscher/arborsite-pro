import type { Metadata } from "next";
import { Phone, MapPin, Clock, Award, ShieldCheck, BadgeCheck, Star } from "lucide-react";
import { defaultSiteConfig } from "@/config/site";
import { EstimateForm } from "./EstimateForm";

const config = defaultSiteConfig;

export const metadata: Metadata = {
  title: "Get a Free Estimate | " + config.companyName,
  description:
    "Request a free, no-obligation estimate from " +
    config.companyName +
    ". ISA Certified Arborists serving " +
    config.serviceAreaRegion +
    ".",
};

const trustBadges = [
  { icon: Award, label: "ISA Certified Arborist", sub: "International Society of Arboriculture" },
  { icon: ShieldCheck, label: "TCIA Accredited", sub: "Tree Care Industry Association" },
  { icon: BadgeCheck, label: "Licensed & Insured", sub: "MA License #A-1247 · $2M Liability" },
  { icon: Star, label: "BBB A+ Rating", sub: "Better Business Bureau Accredited" },
];

export default function EstimatePage() {
  return (
    <main className="bg-background">
      {/* Hero */}
      <section className="bg-primary py-16 lg:py-20 relative overflow-hidden">
        <div
          className="absolute inset-0 pointer-events-none opacity-10"
          style={{
            background:
              "radial-gradient(ellipse 80% 60% at 50% 120%, #a7f3d0 0%, transparent 70%)",
          }}
        />
        <div className="relative max-w-6xl mx-auto px-6 text-center">
          <p className="text-green-300 text-sm font-semibold font-body uppercase tracking-widest mb-3">
            No Obligation · No Pressure
          </p>
          <h1 className="font-heading font-bold text-4xl md:text-5xl lg:text-6xl text-white mb-4 leading-tight">
            Get a Free Estimate
          </h1>
          <p className="text-green-100 text-xl font-body max-w-xl mx-auto leading-relaxed">
            Tell us about your project and we&apos;ll respond within one business day with a
            detailed, written estimate — at no charge.
          </p>
        </div>
      </section>

      {/* Content */}
      <section className="py-16 lg:py-20">
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-10 lg:gap-14">
            {/* Form — takes 2 cols */}
            <div className="lg:col-span-2">
              <EstimateForm services={config.services} />
            </div>

            {/* Sidebar */}
            <aside className="flex flex-col gap-6">
              {/* Contact info */}
              <div className="rounded-2xl border border-border bg-card p-6 shadow-sm">
                <h3 className="font-heading font-bold text-lg text-foreground mb-4">
                  Prefer to call?
                </h3>
                <a
                  href={`tel:${config.phone}`}
                  className="flex items-center gap-3 text-primary font-semibold font-body text-lg hover:text-secondary transition-colors mb-5"
                >
                  <Phone className="h-5 w-5 shrink-0" />
                  {config.phoneFormatted}
                </a>
                <div className="space-y-2 text-sm font-body text-muted-foreground">
                  <div className="flex items-start gap-2.5">
                    <Clock className="h-4 w-4 text-primary shrink-0 mt-0.5" />
                    <div>
                      <p>{config.businessHours.weekdays}</p>
                      <p>{config.businessHours.saturday}</p>
                      <p>{config.businessHours.sunday}</p>
                      <p className="text-primary font-medium mt-1">{config.businessHours.emergency}</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-2.5 mt-3">
                    <MapPin className="h-4 w-4 text-primary shrink-0 mt-0.5" />
                    <p>{config.address.full}</p>
                  </div>
                </div>
              </div>

              {/* Trust badges */}
              <div className="rounded-2xl border border-border bg-card p-6 shadow-sm">
                <h3 className="font-heading font-bold text-lg text-foreground mb-4">
                  Why choose us?
                </h3>
                <ul className="space-y-4">
                  {trustBadges.map(({ icon: Icon, label, sub }) => (
                    <li key={label} className="flex items-start gap-3">
                      <div className="h-9 w-9 rounded-lg bg-primary/10 flex items-center justify-center shrink-0 mt-0.5">
                        <Icon className="h-4 w-4 text-primary" />
                      </div>
                      <div>
                        <p className="font-heading font-semibold text-sm text-foreground leading-tight">
                          {label}
                        </p>
                        <p className="text-xs text-muted-foreground font-body mt-0.5">{sub}</p>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Years in business */}
              <div className="rounded-2xl bg-primary/5 border border-primary/20 p-6">
                <p className="font-heading font-bold text-4xl text-primary mb-1">
                  {config.yearsInBusiness}+
                </p>
                <p className="font-body font-medium text-foreground text-sm">
                  Years serving {config.serviceAreaRegion}
                </p>
                <p className="text-xs text-muted-foreground font-body mt-1">
                  Family-owned since {config.foundedYear}
                </p>
              </div>
            </aside>
          </div>
        </div>
      </section>
    </main>
  );
}
