import Link from "next/link";
import {
  Package,
  ShoppingCart,
  TrendingUp,
  Tractor,
  AlertTriangle,
  ArrowRight,
  CheckCircle2,
} from "lucide-react";
import { Badge, type BadgeProps } from "@/components/ui/badge";
import { StatCard } from "@/components/ui/stat-card";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { products } from "@/lib/data";
import { orders, inventoryItems, type Order } from "@/lib/data-extended";

const statusVariant: Record<Order["status"], BadgeProps["variant"]> = {
  pending: "warning",
  confirmed: "info",
  processing: "default",
  shipped: "info",
  delivered: "success",
  cancelled: "danger",
};

export default function AdminOverview() {
  const revenue = orders.reduce((s, o) => s + o.total, 0);
  const pending = orders.filter((o) => o.status === "pending" || o.status === "confirmed").length;
  const lowStock = inventoryItems.filter(
    (i) => i.status === "low-stock" || i.status === "out-of-stock"
  );
  const recentOrders = orders.slice(0, 5);

  return (
    <div className="p-6 lg:p-8">
      <div className="mb-8">
        <h1 className="text-2xl font-bold tracking-tight text-fg">
          Welcome back, Adaeze
        </h1>
        <p className="mt-1 text-sm text-muted">
          Here&apos;s what&apos;s happening across AgriFlow today.
        </p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard icon={Package} label="Products" value={products.length.toString()} />
        <StatCard
          icon={ShoppingCart}
          label="Orders"
          value={orders.length.toString()}
          change={`${pending} awaiting action`}
          changeType={pending > 0 ? "negative" : "positive"}
        />
        <StatCard
          icon={TrendingUp}
          label="Order Value"
          value={`₦${(revenue / 1_000_000).toFixed(1)}M`}
          change="This period"
          changeType="neutral"
        />
        <StatCard
          icon={AlertTriangle}
          label="Stock Alerts"
          value={lowStock.length.toString()}
          change="Need restock"
          changeType={lowStock.length > 0 ? "negative" : "positive"}
        />
      </div>

      <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-3">
        {/* Recent Orders */}
        <Card className="lg:col-span-2">
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle>Recent Orders</CardTitle>
            <Button variant="ghost" size="sm" asChild>
              <Link href="/admin/orders">
                View all
                <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.75} />
              </Link>
            </Button>
          </CardHeader>
          <CardContent>
            <div className="flex flex-col divide-y divide-border">
              {recentOrders.map((order) => (
                <Link
                  key={order.id}
                  href={`/orders/${order.id}`}
                  className="flex items-center gap-4 py-3 first:pt-0 last:pb-0 transition-colors hover:bg-glass-hover -mx-2 px-2 rounded-[var(--radius-md)]"
                >
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-medium text-fg">
                      {order.customer}
                    </p>
                    <p className="text-xs text-muted">{order.id} · {order.date}</p>
                  </div>
                  <Badge variant={statusVariant[order.status]} className="text-[10px] capitalize">
                    {order.status}
                  </Badge>
                  <span className="w-28 text-right text-sm font-semibold text-fg">
                    ₦{order.total.toLocaleString()}
                  </span>
                </Link>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Stock Alerts */}
        <Card>
          <CardHeader>
            <CardTitle>Stock Alerts</CardTitle>
          </CardHeader>
          <CardContent>
            {lowStock.length === 0 ? (
              <div className="flex flex-col items-center py-6 text-center">
                <CheckCircle2 className="h-8 w-8 text-success" strokeWidth={1.5} />
                <p className="mt-2 text-sm text-muted">All stock levels healthy.</p>
              </div>
            ) : (
              <div className="flex flex-col gap-3">
                {lowStock.map((item) => (
                  <div key={item.id} className="flex items-center gap-3">
                    <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-[var(--radius-md)] bg-warning/10">
                      <AlertTriangle className="h-4 w-4 text-warning" strokeWidth={1.75} />
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-sm font-medium text-fg">
                        {item.product}
                      </p>
                      <p className="text-xs text-muted">
                        {item.quantity} / {item.minStock} {item.unit} · {item.warehouse}
                      </p>
                    </div>
                  </div>
                ))}
                <Button variant="secondary" size="sm" asChild className="mt-2">
                  <Link href="/inventory">Manage Inventory</Link>
                </Button>
              </div>
            )}
          </CardContent>
        </Card>
      </div>

      {/* Quick actions */}
      <div className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-4">
        {[
          { href: "/admin/products", label: "Products", icon: Package },
          { href: "/admin/orders", label: "Orders", icon: ShoppingCart },
          { href: "/admin/farms", label: "Farms", icon: Tractor },
          { href: "/admin/messages", label: "Messages", icon: TrendingUp },
        ].map((q) => (
          <Link key={q.href} href={q.href}>
            <Card className="group text-center transition-transform duration-200 hover:-translate-y-1">
              <CardContent className="flex flex-col items-center gap-2 py-6">
                <q.icon className="h-6 w-6 text-accent" strokeWidth={1.75} />
                <span className="text-sm font-medium text-fg">{q.label}</span>
              </CardContent>
            </Card>
          </Link>
        ))}
      </div>
    </div>
  );
}
