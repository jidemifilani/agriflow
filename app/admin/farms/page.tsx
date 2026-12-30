import Link from "next/link";
import Image from "next/image";
import { ExternalLink, Star, BadgeCheck, Leaf, Plus } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { farms } from "@/lib/data-extended";

export const metadata = { title: "Admin · Farms" };

export default function AdminFarms() {
  return (
    <div className="p-6 lg:p-8">
      <div className="mb-6 flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-fg">Farms</h1>
          <p className="mt-1 text-sm text-muted">
            {farms.length} partner farms · {farms.filter((f) => f.verified).length} verified.
          </p>
        </div>
        <Button size="sm">
          <Plus className="h-4 w-4" strokeWidth={1.75} />
          Onboard Farm
        </Button>
      </div>

      <Card className="overflow-hidden p-0">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-border text-left text-muted">
                <th className="px-5 py-3.5 font-medium">Farm</th>
                <th className="px-5 py-3.5 font-medium">Location</th>
                <th className="px-5 py-3.5 font-medium">Size</th>
                <th className="px-5 py-3.5 font-medium">Status</th>
                <th className="px-5 py-3.5 font-medium text-right">Rating</th>
                <th className="px-5 py-3.5 font-medium text-right"></th>
              </tr>
            </thead>
            <tbody>
              {farms.map((f) => (
                <tr
                  key={f.id}
                  className="border-b border-border last:border-0 transition-colors hover:bg-glass-hover"
                >
                  <td className="px-5 py-3">
                    <div className="flex items-center gap-3">
                      <div className="relative h-10 w-10 shrink-0 overflow-hidden rounded-[var(--radius-md)]">
                        <Image src={f.image} alt={f.name} fill sizes="40px" className="object-cover" />
                      </div>
                      <div>
                        <p className="font-medium text-fg">{f.name}</p>
                        <p className="text-xs text-muted">{f.owner}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-5 py-3 text-fg-secondary">
                    {f.location}, {f.state}
                  </td>
                  <td className="px-5 py-3 text-muted">{f.size}</td>
                  <td className="px-5 py-3">
                    <div className="flex flex-wrap gap-1">
                      {f.verified && (
                        <Badge variant="info" className="text-[10px]">
                          <BadgeCheck className="h-3 w-3" strokeWidth={1.75} />
                          Verified
                        </Badge>
                      )}
                      {f.organic && (
                        <Badge variant="success" className="text-[10px]">
                          <Leaf className="h-3 w-3" strokeWidth={1.75} />
                          Organic
                        </Badge>
                      )}
                    </div>
                  </td>
                  <td className="px-5 py-3">
                    <div className="flex items-center justify-end gap-1">
                      <Star className="h-3.5 w-3.5 fill-warning text-warning" strokeWidth={1.75} />
                      <span className="font-medium text-fg">{f.rating}</span>
                    </div>
                  </td>
                  <td className="px-5 py-3 text-right">
                    <Button variant="ghost" size="icon" className="h-8 w-8" asChild aria-label="View farm">
                      <Link href={`/farms/${f.id}`} target="_blank">
                        <ExternalLink className="h-4 w-4" strokeWidth={1.75} />
                      </Link>
                    </Button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
}
