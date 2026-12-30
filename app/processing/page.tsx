import Link from "next/link";
import {
  Factory,
  Snowflake,
  Package,
  FlaskConical,
  Sun,
  Droplets,
  Clock,
  Gauge,
  CheckCircle2,
  ArrowRight,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { processingServices } from "@/lib/data";
import type { LucideIcon } from "lucide-react";

const iconMap: Record<string, LucideIcon> = {
  factory: Factory,
  snowflake: Snowflake,
  package: Package,
  flask: FlaskConical,
  sun: Sun,
  droplets: Droplets,
};

export const metadata = {
  title: "Processing Services",
  description:
    "World-class agricultural processing services — milling, cold storage, packaging, testing, drying, and oil extraction.",
};

export default function ProcessingPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      {/* Header */}
      <div className="mb-12 max-w-2xl">
        <Badge className="mb-3">Services</Badge>
        <h1 className="text-3xl font-bold tracking-tight text-fg sm:text-4xl">
          Processing Services
        </h1>
        <p className="mt-3 text-lg text-fg-secondary leading-relaxed">
          From milling to packaging, our HACCP-certified facilities transform raw
          farm produce into market-ready products with full traceability.
        </p>
      </div>

      {/* Services Grid */}
      <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
        {processingServices.map((service) => {
          const Icon = iconMap[service.icon] ?? Factory;
          return (
            <Card key={service.id} holo className="flex flex-col">
              <CardContent className="flex-1">
                <div className="flex h-12 w-12 items-center justify-center rounded-[var(--radius-lg)] bg-accent/10">
                  <Icon className="h-6 w-6 text-accent" strokeWidth={1.75} />
                </div>

                <h2 className="mt-5 text-xl font-bold text-fg">
                  {service.name}
                </h2>
                <p className="mt-2 text-sm text-muted leading-relaxed">
                  {service.longDescription}
                </p>

                {/* Quick stats */}
                <div className="mt-5 grid grid-cols-2 gap-3">
                  <div className="rounded-[var(--radius-md)] bg-surface-overlay/50 p-3">
                    <div className="flex items-center gap-1.5 text-xs text-muted">
                      <Clock className="h-3.5 w-3.5" strokeWidth={1.75} />
                      Duration
                    </div>
                    <p className="mt-1 text-sm font-medium text-fg">
                      {service.duration}
                    </p>
                  </div>
                  <div className="rounded-[var(--radius-md)] bg-surface-overlay/50 p-3">
                    <div className="flex items-center gap-1.5 text-xs text-muted">
                      <Gauge className="h-3.5 w-3.5" strokeWidth={1.75} />
                      Capacity
                    </div>
                    <p className="mt-1 text-sm font-medium text-fg">
                      {service.capacity}
                    </p>
                  </div>
                </div>

                {/* Features */}
                <ul className="mt-5 flex flex-col gap-2">
                  {service.features.map((feature) => (
                    <li
                      key={feature}
                      className="flex items-start gap-2 text-sm text-fg-secondary"
                    >
                      <CheckCircle2
                        className="mt-0.5 h-4 w-4 shrink-0 text-success"
                        strokeWidth={1.75}
                      />
                      {feature}
                    </li>
                  ))}
                </ul>
              </CardContent>

              <CardFooter className="mt-auto flex items-center justify-between border-t border-border pt-5">
                <span className="text-lg font-bold text-fg">
                  {service.price}
                </span>
                <Button size="sm" asChild>
                  <Link href="/contact">
                    Inquire
                    <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.75} />
                  </Link>
                </Button>
              </CardFooter>
            </Card>
          );
        })}
      </div>

      {/* CTA */}
      <div className="mt-16 rounded-[var(--radius-xl)] border border-border layer-holo p-8 text-center sm:p-12">
        <h2 className="text-2xl font-bold text-fg sm:text-3xl">
          Need a Custom Processing Solution?
        </h2>
        <p className="mx-auto mt-3 max-w-xl text-fg-secondary">
          Our team designs bespoke processing workflows for large-scale
          operations. From concept to commissioning, we handle it all.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-4">
          <Button size="lg" asChild>
            <Link href="/contact">
              Contact Our Team
              <ArrowRight className="h-4 w-4" strokeWidth={1.75} />
            </Link>
          </Button>
        </div>
      </div>
    </div>
  );
}
