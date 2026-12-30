import { cn } from "@/lib/utils";
import type { LucideIcon } from "lucide-react";

interface StatCardProps {
  label: string;
  value: string;
  change?: string;
  changeType?: "positive" | "negative" | "neutral";
  icon: LucideIcon;
  className?: string;
}

function StatCard({
  label,
  value,
  change,
  changeType = "neutral",
  icon: Icon,
  className,
}: StatCardProps) {
  return (
    <div
      className={cn(
        "relative rounded-[var(--radius-xl)] border border-border p-5",
        "bg-surface-raised layer-holo overflow-hidden",
        "transition-all duration-200 hover:border-border-light",
        className
      )}
    >
      <div className="flex items-start justify-between">
        <div>
          <p className="text-sm text-muted">{label}</p>
          <p className="mt-1 text-2xl font-bold tracking-tight text-fg">
            {value}
          </p>
          {change && (
            <p
              className={cn(
                "mt-1 text-xs font-medium",
                changeType === "positive" && "text-success",
                changeType === "negative" && "text-danger",
                changeType === "neutral" && "text-muted"
              )}
            >
              {change}
            </p>
          )}
        </div>
        <div className="rounded-[var(--radius-lg)] bg-accent/10 p-2.5">
          <Icon className="h-5 w-5 text-accent" strokeWidth={1.75} />
        </div>
      </div>
    </div>
  );
}

export { StatCard };
