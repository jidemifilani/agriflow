"use client";

import { Info } from "lucide-react";
import {
  Popover,
  PopoverTrigger,
  PopoverContent,
} from "@/components/ui/popover";

export function InfoPopover({ text }: { text: string }) {
  return (
    <Popover>
      <PopoverTrigger asChild>
        <button
          className="inline-flex h-5 w-5 items-center justify-center rounded-full text-muted transition-colors hover:bg-glass-hover hover:text-fg cursor-pointer"
          aria-label="More info"
        >
          <Info className="h-3.5 w-3.5" strokeWidth={1.75} />
        </button>
      </PopoverTrigger>
      <PopoverContent align="start" className="w-64">
        <p className="text-xs leading-relaxed text-muted">{text}</p>
      </PopoverContent>
    </Popover>
  );
}
