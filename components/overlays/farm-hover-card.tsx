"use client";

import { useState, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { MapPin, Star, BadgeCheck, Leaf } from "lucide-react";
import {
  Popover,
  PopoverAnchor,
  PopoverContent,
} from "@/components/ui/popover";
import { Badge } from "@/components/ui/badge";
import { farms } from "@/lib/data-extended";

export function FarmHoverCard({ name }: { name: string }) {
  const [open, setOpen] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const farm = farms.find((f) => f.name === name);

  if (!farm) return <span>{name}</span>;

  function show() {
    if (timer.current) clearTimeout(timer.current);
    timer.current = setTimeout(() => setOpen(true), 150);
  }
  function hide() {
    if (timer.current) clearTimeout(timer.current);
    timer.current = setTimeout(() => setOpen(false), 120);
  }

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverAnchor asChild>
        <Link
          href={`/farms/${farm.id}`}
          target="_blank"
          onMouseEnter={show}
          onMouseLeave={hide}
          onFocus={() => setOpen(true)}
          onBlur={() => setOpen(false)}
          className="text-xs text-accent underline-offset-2 hover:underline"
        >
          {name}
        </Link>
      </PopoverAnchor>
      <PopoverContent
        align="start"
        onMouseEnter={show}
        onMouseLeave={hide}
        onOpenAutoFocus={(e) => e.preventDefault()}
        className="w-64 p-0"
      >
        <div className="relative h-24 overflow-hidden rounded-t-[var(--radius-lg)]">
          <Image src={farm.image} alt={farm.name} fill sizes="256px" className="object-cover" />
          <div className="absolute right-2 top-2 flex items-center gap-1 rounded-full bg-black/50 px-2 py-0.5 backdrop-blur-sm">
            <Star className="h-3 w-3 fill-warning text-warning" strokeWidth={1.75} />
            <span className="text-[10px] font-medium text-white">{farm.rating}</span>
          </div>
        </div>
        <div className="p-3">
          <p className="text-sm font-semibold text-fg">{farm.name}</p>
          <p className="mt-0.5 flex items-center gap-1 text-xs text-muted">
            <MapPin className="h-3 w-3" strokeWidth={1.75} />
            {farm.location}, {farm.state}
          </p>
          <div className="mt-2 flex flex-wrap gap-1">
            {farm.verified && (
              <Badge variant="info" className="text-[10px]">
                <BadgeCheck className="h-3 w-3" strokeWidth={1.75} />
                Verified
              </Badge>
            )}
            {farm.organic && (
              <Badge variant="success" className="text-[10px]">
                <Leaf className="h-3 w-3" strokeWidth={1.75} />
                Organic
              </Badge>
            )}
          </div>
        </div>
      </PopoverContent>
    </Popover>
  );
}
