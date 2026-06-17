import Link from "next/link";
import { TreeDeciduous } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-background px-6">
      <div className="text-center max-w-md">
        <div className="w-16 h-16 rounded-2xl bg-primary flex items-center justify-center mx-auto mb-6">
          <TreeDeciduous size={32} className="text-white" />
        </div>
        <h1 className="font-heading font-bold text-6xl text-primary mb-3">404</h1>
        <h2 className="font-heading font-semibold text-2xl text-foreground mb-4">Page Not Found</h2>
        <p className="text-muted-foreground mb-8">
          Looks like this branch doesn&apos;t exist. Let&apos;s get you back to solid ground.
        </p>
        <div className="flex gap-3 justify-center">
          <Button variant="default" asChild>
            <Link href="/">Back to Home</Link>
          </Button>
          <Button variant="outline" asChild>
            <Link href="/contact">Contact Us</Link>
          </Button>
        </div>
      </div>
    </div>
  );
}
