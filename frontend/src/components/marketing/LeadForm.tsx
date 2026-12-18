"use client";

import { useState } from "react";
import { Mail, User, Building2, Users, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { marketingConfig } from "@/config/marketing";

export function LeadForm() {
  const [isPrepared, setIsPrepared] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    company: "",
    employees: "",
  });

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const body = [
      `Name: ${formData.name}`,
      `Work email: ${formData.email}`,
      `Company: ${formData.company}`,
      `Employee count: ${formData.employees}`,
    ].join("\n");
    const subject = encodeURIComponent("HRMS Pro demo request");
    window.location.href = `mailto:${marketingConfig.contact.email}?subject=${subject}&body=${encodeURIComponent(body)}`;
    setIsPrepared(true);
  };

  if (isPrepared) {
    return (
      <div className="rounded-3xl border border-green-500/20 bg-green-500/5 p-8 text-center">
        <h3 className="text-2xl font-bold text-foreground">Demo request prepared</h3>
        <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
          Your email app should open with the request. Send the message there to contact HRMS Pro. If it did not open, email{" "}
          <a
            href={`mailto:${marketingConfig.contact.email}`}
            className="font-semibold text-green-700 underline dark:text-green-300"
          >
            {marketingConfig.contact.email}
          </a>
          .
        </p>
        <Button
          variant="outline"
          onClick={() => setIsPrepared(false)}
          className="mt-6"
        >
          Prepare another request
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
      <h3 className="text-2xl font-bold text-foreground">Request a Free HRMS Demo</h3>
      <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
        Your details will be added to an email for you to review and send.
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
      <Button
        type="submit"
        className="mt-7 h-12 w-full bg-green-600 font-semibold text-white hover:bg-green-700"
      >
        Prepare Demo Request
        <ArrowRight className="ml-2 h-4 w-4" />
      </Button>
    </form>
  );
}
