import type { Metadata } from "next";
import Link from "next/link";
import { Construction, User, CreditCard, Lock } from "lucide-react";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

export const metadata: Metadata = {
  title: "Account Settings",
};

function ReadOnlyField({
  label,
  value,
}: {
  label: string;
  value: string;
}) {
  return (
    <div className="flex flex-col gap-1">
      <label className="text-xs font-semibold uppercase tracking-wider text-muted-foreground font-body">
        {label}
      </label>
      <div className="h-10 flex items-center px-3 rounded-lg border border-border bg-muted text-sm font-body text-foreground">
        {value}
      </div>
    </div>
  );
}

export default function SettingsPage() {
  return (
    <div className="max-w-3xl mx-auto px-6 py-10">
      {/* Demo banner */}
      <div className="bg-accent/10 border border-accent/30 text-accent-foreground rounded-lg p-3 mb-6 text-sm flex items-center gap-2">
        <Construction className="w-4 h-4 text-accent shrink-0" />
        <span>🚧 Demo mode — full portal functionality coming in a future release.</span>
      </div>

      {/* Page heading */}
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="font-heading font-bold text-3xl text-foreground mb-1">
            Account Settings
          </h1>
          <p className="text-muted-foreground font-body text-sm">
            Manage your account information and payment methods.
          </p>
        </div>
        <Link
          href="/portal/dashboard"
          className="inline-flex items-center gap-1.5 text-sm font-body font-medium text-muted-foreground hover:text-primary transition-colors"
        >
          ← Dashboard
        </Link>
      </div>

      <div className="flex flex-col gap-8">
        {/* ─── Account Information ────────────────────────────────── */}
        <Card className="border-border">
          <CardHeader className="pb-4">
            <CardTitle className="flex items-center gap-2 text-lg">
              <User className="w-5 h-5 text-primary" />
              Account Information
            </CardTitle>
            <p className="text-sm text-muted-foreground font-body mt-1">
              To update your information, please contact us directly.
            </p>
          </CardHeader>
          <CardContent className="pt-0">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <ReadOnlyField label="First Name" value="John" />
              <ReadOnlyField label="Last Name" value="Harrington" />
              <ReadOnlyField label="Email Address" value="jharrington@example.com" />
              <ReadOnlyField label="Phone Number" value="(617) 555-0182" />
            </div>
            <div className="mt-4">
              <ReadOnlyField
                label="Service Address"
                value="14 Oakfield Drive, Canton, MA 02021"
              />
            </div>
          </CardContent>
        </Card>

        {/* ─── Payment Methods ─────────────────────────────────────── */}
        <Card className="border-border">
          <CardHeader className="pb-4">
            <CardTitle className="flex items-center gap-2 text-lg">
              <CreditCard className="w-5 h-5 text-primary" />
              Payment Methods
            </CardTitle>
            <p className="text-sm text-muted-foreground font-body mt-1">
              Saved cards used for invoice payments.
            </p>
          </CardHeader>
          <CardContent className="pt-0">
            <div className="flex items-center justify-between border border-border rounded-xl px-5 py-4 bg-muted/50">
              <div className="flex items-center gap-4">
                {/* Card icon */}
                <div className="w-12 h-8 rounded-md bg-foreground/10 flex items-center justify-center">
                  <CreditCard className="w-5 h-5 text-foreground/60" />
                </div>
                <div>
                  <p className="font-body font-semibold text-sm text-foreground">
                    Visa ending in 4291
                  </p>
                  <p className="text-xs text-muted-foreground font-body">Expires 09/2028</p>
                </div>
              </div>
              <Badge variant="success" className="text-xs shrink-0">
                Default
              </Badge>
            </div>

            <p className="text-xs text-muted-foreground font-body mt-4 flex items-center gap-1.5">
              <Lock className="w-3.5 h-3.5 shrink-0" />
              Card details are stored securely and never shared. Full card management coming soon.
            </p>
          </CardContent>
        </Card>

        {/* ─── Danger Zone ─────────────────────────────────────────── */}
        <Card className="border-destructive/20">
          <CardHeader className="pb-3">
            <CardTitle className="text-base text-destructive">Account Actions</CardTitle>
          </CardHeader>
          <CardContent className="pt-0">
            <p className="text-sm text-muted-foreground font-body mb-4">
              Need to close your portal account or update your password? Contact us and we&apos;ll
              assist you promptly.
            </p>
            <Link
              href="/contact"
              className="text-sm font-body font-semibold text-primary hover:underline underline-offset-4"
            >
              Contact support →
            </Link>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
