"use client";

import { motion } from "framer-motion";
import {
  BarChart3,
  CalendarDays,
  CheckCircle,
  FileText,
  Sparkles,
  UserPlus,
  Users,
  Wallet,
} from "lucide-react";
import Link from "next/link";
import { marketingConfig } from "@/config/marketing";

const iconMap = {
  Users,
  Wallet,
  CalendarDays,
  Sparkles,
  BarChart3,
  UserPlus,
  CheckCircle,
  FileText,
};

export function Features() {
  return (
    <section id="features" className="relative overflow-hidden bg-background py-24 md:py-32">
      <div className="container relative z-10 px-4">
        <div className="mx-auto mb-16 max-w-3xl text-center">
          <span className="mb-6 inline-flex items-center gap-2 rounded-full border border-green-500/20 bg-green-500/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-green-700 dark:text-green-300">
            {marketingConfig.featureSection.badge}
          </span>
          <h2 className="mb-6 text-3xl font-bold tracking-tight text-foreground md:text-5xl">
            {marketingConfig.featureSection.title}{" "}
            <span className="text-green-600">
              {marketingConfig.featureSection.titleAccent}
            </span>
          </h2>
          <p className="text-lg leading-relaxed text-muted-foreground">
            {marketingConfig.featureSection.description}
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {marketingConfig.services.map((service, index) => {
            const Icon = iconMap[service.icon as keyof typeof iconMap] || Sparkles;
            return (
              <motion.article
                key={service.title}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.35, delay: index * 0.04 }}
                className="rounded-3xl border border-border bg-card/70 p-8"
              >
                <div className="mb-6 flex h-12 w-12 items-center justify-center rounded-2xl bg-green-500/10 text-green-700 dark:text-green-300">
                  <Icon className="h-6 w-6" />
                </div>
                <h3 className="mb-3 text-xl font-bold text-foreground">
                  {service.title}
                </h3>
                <p className="mb-6 text-sm leading-relaxed text-muted-foreground">
                  {service.description}
                </p>
                <Link
                  href="/features"
                  className="text-sm font-semibold text-green-700 hover:underline dark:text-green-300"
                >
                  Explore features
                </Link>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
