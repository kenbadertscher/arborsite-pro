"use client";

import { useState } from "react";
import { Send, CheckCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { createReviewRequest } from "@/app/(marketing)/review/actions";
import { defaultSiteConfig } from "@/config/site";

const config = defaultSiteConfig;

export function NewReviewRequestForm() {
  const [form, setForm] = useState({ customerName: "", customerEmail: "", customerPhone: "" });
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState<{ id: string; name: string } | null>(null);
  const [error, setError] = useState<string | null>(null);

  function handleChange(e: React.ChangeEvent<HTMLInputElement>) {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  }

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError(null);
    setLoading(true);
    try {
      const result = await createReviewRequest({
        customerName: form.customerName,
        customerEmail: form.customerEmail || undefined,
        customerPhone: form.customerPhone || undefined,
      });
      setSuccess({ id: result.id, name: form.customerName });
      setForm({ customerName: "", customerEmail: "", customerPhone: "" });
    } catch (err) {
      setError("Failed to create review request. Please try again.");
      console.error(err);
    } finally {
      setLoading(false);
    }
  }

  const reviewUrl = typeof window !== "undefined"
    ? `${window.location.origin}/review?rid=${success?.id ?? ""}`
    : `/review?rid=${success?.id ?? ""}`;

  return (
    <div>
      {success && (
        <div className="mb-5 rounded-lg bg-primary/10 border border-primary/20 px-4 py-4">
          <div className="flex items-start gap-3">
            <CheckCircle className="h-5 w-5 text-primary shrink-0 mt-0.5" />
            <div>
              <p className="text-sm font-semibold text-foreground font-body">
                Review request created for {success.name}!
              </p>
              <p className="text-xs text-muted-foreground font-body mt-1">
                Share this link with the customer:
              </p>
              <code className="block mt-1.5 text-xs bg-card border border-border rounded px-3 py-2 text-primary font-mono break-all">
                {typeof window !== "undefined"
                  ? `${window.location.origin}/review?rid=${success.id}`
                  : `/review?rid=${success.id}`}
              </code>
            </div>
          </div>
        </div>
      )}

      {error && (
        <div className="mb-4 rounded-lg bg-destructive/10 border border-destructive/20 px-4 py-3 text-sm text-destructive font-body">
          {error}
        </div>
      )}

      <form onSubmit={handleSubmit} className="grid grid-cols-1 sm:grid-cols-3 gap-4 items-end">
        <Input
          id="customerName"
          name="customerName"
          label="Customer Name"
          placeholder="Jane Smith"
          required
          value={form.customerName}
          onChange={handleChange}
        />
        <Input
          id="customerEmail"
          name="customerEmail"
          type="email"
          label="Email (optional)"
          placeholder="jane@example.com"
          value={form.customerEmail}
          onChange={handleChange}
        />
        <Input
          id="customerPhone"
          name="customerPhone"
          type="tel"
          label="Phone (optional)"
          placeholder="(781) 555-0100"
          value={form.customerPhone}
          onChange={handleChange}
        />
        <div className="sm:col-span-3">
          <Button
            type="submit"
            variant="default"
            size="md"
            disabled={loading}
            className="flex items-center gap-2"
          >
            {loading ? (
              "Creating…"
            ) : (
              <>
                <Send className="h-4 w-4" />
                Create Review Request
              </>
            )}
          </Button>
        </div>
      </form>
    </div>
  );
}
