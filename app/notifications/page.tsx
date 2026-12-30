"use client";

import { useState } from "react";
import {
  Bell,
  Package,
  TrendingDown,
  FlaskConical,
  Settings2,
  Tractor,
  Check,
  CheckCheck,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { toast } from "sonner";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { notifications as initialNotifications, type Notification } from "@/lib/data-extended";
import { cn } from "@/lib/utils";

const typeIcon: Record<Notification["type"], LucideIcon> = {
  order: Package,
  stock: TrendingDown,
  quality: FlaskConical,
  system: Settings2,
  farm: Tractor,
};

const typeColor: Record<Notification["type"], string> = {
  order: "text-accent bg-accent/10",
  stock: "text-warning bg-warning/10",
  quality: "text-success bg-success/10",
  system: "text-info bg-info/10",
  farm: "text-accent bg-accent/10",
};

export default function NotificationsPage() {
  const [items, setItems] = useState<Notification[]>(initialNotifications);
  const [filter, setFilter] = useState<"all" | "unread">("all");

  const filtered = filter === "unread" ? items.filter((n) => !n.read) : items;
  const unreadCount = items.filter((n) => !n.read).length;

  function markAllRead() {
    setItems((prev) => prev.map((n) => ({ ...n, read: true })));
    toast.success("All notifications marked as read");
  }

  function markRead(id: string) {
    setItems((prev) => prev.map((n) => (n.id === id ? { ...n, read: true } : n)));
  }

  return (
    <div className="mx-auto max-w-3xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="mb-8 flex items-start justify-between">
        <div>
          <div className="flex items-center gap-2">
            <Badge className="mb-3">Activity</Badge>
            {unreadCount > 0 && (
              <Badge variant="danger" className="mb-3">
                {unreadCount} new
              </Badge>
            )}
          </div>
          <h1 className="text-3xl font-bold tracking-tight text-fg sm:text-4xl">
            Notifications
          </h1>
          <p className="mt-2 text-fg-secondary">
            Stay updated on orders, stock, and farm activity.
          </p>
        </div>
      </div>

      <div className="mb-6 flex items-center justify-between">
        <div className="flex gap-2">
          {(["all", "unread"] as const).map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={cn(
                "rounded-[var(--radius-full)] px-4 py-2 text-sm font-medium capitalize transition-all cursor-pointer",
                filter === f
                  ? "bg-accent text-white"
                  : "bg-surface-raised text-muted border border-border hover:text-fg"
              )}
            >
              {f}
            </button>
          ))}
        </div>
        {unreadCount > 0 && (
          <Button variant="ghost" size="sm" onClick={markAllRead}>
            <CheckCheck className="h-4 w-4" strokeWidth={1.75} />
            Mark all read
          </Button>
        )}
      </div>

      <div className="flex flex-col gap-3">
        {filtered.length === 0 ? (
          <div className="flex flex-col items-center py-16 text-center">
            <Bell className="h-12 w-12 text-muted opacity-40" strokeWidth={1.25} />
            <p className="mt-4 text-muted">
              {filter === "unread" ? "No unread notifications." : "No notifications yet."}
            </p>
          </div>
        ) : (
          filtered.map((item) => {
            const Icon = typeIcon[item.type];
            return (
              <Card
                key={item.id}
                className={cn(
                  "transition-all duration-200",
                  !item.read && "border-accent/30 bg-accent/[0.02]"
                )}
              >
                <CardContent className="flex items-start gap-4">
                  <div
                    className={cn(
                      "flex h-10 w-10 shrink-0 items-center justify-center rounded-[var(--radius-lg)]",
                      typeColor[item.type]
                    )}
                  >
                    <Icon className="h-5 w-5" strokeWidth={1.75} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2">
                      <h3 className="font-medium text-fg">{item.title}</h3>
                      {!item.read && (
                        <span className="h-2 w-2 shrink-0 rounded-full bg-accent" />
                      )}
                    </div>
                    <p className="mt-0.5 text-sm text-muted">{item.message}</p>
                    <p className="mt-1.5 text-xs text-muted">{item.time}</p>
                  </div>
                  {!item.read && (
                    <button
                      onClick={() => markRead(item.id)}
                      className="shrink-0 text-muted hover:text-accent cursor-pointer"
                      aria-label="Mark as read"
                    >
                      <Check className="h-4 w-4" strokeWidth={1.75} />
                    </button>
                  )}
                </CardContent>
              </Card>
            );
          })
        )}
      </div>
    </div>
  );
}
