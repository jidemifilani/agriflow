"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { toast } from "sonner";
import {
  Mail,
  Phone,
  MapPin,
  Clock,
  Send,
  Loader2,
  CheckCircle2,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent } from "@/components/ui/card";
import { contactSchema, type ContactFormData } from "@/lib/validation/contact";

const contactInfo = [
  {
    icon: Mail,
    label: "Email",
    value: "hello@agriflow.com",
    detail: "We reply within 24 hours",
  },
  {
    icon: Phone,
    label: "Phone",
    value: "+234 800 123 4567",
    detail: "Mon–Fri, 8am–6pm WAT",
  },
  {
    icon: MapPin,
    label: "Office",
    value: "Victoria Island, Lagos",
    detail: "15 Adeola Odeku Street",
  },
  {
    icon: Clock,
    label: "Business Hours",
    value: "Mon–Fri, 8am–6pm",
    detail: "Weekend support via email",
  },
] as const;

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
  } = useForm<ContactFormData>({
    resolver: zodResolver(contactSchema),
    defaultValues: {
      subject: "general",
    },
  });

  async function onSubmit(data: ContactFormData) {
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      if (!res.ok) {
        const err = await res.json();
        throw new Error(err.message ?? "Something went wrong");
      }

      setSubmitted(true);
      toast.success("Message sent! We'll get back to you within 24 hours.");
      reset();
    } catch (e) {
      toast.error(e instanceof Error ? e.message : "Failed to send message");
    }
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="mb-10">
        <Badge className="mb-3">Contact</Badge>
        <h1 className="text-3xl font-bold tracking-tight text-fg sm:text-4xl">
          Get in Touch
        </h1>
        <p className="mt-2 text-fg-secondary">
          Have questions about our products or services? We&apos;d love to hear
          from you.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-10 lg:grid-cols-3">
        {/* Contact Info */}
        <div className="flex flex-col gap-4 lg:col-span-1">
          {contactInfo.map((info) => (
            <Card key={info.label}>
              <CardContent className="flex items-start gap-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[var(--radius-lg)] bg-accent/10">
                  <info.icon
                    className="h-5 w-5 text-accent"
                    strokeWidth={1.75}
                  />
                </div>
                <div>
                  <p className="text-sm font-medium text-fg">{info.label}</p>
                  <p className="text-sm text-fg-secondary">{info.value}</p>
                  <p className="text-xs text-muted">{info.detail}</p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Form */}
        <Card className="lg:col-span-2 p-8">
          <CardContent>
            {submitted ? (
              <div className="flex flex-col items-center justify-center py-12 text-center">
                <div className="flex h-16 w-16 items-center justify-center rounded-full bg-success/10">
                  <CheckCircle2
                    className="h-8 w-8 text-success"
                    strokeWidth={1.75}
                  />
                </div>
                <h3 className="mt-4 text-xl font-bold text-fg">
                  Message Sent!
                </h3>
                <p className="mt-2 text-sm text-muted">
                  Thank you for reaching out. Our team will respond within 24
                  hours.
                </p>
                <Button
                  variant="secondary"
                  className="mt-6"
                  onClick={() => setSubmitted(false)}
                >
                  Send Another Message
                </Button>
              </div>
            ) : (
              <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-5">
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div>
                    <label className="mb-1.5 block text-sm font-medium text-fg">
                      Full Name *
                    </label>
                    <Input
                      placeholder="Your name"
                      error={errors.name?.message}
                      {...register("name")}
                    />
                  </div>
                  <div>
                    <label className="mb-1.5 block text-sm font-medium text-fg">
                      Email *
                    </label>
                    <Input
                      type="email"
                      placeholder="you@company.com"
                      error={errors.email?.message}
                      {...register("email")}
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div>
                    <label className="mb-1.5 block text-sm font-medium text-fg">
                      Company
                    </label>
                    <Input
                      placeholder="Your company (optional)"
                      {...register("company")}
                    />
                  </div>
                  <div>
                    <label className="mb-1.5 block text-sm font-medium text-fg">
                      Subject *
                    </label>
                    <select
                      {...register("subject")}
                      className="h-11 w-full rounded-[var(--radius-lg)] border border-border bg-surface-raised px-4 text-sm text-fg focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/20"
                    >
                      <option value="general">General Inquiry</option>
                      <option value="products">Product Inquiry</option>
                      <option value="processing">Processing Services</option>
                      <option value="partnership">Partnership</option>
                      <option value="support">Support</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="mb-1.5 block text-sm font-medium text-fg">
                    Message *
                  </label>
                  <Textarea
                    placeholder="Tell us how we can help..."
                    error={errors.message?.message}
                    {...register("message")}
                  />
                </div>

                <Button
                  type="submit"
                  size="lg"
                  disabled={isSubmitting}
                  className="self-start"
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" strokeWidth={1.75} />
                      Sending...
                    </>
                  ) : (
                    <>
                      <Send className="h-4 w-4" strokeWidth={1.75} />
                      Send Message
                    </>
                  )}
                </Button>
              </form>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
