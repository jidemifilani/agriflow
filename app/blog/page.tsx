import Link from "next/link";
import Image from "next/image";
import { Calendar, Clock, ArrowRight } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { blogPosts } from "@/lib/data-extended";

export const metadata = {
  title: "Blog & Insights",
  description:
    "Expert insights on agriculture, processing, technology, and the future of farming in Nigeria.",
};

export default function BlogPage() {
  const [featured, ...rest] = blogPosts;

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="mb-8">
        <Badge className="mb-3">Insights</Badge>
        <h1 className="text-3xl font-bold tracking-tight text-fg sm:text-4xl">
          Blog & Insights
        </h1>
        <p className="mt-2 text-fg-secondary">
          Expert perspectives on agriculture, technology, and the future of food.
        </p>
      </div>

      {/* Featured */}
      {featured && (
        <Link href={`/blog/${featured.slug}`}>
          <Card holo className="group mb-10 overflow-hidden transition-transform duration-200 hover:-translate-y-1">
            <CardContent>
              <div className="grid grid-cols-1 gap-6 lg:grid-cols-2 lg:items-center">
                <div className="relative h-56 overflow-hidden rounded-[var(--radius-lg)] lg:h-72">
                  <Image
                    src={featured.image}
                    alt={featured.title}
                    fill
                    priority
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div>
                  <Badge variant="default" className="mb-3">
                    {featured.category}
                  </Badge>
                  <h2 className="text-2xl font-bold text-fg group-hover:text-accent transition-colors sm:text-3xl">
                    {featured.title}
                  </h2>
                  <p className="mt-3 text-fg-secondary leading-relaxed">
                    {featured.excerpt}
                  </p>
                  <div className="mt-4 flex items-center gap-4 text-xs text-muted">
                    <span className="flex items-center gap-1">
                      <Calendar className="h-3.5 w-3.5" strokeWidth={1.75} />
                      {featured.date}
                    </span>
                    <span className="flex items-center gap-1">
                      <Clock className="h-3.5 w-3.5" strokeWidth={1.75} />
                      {featured.readTime}
                    </span>
                    <span>by {featured.author}</span>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </Link>
      )}

      {/* Grid */}
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {rest.map((post) => (
          <Link key={post.slug} href={`/blog/${post.slug}`}>
            <Card className="group h-full overflow-hidden transition-transform duration-200 hover:-translate-y-1">
              <CardContent>
                <div className="relative -mx-6 -mt-6 mb-4 h-44 overflow-hidden">
                  <Image
                    src={post.image}
                    alt={post.title}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-surface-raised/60 to-transparent" />
                </div>
                <Badge variant="muted" className="text-[10px]">
                  {post.category}
                </Badge>
                <h3 className="mt-2 font-semibold text-fg group-hover:text-accent transition-colors line-clamp-2">
                  {post.title}
                </h3>
                <p className="mt-2 text-sm text-muted line-clamp-2 leading-relaxed">
                  {post.excerpt}
                </p>
                <div className="mt-4 flex items-center justify-between text-xs text-muted">
                  <span className="flex items-center gap-1">
                    <Clock className="h-3 w-3" strokeWidth={1.75} />
                    {post.readTime}
                  </span>
                  <ArrowRight className="h-4 w-4 group-hover:text-accent group-hover:translate-x-0.5 transition-all" strokeWidth={1.75} />
                </div>
              </CardContent>
            </Card>
          </Link>
        ))}
      </div>
    </div>
  );
}
