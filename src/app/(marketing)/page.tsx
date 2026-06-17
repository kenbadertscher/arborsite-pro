import Link from "next/link";
import { ArrowRight, Phone, Award, Shield, Star, AlertTriangle, CheckCircle2 } from "lucide-react";
import { FadeIn } from "@/components/ui/FadeIn";
import { defaultSiteConfig } from "@/config/site";

const config = defaultSiteConfig;

export default function HomePage() {
  return (
    <main className="flex flex-col">

      {/* ─── Hero — full viewport, dark, text bottom-left ─────── */}
      <section className="relative min-h-screen flex flex-col overflow-hidden bg-[#071a0d]">
        <div className="absolute inset-0 hero-gradient pointer-events-none" />
        <div className="absolute inset-0 hero-glow pointer-events-none" />
        <div
          className="absolute inset-0 pointer-events-none opacity-[0.02]"
          style={{
            backgroundImage: "repeating-linear-gradient(45deg, #fff 0, #fff 1px, transparent 0, transparent 50%)",
            backgroundSize: "28px 28px",
          }}
        />

        {/* Bottom-left content */}
        <div className="relative z-10 flex-1 flex flex-col justify-end">
          <div className="max-w-7xl mx-auto w-full px-8 md:px-16 pb-20 md:pb-32">

            <p className="label-eyebrow text-primary mb-8 tracking-[0.25em]">
              ISA Certified Arborists &nbsp;·&nbsp; {config.address.city}, MA &nbsp;·&nbsp; Est. {config.foundedYear}
            </p>

            <h1
              className="font-display text-white mb-8 max-w-3xl"
              style={{ fontSize: "clamp(3rem, 8vw, 6.5rem)", lineHeight: 1.02, fontWeight: 400 }}
            >
              Expert Tree Care<br />
              <em style={{ fontStyle: "italic", color: "rgba(255,255,255,0.45)" }}>for the </em>
              <span className="relative inline-block">
                South Shore
                <span
                  className="absolute left-0 right-0 bg-primary"
                  style={{ bottom: "-4px", height: "2px" }}
                />
              </span>
            </h1>

            <p className="text-white/45 text-lg leading-relaxed mb-12 max-w-md font-body">
              {config.hero.subheadline}
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
              <Link
                href="/estimate"
                className="inline-flex items-center gap-2 bg-primary text-white px-8 py-4 text-sm font-body font-semibold hover:bg-secondary transition-colors"
              >
                Get Free Estimate
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href="/projects"
                className="inline-flex items-center gap-2 border border-white/20 text-white/70 px-8 py-4 text-sm font-body hover:border-white/50 hover:text-white transition-colors"
              >
                View Our Work
              </Link>
            </div>

            <div className="mt-16 flex flex-wrap gap-x-10 gap-y-3">
              {[
                { icon: Award, label: "ISA Certified" },
                { icon: Shield, label: "Licensed & Insured" },
                { icon: Star, label: "4.9★ Google" },
                { icon: AlertTriangle, label: "24/7 Emergency" },
              ].map(({ icon: Icon, label }) => (
                <div key={label} className="flex items-center gap-2 text-white/30">
                  <Icon className="w-3.5 h-3.5 text-primary shrink-0" />
                  <span className="text-xs font-body font-medium tracking-wide">{label}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ─── Intro — editorial, spare, Playfair serif ─────────── */}
      <section className="bg-white py-32 md:py-48">
        <div className="max-w-4xl mx-auto px-8 md:px-16">
          <FadeIn>
            <p className="label-eyebrow text-muted-foreground mb-10">Who We Are</p>
          </FadeIn>
          <FadeIn delay={120}>
            <h2
              className="font-display text-foreground mb-10"
              style={{ fontSize: "clamp(2.2rem, 5vw, 4rem)", fontWeight: 400, lineHeight: 1.12 }}
            >
              We are{" "}
              <em className="italic text-primary">{config.companyName}</em>
              {" "}— a family-owned team of ISA Certified Arborists dedicated to the health,
              safety, and beauty of your trees.
            </h2>
          </FadeIn>
          <FadeIn delay={240}>
            <p className="text-muted-foreground text-lg leading-relaxed max-w-2xl font-body mb-10">
              For over {config.yearsInBusiness} years we've served the Greater South Shore with science-based
              arboricultural practices, honest pricing, and a genuine care for your property.
              Every estimate is free. Every job is backed by $2 million in liability coverage.
            </p>
            <Link
              href="/about"
              className="inline-flex items-center gap-2 label-eyebrow text-primary hover:text-foreground transition-colors"
            >
              Our Story <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </FadeIn>
        </div>
      </section>

      {/* ─── Stats — dark strip ───────────────────────────────── */}
      <section className="bg-[#0a160a] py-20">
        <div className="max-w-5xl mx-auto px-8 md:px-16">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-10">
            {config.stats.map((stat, i) => (
              <FadeIn key={stat.label} delay={i * 80}>
                <div className="flex flex-col gap-2">
                  <span
                    className="font-display text-white"
                    style={{ fontSize: "clamp(2.2rem, 5vw, 3.5rem)", fontWeight: 400 }}
                  >
                    {stat.value}
                  </span>
                  <span className="label-eyebrow text-white/30">{stat.label}</span>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* ─── Services — full-height dark, overlay box ─────────── */}
      <section className="relative bg-[#071a0d] min-h-screen flex items-center py-32 overflow-hidden">
        {/* Decorative radial */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background: "radial-gradient(ellipse 80% 60% at 70% 50%, rgba(21,128,61,0.08) 0%, transparent 70%)"
          }}
        />
        <div className="relative z-10 max-w-7xl mx-auto px-8 md:px-16 w-full">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-32 items-center">

            {/* Left: label + headline */}
            <div>
              <FadeIn>
                <p className="label-eyebrow text-primary mb-8">What We Do</p>
              </FadeIn>
              <FadeIn delay={100}>
                <h2
                  className="font-display text-white mb-8"
                  style={{ fontSize: "clamp(2.5rem, 6vw, 5rem)", fontWeight: 400, lineHeight: 1.05 }}
                >
                  Complete tree care,<br />
                  <em className="italic text-white/40">start to finish</em>
                </h2>
              </FadeIn>
              <FadeIn delay={200}>
                <p className="text-white/40 text-lg leading-relaxed font-body mb-10 max-w-sm">
                  From precision pruning to full-scale removals, every service is performed by
                  ISA Certified Arborists using industry-best practices.
                </p>
                <Link
                  href="/services"
                  className="inline-flex items-center gap-2 label-eyebrow text-primary hover:text-white transition-colors"
                >
                  All Services <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </FadeIn>
            </div>

            {/* Right: service list */}
            <div className="overlay-box p-8 md:p-10">
              {config.services.map((service, i) => (
                <FadeIn key={service.id} delay={i * 70}>
                  <Link
                    href={`/services/${service.slug}`}
                    className="group flex items-center justify-between py-5 border-b border-white/10 last:border-0 hover:border-white/25 transition-colors"
                  >
                    <div>
                      <p className="font-display text-white text-xl font-normal mb-1 group-hover:text-primary transition-colors">
                        {service.name}
                      </p>
                      <p className="text-white/35 text-sm font-body leading-snug line-clamp-1">
                        {service.shortDescription}
                      </p>
                    </div>
                    <ArrowRight className="w-4 h-4 text-white/20 group-hover:text-primary shrink-0 ml-4 transition-colors" />
                  </Link>
                </FadeIn>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ─── Why Us — white, 50/50 editorial ─────────────────── */}
      <section className="bg-white py-32 md:py-48">
        <div className="max-w-7xl mx-auto px-8 md:px-16">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-32 items-start">

            {/* Left: content */}
            <div className="lg:sticky lg:top-32">
              <FadeIn>
                <p className="label-eyebrow text-muted-foreground mb-8">Why Choose Us</p>
              </FadeIn>
              <FadeIn delay={100}>
                <h2
                  className="font-display text-foreground mb-8"
                  style={{ fontSize: "clamp(2.2rem, 5vw, 4rem)", fontWeight: 400, lineHeight: 1.1 }}
                >
                  The standard<br />
                  <em className="italic text-muted-foreground">others measure against</em>
                </h2>
              </FadeIn>
              <FadeIn delay={200}>
                <p className="text-muted-foreground text-lg leading-relaxed font-body mb-10">
                  ISA certification, $2M in coverage, and {config.yearsInBusiness}+ years on the South Shore.
                  We don't just remove trees — we protect your property and your investment.
                </p>
                <div className="inline-flex items-center gap-3 bg-primary/8 border border-primary/20 px-5 py-3">
                  <Star className="w-4 h-4 text-primary fill-primary" />
                  <span className="font-body text-sm font-semibold text-foreground">4.9★ on Google — 200+ reviews</span>
                </div>
              </FadeIn>
            </div>

            {/* Right: feature list */}
            <div className="flex flex-col gap-12 pt-4">
              {[
                {
                  number: "01",
                  title: "ISA Certified Arborists",
                  body: "Our team holds active ISA certifications — the gold standard in professional tree care. Every job is guided by science-based arboricultural practices.",
                },
                {
                  number: "02",
                  title: "Fully Licensed & Insured",
                  body: "We carry $2 million in general liability and full workers' compensation coverage. You are protected from start to finish, zero surprises.",
                },
                {
                  number: "03",
                  title: "Free Written Estimates",
                  body: "No pressure, no hidden fees. Detailed written estimates at no charge, with a guaranteed 24-hour response.",
                },
                {
                  number: "04",
                  title: "24/7 Emergency Response",
                  body: "Storms don't keep business hours — and neither do we. Our emergency crew is ready around the clock for fallen trees and urgent hazards.",
                },
              ].map((item, i) => (
                <FadeIn key={item.number} delay={i * 80}>
                  <div className="flex gap-6 pb-12 border-b border-border last:border-0 last:pb-0">
                    <span className="label-eyebrow text-muted-foreground pt-1 shrink-0 w-6">{item.number}</span>
                    <div>
                      <h3 className="font-display text-xl font-normal text-foreground mb-3">{item.title}</h3>
                      <p className="text-muted-foreground leading-relaxed font-body text-sm">{item.body}</p>
                    </div>
                  </div>
                </FadeIn>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ─── Projects preview — dark, hover-swap images ───────── */}
      <section className="bg-[#0a160a] py-32 md:py-40">
        <div className="max-w-7xl mx-auto px-8 md:px-16">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-16">
            <div>
              <FadeIn>
                <p className="label-eyebrow text-primary mb-6">Our Work</p>
              </FadeIn>
              <FadeIn delay={100}>
                <h2
                  className="font-display text-white"
                  style={{ fontSize: "clamp(2.2rem, 5vw, 4rem)", fontWeight: 400, lineHeight: 1.1 }}
                >
                  Transformations<br />
                  <em className="italic text-white/35">that speak for themselves</em>
                </h2>
              </FadeIn>
            </div>
            <FadeIn delay={150}>
              <Link
                href="/projects"
                className="inline-flex items-center gap-2 label-eyebrow text-primary hover:text-white transition-colors shrink-0"
              >
                View All Projects <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </FadeIn>
          </div>

          {/* Project grid — CSS hover-swap */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {[
              {
                title: "Large Oak Crown Reduction",
                service: "Tree Trimming",
                location: "Stoughton, MA",
                before: "linear-gradient(145deg, #1a2e10 0%, #0a160a 100%)",
                after: "linear-gradient(145deg, #1a4d2e 0%, #0c3d1f 100%)",
              },
              {
                title: "Post-Storm Emergency Removal",
                service: "Emergency Service",
                location: "Canton, MA",
                before: "linear-gradient(145deg, #2e1a0a 0%, #160a00 100%)",
                after: "linear-gradient(145deg, #1a4d2e 0%, #071a0d 100%)",
              },
              {
                title: "Residential Lot Clearing",
                service: "Lot Clearing",
                location: "Sharon, MA",
                before: "linear-gradient(145deg, #1e2a10 0%, #0e1408 100%)",
                after: "linear-gradient(145deg, #1a4d2e 0%, #0c2d18 100%)",
              },
            ].map((project, i) => (
              <FadeIn key={project.title} delay={i * 80}>
                <Link href="/projects" className="group block">
                  <div
                    className="img-swap relative overflow-hidden mb-4"
                    style={{ aspectRatio: "3/4" }}
                  >
                    {/* Before */}
                    <div
                      className="img-before absolute inset-0"
                      style={{ background: project.before }}
                    />
                    {/* After */}
                    <div
                      className="img-after absolute inset-0"
                      style={{ background: project.after }}
                    />
                    {/* Hover hint */}
                    <div className="absolute top-4 left-4 label-eyebrow text-white/40 bg-black/30 px-3 py-1.5">
                      Hover to reveal
                    </div>
                    {/* Service badge */}
                    <div className="absolute bottom-4 left-4">
                      <span className="label-eyebrow text-primary bg-black/50 px-3 py-1.5">
                        {project.service}
                      </span>
                    </div>
                  </div>
                  <div>
                    <p className="font-display text-white text-lg font-normal mb-1 group-hover:text-primary transition-colors">
                      {project.title}
                    </p>
                    <p className="label-eyebrow text-white/30">{project.location}</p>
                  </div>
                </Link>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* ─── Credentials — white, horizontal ─────────────────── */}
      <section className="bg-white py-20 border-y border-border">
        <div className="max-w-7xl mx-auto px-8 md:px-16">
          <FadeIn>
            <p className="label-eyebrow text-muted-foreground mb-12 text-center">
              Certifications & Credentials
            </p>
          </FadeIn>
          <div className="flex flex-wrap justify-center gap-x-16 gap-y-8">
            {config.certifications.map((cert, i) => (
              <FadeIn key={cert.id} delay={i * 60}>
                <div className="text-center">
                  <p className="font-display text-foreground text-base font-normal mb-1">{cert.name}</p>
                  <p className="label-eyebrow text-muted-foreground">{cert.subtitle}</p>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* ─── Service Area — minimal ───────────────────────────── */}
      <section className="bg-white py-32">
        <div className="max-w-7xl mx-auto px-8 md:px-16">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
            <div>
              <FadeIn>
                <p className="label-eyebrow text-muted-foreground mb-8">Coverage Area</p>
              </FadeIn>
              <FadeIn delay={100}>
                <h2
                  className="font-display text-foreground mb-6"
                  style={{ fontSize: "clamp(2rem, 4.5vw, 3.5rem)", fontWeight: 400, lineHeight: 1.1 }}
                >
                  Serving {config.serviceAreaRegion}
                </h2>
              </FadeIn>
              <FadeIn delay={200}>
                <p className="text-muted-foreground font-body leading-relaxed mb-8">
                  Don't see your town?{" "}
                  <Link href="/contact" className="text-primary hover:underline underline-offset-4">
                    Reach out
                  </Link>{" "}
                  — we may still be able to help.
                </p>
                <Link
                  href="/estimate"
                  className="inline-flex items-center gap-2 bg-primary text-white px-8 py-4 text-sm font-body font-semibold hover:bg-secondary transition-colors"
                >
                  Get Free Estimate
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </FadeIn>
            </div>
            <FadeIn delay={150}>
              <div className="flex flex-wrap gap-2 pt-2">
                {config.serviceArea.map((town) => (
                  <span
                    key={town}
                    className="font-body text-sm text-foreground border border-border px-4 py-2 hover:border-primary hover:text-primary transition-colors cursor-default"
                  >
                    {town}, MA
                  </span>
                ))}
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* ─── CTA — full-height dark ───────────────────────────── */}
      <section className="relative bg-[#071a0d] min-h-[70vh] flex items-center py-32 overflow-hidden">
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background: "radial-gradient(ellipse 60% 70% at 80% 50%, rgba(21,128,61,0.1) 0%, transparent 70%)"
          }}
        />
        <div className="relative z-10 max-w-7xl mx-auto px-8 md:px-16">
          <FadeIn>
            <p className="label-eyebrow text-primary mb-8">Get Started</p>
          </FadeIn>
          <FadeIn delay={100}>
            <h2
              className="font-display text-white mb-8 max-w-2xl"
              style={{ fontSize: "clamp(2.5rem, 7vw, 6rem)", fontWeight: 400, lineHeight: 1.05 }}
            >
              Ready to transform<br />
              <em className="italic text-white/35">your property?</em>
            </h2>
          </FadeIn>
          <FadeIn delay={200}>
            <p className="text-white/40 text-lg font-body mb-12 max-w-md leading-relaxed">
              Free estimates — we respond within 24 hours. Licensed, insured, and trusted by
              homeowners across the South Shore since {config.foundedYear}.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <a
                href={`tel:${config.phone}`}
                className="inline-flex items-center gap-2 bg-primary text-white px-8 py-4 text-sm font-body font-semibold hover:bg-secondary transition-colors"
              >
                <Phone className="w-4 h-4" />
                Call {config.phoneFormatted}
              </a>
              <Link
                href="/estimate"
                className="inline-flex items-center gap-2 border border-white/20 text-white/70 px-8 py-4 text-sm font-body hover:border-white/50 hover:text-white transition-colors"
              >
                Request Estimate Online
              </Link>
            </div>
          </FadeIn>
        </div>
      </section>
    </main>
  );
}
