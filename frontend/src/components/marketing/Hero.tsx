"use client";

import { motion } from "framer-motion";
import { ArrowRight, CalendarDays, Sparkles, Users, Wallet } from "lucide-react";
import { marketingConfig } from "@/config/marketing";

const capabilityIcons = [Users, Wallet, CalendarDays, Sparkles];
const capabilities = [
  "Core HR & employee management",
  "Payroll & payslip automation",
  "Attendance, leave & shift management",
  "AI HR Copilot",
];

export function Hero() {
  const hero = marketingConfig.hero;

  return (
    <section className="relative overflow-hidden bg-background pt-32 pb-24 md:pt-40 md:pb-32">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_-20%,#16a34a22,transparent_65%)]" />
      <div className="container relative z-10 px-6">
        <div className="mx-auto max-w-4xl text-center">
          <div className="mb-8 inline-flex items-center gap-2 rounded-full border border-green-500/20 bg-green-500/10 px-4 py-2 text-sm font-semibold text-green-700 dark:text-green-300">
            <Sparkles className="h-4 w-4" />
            {hero.badge}
          </div>
          <h1 className="text-4xl font-bold leading-tight tracking-tight text-foreground sm:text-6xl">
            {hero.title}{" "}
            <span className="text-green-600">{hero.titleAccent}</span>
          </h1>
          <p className="mx-auto mt-6 max-w-3xl text-lg leading-relaxed text-muted-foreground sm:text-xl">
            {hero.description}
          </p>
          <div className="mt-10 flex flex-col justify-center gap-4 sm:flex-row">
            <a
              href="https://hrmspro.online/demo"
              className="inline-flex h-12 items-center justify-center gap-2 rounded-xl bg-green-600 px-7 font-semibold text-white transition-colors hover:bg-green-700"
            >
              {hero.cta}
              <ArrowRight className="h-4 w-4" />
            </a>
            <a
              href="/features"
              className="inline-flex h-12 items-center justify-center rounded-xl border border-border px-7 font-semibold text-foreground transition-colors hover:bg-muted"
            >
              {hero.secondaryCta}
            </a>
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mx-auto mt-20 grid max-w-5xl gap-4 sm:grid-cols-2 lg:grid-cols-4"
        >
          {capabilities.map((label, index) => {
            const Icon = capabilityIcons[index];
            return (
              <div
                key={label}
                className="flex items-center gap-3 rounded-2xl border border-border bg-card/80 p-5"
              >
                <Icon className="h-5 w-5 shrink-0 text-green-600" />
                <span className="text-sm font-medium text-foreground">{label}</span>
              </div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
