"use client";

import { useState } from "react";
import { toast } from "sonner";
import { User, Bell, Shield, CreditCard, Building2, Save } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { cn } from "@/lib/utils";

const tabs = [
  { id: "profile", label: "Profile", icon: User },
  { id: "notifications", label: "Notifications", icon: Bell },
  { id: "security", label: "Security", icon: Shield },
  { id: "billing", label: "Billing", icon: CreditCard },
] as const;

function Toggle({ label, desc, defaultOn }: { label: string; desc: string; defaultOn?: boolean }) {
  const [on, setOn] = useState(defaultOn ?? false);
  return (
    <div className="flex items-center justify-between py-3">
      <div>
        <p className="text-sm font-medium text-fg">{label}</p>
        <p className="text-xs text-muted">{desc}</p>
      </div>
      <button
        onClick={() => setOn(!on)}
        className={cn(
          "relative h-6 w-11 shrink-0 rounded-full transition-colors cursor-pointer",
          on ? "bg-accent" : "bg-border"
        )}
        role="switch"
        aria-checked={on}
        aria-label={label}
      >
        <span
          className={cn(
            "absolute top-0.5 h-5 w-5 rounded-full bg-white transition-transform",
            on ? "translate-x-5" : "translate-x-0.5"
          )}
        />
      </button>
    </div>
  );
}

export default function SettingsPage() {
  const [activeTab, setActiveTab] = useState<string>("profile");

  function handleSave() {
    toast.success("Settings saved successfully");
  }

  return (
    <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="mb-8">
        <Badge className="mb-3">Account</Badge>
        <h1 className="text-3xl font-bold tracking-tight text-fg sm:text-4xl">
          Settings
        </h1>
        <p className="mt-2 text-fg-secondary">
          Manage your account preferences and configuration.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-4">
        {/* Sidebar */}
        <nav className="flex gap-2 overflow-x-auto lg:flex-col lg:overflow-visible">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={cn(
                "flex shrink-0 items-center gap-2.5 rounded-[var(--radius-lg)] px-4 py-2.5 text-sm font-medium transition-all cursor-pointer lg:w-full",
                activeTab === tab.id
                  ? "bg-accent/10 text-accent"
                  : "text-muted hover:bg-glass-hover hover:text-fg"
              )}
            >
              <tab.icon className="h-4 w-4" strokeWidth={1.75} />
              {tab.label}
            </button>
          ))}
        </nav>

        {/* Content */}
        <div className="lg:col-span-3">
          {activeTab === "profile" && (
            <Card>
              <CardHeader>
                <CardTitle>Profile Information</CardTitle>
              </CardHeader>
              <CardContent className="flex flex-col gap-5">
                <div className="flex items-center gap-4">
                  <div className="flex h-16 w-16 items-center justify-center rounded-full bg-accent/10 text-xl font-bold text-accent">
                    AF
                  </div>
                  <Button variant="secondary" size="sm">
                    Change Photo
                  </Button>
                </div>
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label className="mb-1.5 block text-sm font-medium text-fg">
                      Full Name
                    </label>
                    <Input defaultValue="Adaeze Okonkwo" />
                  </div>
                  <div>
                    <label className="mb-1.5 block text-sm font-medium text-fg">
                      Email
                    </label>
                    <Input type="email" defaultValue="adaeze@agriflow.com" />
                  </div>
                  <div>
                    <label className="mb-1.5 block text-sm font-medium text-fg">
                      Phone
                    </label>
                    <Input defaultValue="+234 800 123 4567" />
                  </div>
                  <div>
                    <label className="mb-1.5 flex items-center gap-1.5 text-sm font-medium text-fg">
                      <Building2 className="h-3.5 w-3.5" strokeWidth={1.75} />
                      Company
                    </label>
                    <Input defaultValue="Greenfield Cooperative" />
                  </div>
                </div>
                <div>
                  <label className="mb-1.5 block text-sm font-medium text-fg">
                    Bio
                  </label>
                  <Textarea defaultValue="Agricultural supply chain professional with 15 years of experience." />
                </div>
                <Button onClick={handleSave} className="self-start">
                  <Save className="h-4 w-4" strokeWidth={1.75} />
                  Save Changes
                </Button>
              </CardContent>
            </Card>
          )}

          {activeTab === "notifications" && (
            <Card>
              <CardHeader>
                <CardTitle>Notification Preferences</CardTitle>
              </CardHeader>
              <CardContent className="divide-y divide-border">
                <Toggle label="Order Updates" desc="New orders, status changes, and deliveries" defaultOn />
                <Toggle label="Stock Alerts" desc="Low stock and out-of-stock warnings" defaultOn />
                <Toggle label="Quality Reports" desc="Lab results and certification updates" defaultOn />
                <Toggle label="Price Alerts" desc="Market price movements for your products" />
                <Toggle label="Weekly Digest" desc="Summary of activity every Monday" defaultOn />
                <Toggle label="Marketing Emails" desc="Product news and promotional offers" />
              </CardContent>
            </Card>
          )}

          {activeTab === "security" && (
            <Card>
              <CardHeader>
                <CardTitle>Security Settings</CardTitle>
              </CardHeader>
              <CardContent className="flex flex-col gap-5">
                <div>
                  <label className="mb-1.5 block text-sm font-medium text-fg">
                    Current Password
                  </label>
                  <Input type="password" placeholder="••••••••" />
                </div>
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label className="mb-1.5 block text-sm font-medium text-fg">
                      New Password
                    </label>
                    <Input type="password" placeholder="••••••••" />
                  </div>
                  <div>
                    <label className="mb-1.5 block text-sm font-medium text-fg">
                      Confirm Password
                    </label>
                    <Input type="password" placeholder="••••••••" />
                  </div>
                </div>
                <div className="border-t border-border pt-4">
                  <Toggle label="Two-Factor Authentication" desc="Add an extra layer of security to your account" defaultOn />
                  <Toggle label="Login Alerts" desc="Get notified of new sign-ins" defaultOn />
                </div>
                <Button onClick={handleSave} className="self-start">
                  <Save className="h-4 w-4" strokeWidth={1.75} />
                  Update Security
                </Button>
              </CardContent>
            </Card>
          )}

          {activeTab === "billing" && (
            <Card>
              <CardHeader>
                <CardTitle>Billing & Subscription</CardTitle>
              </CardHeader>
              <CardContent className="flex flex-col gap-5">
                <div className="rounded-[var(--radius-lg)] border border-accent/30 bg-accent/5 p-5">
                  <div className="flex items-center justify-between">
                    <div>
                      <Badge variant="default">Professional Plan</Badge>
                      <p className="mt-2 text-2xl font-bold text-fg">
                        ₦25,000<span className="text-sm font-normal text-muted">/month</span>
                      </p>
                    </div>
                    <Button variant="secondary" size="sm">
                      Change Plan
                    </Button>
                  </div>
                  <p className="mt-3 text-xs text-muted">
                    Next billing date: December 19, 2026
                  </p>
                </div>
                <div>
                  <h4 className="text-sm font-medium text-fg">Payment Method</h4>
                  <div className="mt-2 flex items-center gap-3 rounded-[var(--radius-lg)] border border-border p-4">
                    <CreditCard className="h-6 w-6 text-accent" strokeWidth={1.75} />
                    <div className="flex-1">
                      <p className="text-sm text-fg">•••• •••• •••• 4242</p>
                      <p className="text-xs text-muted">Expires 08/28</p>
                    </div>
                    <Button variant="ghost" size="sm">
                      Edit
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </div>
  );
}
