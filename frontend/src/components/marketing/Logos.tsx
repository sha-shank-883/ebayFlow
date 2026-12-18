import { marketingConfig } from "@/config/marketing";

export function Logos() {
  return (
    <section className="border-y border-border bg-muted/20 py-12">
      <div className="container px-4">
        <p className="mb-7 text-center text-sm font-medium text-muted-foreground">
          Ways to connect HRMS Pro with your existing workflows
        </p>
        <ul className="flex flex-wrap items-center justify-center gap-x-8 gap-y-4">
          {marketingConfig.logos.map((item) => (
            <li
              key={item.name}
              className="text-base font-semibold text-foreground/70 sm:text-lg"
            >
              {item.name}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
