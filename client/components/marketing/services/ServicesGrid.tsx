import { Package, Truck, Wrench, Check } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

const services = [
  {
    icon: Package,
    title: "Construction Materials",
    desc: "Wholesale and retail supply of sand, ballast, hardcore and aggregate — sourced from approved quarries.",
    bullets: ["Quality-tested aggregates", "Bulk pricing available", "Same-day delivery"],
  },
  {
    icon: Truck,
    title: "Truck Transport",
    desc: "A fleet of 10-ton tipper trucks for material delivery, debris removal and site logistics across the region.",
    bullets: ["10-ton tipper fleet", "GPS tracked deliveries", "Per-trip or contract rates"],
  },
  {
    icon: Wrench,
    title: "Machinery Hire",
    desc: "Tractors and construction machinery available with experienced operators on daily, weekly or project terms.",
    bullets: ["Tractors with operators", "Site clearance equipment", "Flexible hire periods"],
  },
];

export function ServicesGrid() {
  return (
    <section className="mx-auto grid max-w-7xl gap-6 px-4 py-16 sm:grid-cols-2 sm:px-6 sm:py-20 md:grid-cols-3 lg:px-8">
      {services.map((s) => (
        <Card
          key={s.title}
          className="shadow-card ring-border transition-shadow hover:shadow-elevated"
        >
          <CardContent className="py-3">
            <div className="grid size-12 place-items-center rounded-lg bg-primary text-primary-foreground shadow-brand">
              <s.icon className="size-6" />
            </div>
            <h2 className="mt-5 text-xl font-bold">{s.title}</h2>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{s.desc}</p>
            <ul className="mt-5 space-y-2">
              {s.bullets.map((b) => (
                <li key={b} className="flex items-start gap-2 text-sm">
                  <Check className="mt-0.5 size-4 shrink-0 text-primary" />
                  {b}
                </li>
              ))}
            </ul>
          </CardContent>
        </Card>
      ))}
    </section>
  );
}
