"use client";

import { useState } from "react";
import { Mail, User, Building2, Users, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
export function LeadForm() {
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    company: "",
    employees: "",
    website: "",
  });
  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setIsSubmitting(true);
    setError("");

    try {
      const response = await fetch("/api/public/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          company: formData.company,
          subject: "HRMS Pro demo request",
          message: `Employee count: ${formData.employees}`,
          website: formData.website,
        }),
      });
      const body: unknown = await response.json().catch(() => null);
      if (!response.ok) {
        const message =
          typeof body === "object" &&
          body !== null &&
          "message" in body &&
          typeof body.message === "string"
            ? body.message
            : "We couldn't send your request.";
        throw new Error(message);
      }
      setIsSubmitted(true);
    } catch (submitError) {
      setError(
        submitError instanceof Error
          ? submitError.message
          : "We couldn't send your request."
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  if (isSubmitted) {
    return (
      <div className="rounded-3xl border border-green-500/20 bg-green-500/5 p-8 text-center">
        <h3 className="text-2xl font-bold text-foreground">Demo request sent</h3>
        <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
          Our team will contact you using the email address you provided.
        </p>
        <Button
          variant="outline"
          onClick={() => setIsSubmitted(false)}
          className="mt-6"
        >
          Send another request
        </Button>
      </div>
    );
  }

  const fields = [
    { key: "name", label: "Full Name", placeholder: "Your name", icon: User, type: "text" },
    { key: "email", label: "Work Email", placeholder: "you@company.com", icon: Mail, type: "email" },
    { key: "company", label: "Company Name", placeholder: "Your organization", icon: Building2, type: "text" },
    { key: "employees", label: "Employee Count", placeholder: "e.g. 50", icon: Users, type: "number" },
  ] as const;

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-3xl border border-border bg-card p-7 shadow-lg md:p-9"
    >
      <div className="hidden" aria-hidden="true">
        <label htmlFor="lead-website">Website</label>
        <Input
          id="lead-website"
          name="website"
          tabIndex={-1}
          autoComplete="off"
          value={formData.website}
          onChange={(event) =>
            setFormData({ ...formData, website: event.target.value })
          }
        />
      </div>
      <h3 className="text-2xl font-bold text-foreground">Request a Free HRMS Demo</h3>
      <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
        Submit your details directly to the HRMS Pro team.
      </p>
      <div className="mt-7 grid gap-5 sm:grid-cols-2">
        {fields.map(({ key, label, placeholder, icon: Icon, type }) => (
          <label key={key} className="block space-y-2">
            <span className="text-sm font-medium text-foreground">{label}</span>
            <span className="relative block">
              <Icon className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                type={type}
                min={type === "number" ? 1 : undefined}
                required
                value={formData[key]}
                onChange={(event) =>
                  setFormData({ ...formData, [key]: event.target.value })
                }
                placeholder={placeholder}
                className="h-12 pl-10"
              />
            </span>
          </label>
        ))}
      </div>
      {error && (
        <p role="alert" className="mt-5 text-sm text-destructive">
          {error}
        </p>
      )}
      <Button
        type="submit"
        disabled={isSubmitting}
        className="mt-7 h-12 w-full bg-green-600 font-semibold text-white hover:bg-green-700"
      >
        {isSubmitting ? "Sending request..." : "Send Demo Request"}
        <ArrowRight className="ml-2 h-4 w-4" />
      </Button>
    </form>
  );
}
