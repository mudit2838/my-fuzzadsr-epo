export type BlogPost = {
  id: number;
  slug: string;
  category: string;
  readTime: string;
  title: string;
  excerpt: string;
  featured: boolean;
  gradient: string;
  accentColor: string;
  content: string; // Full article body (HTML-safe markdown-style)
  author: string;
  publishedAt: string; // ISO format recommended
};

export const blogPosts: BlogPost[] = [
  {
    id: 1,
    slug: "seo-strategies-2025",
    category: "SEO",
    readTime: "5 min read",
    title: "10 SEO Strategies That Actually Work in 2025",
    excerpt:
      "The Google algorithm keeps evolving. Here are the proven tactics our team uses to consistently rank clients on Page 1 — no black-hat tricks.",
    featured: true,
    gradient: "from-[#1db6ff]/20 to-[#00a5e0]/10",
    accentColor: "#1db6ff",
    author: "FuzzAds Team",
    publishedAt: "2025-03-10",
    content: `
Search engine optimization in 2025 is no longer just about keywords — it's about signals, authority, and intent. After running hundreds of campaigns for clients across industries, our team has distilled the strategies that consistently deliver Page 1 rankings.

## 1. Core Web Vitals First
Google's ranking algorithm now heavily weights user experience metrics: Largest Contentful Paint (LCP), Interaction to Next Paint (INP), and Cumulative Layout Shift (CLS). Before any keyword work, ensure your site scores 90+ on PageSpeed Insights.

## 2. Topical Authority Over Isolated Keywords
Instead of targeting single keywords, build content clusters. Write a comprehensive pillar page on a topic, then create supporting articles that link back to it.

## 3. E-E-A-T Signals
Experience, Expertise, Authoritativeness, and Trustworthiness. Add author bios, cite credible sources, earn backlinks from established sites.

## 4. Zero-Click Optimization
Over 50% of Google searches now end without a click. Optimize for featured snippets using structured headings and concise answers.

## 5. Local SEO & GBP Optimization
If you serve a local area, your Google Business Profile is your most powerful free tool.

---

*Need help implementing these strategies for your business? [Contact FuzzAds](/contact) for a free SEO audit.*
    `,
  },
  {
    id: 2,
    slug: "facebook-ads-not-converting",
    category: "Marketing",
    readTime: "4 min read",
    title: "Why Your Facebook Ads Aren't Converting (And How to Fix It)",
    excerpt:
      "Low ROAS? High CPM? Learn the 6 most common Meta Ads mistakes and the exact fixes that tripled our clients' returns.",
    featured: false,
    gradient: "from-purple-500/10 to-purple-600/5",
    accentColor: "#a855f7",
    author: "FuzzAds Team",
    publishedAt: "2025-03-08",
    content: `
Running Facebook Ads without conversions is like pouring water into a leaky bucket. Before you increase your budget, identify and fix these 6 critical mistakes.

## Mistake 1: Wrong Campaign Objective
Most businesses select "Traffic" and wonder why they get no sales.

## Mistake 2: Broad Targeting Too Early
Start with a focused audience between 500K–2M users.

## Mistake 3: Weak Creative
Your ad must stop the scroll within the first 2 seconds.

---

*[Get a free Meta Ads audit from FuzzAds](/contact) and discover where your budget is leaking.*
    `,
  },
  {
    id: 3,
    slug: "power-of-white-space",
    category: "Design",
    readTime: "3 min read",
    title: "The Power of White Space in Brand Design",
    excerpt:
      "Great design isn't just about what you add — it's about what you leave out. Discover how negative space creates impact.",
    featured: false,
    gradient: "from-pink-500/10 to-rose-500/5",
    accentColor: "#ec4899",
    author: "FuzzAds Team",
    publishedAt: "2025-03-06",
    content: `
In an era of visual noise, restraint is a superpower.

## What is White Space?
White space is the empty area between and around design elements.

## Why White Space Works
1. Directs attention
2. Signals premium quality
3. Improves readability
4. Creates calm visual hierarchy

---

*Want a brand identity that commands attention? [Talk to our design team](/contact).*
    `,
  },
  {
    id: 4,
    slug: "nextjs-vs-wordpress-2025",
    category: "Development",
    readTime: "6 min read",
    title: "Next.js vs WordPress: Which Should You Choose in 2025?",
    excerpt:
      "Both have their strengths. We break down performance, cost, scalability, and SEO to help you make the right call.",
    featured: false,
    gradient: "from-emerald-500/10 to-teal-500/5",
    accentColor: "#10b981",
    author: "FuzzAds Team",
    publishedAt: "2025-03-04",
    content: `
The WordPress vs modern framework debate continues in 2025.

## WordPress
Best for content-heavy websites and easy CMS management.

## Next.js
Best for performance, scalability, and full design freedom.

| Factor | WordPress | Next.js |
|--------|-----------|---------|
| Page Speed | 55–70 | 90–100 |
| SEO Control | Good | Excellent |
| Security | Moderate | High |

---

*Not sure which is right? [Book a free consultation](/contact).*
    `,
  },
];

export const featuredPost =
  blogPosts.find((post) => post.featured) ?? blogPosts[0];

export const regularPosts = blogPosts.filter((post) => !post.featured);