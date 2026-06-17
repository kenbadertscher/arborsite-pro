import type { Metadata } from "next";
import { defaultSiteConfig } from "@/config/site";

const config = defaultSiteConfig;

export const metadata: Metadata = {
  title: "Privacy Policy",
};

export default function PrivacyPage() {
  return (
    <div className="max-w-3xl mx-auto px-6 py-16">
      <h1 className="font-heading font-bold text-4xl text-foreground mb-4">Privacy Policy</h1>
      <p className="text-muted-foreground mb-8">Last updated: January 1, 2025</p>

      <div className="prose prose-green max-w-none space-y-8 text-foreground/80 leading-relaxed">
        <section>
          <h2 className="font-heading font-semibold text-xl text-foreground mb-3">Information We Collect</h2>
          <p>
            {config.companyName} collects information you provide directly to us, such as your name, phone number, email address, and the details of your service request when you contact us for an estimate or use our customer portal.
          </p>
        </section>
        <section>
          <h2 className="font-heading font-semibold text-xl text-foreground mb-3">How We Use Your Information</h2>
          <p>
            We use the information we collect to provide, maintain, and improve our tree care services, communicate with you about appointments and invoices, and send service reminders. We do not sell your personal information to third parties.
          </p>
        </section>
        <section>
          <h2 className="font-heading font-semibold text-xl text-foreground mb-3">Contact Us</h2>
          <p>
            If you have questions about this Privacy Policy, please contact us at{" "}
            <a href={`mailto:${config.email}`} className="text-primary hover:underline">{config.email}</a>{" "}
            or call {config.phoneFormatted}.
          </p>
        </section>
      </div>
    </div>
  );
}
