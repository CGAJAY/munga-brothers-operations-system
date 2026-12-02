import { ProductCard } from "./ProductCard";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import ballast from "@/public/ballast.jpg";
import sand from "@/public/sand.jpg";
import truck from "@/public/truck.png";
import hardcore from "@/public/hardcore.jpg";
import tractor from "@/public/tractor.jpg";

const products = [
  { id: "p1", name: "River Sand", category: "Materials", unit: "per ton",  image: sand, description: "Clean, well-graded river sand ideal for plastering and concrete work." },
  { id: "p2", name: "Ballast", category: "Materials", unit: "per ton",  image: ballast, description: "Crushed stone aggregate for foundations and concrete mixes." },
  { id: "p4", name: "Hardcore", category: "Materials", unit: "per ton",  image: hardcore, description: "Coarse stone for sub-base filling and hardstanding." },
  { id: "p5", name: "Tipper Truck Hire", category: "Transport", unit: "per trip (20km)",  image: truck, description: "10-ton tipper trucks for material delivery and removals." },
  { id: "p6", name: "Tractor Hire", category: "Machinery", unit: "per day", image: tractor, description: "Tractors with operator for site preparation and haulage." },
];

const cats = ["All", "Materials", "Transport", "Machinery"] as const;

export function ProductsCatalog() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
      <Tabs defaultValue="All">
        <div className="flex flex-col gap-6 sm:flex-row sm:flex-wrap sm:items-end sm:justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-primary">Catalog</p>
            <h1 className="mt-3 text-4xl font-bold sm:text-5xl">Products & Pricing</h1>
            <p className="mt-3 max-w-xl text-muted-foreground">
              Transparent rates for materials, transport and machinery hire.
            </p>
          </div>

          <TabsList className="w-full overflow-x-auto sm:w-auto">
            {cats.map((c) => (
              <TabsTrigger key={c} value={c}>
                {c}
              </TabsTrigger>
            ))}
          </TabsList>
        </div>

        {cats.map((c) => {
          const list = c === "All" ? products : products.filter((p) => p.category === c);
          return (
            <TabsContent key={c} value={c} className="mt-10">
              <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                {list.map((p) => (
                  <ProductCard key={p.id} product={p} />
                ))}
              </div>
            </TabsContent>
          );
        })}
      </Tabs>
    </section>
  );
}
