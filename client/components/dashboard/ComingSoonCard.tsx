import type { LucideIcon } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

interface ComingSoonCardProps {
  id: string;
  icon: LucideIcon;
  label: string;
  blurb: string;
}

export function ComingSoonCard({ id, icon: Icon, label, blurb }: ComingSoonCardProps) {
  return (
    <Card id={id} className="scroll-mt-20 shadow-card ring-border">
      <CardContent className="py-3">
        <div className="flex items-start justify-between gap-3">
          <div className="grid size-11 place-items-center rounded-lg bg-primary text-primary-foreground shadow-brand">
            <Icon className="size-5" />
          </div>
          <Badge variant="secondary">Coming soon</Badge>
        </div>
        <h3 className="mt-4 text-lg font-bold">{label}</h3>
        <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{blurb}</p>
      </CardContent>
    </Card>
  );
}
