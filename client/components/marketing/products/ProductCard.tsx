import Link from "next/link";
import Image, { StaticImageData } from "next/image";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";

type Product = {
  id: string | number;
  name: string;
  description: string;
  image: StaticImageData;
  unit: string;
  category: string;
};

export function ProductCard({ product: p }: { product: Product }) {
  return (
    <Card className="group overflow-hidden py-0 shadow-card transition-shadow hover:shadow-brand">
      <div className="aspect-[4/3] overflow-hidden bg-muted">
        <Image
          src={p.image}
          alt={p.name}
          width={400}
          height={300}
          className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
        />
      </div>
      <div className="p-5">
        <Badge variant="secondary" className="mb-2 text-[10px]">{p.category}</Badge>
        <h3 className="text-lg font-bold">{p.name}</h3>
        <p className="mt-1 line-clamp-2 text-sm text-muted-foreground">{p.description}</p>
        <div className="mt-4 flex items-end justify-between gap-3">
          <div className="text-xs text-muted-foreground">{p.unit}</div>
          <Link href="/contact">
            <Button size="sm">Request quote</Button>
          </Link>
        </div>
      </div>
    </Card>
  );
}
