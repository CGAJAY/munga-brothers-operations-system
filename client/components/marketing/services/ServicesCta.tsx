import Link from "next/link";
import { Button } from "@/components/ui/button";

export function ServicesCta() {
  return (
    <section className="mx-auto max-w-7xl px-4 pb-16 sm:px-6 sm:pb-20 lg:px-8">
      <div className="rounded-2xl bg-secondary p-6 text-center text-secondary-foreground shadow-card sm:p-10 md:p-14">
        <h2 className="text-balance text-3xl font-bold">Have a project in mind?</h2>
        <p className="mx-auto mt-2 max-w-md text-secondary-foreground/70">
          Tell us what you need — we&apos;ll send a tailored quote.
        </p>
        <Link href="/contact" className="mt-6 inline-block">
          <Button size="lg" className="shadow-brand">Request a Quote</Button>
        </Link>
      </div>
    </section>
  );
}
