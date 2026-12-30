"use client";

import { useState } from "react";
import { Calendar, Check, ChevronDown } from "lucide-react";
import {
  Popover,
  PopoverTrigger,
  PopoverContent,
  PopoverClose,
} from "@/components/ui/popover";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const ranges = [
  "Last 7 days",
  "Last 30 days",
  "Last 90 days",
  "Year to date",
  "All time",
] as const;

export function DateRangePopover() {
  const [range, setRange] = useState<(typeof ranges)[number]>("Last 90 days");

  return (
    <Popover>
      <PopoverTrigger asChild>
        <Button variant="secondary" size="sm">
          <Calendar className="h-4 w-4" strokeWidth={1.75} />
          {range}
          <ChevronDown className="h-3.5 w-3.5" strokeWidth={1.75} />
        </Button>
      </PopoverTrigger>
      <PopoverContent align="end" className="w-52 p-2">
        <div className="flex flex-col gap-0.5">
          {ranges.map((r) => (
            <PopoverClose asChild key={r}>
              <button
                onClick={() => setRange(r)}
                className={cn(
                  "flex items-center justify-between rounded-[var(--radius-md)] px-3 py-2 text-sm transition-colors cursor-pointer",
                  range === r
                    ? "bg-accent/10 text-accent"
                    : "text-fg-secondary hover:bg-glass-hover"
                )}
              >
                {r}
                {range === r && <Check className="h-4 w-4" strokeWidth={2} />}
              </button>
            </PopoverClose>
          ))}
        </div>
      </PopoverContent>
    </Popover>
  );
}
