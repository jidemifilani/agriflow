"use client";

import { useState } from "react";
import Link from "next/link";
import { toast } from "sonner";
import { Sprout, Loader2, ArrowRight, Tractor, Factory, ShoppingBag } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent } from "@/components/ui/card";
import { cn } from "@/lib/utils";

const roles = [
  { id: "farmer", label: "Farmer", icon: Tractor, desc: "I grow and sell produce" },
  { id: "processor", label: "Processor", icon: Factory, desc: "I process raw materials" },
  { id: "buyer", label: "Buyer", icon: ShoppingBag, desc: "I purchase products" },
] as const;

export default function RegisterPage() {
  const [role, setRole] = useState<string>("farmer");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    await new Promise((r) => setTimeout(r, 1200));
    setLoading(false);
    toast.success("Account created! Check your email to verify.");
  }

  return (
    <div className="flex min-h-[calc(100vh-4rem)] items-center justify-center px-4 py-12">
      <div className="w-full max-w-md">
        <div className="mb-8 text-center">
          <Link href="/" className="inline-flex items-center gap-2.5">
            <div className="flex h-10 w-10 items-center justify-center rounded-[var(--radius-lg)] bg-accent/15">
              <Sprout className="h-6 w-6 text-accent" strokeWidth={1.75} />
            </div>
            <span className="text-xl font-bold text-fg">AgriFlow</span>
          </Link>
          <h1 className="mt-6 text-2xl font-bold text-fg">Create your account</h1>
          <p className="mt-2 text-sm text-muted">
            Join 500+ farms and processors on AgriFlow
          </p>
        </div>

        <Card holo className="p-8">
          <CardContent>
            <form onSubmit={handleSubmit} className="flex flex-col gap-5">
              <div>
                <label className="mb-2 block text-sm font-medium text-fg">
                  I am a...
                </label>
                <div className="grid grid-cols-3 gap-2">
                  {roles.map((r) => (
                    <button
                      key={r.id}
                      type="button"
                      onClick={() => setRole(r.id)}
                      className={cn(
                        "flex flex-col items-center gap-1.5 rounded-[var(--radius-lg)] border p-3 text-center transition-all cursor-pointer",
                        role === r.id
                          ? "border-accent bg-accent/10"
                          : "border-border bg-surface-raised hover:border-border-light"
                      )}
                    >
                      <r.icon
                        className={cn(
                          "h-5 w-5",
                          role === r.id ? "text-accent" : "text-muted"
                        )}
                        strokeWidth={1.75}
                      />
                      <span className={cn("text-xs font-medium", role === r.id ? "text-fg" : "text-muted")}>
                        {r.label}
                      </span>
                    </button>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="mb-1.5 block text-sm font-medium text-fg">
                    First name
                  </label>
                  <Input placeholder="John" required />
                </div>
                <div>
                  <label className="mb-1.5 block text-sm font-medium text-fg">
                    Last name
                  </label>
                  <Input placeholder="Doe" required />
                </div>
              </div>

              <div>
                <label className="mb-1.5 block text-sm font-medium text-fg">
                  Email
                </label>
                <Input type="email" placeholder="you@company.com" required />
              </div>

              <div>
                <label className="mb-1.5 block text-sm font-medium text-fg">
                  Password
                </label>
                <Input type="password" placeholder="At least 8 characters" required />
                <p className="mt-1 text-xs text-muted">
                  Must be 8+ characters with a number and symbol.
                </p>
              </div>

              <label className="flex items-start gap-2 text-xs text-muted">
                <input type="checkbox" className="mt-0.5 h-4 w-4 rounded border-border accent-[var(--color-accent)]" required />
                I agree to the Terms of Service and Privacy Policy
              </label>

              <Button type="submit" size="lg" disabled={loading} className="w-full">
                {loading ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" strokeWidth={1.75} />
                    Creating account...
                  </>
                ) : (
                  <>
                    Create Account
                    <ArrowRight className="h-4 w-4" strokeWidth={1.75} />
                  </>
                )}
              </Button>
            </form>
          </CardContent>
        </Card>

        <p className="mt-6 text-center text-sm text-muted">
          Already have an account?{" "}
          <Link href="/auth/login" className="font-medium text-accent hover:underline">
            Sign in
          </Link>
        </p>
      </div>
    </div>
  );
}
