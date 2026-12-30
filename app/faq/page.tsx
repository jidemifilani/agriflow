"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import { Search, ChevronDown, HelpCircle, MessageCircle } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent } from "@/components/ui/card";
import { faqs } from "@/lib/data-extended";
import { cn } from "@/lib/utils";

export default function FAQPage() {
  const [search, setSearch] = useState("");
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const [activeCategory, setActiveCategory] = useState("All");

  const categories = useMemo(
    () => ["All", ...Array.from(new Set(faqs.map((f) => f.category)))],
    []
  );

  const filtered = useMemo(() => {
    let result = faqs;
    if (activeCategory !== "All") {
      result = result.filter((f) => f.category === activeCategory);
    }
    if (search) {
      const q = search.toLowerCase();
      result = result.filter(
        (f) =>
          f.question.toLowerCase().includes(q) ||
          f.answer.toLowerCase().includes(q)
      );
    }
    return result;
  }, [search, activeCategory]);

  return (
    <div className="mx-auto max-w-4xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="mb-8 text-center">
        <Badge className="mb-3">Help Center</Badge>
        <h1 className="text-3xl font-bold tracking-tight text-fg sm:text-4xl">
          Frequently Asked Questions
        </h1>
        <p className="mt-2 text-fg-secondary">
          Everything you need to know about AgriFlow.
        </p>
      </div>

      <div className="relative mx-auto mb-6 max-w-lg">
        <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" strokeWidth={1.75} />
        <Input
          placeholder="Search for answers..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="pl-10"
        />
      </div>

      <div className="mb-8 flex flex-wrap justify-center gap-2">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setActiveCategory(cat)}
            className={cn(
              "rounded-[var(--radius-full)] px-3.5 py-1.5 text-sm font-medium transition-all cursor-pointer",
              activeCategory === cat
                ? "bg-accent text-white"
                : "bg-surface-raised text-muted border border-border hover:text-fg"
            )}
          >
            {cat}
          </button>
        ))}
      </div>

      {filtered.length === 0 ? (
        <div className="flex flex-col items-center py-16 text-center">
          <HelpCircle className="h-12 w-12 text-muted opacity-40" strokeWidth={1.25} />
          <p className="mt-4 text-muted">No questions match your search.</p>
        </div>
      ) : (
        <div className="flex flex-col gap-3">
          {filtered.map((faq, i) => {
            const isOpen = openIndex === i;
            return (
              <Card key={faq.question} className="overflow-hidden p-0">
                <button
                  onClick={() => setOpenIndex(isOpen ? null : i)}
                  className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left cursor-pointer"
                  aria-expanded={isOpen}
                >
                  <span className="font-medium text-fg">{faq.question}</span>
                  <ChevronDown
                    className={cn(
                      "h-5 w-5 shrink-0 text-muted transition-transform duration-200",
                      isOpen && "rotate-180 text-accent"
                    )}
                    strokeWidth={1.75}
                  />
                </button>
                <div
                  className={cn(
                    "grid transition-all duration-200 ease-[var(--ease-out-expo)]",
                    isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
                  )}
                >
                  <div className="overflow-hidden">
                    <p className="px-6 pb-5 text-sm leading-relaxed text-muted">
                      {faq.answer}
                    </p>
                  </div>
                </div>
              </Card>
            );
          })}
        </div>
      )}

      {/* Contact CTA */}
      <Card holo className="mt-12">
        <CardContent className="flex flex-col items-center gap-4 py-8 text-center sm:flex-row sm:text-left">
          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-[var(--radius-lg)] bg-accent/10">
            <MessageCircle className="h-6 w-6 text-accent" strokeWidth={1.75} />
          </div>
          <div className="flex-1">
            <h3 className="font-semibold text-fg">Still have questions?</h3>
            <p className="text-sm text-muted">
              Our support team is here to help you get the most out of AgriFlow.
            </p>
          </div>
          <Button asChild>
            <Link href="/contact">Contact Support</Link>
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}
