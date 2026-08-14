import React from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ShieldCheck, FileText, ArrowLeft, Printer } from "lucide-react";

interface PolicySection {
  heading: string;
  body: string;
}

interface PolicyData {
  title: string;
  slug: string;
  seoTitle?: string;
  seoDescription?: string;
  effectiveDate: string;
  jurisdiction: string;
  sections: PolicySection[];
}

async function fetchPolicy(slug: string): Promise<PolicyData | null> {
  try {
    const res = await fetch(`http://localhost:4001/api/cms/policies?slug=${slug}`, {
      cache: "no-store",
    });
    const json = await res.json();
    if (json.success && json.data) {
      return json.data;
    }
  } catch (err) {
    console.error("Fetch policy error:", err);
  }
  return null;
}

export async function generateMetadata({ params }: { params: { slug: string } }) {
  const policy = await fetchPolicy(params.slug);
  if (!policy) return { title: "Policy Not Found | SASSTY CLOTHING" };
  return {
    title: `${policy.seoTitle || policy.title} | SASSTY CLOTHING`,
    description: policy.seoDescription || "Official legal policy and terms.",
  };
}

export default async function PolicyDocumentPage({ params }: { params: { slug: string } }) {
  const policy = await fetchPolicy(params.slug);

  if (!policy) {
    notFound();
  }

  const policyLinks = [
    { label: "Terms of Service", slug: "terms-of-service" },
    { label: "Privacy Policy", slug: "privacy-policy" },
    { label: "Shipping Policy", slug: "shipping-policy" },
    { label: "About Us & Story", slug: "about-us" },
  ];

  return (
    <div className="w-full bg-background text-foreground min-h-screen font-sans py-12">
      <div className="container mx-auto px-4 sm:px-8 max-w-5xl space-y-8">
        {/* Policy Quick Nav Bar */}
        <div className="flex flex-wrap gap-2 border-b border-border pb-4 text-xs font-bold uppercase tracking-wider">
          {policyLinks.map((p) => (
            <Link
              key={p.slug}
              href={`/policy/${p.slug}`}
              className={`px-3.5 py-1.5 rounded-full border transition-all ${
                params.slug === p.slug
                  ? "bg-primary text-primary-foreground border-primary"
                  : "bg-secondary/40 text-muted-foreground border-border hover:bg-secondary"
              }`}
            >
              {p.label}
            </Link>
          ))}
        </div>

        {/* Document Header */}
        <div className="space-y-3 bg-card border border-border rounded-2xl p-6 sm:p-8 shadow-sm">
          <div className="flex items-center space-x-2 text-amber-600 dark:text-amber-400 text-xs font-bold uppercase tracking-luxury">
            <ShieldCheck className="h-4 w-4" />
            <span>Official Legal Documentation & Governance</span>
          </div>

          <h1 className="font-serif text-3xl sm:text-4xl font-bold uppercase tracking-luxury text-foreground">
            {policy.title}
          </h1>

          <div className="flex flex-wrap items-center gap-4 text-xs text-muted-foreground font-mono pt-2 border-t border-border">
            <span>Effective: {policy.effectiveDate}</span>
            <span>•</span>
            <span>Jurisdiction: {policy.jurisdiction}</span>
          </div>
        </div>

        {/* Policy Sections Render */}
        <div className="space-y-6">
          {policy.sections?.map((sec, idx) => (
            <div
              key={idx}
              className="bg-card border border-border rounded-2xl p-6 space-y-2 shadow-sm font-sans"
            >
              <h3 className="font-serif text-lg font-bold text-foreground uppercase tracking-wider">
                {sec.heading}
              </h3>
              <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed whitespace-pre-line">
                {sec.body}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
