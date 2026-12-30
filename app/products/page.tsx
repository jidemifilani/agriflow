"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import Image from "next/image";
import { Search, Filter, Wheat, MapPin } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { products, categories } from "@/lib/data";

export default function ProductsPage() {
  const [search, setSearch] = useState("");
  const [activeCategory, setActiveCategory] = useState("All");
  const [sortBy, setSortBy] = useState<"name" | "price-asc" | "price-desc">(
    "name"
  );

  const filtered = useMemo(() => {
    let result = products;

    if (activeCategory !== "All") {
      result = result.filter((p) => p.category === activeCategory);
    }

    if (search) {
      const q = search.toLowerCase();
      result = result.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.description.toLowerCase().includes(q) ||
          p.origin.toLowerCase().includes(q)
      );
    }

    return [...result].sort((a, b) => {
      if (sortBy === "price-asc") return a.price - b.price;
      if (sortBy === "price-desc") return b.price - a.price;
      return a.name.localeCompare(b.name);
    });
  }, [search, activeCategory, sortBy]);

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      {/* Header */}
      <div className="mb-8">
        <Badge className="mb-3">Catalog</Badge>
        <h1 className="text-3xl font-bold tracking-tight text-fg sm:text-4xl">
          Farm Products
        </h1>
        <p className="mt-2 text-fg-secondary">
          Browse {products.length} verified products from farms across Nigeria.
        </p>
      </div>

      {/* Filters */}
      <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="relative max-w-sm flex-1">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" strokeWidth={1.75} />
          <Input
            placeholder="Search products, origins..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="pl-10"
          />
        </div>
        <div className="flex items-center gap-2">
          <Filter className="h-4 w-4 text-muted" strokeWidth={1.75} />
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value as typeof sortBy)}
            className="h-9 rounded-[var(--radius-md)] border border-border bg-surface-raised px-3 text-sm text-fg focus:border-accent focus:outline-none"
          >
            <option value="name">Sort by Name</option>
            <option value="price-asc">Price: Low to High</option>
            <option value="price-desc">Price: High to Low</option>
          </select>
        </div>
      </div>

      {/* Category Tabs */}
      <div className="mb-8 flex flex-wrap gap-2">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setActiveCategory(cat)}
            className={`rounded-[var(--radius-full)] px-4 py-2 text-sm font-medium transition-all duration-150 cursor-pointer ${
              activeCategory === cat
                ? "bg-accent text-white"
                : "bg-surface-raised text-muted hover:text-fg border border-border hover:border-border-light"
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Results */}
      {filtered.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-20 text-center">
          <Wheat className="h-12 w-12 text-muted opacity-40" strokeWidth={1.25} />
          <h3 className="mt-4 text-lg font-semibold text-fg">No products found</h3>
          <p className="mt-2 text-sm text-muted">
            Try adjusting your search or filter to find what you&apos;re looking for.
          </p>
          <Button
            variant="secondary"
            className="mt-4"
            onClick={() => {
              setSearch("");
              setActiveCategory("All");
            }}
          >
            Clear Filters
          </Button>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {filtered.map((product) => (
            <Link key={product.id} href={`/products/${product.id}`}>
              <Card className="group h-full overflow-hidden transition-transform duration-200 hover:-translate-y-1">
                <CardContent>
                  <div className="relative -mx-6 -mt-6 mb-4 h-40 overflow-hidden">
                    <Image
                      src={product.image}
                      alt={product.name}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-surface-raised/50 to-transparent" />
                    {product.organic && (
                      <span className="absolute left-3 top-3 rounded-[var(--radius-full)] border border-success/20 bg-success/90 px-2.5 py-0.5 text-[10px] font-medium text-white backdrop-blur-sm">
                        Organic
                      </span>
                    )}
                  </div>
                  <div>
                    <Badge variant="muted" className="text-[10px]">
                      {product.category}
                    </Badge>
                    <h3 className="mt-2 font-semibold text-fg group-hover:text-accent transition-colors">
                      {product.name}
                    </h3>
                    <p className="mt-1 text-xs text-muted line-clamp-2">
                      {product.description}
                    </p>
                    <div className="mt-3 flex items-center gap-1.5 text-xs text-muted">
                      <MapPin className="h-3 w-3" strokeWidth={1.75} />
                      {product.origin}
                    </div>
                    <div className="mt-2 flex items-center justify-between">
                      <div className="flex items-baseline gap-1">
                        <span className="text-lg font-bold text-fg">
                          ₦{product.price.toLocaleString()}
                        </span>
                        <span className="text-xs text-muted">
                          {product.unit}
                        </span>
                      </div>
                      <span className="text-xs text-muted">
                        {product.stock} in stock
                      </span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>
      )}

      <div className="mt-8 text-center text-sm text-muted">
        Showing {filtered.length} of {products.length} products
      </div>
    </div>
  );
}
