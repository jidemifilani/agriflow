"use client";

import { useState, useMemo } from "react";
import {
  Search,
  Warehouse,
  AlertTriangle,
  PackageX,
  PackageCheck,
  Clock,
  TrendingDown,
} from "lucide-react";
import { Badge, type BadgeProps } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Card, CardContent } from "@/components/ui/card";
import { StatCard } from "@/components/ui/stat-card";
import { inventoryItems, type InventoryItem } from "@/lib/data-extended";

const statusVariant: Record<InventoryItem["status"], BadgeProps["variant"]> = {
  "in-stock": "success",
  "low-stock": "warning",
  "out-of-stock": "danger",
  "expiring-soon": "warning",
};

const statusLabel: Record<InventoryItem["status"], string> = {
  "in-stock": "In Stock",
  "low-stock": "Low Stock",
  "out-of-stock": "Out of Stock",
  "expiring-soon": "Expiring Soon",
};

export default function InventoryPage() {
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState<"all" | InventoryItem["status"]>("all");

  const filtered = useMemo(() => {
    let result = inventoryItems;
    if (filter !== "all") result = result.filter((i) => i.status === filter);
    if (search) {
      const q = search.toLowerCase();
      result = result.filter(
        (i) =>
          i.product.toLowerCase().includes(q) ||
          i.warehouse.toLowerCase().includes(q) ||
          i.category.toLowerCase().includes(q)
      );
    }
    return result;
  }, [search, filter]);

  const inStock = inventoryItems.filter((i) => i.status === "in-stock").length;
  const lowStock = inventoryItems.filter((i) => i.status === "low-stock").length;
  const outOfStock = inventoryItems.filter((i) => i.status === "out-of-stock").length;

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="mb-8">
        <Badge className="mb-3">Operations</Badge>
        <h1 className="text-3xl font-bold tracking-tight text-fg sm:text-4xl">
          Inventory Management
        </h1>
        <p className="mt-2 text-fg-secondary">
          Monitor stock levels across {new Set(inventoryItems.map((i) => i.warehouse)).size} warehouses in real time.
        </p>
      </div>

      {/* Summary */}
      <div className="mb-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard icon={Warehouse} label="Total SKUs" value={inventoryItems.length.toString()} />
        <StatCard icon={PackageCheck} label="In Stock" value={inStock.toString()} change="Healthy levels" changeType="positive" />
        <StatCard icon={TrendingDown} label="Low Stock" value={lowStock.toString()} change="Needs attention" changeType="negative" />
        <StatCard icon={PackageX} label="Out of Stock" value={outOfStock.toString()} change="Restock required" changeType="negative" />
      </div>

      <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="relative max-w-sm flex-1">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" strokeWidth={1.75} />
          <Input
            placeholder="Search products, warehouses..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="pl-10"
          />
        </div>
        <div className="flex flex-wrap gap-2">
          {(["all", "in-stock", "low-stock", "out-of-stock"] as const).map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`rounded-[var(--radius-full)] px-3.5 py-2 text-sm font-medium transition-all cursor-pointer ${
                filter === f
                  ? "bg-accent text-white"
                  : "bg-surface-raised text-muted border border-border hover:text-fg"
              }`}
            >
              {f === "all" ? "All" : statusLabel[f]}
            </button>
          ))}
        </div>
      </div>

      {/* Table */}
      <Card className="overflow-hidden p-0">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-border text-left text-muted">
                <th className="px-5 py-3.5 font-medium">Product</th>
                <th className="px-5 py-3.5 font-medium">Warehouse</th>
                <th className="px-5 py-3.5 font-medium text-right">Quantity</th>
                <th className="px-5 py-3.5 font-medium text-right">Min Stock</th>
                <th className="px-5 py-3.5 font-medium">Expiry</th>
                <th className="px-5 py-3.5 font-medium">Status</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((item) => (
                <tr
                  key={item.id}
                  className="border-b border-border last:border-0 transition-colors hover:bg-glass-hover"
                >
                  <td className="px-5 py-4">
                    <p className="font-medium text-fg">{item.product}</p>
                    <p className="text-xs text-muted">{item.category}</p>
                  </td>
                  <td className="px-5 py-4 text-fg-secondary">{item.warehouse}</td>
                  <td className="px-5 py-4 text-right">
                    <span className="font-medium text-fg">
                      {item.quantity.toLocaleString()}
                    </span>
                    <span className="text-muted"> {item.unit}</span>
                  </td>
                  <td className="px-5 py-4 text-right text-muted">
                    {item.minStock} {item.unit}
                  </td>
                  <td className="px-5 py-4 text-fg-secondary">
                    <span className="flex items-center gap-1 text-xs">
                      <Clock className="h-3 w-3" strokeWidth={1.75} />
                      {item.expiryDate}
                    </span>
                  </td>
                  <td className="px-5 py-4">
                    <Badge variant={statusVariant[item.status]} className="text-[10px]">
                      {item.status === "low-stock" && (
                        <AlertTriangle className="h-3 w-3" strokeWidth={1.75} />
                      )}
                      {statusLabel[item.status]}
                    </Badge>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>

      {filtered.length === 0 && (
        <div className="flex flex-col items-center py-16 text-center">
          <Warehouse className="h-12 w-12 text-muted opacity-40" strokeWidth={1.25} />
          <p className="mt-4 text-muted">No inventory items match your filters.</p>
        </div>
      )}
    </div>
  );
}
