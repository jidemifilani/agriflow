import {
  Sprout,
  Target,
  Eye,
  Heart,
  Users,
  Globe,
  Award,
  TrendingUp,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { StatCard } from "@/components/ui/stat-card";

export const metadata = {
  title: "About Us",
  description:
    "AgriFlow connects farms with processors — learn about our mission, team, and impact on Nigerian agriculture.",
};

const values = [
  {
    icon: Target,
    title: "Transparency",
    description:
      "Every product is traceable from farm to processor. No middleman markups, no hidden fees.",
  },
  {
    icon: Heart,
    title: "Farmer First",
    description:
      "We ensure smallholder farmers receive fair prices and timely payments for their produce.",
  },
  {
    icon: Award,
    title: "Quality",
    description:
      "ISO-certified laboratories test every batch for safety, nutrition, and export readiness.",
  },
  {
    icon: Globe,
    title: "Sustainability",
    description:
      "We promote climate-smart agriculture and reduce post-harvest losses through efficient processing.",
  },
] as const;

const milestones = [
  { year: "2020", event: "Founded in Lagos with 12 partner farms" },
  { year: "2021", event: "First cold storage facility opened in Jos" },
  { year: "2022", event: "Expanded to 150 farms across 8 states" },
  { year: "2023", event: "ISO 17025 lab accreditation achieved" },
  { year: "2024", event: "Processed 50,000+ tons of farm produce" },
  { year: "2025", event: "AI-powered quality grading system launched" },
  { year: "2026", event: "500+ partner farms, 15 processing centers, 36 states covered" },
] as const;

const team = [
  {
    name: "Adaeze Okonkwo",
    role: "CEO & Co-Founder",
    bio: "Former Agribusiness Director at a Big 4 firm. 15 years in agricultural supply chain.",
  },
  {
    name: "Ibrahim Musa",
    role: "CTO",
    bio: "Built logistics platforms for three African countries. MSc Agricultural Engineering.",
  },
  {
    name: "Funke Adeyemi",
    role: "VP Operations",
    bio: "Led cold-chain operations at a multinational FMCG company across West Africa.",
  },
  {
    name: "Chidi Nnamdi",
    role: "Head of Quality",
    bio: "PhD Food Science. Established laboratory standards for export compliance programs.",
  },
] as const;

export default function AboutPage() {
  return (
    <div className="flex flex-col">
      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 layer-holo opacity-30" />
        <div className="relative mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
          <div className="max-w-3xl">
            <Badge className="mb-4">About AgriFlow</Badge>
            <h1 className="text-3xl font-bold tracking-tight text-fg sm:text-4xl lg:text-5xl">
              Building Africa&apos;s Most Trusted{" "}
              <span className="text-accent">Agricultural Marketplace</span>
            </h1>
            <p className="mt-6 text-lg leading-relaxed text-fg-secondary">
              AgriFlow was born from a simple observation: Nigerian farmers grow
              world-class produce, but post-harvest losses destroy 40% of it
              before it reaches a processor. We&apos;re changing that — one
              connected farm at a time.
            </p>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="mx-auto -mt-4 w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <StatCard icon={Sprout} label="Partner Farms" value="500+" />
          <StatCard icon={Users} label="Team Members" value="120+" />
          <StatCard icon={TrendingUp} label="Tons Processed" value="250K+" />
          <StatCard icon={Globe} label="States Covered" value="36" />
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
          <Card holo className="p-8">
            <CardContent>
              <div className="flex h-12 w-12 items-center justify-center rounded-[var(--radius-lg)] bg-accent/10">
                <Target className="h-6 w-6 text-accent" strokeWidth={1.75} />
              </div>
              <h2 className="mt-5 text-2xl font-bold text-fg">Our Mission</h2>
              <p className="mt-3 text-fg-secondary leading-relaxed">
                To eliminate post-harvest losses and connect every Nigerian farm
                to industrial-scale processing, ensuring fair prices for farmers
                and reliable supply for processors.
              </p>
            </CardContent>
          </Card>
          <Card holo className="p-8">
            <CardContent>
              <div className="flex h-12 w-12 items-center justify-center rounded-[var(--radius-lg)] bg-accent/10">
                <Eye className="h-6 w-6 text-accent" strokeWidth={1.75} />
              </div>
              <h2 className="mt-5 text-2xl font-bold text-fg">Our Vision</h2>
              <p className="mt-3 text-fg-secondary leading-relaxed">
                A continent where every kilogram of produce finds its highest
                value use — zero waste, full traceability, and prosperity for
                the people who grow our food.
              </p>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Values */}
      <section className="bg-surface-raised/50 py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <Badge className="mb-4">Our Values</Badge>
            <h2 className="text-3xl font-bold tracking-tight text-fg">
              What Drives Us
            </h2>
          </div>
          <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {values.map((v) => (
              <Card key={v.title}>
                <CardContent>
                  <v.icon className="h-6 w-6 text-accent" strokeWidth={1.75} />
                  <h3 className="mt-4 text-base font-semibold text-fg">
                    {v.title}
                  </h3>
                  <p className="mt-2 text-sm text-muted leading-relaxed">
                    {v.description}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="text-center">
          <Badge className="mb-4">Our Journey</Badge>
          <h2 className="text-3xl font-bold tracking-tight text-fg">
            Milestones
          </h2>
        </div>
        <div className="relative mt-12 ml-4 border-l-2 border-border pl-8 sm:ml-0 sm:pl-0">
          <div className="flex flex-col gap-10 sm:gap-8">
            {milestones.map((m, i) => (
              <div key={m.year} className="relative flex items-start gap-6 sm:gap-8">
                <div className="absolute -left-[41px] flex h-5 w-5 items-center justify-center rounded-full border-2 border-accent bg-surface sm:static sm:shrink-0">
                  <span className="h-2 w-2 rounded-full bg-accent" />
                </div>
                <div className="sm:w-20 sm:shrink-0 sm:text-right">
                  <span className="text-sm font-bold text-accent">
                    {m.year}
                  </span>
                </div>
                <p className="text-sm text-fg-secondary">{m.event}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="bg-surface-raised/50 py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <Badge className="mb-4">Leadership</Badge>
            <h2 className="text-3xl font-bold tracking-tight text-fg">
              Meet the Team
            </h2>
          </div>
          <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {team.map((member) => (
              <Card key={member.name} holo>
                <CardContent>
                  <div className="flex h-16 w-16 items-center justify-center rounded-full bg-accent/10 text-xl font-bold text-accent">
                    {member.name.split(" ").map((n) => n[0]).join("")}
                  </div>
                  <h3 className="mt-4 text-base font-semibold text-fg">
                    {member.name}
                  </h3>
                  <p className="text-sm text-accent">{member.role}</p>
                  <p className="mt-2 text-sm text-muted leading-relaxed">
                    {member.bio}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
