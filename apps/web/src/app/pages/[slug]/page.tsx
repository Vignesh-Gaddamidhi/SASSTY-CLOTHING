import React from "react";
import CMSBlockRenderer, { SectionBlockData } from "@/components/cms/CMSBlockRenderer";
import { notFound } from "next/navigation";

interface CMSPageData {
  title: string;
  slug: string;
  seoTitle?: string;
  seoDescription?: string;
  isPublished: boolean;
  blocks: SectionBlockData[];
}

async function fetchCMSPageBySlug(slug: string): Promise<CMSPageData | null> {
  try {
    const res = await fetch(`http://localhost:4001/api/cms/pages/layout?slug=${slug}`, {
      cache: "no-store",
    });
    const json = await res.json();
    if (json.success && json.data) {
      return json.data;
    }
  } catch (err) {
    console.error("Fetch CMS Page Error:", err);
  }
  return null;
}

export async function generateMetadata({ params }: { params: { slug: string } }) {
  const page = await fetchCMSPageBySlug(params.slug);
  if (!page) {
    return { title: "Page Not Found | SASSTY CLOTHING" };
  }
  return {
    title: `${page.seoTitle || page.title} | SASSTY CLOTHING`,
    description: page.seoDescription || "Custom marketing landing page",
  };
}

export default async function CustomCMSLandingPage({ params }: { params: { slug: string } }) {
  const page = await fetchCMSPageBySlug(params.slug);

  if (!page || !page.isPublished) {
    notFound();
  }

  return (
    <div className="w-full bg-background text-foreground min-h-screen font-sans">
      <div className="container mx-auto px-4 sm:px-8 py-8 max-w-6xl space-y-8">
        {/* Render Ordered Section Blocks */}
        {page.blocks && page.blocks.length > 0 ? (
          page.blocks.map((block) => <CMSBlockRenderer key={block.id} block={block} />)
        ) : (
          <div className="py-20 text-center text-muted-foreground text-xs font-mono">
            This page does not contain any published section blocks yet.
          </div>
        )}
      </div>
    </div>
  );
}
