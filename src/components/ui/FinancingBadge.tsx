import Link from "next/link";
import { CreditCard, CheckCircle, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

const WISETACK_URL = "https://wisetack.com/for-consumers";

interface FinancingBadgeProps {
  variant?: "banner" | "badge";
  className?: string;
}

export function FinancingBadge({ variant = "banner", className = "" }: FinancingBadgeProps) {
  if (variant === "badge") {
    return (
      <Link
        href={WISETACK_URL}
        target="_blank"
        rel="noopener noreferrer"
        className={[
          "inline-flex items-center gap-2 rounded-full",
          "bg-amber-50 border border-amber-300",
          "px-3 py-1.5 text-sm font-semibold font-body text-amber-800",
          "hover:bg-amber-100 hover:border-amber-400 transition-colors",
          className,
        ].join(" ")}
      >
        <CreditCard className="w-4 h-4 text-amber-600 shrink-0" />
        Financing Available
        <ArrowRight className="w-3.5 h-3.5 text-amber-500" />
      </Link>
    );
  }

  // variant === "banner"
  return (
    <div
      className={[
        "relative overflow-hidden rounded-2xl",
        "bg-gradient-to-r from-[#0c3d1f] via-[#155730] to-[#1a6b3c]",
        "border border-green-700/50 shadow-md",
        className,
      ].join(" ")}
    >
      {/* Subtle amber accent bar on top */}
      <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-amber-500 via-amber-400 to-amber-500" />

      <div className="flex flex-col sm:flex-row items-center gap-6 px-6 py-6 sm:px-8">
        {/* Icon */}
        <div className="flex-shrink-0 w-14 h-14 rounded-xl bg-amber-400/20 border border-amber-400/30 flex items-center justify-center">
          <CreditCard className="w-7 h-7 text-amber-300" />
        </div>

        {/* Text content */}
        <div className="flex-1 text-center sm:text-left">
          <p className="font-heading font-bold text-white text-lg leading-snug">
            Financing Available
          </p>
          <p className="mt-1 text-green-200 text-sm leading-relaxed font-body">
            Affordable monthly payments for any budget.{" "}
            <span className="text-amber-300 font-semibold">
              Get pre-qualified in seconds
            </span>{" "}
            with no hard credit check.
          </p>
          <div className="mt-3 flex flex-wrap items-center justify-center sm:justify-start gap-4">
            {[
              "No hard credit check",
              "Instant decision",
              "Flexible terms",
            ].map((item) => (
              <span
                key={item}
                className="inline-flex items-center gap-1.5 text-xs font-medium text-green-300 font-body"
              >
                <CheckCircle className="w-3.5 h-3.5 text-green-400 shrink-0" />
                {item}
              </span>
            ))}
          </div>
        </div>

        {/* CTA Button */}
        <div className="shrink-0">
          <Button asChild variant="cta" size="md">
            <a
              href={WISETACK_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2"
            >
              Apply Now
              <ArrowRight className="w-4 h-4" />
            </a>
          </Button>
        </div>
      </div>
    </div>
  );
}
