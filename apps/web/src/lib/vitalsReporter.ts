import { onLCP, onINP, onCLS, Metric } from "web-vitals";

/**
 * Dispatches real-user Core Web Vitals measurements to the API analytics collector.
 */
function sendToAnalytics(metric: Metric) {
  const body = JSON.stringify({
    name: metric.name,
    value: metric.value,
    rating: metric.rating, // "good" | "needs-improvement" | "poor"
    delta: metric.delta,
    id: metric.id,
    navigationType: metric.navigationType,
    viewport: typeof window !== "undefined" && window.innerWidth < 768 ? "MOBILE" : "DESKTOP",
    url: typeof window !== "undefined" ? window.location.pathname : "/",
    measuredAt: new Date().toISOString(),
  });

  if (navigator.sendBeacon) {
    navigator.sendBeacon("http://localhost:4001/api/performance/vitals", body);
  } else {
    fetch("http://localhost:4001/api/performance/vitals", {
      body,
      method: "POST",
      headers: { "Content-Type": "application/json" },
      keepalive: true,
    }).catch(() => {});
  }
}

/**
 * Initializes Core Web Vitals RUM measurement listeners.
 */
export function initWebVitalsReporting() {
  if (typeof window === "undefined") return;

  try {
    onLCP(sendToAnalytics);
    onINP(sendToAnalytics);
    onCLS(sendToAnalytics);
  } catch (err) {
    console.warn("[Web Vitals Telemetry] Listening error:", err);
  }
}

/**
 * Yields main thread execution to improve Interaction to Next Paint (INP) responsiveness.
 */
export async function yieldMainThread(): Promise<void> {
  if (typeof window !== "undefined" && "scheduler" in window && (window as any).scheduler?.yield) {
    return (window as any).scheduler.yield();
  }
  return new Promise((resolve) => setTimeout(resolve, 0));
}
