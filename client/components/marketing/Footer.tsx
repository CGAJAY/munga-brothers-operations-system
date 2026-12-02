import Link from "next/link";
import { Logo } from "./Logo";
import { Separator } from "@/components/ui/separator";
import { Phone, Mail, MapPin } from "lucide-react";

const contactItems = [
  { icon: Phone, label: "+254 700 000 000" },
  { icon: Mail, label: "hello@munga.co" },
  { icon: MapPin, label: "Kiambu, Kenya" },
];

export function Footer() {
  return (
    <footer className="bg-secondary text-secondary-foreground">
      <div className="mx-auto grid max-w-7xl gap-10 px-6 py-14 sm:grid-cols-2 sm:px-6 md:grid-cols-4 lg:px-8 lg:py-16">
        <div className="space-y-4 sm:col-span-2 md:col-span-1">
          <Logo dark />
          <p className="max-w-xs text-sm leading-relaxed text-secondary-foreground/70">
            Reliable supply of construction materials, transport and machinery hire across the region.
          </p>
        </div>
        <div>
          <h4 className="font-display text-sm font-semibold tracking-wide text-secondary-foreground">Company</h4>
          <ul className="mt-4 space-y-2.5 text-sm text-secondary-foreground/70">
            <li><Link href="/about" className="transition-colors hover:text-primary">About</Link></li>
            <li><Link href="/services" className="transition-colors hover:text-primary">Services</Link></li>
            <li><Link href="/products" className="transition-colors hover:text-primary">Products</Link></li>
          </ul>
        </div>
        <div>
          <h4 className="font-display text-sm font-semibold tracking-wide text-secondary-foreground">Get in touch</h4>
          <ul className="mt-4 space-y-3 text-sm text-secondary-foreground/70">
            {contactItems.map(({ icon: Icon, label }) => (
              <li key={label} className="flex items-center gap-2.5">
                <span className="grid size-7 shrink-0 place-items-center rounded-md bg-white/10 text-primary">
                  <Icon className="size-3.5" />
                </span>
                {label}
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h4 className="font-display text-sm font-semibold tracking-wide text-secondary-foreground">Hours</h4>
          <ul className="mt-4 space-y-2.5 text-sm text-secondary-foreground/70">
            <li>Mon – Sat: 6am – 7pm</li>
            <li>Sun: 8am – 1pm</li>
          </ul>
        </div>
      </div>
      <Separator className="bg-white/10" />
      <div className="mx-auto flex max-w-7xl flex-col-reverse items-center gap-2 px-6 py-5 text-xs text-secondary-foreground/60 sm:flex-row sm:justify-between lg:px-8">
        <span>© {new Date().getFullYear()} Munga & Brothers. All rights reserved.</span>
        <span>Built for builders.</span>
      </div>
    </footer>
  );
}
