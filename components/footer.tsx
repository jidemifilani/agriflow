import Link from "next/link";
import { Sprout, Mail, Phone, MapPin } from "lucide-react";
import { NewsletterForm } from "@/components/newsletter-form";

const footerLinks = {
  Marketplace: [
    { href: "/products", label: "Browse Products" },
    { href: "/marketplace", label: "Quick Order" },
    { href: "/farms", label: "Partner Farms" },
    { href: "/pricing", label: "Pricing" },
  ],
  Platform: [
    { href: "/dashboard", label: "Dashboard" },
    { href: "/orders", label: "Orders" },
    { href: "/inventory", label: "Inventory" },
    { href: "/weather", label: "Weather Advisory" },
  ],
  Company: [
    { href: "/about", label: "About Us" },
    { href: "/blog", label: "Blog" },
    { href: "/faq", label: "Help Center" },
    { href: "/contact", label: "Contact" },
  ],
} as const;

export function Footer() {
  return (
    <footer className="border-t border-border bg-surface">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div>
            <Link href="/" className="flex items-center gap-2.5">
              <div className="flex h-9 w-9 items-center justify-center rounded-[var(--radius-lg)] bg-accent/15">
                <Sprout className="h-5 w-5 text-accent" strokeWidth={1.75} />
              </div>
              <span className="text-lg font-bold text-fg">AgriFlow</span>
            </Link>
            <p className="mt-4 text-sm leading-relaxed text-muted">
              Connecting farms to processors. Fresh produce, transparent supply
              chains, and cutting-edge agricultural technology.
            </p>
            <div className="mt-4 flex flex-col gap-2 text-sm text-muted">
              <span className="flex items-center gap-2">
                <Mail className="h-4 w-4" strokeWidth={1.75} />
                hello@agriflow.com
              </span>
              <span className="flex items-center gap-2">
                <Phone className="h-4 w-4" strokeWidth={1.75} />
                +234 800 123 4567
              </span>
              <span className="flex items-center gap-2">
                <MapPin className="h-4 w-4" strokeWidth={1.75} />
                Lagos, Nigeria
              </span>
            </div>
            <div className="mt-6">
              <p className="text-sm font-semibold text-fg">Stay updated</p>
              <p className="mt-1 text-xs text-muted">
                Agriculture insights, delivered monthly.
              </p>
              <NewsletterForm />
            </div>
          </div>

          {/* Link columns */}
          {Object.entries(footerLinks).map(([title, items]) => (
            <div key={title}>
              <h4 className="text-sm font-semibold text-fg">{title}</h4>
              <ul className="mt-3 flex flex-col gap-2">
                {items.map((item) => (
                  <li key={item.label}>
                    <Link
                      href={item.href}
                      className="text-sm text-muted transition-colors hover:text-fg"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-10 border-t border-border pt-6 text-center text-xs text-muted">
          &copy; {new Date().getFullYear()} AgriFlow. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
