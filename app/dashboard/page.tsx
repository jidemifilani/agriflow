"use client";

import {
  Package,
  ShoppingCart,
  TrendingUp,
  Sprout,
  ArrowUpRight,
  ArrowDownRight,
} from "lucide-react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  LineChart,
  Line,
} from "recharts";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { StatCard } from "@/components/ui/stat-card";
import { dashboardStats } from "@/lib/data";

const COLORS = [
  "oklch(0.65 0.19 145)",
  "oklch(0.72 0.12 200)",
  "oklch(0.75 0.16 150)",
  "oklch(0.80 0.14 85)",
  "oklch(0.65 0.21 25)",
  "oklch(0.72 0.12 280)",
];

export default function DashboardPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="mb-8">
        <Badge className="mb-3">Analytics</Badge>
        <h1 className="text-3xl font-bold tracking-tight text-fg sm:text-4xl">
          Dashboard
        </h1>
        <p className="mt-2 text-fg-secondary">
          Real-time overview of farm operations, orders, and revenue.
        </p>
      </div>

      {/* Stat Cards */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard
          icon={Package}
          label="Total Products"
          value={dashboardStats.totalProducts.toString()}
          change="+3 this month"
          changeType="positive"
        />
        <StatCard
          icon={ShoppingCart}
          label="Total Orders"
          value={dashboardStats.totalOrders.toLocaleString()}
          change="+18% vs last month"
          changeType="positive"
        />
        <StatCard
          icon={TrendingUp}
          label="Revenue"
          value={dashboardStats.revenue}
          change="+23% year-over-year"
          changeType="positive"
        />
        <StatCard
          icon={Sprout}
          label="Active Farms"
          value={dashboardStats.activeFarms.toString()}
          change="+5 this quarter"
          changeType="positive"
        />
      </div>

      {/* Charts Row */}
      <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-2">
        {/* Revenue Chart */}
        <Card>
          <CardHeader>
            <CardTitle>Monthly Revenue (₦M)</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-72">
              <ResponsiveContainer width="100%" height="100%" initialDimension={{ width: 520, height: 288 }}>
                <BarChart data={dashboardStats.monthlyOrders}>
                  <CartesianGrid
                    strokeDasharray="3 3"
                    stroke="var(--color-border)"
                  />
                  <XAxis
                    dataKey="month"
                    stroke="var(--color-muted)"
                    fontSize={12}
                  />
                  <YAxis stroke="var(--color-muted)" fontSize={12} />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: "var(--color-surface-raised)",
                      border: "1px solid var(--color-border)",
                      borderRadius: "var(--radius-md)",
                      color: "var(--color-fg)",
                      fontSize: 13,
                    }}
                  />
                  <Bar
                    dataKey="revenue"
                    fill="var(--color-accent)"
                    radius={[6, 6, 0, 0]}
                    isAnimationActive={false}
                  />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        {/* Orders Trend */}
        <Card>
          <CardHeader>
            <CardTitle>Order Trend</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-72">
              <ResponsiveContainer width="100%" height="100%" initialDimension={{ width: 520, height: 288 }}>
                <LineChart data={dashboardStats.monthlyOrders}>
                  <CartesianGrid
                    strokeDasharray="3 3"
                    stroke="var(--color-border)"
                  />
                  <XAxis
                    dataKey="month"
                    stroke="var(--color-muted)"
                    fontSize={12}
                  />
                  <YAxis stroke="var(--color-muted)" fontSize={12} />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: "var(--color-surface-raised)",
                      border: "1px solid var(--color-border)",
                      borderRadius: "var(--radius-md)",
                      color: "var(--color-fg)",
                      fontSize: 13,
                    }}
                  />
                  <Line
                    type="monotone"
                    dataKey="orders"
                    stroke="var(--color-accent)"
                    strokeWidth={2.5}
                    dot={{ fill: "var(--color-accent)", r: 4 }}
                    isAnimationActive={false}
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Bottom Row */}
      <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-2">
        {/* Category Distribution */}
        <Card>
          <CardHeader>
            <CardTitle>Category Distribution</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center gap-6">
              <div className="h-56 w-56 shrink-0">
                <ResponsiveContainer width="100%" height="100%" initialDimension={{ width: 224, height: 224 }}>
                  <PieChart>
                    <Pie
                      data={dashboardStats.categoryDistribution}
                      dataKey="value"
                      nameKey="category"
                      cx="50%"
                      cy="50%"
                      outerRadius={80}
                      innerRadius={50}
                      strokeWidth={0}
                      isAnimationActive={false}
                    >
                      {dashboardStats.categoryDistribution.map((_, i) => (
                        <Cell
                          key={i}
                          fill={COLORS[i % COLORS.length]}
                        />
                      ))}
                    </Pie>
                    <Tooltip
                      contentStyle={{
                        backgroundColor: "var(--color-surface-raised)",
                        border: "1px solid var(--color-border)",
                        borderRadius: "var(--radius-md)",
                        color: "var(--color-fg)",
                        fontSize: 13,
                      }}
                    />
                  </PieChart>
                </ResponsiveContainer>
              </div>
              <div className="flex flex-col gap-2">
                {dashboardStats.categoryDistribution.map((item, i) => (
                  <div key={item.category} className="flex items-center gap-2">
                    <span
                      className="h-3 w-3 rounded-full shrink-0"
                      style={{
                        backgroundColor: COLORS[i % COLORS.length],
                      }}
                    />
                    <span className="text-xs text-muted">{item.category}</span>
                    <span className="ml-auto text-xs font-medium text-fg">
                      {item.value}%
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Top Products */}
        <Card>
          <CardHeader>
            <CardTitle>Top Products by Sales</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex flex-col gap-4">
              {dashboardStats.topProducts.map((product, i) => (
                <div key={product.name} className="flex items-center gap-4">
                  <span className="flex h-8 w-8 items-center justify-center rounded-[var(--radius-md)] bg-accent/10 text-xs font-bold text-accent">
                    {i + 1}
                  </span>
                  <div className="flex-1">
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-medium text-fg">
                        {product.name}
                      </span>
                      <span className="text-sm text-muted">
                        {product.sales} units
                      </span>
                    </div>
                    <div className="mt-1.5 h-2 w-full overflow-hidden rounded-full bg-surface-overlay">
                      <div
                        className="h-full rounded-full bg-accent transition-all duration-500"
                        style={{ width: `${product.percentage}%` }}
                      />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Recent Activity */}
      <Card className="mt-6">
        <CardHeader>
          <CardTitle>Recent Activity</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex flex-col divide-y divide-border">
            {[
              {
                action: "New order placed",
                detail: "250 tons Premium Maize — Kano Milling Co.",
                time: "2 hours ago",
                type: "positive" as const,
              },
              {
                action: "Processing complete",
                detail: "Cold storage batch #1247 — 80 tons tomatoes",
                time: "5 hours ago",
                type: "positive" as const,
              },
              {
                action: "Quality test passed",
                detail: "Organic Brown Rice — Mycotoxin < 2ppb",
                time: "8 hours ago",
                type: "positive" as const,
              },
              {
                action: "Stock alert",
                detail: "Turmeric Powder below minimum (25 tons remaining)",
                time: "12 hours ago",
                type: "negative" as const,
              },
              {
                action: "New farm onboarded",
                detail: "Greenfield Cooperative — Plateau State",
                time: "1 day ago",
                type: "positive" as const,
              },
            ].map((item) => (
              <div
                key={item.detail}
                className="flex items-center gap-4 py-4 first:pt-0 last:pb-0"
              >
                <div
                  className={`flex h-8 w-8 items-center justify-center rounded-full ${
                    item.type === "positive"
                      ? "bg-success/10"
                      : "bg-danger/10"
                  }`}
                >
                  {item.type === "positive" ? (
                    <ArrowUpRight className="h-4 w-4 text-success" strokeWidth={1.75} />
                  ) : (
                    <ArrowDownRight className="h-4 w-4 text-danger" strokeWidth={1.75} />
                  )}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-fg">{item.action}</p>
                  <p className="text-xs text-muted truncate">{item.detail}</p>
                </div>
                <span className="shrink-0 text-xs text-muted">{item.time}</span>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
