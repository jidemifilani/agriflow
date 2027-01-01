"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Wheat,
  Tractor,
  ShoppingBasket,
  Factory,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

interface Slide {
  image: string;
  /** Keeps the subject in view when phones crop the sides */
  focus: string;
  icon: LucideIcon;
  badge: string;
  title: string;
  highlight: string;
  description: string;
  primary: { href: string; label: string };
  secondary: { href: string; label: string };
}

const slides: Slide[] = [
  {
    image: "/images/hero-maize.jpg",
    focus: "object-[72%_center] lg:object-center",
    icon: Wheat,
    badge: "Trusted by 500+ Farms",
    title: "From Farm to",
    highlight: "Processing Floor",
    description:
      "Source verified farm products, access world-class processing services, and track every step of your supply chain.",
    primary: { href: "/products", label: "Explore Products" },
    secondary: { href: "/processing", label: "Processing Services" },
  },
  {
    image: "/images/hero-farm.jpg",
    focus: "object-[72%_center] lg:object-center",
    icon: Tractor,
    badge: "Verified Network",
    title: "Partner With Nigeria's",
    highlight: "Best Farms",
    description:
      "A directory of 500+ verified farms across all 36 states — organic-certified, quality-tested, and ready to supply.",
    primary: { href: "/farms", label: "Browse Farms" },
    secondary: { href: "/about", label: "Our Story" },
  },
  {
    image: "/images/hero-produce.jpg",
    focus: "object-[72%_center] lg:object-center",
    icon: ShoppingBasket,
    badge: "Fresh Daily",
    title: "Quality Produce,",
    highlight: "Fair Prices",
    description:
      "Transparent pricing with no middleman markups. Build a bulk inquiry and get a custom quote within 24 hours.",
    primary: { href: "/marketplace", label: "Quick Order" },
    secondary: { href: "/pricing", label: "See Pricing" },
  },
  {
    image: "/images/hero-processing.jpg",
    focus: "object-[88%_center] lg:object-center",
    icon: Factory,
    badge: "Full Service",
    title: "World-Class",
    highlight: "Processing Services",
    description:
      "HACCP-certified milling, cold storage, packaging, drying, and lab testing — all with full traceability.",
    primary: { href: "/processing", label: "View Services" },
    secondary: { href: "/contact", label: "Talk to Us" },
  },
];

const AUTOPLAY_MS = 6000;

export function HeroSlider() {
  const [current, setCurrent] = useState(0);
  const [reduced, setReduced] = useState(false);
  const timer = useRef<ReturnType<typeof setInterval> | null>(null);
  const touchStart = useRef<number | null>(null);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReduced(mq.matches);
    const handler = () => setReduced(mq.matches);
    mq.addEventListener("change", handler);
    return () => mq.removeEventListener("change", handler);
  }, []);

  const go = useCallback((index: number) => {
    setCurrent((index + slides.length) % slides.length);
  }, []);

  const next = useCallback(() => go(current + 1), [current, go]);
  const prev = useCallback(() => go(current - 1), [current, go]);

  // Autoplay (paused under reduced motion)
  useEffect(() => {
    if (reduced) return;
    timer.current = setInterval(() => {
      setCurrent((c) => (c + 1) % slides.length);
    }, AUTOPLAY_MS);
    return () => {
      if (timer.current) clearInterval(timer.current);
    };
  }, [reduced]);

  function resetTimer() {
    if (reduced || !timer.current) return;
    clearInterval(timer.current);
    timer.current = setInterval(() => {
      setCurrent((c) => (c + 1) % slides.length);
    }, AUTOPLAY_MS);
  }

  function onTouchStart(e: React.TouchEvent) {
    touchStart.current = e.touches[0]?.clientX ?? null;
  }
  function onTouchEnd(e: React.TouchEvent) {
    if (touchStart.current === null) return;
    const end = e.changedTouches[0]?.clientX ?? touchStart.current;
    const diff = touchStart.current - end;
    if (Math.abs(diff) > 50) {
      diff > 0 ? next() : prev();
      resetTimer();
    }
    touchStart.current = null;
  }

  return (
    <section
      className="on-dark relative isolate w-full overflow-hidden"
      aria-roledescription="carousel"
      aria-label="AgriFlow highlights"
      onTouchStart={onTouchStart}
      onTouchEnd={onTouchEnd}
    >
      {/* Slides */}
      <div className="relative h-[600px] w-full sm:h-[620px] lg:h-[680px]">
        {slides.map((slide, i) => {
          const Icon = slide.icon;
          const active = i === current;
          return (
            <div
              key={slide.image}
              className={cn(
                "absolute inset-0 transition-opacity duration-700 ease-[var(--ease-out-expo)]",
                active ? "opacity-100" : "pointer-events-none opacity-0"
              )}
              aria-hidden={!active}
              role="group"
              aria-roledescription="slide"
              aria-label={`${i + 1} of ${slides.length}`}
            >
              {/* Background image */}
              <Image
                src={slide.image}
                alt={slide.badge}
                fill
                priority={i === 0}
                sizes="100vw"
                className={cn(
                  "object-cover transition-transform ease-linear",
                  slide.focus,
                  active && !reduced ? "scale-105 duration-[7000ms]" : "scale-100"
                )}
              />
              {/* Legibility overlays */}
              <div className="absolute inset-0 bg-gradient-to-r from-black/85 via-black/55 to-black/20" />
              <div className="absolute inset-0 bg-gradient-to-t from-surface via-surface/30 to-transparent" />
              <div className="absolute inset-0 layer-holo opacity-40 mix-blend-overlay" />

              {/* Content */}
              <div className="relative mx-auto flex h-full max-w-7xl items-center px-4 sm:px-6 lg:px-8">
                <div
                  className={cn(
                    "w-full min-w-0 max-w-2xl transition-all duration-700 ease-[var(--ease-out-expo)]",
                    active ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0"
                  )}
                >
                  <Badge variant="success" className="mb-5 bg-accent/20 backdrop-blur-sm">
                    <Icon className="h-3.5 w-3.5" strokeWidth={1.75} />
                    {slide.badge}
                  </Badge>
                  <h1 className="text-4xl font-bold leading-[1.05] tracking-tight text-white sm:text-5xl lg:text-6xl">
                    {slide.title}
                    <span className="block text-accent-light">{slide.highlight}</span>
                  </h1>
                  <p className="mt-5 max-w-xl text-base leading-relaxed text-white/80 sm:text-lg">
                    {slide.description}
                  </p>
                  <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:gap-4">
                    <Button size="lg" asChild>
                      <Link href={slide.primary.href}>
                        {slide.primary.label}
                        <ArrowRight className="h-4 w-4" strokeWidth={1.75} />
                      </Link>
                    </Button>
                    <Button
                      variant="secondary"
                      size="lg"
                      asChild
                      className="bg-white/10 text-white backdrop-blur-md hover:bg-white/20"
                    >
                      <Link href={slide.secondary.href}>{slide.secondary.label}</Link>
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Arrows (desktop) */}
      <button
        onClick={() => {
          prev();
          resetTimer();
        }}
        aria-label="Previous slide"
        className="absolute left-4 top-1/2 hidden h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/20 bg-black/30 text-white backdrop-blur-md transition-all hover:bg-black/50 lg:flex cursor-pointer"
      >
        <ChevronLeft className="h-5 w-5" strokeWidth={1.75} />
      </button>
      <button
        onClick={() => {
          next();
          resetTimer();
        }}
        aria-label="Next slide"
        className="absolute right-4 top-1/2 hidden h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/20 bg-black/30 text-white backdrop-blur-md transition-all hover:bg-black/50 lg:flex cursor-pointer"
      >
        <ChevronRight className="h-5 w-5" strokeWidth={1.75} />
      </button>

      {/* Dots: kept above the stats cards, which overlap the bottom 4rem */}
      <div className="absolute bottom-16 left-1/2 flex -translate-x-1/2 items-center lg:left-auto lg:right-8 lg:translate-x-0">
        {slides.map((_, i) => (
          <button
            key={i}
            onClick={() => {
              go(i);
              resetTimer();
            }}
            aria-label={`Go to slide ${i + 1}`}
            aria-current={i === current}
            className="group flex h-11 w-11 cursor-pointer items-center justify-center"
          >
            <span
              className={cn(
                "h-2 rounded-full transition-all duration-300",
                i === current ? "w-8 bg-accent" : "w-2 bg-white/60 group-hover:bg-white/90"
              )}
            />
          </button>
        ))}
      </div>
    </section>
  );
}
