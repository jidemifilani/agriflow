import { Skeleton } from "@/components/ui/skeleton";
import { Card, CardContent } from "@/components/ui/card";

export default function ProductsLoading() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="mb-8">
        <Skeleton className="h-6 w-20" />
        <Skeleton className="mt-3 h-10 w-64" />
        <Skeleton className="mt-2 h-5 w-80" />
      </div>
      <div className="mb-8 flex gap-4">
        <Skeleton className="h-11 w-80" />
        <Skeleton className="ml-auto h-9 w-40" />
      </div>
      <div className="mb-8 flex flex-wrap gap-2">
        {Array.from({ length: 7 }).map((_, i) => (
          <Skeleton key={i} className="h-9 w-28 rounded-[var(--radius-full)]" />
        ))}
      </div>
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {Array.from({ length: 8 }).map((_, i) => (
          <Card key={i} className="overflow-hidden">
            <CardContent>
              <Skeleton className="-mx-6 -mt-6 mb-4 h-40 rounded-none" />
              <Skeleton className="h-4 w-20" />
              <Skeleton className="mt-2 h-5 w-32" />
              <Skeleton className="mt-2 h-4 w-full" />
              <Skeleton className="mt-3 h-6 w-24" />
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
