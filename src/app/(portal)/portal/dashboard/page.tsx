import type { Metadata } from "next";
import Link from "next/link";
import { CreditCard, Calendar, FileText, ArrowRight, Construction } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardHeader,
  CardTitle,
  CardContent,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

export const metadata: Metadata = {
  title: "Dashboard",
};

const DEMO_BANNER = (
  <div className="bg-accent/10 border border-accent/30 text-accent-foreground rounded-lg p-3 mb-6 text-sm flex items-center gap-2">
    <Construction className="w-4 h-4 text-accent shrink-0" />
    <span>
      🚧 Demo mode — full portal functionality coming in a future release.
    </span>
  </div>
);

const recentInvoices = [
  {
    id: "INV-2026-008",
    service: "Deep Root Fertilization",
    date: "Mar 1, 2026",
    amount: "$485.00",
    status: "Paid",
  },
  {
    id: "INV-2026-007",
    service: "Tree Trimming & Pruning",
    date: "Feb 5, 2026",
    amount: "$320.00",
    status: "Paid",
  },
  {
    id: "INV-2026-009",
    service: "Stump Grinding (2 stumps)",
    date: "Mar 15, 2026",
    amount: "$275.00",
    status: "Due",
  },
];

const upcomingServices = [
  {
    date: "April 12, 2026",
    service: "Deep Root Fertilization",
    tech: "Marcus Webb",
    notes: "Front yard oak + rear maple",
  },
  {
    date: "May 3, 2026",
    service: "Annual Canopy Inspection",
    tech: "Sarah Pelletier",
    notes: "Full property walkthrough",
  },
];

export default function DashboardPage() {
  return (
    <div className="max-w-6xl mx-auto px-6 py-10">
      {DEMO_BANNER}

      {/* Welcome header */}
      <div className="mb-8">
        <h1 className="font-heading font-bold text-3xl text-foreground mb-1">
          Welcome back, John
        </h1>
        <p className="text-muted-foreground font-body text-sm">
          Your next service:{" "}
          <span className="text-primary font-semibold">
            April 12, 2026 — Deep Root Fertilization
          </span>
        </p>
      </div>

      {/* ─── Stat Cards ─────────────────────────────────────────────── */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 mb-10">
        <Card className="border-border">
          <CardContent className="pt-6">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-accent/10 flex items-center justify-center shrink-0">
                <FileText className="w-5 h-5 text-accent" />
              </div>
              <div>
                <p className="text-2xl font-heading font-bold text-foreground leading-none">2</p>
                <p className="text-xs text-muted-foreground font-body mt-0.5">Open Invoices</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="border-border">
          <CardContent className="pt-6">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center shrink-0">
                <CreditCard className="w-5 h-5 text-primary" />
              </div>
              <div>
                <p className="text-2xl font-heading font-bold text-foreground leading-none">$485</p>
                <p className="text-xs text-muted-foreground font-body mt-0.5">Last Payment · Mar 1</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="border-border">
          <CardContent className="pt-6">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center shrink-0">
                <Calendar className="w-5 h-5 text-primary" />
              </div>
              <div>
                <p className="text-2xl font-heading font-bold text-foreground leading-none">Apr 12</p>
                <p className="text-xs text-muted-foreground font-body mt-0.5">Next Service</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* ─── Recent Invoices ──────────────────────────────────────── */}
        <div className="lg:col-span-2">
          <Card className="border-border">
            <CardHeader className="flex flex-row items-center justify-between pb-4">
              <CardTitle className="text-lg">Recent Invoices</CardTitle>
              <Link
                href="/portal/invoices"
                className="inline-flex items-center gap-1 text-primary font-body font-semibold text-xs hover:gap-2 transition-all"
              >
                View All <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </CardHeader>
            <CardContent className="pt-0">
              <div className="overflow-x-auto">
                <table className="w-full text-sm font-body">
                  <thead>
                    <tr className="border-b border-border text-left">
                      <th className="pb-3 pr-4 text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                        Invoice
                      </th>
                      <th className="pb-3 pr-4 text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                        Service
                      </th>
                      <th className="pb-3 pr-4 text-xs font-semibold text-muted-foreground uppercase tracking-wider hidden sm:table-cell">
                        Date
                      </th>
                      <th className="pb-3 pr-4 text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                        Amount
                      </th>
                      <th className="pb-3 text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                        Status
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-border">
                    {recentInvoices.map((inv) => (
                      <tr key={inv.id} className="hover:bg-muted/50 transition-colors">
                        <td className="py-3 pr-4 font-mono text-xs text-foreground">
                          {inv.id}
                        </td>
                        <td className="py-3 pr-4 text-foreground">{inv.service}</td>
                        <td className="py-3 pr-4 text-muted-foreground hidden sm:table-cell">
                          {inv.date}
                        </td>
                        <td className="py-3 pr-4 font-semibold text-foreground">{inv.amount}</td>
                        <td className="py-3">
                          <Badge variant={inv.status === "Paid" ? "success" : "warning"}>
                            {inv.status}
                          </Badge>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* ─── Sidebar ──────────────────────────────────────────────── */}
        <div className="flex flex-col gap-6">
          {/* Upcoming Services */}
          <Card className="border-border">
            <CardHeader className="pb-3">
              <CardTitle className="text-base">Upcoming Services</CardTitle>
            </CardHeader>
            <CardContent className="pt-0 space-y-4">
              {upcomingServices.map((svc) => (
                <div key={svc.date} className="border-b border-border pb-4 last:border-0 last:pb-0">
                  <p className="font-body font-semibold text-sm text-foreground">{svc.service}</p>
                  <p className="text-xs text-muted-foreground font-body mt-0.5 flex items-center gap-1">
                    <Calendar className="w-3 h-3" /> {svc.date}
                  </p>
                  <p className="text-xs text-muted-foreground font-body">Tech: {svc.tech}</p>
                  <p className="text-xs text-muted-foreground font-body italic mt-0.5">
                    {svc.notes}
                  </p>
                </div>
              ))}
            </CardContent>
          </Card>

          {/* Quick Actions */}
          <Card className="border-border">
            <CardHeader className="pb-3">
              <CardTitle className="text-base">Quick Actions</CardTitle>
            </CardHeader>
            <CardContent className="pt-0 flex flex-col gap-3">
              <Button asChild variant="default" size="sm" className="w-full justify-start gap-2">
                <Link href="/portal/invoices">
                  <CreditCard className="w-4 h-4" /> Pay Invoice
                </Link>
              </Button>
              <Button asChild variant="outline" size="sm" className="w-full justify-start gap-2">
                <Link href="/contact">
                  <ArrowRight className="w-4 h-4" /> Request New Service
                </Link>
              </Button>
              <Button asChild variant="ghost" size="sm" className="w-full justify-start gap-2">
                <Link href="/contact">
                  <ArrowRight className="w-4 h-4" /> Contact Us
                </Link>
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
