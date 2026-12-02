import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";

export function CtaSection() {
  return (
    <section className="mx-auto max-w-7xl px-4 pt-10 sm:px-6 lg:px-8">
      <div className="flex flex-col gap-6 rounded-2xl bg-gradient-hero p-6 text-primary-foreground shadow-brand sm:p-10 md:flex-row md:items-center md:justify-between md:p-14">
        <div>
          <h2 className="text-balance text-3xl font-bold sm:text-4xl">
            Need materials on site today?
          </h2>
          <p className="mt-2 text-primary-foreground/80">
            Place an order and we&apos;ll dispatch within 24 hours.
          </p>
        </div>
        <Link href="/contact">
          <Button size="lg" variant="secondary" className="shadow-elevated">
            Request a Quote <ArrowRight className="ml-2 h-4 w-4" />
          </Button>
        </Link>
      </div>
    </section>
  );
}