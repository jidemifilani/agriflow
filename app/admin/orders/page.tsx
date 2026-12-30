import Link from "next/link";
import { ExternalLink } from "lucide-react";
import { Badge, type BadgeProps } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { orders, type Order } from "@/lib/data-extended";

export const metadata = { title: "Admin · Orders" };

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

export default function AdminOrders() {
  const total = orders.reduce((s, o) => s + o.total, 0);

  return (
    <div className="p-6 lg:p-8">
      <div className="mb-6">
        <h1 className="text-2xl font-bold tracking-tight text-fg">Orders</h1>
        <p className="mt-1 text-sm text-muted">
          {orders.length} orders · ₦{total.toLocaleString()} total value.
        </p>
      </div>

      <Card className="overflow-hidden p-0">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-border text-left text-muted">
                <th className="px-5 py-3.5 font-medium">Order</th>
                <th className="px-5 py-3.5 font-medium">Customer</th>
                <th className="px-5 py-3.5 font-medium">Date</th>
                <th className="px-5 py-3.5 font-medium">Status</th>
                <th className="px-5 py-3.5 font-medium">Payment</th>
                <th className="px-5 py-3.5 font-medium text-right">Total</th>
                <th className="px-5 py-3.5 font-medium text-right"></th>
              </tr>
            </thead>
            <tbody>
              {orders.map((o) => (
                <tr
                  key={o.id}
                  className="border-b border-border last:border-0 transition-colors hover:bg-glass-hover"
                >
                  <td className="px-5 py-3 font-mono text-xs text-fg">{o.id}</td>
                  <td className="px-5 py-3">
                    <p className="font-medium text-fg">{o.customer}</p>
                    <p className="text-xs text-muted">{o.farm}</p>
                  </td>
                  <td className="px-5 py-3 text-muted">{o.date}</td>
                  <td className="px-5 py-3">
                    <Badge variant={statusVariant[o.status]} className="text-[10px] capitalize">
                      {o.status}
                    </Badge>
                  </td>
                  <td className="px-5 py-3">
                    <Badge variant={paymentVariant[o.paymentStatus]} className="text-[10px] capitalize">
                      {o.paymentStatus}
                    </Badge>
                  </td>
                  <td className="px-5 py-3 text-right font-semibold text-fg">
                    ₦{o.total.toLocaleString()}
                  </td>
                  <td className="px-5 py-3 text-right">
                    <Button variant="ghost" size="icon" className="h-8 w-8" asChild aria-label="View order">
                      <Link href={`/orders/${o.id}`} target="_blank">
                        <ExternalLink className="h-4 w-4" strokeWidth={1.75} />
                      </Link>
                    </Button>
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
