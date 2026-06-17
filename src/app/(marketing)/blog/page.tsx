import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Clock, Calendar, BookOpen } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
  CardFooter,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { blogPosts as staticPosts } from "@/lib/blog-data";
import { client } from "@/sanity/client";
import { ALL_POSTS_QUERY } from "@/sanity/lib/queries";

export const metadata: Metadata = {
  title: "Blog — Tree Care Tips & Insights",
};

interface SanityPost {
  _id: string;
  title: string;
  slug: string;
  excerpt: string;
  category: string;
  readTime: string;
  author: string;
  publishedAt: string;
  mainImageUrl?: string;
  mainImageAlt?: string;
}

function formatDate(iso: string): string {
  return new Date(iso).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

export default async function BlogPage() {
  // Fetch from Sanity; fall back to static data if empty
  let sanityPosts: SanityPost[] = [];
  try {
    sanityPosts = await client.fetch(ALL_POSTS_QUERY);
  } catch {
    // Sanity unavailable — use static fallback below
  }

  const usingSanity = sanityPosts.length > 0;

  // Normalise to a single shape for rendering
  const posts = usingSanity
    ? sanityPosts.map((p) => ({
        slug: p.slug,
        title: p.title,
        excerpt: p.excerpt,
        category: p.category,
        readTime: p.readTime ?? "5 min read",
        date: formatDate(p.publishedAt),
      }))
    : staticPosts.map((p) => ({
        slug: p.slug,
        title: p.title,
        excerpt: p.excerpt,
        category: p.category,
        readTime: p.readTime,
        date: p.date,
      }));

  const featuredPost = posts[0];
  const remainingPosts = posts.slice(1);

  return (
    <div className="flex flex-col">
      {/* ─── Hero ─────────────────────────────────────────────────── */}
      <section className="bg-[#1a1a1a] py-20 lg:py-28 relative overflow-hidden">
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              "radial-gradient(ellipse 60% 70% at 80% 50%, rgba(21,128,61,0.1) 0%, transparent 70%)",
          }}
        />
        <div className="relative z-10 max-w-4xl mx-auto px-8">
          <p className="label-eyebrow text-primary mb-5">Expert Knowledge</p>
          <h1 className="font-heading font-bold text-white leading-tight mb-5"
            style={{ fontSize: "clamp(2.2rem, 5vw, 3.5rem)" }}>
            Tree Care Tips &amp; Insights
          </h1>
          <p className="text-white/50 text-lg md:text-xl leading-relaxed max-w-2xl font-body">
            Practical advice from ISA Certified Arborists on keeping your trees healthy, safe, and
            beautiful through every season.
          </p>
        </div>
      </section>

      <div className="bg-background py-16 lg:py-24">
        <div className="max-w-6xl mx-auto px-6">

          {/* ─── Featured Post ──────────────────────────────────────── */}
          {featuredPost && (
            <div className="mb-16">
              <p className="label-eyebrow text-muted-foreground mb-6">Featured Article</p>
              <Card className="overflow-hidden hover:shadow-xl transition-shadow duration-300 border-border">
                <div className="grid grid-cols-1 lg:grid-cols-5">
                  <div className="lg:col-span-2 bg-[#f7f7f7] flex items-center justify-center min-h-[200px] lg:min-h-auto p-10 lg:p-0">
                    <div className="flex flex-col items-center gap-3 text-center">
                      <div className="w-20 h-20 rounded-2xl bg-primary/10 flex items-center justify-center">
                        <BookOpen className="w-10 h-10 text-primary" />
                      </div>
                      <Badge variant="default" className="text-xs">
                        {featuredPost.category}
                      </Badge>
                    </div>
                  </div>
                  <div className="lg:col-span-3 flex flex-col p-8 lg:p-10">
                    <div className="flex items-center gap-4 text-sm text-muted-foreground font-body mb-4">
                      <span className="flex items-center gap-1.5">
                        <Calendar className="w-4 h-4" />
                        {featuredPost.date}
                      </span>
                      <span className="flex items-center gap-1.5">
                        <Clock className="w-4 h-4" />
                        {featuredPost.readTime}
                      </span>
                    </div>
                    <CardTitle className="text-2xl lg:text-3xl mb-4 leading-tight">
                      {featuredPost.title}
                    </CardTitle>
                    <p className="text-muted-foreground font-body leading-relaxed text-base flex-1 mb-8">
                      {featuredPost.excerpt}
                    </p>
                    <div>
                      <Button asChild variant="default" size="md">
                        <Link href={`/blog/${featuredPost.slug}`}>
                          Read Article
                          <ArrowRight className="w-4 h-4" />
                        </Link>
                      </Button>
                    </div>
                  </div>
                </div>
              </Card>
            </div>
          )}

          {/* ─── Remaining Posts Grid ───────────────────────────────── */}
          {remainingPosts.length > 0 && (
            <div>
              <p className="label-eyebrow text-muted-foreground mb-6">More Articles</p>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {remainingPosts.map((post) => (
                  <Card
                    key={post.slug}
                    className="flex flex-col hover:shadow-lg hover:-translate-y-1 transition-all duration-300 border-border"
                  >
                    <CardHeader className="pb-3">
                      <Badge variant="default" className="w-fit mb-2 text-xs">
                        {post.category}
                      </Badge>
                      <CardTitle className="text-lg leading-snug line-clamp-2">
                        {post.title}
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="flex-1 pb-4">
                      <CardDescription className="text-sm leading-relaxed line-clamp-3">
                        {post.excerpt}
                      </CardDescription>
                    </CardContent>
                    <CardFooter className="flex items-center justify-between pt-0 border-t border-border">
                      <div className="flex items-center gap-3 text-xs text-muted-foreground font-body">
                        <span className="flex items-center gap-1">
                          <Clock className="w-3.5 h-3.5" />
                          {post.readTime}
                        </span>
                        <span className="flex items-center gap-1">
                          <Calendar className="w-3.5 h-3.5" />
                          {post.date}
                        </span>
                      </div>
                      <Link
                        href={`/blog/${post.slug}`}
                        className="inline-flex items-center gap-1 text-primary font-semibold font-body text-sm hover:gap-2 transition-all duration-200 shrink-0"
                      >
                        Read More
                        <ArrowRight className="w-3.5 h-3.5" />
                      </Link>
                    </CardFooter>
                  </Card>
                ))}
              </div>
            </div>
          )}

          {/* ─── CTA ──────────────────────────────────────────────── */}
          <div className="mt-20 bg-[#f7f7f7] border border-border rounded-2xl p-10 text-center">
            <h2 className="font-heading font-bold text-2xl md:text-3xl text-foreground mb-3">
              Need Professional Tree Care?
            </h2>
            <p className="text-muted-foreground font-body mb-6 max-w-md mx-auto">
              Our ISA Certified Arborists are ready to assess your trees and provide a free written estimate.
            </p>
            <Button asChild variant="default" size="lg">
              <Link href="/contact">Schedule a Free Estimate</Link>
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
