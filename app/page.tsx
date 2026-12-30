import Link from "next/link";
import Image from "next/image";
import {
  ArrowRight,
  Sprout,
  Factory,
  Truck,
  ShieldCheck,
  TrendingUp,
  Users,
  Package,
  Search,
  ClipboardCheck,
  Boxes,
  Quote,
  Star,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { StatCard } from "@/components/ui/stat-card";
import { HeroSlider } from "@/components/hero-slider";
import { products } from "@/lib/data";

const features = [
  {
    icon: Sprout,
    title: "Farm-Fresh Sourcing",
    description:
      "Direct partnerships with over 500 verified farms ensuring quality from seed to shelf.",
  },
  {
    icon: Factory,
    title: "Industrial Processing",
    description:
      "State-of-the-art milling, drying, and packaging facilities with HACCP certification.",
  },
  {
    icon: Truck,
    title: "Reliable Logistics",
    description:
      "Cold-chain delivery network spanning all 36 states with real-time tracking.",
  },
  {
    icon: ShieldCheck,
    title: "Quality Assured",
    description:
      "ISO 17025 laboratory testing for safety, nutrition, and export compliance.",
  },
] as const;

const steps = [
  {
    icon: Search,
    title: "Browse & Discover",
    description:
      "Explore thousands of verified farm products with transparent pricing, origins, and quality certifications.",
  },
  {
    icon: ClipboardCheck,
    title: "Request a Quote",
    description:
      "Build a bulk inquiry and receive a custom quote from our sales team within 24 hours — no obligation.",
  },
  {
    icon: Factory,
    title: "Process & Package",
    description:
      "Add milling, drying, cold storage, or packaging to any order. We handle the entire value chain.",
  },
  {
    icon: Truck,
    title: "Track to Delivery",
    description:
      "Follow your order in real time with GPS and temperature monitoring from farm gate to your door.",
  },
] as const;

const testimonials = [
  {
    quote:
      "AgriFlow cut our sourcing costs by 22% and gave us full visibility into where every ton of maize comes from. The quality testing alone is worth it.",
    name: "Adewale Ogunbanjo",
    role: "Procurement Director, Kano Milling Co.",
    rating: 5,
  },
  {
    quote:
      "As a cooperative of 40 smallholder farms, AgriFlow gave us access to buyers we could never reach alone. Payments are fast and fair.",
    name: "Grace Emmanuel",
    role: "Chairperson, Greenfield Cooperative",
    rating: 5,
  },
  {
    quote:
      "The cold-chain logistics changed everything for us. Our post-harvest losses on tomatoes dropped from 35% to under 10% in one season.",
    name: "Danjuma Bitrus",
    role: "Owner, Plateau Highland Farms",
    rating: 5,
  },
] as const;

const featured = products.slice(0, 4);

export default function HomePage() {
  return (
    <div className="flex flex-col">
      {/* Hero Slider */}
      <HeroSlider />

      {/* Stats */}
      <section className="mx-auto -mt-16 w-full max-w-7xl px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <StatCard
            icon={Package}
            label="Products Listed"
            value="2,400+"
            change="+12% this month"
            changeType="positive"
          />
          <StatCard
            icon={Users}
            label="Active Farms"
            value="500+"
            change="+8% this quarter"
            changeType="positive"
          />
          <StatCard
            icon={TrendingUp}
            label="Monthly Volume"
            value="12,000 tons"
            change="+23% year-over-year"
            changeType="positive"
          />
          <StatCard
            icon={Factory}
            label="Processing Centers"
            value="15"
            change="Across 6 states"
            changeType="neutral"
          />
        </div>
      </section>

      {/* Features */}
      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="text-center">
          <Badge className="mb-4">Why AgriFlow</Badge>
          <h2 className="text-3xl font-bold tracking-tight text-fg sm:text-4xl">
            End-to-End Agricultural Solutions
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-fg-secondary">
            We bridge the gap between smallholder farmers and industrial
            processors with technology, quality assurance, and transparent
            pricing.
          </p>
        </div>
        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {features.map((feature) => (
            <Card key={feature.title} holo>
              <CardContent>
                <div className="flex h-11 w-11 items-center justify-center rounded-[var(--radius-lg)] bg-accent/10">
                  <feature.icon
                    className="h-5 w-5 text-accent"
                    strokeWidth={1.75}
                  />
                </div>
                <h3 className="mt-4 text-base font-semibold text-fg">
                  {feature.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">
                  {feature.description}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* How It Works */}
      <section className="bg-surface-raised/50 py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <Badge className="mb-4">How It Works</Badge>
            <h2 className="text-3xl font-bold tracking-tight text-fg sm:text-4xl">
              Four Steps to a Smarter Supply Chain
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-fg-secondary">
              From discovery to delivery, AgriFlow handles every link in the
              chain so you can focus on growing your business.
            </p>
          </div>
          <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {steps.map((step, i) => (
              <div key={step.title} className="relative">
                <Card className="h-full">
                  <CardContent>
                    <div className="flex items-center justify-between">
                      <div className="flex h-11 w-11 items-center justify-center rounded-[var(--radius-lg)] bg-accent/10">
                        <step.icon className="h-5 w-5 text-accent" strokeWidth={1.75} />
                      </div>
                      <span className="text-4xl font-bold text-accent/15">
                        {String(i + 1).padStart(2, "0")}
                      </span>
                    </div>
                    <h3 className="mt-4 text-base font-semibold text-fg">
                      {step.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted">
                      {step.description}
                    </p>
                  </CardContent>
                </Card>
                {i < steps.length - 1 && (
                  <ArrowRight
                    className="absolute -right-5 top-1/2 hidden h-6 w-6 -translate-y-1/2 text-accent/30 lg:block"
                    strokeWidth={1.5}
                  />
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex items-end justify-between">
            <div>
              <Badge variant="success" className="mb-4">
                Fresh Stock
              </Badge>
              <h2 className="text-3xl font-bold tracking-tight text-fg sm:text-4xl">
                Featured Products
              </h2>
              <p className="mt-3 text-fg-secondary">
                Verified, quality-tested produce ready for processing or retail.
              </p>
            </div>
            <Button variant="ghost" asChild className="hidden sm:flex">
              <Link href="/products">
                View All
                <ArrowRight className="h-4 w-4" strokeWidth={1.75} />
              </Link>
            </Button>
          </div>
          <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {featured.map((product) => (
              <Link key={product.id} href={`/products/${product.id}`}>
                <Card className="group h-full overflow-hidden transition-transform duration-200 hover:-translate-y-1">
                  <CardContent>
                    <div className="relative -mx-6 -mt-6 mb-4 h-40 overflow-hidden">
                      <Image
                        src={product.image}
                        alt={product.name}
                        fill
                        sizes="(max-width: 640px) 100vw, 25vw"
                        className="object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-surface-raised/60 to-transparent" />
                    </div>
                    <div>
                      <div className="flex items-center gap-2">
                        <Badge
                          variant={product.organic ? "success" : "muted"}
                          className="text-[10px]"
                        >
                          {product.organic ? "Organic" : product.category}
                        </Badge>
                      </div>
                      <h3 className="mt-2 font-semibold text-fg group-hover:text-accent transition-colors">
                        {product.name}
                      </h3>
                      <p className="mt-1 text-xs text-muted line-clamp-2">
                        {product.description}
                      </p>
                      <div className="mt-3 flex items-baseline gap-1">
                        <span className="text-lg font-bold text-fg">
                          ₦{product.price.toLocaleString()}
                        </span>
                        <span className="text-xs text-muted">
                          {product.unit}
                        </span>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>
          <div className="mt-8 text-center sm:hidden">
            <Button variant="secondary" asChild>
              <Link href="/products">
                View All Products
                <ArrowRight className="h-4 w-4" strokeWidth={1.75} />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="bg-surface-raised/50 py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <Badge variant="success" className="mb-4">
              Testimonials
            </Badge>
            <h2 className="text-3xl font-bold tracking-tight text-fg sm:text-4xl">
              Trusted Across the Value Chain
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-fg-secondary">
              From smallholder cooperatives to industrial processors, here&apos;s
              what our partners say.
            </p>
          </div>
          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
            {testimonials.map((t) => (
              <Card key={t.name} holo className="flex h-full flex-col">
                <CardContent className="flex flex-1 flex-col">
                  <Quote className="h-8 w-8 text-accent/30" strokeWidth={1.5} />
                  <div className="mt-3 flex gap-0.5">
                    {Array.from({ length: t.rating }).map((_, i) => (
                      <Star
                        key={i}
                        className="h-4 w-4 fill-warning text-warning"
                        strokeWidth={1.75}
                      />
                    ))}
                  </div>
                  <p className="mt-4 flex-1 text-sm leading-relaxed text-fg-secondary">
                    &ldquo;{t.quote}&rdquo;
                  </p>
                  <div className="mt-6 flex items-center gap-3 border-t border-border pt-4">
                    <div className="flex h-10 w-10 items-center justify-center rounded-full bg-accent/10 text-sm font-bold text-accent">
                      {t.name.split(" ").map((n) => n[0]).join("")}
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-fg">{t.name}</p>
                      <p className="text-xs text-muted">{t.role}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-[var(--radius-xl)] border border-border layer-holo p-8 sm:p-12 lg:p-16">
          <div className="relative max-w-2xl">
            <h2 className="text-3xl font-bold tracking-tight text-fg sm:text-4xl">
              Ready to Transform Your Supply Chain?
            </h2>
            <p className="mt-4 text-lg text-fg-secondary">
              Join hundreds of farms and processors already using AgriFlow to
              streamline operations, reduce waste, and increase margins.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Button size="lg" asChild>
                <Link href="/contact">
                  Get Started Today
                  <ArrowRight className="h-4 w-4" strokeWidth={1.75} />
                </Link>
              </Button>
              <Button variant="secondary" size="lg" asChild>
                <Link href="/about">Learn More</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
