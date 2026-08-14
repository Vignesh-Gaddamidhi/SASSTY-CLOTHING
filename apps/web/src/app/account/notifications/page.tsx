export const dynamic = "force-dynamic";
import React from "react";
import Link from "next/link";
import { Bell, ArrowLeft, CheckCircle2, Tag, ShoppingBag, ArrowRight } from "lucide-react";

interface InAppNotificationItem {
  id: string;
  title: string;
  bodyText: string;
  type: string;
  isRead: boolean;
  actionUrl?: string;
  createdAt: string;
}

async function fetchNotifications(): Promise<InAppNotificationItem[]> {
  try {
    const res = await fetch("http://localhost:4001/api/notifications/in-app/feed", {
      cache: "no-store",
    });
    const json = await res.json();
    if (json.success && json.data) {
      return json.data.notifications || [];
    }
  } catch (err) {
    console.error("Fetch notifications error:", err);
  }
  return [];
}

export const metadata = {
  title: "In-App Notification Center | SASSTY CLOTHING",
  description: "Customer transactional updates and promotional alerts.",
};

export default async function CustomerNotificationCenterPage() {
  const notifications = await fetchNotifications();

  return (
    <div className="w-full bg-background text-foreground min-h-screen font-sans py-12">
      <div className="container mx-auto px-4 sm:px-8 max-w-4xl space-y-8">
        <Link
          href="/account"
          className="inline-flex items-center space-x-2 text-xs font-bold uppercase tracking-wider text-muted-foreground hover:text-foreground transition-colors"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Back to Account Dashboard</span>
        </Link>

        <div className="border-b border-border pb-6 space-y-2">
          <span className="text-amber-600 dark:text-amber-400 text-xs font-bold uppercase tracking-luxury flex items-center gap-1.5">
            <Bell className="h-4 w-4" />
            <span>Customer Account Activity Feed</span>
          </span>
          <h1 className="font-serif text-3xl sm:text-4xl font-bold uppercase tracking-luxury text-foreground">
            Notification Center
          </h1>
          <p className="text-xs text-muted-foreground">
            View real-time order status milestones and VIP drop alerts.
          </p>
        </div>

        <div className="space-y-4">
          {notifications.map((n) => (
            <div
              key={n.id}
              className={`p-6 bg-card border rounded-2xl space-y-2 shadow-sm transition-all ${
                n.isRead
                  ? "border-border/60 opacity-80"
                  : "border-amber-500/50 ring-1 ring-amber-500/20"
              }`}
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-border/60 pb-2">
                <span className="font-bold text-foreground text-sm flex items-center gap-2">
                  {!n.isRead && (
                    <span className="h-2 w-2 rounded-full bg-amber-500 flex-shrink-0" />
                  )}
                  {n.title}
                </span>

                <span className="text-[10px] font-mono font-bold text-amber-600 dark:text-amber-400 bg-amber-500/10 px-2.5 py-0.5 rounded-full border border-amber-500/20 w-fit">
                  {n.type}
                </span>
              </div>

              <p className="text-xs text-muted-foreground leading-relaxed">{n.bodyText}</p>

              {n.actionUrl && (
                <div className="pt-2">
                  <Link
                    href={n.actionUrl}
                    className="text-amber-600 dark:text-amber-400 text-xs font-bold uppercase tracking-wider flex items-center gap-1 hover:underline"
                  >
                    <span>View Related Details</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
