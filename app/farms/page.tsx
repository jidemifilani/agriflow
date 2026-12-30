"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import Image from "next/image";
import { Search, MapPin, Star, BadgeCheck, Leaf } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Card, CardContent } from "@/components/ui/card";
import { farms } from "@/lib/data-extended";

export default function FarmsPage() {
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState<"all" | "organic" | "verified">("all");

  const filtered = useMemo(() => {
    let result = farms;
    if (filter === "organic") result = result.filter((f) => f.organic);
    if (filter === "verified") result = result.filter((f) => f.verified);
    if (search) {
      const q = search.toLowerCase();
      result = result.filter(
        (f) =>
          f.name.toLowerCase().includes(q) ||
          f.state.toLowerCase().includes(q) ||
          f.crops.some((c) => c.toLowerCase().includes(q))
      );
    }
    return result;
  }, [search, filter]);

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="mb-8">
        <Badge className="mb-3">Directory</Badge>
        <h1 className="text-3xl font-bold tracking-tight text-fg sm:text-4xl">
          Partner Farms
        </h1>
        <p className="mt-2 text-fg-secondary">
          Discover {farms.length} verified farms across Nigeria&apos;s agricultural zones.
        </p>
      </div>

      <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="relative max-w-sm flex-1">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" strokeWidth={1.75} />
          <Input
            placeholder="Search farms, states, crops..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="pl-10"
          />
        </div>
        <div className="flex gap-2">
          {(["all", "verified", "organic"] as const).map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`rounded-[var(--radius-full)] px-4 py-2 text-sm font-medium capitalize transition-all cursor-pointer ${
                filter === f
                  ? "bg-accent text-white"
                  : "bg-surface-raised text-muted border border-border hover:text-fg"
              }`}
            >
              {f}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.map((farm) => (
          <Link key={farm.id} href={`/farms/${farm.id}`}>
            <Card className="group h-full overflow-hidden transition-transform duration-200 hover:-translate-y-1">
              <CardContent>
                <div className="relative -mx-6 -mt-6 mb-4 h-36 overflow-hidden">
                  <Image
                    src={farm.image}
                    alt={farm.name}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-surface-raised/70 to-transparent" />
                  <div className="absolute right-3 top-3 flex items-center gap-1 rounded-[var(--radius-full)] bg-black/50 px-2 py-0.5 backdrop-blur-sm">
                    <Star className="h-3 w-3 fill-warning text-warning" strokeWidth={1.75} />
                    <span className="text-xs font-medium text-white">{farm.rating}</span>
                  </div>
                </div>
                <div>
                  <h3 className="font-semibold text-fg group-hover:text-accent transition-colors">
                    {farm.name}
                  </h3>
                  <p className="mt-0.5 flex items-center gap-1 text-xs text-muted">
                    <MapPin className="h-3 w-3" strokeWidth={1.75} />
                    {farm.location}, {farm.state}
                  </p>
                </div>

                <div className="mt-3 flex flex-wrap gap-1.5">
                  {farm.verified && (
                    <Badge variant="info" className="text-[10px]">
                      <BadgeCheck className="h-3 w-3" strokeWidth={1.75} />
                      Verified
                    </Badge>
                  )}
                  {farm.organic && (
                    <Badge variant="success" className="text-[10px]">
                      <Leaf className="h-3 w-3" strokeWidth={1.75} />
                      Organic
                    </Badge>
                  )}
                </div>

                <div className="mt-3 flex flex-wrap gap-1">
                  {farm.crops.slice(0, 3).map((crop) => (
                    <span
                      key={crop}
                      className="rounded-[var(--radius-sm)] bg-surface-overlay px-2 py-0.5 text-[10px] text-muted"
                    >
                      {crop}
                    </span>
                  ))}
                </div>

                <div className="mt-3 flex items-center justify-between text-xs text-muted">
                  <span>{farm.size}</span>
                  <span>Est. {farm.established}</span>
                </div>
              </CardContent>
            </Card>
          </Link>
        ))}
      </div>
    </div>
  );
}
