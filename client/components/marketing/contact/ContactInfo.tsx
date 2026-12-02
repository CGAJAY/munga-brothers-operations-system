import { Phone, Mail, MapPin } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

const details = [
  { icon: Phone, t: "Phone", v: "+254 700 000 000" },
  { icon: Mail, t: "Email", v: "hello@munga.co" },
  { icon: MapPin, t: "Yard", v: "Muthatari, Embu, Kenya" },
];

export function ContactInfo() {
  return (
    <div className="space-y-4">
      {details.map((i) => (
        <Card key={i.t} className="shadow-card ring-border">
          <CardContent className="flex items-start gap-4 py-2">
            <div className="grid size-11 shrink-0 place-items-center rounded-lg bg-primary text-primary-foreground shadow-brand">
              <i.icon className="size-5" />
            </div>
            <div>
              <p className="text-xs uppercase tracking-wider text-muted-foreground">{i.t}</p>
              <p className="mt-1 font-semibold">{i.v}</p>
            </div>
          </CardContent>
        </Card>
      ))}
      <div className="aspect-video overflow-hidden rounded-xl border border-border shadow-card">
        <iframe
          title="Map"
          src="https://www.openstreetmap.org/export/embed.html?bbox=37.38%2C-0.60%2C37.55%2C-0.45&layer=mapnik&marker=-0.54%2C37.45"
          className="h-full w-full"
          loading="lazy"
        />
      </div>
    </div>
  );
}
