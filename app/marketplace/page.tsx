"use client";

import { useState, useMemo } from "react";
import Image from "next/image";
import { toast } from "sonner";
import {
  ShoppingCart,
  Plus,
  Minus,
  Trash2,
  Wheat,
  Search,
  X,
  Send,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent } from "@/components/ui/card";
import { products, categories } from "@/lib/data";
import { cn } from "@/lib/utils";

interface CartLine {
  id: string;
  name: string;
  price: number;
  unit: string;
  qty: number;
}

export default function MarketplacePage() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [cart, setCart] = useState<CartLine[]>([]);
  const [cartOpen, setCartOpen] = useState(false);

  const filtered = useMemo(() => {
    let result = products;
    if (category !== "All") result = result.filter((p) => p.category === category);
    if (search) {
      const q = search.toLowerCase();
      result = result.filter((p) => p.name.toLowerCase().includes(q));
    }
    return result;
  }, [search, category]);

  function addToCart(p: (typeof products)[number]) {
    setCart((prev) => {
      const existing = prev.find((l) => l.id === p.id);
      if (existing) {
        return prev.map((l) => (l.id === p.id ? { ...l, qty: l.qty + 1 } : l));
      }
      return [...prev, { id: p.id, name: p.name, price: p.price, unit: p.unit, qty: 1 }];
    });
    toast.success(`${p.name} added to inquiry`);
  }

  function updateQty(id: string, delta: number) {
    setCart((prev) =>
      prev
        .map((l) => (l.id === id ? { ...l, qty: Math.max(0, l.qty + delta) } : l))
        .filter((l) => l.qty > 0)
    );
  }

  function removeLine(id: string) {
    setCart((prev) => prev.filter((l) => l.id !== id));
  }

  function submitInquiry() {
    if (cart.length === 0) return;
    toast.success("Inquiry submitted! Our sales team will contact you within 24 hours.");
    setCart([]);
    setCartOpen(false);
  }

  const cartTotal = cart.reduce((sum, l) => sum + l.price * l.qty, 0);
  const cartCount = cart.reduce((sum, l) => sum + l.qty, 0);

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="mb-8 flex items-start justify-between">
        <div>
          <Badge className="mb-3">Marketplace</Badge>
          <h1 className="text-3xl font-bold tracking-tight text-fg sm:text-4xl">
            Quick Order
          </h1>
          <p className="mt-2 text-fg-secondary">
            Build a bulk inquiry and get a custom quote from our sales team.
          </p>
        </div>
        <Button
          variant="secondary"
          onClick={() => setCartOpen(true)}
          className="relative"
        >
          <ShoppingCart className="h-4 w-4" strokeWidth={1.75} />
          Inquiry
          {cartCount > 0 && (
            <span className="absolute -right-2 -top-2 flex h-5 w-5 items-center justify-center rounded-full bg-accent text-[10px] font-bold text-white">
              {cartCount}
            </span>
          )}
        </Button>
      </div>

      {/* Filters */}
      <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center">
        <div className="relative max-w-sm flex-1">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" strokeWidth={1.75} />
          <Input
            placeholder="Search products..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="pl-10"
          />
        </div>
      </div>
      <div className="mb-8 flex flex-wrap gap-2">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setCategory(cat)}
            className={cn(
              "rounded-[var(--radius-full)] px-4 py-2 text-sm font-medium transition-all cursor-pointer",
              category === cat
                ? "bg-accent text-white"
                : "bg-surface-raised text-muted border border-border hover:text-fg"
            )}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {filtered.map((product) => (
          <Card key={product.id} className="overflow-hidden">
            <CardContent>
              <div className="relative -mx-6 -mt-6 mb-3 h-32 overflow-hidden">
                <Image
                  src={product.image}
                  alt={product.name}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1280px) 33vw, 25vw"
                  className="object-cover"
                />
                {product.organic && (
                  <span className="absolute left-3 top-3 rounded-[var(--radius-full)] bg-success/90 px-2.5 py-0.5 text-[10px] font-medium text-white backdrop-blur-sm">
                    Organic
                  </span>
                )}
              </div>
              <h3 className="font-semibold text-fg">{product.name}</h3>
              <div className="mt-1 flex items-baseline gap-1">
                <span className="text-lg font-bold text-fg">
                  ₦{product.price.toLocaleString()}
                </span>
                <span className="text-xs text-muted">{product.unit}</span>
              </div>
              <Button size="sm" className="mt-3 w-full" onClick={() => addToCart(product)}>
                <Plus className="h-3.5 w-3.5" strokeWidth={2} />
                Add to Inquiry
              </Button>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Cart Drawer */}
      {cartOpen && (
        <div className="fixed inset-0 z-50 flex justify-end">
          <div
            className="absolute inset-0 bg-black/50 backdrop-blur-sm"
            onClick={() => setCartOpen(false)}
          />
          <div className="relative flex h-full w-full max-w-md flex-col bg-surface-raised border-l border-border">
            <div className="flex items-center justify-between border-b border-border p-5">
              <h2 className="flex items-center gap-2 text-lg font-bold text-fg">
                <ShoppingCart className="h-5 w-5 text-accent" strokeWidth={1.75} />
                Inquiry List
              </h2>
              <Button variant="ghost" size="icon" onClick={() => setCartOpen(false)} aria-label="Close">
                <X className="h-5 w-5" strokeWidth={1.75} />
              </Button>
            </div>

            <div className="flex-1 overflow-y-auto p-5">
              {cart.length === 0 ? (
                <div className="flex h-full flex-col items-center justify-center text-center">
                  <ShoppingCart className="h-12 w-12 text-muted opacity-40" strokeWidth={1.25} />
                  <p className="mt-4 text-sm text-muted">Your inquiry list is empty.</p>
                  <Button variant="secondary" size="sm" className="mt-4" onClick={() => setCartOpen(false)}>
                    Browse Products
                  </Button>
                </div>
              ) : (
                <div className="flex flex-col gap-3">
                  {cart.map((line) => (
                    <div
                      key={line.id}
                      className="flex items-center gap-3 rounded-[var(--radius-lg)] border border-border p-3"
                    >
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[var(--radius-md)] bg-accent/5">
                        <Wheat className="h-5 w-5 text-accent opacity-40" strokeWidth={1.25} />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="truncate text-sm font-medium text-fg">{line.name}</p>
                        <p className="text-xs text-muted">
                          ₦{line.price.toLocaleString()} {line.unit}
                        </p>
                      </div>
                      <div className="flex items-center gap-1.5">
                        <button
                          onClick={() => updateQty(line.id, -1)}
                          className="flex h-7 w-7 items-center justify-center rounded-[var(--radius-sm)] border border-border text-muted hover:text-fg cursor-pointer"
                          aria-label="Decrease"
                        >
                          <Minus className="h-3 w-3" strokeWidth={2} />
                        </button>
                        <span className="w-6 text-center text-sm font-medium text-fg">
                          {line.qty}
                        </span>
                        <button
                          onClick={() => updateQty(line.id, 1)}
                          className="flex h-7 w-7 items-center justify-center rounded-[var(--radius-sm)] border border-border text-muted hover:text-fg cursor-pointer"
                          aria-label="Increase"
                        >
                          <Plus className="h-3 w-3" strokeWidth={2} />
                        </button>
                        <button
                          onClick={() => removeLine(line.id)}
                          className="ml-1 text-muted hover:text-danger cursor-pointer"
                          aria-label="Remove"
                        >
                          <Trash2 className="h-4 w-4" strokeWidth={1.75} />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {cart.length > 0 && (
              <div className="border-t border-border p-5">
                <div className="mb-4 flex items-center justify-between">
                  <span className="text-sm text-muted">Estimated Total</span>
                  <span className="text-xl font-bold text-fg">
                    ₦{cartTotal.toLocaleString()}
                  </span>
                </div>
                <Button size="lg" className="w-full" onClick={submitInquiry}>
                  <Send className="h-4 w-4" strokeWidth={1.75} />
                  Submit Inquiry
                </Button>
                <p className="mt-2 text-center text-xs text-muted">
                  Final pricing confirmed by our sales team.
                </p>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
