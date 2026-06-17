import type { Metadata } from "next";
import Link from "next/link";
import { TreeDeciduous, ArrowLeft, LayoutDashboard, FileText, History, Star, Settings } from "lucide-react";
import { defaultSiteConfig } from "@/config/site";
import { LogoutButton } from "@/components/portal/LogoutButton";

const config = defaultSiteConfig;

export const metadata: Metadata = {
  title: {
    default: "Customer Portal",
    template: "%s | Customer Portal",
  },
};

export default function PortalLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen flex flex-col bg-muted">
      {/* Slim portal header */}
      <header className="bg-card border-b border-border shadow-sm sticky top-0 z-50">
        <div className="max-w-6xl mx-auto px-6 h-14 flex items-center justify-between">
          {/* Logo */}
          <Link
            href="/portal"
            className="flex items-center gap-2.5 text-foreground hover:text-primary transition-colors"
          >
            <TreeDeciduous className="w-6 h-6 text-primary shrink-0" />
            <span className="font-heading font-semibold text-base leading-tight">
              {config.companyName}
            </span>
          </Link>

          {/* Portal nav links */}
          <nav className="hidden md:flex items-center gap-1">
            {[
              { href: "/portal/dashboard", label: "Dashboard", icon: LayoutDashboard },
              { href: "/portal/invoices", label: "Invoices", icon: FileText },
              { href: "/portal/history", label: "History", icon: History },
              { href: "/portal/reviews", label: "Reviews", icon: Star },
              { href: "/portal/settings", label: "Settings", icon: Settings },
            ].map(({ href, label, icon: Icon }) => (
              <Link
                key={href}
                href={href}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md text-sm font-body font-medium text-muted-foreground hover:text-primary hover:bg-muted transition-colors"
              >
                <Icon className="w-3.5 h-3.5" />
                {label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            {/* Back to site link */}
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 text-sm font-body font-medium text-muted-foreground hover:text-primary transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
              <span className="hidden sm:inline">Back to Website</span>
            </Link>
            <LogoutButton />
          </div>
        </div>
      </header>

      {/* Page content */}
      <main className="flex-1">{children}</main>
    </div>
  );
}
