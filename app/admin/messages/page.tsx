import { Mail, Building2, Clock, CircleDot } from "lucide-react";
import { Badge, type BadgeProps } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";

export const metadata = { title: "Admin · Messages" };

// Demo inbox. In production these come from the contact-form submissions table.
const messages: {
  id: string;
  name: string;
  email: string;
  company: string;
  subject: string;
  category: string;
  preview: string;
  time: string;
  unread: boolean;
}[] = [
  {
    id: "m1",
    name: "Olumide Fashola",
    email: "o.fashola@dangote.example",
    company: "Dangote Foods",
    subject: "Bulk maize supply — 2,000 tons/month",
    category: "partnership",
    preview:
      "We're looking for a reliable supplier of yellow maize for our new feed mill in Ogun. Can we schedule a call to discuss volumes and pricing?",
    time: "10 min ago",
    unread: true,
  },
  {
    id: "m2",
    name: "Sarah Okafor",
    email: "sarah@freshmart.example",
    company: "FreshMart Supermarkets",
    subject: "Cold storage capacity for Q1",
    category: "processing",
    preview:
      "Do you have cold storage availability in the Jos facility for about 200 tons of tomatoes starting January?",
    time: "2 hours ago",
    unread: true,
  },
  {
    id: "m3",
    name: "Ibrahim Yusuf",
    email: "ibrahim.y@gmail.example",
    company: "",
    subject: "How do I register my farm?",
    category: "general",
    preview:
      "I run a 50-hectare rice farm in Kebbi and would like to list on AgriFlow. What's the verification process?",
    time: "Yesterday",
    unread: false,
  },
  {
    id: "m4",
    name: "Chinelo Adichie",
    email: "chinelo@goldenfoods.example",
    company: "Golden Foods International",
    subject: "Export documentation for brown rice",
    category: "support",
    preview:
      "Following up on our order ORD-2026-003 — we need the phytosanitary certificate and NAFDAC docs for the EU shipment.",
    time: "2 days ago",
    unread: false,
  },
];

const categoryVariant: Record<string, BadgeProps["variant"]> = {
  partnership: "default",
  processing: "info",
  general: "muted",
  support: "warning",
  products: "success",
};

export default function AdminMessages() {
  const unread = messages.filter((m) => m.unread).length;

  return (
    <div className="p-6 lg:p-8">
      <div className="mb-6 flex items-center gap-3">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-fg">Messages</h1>
          <p className="mt-1 text-sm text-muted">
            {messages.length} inquiries · {unread} unread.
          </p>
        </div>
        {unread > 0 && <Badge variant="danger">{unread} new</Badge>}
      </div>

      <div className="flex flex-col gap-3">
        {messages.map((m) => (
          <Card
            key={m.id}
            className={m.unread ? "border-accent/30 bg-accent/[0.02]" : ""}
          >
            <CardContent className="flex items-start gap-4">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-accent/10 text-xs font-bold text-accent">
                {m.name.split(" ").map((n) => n[0]).join("")}
              </div>
              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="text-sm font-semibold text-fg">{m.name}</span>
                  {m.unread && <CircleDot className="h-3 w-3 text-accent" strokeWidth={2} />}
                  <Badge variant={categoryVariant[m.category] ?? "muted"} className="text-[10px] capitalize">
                    {m.category}
                  </Badge>
                </div>
                <div className="mt-0.5 flex flex-wrap items-center gap-x-3 gap-y-0.5 text-xs text-muted">
                  <span className="flex items-center gap-1">
                    <Mail className="h-3 w-3" strokeWidth={1.75} />
                    {m.email}
                  </span>
                  {m.company && (
                    <span className="flex items-center gap-1">
                      <Building2 className="h-3 w-3" strokeWidth={1.75} />
                      {m.company}
                    </span>
                  )}
                </div>
                <p className="mt-2 text-sm font-medium text-fg">{m.subject}</p>
                <p className="mt-1 text-sm text-muted line-clamp-2">{m.preview}</p>
              </div>
              <span className="flex shrink-0 items-center gap-1 text-xs text-muted">
                <Clock className="h-3 w-3" strokeWidth={1.75} />
                {m.time}
              </span>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
