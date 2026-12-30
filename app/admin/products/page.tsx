import Image from "next/image";
import Link from "next/link";
import { Plus, ExternalLink, Pencil } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { products } from "@/lib/data";

export const metadata = { title: "Admin · Products" };

export default function AdminProducts() {
  return (
    <div className="p-6 lg:p-8">
      <div className="mb-6 flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-fg">Products</h1>
          <p className="mt-1 text-sm text-muted">
            {products.length} products across {new Set(products.map((p) => p.category)).size} categories.
          </p>
        </div>
        <Button size="sm">
          <Plus className="h-4 w-4" strokeWidth={1.75} />
          Add Product
        </Button>
      </div>

      <Card className="overflow-hidden p-0">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-border text-left text-muted">
                <th className="px-5 py-3.5 font-medium">Product</th>
                <th className="px-5 py-3.5 font-medium">Category</th>
                <th className="px-5 py-3.5 font-medium">Origin</th>
                <th className="px-5 py-3.5 font-medium text-right">Price</th>
                <th className="px-5 py-3.5 font-medium text-right">Stock</th>
                <th className="px-5 py-3.5 font-medium text-right">Actions</th>
              </tr>
            </thead>
            <tbody>
              {products.map((p) => (
                <tr
                  key={p.id}
                  className="border-b border-border last:border-0 transition-colors hover:bg-glass-hover"
                >
                  <td className="px-5 py-3">
                    <div className="flex items-center gap-3">
                      <div className="relative h-10 w-10 shrink-0 overflow-hidden rounded-[var(--radius-md)]">
                        <Image
                          src={p.image}
                          alt={p.name}
                          fill
                          sizes="40px"
                          className="object-cover"
                        />
                      </div>
                      <div className="flex items-center gap-2">
                        <span className="font-medium text-fg">{p.name}</span>
                        {p.organic && (
                          <Badge variant="success" className="text-[10px]">Organic</Badge>
                        )}
                      </div>
                    </div>
                  </td>
                  <td className="px-5 py-3 text-fg-secondary">{p.category}</td>
                  <td className="px-5 py-3 text-muted">{p.origin}</td>
                  <td className="px-5 py-3 text-right">
                    <span className="font-medium text-fg">₦{p.price.toLocaleString()}</span>
                    <span className="text-xs text-muted"> {p.unit}</span>
                  </td>
                  <td className="px-5 py-3 text-right">
                    <span className={p.stock < 50 ? "text-warning" : "text-fg"}>
                      {p.stock}
                    </span>
                  </td>
                  <td className="px-5 py-3">
                    <div className="flex items-center justify-end gap-1">
                      <Button variant="ghost" size="icon" className="h-8 w-8" aria-label="Edit">
                        <Pencil className="h-4 w-4" strokeWidth={1.75} />
                      </Button>
                      <Button variant="ghost" size="icon" className="h-8 w-8" asChild aria-label="View on site">
                        <Link href={`/products/${p.id}`} target="_blank">
                          <ExternalLink className="h-4 w-4" strokeWidth={1.75} />
                        </Link>
                      </Button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
}
