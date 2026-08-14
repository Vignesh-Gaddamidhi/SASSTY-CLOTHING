export const dynamic = "force-dynamic";
import React from "react";
import Link from "next/link";
import { Sparkles, Calendar, User, Tag, ArrowRight } from "lucide-react";

interface BlogPost {
  id: string;
  title: string;
  slug: string;
  excerpt: string;
  coverImage: string;
  tags: string[];
  publishedAt: string;
  author: {
    name: string;
    roleTitle: string;
    avatarUrl: string;
  };
}

async function fetchBlogPosts(): Promise<BlogPost[]> {
  try {
    const res = await fetch("http://localhost:4001/api/cms/blog/posts", {
      cache: "no-store",
    });
    const json = await res.json();
    if (json.success && json.data) {
      return json.data;
    }
  } catch (err) {
    console.error("Fetch blog posts error:", err);
  }
  return [];
}

export const metadata = {
  title: "Editorial Journal | SASSTY CLOTHING",
  description: "Streetwear deep-dives, luxury atelier insights, and fashion drop lookbooks.",
};

export default async function JournalIndexPage() {
  const posts = await fetchBlogPosts();

  return (
    <div className="w-full bg-background text-foreground min-h-screen font-sans py-12">
      <div className="container mx-auto px-4 sm:px-8 max-w-6xl space-y-10">
        {/* Header */}
        <div className="border-b border-border pb-6 space-y-2">
          <span className="text-amber-600 dark:text-amber-400 text-xs font-bold uppercase tracking-luxury flex items-center gap-1.5">
            <Sparkles className="h-4 w-4" />
            <span>The Streetwear & Atelier Journal</span>
          </span>
          <h1 className="font-serif text-3xl sm:text-5xl font-bold uppercase tracking-luxury text-foreground">
            Editorial Lookbook & Stories
          </h1>
          <p className="text-xs sm:text-sm text-muted-foreground max-w-xl">
            Deep-dives into high-density fabric engineering, luxury drop aesthetics, and style
            culture.
          </p>
        </div>

        {/* Posts Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {posts.map((post) => (
            <article
              key={post.id}
              className="group bg-card border border-border rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-all flex flex-col justify-between"
            >
              <div className="relative aspect-[16/10] overflow-hidden bg-secondary">
                <img
                  src={post.coverImage}
                  alt={post.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute top-3 left-3 flex flex-wrap gap-1.5">
                  {post.tags.map((t) => (
                    <span
                      key={t}
                      className="bg-black/80 backdrop-blur-md text-amber-400 text-[10px] font-bold uppercase tracking-wider font-mono px-2.5 py-1 rounded-full border border-amber-500/30"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>

              <div className="p-6 space-y-4 flex-1 flex flex-col justify-between">
                <div className="space-y-2">
                  <h2 className="font-serif text-xl font-bold uppercase tracking-luxury text-foreground group-hover:text-amber-600 dark:group-hover:text-amber-400 transition-colors line-clamp-2">
                    <Link href={`/journal/${post.slug}`}>{post.title}</Link>
                  </h2>
                  <p className="text-xs text-muted-foreground leading-relaxed line-clamp-3">
                    {post.excerpt}
                  </p>
                </div>

                <div className="pt-4 border-t border-border flex items-center justify-between text-xs">
                  <div className="flex items-center space-x-2">
                    {post.author?.avatarUrl && (
                      <img
                        src={post.author.avatarUrl}
                        alt={post.author.name}
                        className="h-7 w-7 rounded-full object-cover border border-border"
                      />
                    )}
                    <div>
                      <span className="font-bold text-foreground block text-[11px]">
                        {post.author?.name || "Fashion Editor"}
                      </span>
                      <span className="text-[10px] text-muted-foreground block">
                        {post.author?.roleTitle || "Editorial"}
                      </span>
                    </div>
                  </div>

                  <Link
                    href={`/journal/${post.slug}`}
                    className="text-amber-600 dark:text-amber-400 font-bold uppercase text-[10px] tracking-wider flex items-center gap-1 hover:underline"
                  >
                    <span>Read Story</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
}
