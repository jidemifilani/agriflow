import { notFound } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import {
  ArrowLeft,
  MapPin,
  Package,
  ShieldCheck,
  Truck,
  Star,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { products } from "@/lib/data";

interface Props {
  params: Promise<{ id: string }>;
}

export async function generateStaticParams() {
  return products.map((p) => ({ id: p.id }));
}

export default async function ProductDetailPage({ params }: Props) {
  const { id } = await params;
  const product = products.find((p) => p.id === id);

  if (!product) notFound();

  const related = products
    .filter((p) => p.category === product.category && p.id !== product.id)
    .slice(0, 3);

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      {/* Back */}
      <Button variant="ghost" size="sm" asChild className="mb-6">
        <Link href="/products">
          <ArrowLeft className="h-4 w-4" strokeWidth={1.75} />
          Back to Products
        </Link>
      </Button>

      <div className="grid grid-cols-1 gap-10 lg:grid-cols-2">
        {/* Image */}
        <div className="relative h-80 overflow-hidden rounded-[var(--radius-xl)] border border-border lg:h-[480px]">
          <Image
            src={product.image}
            alt={product.name}
            fill
            priority
            sizes="(max-width: 1024px) 100vw, 50vw"
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
        </div>

        {/* Details */}
        <div>
          <div className="flex flex-wrap items-center gap-2">
            <Badge variant="muted">{product.category}</Badge>
            {product.organic && <Badge variant="success">Organic</Badge>}
          </div>

          <h1 className="mt-4 text-3xl font-bold tracking-tight text-fg sm:text-4xl">
            {product.name}
          </h1>

          <div className="mt-3 flex items-center gap-2 text-sm text-muted">
            <MapPin className="h-4 w-4" strokeWidth={1.75} />
            {product.origin}
          </div>

          <div className="mt-6 flex items-baseline gap-2">
            <span className="text-3xl font-bold text-fg">
              ₦{product.price.toLocaleString()}
            </span>
            <span className="text-muted">{product.unit}</span>
          </div>

          <p className="mt-6 text-fg-secondary leading-relaxed">
            {product.description}
          </p>

          <div className="mt-6 grid grid-cols-2 gap-4">
            <div className="rounded-[var(--radius-lg)] border border-border p-4">
              <Package className="h-5 w-5 text-accent" strokeWidth={1.75} />
              <p className="mt-2 text-sm font-medium text-fg">In Stock</p>
              <p className="text-xs text-muted">{product.stock} units available</p>
            </div>
            <div className="rounded-[var(--radius-lg)] border border-border p-4">
              <Truck className="h-5 w-5 text-accent" strokeWidth={1.75} />
              <p className="mt-2 text-sm font-medium text-fg">Delivery</p>
              <p className="text-xs text-muted">2-5 business days</p>
            </div>
            <div className="rounded-[var(--radius-lg)] border border-border p-4">
              <ShieldCheck className="h-5 w-5 text-accent" strokeWidth={1.75} />
              <p className="mt-2 text-sm font-medium text-fg">Quality Tested</p>
              <p className="text-xs text-muted">Lab-verified produce</p>
            </div>
            <div className="rounded-[var(--radius-lg)] border border-border p-4">
              <Star className="h-5 w-5 text-accent" strokeWidth={1.75} />
              <p className="mt-2 text-sm font-medium text-fg">Rating</p>
              <p className="text-xs text-muted">4.8/5 from 120 buyers</p>
            </div>
          </div>

          <div className="mt-8 flex flex-wrap gap-3">
            <Button size="lg" className="flex-1 sm:flex-none">
              Request Quote
            </Button>
            <Button variant="secondary" size="lg" className="flex-1 sm:flex-none">
              Add to Inquiry List
            </Button>
          </div>
        </div>
      </div>

      {/* Related */}
      {related.length > 0 && (
        <section className="mt-16">
          <h2 className="text-2xl font-bold text-fg">Related Products</h2>
          <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((item) => (
              <Link key={item.id} href={`/products/${item.id}`}>
                <Card className="group h-full overflow-hidden transition-transform duration-200 hover:-translate-y-1">
                  <CardContent>
                    <div className="relative -mx-6 -mt-6 mb-3 h-32 overflow-hidden">
                      <Image
                        src={item.image}
                        alt={item.name}
                        fill
                        sizes="(max-width: 1024px) 50vw, 33vw"
                        className="object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                    </div>
                    <h3 className="font-semibold text-fg group-hover:text-accent transition-colors">
                      {item.name}
                    </h3>
                    <div className="mt-1 flex items-baseline gap-1">
                      <span className="font-bold text-fg">
                        ₦{item.price.toLocaleString()}
                      </span>
                      <span className="text-xs text-muted">{item.unit}</span>
                    </div>
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
