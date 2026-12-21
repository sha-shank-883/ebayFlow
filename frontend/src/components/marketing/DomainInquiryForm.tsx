"use client";

import { useState } from "react";
import { ArrowRight, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { marketingConfig } from "@/config/marketing";

type InquiryFormData = {
  name: string;
  email: string;
  company: string;
  message: string;
  website: string;
};

const emptyForm: InquiryFormData = {
  name: "",
  email: "",
  company: "",
  message: "",
  website: "",
};

function getErrorMessage(body: unknown) {
  if (
    typeof body === "object" &&
    body !== null &&
    "message" in body &&
    typeof body.message === "string"
  ) {
    return body.message;
  }
  return "We couldn't send your inquiry. Please try again later.";
}

export function DomainInquiryForm() {
  const [formData, setFormData] = useState(emptyForm);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [feedback, setFeedback] = useState<{
    type: "success" | "error";
    message: string;
  } | null>(null);

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setIsSubmitting(true);
    setFeedback(null);

    try {
      const response = await fetch("/api/public/domain-inquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });
      const body: unknown = await response.json().catch(() => null);
      if (!response.ok) {
        throw new Error(getErrorMessage(body));
      }
      if (
        typeof body !== "object" ||
        body === null ||
        !("success" in body) ||
        body.success !== true
      ) {
        throw new Error(getErrorMessage(body));
      }

      setFormData(emptyForm);
      setFeedback({
        type: "success",
        message: `Your inquiry has been sent to ${marketingConfig.contact.email}.`,
      });
    } catch (error) {
      setFeedback({
        type: "error",
        message:
          error instanceof Error
            ? error.message
            : "We couldn't send your inquiry. Please try again later.",
      });
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="mt-10 rounded-2xl border border-border bg-background p-6 text-left md:p-8"
    >
      <h2 className="text-xl font-semibold text-foreground">
        Send a purchase inquiry
      </h2>
      <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
        Your message will be sent directly to {marketingConfig.contact.email}.
      </p>

      <div className="mt-6 grid gap-5 sm:grid-cols-2">
        <div className="hidden" aria-hidden="true">
          <label htmlFor="domain-inquiry-website">Website</label>
          <Input
            id="domain-inquiry-website"
            name="website"
            tabIndex={-1}
            autoComplete="off"
            value={formData.website}
            onChange={(event) =>
              setFormData({ ...formData, website: event.target.value })
            }
          />
        </div>
        <label className="space-y-2 text-sm font-medium text-foreground">
          Full name
          <Input
            name="name"
            autoComplete="name"
            maxLength={100}
            required
            value={formData.name}
            onChange={(event) =>
              setFormData({ ...formData, name: event.target.value })
            }
            className="mt-2 h-11"
          />
        </label>
        <label className="space-y-2 text-sm font-medium text-foreground">
          Email address
          <Input
            name="email"
            type="email"
            autoComplete="email"
            maxLength={254}
            required
            value={formData.email}
            onChange={(event) =>
              setFormData({ ...formData, email: event.target.value })
            }
            className="mt-2 h-11"
          />
        </label>
        <label className="space-y-2 text-sm font-medium text-foreground sm:col-span-2">
          Company (optional)
          <Input
            name="company"
            autoComplete="organization"
            maxLength={150}
            value={formData.company}
            onChange={(event) =>
              setFormData({ ...formData, company: event.target.value })
            }
            className="mt-2 h-11"
          />
        </label>
        <label className="space-y-2 text-sm font-medium text-foreground sm:col-span-2">
          Message
          <textarea
            name="message"
            required
            maxLength={3000}
            rows={5}
            value={formData.message}
            onChange={(event) =>
              setFormData({ ...formData, message: event.target.value })
            }
            className="mt-2 w-full rounded-md border border-input bg-background px-3 py-2 text-sm text-foreground placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            placeholder="Tell us about your interest in the domain."
          />
        </label>
      </div>

      {feedback && (
        <p
          role={feedback.type === "error" ? "alert" : "status"}
          className={`mt-5 text-sm ${
            feedback.type === "success"
              ? "text-green-700 dark:text-green-300"
              : "text-destructive"
          }`}
        >
          {feedback.message}
        </p>
      )}

      <Button
        type="submit"
        disabled={isSubmitting}
        className="mt-6 h-12 w-full bg-green-600 font-semibold text-white hover:bg-green-700"
      >
        {isSubmitting ? (
          <>
            Sending inquiry
            <Loader2 className="ml-2 h-4 w-4 animate-spin" />
          </>
        ) : (
          <>
            Submit inquiry
            <ArrowRight className="ml-2 h-4 w-4" />
          </>
        )}
      </Button>
    </form>
  );
}
