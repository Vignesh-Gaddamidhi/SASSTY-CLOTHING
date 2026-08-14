import React from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Sparkles, ShoppingBag, ArrowLeft, ArrowRight, Tag } from "lucide-react";

interface BlogPost {
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  coverImage: string;
  tags: string[];
  publishedAt: string;
  author: {
    name: string;
    roleTitle: string;
    avatarUrl: string;
  };
}

async function fetchArticle(slug: string): Promise<BlogPost | null> {
  try {
    const res = await fetch(`http://localhost:4001/api/cms/blog/post?slug=${slug}`, {
      cache: "no-store",
    });
    const json = await res.json();
    if (json.success && json.data) {
      return json.data;
    }
  } catch (err) {
    console.error("Fetch article error:", err);
  }
  return null;
}

export default async function JournalArticlePage({ params }: { params: { slug: string } }) {
  const article = await fetchArticle(params.slug);

  if (!article) {
    notFound();
  }

  // Parse content to embed shoppable product card for [product:p1]
  const hasEmbeddedProduct = article.content.includes("[product:");

  return (
    <article className="w-full bg-background text-foreground min-h-screen font-sans py-12">
      <div className="container mx-auto px-4 sm:px-8 max-w-4xl space-y-8">
        {/* Back Link */}
        <Link
          href="/journal"
          className="inline-flex items-center space-x-2 text-xs font-bold uppercase tracking-wider text-muted-foreground hover:text-foreground transition-colors"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Back to Editorial Journal</span>
        </Link>

        {/* Cover Image & Header */}
        <div className="space-y-6">
          <div className="flex flex-wrap gap-2">
            {article.tags?.map((t) => (
              <span
                key={t}
                className="bg-amber-500/10 text-amber-600 dark:text-amber-400 text-[10px] font-bold uppercase tracking-wider font-mono px-3 py-1 rounded-full border border-amber-500/20"
              >
                {t}
              </span>
            ))}
          </div>

          <h1 className="font-serif text-3xl sm:text-5xl font-bold uppercase tracking-luxury text-foreground leading-tight">
            {article.title}
          </h1>

          <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
            {article.excerpt}
          </p>

          <div className="flex items-center space-x-3 pt-2 border-t border-border">
            {article.author?.avatarUrl && (
              <img
                src={article.author.avatarUrl}
                alt={article.author.name}
                className="h-10 w-10 rounded-full object-cover border border-border"
              />
            )}
            <div>
              <span className="font-bold text-foreground text-xs block">
                {article.author?.name || "Editorial Writer"}
              </span>
              <span className="text-[10px] text-muted-foreground block">
                {article.author?.roleTitle || "Fashion Editor"}
              </span>
            </div>
          </div>
        </div>

        <div className="aspect-[16/9] rounded-3xl overflow-hidden border border-border shadow-md">
          <img
            src={article.coverImage}
            alt={article.title}
            className="w-full h-full object-cover"
          />
        </div>

        {/* Article Body */}
        <div className="prose dark:prose-invert max-w-none text-xs sm:text-sm leading-relaxed space-y-6 text-foreground font-sans">
          <p className="whitespace-pre-line">{article.content.replace(/\[product:.*\]/g, "")}</p>

          {/* Embedded Shoppable Product Card Widget */}
          {hasEmbeddedProduct && (
            <div className="my-8 p-6 bg-secondary/50 border border-border rounded-2xl space-y-4 shadow-sm">
              <div className="flex items-center space-x-2 text-amber-600 dark:text-amber-400 text-xs font-bold uppercase tracking-luxury">
                <ShoppingBag className="h-4 w-4" />
                <span>Featured Shoppable Item from Lookbook</span>
              </div>

              <div className="flex flex-col sm:flex-row items-center justify-between gap-4 bg-card p-4 rounded-xl border border-border">
                <div className="space-y-1">
                  <div className="font-bold text-foreground text-sm">
                    Heavyweight 320 GSM Drop-Shoulder Tee
                  </div>
                  <div className="font-mono text-amber-600 dark:text-amber-400 font-bold text-xs">
                    ₹2,499
                  </div>
                </div>

                <Link
                  href="/products/p1"
                  className="bg-primary text-primary-foreground px-5 py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider flex items-center space-x-2 hover:opacity-90 transition-opacity"
                >
                  <span>Shop This Look</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </div>
          )}
        </div>
      </div>
    </article>
  );
}
