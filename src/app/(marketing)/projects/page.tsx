import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { defaultSiteConfig } from "@/config/site";

const config = defaultSiteConfig;

const projects = [
  {
    id: "oak-crown-reduction",
    title: "Large Oak Crown Reduction",
    service: "Tree Trimming & Pruning",
    location: "Stoughton, MA",
    description:
      "A 90-year-old white oak with significant deadwood and overextended scaffold branches. We performed a 25% crown reduction and full deadwood removal, dramatically improving structure and light penetration to the lawn below.",
    beforeGradient: "linear-gradient(145deg, #2d4a1e 0%, #1a2e10 100%)",
    afterGradient: "linear-gradient(145deg, #1a4d2e 0%, #0c3d1f 100%)",
  },
  {
    id: "storm-emergency-canton",
    title: "Post-Storm Emergency Removal",
    service: "Emergency Tree Service",
    location: "Canton, MA",
    description:
      "A 60-foot silver maple split during a nor'easter, with a major co-dominant stem resting on the roof. Our crew mobilized within 2 hours, safely removed the hanging section, and had the property cleared by morning.",
    beforeGradient: "linear-gradient(145deg, #3d2000 0%, #1a0e00 100%)",
    afterGradient: "linear-gradient(145deg, #1a4d2e 0%, #071a0d 100%)",
  },
  {
    id: "lot-clearing-sharon",
    title: "Residential Lot Clearing",
    service: "Lot Clearing",
    location: "Sharon, MA",
    description:
      "Half-acre overgrown lot cleared for new construction. Removed 40+ trees and brush, ground all stumps, and graded the area. Completed in 3 days on schedule for the builder's foundation pour.",
    beforeGradient: "linear-gradient(145deg, #2a3d1a 0%, #141e0c 100%)",
    afterGradient: "linear-gradient(145deg, #15803d20 0%, #f7f7f7 100%)",
  },
  {
    id: "stump-grinding-braintree",
    title: "Multi-Stump Grinding Project",
    service: "Stump Grinding",
    location: "Braintree, MA",
    description:
      "Seven stumps across a 1-acre residential property, ranging from 10\" to 36\" diameter. Ground to 12\" below grade, wood chips redistributed as mulch throughout the landscape beds.",
    beforeGradient: "linear-gradient(145deg, #3d2a0a 0%, #1e1505 100%)",
    afterGradient: "linear-gradient(145deg, #0f3020 0%, #071a0d 100%)",
  },
  {
    id: "deep-root-norwood",
    title: "Tree Health Recovery Program",
    service: "Deep Root Fertilization",
    location: "Norwood, MA",
    description:
      "A row of mature Norway maples showing significant decline — sparse canopy, dieback, and early leaf drop. Three seasons of deep root fertilization and targeted pruning restored full canopy density and vigor.",
    beforeGradient: "linear-gradient(145deg, #2d3d10 0%, #161e08 100%)",
    afterGradient: "linear-gradient(145deg, #1a4d2e 0%, #0c2d18 100%)",
  },
  {
    id: "pine-removal-westwood",
    title: "Tight-Space Pine Removal",
    service: "Tree Removal",
    location: "Westwood, MA",
    description:
      "An 80-foot white pine between a house and a fence with zero drop zone. We used a 60-ton crane to lift sections out piece by piece, completing the removal without a single branch touching the property.",
    beforeGradient: "linear-gradient(145deg, #1a2e10 0%, #0a160a 100%)",
    afterGradient: "linear-gradient(145deg, #0f3020 0%, #071a0d 100%)",
  },
];

export default function ProjectsPage() {
  return (
    <main className="flex flex-col">
      {/* Header */}
      <section className="bg-[#1a1a1a] pt-32 pb-20">
        <div className="max-w-6xl mx-auto px-8">
          <p className="label-eyebrow text-primary mb-5">Portfolio</p>
          <h1
            className="font-heading font-bold text-white leading-tight mb-6 max-w-2xl"
            style={{ fontSize: "clamp(2.5rem, 6vw, 4.5rem)" }}
          >
            Our Work Speaks<br />
            <span className="italic font-light text-white/50">for itself</span>
          </h1>
          <p className="text-white/50 text-lg max-w-xl font-body leading-relaxed">
            Every project below was completed by our ISA Certified team — documented
            before and after to show the full transformation.
          </p>
        </div>
      </section>

      {/* Projects Grid */}
      <section className="bg-background py-20 lg:py-28">
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {projects.map((project) => (
              <article
                key={project.id}
                className="group flex flex-col border border-border rounded-2xl overflow-hidden hover:shadow-lg hover:-translate-y-1 transition-all duration-300"
              >
                {/* Before / After images */}
                <div className="grid grid-cols-2 gap-px bg-border">
                  <div className="relative" style={{ aspectRatio: "4/3" }}>
                    <div
                      className="absolute inset-0"
                      style={{ background: project.beforeGradient }}
                    />
                    <div className="absolute bottom-2 left-2">
                      <span className="label-eyebrow bg-black/50 text-white/70 px-2 py-1 rounded" style={{ fontSize: "9px" }}>
                        BEFORE
                      </span>
                    </div>
                  </div>
                  <div className="relative" style={{ aspectRatio: "4/3" }}>
                    <div
                      className="absolute inset-0"
                      style={{ background: project.afterGradient }}
                    />
                    <div className="absolute bottom-2 right-2">
                      <span className="label-eyebrow bg-primary/80 text-white px-2 py-1 rounded" style={{ fontSize: "9px" }}>
                        AFTER
                      </span>
                    </div>
                  </div>
                </div>

                {/* Content */}
                <div className="flex flex-col flex-1 p-6">
                  <p className="label-eyebrow text-primary mb-2">{project.service}</p>
                  <h2 className="font-heading font-bold text-xl text-foreground mb-1">
                    {project.title}
                  </h2>
                  <p className="text-xs text-muted-foreground font-body mb-4">{project.location}</p>
                  <p className="text-muted-foreground font-body text-sm leading-relaxed flex-1">
                    {project.description}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-[#f7f7f7] py-20 border-t border-border">
        <div className="max-w-3xl mx-auto px-6 text-center">
          <p className="label-eyebrow text-primary mb-5">Your Property Next</p>
          <h2 className="font-heading font-bold text-4xl md:text-5xl text-foreground mb-4 leading-tight">
            Ready to see a transformation?
          </h2>
          <p className="text-muted-foreground text-lg mb-10 font-body">
            Get a free estimate from {config.companyName} — we respond within 24 hours.
          </p>
          <Button asChild variant="cta" size="xl">
            <Link href="/estimate" className="inline-flex items-center gap-2">
              Get Free Estimate
              <ArrowRight className="w-4 h-4" />
            </Link>
          </Button>
        </div>
      </section>
    </main>
  );
}
