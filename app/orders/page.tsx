"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import { Search, Package, ArrowRight, Calendar } from "lucide-react";
import { Badge, type BadgeProps } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Card, CardContent } from "@/components/ui/card";
import { orders, type Order } from "@/lib/data-extended";

const statusVariant: Record<Order["status"], BadgeProps["variant"]> = {
  pending: "warning",
  confirmed: "info",
  processing: "default",
  shipped: "info",
  delivered: "success",
  cancelled: "danger",
};

const paymentVariant: Record<Order["paymentStatus"], BadgeProps["variant"]> = {
  unpaid: "danger",
  partial: "warning",
  paid: "success",
};

const statusFilters = [
  "all",
  "pending",
  "confirmed",
  "processing",
  "shipped",
  "delivered",
] as const;

export default function OrdersPage() {
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState<(typeof statusFilters)[number]>("all");

  const filtered = useMemo(() => {
    let result = orders;
    if (status !== "all") result = result.filter((o) => o.status === status);
    if (search) {
      const q = search.toLowerCase();
      result = result.filter(
        (o) =>
          o.id.toLowerCase().includes(q) ||
          o.customer.toLowerCase().includes(q) ||
          o.trackingId.toLowerCase().includes(q)
      );
    }
    return result;
  }, [search, status]);

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="mb-8">
        <Badge className="mb-3">Orders</Badge>
        <h1 className="text-3xl font-bold tracking-tight text-fg sm:text-4xl">
          Order Management
        </h1>
        <p className="mt-2 text-fg-secondary">
          Track and manage all orders across your supply chain.
        </p>
      </div>

      <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="relative max-w-sm flex-1">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" strokeWidth={1.75} />
          <Input
            placeholder="Search order ID, customer, tracking..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="pl-10"
          />
        </div>
      </div>

      <div className="mb-6 flex flex-wrap gap-2">
        {statusFilters.map((s) => (
          <button
            key={s}
            onClick={() => setStatus(s)}
            className={`rounded-[var(--radius-full)] px-4 py-2 text-sm font-medium capitalize transition-all cursor-pointer ${
              status === s
                ? "bg-accent text-white"
                : "bg-surface-raised text-muted border border-border hover:text-fg"
            }`}
          >
            {s}
          </button>
        ))}
      </div>

      <div className="flex flex-col gap-4">
        {filtered.map((order) => (
          <Link key={order.id} href={`/orders/${order.id}`}>
            <Card className="group transition-all duration-200 hover:border-border-light">
              <CardContent>
                <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                  <div className="flex items-start gap-4">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-[var(--radius-lg)] bg-accent/10">
                      <Package className="h-5 w-5 text-accent" strokeWidth={1.75} />
                    </div>
                    <div>
                      <div className="flex items-center gap-2">
                        <h3 className="font-semibold text-fg group-hover:text-accent transition-colors">
                          {order.id}
                        </h3>
                        <Badge variant={statusVariant[order.status]} className="text-[10px] capitalize">
                          {order.status}
                        </Badge>
                      </div>
                      <p className="mt-0.5 text-sm text-fg-secondary">{order.customer}</p>
                      <p className="mt-0.5 flex items-center gap-1 text-xs text-muted">
                        <Calendar className="h-3 w-3" strokeWidth={1.75} />
                        {order.date} · {order.products.length} item{order.products.length > 1 ? "s" : ""}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center justify-between gap-4 sm:flex-col sm:items-end">
                    <div className="text-right">
                      <p className="text-lg font-bold text-fg">
                        ₦{order.total.toLocaleString()}
                      </p>
                      <Badge variant={paymentVariant[order.paymentStatus]} className="text-[10px] capitalize">
                        {order.paymentStatus}
                      </Badge>
                    </div>
                    <ArrowRight className="h-5 w-5 text-muted group-hover:text-accent transition-colors" strokeWidth={1.75} />
                  </div>
                </div>
              </CardContent>
            </Card>
          </Link>
        ))}

        {filtered.length === 0 && (
          <div className="flex flex-col items-center py-16 text-center">
            <Package className="h-12 w-12 text-muted opacity-40" strokeWidth={1.25} />
            <p className="mt-4 text-muted">No orders match your filters.</p>
          </div>
        )}
      </div>
    </div>
  );
}
