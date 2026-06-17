import type { Metadata } from "next";
import { defaultSiteConfig } from "@/config/site";

const config = defaultSiteConfig;

export const metadata: Metadata = {
  title: "Terms of Service",
};

export default function TermsPage() {
  return (
    <div className="max-w-3xl mx-auto px-6 py-16">
      <h1 className="font-heading font-bold text-4xl text-foreground mb-4">Terms of Service</h1>
      <p className="text-muted-foreground mb-8">Last updated: January 1, 2025</p>

      <div className="space-y-8 text-foreground/80 leading-relaxed">
        <section>
          <h2 className="font-heading font-semibold text-xl text-foreground mb-3">Services</h2>
          <p>
            {config.companyName} provides professional tree care, removal, and lawn services in the {config.serviceAreaRegion}. All services are subject to site evaluation and a signed service agreement.
          </p>
        </section>
        <section>
          <h2 className="font-heading font-semibold text-xl text-foreground mb-3">Payment</h2>
          <p>
            Payment is due upon completion of services unless other arrangements have been made in writing. We accept credit cards, checks, and electronic payments through our customer portal.
          </p>
        </section>
        <section>
          <h2 className="font-heading font-semibold text-xl text-foreground mb-3">Contact</h2>
          <p>
            Questions about these terms? Contact us at{" "}
            <a href={`mailto:${config.email}`} className="text-primary hover:underline">{config.email}</a>.
          </p>
        </section>
      </div>
    </div>
  );
}
