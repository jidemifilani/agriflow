"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Menu,
  X,
  Sprout,
  ChevronDown,
  Bell,
  LayoutDashboard,
  Package,
  Warehouse,
  CloudSun,
  Settings,
  ShoppingCart,
  Shield,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";

const mainLinks = [
  { href: "/products", label: "Products" },
  { href: "/marketplace", label: "Marketplace" },
  { href: "/processing", label: "Processing" },
  { href: "/farms", label: "Farms" },
  { href: "/pricing", label: "Pricing" },
] as const;

const platformLinks = [
  { href: "/dashboard", label: "Dashboard", icon: LayoutDashboard, desc: "Analytics & insights" },
  { href: "/orders", label: "Orders", icon: Package, desc: "Track & manage orders" },
  { href: "/inventory", label: "Inventory", icon: Warehouse, desc: "Stock across warehouses" },
  { href: "/weather", label: "Weather", icon: CloudSun, desc: "Crop advisory" },
  { href: "/settings", label: "Settings", icon: Settings, desc: "Account preferences" },
  { href: "/admin", label: "Admin Panel", icon: Shield, desc: "Manage the platform" },
] as const;

const moreLinks = [
  { href: "/about", label: "About" },
  { href: "/blog", label: "Blog" },
  { href: "/faq", label: "FAQ" },
  { href: "/contact", label: "Contact" },
] as const;

export function Navigation() {
  const [open, setOpen] = useState(false);
  const [platformOpen, setPlatformOpen] = useState(false);
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-50 w-full">
      <div className="layer-glass border-b border-glass-border">
        <nav className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <Link href="/" className="flex items-center gap-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-[var(--radius-lg)] bg-accent/15">
              <Sprout className="h-5 w-5 text-accent" strokeWidth={1.75} />
            </div>
            <span className="text-lg font-bold tracking-tight text-fg">AgriFlow</span>
          </Link>

          {/* Desktop nav */}
          <div className="hidden items-center gap-1 lg:flex">
            {mainLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  "rounded-[var(--radius-md)] px-3 py-2 text-sm font-medium transition-all duration-150",
                  pathname === link.href
                    ? "bg-accent/10 text-accent"
                    : "text-muted hover:text-fg hover:bg-glass-hover"
                )}
              >
                {link.label}
              </Link>
            ))}

            {/* Platform dropdown */}
            <div
              className="relative"
              onMouseEnter={() => setPlatformOpen(true)}
              onMouseLeave={() => setPlatformOpen(false)}
            >
              <button
                className={cn(
                  "flex items-center gap-1 rounded-[var(--radius-md)] px-3 py-2 text-sm font-medium transition-all duration-150 cursor-pointer",
                  platformLinks.some((l) => l.href === pathname)
                    ? "bg-accent/10 text-accent"
                    : "text-muted hover:text-fg hover:bg-glass-hover"
                )}
              >
                Platform
                <ChevronDown
                  className={cn("h-3.5 w-3.5 transition-transform", platformOpen && "rotate-180")}
                  strokeWidth={1.75}
                />
              </button>
              {platformOpen && (
                <div className="absolute left-0 top-full w-72 pt-2">
                  <div className="layer-glass rounded-[var(--radius-lg)] border border-glass-border p-2 shadow-xl">
                    {platformLinks.map((link) => (
                      <Link
                        key={link.href}
                        href={link.href}
                        className="flex items-center gap-3 rounded-[var(--radius-md)] px-3 py-2.5 transition-colors hover:bg-glass-hover"
                      >
                        <div className="flex h-9 w-9 items-center justify-center rounded-[var(--radius-md)] bg-accent/10">
                          <link.icon className="h-4 w-4 text-accent" strokeWidth={1.75} />
                        </div>
                        <div>
                          <p className="text-sm font-medium text-fg">{link.label}</p>
                          <p className="text-xs text-muted">{link.desc}</p>
                        </div>
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {moreLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  "rounded-[var(--radius-md)] px-3 py-2 text-sm font-medium transition-all duration-150",
                  pathname === link.href
                    ? "bg-accent/10 text-accent"
                    : "text-muted hover:text-fg hover:bg-glass-hover"
                )}
              >
                {link.label}
              </Link>
            ))}
          </div>

          <div className="hidden items-center gap-2 lg:flex">
            <Link
              href="/notifications"
              className="relative flex h-10 w-10 items-center justify-center rounded-[var(--radius-lg)] text-muted transition-colors hover:bg-glass-hover hover:text-fg"
              aria-label="Notifications"
            >
              <Bell className="h-5 w-5" strokeWidth={1.75} />
              <span className="absolute right-2 top-2 h-2 w-2 rounded-full bg-danger" />
            </Link>
            <Button variant="secondary" size="sm" asChild>
              <Link href="/auth/login">Sign In</Link>
            </Button>
            <Button size="sm" asChild>
              <Link href="/auth/register">Get Started</Link>
            </Button>
          </div>

          {/* Mobile toggle */}
          <Button
            variant="ghost"
            size="icon"
            className="lg:hidden"
            onClick={() => setOpen(!open)}
            aria-label={open ? "Close menu" : "Open menu"}
          >
            {open ? (
              <X className="h-5 w-5" strokeWidth={1.75} />
            ) : (
              <Menu className="h-5 w-5" strokeWidth={1.75} />
            )}
          </Button>
        </nav>

        {/* Mobile menu */}
        {open && (
          <div className="max-h-[calc(100vh-4rem)] overflow-y-auto border-t border-glass-border px-4 pb-4 pt-2 lg:hidden">
            <div className="flex flex-col gap-1">
              {[...mainLinks, ...moreLinks].map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className={cn(
                    "rounded-[var(--radius-md)] px-3 py-2.5 text-sm font-medium transition-colors",
                    pathname === link.href
                      ? "bg-accent/10 text-accent"
                      : "text-muted hover:text-fg hover:bg-glass-hover"
                  )}
                >
                  {link.label}
                </Link>
              ))}
            </div>

            <p className="mt-4 px-3 text-xs font-semibold uppercase tracking-wide text-muted">
              Platform
            </p>
            <div className="mt-1 flex flex-col gap-1">
              {platformLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="flex items-center gap-3 rounded-[var(--radius-md)] px-3 py-2.5 text-sm font-medium text-muted transition-colors hover:bg-glass-hover hover:text-fg"
                >
                  <link.icon className="h-4 w-4 text-accent" strokeWidth={1.75} />
                  {link.label}
                </Link>
              ))}
            </div>

            <div className="mt-4 flex flex-col gap-2">
              <Button variant="secondary" size="sm" className="w-full" asChild>
                <Link href="/auth/login" onClick={() => setOpen(false)}>
                  Sign In
                </Link>
              </Button>
              <Button size="sm" className="w-full" asChild>
                <Link href="/auth/register" onClick={() => setOpen(false)}>
                  Get Started
                </Link>
              </Button>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}
