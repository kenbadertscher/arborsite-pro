import type { Metadata } from "next";
import { Heart, Star, TreeDeciduous } from "lucide-react";
import { defaultSiteConfig } from "@/config/site";
import { ReviewButtons } from "./ReviewButtons";

const config = defaultSiteConfig;

export const metadata: Metadata = {
  title: `Thank You | ${config.companyName}`,
  description: `Thank you for choosing ${config.companyName}. We'd love to hear about your experience.`,
};

interface PageProps {
  searchParams: Promise<{ rid?: string }>;
}

export default async function ReviewPage({ searchParams }: PageProps) {
  const params = await searchParams;
  const requestId = params.rid ?? null;

  return (
    <main className="min-h-[calc(100vh-4rem)] bg-background flex flex-col">
      {/* Hero section */}
      <section className="bg-primary py-20 lg:py-28 relative overflow-hidden">
        <div
          className="absolute inset-0 pointer-events-none opacity-10"
          style={{
            background:
              "radial-gradient(ellipse 80% 60% at 50% 120%, #a7f3d0 0%, transparent 70%)",
          }}
        />
        <div className="relative max-w-3xl mx-auto px-6 text-center">
          {/* Logo mark */}
          <div className="inline-flex h-20 w-20 items-center justify-center rounded-2xl bg-white/15 mb-6">
            <TreeDeciduous className="h-10 w-10 text-white" />
          </div>
          <h1 className="font-heading font-bold text-4xl md:text-5xl text-white mb-4 leading-tight">
            Thank you for choosing<br />{config.companyName}!
          </h1>
          <p className="text-green-100 text-xl font-body leading-relaxed max-w-xl mx-auto">
            It was our pleasure to care for your property. We hope you&apos;re delighted
            with the results.
          </p>
        </div>
      </section>

      {/* Review request */}
      <section className="flex-1 py-16 lg:py-20">
        <div className="max-w-2xl mx-auto px-6 text-center">
          <div className="inline-flex h-14 w-14 items-center justify-center rounded-full bg-yellow-100 mb-5">
            <Heart className="h-7 w-7 text-yellow-600 fill-yellow-500" />
          </div>

          <h2 className="font-heading font-bold text-3xl text-foreground mb-4">
            How did we do?
          </h2>

          <p className="text-muted-foreground font-body text-lg leading-relaxed mb-2 max-w-lg mx-auto">
            Your feedback helps our small, family-owned business grow and helps other
            homeowners in {config.serviceAreaRegion} find trusted tree care.
          </p>

          <p className="text-muted-foreground font-body text-base leading-relaxed max-w-lg mx-auto">
            If you had a great experience, we&apos;d be incredibly grateful for a quick review.
            It only takes 30 seconds!
          </p>

          <ReviewButtons
            requestId={requestId}
            googleUrl={config.socialLinks.google ?? "#"}
            yelpUrl={config.socialLinks.yelp ?? "#"}
          />

          {/* Stars decoration */}
          <div className="flex items-center justify-center gap-1.5 mt-10">
            {[1, 2, 3, 4, 5].map((n) => (
              <Star key={n} className="h-6 w-6 text-yellow-400 fill-yellow-400" />
            ))}
          </div>
          <p className="text-sm text-muted-foreground font-body mt-3">
            {config.stats.find((s) => s.label.includes("Google"))?.value ?? "4.9★"} average rating
            from our customers
          </p>

          {/* Trust message */}
          <div className="mt-12 rounded-2xl bg-muted border border-border p-6 text-left">
            <p className="font-heading font-semibold text-foreground mb-2">
              A note from our team
            </p>
            <p className="text-sm text-muted-foreground font-body leading-relaxed">
              At {config.companyName}, every job matters to us. We&apos;re a family-owned
              business that has served {config.serviceAreaRegion} since {config.foundedYear},
              and we take tremendous pride in the quality of our work. Reviews from customers
              like you mean the world to us and our crew.
            </p>
            <p className="text-sm text-muted-foreground font-body leading-relaxed mt-3">
              — The {config.companyName} Team
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}
