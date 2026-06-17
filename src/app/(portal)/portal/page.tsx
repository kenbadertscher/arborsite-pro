import { SignIn } from "@clerk/nextjs";
import { ShieldCheck, TreeDeciduous } from "lucide-react";
import { defaultSiteConfig } from "@/config/site";

const config = defaultSiteConfig;

export default function PortalLoginPage() {
  return (
    <div className="flex items-center justify-center min-h-[calc(100vh-3.5rem)] px-4 py-12 bg-[#f7f7f7]">
      <div className="w-full max-w-md flex flex-col items-center gap-6">

        {/* Branding */}
        <div className="flex flex-col items-center gap-3 text-center">
          <div className="w-14 h-14 rounded-2xl bg-primary flex items-center justify-center shadow-md">
            <TreeDeciduous className="w-7 h-7 text-white" />
          </div>
          <div>
            <p className="font-heading font-bold text-foreground text-xl">{config.companyName}</p>
            <p className="text-muted-foreground text-sm font-body mt-0.5">Customer Portal</p>
          </div>
        </div>

        {/* Clerk SignIn — appearance customised to match site palette */}
        <SignIn
          routing="hash"
          appearance={{
            variables: {
              colorPrimary: "#15803D",
              colorText: "#1a1a1a",
              colorBackground: "#ffffff",
              colorInputBackground: "#ffffff",
              colorInputText: "#1a1a1a",
              borderRadius: "0.75rem",
              fontFamily: "Inter, ui-sans-serif, system-ui, sans-serif",
            },
            elements: {
              card: "shadow-lg border border-border",
              headerTitle: "font-heading font-bold text-foreground",
              headerSubtitle: "text-muted-foreground font-body",
              formButtonPrimary:
                "bg-primary hover:bg-secondary text-white font-body font-semibold rounded-lg transition-colors",
              footerActionLink: "text-primary hover:text-secondary font-semibold",
              footer: "hidden",
              formFieldInput:
                "border border-border rounded-lg font-body focus:ring-primary focus:border-primary",
              formFieldLabel: "text-foreground font-body font-medium",
              identityPreviewText: "font-body text-foreground",
              dividerLine: "bg-border",
              dividerText: "text-muted-foreground font-body",
            },
          }}
        />

        {/* Access note */}
        <div className="flex items-start gap-2.5 bg-white border border-border rounded-xl px-4 py-3 w-full">
          <ShieldCheck className="w-4 h-4 text-primary shrink-0 mt-0.5" />
          <p className="text-xs text-muted-foreground font-body leading-relaxed">
            Portal access is provided to existing customers.{" "}
            <a href="/contact" className="text-primary font-semibold hover:underline">
              Contact us
            </a>{" "}
            to get set up.
          </p>
        </div>
      </div>
    </div>
  );
}
