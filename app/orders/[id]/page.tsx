import { notFound } from "next/navigation";
import Link from "next/link";
import {
  ArrowLeft,
  Package,
  Truck,
  CheckCircle2,
  Clock,
  MapPin,
  CreditCard,
  Building2,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge, type BadgeProps } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { orders, type Order } from "@/lib/data-extended";

interface Props {
  params: Promise<{ id: string }>;
}

export async function generateStaticParams() {
  return orders.map((o) => ({ id: o.id }));
}

const statusVariant: Record<Order["status"], BadgeProps["variant"]> = {
  pending: "warning",
  confirmed: "info",
  processing: "default",
  shipped: "info",
  delivered: "success",
  cancelled: "danger",
};

const timeline = ["confirmed", "processing", "shipped", "delivered"] as const;

export default async function OrderDetailPage({ params }: Props) {
  const { id } = await params;
  const order = orders.find((o) => o.id === id);
  if (!order) notFound();

  const currentStep = timeline.indexOf(order.status as (typeof timeline)[number]);

  return (
    <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6 lg:px-8">
      <Button variant="ghost" size="sm" asChild className="mb-6">
        <Link href="/orders">
          <ArrowLeft className="h-4 w-4" strokeWidth={1.75} />
          Back to Orders
        </Link>
      </Button>

      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-2xl font-bold tracking-tight text-fg sm:text-3xl">
              {order.id}
            </h1>
            <Badge variant={statusVariant[order.status]} className="capitalize">
              {order.status}
            </Badge>
          </div>
          <p className="mt-1 text-sm text-muted">Placed on {order.date}</p>
        </div>
        <div className="flex items-center gap-2 rounded-[var(--radius-lg)] border border-border bg-surface-raised px-4 py-2">
          <Truck className="h-4 w-4 text-accent" strokeWidth={1.75} />
          <span className="font-mono text-sm text-fg">{order.trackingId}</span>
        </div>
      </div>

      {/* Timeline */}
      {order.status !== "cancelled" && (
        <Card className="mt-8">
          <CardHeader>
            <CardTitle>Order Progress</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center justify-between">
              {timeline.map((step, i) => {
                const done = i <= currentStep;
                const active = i === currentStep;
                return (
                  <div key={step} className="flex flex-1 flex-col items-center">
                    <div className="flex w-full items-center">
                      {i > 0 && (
                        <div
                          className={`h-0.5 flex-1 ${
                            i <= currentStep ? "bg-accent" : "bg-border"
                          }`}
                        />
                      )}
                      <div
                        className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full border-2 transition-colors ${
                          done
                            ? "border-accent bg-accent text-white"
                            : "border-border bg-surface text-muted"
                        } ${active ? "ring-4 ring-accent/20" : ""}`}
                      >
                        {done ? (
                          <CheckCircle2 className="h-4 w-4" strokeWidth={2} />
                        ) : (
                          <Clock className="h-4 w-4" strokeWidth={1.75} />
                        )}
                      </div>
                      {i < timeline.length - 1 && (
                        <div
                          className={`h-0.5 flex-1 ${
                            i < currentStep ? "bg-accent" : "bg-border"
                          }`}
                        />
                      )}
                    </div>
                    <span
                      className={`mt-2 text-xs font-medium capitalize ${
                        done ? "text-fg" : "text-muted"
                      }`}
                    >
                      {step}
                    </span>
                  </div>
                );
              })}
            </div>
            <p className="mt-4 text-center text-sm text-muted">
              Estimated delivery: <span className="text-fg">{order.deliveryDate}</span>
            </p>
          </CardContent>
        </Card>
      )}

      <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-3">
        {/* Items */}
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>Order Items</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex flex-col divide-y divide-border">
              {order.products.map((item) => (
                <div
                  key={item.name}
                  className="flex items-center gap-4 py-4 first:pt-0 last:pb-0"
                >
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-[var(--radius-lg)] bg-accent/5">
                    <Package className="h-5 w-5 text-accent opacity-40" strokeWidth={1.25} />
                  </div>
                  <div className="flex-1">
                    <p className="font-medium text-fg">{item.name}</p>
                    <p className="text-sm text-muted">
                      {item.quantity} {item.unit} × ₦{item.price.toLocaleString()}
                    </p>
                  </div>
                  <p className="font-semibold text-fg">
                    ₦{(item.quantity * item.price).toLocaleString()}
                  </p>
                </div>
              ))}
            </div>
            <div className="mt-4 flex items-center justify-between border-t border-border pt-4">
              <span className="font-semibold text-fg">Total</span>
              <span className="text-xl font-bold text-fg">
                ₦{order.total.toLocaleString()}
              </span>
            </div>
          </CardContent>
        </Card>

        {/* Details */}
        <div className="flex flex-col gap-6">
          <Card>
            <CardContent>
              <h3 className="font-semibold text-fg">Customer</h3>
              <div className="mt-3 flex items-center gap-2 text-sm text-fg-secondary">
                <Building2 className="h-4 w-4 text-accent" strokeWidth={1.75} />
                {order.customer}
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent>
              <h3 className="font-semibold text-fg">Source Farm</h3>
              <div className="mt-3 flex items-center gap-2 text-sm text-fg-secondary">
                <MapPin className="h-4 w-4 text-accent" strokeWidth={1.75} />
                {order.farm}
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent>
              <h3 className="font-semibold text-fg">Payment</h3>
              <div className="mt-3 flex items-center gap-2 text-sm text-fg-secondary">
                <CreditCard className="h-4 w-4 text-accent" strokeWidth={1.75} />
                <span className="capitalize">{order.paymentStatus}</span>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
