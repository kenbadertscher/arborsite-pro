"use client";

import { useState } from "react";
import { CheckCircle, ChevronRight, ChevronLeft, ClipboardList } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import type { ServiceConfig } from "@/config/site";
import { submitEstimateRequest } from "./actions";

interface EstimateFormProps {
  services: ServiceConfig[];
}

interface FormData {
  service: string;
  urgency: string;
  address: string;
  city: string;
  description: string;
  name: string;
  phone: string;
  email: string;
  consent: boolean;
}

const URGENCY_OPTIONS = [
  { value: "standard", label: "Standard", description: "Within 1–2 weeks" },
  { value: "urgent", label: "Urgent", description: "Within 2–3 days" },
  { value: "emergency", label: "Emergency", description: "Same day / ASAP" },
];

export function EstimateForm({ services }: EstimateFormProps) {
  const [step, setStep] = useState(1);
  const [form, setForm] = useState<FormData>({
    service: "",
    urgency: "standard",
    address: "",
    city: "",
    description: "",
    name: "",
    phone: "",
    email: "",
    consent: false,
  });
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  function set<K extends keyof FormData>(key: K, value: FormData[K]) {
    setForm((prev) => ({ ...prev, [key]: value }));
  }

  function handleInput(e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) {
    const { name, value, type } = e.target;
    if (type === "checkbox") {
      set(name as keyof FormData, (e.target as HTMLInputElement).checked as FormData[keyof FormData]);
    } else {
      set(name as keyof FormData, value as FormData[keyof FormData]);
    }
  }

  function canAdvanceStep1() {
    return form.service !== "" && form.urgency !== "";
  }

  function canAdvanceStep2() {
    return form.address.trim() !== "" && form.city.trim() !== "";
  }

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError(null);
    setLoading(true);
    try {
      await submitEstimateRequest({
        name: form.name,
        phone: form.phone,
        email: form.email,
        service: form.service,
        address: form.address,
        city: form.city,
        description: form.description,
        urgency: form.urgency,
      });
      setSubmitted(true);
    } catch (err) {
      setError("Something went wrong. Please try again or call us directly.");
      console.error("Estimate form error:", err);
    } finally {
      setLoading(false);
    }
  }

  if (submitted) {
    return (
      <div className="rounded-2xl border border-border bg-card p-10 shadow-sm text-center">
        <div className="mb-5 inline-flex h-16 w-16 items-center justify-center rounded-full bg-primary/15">
          <CheckCircle className="h-8 w-8 text-primary" />
        </div>
        <h3 className="font-heading text-2xl font-bold text-foreground mb-3">
          Estimate Request Received!
        </h3>
        <p className="text-muted-foreground font-body leading-relaxed max-w-md mx-auto">
          Thank you, {form.name}. We&apos;ll review your request for{" "}
          <strong>{form.service}</strong> at {form.address}, {form.city} and follow up
          within one business day with your free estimate.
        </p>
        <p className="mt-4 text-sm text-muted-foreground font-body">
          For emergencies, call us immediately at any time — we&apos;re available 24/7.
        </p>
      </div>
    );
  }

  return (
    <div className="rounded-2xl border border-border bg-card shadow-sm overflow-hidden">
      {/* Step indicator */}
      <div className="border-b border-border bg-muted/50 px-8 py-4">
        <div className="flex items-center gap-3">
          {[1, 2, 3].map((s) => (
            <div key={s} className="flex items-center gap-3">
              <div
                className={`flex h-8 w-8 items-center justify-center rounded-full text-sm font-semibold transition-colors ${
                  s < step
                    ? "bg-primary text-white"
                    : s === step
                    ? "bg-primary text-white ring-4 ring-primary/20"
                    : "bg-border text-muted-foreground"
                }`}
              >
                {s < step ? <CheckCircle className="h-4 w-4" /> : s}
              </div>
              <span
                className={`text-sm font-body font-medium hidden sm:inline ${
                  s === step ? "text-foreground" : "text-muted-foreground"
                }`}
              >
                {s === 1 ? "Service & Urgency" : s === 2 ? "Property Details" : "Your Contact Info"}
              </span>
              {s < 3 && <ChevronRight className="h-4 w-4 text-muted-foreground" />}
            </div>
          ))}
          <span className="ml-auto text-xs text-muted-foreground font-body">
            Step {step} of 3
          </span>
        </div>
      </div>

      <div className="p-8 md:p-10">
        {/* Step 1: Service + Urgency */}
        {step === 1 && (
          <div className="space-y-6">
            <div>
              <h2 className="font-heading text-xl font-bold text-foreground mb-1">
                What service do you need?
              </h2>
              <p className="text-sm text-muted-foreground font-body">
                Select the service that best matches your needs.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {services.map((svc) => (
                <button
                  key={svc.id}
                  type="button"
                  onClick={() => set("service", svc.name)}
                  className={`text-left rounded-xl border-2 px-4 py-4 transition-all duration-150 focus:outline-none focus:ring-2 focus:ring-primary/30 ${
                    form.service === svc.name
                      ? "border-primary bg-primary/5"
                      : "border-border bg-card hover:border-primary/40 hover:bg-muted/50"
                  }`}
                >
                  <div className="flex items-center gap-2">
                    <div
                      className={`h-4 w-4 rounded-full border-2 flex-shrink-0 transition-colors ${
                        form.service === svc.name
                          ? "border-primary bg-primary"
                          : "border-input"
                      }`}
                    />
                    <span className="font-heading font-semibold text-sm text-foreground">
                      {svc.name}
                    </span>
                  </div>
                  <p className="mt-1.5 text-xs text-muted-foreground font-body leading-relaxed pl-6">
                    {svc.shortDescription}
                  </p>
                </button>
              ))}
            </div>

            <div>
              <label className="block text-sm font-medium font-body text-foreground mb-3">
                How soon do you need service?
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {URGENCY_OPTIONS.map((opt) => (
                  <button
                    key={opt.value}
                    type="button"
                    onClick={() => set("urgency", opt.value)}
                    className={`rounded-xl border-2 px-4 py-3 text-center transition-all duration-150 focus:outline-none focus:ring-2 focus:ring-primary/30 ${
                      form.urgency === opt.value
                        ? "border-primary bg-primary/5"
                        : "border-border bg-card hover:border-primary/40 hover:bg-muted/50"
                    }`}
                  >
                    <p className="font-heading font-semibold text-sm text-foreground">
                      {opt.label}
                    </p>
                    <p className="text-xs text-muted-foreground font-body mt-0.5">
                      {opt.description}
                    </p>
                  </button>
                ))}
              </div>
            </div>

            <div className="flex justify-end">
              <Button
                type="button"
                variant="cta"
                size="lg"
                onClick={() => setStep(2)}
                disabled={!canAdvanceStep1()}
                className="flex items-center gap-2"
              >
                Next: Property Details
                <ChevronRight className="h-4 w-4" />
              </Button>
            </div>
          </div>
        )}

        {/* Step 2: Address + Description */}
        {step === 2 && (
          <div className="space-y-6">
            <div>
              <h2 className="font-heading text-xl font-bold text-foreground mb-1">
                Where is the property?
              </h2>
              <p className="text-sm text-muted-foreground font-body">
                We&apos;ll use this to provide an accurate estimate.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              <div className="sm:col-span-2">
                <Input
                  id="address"
                  name="address"
                  label="Street Address"
                  placeholder="123 Maple Street"
                  required
                  value={form.address}
                  onChange={handleInput}
                  autoComplete="street-address"
                />
              </div>
              <Input
                id="city"
                name="city"
                label="City / Town"
                placeholder="Stoughton"
                required
                value={form.city}
                onChange={handleInput}
                autoComplete="address-level2"
              />
            </div>

            <Textarea
              id="description"
              name="description"
              label="Job Description (optional)"
              placeholder="Describe the trees, any hazards, access concerns, or other details that would help us prepare an accurate estimate…"
              value={form.description}
              onChange={handleInput}
              className="min-h-[120px]"
            />

            <div className="flex items-center justify-between">
              <Button
                type="button"
                variant="ghost"
                size="md"
                onClick={() => setStep(1)}
                className="flex items-center gap-2 text-muted-foreground"
              >
                <ChevronLeft className="h-4 w-4" />
                Back
              </Button>
              <Button
                type="button"
                variant="cta"
                size="lg"
                onClick={() => setStep(3)}
                disabled={!canAdvanceStep2()}
                className="flex items-center gap-2"
              >
                Next: Your Info
                <ChevronRight className="h-4 w-4" />
              </Button>
            </div>
          </div>
        )}

        {/* Step 3: Contact Info */}
        {step === 3 && (
          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <h2 className="font-heading text-xl font-bold text-foreground mb-1">
                How can we reach you?
              </h2>
              <p className="text-sm text-muted-foreground font-body">
                We&apos;ll send your free estimate to this contact information.
              </p>
            </div>

            {error && (
              <div className="rounded-lg bg-destructive/10 border border-destructive/20 px-4 py-3 text-sm text-destructive font-body">
                {error}
              </div>
            )}

            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              <Input
                id="name"
                name="name"
                label="Full Name"
                placeholder="Jane Smith"
                required
                value={form.name}
                onChange={handleInput}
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
                onChange={handleInput}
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
              onChange={handleInput}
              autoComplete="email"
            />

            <div className="flex items-start gap-3">
              <input
                id="consent"
                name="consent"
                type="checkbox"
                required
                checked={form.consent}
                onChange={handleInput}
                className="mt-0.5 h-4 w-4 shrink-0 cursor-pointer rounded border-input accent-primary"
              />
              <label
                htmlFor="consent"
                className="text-sm leading-relaxed text-muted-foreground font-body cursor-pointer"
              >
                I agree to be contacted by phone or email regarding my estimate request.{" "}
                <span className="text-destructive" aria-hidden="true">*</span>
              </label>
            </div>

            <div className="flex items-center justify-between">
              <Button
                type="button"
                variant="ghost"
                size="md"
                onClick={() => setStep(2)}
                className="flex items-center gap-2 text-muted-foreground"
              >
                <ChevronLeft className="h-4 w-4" />
                Back
              </Button>
              <Button
                type="submit"
                variant="cta"
                size="lg"
                disabled={loading}
                className="flex items-center gap-2"
              >
                {loading ? (
                  "Submitting…"
                ) : (
                  <>
                    <ClipboardList className="h-4 w-4" />
                    Submit Estimate Request
                  </>
                )}
              </Button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
