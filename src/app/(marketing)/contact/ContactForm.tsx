"use client";

import { useState } from "react";
import { useSearchParams } from "next/navigation";
import { Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { defaultSiteConfig } from "@/config/site";
import { submitContactForm } from "./actions";

const config = defaultSiteConfig;

interface FormState {
  name: string;
  phone: string;
  email: string;
  service: string;
  message: string;
  consent: boolean;
}

export function ContactForm() {
  const searchParams = useSearchParams();
  const preselectedService = searchParams.get("service") ?? "";

  const [form, setForm] = useState<FormState>({
    name: "",
    phone: "",
    email: "",
    service: config.services.find((s) => s.slug === preselectedService)?.name ?? "",
    message: "",
    consent: false,
  });
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  function handleChange(
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) {
    const { name, value, type } = e.target;
    const checked = type === "checkbox" ? (e.target as HTMLInputElement).checked : undefined;
    setForm((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  }

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError(null);
    setLoading(true);
    try {
      await submitContactForm(form);
      setSubmitted(true);
    } catch (err) {
      setError("Something went wrong. Please try again or call us directly.");
      console.error("Contact form error:", err);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="rounded-2xl border border-border bg-card p-8 shadow-sm md:p-10">
      <h2 className="font-heading text-2xl font-bold text-foreground">
        Request a Free Estimate
      </h2>
      <p className="mt-2 text-sm text-muted-foreground font-body">
        Fields marked with <span className="text-destructive">*</span> are required.
      </p>

      {submitted ? (
        <div className="mt-8 rounded-xl bg-primary/10 p-8 text-center">
          <div className="mb-4 inline-flex h-14 w-14 items-center justify-center rounded-full bg-primary/20">
            <Phone className="h-7 w-7 text-primary" />
          </div>
          <h3 className="font-heading text-xl font-bold text-foreground">
            Request Received!
          </h3>
          <p className="mt-3 text-base text-muted-foreground">
            Thank you for reaching out. A member of our team will contact you
            within one business day to schedule your free estimate.
          </p>
          <p className="mt-3 text-base text-muted-foreground">
            For urgent matters, call us directly at{" "}
            <a href={`tel:${config.phone}`} className="font-semibold text-primary hover:underline">
              {config.phoneFormatted}
            </a>
            .
          </p>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="mt-8 space-y-6">
          {error && (
            <div className="rounded-lg bg-destructive/10 border border-destructive/20 px-4 py-3 text-sm text-destructive font-body">
              {error}
            </div>
          )}

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
            <Input
              id="name"
              name="name"
              label="Full Name"
              placeholder="Jane Smith"
              required
              value={form.name}
              onChange={handleChange}
              autoComplete="name"
            />
            <Input
              id="phone"
              name="phone"
              type="tel"
              label="Phone Number"
              placeholder="(781) 555-0100"
              required
              value={form.phone}
              onChange={handleChange}
              autoComplete="tel"
            />
          </div>

          <Input
            id="email"
            name="email"
            type="email"
            label="Email Address"
            placeholder="jane@example.com"
            required
            value={form.email}
            onChange={handleChange}
            autoComplete="email"
          />

          <div className="flex flex-col gap-1.5 w-full">
            <label htmlFor="service" className="text-sm font-medium font-body text-foreground">
              Service Needed
            </label>
            <select
              id="service"
              name="service"
              value={form.service}
              onChange={handleChange}
              className="h-11 w-full rounded-lg border border-input bg-card px-4 py-2.5 text-sm font-body text-foreground transition-all duration-150 focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-1 focus:border-primary"
            >
              <option value="">Select a service…</option>
              {config.services.map((s) => (
                <option key={s.id} value={s.name}>{s.name}</option>
              ))}
              <option value="Other">Other</option>
            </select>
          </div>

          <Textarea
            id="message"
            name="message"
            label="Message"
            placeholder="Please describe your tree care needs, property size, or any relevant details…"
            value={form.message}
            onChange={handleChange}
            className="min-h-[140px]"
          />

          <div className="flex items-start gap-3">
            <input
              id="consent"
              name="consent"
              type="checkbox"
              required
              checked={form.consent}
              onChange={handleChange}
              className="mt-0.5 h-4 w-4 shrink-0 cursor-pointer rounded border-input accent-primary"
            />
            <label
              htmlFor="consent"
              className="text-sm leading-relaxed text-muted-foreground font-body cursor-pointer"
            >
              I agree to be contacted by {config.companyName} by phone or email
              regarding my tree care request.{" "}
              <span className="text-destructive" aria-hidden="true">*</span>
            </label>
          </div>

          <Button type="submit" variant="cta" size="lg" className="w-full sm:w-auto" disabled={loading}>
            {loading ? "Sending…" : "Send Request"}
          </Button>
        </form>
      )}
    </div>
  );
}
