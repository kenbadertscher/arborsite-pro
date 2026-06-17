export interface BlogPost {
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  readTime: string;
  date: string;
  featured: boolean;
}

export const blogPosts: BlogPost[] = [
  {
    slug: "when-to-trim-your-oak-tree-seasonal-guide",
    title: "When to Trim Your Oak Tree: A Seasonal Guide",
    excerpt:
      "Oak trees are among the most majestic species in New England, but improper trimming timing can expose them to devastating oak wilt disease. Learn the safest windows for pruning your oaks and what to watch for in each season.",
    category: "Tree Care Tips",
    readTime: "6 min read",
    date: "March 10, 2026",
    featured: true,
  },
  {
    slug: "signs-your-tree-needs-emergency-removal",
    title: "Signs Your Tree Needs Emergency Removal",
    excerpt:
      "Not every tree problem can wait for a scheduled appointment. Discover the warning signs — from severe lean and root upheaval to fungal growth and crown dieback — that indicate a tree poses an immediate hazard to your property.",
    category: "Safety",
    readTime: "5 min read",
    date: "February 28, 2026",
    featured: false,
  },
  {
    slug: "how-deep-root-fertilization-saves-stressed-trees",
    title: "How Deep Root Fertilization Saves Stressed Trees",
    excerpt:
      "Urban soil compaction starves tree roots of the nutrients they need to thrive. Find out how deep root fertilization delivers a targeted blend of macro and micronutrients directly into the root zone — and why it dramatically outperforms surface applications.",
    category: "Tree Health",
    readTime: "7 min read",
    date: "February 12, 2026",
    featured: false,
  },
  {
    slug: "storm-season-prep-protecting-yard-trees",
    title: "Storm Season Prep: Protecting Your Yard's Trees",
    excerpt:
      "With nor'easters and summer thunderstorms a regular fact of life on the South Shore, proactive tree care is your best defense against storm damage. Here's how to assess your trees before storm season arrives — and what to do after a storm passes.",
    category: "Seasonal Tips",
    readTime: "8 min read",
    date: "January 30, 2026",
    featured: false,
  },
  {
    slug: "difference-between-tree-trimming-and-pruning",
    title: "The Difference Between Tree Trimming and Pruning",
    excerpt:
      "Homeowners often use 'trimming' and 'pruning' interchangeably, but arborists draw a clear distinction. Understanding the difference helps you have better conversations with your tree care professional and ensures your trees get exactly the work they need.",
    category: "Tree Care Tips",
    readTime: "4 min read",
    date: "January 15, 2026",
    featured: false,
  },
  {
    slug: "isa-certification-why-it-matters-for-your-arborist",
    title: "ISA Certification: Why It Matters for Your Arborist",
    excerpt:
      "Anyone with a chainsaw can call themselves a 'tree service,' but ISA Certified Arborists have passed rigorous exams and commit to ongoing education. Learn what the certification means, how to verify it, and why it should be your baseline requirement when hiring.",
    category: "Industry Insights",
    readTime: "5 min read",
    date: "January 3, 2026",
    featured: false,
  },
];
