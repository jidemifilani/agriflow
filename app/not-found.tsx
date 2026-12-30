import Link from "next/link";
import { Sprout, Home, Search, ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <div className="relative flex min-h-[70vh] items-center justify-center overflow-hidden px-4">
      <div className="absolute inset-0 layer-holo opacity-40" />
      <div className="relative text-center">
        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-[var(--radius-xl)] bg-accent/15">
          <Sprout className="h-8 w-8 text-accent" strokeWidth={1.75} />
        </div>
        <p className="mt-8 text-7xl font-bold tracking-tight text-fg sm:text-8xl">
          404
        </p>
        <h1 className="mt-4 text-2xl font-bold text-fg">Field Not Found</h1>
        <p className="mx-auto mt-3 max-w-md text-fg-secondary">
          This page may have been harvested, moved, or never planted. Let&apos;s
          get you back to fertile ground.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Button asChild>
            <Link href="/">
              <Home className="h-4 w-4" strokeWidth={1.75} />
              Back Home
            </Link>
          </Button>
          <Button variant="secondary" asChild>
            <Link href="/products">
              <Search className="h-4 w-4" strokeWidth={1.75} />
              Browse Products
            </Link>
          </Button>
        </div>
        <Link
          href="/contact"
          className="mt-6 inline-flex items-center gap-1.5 text-sm text-muted transition-colors hover:text-fg"
        >
          <ArrowLeft className="h-3.5 w-3.5" strokeWidth={1.75} />
          Need help? Contact support
        </Link>
      </div>
    </div>
  );
}
