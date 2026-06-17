"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { TreeDeciduous, Phone } from "lucide-react";
import { UserButton, useAuth } from "@clerk/nextjs";
import { defaultSiteConfig } from "@/config/site";
import { cn } from "@/lib/utils";

const config = defaultSiteConfig;

const navLinks = [
  { label: "Home", href: "/" },
  { label: "Services", href: "/services" },
  { label: "Projects", href: "/projects" },
  { label: "About", href: "/about" },
  { label: "Blog", href: "/blog" },
  { label: "Contact", href: "/contact" },
];

export function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();
  const { isSignedIn } = useAuth();

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handler, { passive: true });
    return () => window.removeEventListener("scroll", handler);
  }, []);

  // Close on route change
  useEffect(() => { setOpen(false); }, [pathname]);

  // Lock body scroll when menu open
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [open]);

  return (
    <>
      {/* ─── Fixed header bar ─────────────────────────────────── */}
      <header
        className={cn(
          "fixed top-0 inset-x-0 z-50 transition-all duration-500",
          scrolled
            ? "bg-white/96 backdrop-blur-sm border-b border-border"
            : "bg-transparent"
        )}
      >
        <div className="max-w-7xl mx-auto px-6 md:px-10 h-16 md:h-20 flex items-center justify-between">

          {/* Logo */}
          <Link href="/" className="flex items-center gap-2.5 group z-10">
            <div className={cn(
              "w-8 h-8 rounded-lg flex items-center justify-center transition-colors",
              scrolled || open ? "bg-primary" : "bg-primary"
            )}>
              <TreeDeciduous size={17} className="text-white" />
            </div>
            <span className={cn(
              "font-display font-semibold text-base tracking-tight transition-colors",
              scrolled || open ? "text-foreground" : "text-white"
            )}>
              {config.companyName}
            </span>
          </Link>

          {/* Right: phone + auth + hamburger */}
          <div className="flex items-center gap-5">
            <a
              href={`tel:${config.phone}`}
              className={cn(
                "hidden md:flex items-center gap-1.5 text-sm font-body transition-colors",
                scrolled ? "text-foreground hover:text-primary" : "text-white/70 hover:text-white"
              )}
            >
              <Phone size={13} />
              {config.phoneFormatted}
            </a>

            {isSignedIn && (
              <UserButton appearance={{ variables: { colorPrimary: "#15803D", borderRadius: "0.5rem" } }} />
            )}

            {/* Hamburger */}
            <button
              onClick={() => setOpen(!open)}
              className="relative z-[60] w-8 h-8 flex flex-col justify-center items-center gap-[5px] group"
              aria-label="Toggle menu"
            >
              <span className={cn(
                "block w-6 h-px transition-all duration-300 origin-center",
                open
                  ? "rotate-45 translate-y-[6px] bg-white"
                  : scrolled ? "bg-foreground" : "bg-white"
              )} />
              <span className={cn(
                "block w-6 h-px transition-all duration-300",
                open
                  ? "opacity-0 bg-white"
                  : scrolled ? "bg-foreground" : "bg-white"
              )} />
              <span className={cn(
                "block w-6 h-px transition-all duration-300 origin-center",
                open
                  ? "-rotate-45 -translate-y-[6px] bg-white"
                  : scrolled ? "bg-foreground" : "bg-white"
              )} />
            </button>
          </div>
        </div>
      </header>

      {/* ─── Full-screen nav overlay ───────────────────────────── */}
      <div
        className={cn(
          "fixed inset-0 z-40 bg-[#0a160a] nav-overlay",
          open && "is-open"
        )}
      >
        <div className="h-full flex flex-col justify-between max-w-7xl mx-auto px-8 md:px-16 py-28 md:py-32">

          {/* Nav links */}
          <nav className="flex flex-col gap-1">
            {navLinks.map((link, i) => (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  "group flex items-center justify-between py-5 border-b border-white/10",
                  "font-display font-normal text-white/40 hover:text-white",
                  "transform translate-y-4 opacity-0",
                  open && "translate-y-0 opacity-100",
                  pathname === link.href && "text-white"
                )}
                style={{
                  fontSize: "clamp(1.8rem, 5vw, 3.5rem)",
                  transitionDelay: open ? `${i * 55}ms` : "0ms",
                  transition: "color 0.3s ease, opacity 0.5s ease, transform 0.5s ease",
                }}
              >
                <span>{link.label}</span>
                <span className="text-sm font-body font-normal text-white/20 group-hover:text-primary transition-colors">
                  0{i + 1}
                </span>
              </Link>
            ))}

            {/* Portal link */}
            <Link
              href={isSignedIn ? "/portal/dashboard" : "/portal"}
              className={cn(
                "group flex items-center justify-between py-5",
                "font-display font-normal text-white/40 hover:text-white transition-all duration-300",
                "transform translate-y-4 opacity-0",
                open && "translate-y-0 opacity-100"
              )}
              style={{
                fontSize: "clamp(1.8rem, 5vw, 3.5rem)",
                transitionDelay: open ? `${navLinks.length * 55}ms` : "0ms",
                transition: "color 0.3s ease, opacity 0.5s ease, transform 0.5s ease",
              }}
            >
              <span>My Account</span>
              <span className="text-sm font-body font-normal text-white/20 group-hover:text-primary transition-colors">
                0{navLinks.length + 1}
              </span>
            </Link>
          </nav>

          {/* Bottom bar */}
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pt-8 border-t border-white/10">
            <a
              href={`tel:${config.phone}`}
              className="flex items-center gap-2 text-white/50 hover:text-white transition-colors font-body text-sm"
            >
              <Phone size={13} />
              {config.phoneFormatted} — 24/7 Emergency
            </a>
            <Link
              href="/estimate"
              className="label-eyebrow text-primary hover:text-white transition-colors"
            >
              Get Free Estimate →
            </Link>
          </div>
        </div>
      </div>
    </>
  );
}
