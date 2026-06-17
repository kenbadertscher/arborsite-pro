import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { ArrowLeft, Clock, Calendar, User, ArrowRight } from "lucide-react";
import { PortableText } from "@portabletext/react";
import { Button } from "@/components/ui/button";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { blogPosts as staticPosts } from "@/lib/blog-data";
import { client } from "@/sanity/client";
import { POST_BY_SLUG_QUERY, ALL_SLUGS_QUERY, ALL_POSTS_QUERY } from "@/sanity/lib/queries";

interface Props {
  params: Promise<{ slug: string }>;
}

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
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  body?: any[];
}

function formatDate(iso: string): string {
  return new Date(iso).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

export async function generateStaticParams() {
  // Combine Sanity slugs + static slugs
  const sanitySlugResults: { slug: string }[] = await client
    .fetch(ALL_SLUGS_QUERY)
    .catch(() => []);
  const staticSlugResults = staticPosts.map((p) => ({ slug: p.slug }));
  const all = [...sanitySlugResults, ...staticSlugResults];
  // Deduplicate
  const seen = new Set<string>();
  return all.filter((s) => {
    if (seen.has(s.slug)) return false;
    seen.add(s.slug);
    return true;
  });
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  // Try Sanity first
  const sanityPost: SanityPost | null = await client
    .fetch(POST_BY_SLUG_QUERY, { slug })
    .catch(() => null);
  if (sanityPost) {
    return { title: sanityPost.title, description: sanityPost.excerpt };
  }
  // Fall back to static
  const post = staticPosts.find((p) => p.slug === slug);
  if (!post) return { title: "Post Not Found" };
  return { title: post.title, description: post.excerpt };
}

/** Placeholder body for static posts */
function getPlaceholderContent(slug: string): string[] {
  const content: Record<string, string[]> = {
    "when-to-trim-your-oak-tree-seasonal-guide": [
      "Oak trees are especially vulnerable to oak wilt (Bretziella fagacearum), a fungal disease spread by sap beetles that are attracted to fresh pruning wounds. The beetles are most active from April through July, making late spring and early summer the absolute worst time to cut an oak. If you must prune during this window due to a safety hazard, immediately seal all cuts with pruning paint or latex-based wound dressing to block beetle access.",
      "The safest window for routine oak trimming is late winter — roughly January through early March on the South Shore — when the tree is fully dormant and beetle populations are inactive. A secondary opportunity opens in late fall after the first hard frost. During these windows, your arborist can safely remove deadwood, crossed branches, water sprouts, and co-dominant leaders without significantly elevating disease risk.",
      "Beyond disease timing, the age and species of your oak matters. Young oaks benefit from structural pruning every three to five years to establish a strong central leader. Mature oaks generally need only the removal of deadwood and hazardous limbs — aggressive thinning of a healthy mature canopy is rarely warranted and can stress the tree. Always consult an ISA Certified Arborist before any significant work on an established oak.",
    ],
    "signs-your-tree-needs-emergency-removal": [
      "Some tree problems give you months to schedule a solution. Others demand action this week. The most urgent red flag is a significant lean that has developed suddenly — a tree that leans gradually over years typically has compensated with strong root growth on the tension side, but a sudden lean after a storm or heavy rain indicates root failure or trunk fracture. Combined with soil heaving at the base, this warrants an immediate call to a certified arborist.",
      "Large dead branches in the crown — known as 'widow-makers' — are a serious hazard because they can fall without warning, especially after wind events. If you see hanging or partially detached limbs larger than a few inches in diameter anywhere above a structure, walkway, or area where people congregate, treat it as an emergency. Similarly, any tree with a main trunk crack, split, or cavity that extends more than one-third of the trunk's diameter needs professional evaluation right away.",
      "Fungal growth at the base of a tree, especially large shelf-like conk formations, is a reliable indicator of advanced internal decay. Root rot fungi break down the structural wood that keeps the tree anchored, and by the time visible mushrooms appear the internal decay is often extensive. A tree showing these signs near your home or car should be assessed promptly — in some cases removal is the only safe option.",
    ],
    "how-deep-root-fertilization-saves-stressed-trees": [
      "Most urban and suburban properties have soils that have been graded, compacted, and stripped of the organic matter that trees evolved to depend on. Surface applications of granular fertilizer help somewhat, but in compacted soils the nutrients struggle to reach the root zone where they're needed. Deep root fertilization solves this by injecting a liquid fertilizer blend directly into the soil at a depth of 8–12 inches, below the compacted surface layer and right where feeder roots are active.",
      "The injection process uses a soil probe connected to a pump. The probe is inserted at multiple points within and slightly beyond the tree's drip line — the outermost reach of the canopy, which roughly corresponds to the extent of the root system. The pressure used also helps fracture compacted soil layers, improving both drainage and root penetration as a secondary benefit. Most treatments take 30–60 minutes for a mature shade tree.",
      "Trees showing signs of decline — sparse canopy, undersized leaves, yellowing foliage, or slow growth — often respond visibly within one growing season of treatment. Younger trees in good health that receive regular fertilization are significantly more resistant to stress events like drought, construction disturbance, and pest outbreaks. For best results, deep root fertilization should be part of an annual or biannual tree health maintenance program designed by a certified arborist.",
    ],
  };

  return (
    content[slug] ?? [
      "Our certified arborists bring decades of experience and science-based practices to every job. Whether you're dealing with a routine maintenance question or a complex tree health issue, the principles are the same: assess carefully, act deliberately, and always prioritize the long-term health of the tree and the safety of your property.",
      "Proper tree care is an investment that pays dividends for years. Trees that are regularly maintained by qualified professionals live longer, pose fewer hazards, and contribute more to property value than those that are neglected or improperly treated.",
      "We hope this article has been helpful. If you'd like a professional evaluation of the trees on your property, we offer free estimates with no obligation. Our team serves Stoughton, Canton, Braintree, and the entire Greater South Shore area.",
    ]
  );
}

// Portable Text component overrides
const portableTextComponents = {
  block: {
    normal: ({ children }: { children?: React.ReactNode }) => (
      <p className="text-foreground font-body leading-relaxed text-base mb-6">{children}</p>
    ),
    h2: ({ children }: { children?: React.ReactNode }) => (
      <h2 className="font-heading font-bold text-2xl text-foreground mt-10 mb-4">{children}</h2>
    ),
    h3: ({ children }: { children?: React.ReactNode }) => (
      <h3 className="font-heading font-semibold text-xl text-foreground mt-8 mb-3">{children}</h3>
    ),
    blockquote: ({ children }: { children?: React.ReactNode }) => (
      <blockquote className="border-l-4 border-primary pl-5 bg-primary/5 py-4 pr-4 rounded-r-lg mb-6 text-foreground italic font-body">
        {children}
      </blockquote>
    ),
  },
  list: {
    bullet: ({ children }: { children?: React.ReactNode }) => (
      <ul className="list-disc list-outside pl-6 mb-6 space-y-2 font-body text-foreground">{children}</ul>
    ),
    number: ({ children }: { children?: React.ReactNode }) => (
      <ol className="list-decimal list-outside pl-6 mb-6 space-y-2 font-body text-foreground">{children}</ol>
    ),
  },
  marks: {
    strong: ({ children }: { children?: React.ReactNode }) => (
      <strong className="font-semibold text-foreground">{children}</strong>
    ),
    em: ({ children }: { children?: React.ReactNode }) => (
      <em className="italic">{children}</em>
    ),
    link: ({ value, children }: { value?: { href?: string }; children?: React.ReactNode }) => (
      <a
        href={value?.href}
        className="text-primary underline hover:text-secondary transition-colors"
        target="_blank"
        rel="noopener noreferrer"
      >
        {children}
      </a>
    ),
  },
  types: {
    image: ({ value }: { value: { asset?: { url?: string }; alt?: string; caption?: string } }) => {
      if (!value?.asset?.url) return null;
      return (
        <figure className="my-8">
          <Image
            src={value.asset.url}
            alt={value.alt ?? ""}
            width={800}
            height={500}
            className="rounded-xl w-full object-cover"
          />
          {value.caption && (
            <figcaption className="text-sm text-muted-foreground font-body text-center mt-2">
              {value.caption}
            </figcaption>
          )}
        </figure>
      );
    },
  },
};

export default async function BlogPostPage({ params }: Props) {
  const { slug } = await params;

  // Try Sanity first
  const sanityPost: SanityPost | null = await client
    .fetch(POST_BY_SLUG_QUERY, { slug })
    .catch(() => null);

  // Fall back to static
  const staticPost = staticPosts.find((p) => p.slug === slug);

  if (!sanityPost && !staticPost) notFound();

  // Fetch sidebar posts
  const allSanityPosts: SanityPost[] = await client.fetch(ALL_POSTS_QUERY).catch(() => []);
  const usingSanity = allSanityPosts.length > 0;

  const sidebarPosts = usingSanity
    ? allSanityPosts
        .filter((p) => p.slug !== slug)
        .slice(0, 4)
        .map((p) => ({ slug: p.slug, title: p.title, category: p.category, readTime: p.readTime ?? "5 min read" }))
    : staticPosts
        .filter((p) => p.slug !== slug)
        .slice(0, 4)
        .map((p) => ({ slug: p.slug, title: p.title, category: p.category, readTime: p.readTime }));

  // Resolve display fields
  const title = sanityPost?.title ?? staticPost!.title;
  const excerpt = sanityPost?.excerpt ?? staticPost!.excerpt;
  const category = sanityPost?.category ?? staticPost!.category;
  const readTime = sanityPost?.readTime ?? staticPost!.readTime ?? "5 min read";
  const author = sanityPost?.author ?? "The Canopy Team";
  const date = sanityPost?.publishedAt ? formatDate(sanityPost.publishedAt) : staticPost!.date;
  const hasBody = sanityPost?.body && sanityPost.body.length > 0;

  return (
    <div className="bg-background py-12 lg:py-20">
      <div className="max-w-6xl mx-auto px-6">

        <Link
          href="/blog"
          className="inline-flex items-center gap-2 text-muted-foreground hover:text-primary font-body text-sm font-medium transition-colors mb-10"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Blog
        </Link>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">

          {/* ─── Main Content ──────────────────────────────────────── */}
          <article className="lg:col-span-2">
            <header className="mb-10">
              <Badge variant="default" className="mb-4">{category}</Badge>
              <h1 className="font-heading font-bold text-3xl md:text-4xl lg:text-5xl text-foreground leading-tight mb-6">
                {title}
              </h1>
              <div className="flex flex-wrap items-center gap-5 text-sm text-muted-foreground font-body pb-8 border-b border-border">
                <span className="flex items-center gap-1.5">
                  <User className="w-4 h-4" />{author}
                </span>
                <span className="flex items-center gap-1.5">
                  <Calendar className="w-4 h-4" />{date}
                </span>
                <span className="flex items-center gap-1.5">
                  <Clock className="w-4 h-4" />{readTime}
                </span>
              </div>
            </header>

            {/* Lead excerpt */}
            <p className="text-lg text-foreground font-body leading-relaxed mb-8 font-medium border-l-4 border-primary pl-5 bg-primary/5 py-4 pr-4 rounded-r-lg">
              {excerpt}
            </p>

            {/* Body — Portable Text or static placeholder */}
            <div className="space-y-0">
              {hasBody ? (
                <PortableText value={sanityPost!.body!} components={portableTextComponents} />
              ) : (
                getPlaceholderContent(slug).map((paragraph, i) => (
                  <p key={i} className="text-foreground font-body leading-relaxed text-base mb-6">
                    {paragraph}
                  </p>
                ))
              )}
            </div>

            {/* Post footer CTA */}
            <div className="mt-12 bg-[#f7f7f7] border border-border rounded-2xl p-8">
              <h2 className="font-heading font-bold text-xl text-foreground mb-2">
                Have questions about your trees?
              </h2>
              <p className="text-muted-foreground font-body text-sm mb-5">
                Our ISA Certified Arborists are happy to evaluate your property — free of charge, no obligation.
              </p>
              <Button asChild variant="default" size="md">
                <Link href="/contact">
                  Schedule a Free Estimate
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </Button>
            </div>
          </article>

          {/* ─── Sidebar ──────────────────────────────────────────── */}
          <aside className="flex flex-col gap-6">
            <Card className="border-primary/20 bg-primary/5">
              <CardHeader>
                <CardTitle className="text-lg text-primary">Free Tree Estimate</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground font-body leading-relaxed mb-5">
                  Get a no-obligation written estimate from our ISA Certified Arborists. We serve the entire Greater South Shore area.
                </p>
                <Button asChild variant="default" size="md" className="w-full">
                  <Link href="/contact">Schedule Now</Link>
                </Button>
                <p className="text-xs text-muted-foreground font-body mt-3 text-center">
                  We respond within 24 hours
                </p>
              </CardContent>
            </Card>

            <Card className="border-border">
              <CardHeader className="pb-3">
                <CardTitle className="text-base text-foreground">More Articles</CardTitle>
              </CardHeader>
              <CardContent className="pt-0">
                <ul className="space-y-4">
                  {sidebarPosts.map((other) => (
                    <li key={other.slug} className="border-b border-border pb-4 last:border-0 last:pb-0">
                      <Badge variant="muted" className="text-xs mb-1.5">{other.category}</Badge>
                      <Link
                        href={`/blog/${other.slug}`}
                        className="block font-body font-semibold text-sm text-foreground hover:text-primary transition-colors leading-snug mb-1"
                      >
                        {other.title}
                      </Link>
                      <span className="text-xs text-muted-foreground font-body flex items-center gap-1">
                        <Clock className="w-3 h-3" />{other.readTime}
                      </span>
                    </li>
                  ))}
                </ul>
                <Link
                  href="/blog"
                  className="inline-flex items-center gap-1.5 text-primary font-semibold font-body text-sm hover:gap-2.5 transition-all duration-200 mt-5"
                >
                  View all articles
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </CardContent>
            </Card>
          </aside>
        </div>
      </div>
    </div>
  );
}
