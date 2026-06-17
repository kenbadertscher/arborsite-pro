import type { Metadata } from "next";
import Link from "next/link";
import { Construction, FileText, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

export const metadata: Metadata = {
  title: "My Invoices",
};

const invoices = [
  {
    id: "INV-2026-009",
    service: "Stump Grinding (2 stumps)",
    date: "Mar 15, 2026",
    amount: "$275.00",
    status: "Due",
  },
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
    id: "INV-2025-041",
    service: "Emergency Limb Removal",
    date: "Oct 22, 2025",
    amount: "$650.00",
    status: "Paid",
  },
];

export default function InvoicesPage() {
  return (
    <div className="max-w-5xl mx-auto px-6 py-10">
      {/* Demo banner */}
      <div className="bg-accent/10 border border-accent/30 text-accent-foreground rounded-lg p-3 mb-6 text-sm flex items-center gap-2">
        <Construction className="w-4 h-4 text-accent shrink-0" />
        <span>🚧 Demo mode — full portal functionality coming in a future release.</span>
      </div>

      {/* Page heading */}
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="font-heading font-bold text-3xl text-foreground mb-1">My Invoices</h1>
          <p className="text-muted-foreground font-body text-sm">
            View and pay your service invoices.
          </p>
        </div>
        <Link
          href="/portal/dashboard"
          className="inline-flex items-center gap-1.5 text-sm font-body font-medium text-muted-foreground hover:text-primary transition-colors"
        >
          ← Dashboard
        </Link>
      </div>

      {/* Filter tabs */}
      <div className="flex items-center gap-1 bg-muted border border-border rounded-lg p-1 w-fit mb-8">
        {["All", "Paid", "Outstanding"].map((tab) => (
          <button
            key={tab}
            className={
              tab === "All"
                ? "px-4 py-1.5 rounded-md bg-card shadow-sm text-sm font-body font-semibold text-foreground"
                : "px-4 py-1.5 rounded-md text-sm font-body text-muted-foreground hover:text-foreground transition-colors"
            }
          >
            {tab}
          </button>
        ))}
      </div>

      {/* Invoices table */}
      <Card className="border-border">
        <CardHeader className="pb-4">
          <CardTitle className="flex items-center gap-2 text-lg">
            <FileText className="w-5 h-5 text-primary" />
            Invoice History
          </CardTitle>
        </CardHeader>
        <CardContent className="pt-0">
          <div className="overflow-x-auto">
            <table className="w-full text-sm font-body">
              <thead>
                <tr className="border-b border-border text-left">
                  <th className="pb-3 pr-4 text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                    Invoice #
                  </th>
                  <th className="pb-3 pr-4 text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                    Service
                  </th>
                  <th className="pb-3 pr-4 text-xs font-semibold text-muted-foreground uppercase tracking-wider hidden md:table-cell">
                    Date
                  </th>
                  <th className="pb-3 pr-4 text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                    Amount
                  </th>
                  <th className="pb-3 pr-4 text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                    Status
                  </th>
                  <th className="pb-3 text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                    {/* action */}
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {invoices.map((inv) => (
                  <tr
                    key={inv.id}
                    className="hover:bg-muted/50 transition-colors group"
                  >
                    <td className="py-4 pr-4 font-mono text-xs text-foreground">{inv.id}</td>
                    <td className="py-4 pr-4 text-foreground font-medium">{inv.service}</td>
                    <td className="py-4 pr-4 text-muted-foreground hidden md:table-cell">
                      {inv.date}
                    </td>
                    <td className="py-4 pr-4 font-semibold text-foreground">{inv.amount}</td>
                    <td className="py-4 pr-4">
                      <Badge variant={inv.status === "Paid" ? "success" : "warning"}>
                        {inv.status}
                      </Badge>
                    </td>
                    <td className="py-4">
                      <Button
                        asChild
                        variant={inv.status === "Due" ? "default" : "ghost"}
                        size="sm"
                      >
                        <Link href="#">
                          {inv.status === "Due" ? (
                            <>
                              Pay Now <ArrowRight className="w-3.5 h-3.5" />
                            </>
                          ) : (
                            "View"
                          )}
                        </Link>
                      </Button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>

      {/* Summary row */}
      <div className="mt-6 flex items-center justify-between bg-muted border border-border rounded-lg px-5 py-4">
        <p className="text-sm font-body text-muted-foreground">
          Showing <span className="font-semibold text-foreground">4</span> invoices
        </p>
        <p className="text-sm font-body">
          Outstanding:{" "}
          <span className="font-heading font-bold text-accent">$275.00</span>
        </p>
      </div>
    </div>
  );
}
