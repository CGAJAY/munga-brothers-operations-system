import type { Metadata } from "next";
import { MarketingLayout } from "@/components/marketing/MarketingLayout";
import { ContactInfo } from "@/components/marketing/contact/ContactInfo";
import { ContactForm } from "@/components/marketing/contact/ContactForm";

export const metadata: Metadata = {
  title: "Contact — Munga & Brothers",
  description:
    "Get in touch with Munga & Brothers for materials, transport or machinery hire.",
};

export default function ContactPage() {
  return (
    <MarketingLayout>
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
        <p className="text-xs font-semibold uppercase tracking-widest text-primary">Contact</p>
        <h1 className="mt-3 text-4xl font-bold sm:text-5xl">Let&apos;s talk.</h1>
        <div className="mt-12 grid gap-10 md:grid-cols-2">
          <ContactInfo />
          <ContactForm />
        </div>
      </section>
    </MarketingLayout>
  );
}