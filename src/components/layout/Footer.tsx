import Link from "next/link";
import { Phone, Mail, MapPin, Clock, TreeDeciduous, Facebook, Instagram, Star } from "lucide-react";
import { defaultSiteConfig } from "@/config/site";

const config = defaultSiteConfig;

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-foreground text-white">
      {/* Emergency banner */}
      <div className="bg-accent">
        <div className="max-w-7xl mx-auto px-6 py-4 flex flex-col sm:flex-row items-center justify-between gap-3">
          <div className="flex items-center gap-2 font-heading font-semibold text-white">
            <Clock size={18} />
            <span>24/7 Emergency Tree Service Available</span>
          </div>
          <a
            href={`tel:${config.phone}`}
            className="bg-white text-accent font-bold px-6 py-2 rounded-lg hover:bg-white/90 transition-colors text-sm"
          >
            {config.phoneFormatted}
          </a>
        </div>
      </div>

      {/* Main footer content */}
      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">

          {/* Company info */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-2.5 mb-5">
              <div className="w-9 h-9 rounded-lg bg-primary flex items-center justify-center">
                <TreeDeciduous size={20} className="text-white" />
              </div>
              <div>
                <div className="font-heading font-bold text-white leading-none">{config.companyName}</div>
                <div className="text-xs text-white/60 mt-0.5">{config.tagline}</div>
              </div>
            </div>
            <p className="text-white/70 text-sm leading-relaxed mb-5">
              ISA Certified Arborists providing professional tree care services to the {config.serviceAreaRegion} since {config.foundedYear}.
            </p>
            {/* Social links */}
            <div className="flex items-center gap-3">
              {config.socialLinks.facebook && (
                <a href={config.socialLinks.facebook} target="_blank" rel="noopener noreferrer"
                  className="w-9 h-9 rounded-lg bg-white/10 flex items-center justify-center hover:bg-primary transition-colors">
                  <Facebook size={16} />
                </a>
              )}
              {config.socialLinks.instagram && (
                <a href={config.socialLinks.instagram} target="_blank" rel="noopener noreferrer"
                  className="w-9 h-9 rounded-lg bg-white/10 flex items-center justify-center hover:bg-primary transition-colors">
                  <Instagram size={16} />
                </a>
              )}
              {config.socialLinks.google && (
                <a href={config.socialLinks.google} target="_blank" rel="noopener noreferrer"
                  className="w-9 h-9 rounded-lg bg-white/10 flex items-center justify-center hover:bg-primary transition-colors">
                  <Star size={16} />
                </a>
              )}
            </div>
          </div>

          {/* Quick links */}
          <div>
            <h3 className="font-heading font-semibold text-white mb-5 text-sm uppercase tracking-wider">Quick Links</h3>
            <ul className="space-y-3">
              {config.navLinks.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-white/70 hover:text-white text-sm transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link href="/service-areas" className="text-white/70 hover:text-white text-sm transition-colors">
                  Service Areas
                </Link>
              </li>
              <li>
                <Link href="/portal" className="text-white/70 hover:text-white text-sm transition-colors">
                  Customer Portal
                </Link>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="font-heading font-semibold text-white mb-5 text-sm uppercase tracking-wider">Our Services</h3>
            <ul className="space-y-3">
              {config.services.map((service) => (
                <li key={service.id}>
                  <Link href={`/services#${service.slug}`} className="text-white/70 hover:text-white text-sm transition-colors">
                    {service.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact info */}
          <div>
            <h3 className="font-heading font-semibold text-white mb-5 text-sm uppercase tracking-wider">Contact Us</h3>
            <ul className="space-y-4">
              <li>
                <a href={`tel:${config.phone}`} className="flex items-start gap-3 text-white/70 hover:text-white transition-colors text-sm group">
                  <Phone size={16} className="mt-0.5 shrink-0 text-primary group-hover:text-accent transition-colors" />
                  <span>{config.phoneFormatted}</span>
                </a>
              </li>
              <li>
                <a href={`mailto:${config.email}`} className="flex items-start gap-3 text-white/70 hover:text-white transition-colors text-sm group">
                  <Mail size={16} className="mt-0.5 shrink-0 text-primary group-hover:text-accent transition-colors" />
                  <span>{config.email}</span>
                </a>
              </li>
              <li>
                <div className="flex items-start gap-3 text-white/70 text-sm">
                  <MapPin size={16} className="mt-0.5 shrink-0 text-primary" />
                  <span>{config.address.full}</span>
                </div>
              </li>
              <li>
                <div className="flex items-start gap-3 text-white/70 text-sm">
                  <Clock size={16} className="mt-0.5 shrink-0 text-primary" />
                  <div className="space-y-1">
                    <div>{config.businessHours.weekdays}</div>
                    <div>{config.businessHours.saturday}</div>
                    <div>{config.businessHours.sunday}</div>
                  </div>
                </div>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Service area */}
      <div className="border-t border-white/10">
        <div className="max-w-7xl mx-auto px-6 py-6">
          <p className="text-white/50 text-xs text-center">
            Proudly serving:{" "}
            {config.serviceArea.join(" • ")}
          </p>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-white/10">
        <div className="max-w-7xl mx-auto px-6 py-5 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-white/50 text-xs">
            © {currentYear} {config.companyName}. All rights reserved.
          </p>
          <div className="flex items-center gap-4 text-xs text-white/50">
            <Link href="/privacy" className="hover:text-white/80 transition-colors">Privacy Policy</Link>
            <Link href="/terms" className="hover:text-white/80 transition-colors">Terms of Service</Link>
            <Link href="/portal" className="hover:text-white/80 transition-colors">Customer Login</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
