import Link from "next/link";
import { Check, Sparkles, ArrowRight } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { pricingPlans } from "@/lib/data-extended";

export const metadata = {
  title: "Pricing & Plans",
  description:
    "Simple, transparent pricing for farmers, processors, and enterprise buyers.",
};

const faqs = [
  {
    q: "Can I switch plans later?",
    a: "Yes, upgrade or downgrade at any time. Changes take effect at the next billing cycle.",
  },
  {
    q: "Is there a transaction fee?",
    a: "A 5-8% platform fee applies to completed transactions, lower on higher-tier plans.",
  },
  {
    q: "Do you offer annual discounts?",
    a: "Yes, annual billing saves 20% compared to monthly on all paid plans.",
  },
  {
    q: "What payment methods do you accept?",
    a: "Bank transfer, mobile money, and all major debit/credit cards.",
  },
];

export default function PricingPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="mb-12 text-center">
        <Badge className="mb-3">Pricing</Badge>
        <h1 className="text-3xl font-bold tracking-tight text-fg sm:text-4xl">
          Simple, Transparent Pricing
        </h1>
        <p className="mx-auto mt-3 max-w-2xl text-fg-secondary">
          Choose the plan that fits your operation. No hidden fees, cancel
          anytime.
        </p>
      </div>

      {/* Plans */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        {pricingPlans.map((plan) => (
          <Card
            key={plan.name}
            holo={plan.highlighted}
            className={`relative flex flex-col ${
              plan.highlighted
                ? "border-accent/50 ring-2 ring-accent/20"
                : ""
            }`}
          >
            {plan.highlighted && (
              <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                <Badge variant="default" className="shadow-lg">
                  <Sparkles className="h-3 w-3" strokeWidth={1.75} />
                  Most Popular
                </Badge>
              </div>
            )}
            <CardContent className="flex flex-1 flex-col">
              <h3 className="text-lg font-bold text-fg">{plan.name}</h3>
              <div className="mt-2 flex items-baseline gap-1">
                <span className="text-3xl font-bold text-fg">{plan.price}</span>
                {plan.period && (
                  <span className="text-sm text-muted">{plan.period}</span>
                )}
              </div>
              <p className="mt-3 text-sm text-muted">{plan.description}</p>

              <ul className="mt-6 flex flex-1 flex-col gap-3">
                {plan.features.map((feature) => (
                  <li
                    key={feature}
                    className="flex items-start gap-2.5 text-sm text-fg-secondary"
                  >
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-success" strokeWidth={2} />
                    {feature}
                  </li>
                ))}
              </ul>

              <Button
                variant={plan.highlighted ? "primary" : "secondary"}
                size="lg"
                className="mt-8 w-full"
                asChild
              >
                <Link href="/contact">
                  {plan.cta}
                  <ArrowRight className="h-4 w-4" strokeWidth={1.75} />
                </Link>
              </Button>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* FAQ */}
      <div className="mt-20">
        <h2 className="text-center text-2xl font-bold text-fg">
          Pricing Questions
        </h2>
        <div className="mx-auto mt-8 grid max-w-3xl grid-cols-1 gap-4 sm:grid-cols-2">
          {faqs.map((faq) => (
            <Card key={faq.q}>
              <CardContent>
                <h3 className="font-semibold text-fg">{faq.q}</h3>
                <p className="mt-2 text-sm text-muted leading-relaxed">{faq.a}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}
