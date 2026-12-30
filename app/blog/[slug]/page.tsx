import { notFound } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { ArrowLeft, Calendar, Clock, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { blogPosts } from "@/lib/data-extended";

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return blogPosts.map((p) => ({ slug: p.slug }));
}

export default async function BlogPostPage({ params }: Props) {
  const { slug } = await params;
  const post = blogPosts.find((p) => p.slug === slug);
  if (!post) notFound();

  const related = blogPosts.filter((p) => p.slug !== slug).slice(0, 3);

  return (
    <article className="mx-auto max-w-3xl px-4 py-10 sm:px-6 lg:px-8">
      <Button variant="ghost" size="sm" asChild className="mb-6">
        <Link href="/blog">
          <ArrowLeft className="h-4 w-4" strokeWidth={1.75} />
          Back to Blog
        </Link>
      </Button>

      <Badge variant="default" className="mb-4">
        {post.category}
      </Badge>
      <h1 className="text-3xl font-bold tracking-tight text-fg sm:text-4xl">
        {post.title}
      </h1>
      <div className="mt-4 flex flex-wrap items-center gap-4 text-sm text-muted">
        <span className="flex items-center gap-1.5">
          <Calendar className="h-4 w-4" strokeWidth={1.75} />
          {post.date}
        </span>
        <span className="flex items-center gap-1.5">
          <Clock className="h-4 w-4" strokeWidth={1.75} />
          {post.readTime}
        </span>
        <span>by {post.author}</span>
      </div>

      <div className="relative mt-8 h-64 overflow-hidden rounded-[var(--radius-xl)] sm:h-96">
        <Image
          src={post.image}
          alt={post.title}
          fill
          priority
          sizes="(max-width: 768px) 100vw, 768px"
          className="object-cover"
        />
      </div>

      <div className="mt-8 flex flex-col gap-4 text-fg-secondary leading-relaxed">
        {post.content.split("\n\n").map((para, i) => {
          if (para.startsWith("**") && para.endsWith("**")) {
            return (
              <h2 key={i} className="mt-4 text-xl font-bold text-fg">
                {para.replace(/\*\*/g, "")}
              </h2>
            );
          }
          if (/^\d\.\s/.test(para) || para.startsWith("- ")) {
            return (
              <p key={i} className="whitespace-pre-line pl-2">
                {para}
              </p>
            );
          }
          return (
            <p key={i} className="whitespace-pre-line">
              {para.replace(/\*\*(.*?)\*\*/g, "$1")}
            </p>
          );
        })}
      </div>

      {/* Related */}
      <div className="mt-16 border-t border-border pt-10">
        <h2 className="text-xl font-bold text-fg">Related Articles</h2>
        <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-3">
          {related.map((item) => (
            <Link key={item.slug} href={`/blog/${item.slug}`}>
              <Card className="group h-full transition-transform duration-200 hover:-translate-y-1">
                <CardContent>
                  <Badge variant="muted" className="text-[10px]">
                    {item.category}
                  </Badge>
                  <h3 className="mt-2 text-sm font-semibold text-fg group-hover:text-accent transition-colors line-clamp-2">
                    {item.title}
                  </h3>
                  <div className="mt-3 flex items-center text-xs text-muted">
                    <Clock className="mr-1 h-3 w-3" strokeWidth={1.75} />
                    {item.readTime}
                    <ArrowRight className="ml-auto h-4 w-4 group-hover:text-accent transition-colors" strokeWidth={1.75} />
                  </div>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>
      </div>
    </article>
  );
}
