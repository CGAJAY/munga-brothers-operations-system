import type { Metadata } from "next";
import Image from "next/image";
import { MarketingLayout } from "@/components/marketing/MarketingLayout";
import { Award, Users, Truck, Building2 } from "lucide-react";
import excavator from "@/public/excavator.jpg";

export const metadata: Metadata = {
  title: "About — Munga & Brothers",
  description: "Family-run construction supply company serving contractors across the region for over a decade.",
};

const stats = [
  { icon: Building2, n: "12+", l: "Years in business" },
  { icon: Truck, n: "20", l: "Trucks in fleet" },
  { icon: Users, n: "200+", l: "Contractor clients" },
  { icon: Award, n: "98%", l: "On-time delivery" },
];

export default function AboutPage() {
  return (
    <MarketingLayout>
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
        <p className="text-xs font-semibold uppercase tracking-widest text-primary">About us</p>
        <h1 className="mt-3 max-w-3xl text-balance text-4xl font-bold sm:text-5xl">
          A family business built on every load we deliver.
        </h1>

        <div className="mt-10 grid gap-10 lg:grid-cols-2 lg:items-center">
          <div className="relative aspect-[4/3] overflow-hidden rounded-2xl shadow-card">
            <Image
              src={excavator}
              alt="Excavator working at a construction site"
              fill
              className="object-cover"
              sizes="(min-width: 1024px) 50vw, 100vw"
            />
          </div>
          <div className="space-y-6">
            <p className="leading-relaxed text-muted-foreground">
              Munga & Brothers started in 2013 with a single tipper truck and a promise: deliver on time, every time. Twelve years on, we run a fleet of trucks, supply premium materials to over 200 contractors, and hire out machinery on sites across the region.
            </p>
            <p className="leading-relaxed text-muted-foreground">
              We&apos;re proudly family-owned and operator-led — every driver in our fleet is part of a performance and rewards program that keeps service standards high. When you order from us, you&apos;re working with a team that takes the job personally.
            </p>
          </div>
        </div>

        <div className="mt-16 grid grid-cols-2 gap-4 sm:grid-cols-4 sm:gap-6">
          {stats.map((s) => (
            <div
              key={s.l}
              className="rounded-xl border border-border bg-card p-5 shadow-card transition-shadow hover:shadow-elevated sm:p-6"
            >
              <s.icon className="size-6 text-primary" />
              <div className="mt-3 text-2xl font-bold sm:text-3xl">{s.n}</div>
              <div className="mt-1 text-xs uppercase tracking-wider text-muted-foreground">{s.l}</div>
            </div>
          ))}
        </div>
      </section>
    </MarketingLayout>
  );
}
