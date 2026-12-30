import { notFound } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import {
  ArrowLeft,
  MapPin,
  Star,
  BadgeCheck,
  Leaf,
  Calendar,
  Maximize,
  Award,
  Tractor,
  Sprout,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { farms } from "@/lib/data-extended";
import { products } from "@/lib/data";

interface Props {
  params: Promise<{ id: string }>;
}

export async function generateStaticParams() {
  return farms.map((f) => ({ id: f.id }));
}

export default async function FarmDetailPage({ params }: Props) {
  const { id } = await params;
  const farm = farms.find((f) => f.id === id);
  if (!farm) notFound();

  const farmProducts = products
    .filter((p) => farm.crops.some((c) => p.name.toLowerCase().includes(c.toLowerCase())))
    .slice(0, 4);

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <Button variant="ghost" size="sm" asChild className="mb-6">
        <Link href="/farms">
          <ArrowLeft className="h-4 w-4" strokeWidth={1.75} />
          Back to Farms
        </Link>
      </Button>

      {/* Hero */}
      <div className="relative overflow-hidden rounded-[var(--radius-xl)] border border-border p-8">
        <Image
          src={farm.image}
          alt={farm.name}
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-surface/95 via-surface/80 to-surface/50" />
        <div className="relative flex flex-col gap-6 sm:flex-row sm:items-start sm:justify-between">
          <div>
            <div className="flex flex-wrap items-center gap-2">
              {farm.verified && (
                <Badge variant="info">
                  <BadgeCheck className="h-3.5 w-3.5" strokeWidth={1.75} />
                  Verified
                </Badge>
              )}
              {farm.organic && (
                <Badge variant="success">
                  <Leaf className="h-3.5 w-3.5" strokeWidth={1.75} />
                  Organic Certified
                </Badge>
              )}
            </div>
            <h1 className="mt-4 text-3xl font-bold tracking-tight text-fg sm:text-4xl">
              {farm.name}
            </h1>
            <p className="mt-2 flex items-center gap-1.5 text-muted">
              <MapPin className="h-4 w-4" strokeWidth={1.75} />
              {farm.location}, {farm.state} State
            </p>
            <p className="mt-1 text-sm text-muted">Managed by {farm.owner}</p>
          </div>
          <div className="flex items-center gap-2 rounded-[var(--radius-lg)] bg-warning/10 px-4 py-2">
            <Star className="h-5 w-5 fill-warning text-warning" strokeWidth={1.75} />
            <span className="text-xl font-bold text-fg">{farm.rating}</span>
            <span className="text-sm text-muted">/ 5.0</span>
          </div>
        </div>
      </div>

      <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-3">
        {/* Main */}
        <div className="lg:col-span-2">
          <h2 className="text-xl font-bold text-fg">About the Farm</h2>
          <p className="mt-3 leading-relaxed text-fg-secondary">
            {farm.description}
          </p>

          <h3 className="mt-8 text-lg font-semibold text-fg">Crops Grown</h3>
          <div className="mt-3 flex flex-wrap gap-2">
            {farm.crops.map((crop) => (
              <span
                key={crop}
                className="flex items-center gap-1.5 rounded-[var(--radius-full)] border border-border bg-surface-raised px-3 py-1.5 text-sm text-fg-secondary"
              >
                <Sprout className="h-3.5 w-3.5 text-accent" strokeWidth={1.75} />
                {crop}
              </span>
            ))}
          </div>

          <h3 className="mt-8 text-lg font-semibold text-fg">Certifications</h3>
          <div className="mt-3 flex flex-wrap gap-2">
            {farm.certifications.map((cert) => (
              <Badge key={cert} variant="muted">
                <Award className="h-3.5 w-3.5" strokeWidth={1.75} />
                {cert}
              </Badge>
            ))}
          </div>

          {farmProducts.length > 0 && (
            <>
              <h3 className="mt-8 text-lg font-semibold text-fg">
                Products from this Farm
              </h3>
              <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
                {farmProducts.map((product) => (
                  <Link key={product.id} href={`/products/${product.id}`}>
                    <Card className="group transition-transform duration-200 hover:-translate-y-1">
                      <CardContent className="flex items-center gap-4">
                        <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-[var(--radius-lg)] bg-accent/5">
                          <Sprout className="h-6 w-6 text-accent opacity-40" strokeWidth={1.25} />
                        </div>
                        <div>
                          <h4 className="font-medium text-fg group-hover:text-accent transition-colors">
                            {product.name}
                          </h4>
                          <p className="text-sm text-muted">
                            ₦{product.price.toLocaleString()} {product.unit}
                          </p>
                        </div>
                      </CardContent>
                    </Card>
                  </Link>
                ))}
              </div>
            </>
          )}
        </div>

        {/* Sidebar */}
        <div>
          <Card>
            <CardContent>
              <h3 className="font-semibold text-fg">Farm Details</h3>
              <div className="mt-4 flex flex-col gap-4">
                <div className="flex items-center gap-3">
                  <Maximize className="h-5 w-5 text-accent" strokeWidth={1.75} />
                  <div>
                    <p className="text-xs text-muted">Farm Size</p>
                    <p className="text-sm font-medium text-fg">{farm.size}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <Calendar className="h-5 w-5 text-accent" strokeWidth={1.75} />
                  <div>
                    <p className="text-xs text-muted">Established</p>
                    <p className="text-sm font-medium text-fg">{farm.established}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <Tractor className="h-5 w-5 text-accent" strokeWidth={1.75} />
                  <div>
                    <p className="text-xs text-muted">Crop Types</p>
                    <p className="text-sm font-medium text-fg">{farm.crops.length} varieties</p>
                  </div>
                </div>
              </div>
              <Button className="mt-6 w-full" asChild>
                <Link href="/contact">Contact Farm</Link>
              </Button>
              <Button variant="secondary" className="mt-2 w-full" asChild>
                <Link href="/products">View All Products</Link>
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
