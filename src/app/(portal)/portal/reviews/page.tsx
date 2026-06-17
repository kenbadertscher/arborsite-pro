export const dynamic = "force-dynamic";
import type { Metadata } from "next";
import { Star, CheckCircle, XCircle } from "lucide-react";
import {
  Card,
  CardHeader,
  CardTitle,
  CardContent,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { prisma } from "@/lib/prisma";
import { NewReviewRequestForm } from "./NewReviewRequestForm";

export const metadata: Metadata = {
  title: "Review Requests",
};

export default async function ReviewsPage() {
  const requests = await prisma.reviewRequest.findMany({
    orderBy: { sentAt: "desc" },
  });

  return (
    <div className="max-w-6xl mx-auto px-6 py-10">
      <div className="flex items-center gap-3 mb-8">
        <div className="w-10 h-10 rounded-xl bg-yellow-100 flex items-center justify-center">
          <Star className="w-5 h-5 text-yellow-600 fill-yellow-500" />
        </div>
        <div>
          <h1 className="font-heading font-bold text-2xl text-foreground leading-none">
            Review Requests
          </h1>
          <p className="text-sm text-muted-foreground font-body mt-0.5">
            Send review links to customers and track who clicked.
          </p>
        </div>
      </div>

      {/* New request form */}
      <Card className="border-border mb-8">
        <CardHeader className="pb-4">
          <CardTitle className="text-base">Send a New Review Request</CardTitle>
        </CardHeader>
        <CardContent className="pt-0">
          <NewReviewRequestForm />
        </CardContent>
      </Card>

      {/* Table of past requests */}
      <Card className="border-border">
        <CardHeader className="pb-4">
          <CardTitle className="text-base">
            Sent Requests{" "}
            <span className="text-muted-foreground font-body font-normal text-sm">
              ({requests.length})
            </span>
          </CardTitle>
        </CardHeader>
        <CardContent className="pt-0">
          {requests.length === 0 ? (
            <p className="text-sm text-muted-foreground font-body py-6 text-center">
              No review requests sent yet. Use the form above to get started.
            </p>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-sm font-body">
                <thead>
                  <tr className="border-b border-border text-left">
                    <th className="pb-3 pr-4 text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                      Customer
                    </th>
                    <th className="pb-3 pr-4 text-xs font-semibold text-muted-foreground uppercase tracking-wider hidden sm:table-cell">
                      Contact
                    </th>
                    <th className="pb-3 pr-4 text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                      Sent
                    </th>
                    <th className="pb-3 pr-4 text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                      Clicked
                    </th>
                    <th className="pb-3 text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                      Platform
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border">
                  {requests.map((req) => (
                    <tr key={req.id} className="hover:bg-muted/50 transition-colors">
                      <td className="py-3 pr-4 font-medium text-foreground">
                        {req.customerName}
                      </td>
                      <td className="py-3 pr-4 text-muted-foreground hidden sm:table-cell">
                        {req.customerEmail ?? req.customerPhone ?? "—"}
                      </td>
                      <td className="py-3 pr-4 text-muted-foreground">
                        {req.sentAt.toLocaleDateString("en-US", {
                          month: "short",
                          day: "numeric",
                          year: "numeric",
                        })}
                      </td>
                      <td className="py-3 pr-4">
                        {req.clickedAt ? (
                          <span className="inline-flex items-center gap-1 text-primary font-medium">
                            <CheckCircle className="h-4 w-4" />
                            Yes
                          </span>
                        ) : (
                          <span className="inline-flex items-center gap-1 text-muted-foreground">
                            <XCircle className="h-4 w-4" />
                            No
                          </span>
                        )}
                      </td>
                      <td className="py-3">
                        {req.platform ? (
                          <Badge
                            variant={req.platform === "google" ? "default" : "secondary"}
                            className="capitalize"
                          >
                            {req.platform}
                          </Badge>
                        ) : (
                          <span className="text-muted-foreground">—</span>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
