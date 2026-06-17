import type { Metadata } from "next";
import Link from "next/link";
import { Construction, CheckCircle2 } from "lucide-react";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

export const metadata: Metadata = {
  title: "Service History",
};

const serviceHistory = [
  {
    date: "March 1, 2026",
    service: "Deep Root Fertilization",
    technician: "Marcus Webb",
    notes:
      "Fertilized front yard oak and rear maple. 10 injection points. Recommended follow-up in 12 months.",
    amount: "$485.00",
  },
  {
    date: "February 5, 2026",
    service: "Tree Trimming & Pruning",
    technician: "Sarah Pelletier",
    notes:
      "Crown cleaned on three maples. Removed deadwood and two co-dominant leaders on street-side tree. All debris hauled.",
    amount: "$320.00",
  },
  {
    date: "October 22, 2025",
    service: "Emergency Limb Removal",
    technician: "Marcus Webb",
    notes:
      "Storm damage — 40 ft. hanging limb over driveway. Safely rigged and removed. No property damage. Same-day response.",
    amount: "$650.00",
  },
  {
    date: "July 14, 2025",
    service: "Stump Grinding",
    technician: "Chris Donovan",
    notes: "Ground 3 stumps from prior removal. Ground to 10 in. below grade. Chips left on site per customer request.",
    amount: "$350.00",
  },
  {
    date: "April 8, 2025",
    service: "Annual Canopy Inspection",
    technician: "Sarah Pelletier",
    notes:
      "Full property walkthrough. No immediate hazards identified. Recommended deep root fertilization for stressed rear maple before end of season.",
    amount: "$0.00",
  },
];

export default function ServiceHistoryPage() {
  return (
    <div className="max-w-4xl mx-auto px-6 py-10">
      {/* Demo banner */}
      <div className="bg-accent/10 border border-accent/30 text-accent-foreground rounded-lg p-3 mb-6 text-sm flex items-center gap-2">
        <Construction className="w-4 h-4 text-accent shrink-0" />
        <span>🚧 Demo mode — full portal functionality coming in a future release.</span>
      </div>

      {/* Page heading */}
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="font-heading font-bold text-3xl text-foreground mb-1">Service History</h1>
          <p className="text-muted-foreground font-body text-sm">
            A record of all completed services on your property.
          </p>
        </div>
        <Link
          href="/portal/dashboard"
          className="inline-flex items-center gap-1.5 text-sm font-body font-medium text-muted-foreground hover:text-primary transition-colors"
        >
          ← Dashboard
        </Link>
      </div>

      {/* Timeline */}
      <div className="relative">
        {/* Vertical line */}
        <div className="absolute left-5 top-5 bottom-5 w-0.5 bg-border hidden sm:block" />

        <div className="flex flex-col gap-6">
          {serviceHistory.map((entry, index) => (
            <div key={index} className="flex gap-6 items-start">
              {/* Timeline dot */}
              <div className="relative z-10 hidden sm:flex w-10 h-10 rounded-full bg-primary/10 border-2 border-primary/20 items-center justify-center shrink-0 mt-1">
                <CheckCircle2 className="w-5 h-5 text-primary" />
              </div>

              {/* Card */}
              <Card className="flex-1 border-border hover:shadow-md transition-shadow">
                <CardHeader className="pb-3">
                  <div className="flex flex-wrap items-start justify-between gap-2">
                    <div>
                      <Badge variant="success" className="mb-2 text-xs">
                        Completed
                      </Badge>
                      <CardTitle className="text-base">{entry.service}</CardTitle>
                    </div>
                    <p className="font-heading font-bold text-lg text-foreground shrink-0">
                      {entry.amount === "$0.00" ? (
                        <span className="text-primary text-sm font-body font-semibold">
                          Complimentary
                        </span>
                      ) : (
                        entry.amount
                      )}
                    </p>
                  </div>
                </CardHeader>
                <CardContent className="pt-0 space-y-2">
                  <div className="flex flex-wrap gap-x-6 gap-y-1 text-sm text-muted-foreground font-body">
                    <span>
                      <span className="font-semibold text-foreground">Date:</span> {entry.date}
                    </span>
                    <span>
                      <span className="font-semibold text-foreground">Technician:</span>{" "}
                      {entry.technician}
                    </span>
                  </div>
                  <p className="text-sm text-muted-foreground font-body leading-relaxed border-l-2 border-border pl-3 mt-1">
                    {entry.notes}
                  </p>
                </CardContent>
              </Card>
            </div>
          ))}
        </div>
      </div>

      {/* Summary */}
      <div className="mt-10 bg-muted border border-border rounded-lg px-5 py-4 flex flex-wrap items-center justify-between gap-3">
        <p className="text-sm font-body text-muted-foreground">
          Showing <span className="font-semibold text-foreground">5</span> completed services
        </p>
        <p className="text-sm font-body">
          Total spent:{" "}
          <span className="font-heading font-bold text-foreground">$1,805.00</span>
        </p>
      </div>
    </div>
  );
}
